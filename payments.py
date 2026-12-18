"""Manual currency payments. Preparation never inserts or submits a document."""
from decimal import Decimal, InvalidOperation, ROUND_HALF_UP
import frappe
from perla_ui.language import translate_message
from frappe.utils import getdate


def positive(value, label):
    try:
        n = Decimal(str(value))
    except (InvalidOperation, TypeError, ValueError):
        raise ValueError(label + ': valor no válido')
    if not n.is_finite() or n <= 0:
        raise ValueError(label + ': debe ser mayor que cero')
    return n


def calculate(balance, invoice_currency, ledger_currency, company_currency, payment_currency,
              historical_rate, manual_rate, kind, payment_amount=None, base_rate=None,
              ledger_precision=2, bank_precision=2):
    balance = positive(balance, 'Saldo')
    rate = positive(manual_rate, 'Tasa manual')
    if invoice_currency == payment_currency and rate != 1:
        raise ValueError('La tasa entre la misma moneda debe ser 1')
    if ledger_currency not in (invoice_currency, company_currency):
        raise ValueError('La moneda de la cuenta del tercero requiere el formulario completo')
    factor = Decimal(1) if ledger_currency == invoice_currency else positive(historical_rate, 'Tasa contable de la factura')
    base = Decimal(1) if invoice_currency == company_currency else rate if payment_currency == company_currency else positive(base_rate, 'Tasa a moneda base')
    qledger = Decimal(1).scaleb(-int(ledger_precision))
    qbank = Decimal(1).scaleb(-int(bank_precision))
    if kind == 'Completo':
        applied = balance
        bank = (balance / factor * rate).quantize(qbank, rounding=ROUND_HALF_UP)
    elif kind == 'Parcial':
        bank = positive(payment_amount, 'Importe del pago').quantize(qbank, rounding=ROUND_HALF_UP)
        applied = (bank / rate * factor).quantize(qledger, rounding=ROUND_HALF_UP)
    else:
        raise ValueError('Selecciona pago completo o parcial')
    if bank <= 0 or applied <= 0 or applied > balance:
        raise ValueError('El importe convertido debe ser mayor que cero y no superar el saldo')
    return dict(rate=rate, invoice_applied=applied/factor, ledger_applied=applied,
                payment_amount=bank, ledger_remaining=balance-applied,
                invoice_remaining=(balance-applied)/factor,
                party_rate=Decimal(1) if ledger_currency == company_currency else base,
                bank_rate=Decimal(1) if payment_currency == company_currency else base/rate)


