"""Read-only, permission-scoped reports. No documents or payments are created here."""
import json
from collections import defaultdict
from decimal import Decimal

import frappe
from perla_ui.overview import internal
from perla_ui.inventory_reports import dec, period, load as inventory_load

PAGE_SIZE = 100
INVOICE_LIMIT = 2000
LINE_LIMIT = 20000
GROUP_LIMIT = 10000
DIMENSIONS = ('summary', 'product', 'warehouse', 'user', 'party', 'status')
COMMERCIAL = {f'{kind}_{dim}': (kind, dim) for kind in ('sales', 'purchases') for dim in DIMENSIONS}
INVENTORY = ('inventory_stock', 'inventory_movements', 'inventory_product', 'inventory_warehouse')
NATIVE = {'receivable': ('Accounts Receivable', 'Sales Invoice'), 'payable': ('Accounts Payable', 'Purchase Invoice')}
REPORTS = set(COMMERCIAL) | set(INVENTORY) | set(NATIVE) | {'cash_currency', 'daily_close'}


def verify_installation():
    """Installer-only schema check; does not query business rows or change data."""
    fields = {
        'Sales Invoice': ['company', 'posting_date', 'customer', 'customer_name', 'status', 'is_return'],
        'Purchase Invoice': ['company', 'posting_date', 'supplier', 'supplier_name', 'status', 'is_return'],
        'Sales Invoice Item': ['item_code', 'item_name', 'warehouse', 'stock_qty', 'base_net_amount'],
        'Purchase Invoice Item': ['item_code', 'item_name', 'warehouse', 'stock_qty', 'base_net_amount'],
        'Item': ['is_stock_item'], 'Warehouse': ['company', 'is_group'],
        'Account': ['company', 'account_type', 'account_currency', 'is_group'],
        'GL Entry': ['company', 'account', 'account_currency', 'debit_in_account_currency', 'credit_in_account_currency', 'posting_date', 'finance_book', 'is_cancelled'],
        'Company': ['default_currency', 'default_finance_book'],
    }
    for doctype, names in fields.items():
        meta = frappe.get_meta(doctype)
        if any(not meta.has_field(name) for name in names):
            frappe.throw('Report schema is incompatible: ' + doctype)
    for name in ['Accounts Receivable', 'Accounts Payable', 'General Ledger']:
        if not frappe.db.exists('Report', name):
            frappe.throw('Required report is missing: ' + name)
    return {'reports': len(REPORTS), 'schema': 'verified', 'business_data': 'not_modified'}


def deny():
    frappe.throw(frappe._('No permission to read this report'), frappe.PermissionError)


def limited(doctype, limit, *, children=False, **kwargs):
    # get_all is used ONLY for children of already authorized invoice parents and
    # Item stock/non-stock flags referenced by those children. It never reads balances.
    rows = (frappe.get_all if children else frappe.get_list)(doctype, limit_page_length=limit + 1, **kwargs)
    if len(rows) > limit:
        frappe.throw(frappe._('Too many records. Select a shorter period.'))
    return rows


def company_doc(company):
    internal()
    doc = frappe.get_doc('Company', company)
    doc.check_permission('read')
    return doc


def native_allowed(report_id):
    name, doctype = NATIVE[report_id]
    if not frappe.has_permission(doctype, 'read') or not frappe.has_permission(doctype, 'report'):
        return False
    report = frappe.get_doc('Report', name)
    return not report.get('disabled') and bool(report.is_permitted())


def permission(report_id):
    if report_id in COMMERCIAL:
        dt = 'Sales Invoice' if COMMERCIAL[report_id][0] == 'sales' else 'Purchase Invoice'
        return bool(frappe.has_permission(dt, 'read'))
    if report_id in INVENTORY:
        return bool(frappe.has_permission('Stock Ledger Entry', 'read') and frappe.has_permission('Warehouse', 'read'))
    if report_id in NATIVE:
        return native_allowed(report_id)
    return bool(frappe.has_permission('GL Entry', 'read') and frappe.has_permission('Account', 'read'))


