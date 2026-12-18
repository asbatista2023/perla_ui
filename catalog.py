"""Public catalog: allowlisted products, USD only, immutable request snapshots."""
import json
from decimal import Decimal
from urllib.parse import urlsplit, unquote
import frappe
from frappe.utils import nowdate, getdate
from perla_ui.catalog_rules import amount, clean_request, fingerprint, quantity
from perla_ui.catalog_setup import SETTINGS, REQUEST


def internal(user=None):
    user = user or frappe.session.user
    return user != 'Guest' and bool(frappe.db.exists('User', {'name': user, 'enabled': 1, 'user_type': 'System User'}))


def request_permission(doc=None, user=None, permission_type=None, **kwargs):
    if not internal(user):
        return False
    return True  # Frappe 16 hooks are deny-only: allow normal role/User Permission checks.


def request_query(user=None):
    return '' if internal(user) else '1=0'


def settings_validate(doc, method=None):
    from perla_ui.catalog_scope import delivery_values
    delivery_values(doc)
    if doc.get('stock_display') not in (None,'','Hide','SoldOut','Normal'):
        frappe.throw('Opción de productos sin stock inválida.')
    if not doc.enabled:
        return
    if not doc.company or not doc.products:
        frappe.throw('Seleccione empresa, almacén y productos antes de habilitar el catálogo.')
    pl = frappe.get_doc('Price List', doc.price_list)
    from perla_ui.catalog_scope import published_warehouses
    published_warehouses(doc)
    if not pl.enabled or not pl.selling or pl.currency != 'USD':
        frappe.throw('El catálogo requiere una lista de venta habilitada en USD.')
    from perla_ui.catalog_quotes import manual_rate
    manual_rate(doc.company, doc.get('manual_conversion_rate'))
    codes = [p.item_code for p in doc.products]
    if len(codes) != len(set(codes)) or len(codes) > 500:
        frappe.throw('Máximo 500 productos, sin duplicados.')


def settings():
    conf = frappe.get_cached_doc(SETTINGS)
    if not conf.enabled:
        frappe.throw('El catálogo todavía no está disponible.', frappe.PermissionError)
    settings_validate(conf)
    return conf


def throttle(action, limit):
    # request_ip is populated by Frappe; deployment must trust only its own proxy.
    ip = getattr(frappe.local, 'request_ip', None) or 'unknown'
    cache = frappe.cache
    key = 'perla_catalog:' + action + ':' + fingerprint([frappe.local.site, ip])
    n = cache.incr(key)
    if n == 1:
        cache.expire(key, 60)
    if n > limit:
        frappe.throw('Demasiadas solicitudes. Espere un minuto.', frappe.ValidationError)


def public_image(value):
    value = str(value or '')
    # Only public files hosted by this ERP. No private files or remote tracking URLs.
    decoded = unquote(value)
    parsed = urlsplit(value)
    return value if decoded.startswith('/files/') and not parsed.netloc and not parsed.query and not parsed.fragment and '..' not in decoded and '\\' not in decoded and all(ord(c) >= 32 for c in decoded) else ''


def products(conf, scope=None):
    codes = [p.item_code for p in conf.products]
    if not codes:
        return []
    items = frappe.get_all('Item', filters={'name':['in',codes], 'disabled':0, 'is_sales_item':1, 'has_variants':0}, fields=['name','item_name','item_group','image','stock_uom','is_stock_item'])
    prices = frappe.get_all('Item Price', filters={'item_code':['in',codes], 'price_list':conf.price_list, 'currency':'USD'}, fields=['item_code','price_list_rate','uom','valid_from','valid_upto','customer','supplier','batch_no'])
    from perla_ui.catalog_scope import resolve_scope, stock_map
    names = resolve_scope(conf, scope)
    warehouse_stock = stock_map(conf, codes, names)
    stock = {code:sum(values.values(), Decimal(0)) for code,values in warehouse_stock.items()}
    whole = set(frappe.get_all('UOM', filters={'must_be_whole_number':1}, pluck='name'))
    published = {p.item_code:p for p in conf.products}
    today = getdate(nowdate())
    result = []
    for item in items:
        matching = [p for p in prices if p.item_code == item.name and (not p.uom or p.uom == item.stock_uom) and not p.customer and not p.supplier and not p.batch_no and (not p.valid_from or getdate(p.valid_from) <= today) and (not p.valid_upto or getdate(p.valid_upto) >= today)]
        # Ambiguous prices are excluded, never silently chosen.
        rates = {Decimal(str(p.price_list_rate)) for p in matching}
        if len(rates) != 1:
            continue
        rate = next(iter(rates))
        if not rate.is_finite() or rate <= 0:
            continue
        if item.stock_uom in whole:
            warehouse_stock[item.name] = {wh:qty.to_integral_value(rounding='ROUND_FLOOR') for wh,qty in warehouse_stock.get(item.name, {}).items()}
            stock[item.name] = sum(warehouse_stock[item.name].values(), Decimal(0))
        row = published[item.name]
        product = dict(item_code=item.name, item_name=row.public_name or item.item_name, description=row.public_description or '', category=item.item_group, image=public_image(item.image), uom=item.stock_uom, whole=item.stock_uom in whole, rate=format(rate,'f'), currency='USD', available=not item.is_stock_item or stock.get(item.name,Decimal(0)) > 0)
        product['revision'] = fingerprint([product,conf.company,names,conf.price_list])
        # Private availability retained only for submission validation.
        product['_stock'] = stock.get(item.name,Decimal(0)) if item.is_stock_item else None
        product['_by_warehouse'] = warehouse_stock.get(item.name, {})
        mode=conf.get('stock_display') or ('Hide' if conf.get('show_out_of_stock') in (0,'0') else 'SoldOut')
        product['stock_display']=mode
        if mode == 'Hide' and not product['available']:
            continue
        result.append(product)
    return sorted(result,key=lambda p:p['item_name'].casefold())