@frappe.whitelist()
def prepare(doctype, name, account, payment_currency, kind, manual_rate, mode_of_payment,
            posting_date, payment_amount=None, base_rate=None, reference_no=None, notes=None, cash_only=0):
    if doctype not in ('Sales Invoice', 'Purchase Invoice'):
        frappe.throw(translate_message('Solo se admiten facturas de venta o compra'))
    frappe.has_permission('Payment Entry', ptype='create', throw=True)
    invoice = frappe.get_doc(doctype, name)
    invoice.check_permission('read')
    if invoice.docstatus != 1 or invoice.get('is_return') or invoice.outstanding_amount <= 0:
        frappe.throw(translate_message('La factura debe estar confirmada y tener saldo pendiente'))
    bank = frappe.get_doc('Account', account)
    bank.check_permission('read')
    company = frappe.get_doc('Company', invoice.company)
    if bank.company != invoice.company or bank.is_group or bank.disabled or bank.account_type not in ('Bank','Cash'):
        frappe.throw(translate_message('Selecciona una cuenta bancaria o caja de la empresa'))
    if str(cash_only) in ('1', 'True', 'true'):
        if doctype != 'Sales Invoice' or bank.account_type != 'Cash':
            frappe.throw(frappe._('Select a cash account for this sales receipt.'))
        mode = frappe.get_doc('Mode of Payment', mode_of_payment)
        mode.check_permission('read')
        if not mode.enabled or mode.type != 'Cash':
            frappe.throw(frappe._('Select an enabled cash payment method.'))
    bank_currency = bank.account_currency or company.default_currency
    if bank_currency != payment_currency:
        frappe.throw(translate_message('La cuenta debe estar en la moneda seleccionada para el pago'))
    if bank.account_type == 'Bank' and not reference_no:
        frappe.throw(translate_message('Indica la referencia bancaria del pago'))
    receive = doctype == 'Sales Invoice'
    pe = frappe.new_doc('Payment Entry')
    pe.company = invoice.company
    pe.payment_type = 'Receive' if receive else 'Pay'
    pe.party_type = 'Customer' if receive else 'Supplier'
    pe.party = invoice.customer if receive else invoice.supplier
    party_account = invoice.debit_to if receive else invoice.credit_to
    pe.paid_from = party_account if receive else account
    pe.paid_to = account if receive else party_account
    ledger_currency = invoice.party_account_currency or invoice.currency
    pe.paid_from_account_currency = ledger_currency if receive else bank_currency
    pe.paid_to_account_currency = bank_currency if receive else ledger_currency
    pe.posting_date = getdate(posting_date)
    pe.reference_date = pe.posting_date
    pe.reference_no = reference_no or ''
    pe.mode_of_payment = mode_of_payment
    pe.cost_center = invoice.get('cost_center') or company.cost_center
    try:
        calc = calculate(invoice.outstanding_amount, invoice.currency, ledger_currency,
                         company.default_currency, payment_currency, invoice.conversion_rate,
                         manual_rate, kind, payment_amount, base_rate,
                         pe.precision('paid_amount' if receive else 'received_amount') or 2,
                         pe.precision('received_amount' if receive else 'paid_amount') or 2)
    except ValueError as exc:
        frappe.throw(translate_message(str(exc)))
    # When bank and receivable/payable share the base currency, native Payment
    # Entry requires equal paid/received cash amounts. The historical invoice
    # allocation stays separate; an explicit FX row balances the difference.
    party_cash = calc['payment_amount'] if ledger_currency == bank_currency else calc['ledger_applied']
    pe.paid_amount = float(party_cash if receive else calc['payment_amount'])
    pe.received_amount = float(calc['payment_amount'] if receive else party_cash)
    pe.source_exchange_rate = float(calc['party_rate'] if receive else calc['bank_rate'])
    pe.target_exchange_rate = float(calc['bank_rate'] if receive else calc['party_rate'])
    pe.append('references',dict(reference_doctype=doctype, reference_name=name,
                                allocated_amount=float(calc['ledger_applied'])))
    manual_difference = Decimal(0)
    if ledger_currency == bank_currency:
        manual_difference = (calc['ledger_applied'] - calc['payment_amount']) * calc['party_rate']
        if not receive:
            manual_difference = -manual_difference
        manual_difference = manual_difference.quantize(Decimal(1).scaleb(-(pe.precision('difference_amount') or 2)), rounding=ROUND_HALF_UP)
        if manual_difference:
            if not company.exchange_gain_loss_account or not company.cost_center:
                frappe.throw(translate_message('Configura la cuenta de diferencias de cambio y el centro de coste de la empresa'))
            pe.append('deductions', dict(account=company.exchange_gain_loss_account,
                cost_center=company.cost_center, amount=float(manual_difference),
                description='Diferencia por tasa manual', is_exchange_gain_loss=0))
    pe.custom_remarks = 1
    pe.remarks = '\n'.join(filter(None,[
        f'Tasa manual: 1 {invoice.currency} = {calc["rate"]} {payment_currency}',
        f'Importe del pago: {calc["payment_amount"]} {payment_currency}',
        f'Aplicado a {name}: {calc["invoice_applied"]} {invoice.currency}',
        f'Tasa a moneda base: 1 {invoice.currency} = {base_rate} {company.default_currency}' if company.default_currency not in (invoice.currency,payment_currency) else '',
        str(notes or '')]))
    # Explicit rates above prevent automatic rate lookup. Native validation computes
    # realized FX and respects account, party, mandatory-field and allocation rules.
    pe.run_method('validate')
    if pe.get('taxes') or any(not row.is_exchange_gain_loss and not (
        manual_difference and row.description == 'Diferencia por tasa manual'
        and row.account == company.exchange_gain_loss_account
        and abs(row.amount - float(manual_difference)) < 0.000001
    ) for row in pe.get('deductions', [])):
        frappe.throw(translate_message('Este pago contiene retenciones o ajustes que requieren el formulario completo'))
    if abs(pe.difference_amount or 0) > 0.000001:
        frappe.throw(translate_message('Configura la cuenta de diferencias de cambio y el centro de coste de la empresa antes de registrar este pago'))
    if any(not row.account or not row.cost_center for row in pe.get('deductions', [])):
        frappe.throw(translate_message('Falta la cuenta de diferencias de cambio o el centro de coste'))
    if abs(pe.total_allocated_amount - float(calc['ledger_applied'])) > 0.000001:
        frappe.throw(translate_message('La asignación cambió al validar. Revisa el pago en el formulario completo'))
    return dict(doc=pe.as_dict(), summary={k:float(v) for k,v in calc.items()},
                invoice_currency=invoice.currency, payment_currency=payment_currency,
                company_currency=company.default_currency,
                exchange_difference=sum(row.amount for row in pe.get('deductions', [])))