def warehouse_names(company):
    if not frappe.has_permission('Warehouse', 'read'):
        return []
    return [r.name for r in limited('Warehouse', 1000, filters={'company': company, 'is_group': 0}, fields=['name'], order_by='name')]


@frappe.whitelist(methods=['GET'])
def options(company):
    company_doc(company)
    warehouses = warehouse_names(company)
    allowed = {key: permission(key) and (bool(warehouses) if key in INVENTORY else True) for key in sorted(REPORTS)}
    return {'warehouses': warehouses, 'reports': allowed}


def warehouses_for(company, value):
    try:
        chosen = json.loads(value) if isinstance(value, str) else value
    except (ValueError, TypeError):
        frappe.throw(frappe._('Invalid warehouse selection'))
    allowed = warehouse_names(company)
    if chosen is None:
        return allowed, True
    if not isinstance(chosen, list) or not chosen or any(not isinstance(x, str) for x in chosen) or len(set(chosen)) != len(chosen) or not set(chosen).issubset(allowed):
        deny()
    return chosen, False


def column(key, label, kind='text'):
    return {'key': key, 'label': label, 'kind': kind}


def numeric_row(row):
    return {k: str(v) if isinstance(v, Decimal) else v for k, v in row.items()}


def result(rows, columns, *, page, currency, start, end, notes, totals=None):
    return {'rows': [numeric_row(r) for r in rows[page * PAGE_SIZE:(page + 1) * PAGE_SIZE]],
            'columns': columns, 'total': len(rows), 'page': page, 'page_size': PAGE_SIZE,
            'currency': currency, 'from_date': start, 'to_date': end, 'notes': notes,
            'totals': numeric_row(totals or {})}


def payment_status(invoice):
    if invoice.get('is_return'):
        return 'Return'
    # ERPNext computes these statuses in the party account currency. Do not compare
    # outstanding_amount to grand_total: their currencies can differ.
    status = invoice.get('status') or 'Unpaid'
    return status