@frappe.whitelist(allow_guest=True, methods=['GET'])
def listing(scope=None):
    throttle('read', 90)
    conf = settings()
    from perla_ui.catalog_scope import delivery_values
    result = products(conf, scope)
    for row in result:
        row.pop('_stock',None)
        row.pop('_by_warehouse',None)
    return dict(store_name=conf.store_name, contact=conf.public_contact or '', currency='USD', products=result, opening_hours=conf.get('opening_hours') or '', delivery_methods=conf.get('delivery_methods') or '', delivery_options=delivery_values(conf))


@frappe.whitelist(allow_guest=True, methods=['POST'])
def submit(payload, scope=None):
    throttle('submit', 8)
    try:
        data = clean_request(payload)
    except (ValueError,TypeError,json.JSONDecodeError) as e:
        frappe.throw(str(e))
    conf = settings()
    from perla_ui.catalog_scope import delivery_values
    delivery_options=delivery_values(conf)
    if delivery_options and data.get('delivery_method') not in delivery_options:
        frappe.throw('Seleccione una forma de entrega disponible.')
    if data.get('delivery_method') and data['delivery_method'] not in delivery_options:
        frappe.throw('La forma de entrega seleccionada ya no está disponible.')
    token = data['token']
    from perla_ui.catalog_scope import resolve_scope, allocate
    names = resolve_scope(conf, scope)
    hashed = fingerprint([data, names])
    name = 'CAT-' + token
    # Redis lock + DB transaction protect retries from duplicate requests and alerts.
    with frappe.cache.lock('perla_catalog_lock:'+frappe.local.site+':'+token, timeout=45, blocking_timeout=5):
        existing = frappe.db.get_value(REQUEST,name,['payload_hash'],as_dict=True)
        if existing:
            if existing.payload_hash != hashed:
                frappe.throw('Esta solicitud cambió; vuelva a revisar el carrito.')
            return {'reference':name}
        rows = {p['item_code']:p for p in products(conf, scope)}
        lines = []
        total = Decimal('0')
        for requested in data['items']:
            p = rows.get(requested['item_code'])
            if not p or not p['available'] or p['revision'] != requested['revision']:
                frappe.throw('Cambió el precio o la disponibilidad. Actualice el catálogo y revise el carrito.')
            try:
                qty = quantity(requested['qty'],p['whole'])
            except ValueError as e:
                frappe.throw(str(e))
            if p['_stock'] is not None and qty > p['_stock']:
                frappe.throw('Cantidad superior a la disponibilidad de ' + p['item_name'])
            for warehouse, allocated in allocate(p, qty, names):
                subtotal = amount(allocated, p['rate'])
                total += subtotal
                lines.append(dict(item_code=p['item_code'],item_name=p['item_name'],qty=str(allocated),uom=p['uom'],currency='USD',rate=p['rate'],amount=str(subtotal),warehouse=warehouse))
        if len(lines) > 500:
            frappe.throw('La solicitud requiere demasiadas partidas de almacén. Divídala en solicitudes más pequeñas.')
        doc = frappe.get_doc(dict(doctype=REQUEST,name=name,**{k:data.get(k,'') for k in ('customer_name','email','phone','address','tax_id','notes','delivery_method')},company=conf.company,warehouse=names[0],warehouse_scope=json.dumps(names),currency='USD',price_list=conf.price_list,items=lines,total=str(total),payload_hash=hashed,status='New'))
        doc.insert(ignore_permissions=True, set_name=name)
        from perla_ui.catalog_quotes import create_draft
        create_draft(doc, conf)
        users = frappe.get_all('User',filters={'enabled':1,'user_type':'System User'},pluck='name')
        for user in users:
            frappe.get_doc(dict(doctype='Notification Log',type='Perla Catalog',for_user=user,from_user='Administrator',subject='Cotización pendiente de aprobación · '+name,title='Nueva cotización del catálogo',document_type=REQUEST,document_name=name,email_content='Cotización en USD pendiente de aprobación por el vendedor.')).insert(ignore_permissions=True)
        # Commit before releasing lock; a retry can now see the completed record.
        frappe.db.commit()
        return {'reference':name}


