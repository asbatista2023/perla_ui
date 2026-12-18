"""Read-only inventory movement report, native ledger and permission-filtered lists."""
import json
from datetime import timedelta
from decimal import Decimal
import frappe
from frappe.utils import getdate, nowdate
from perla_ui.overview import internal

LIMIT = 20000
GROUP_LIMIT = 5000

def dec(value):
    value = Decimal(str(value or 0))
    if not value.is_finite():
        frappe.throw('Invalid inventory value')
    return value

def period(days='7', from_date=None, to_date=None):
    today = getdate(nowdate())
    if str(days) == 'custom':
        try:
            start, end = getdate(from_date), getdate(to_date)
            if not from_date or not to_date: raise ValueError()
        except (ValueError, TypeError):
            frappe.throw('Select valid start and end dates')
    elif str(days) in ('1', '7', '30', '365'):
        end = today
        start = end - timedelta(days=int(days)-1)
    else:
        frappe.throw('Invalid period')
    if start > end or end > today or (end-start).days > 365:
        frappe.throw('Select a period of at most one year, ending no later than today')
    return str(start), str(end)

def bounded(dt, limit, **kwargs):
    result = frappe.get_list(dt, limit_page_length=limit+1, **kwargs)
    if len(result) > limit:
        frappe.throw('Too many inventory movements. Select fewer warehouses or a shorter period.')
    return result

@frappe.whitelist(methods=['GET'])
def options(company):
    internal()
    frappe.get_doc('Company', company).check_permission('read')
    if not frappe.has_permission('Stock Ledger Entry', 'read'):
        frappe.throw('No permission to read stock ledger', frappe.PermissionError)
    warehouses = bounded('Warehouse', 1000, filters={'company':company, 'is_group':0}, fields=['name'], order_by='name')
    return {'warehouses':[w.name for w in warehouses]}

def scope(company, warehouses):
    allowed = options(company)['warehouses']
    try:
        chosen = json.loads(warehouses) if isinstance(warehouses,str) else warehouses
    except (ValueError, TypeError):
        frappe.throw('Invalid warehouse selection')
    if chosen is None: chosen = allowed
    if not isinstance(chosen,list) or not chosen or any(not isinstance(x,str) for x in chosen) or len(set(chosen))!=len(chosen) or not set(chosen).issubset(allowed):
        frappe.throw('Select authorized warehouses', frappe.PermissionError)
    return chosen

def classify(row, purposes):
    qty = dec(row.get('actual_qty'))
    dt = row.get('voucher_type')
    if not qty: return 'valuation'
    if dt in ('Sales Invoice','Delivery Note'): return 'sales' if qty<0 else 'customer_returns'
    if dt in ('Purchase Invoice','Purchase Receipt'): return 'purchases' if qty>0 else 'supplier_returns'
    if dt == 'Stock Reconciliation': return 'adjustments'
    if dt == 'Stock Entry':
        purpose=purposes.get(row.get('voucher_no'))
        if purpose in ('Material Transfer','Material Transfer for Manufacture'):
            return 'transfer_in' if qty>0 else 'transfer_out'
        if purpose == 'Material Issue': return 'consumption'
        if purpose in ('Manufacture','Repack'): return 'production'
    return 'other'