def commercial(report_id, conf, start, end, chosen, all_warehouses, group, page):
    kind, dimension = COMMERCIAL[report_id]
    dt = 'Sales Invoice' if kind == 'sales' else 'Purchase Invoice'
    party = 'customer' if kind == 'sales' else 'supplier'
    invoices = limited(dt, INVOICE_LIMIT, filters={'company': conf.name, 'docstatus': 1, 'posting_date': ['between', [start, end]]},
                       fields=['name', 'posting_date', 'owner', party, party + '_name', 'status', 'is_return'], order_by='posting_date desc, name desc')
    parents = {r.name: r for r in invoices}
    lines = limited(dt + ' Item', LINE_LIMIT, children=True,
                    filters={'parent': ['in', list(parents)], 'parenttype': dt, 'parentfield': 'items'},
                    fields=['parent', 'item_code', 'item_name', 'warehouse', 'stock_qty', 'base_net_amount'], order_by='parent, idx') if parents else []
    items = sorted({r.item_code for r in lines if r.get('item_code')})
    flags = {r.name: bool(r.is_stock_item) for r in limited('Item', LINE_LIMIT, children=True,
             filters={'name': ['in', items]}, fields=['name', 'is_stock_item'], order_by='name')} if items else {}
    if set(items) != set(flags):
        frappe.throw(frappe._('Some products are unavailable. Review the invoice items.'))
    rows = {}
    details = []
    for line in lines:
        invoice = parents.get(line.parent)
        if invoice is None:
            deny()
        wh = line.get('warehouse')
        if wh and wh not in chosen:
            continue
        if not wh and (not all_warehouses or flags.get(line.get('item_code'))):
            # Stock sold through delivery notes may have no invoice warehouse.
            # Never attribute it to an arbitrary warehouse or disclose it by guess.
            continue
        value, packages = dec(line.get('base_net_amount')), dec(line.get('stock_qty')) if flags.get(line.get('item_code')) else Decimal(0)
        keys = {'summary': invoice.name, 'product': line.get('item_code') or '', 'warehouse': wh or '',
                'user': invoice.owner, 'party': invoice.get(party), 'status': payment_status(invoice)}
        key = keys[dimension]
        labels = {'summary': invoice.get(party + '_name') or invoice.get(party), 'product': line.get('item_name') or key,
                  'warehouse': wh or 'No warehouse', 'user': invoice.owner, 'party': invoice.get(party + '_name') or key, 'status': key}
        row = rows.setdefault(key, {'key': key, 'label': labels[dimension], 'amount': Decimal(0), 'packages': Decimal(0), '_documents': set()})
        row['amount'] += value
        row['packages'] += packages
        row['_documents'].add(invoice.name)
        if dimension == 'summary':
            row.update(document=invoice.name, doctype=dt, date=str(invoice.posting_date), status=payment_status(invoice))
        else:
            row['group'] = str(key)
        if group is not None and str(key) == group:
            details.append({'label': line.get('item_name') or line.get('item_code') or '', 'item_code': line.get('item_code'),
                            'warehouse': wh or 'No warehouse', 'amount': value, 'packages': packages,
                            'date': str(invoice.posting_date), 'document': invoice.name, 'doctype': dt})
    values = list(rows.values())
    for row in values:
        row['documents'] = len(row.pop('_documents'))
    total = {'amount': sum((r['amount'] for r in values), Decimal(0)), 'packages': sum((r['packages'] for r in values), Decimal(0))}
    notes = ['Net amounts in company currency, excluding taxes. Returns reduce the totals.',
             'Packages use stock quantities; services do not add packages.',
             'Only selected authorized warehouses are included. Stock invoice lines without a warehouse are excluded.']
    if dimension == 'user':
        notes.append('User means the person who created the invoice, not the assigned salesperson.')
    if dimension == 'status':
        notes.append('Payment status is current, for invoices issued during the selected period. Amounts are invoiced net amounts, not outstanding balances.')
    columns = [column('label', 'Detail'), column('amount', 'Net amount', 'money'), column('packages', 'Packages', 'quantity'), column('documents', 'Invoices', 'integer')]
    if dimension == 'summary':
        columns = [column('document', 'Invoice'), column('label', 'Customer' if kind == 'sales' else 'Supplier'), column('date', 'Date'), column('amount', 'Net amount', 'money'), column('packages', 'Packages', 'quantity'), column('status', 'Status')]
    if group is not None:
        values = details
        total = {'amount': sum((r['amount'] for r in values), Decimal(0)), 'packages': sum((r['packages'] for r in values), Decimal(0))}
        columns = [column('document', 'Invoice'), column('date', 'Date'), column('label', 'Product'), column('warehouse', 'Warehouse'), column('amount', 'Net amount', 'money'), column('packages', 'Packages', 'quantity')]
    elif dimension != 'summary':
        values.sort(key=lambda r: (-r['amount'], str(r['key'])))
    return result(values, columns, page=page, currency=conf.default_currency, start=start, end=end, notes=notes, totals=total)