def require_internal():
    if not internal():
        frappe.throw('Acceso exclusivo de usuarios internos.',frappe.PermissionError)


def locked_request(name):
    frappe.db.sql('SELECT name FROM `tabPerla Catalog Request` WHERE name=%s FOR UPDATE',(name,))
    doc=frappe.get_doc(REQUEST,name)
    doc.check_permission('read')
    return doc


@frappe.whitelist(methods=['POST'])
def claim(name):
    require_internal()
    doc=locked_request(name)
    if doc.assigned_to and doc.assigned_to != frappe.session.user:
        frappe.throw('Otro usuario ya atiende esta solicitud.')
    if doc.get('approved_by') or doc.sales_invoice:
        frappe.throw('Esta solicitud ya fue aprobada o facturada.')
    doc.db_set({'assigned_to':frappe.session.user,'status':'In Review'},update_modified=True)
    return doc.name


@frappe.whitelist(methods=['POST'])
def create_invoice(name, customer=None, conversion_rate=None):
    require_internal()
    if not frappe.has_permission('Sales Invoice','create'):
        frappe.throw('No tiene permiso para crear facturas.',frappe.PermissionError)
    doc=locked_request(name)
    if doc.assigned_to and doc.assigned_to != frappe.session.user:
        frappe.throw('Otro usuario atiende esta solicitud.')
    if doc.sales_invoice:
        invoice=frappe.get_doc('Sales Invoice',doc.sales_invoice)
        invoice.check_permission('read')
        return invoice.name
    from perla_ui.catalog_quotes import get_approved, LINK
    quote = get_approved(doc, customer)
    if conversion_rate not in (None, '') and Decimal(str(conversion_rate)) != Decimal(str(quote.conversion_rate)):
        frappe.throw('La tasa debe coincidir con la cotización aprobada.')
    client=frappe.get_doc('Customer',quote.party_name)
    client.check_permission('read')
    invoice=frappe.new_doc('Sales Invoice')
    invoice.company=quote.company
    invoice.customer=quote.party_name
    invoice.currency='USD'
    invoice.conversion_rate=quote.conversion_rate
    invoice.selling_price_list=quote.selling_price_list
    invoice.price_list_currency='USD'
    invoice.plc_conversion_rate=quote.conversion_rate
    invoice.ignore_pricing_rule=1
    invoice.update_stock=1
    invoice.set_warehouse=doc.warehouse
    invoice.set(LINK, doc.name)
    for key in ('apply_discount_on','additional_discount_percentage','discount_amount','taxes_and_charges','terms'):
        invoice.set(key, quote.get(key))
    for line in quote.items:
        invoice.append('items', {key:line.get(key) for key in ('item_code','item_name','description','qty','uom','conversion_factor','rate','price_list_rate','discount_percentage','discount_amount','warehouse')})
    for row in (quote.get('taxes') or []):
        invoice.append('taxes', {key:row.get(key) for key in ('charge_type','account_head','description','rate','tax_amount','included_in_print_rate','row_id','cost_center')})
    invoice.set_missing_values()
    invoice.calculate_taxes_and_totals()
    invoice.insert()
    doc.db_set({'assigned_to':frappe.session.user,'sales_invoice':invoice.name,'status':'Draft Created'},update_modified=True)
    return invoice.name


def user_changed(doc,method=None):
    if not frappe.db.exists('Role','Perla Catalog User'):
        return
    present=frappe.db.exists('Has Role',{'parent':doc.name,'parenttype':'User','role':'Perla Catalog User'})
    allowed=doc.enabled and doc.user_type=='System User' and doc.name!='Guest'
    if allowed and not present:
        frappe.get_doc(dict(doctype='Has Role',parent=doc.name,parenttype='User',parentfield='roles',role='Perla Catalog User')).db_insert()
    elif not allowed and present:
        frappe.db.delete('Has Role',{'parent':doc.name,'parenttype':'User','role':'Perla Catalog User'})
    frappe.clear_cache(user=doc.name)