def build(opening, closing, movements, purposes):
    def value(r):return dec(r.get('stock_value_difference'))
    def qty(r):return dec(r.get('actual_qty'))
    def bundle(rows):
        # Grupo Perla's stock quantities already count boxes/packages (50 = 50).
        # Do not apply Item UOM conversions, including legacy report-only fields.
        return {'amount':str(sum((value(r) for r in rows),Decimal(0))),
                'packages':str(sum((qty(r) for r in rows),Decimal(0)))}
    opening=[dict(r) for r in opening]; closing=[dict(r) for r in closing]
    movements=[dict(r) for r in movements if qty(r) or value(r)]
    groups={}
    for r in movements:
        r['category']=classify(r,purposes)
        if r['category'] in ('transfer_in','transfer_out'):
            groups.setdefault((r['voucher_no'],r['item_code']),[]).append(r)
    for rows in groups.values():
        if sum((qty(r) for r in rows),Decimal(0))==0 and any(qty(r)>0 for r in rows) and any(qty(r)<0 for r in rows):
            # Internal moves remain in detail; cost differences are valuation changes.
            for r in rows:r['category']='internal_transfer'
    normal=[r for r in movements if r['category']!='internal_transfer']
    for rows in groups.values():
        if rows[0]['category']=='internal_transfer':
            difference=sum((value(r) for r in rows),Decimal(0))
            if difference:normal.append({**rows[0],'actual_qty':0,'stock_value_difference':difference,'category':'valuation'})
    incoming=[r for r in normal if qty(r)>0 or (not qty(r) and value(r)>0)]
    outgoing=[r for r in normal if qty(r)<0 or (not qty(r) and value(r)<0)]
    def invert(rows):return [{**r,'actual_qty':-qty(r),'stock_value_difference':-value(r)} for r in rows]
    metrics={'opening':bundle(opening),'incoming':bundle(incoming),'outgoing':bundle(invert(outgoing)),'closing':bundle(closing)}
    categories=[]
    for key in dict.fromkeys(r['category'] for r in movements):
        rows=[r for r in movements if r['category']==key]
        # Keep opposite movements even when their net is zero.
        metrics_row=bundle(rows)
        if key=='internal_transfer':
            metrics_row['packages']=bundle([r for r in rows if qty(r)>0])['packages']
            metrics_row['amount']=str(sum((value(r) for r in rows),Decimal(0)))
        categories.append({'key':key,**metrics_row,'count':len(rows)})
    delta_amount=sum((value(r) for r in closing),Decimal(0))-sum((value(r) for r in opening+movements),Decimal(0))
    qty_delta={}
    for sign,rows in [(1,closing),(-1,opening),(-1,movements)]:
        for r in rows:
            k=(r['item_code'],r['warehouse']);qty_delta[k]=qty_delta.get(k,Decimal(0))+sign*qty(r)
    return {'metrics':metrics,'categories':categories,'reconciled':abs(delta_amount)<Decimal('.005') and all(abs(v)<Decimal('.000001') for v in qty_delta.values()), 'valuation_difference':str(delta_amount)}, {'opening':opening,'closing':closing,'incoming':incoming,'outgoing':outgoing,'movements':movements}

def reconstruct(history, start):
    """Follow v16 stock balance reconciliation semantics for item/warehouse totals."""
    balances={};opening={};moves=[];serial_reconciliations=set()
    for entry in history:
        r=dict(entry);key=(r['item_code'],r['warehouse'])
        old_qty,old_value=balances.get(key,(Decimal(0),Decimal(0)))
        q,v=dec(r.get('actual_qty')),dec(r.get('stock_value_difference'))
        reconciliation=r.get('voucher_type')=='Stock Reconciliation' and not r.get('is_adjustment_entry')
        if reconciliation and r.get('serial_no'):
            # Older serialized reconciliations use a special opening reset in ERPNext.
            token=r.get('voucher_detail_no')
            if token in serial_reconciliations:
                frappe.throw('Legacy serial reconciliation requires the native Stock Balance report.')
            serial_reconciliations.add(token)
        if reconciliation and (not r.get('batch_no') or r.get('serial_no') or r.get('serial_and_batch_bundle')):
            q=dec(r.get('qty_after_transaction'))-old_qty
            v=dec(r.get('stock_value'))-old_value
        balances[key]=(old_qty+q,old_value+v)
        if str(r['posting_date'])[:10]<start:
            opening[key]=balances[key]
        else:
            r.update(actual_qty=q,stock_value_difference=v);moves.append(r)
    def rows(values):
        return [dict(item_code=k[0],warehouse=k[1],actual_qty=q,stock_value_difference=v) for k,(q,v) in values.items() if q or v]
    return rows(opening),rows(balances),moves