def inventory(report_id, conf, start, end, chosen, group, page):
    snapshot, data = inventory_load(conf.name, 'custom', chosen, start, end)
    raw = data['movements' if report_id == 'inventory_movements' else 'closing']
    rows = []
    dimension = 'item_code' if report_id == 'inventory_product' else 'warehouse' if report_id == 'inventory_warehouse' else None
    groups = {}
    for r in raw:
        amount, quantity = dec(r.get('stock_value_difference')), dec(r.get('actual_qty'))
        if not amount and not quantity:
            continue
        if dimension and group is not None and str(r[dimension]) != group:
            continue
        if dimension and group is None:
            g = groups.setdefault(r[dimension], {'label': r[dimension], 'group': r[dimension], 'amount': Decimal(0), 'packages': Decimal(0)})
            g['amount'] += amount
            g['packages'] += quantity
        else:
            rows.append({'label': r['item_code'], 'warehouse': r['warehouse'], 'amount': amount, 'packages': quantity,
                         'date': str(r.get('posting_date') or end), 'document': r.get('voucher_no') or r['item_code'], 'doctype': r.get('voucher_type') or 'Item'})
    if dimension and group is None:
        rows = sorted(groups.values(), key=lambda r: r['label'])
    cols = [column('label', 'Product' if dimension != 'warehouse' or group is not None else 'Warehouse')]
    if not dimension or group is not None:
        cols += [column('warehouse', 'Warehouse'), column('date', 'Date')]
    cols += [column('amount', 'Value at cost', 'money'), column('packages', 'Packages', 'quantity')]
    if report_id == 'inventory_movements':
        cols.append(column('document', 'Document'))
    return result(rows, cols, page=page, currency=snapshot['currency'], start=start, end=end,
                  notes=['Inventory is valued at cost. Quantities are packages, without conversion to loose units.',
                         'Balances are calculated at the end of the period.' if report_id != 'inventory_movements' else 'Movements are signed. Internal transfers remain visible; their net effect may be zero.'],
                  totals={'amount': sum((r['amount'] for r in rows), Decimal(0)), 'packages': sum((r['packages'] for r in rows), Decimal(0))})


def cash(report_id, conf, start, end, group, page):
    accounts = limited('Account', 2000, filters={'company': conf.name, 'is_group': 0, 'account_type': ['in', ['Cash', 'Bank']]},
                       fields=['name', 'account_currency'], order_by='name')
    currencies = {r.name: r.account_currency or conf.default_currency for r in accounts}
    base = {'company': conf.name, 'account': ['in', list(currencies)], 'is_cancelled': 0, 'docstatus': ['<', 2]}
    books = ['', conf.get('default_finance_book') or '']
    common = {'or_filters': [['GL Entry', 'finance_book', 'in', books], ['GL Entry', 'finance_book', 'is', 'not set']]}
    sums = [{'SUM': 'debit_in_account_currency', 'as': 'incoming'}, {'SUM': 'credit_in_account_currency', 'as': 'outgoing'}]
    def ledger(opening):
        return limited('GL Entry', GROUP_LIMIT, filters={**base, 'posting_date': ['<', start] if opening else ['between', [start, end]]},
                       fields=['account', 'account_currency'] + ([] if opening else ['posting_date']) + sums,
                       group_by='account, account_currency' + ('' if opening else ', posting_date'), order_by='account' if opening else 'posting_date, account', **common) if currencies else []
    opening, movements = ledger(True), ledger(False)
    balances = {name: Decimal(0) for name in currencies}
    def checked(r):
        if r.account not in currencies or (r.get('account_currency') and r.account_currency != currencies[r.account]):
            frappe.throw(frappe._('Account currency mismatch. Review the ledger.'))
        return dec(r.get('incoming')), dec(r.get('outgoing'))
    for r in opening:
        debit, credit = checked(r)
        balances[r.account] += debit - credit
    rows = []
    if report_id == 'cash_currency':
        for account, currency in currencies.items():
            rows.append({'label': account, 'currency': currency, 'opening': balances[account], 'incoming': Decimal(0), 'outgoing': Decimal(0), 'account': account})
        by_account = {r['account']: r for r in rows}
        for r in movements:
            debit, credit = checked(r)
            by_account[r.account]['incoming'] += debit
            by_account[r.account]['outgoing'] += credit
        for row in rows:
            row['closing'] = row['opening'] + row['incoming'] - row['outgoing']
        if group is not None:
            rows = [r for r in rows if r['currency'] == group]
        else:
            grouped = {}
            for row in rows:
                target = grouped.setdefault(row['currency'], dict(label=row['currency'], currency=row['currency'], group=row['currency'], opening=Decimal(0), incoming=Decimal(0), outgoing=Decimal(0), closing=Decimal(0)))
                for key in ('opening', 'incoming', 'outgoing', 'closing'):
                    target[key] += row[key]
            rows = list(grouped.values())
    else:
        daily = defaultdict(list)
        for row in movements:
            checked(row)
            daily[str(row.posting_date)].append(row)
        # Include the cutoff even on a quiet day so an opening balance is visible.
        if not daily:
            daily[end] = []
        detail_rows = []
        for day in sorted(daily):
            currencies_today = sorted(set(currencies.values()))
            for currency in currencies_today:
                names = {a for a, c in currencies.items() if c == currency}
                current = [r for r in daily[day] if r.account in names]
                amount_in = sum((dec(r['incoming']) for r in current), Decimal(0))
                amount_out = sum((dec(r['outgoing']) for r in current), Decimal(0))
                before = sum((balances[a] for a in names), Decimal(0))
                token = day + '|' + currency
                rows.append({'label': day, 'group': token, 'currency': currency, 'opening': before, 'incoming': amount_in, 'outgoing': amount_out, 'closing': before + amount_in - amount_out})
                if group == token:
                    for account in sorted(names):
                        incoming = sum((dec(r['incoming']) for r in current if r.account == account), Decimal(0))
                        outgoing = sum((dec(r['outgoing']) for r in current if r.account == account), Decimal(0))
                        detail_rows.append({'label': account, 'account': account, 'date': day, 'currency': currency,
                                            'opening': balances[account], 'incoming': incoming, 'outgoing': outgoing,
                                            'closing': balances[account] + incoming - outgoing})
                for r in current:
                    balances[r.account] += dec(r['incoming']) - dec(r['outgoing'])
        rows.reverse()
        if group is not None:
            rows = detail_rows
    columns = [column('label', 'Account / currency' if report_id == 'cash_currency' or group is not None else 'Date'), column('currency', 'Currency')]
    columns += [column(k, label, 'money') for k, label in [('opening', 'Opening'), ('incoming', 'Money in'), ('outgoing', 'Money out'), ('closing', 'Closing')]]
    notes = ['Company-wide report for authorized cash and bank accounts. Warehouse filters do not apply.',
             'Currencies are kept separate. No exchange rate or currency conversion is applied.',
             'Money in and out includes transfers between accounts; it is not the sales total.',
             'Only the default finance book and entries without a finance book are included.']
    if report_id == 'daily_close':
        notes.append('Expected ledger balances by day with movements. This is not a physical cash count or a posted daily close.')
    return result(rows, columns, page=page, currency=conf.default_currency, start=start, end=end, notes=notes)


