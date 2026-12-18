"""Catalog requests become native Quotation drafts; seller approval gates invoicing."""
from decimal import Decimal, InvalidOperation
import frappe
from frappe.utils import now_datetime, nowdate, getdate
from perla_ui.catalog_rules import fingerprint

LINK = 'custom_perla_catalog_request'
REQUEST = 'Perla Catalog Request'


def manual_rate(company, value=None):
    if frappe.db.get_value('Company', company, 'default_currency') == 'USD':
        return 1.0
    try:
        rate = Decimal(str(value))
        if not rate.is_finite() or rate <= 0:
            raise ValueError()
        return float(rate)
    except (ValueError, InvalidOperation, TypeError):
        frappe.throw('Configure la tasa manual del catálogo: moneda contable por 1 USD.')


def _create_draft(request, conf):
    """Called only after the public payload and all item prices were validated."""
    if request.get('quotation'):
        return request.quotation
    if request.get('sales_invoice'):
        frappe.throw('Esta solicitud ya tiene factura. No se crea otra cotización.')
    rate = manual_rate(request.company, conf.get('manual_conversion_rate'))
    # A prospective customer, never an automatic permanent Customer or guessed match.
    existing = frappe.get_all('Lead', filters={'email_id':request.email}, pluck='name', limit_page_length=1, order_by='creation desc')
    if existing:
        lead_name = existing[0]
    else:
        lead = frappe.new_doc('Lead')
        lead.first_name = request.customer_name
        lead.email_id = request.email
        lead.phone = request.phone
        lead.status = 'Lead'
        lead.insert(ignore_permissions=True)
        lead_name = lead.name
    quote = frappe.new_doc('Quotation')
    quote.flags.ignore_permissions = True
    quote.quotation_to = 'Lead'
    quote.party_name = lead_name
    quote.company = request.company
    quote.transaction_date = nowdate()
    quote.order_type = 'Sales'
    quote.currency = 'USD'
    quote.conversion_rate = rate
    quote.selling_price_list = request.price_list
    quote.price_list_currency = 'USD'
    quote.plc_conversion_rate = rate
    quote.ignore_pricing_rule = 1
    quote.set(LINK, request.name)
    for line in request.items:
        quote.append('items', dict(item_code=line.item_code, qty=line.qty, uom=line.uom, rate=line.rate, warehouse=line.get('warehouse') or request.warehouse))
    quote.set_missing_values()
    quote.calculate_taxes_and_totals()
    quote.insert(ignore_permissions=True)
    request.db_set({'quotation':quote.name, 'status':'Awaiting Approval'}, update_modified=True)
    return quote.name


def create_draft(request, conf):
    # ERPNext get_lead_details checks read permission even for an insert with
    # ignore_permissions. Scope the service identity strictly to these generated
    # drafts, restoring it on success AND failure. This is not a whitelisted API.
    user = frappe.session.user
    try:
        frappe.set_user('Administrator')
        return _create_draft(request, conf)
    finally:
        frappe.set_user(user)


def signature(doc):
    """Protect the approved commercial values, excluding technical row metadata."""
    def number(value):
        return format(Decimal(str(value or 0)).normalize(), 'f')
    return fingerprint({
        'company':doc.company, 'currency':doc.currency,
        'customer':doc.get('party_name') if doc.doctype == 'Quotation' else doc.get('customer'),
        'rate':number(doc.conversion_rate),
        'items':[[row.item_code, row.uom, row.get('warehouse'), number(row.qty), number(row.rate), number(row.get('discount_percentage')), number(row.get('discount_amount'))] for row in doc.items],
        'taxes':[[row.get('charge_type'),row.get('account_head'),number(row.get('rate')),number(row.get('tax_amount')),row.get('included_in_print_rate') or 0] for row in (doc.get('taxes') or [])],
        'discount':[doc.get('apply_discount_on'),number(doc.get('additional_discount_percentage')),number(doc.get('discount_amount'))],
        'total':number(doc.grand_total)
    })


def locked_quote(request):
    if not request.get('quotation'):
        frappe.throw('Primero debe existir una cotización para esta solicitud.')
    frappe.db.sql('SELECT name FROM `tabQuotation` WHERE name=%s FOR UPDATE', (request.quotation,))
    quote = frappe.get_doc('Quotation', request.quotation)
    quote.check_permission('read')
    if quote.get(LINK) != request.name:
        frappe.throw('La cotización no corresponde a esta solicitud.')
    return quote


@frappe.whitelist(methods=['POST'])
def prepare(name):
    """Explicit conversion of pre-existing requests; never mass-converts history."""
    from perla_ui.catalog import require_internal, locked_request
    require_internal()
    if not frappe.has_permission('Quotation', 'create'):
        frappe.throw('No tiene permiso para crear cotizaciones.', frappe.PermissionError)
    request = locked_request(name)
    if request.assigned_to and request.assigned_to != frappe.session.user:
        frappe.throw('Otro vendedor atiende esta solicitud.')
    conf = frappe.get_cached_doc('Perla Catalog Settings')
    return create_draft(request, conf)