def load(company, days, warehouses, from_date, to_date):
    internal()
    start,end=period(days,from_date,to_date)
    chosen=scope(company,warehouses)
    conf=frappe.get_doc('Company',company)
    base={'company':company,'warehouse':['in',chosen],'is_cancelled':0,'docstatus':['<',2]}
    def balances(op,date):
        return bounded('Stock Ledger Entry',GROUP_LIMIT,filters={**base,'posting_date':[op,date]},fields=['item_code','warehouse',{'SUM':'actual_qty','as':'actual_qty'},{'SUM':'stock_value_difference','as':'stock_value_difference'}],group_by='item_code, warehouse',order_by='item_code, warehouse')
    reconciliation=frappe.get_list('Stock Ledger Entry',filters={**base,'posting_date':['<=',end],'voucher_type':'Stock Reconciliation'},fields=['name'],limit_page_length=1)
    if reconciliation:
        history=bounded('Stock Ledger Entry',LIMIT,filters={**base,'posting_date':['<=',end]},fields=['name','item_code','warehouse','posting_date','posting_time','actual_qty','stock_uom','stock_value_difference','voucher_type','voucher_no','qty_after_transaction','stock_value','batch_no','serial_no','serial_and_batch_bundle','voucher_detail_no','is_adjustment_entry'],order_by='posting_datetime, creation, name')
        opening,closing,moves=reconstruct(history,start)
    else:
        opening=balances('<',start)
        closing=balances('<=',end)
        moves=bounded('Stock Ledger Entry',LIMIT,filters={**base,'posting_date':['between',[start,end]]},fields=['name','item_code','warehouse','posting_date','posting_time','actual_qty','stock_uom','stock_value_difference','voucher_type','voucher_no'],order_by='posting_datetime, creation, name')
    vouchers=sorted({r['voucher_no'] for r in moves if r['voucher_type']=='Stock Entry'})
    purposes={}
    if vouchers and frappe.has_permission('Stock Entry','read'):
        purposes={r.name:r.purpose for r in bounded('Stock Entry',LIMIT,filters={'name':['in',vouchers],'company':company},fields=['name','purpose'],order_by='name')}
    result,detail=build(opening,closing,moves,purposes)
    result.update(company=company,currency=conf.default_currency,from_date=start,to_date=end,warehouses=chosen,quantity_mode="stock_quantity_is_package")
    return result,detail

@frappe.whitelist(methods=['GET'])
def snapshot(company, days='7', warehouses=None, from_date=None, to_date=None):
    return load(company,days,warehouses,from_date,to_date)[0]

@frappe.whitelist(methods=['GET'])
def details(company, key, days='7', warehouses=None, from_date=None, to_date=None, page=0):
    try: page=int(page)
    except (ValueError,TypeError): frappe.throw('Invalid page')
    if page<0 or page>1000:frappe.throw('Invalid page')
    result,data=load(company,days,warehouses,from_date,to_date)
    keys={'opening','closing','incoming','outgoing','purchases','sales','customer_returns','supplier_returns','adjustments','transfer_in','transfer_out','internal_transfer','consumption','production','valuation','other'}
    if key not in keys:frappe.throw('Invalid report')
    rows=data[key] if key in data else [r for r in data['movements'] if r['category']==key]
    # Hide zero-balance historical item/warehouse pairs from the stock detail.
    rows=[r for r in rows if dec(r.get('actual_qty')) or dec(r.get('stock_value_difference'))]
    visible=[]
    for r in rows[page*100:(page+1)*100]:
        visible.append({**r,'packages':str(dec(r['actual_qty']))})
    return {'rows':visible,'total':len(rows),'page':page,'currency':result['currency'],'from_date':result['from_date'],'to_date':result['to_date']}