@frappe.whitelist(methods=['GET'])
def run(report_id, company, days='7', warehouses=None, from_date=None, to_date=None, group=None, page=0):
    if report_id not in REPORTS:
        frappe.throw(frappe._('Invalid report'))
    conf = company_doc(company)
    if not permission(report_id):
        deny()
    start, end = period(days, from_date, to_date)
    try:
        page = int(page)
    except (ValueError, TypeError):
        frappe.throw(frappe._('Invalid page'))
    if page < 0 or page > 1000 or (group is not None and (not isinstance(group, str) or len(group) > 280)):
        frappe.throw(frappe._('Invalid page'))
    if report_id in NATIVE:
        return {'route': ['query-report', NATIVE[report_id][0]], 'filters': {'company': company, 'report_date': end, 'age_as_on': 'Report Date', 'range': '30,60,90,120', 'in_party_currency': 0},
                'notes': ['Company-wide outstanding balances as of the selected end date. Warehouse and start date do not apply.']}
    if report_id in {'cash_currency', 'daily_close'}:
        return cash(report_id, conf, start, end, group, page)
    chosen, all_warehouses = warehouses_for(company, warehouses)
    if report_id in COMMERCIAL:
        return commercial(report_id, conf, start, end, chosen, all_warehouses, group, page)
    return inventory(report_id, conf, start, end, chosen, group, page)