@frappe.whitelist(methods=['POST'])
def review_approval(name, customer, conversion_rate=None, recipient=None):
    from perla_ui.catalog import require_internal, locked_request
    require_internal()
    request = locked_request(name)
    if request.assigned_to and request.assigned_to != frappe.session.user:
        frappe.throw('Otro vendedor atiende esta solicitud.')
    quote = locked_quote(request)
    if quote.docstatus != 0:
        frappe.throw('Esta cotización ya no es un borrador. Abra su solicitud.')
    quote.check_permission('write')
    quote.check_permission('submit')
    client = frappe.get_doc('Customer', customer)
    client.check_permission('read')
    if quote.get('valid_till') and getdate(quote.valid_till) < getdate(nowdate()):
        frappe.throw('Actualice la vigencia de la cotización antes de aprobarla.')
    if quote.company != request.company or quote.currency != 'USD':
        frappe.throw('Conserve la empresa de la solicitud y la moneda USD.')
    if quote.quotation_to != 'Customer' or quote.party_name != customer:
        for key in ('customer_name','customer_address','shipping_address_name','address_display','shipping_address','contact_person','contact_display','contact_email','contact_mobile','contact_phone'):
            quote.set(key, None)
    quote.quotation_to = 'Customer'
    quote.party_name = customer
    quote.conversion_rate = manual_rate(quote.company, quote.conversion_rate if conversion_rate in (None, '') else conversion_rate)
    quote.price_list_currency = 'USD'
    quote.plc_conversion_rate = quote.conversion_rate
    quote.set_missing_values()
    quote.calculate_taxes_and_totals()
    from perla_ui.quotation_mail import clean_email
    selected_email = recipient if recipient is not None else quote.get('contact_email') or request.email
    if selected_email and not clean_email(selected_email):
        frappe.throw(frappe._('Enter one valid customer email address.'))
    quote.contact_email = clean_email(selected_email) or ''
    quote.save()
    request.db_set({'assigned_to':frappe.session.user,'status':'In Review'},update_modified=True)
    return {'quotation':quote.name,'customer':quote.party_name,'total':quote.grand_total,
        'currency':quote.currency,'conversion_rate':quote.conversion_rate,'signature':signature(quote),'recipient':quote.contact_email}


@frappe.whitelist(methods=['POST'])
def approve(name, customer, expected_hash, expected_email=None):
    from perla_ui.catalog import require_internal, locked_request
    require_internal()
    request = locked_request(name)
    if request.assigned_to and request.assigned_to != frappe.session.user:
        frappe.throw('Otro vendedor atiende esta solicitud.')
    quote = locked_quote(request)
    if quote.docstatus == 1:
        get_approved(request, customer)
        return quote.name
    if quote.docstatus != 0 or quote.quotation_to != 'Customer' or quote.party_name != customer:
        frappe.throw('Revise primero el cliente de la cotización.')
    quote.check_permission('write')
    quote.check_permission('submit')
    if quote.currency != 'USD' or quote.company != request.company:
        frappe.throw('La empresa o moneda no corresponde a la solicitud.')
    if quote.get('valid_till') and getdate(quote.valid_till) < getdate(nowdate()):
        frappe.throw('La cotización ha vencido. Revise su vigencia.')
    if not expected_hash or expected_hash != signature(quote):
        frappe.throw('La cotización cambió después de la revisión. Revísela nuevamente.')
    if expected_email is not None and expected_email != (quote.get('contact_email') or ''):
        frappe.throw(frappe._('The customer email changed. Review the quotation again.'))
    request.db_set({'assigned_to':frappe.session.user, 'approved_by':frappe.session.user,
        'approved_on':now_datetime(), 'approved_hash':signature(quote)}, update_modified=True)
    quote.submit()
    request.db_set('status','Approved',update_modified=True)
    return quote.name


def get_approved(request, customer=None):
    quote = locked_quote(request)
    if not request.get('approved_by') or not request.get('approved_on') or quote.docstatus != 1:
        frappe.throw('El vendedor debe aprobar la cotización antes de crear una factura.')
    if quote.quotation_to != 'Customer' or (customer and quote.party_name != customer):
        frappe.throw('El cliente debe coincidir con la cotización aprobada.')
    if quote.currency != 'USD' or quote.company != request.company or signature(quote) != request.get('approved_hash'):
        frappe.throw('Los datos aprobados han cambiado. Revise la cotización.')
    return quote


def before_submit(doc, method=None):
    name = doc.get(LINK)
    if not name:
        return
    request = frappe.get_doc(REQUEST, name)
    if (request.get('quotation') != doc.name or request.get('approved_by') != frappe.session.user
            or not request.get('approved_on') or signature(doc) != request.get('approved_hash')):
        frappe.throw('Apruebe esta cotización desde la solicitud del catálogo.')


def before_cancel(doc, method=None):
    name = doc.get(LINK)
    if not name:
        return
    request = frappe.get_doc(REQUEST, name)
    if request.get('sales_invoice') and frappe.db.get_value('Sales Invoice', request.sales_invoice, 'docstatus') != 2:
        frappe.throw('La cotización tiene una factura vinculada. Revise esa factura antes de cancelar.')


def on_cancel(doc, method=None):
    if doc.get(LINK):
        frappe.db.set_value(REQUEST, doc.get(LINK), {'approved_by':None,'approved_on':None,'approved_hash':None,'status':'Quotation Cancelled'})


def after_submit_update(doc, method=None):
    if doc.get(LINK):
        request = frappe.get_doc(REQUEST, doc.get(LINK))
        if signature(doc) != request.get('approved_hash'):
            frappe.throw('No se pueden modificar los importes de una cotización aprobada del catálogo.')


def validate_invoice(doc, method=None):
    if doc.get(LINK):
        request = frappe.get_doc(REQUEST, doc.get(LINK))
        quote = get_approved(request, doc.customer)
        if signature(doc) != signature(quote):
            frappe.throw('La factura debe conservar los productos e importes de la cotización aprobada.')
