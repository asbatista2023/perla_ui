"""Catalog publication scope and signed, warehouse-filtered public links."""
import base64
import hashlib
import hmac
import io
import json
from decimal import Decimal
import frappe
from perla_ui.catalog_setup import SETTINGS

PUBLIC_URL = 'https://erp.grupo-perla.com/catalogo'


def published_warehouses(conf):
    mode = conf.get('warehouse_mode') or 'Single'
    if mode == 'Single':
        names = [conf.warehouse] if conf.warehouse else []
    elif mode == 'Selected':
        names = [row.warehouse for row in (conf.get('warehouses') or [])]
    elif mode == 'All':
        names = frappe.get_all('Warehouse', filters={'company': conf.company, 'disabled': 0, 'is_group': 0}, pluck='name', order_by='name')
    else:
        frappe.throw('Modalidad de almacenes inválida.')
    if not names or len(names) != len(set(names)) or len(names) > 100:
        frappe.throw('Seleccione entre 1 y 100 almacenes, sin duplicados.')
    if mode != 'All':
        valid = frappe.get_all('Warehouse', filters={'name':['in',names], 'company':conf.company, 'disabled':0, 'is_group':0}, pluck='name')
        if set(valid) != set(names):
            frappe.throw('El almacén debe estar activo y pertenecer a la empresa del catálogo.')
    return sorted(names)


def _key():
    key = frappe.conf.get('encryption_key')
    if not key:
        frappe.throw('Falta la clave de firma del sitio. Contacte al administrador.')
    return str(key).encode()


def warehouse_id(name):
    return base64.urlsafe_b64encode(hashlib.sha256(name.encode()).digest()[:12]).decode()


def sign_scope(company, names):
    raw = json.dumps({'company':company, 'warehouses':sorted(warehouse_id(name) for name in names)}, separators=(',', ':'), ensure_ascii=False).encode()
    body = base64.urlsafe_b64encode(raw).decode().rstrip('=')
    signature = hmac.new(_key(), ('perla-catalog-v1:' + body).encode(), hashlib.sha256).hexdigest()
    return body + '.' + signature


def resolve_scope(conf, token=None):
    allowed = published_warehouses(conf)
    if not token:
        return allowed
    try:
        if not isinstance(token, str) or len(token) > 30000:
            raise ValueError()
        body, digest = token.rsplit('.', 1)
        expected = hmac.new(_key(), ('perla-catalog-v1:' + body).encode(), hashlib.sha256).hexdigest()
        if not hmac.compare_digest(expected, digest):
            raise ValueError()
        data = json.loads(base64.urlsafe_b64decode(body + '=' * (-len(body) % 4)))
        names = data['warehouses']
        if data['company'] != conf.company or not isinstance(names, list) or not names or any(not isinstance(x, str) for x in names):
            raise ValueError()
        lookup = {warehouse_id(name):name for name in allowed}
        if len(lookup) != len(allowed) or len(names) != len(set(names)) or not set(names).issubset(lookup):
            raise ValueError()
        return sorted(lookup[name] for name in names)
    except (ValueError, KeyError, TypeError, UnicodeError):
        frappe.throw('El enlace del catálogo ya no es válido. Solicite uno nuevo al vendedor.')


def permitted_warehouses(conf):
    published = published_warehouses(conf)
    # get_list, unlike get_all, enforces the current seller's Warehouse permissions.
    visible = frappe.get_list('Warehouse', filters={'name':['in',published], 'company':conf.company, 'disabled':0, 'is_group':0}, pluck='name', limit_page_length=101, order_by='name')
    return sorted(set(visible).intersection(published))


@frappe.whitelist(methods=['GET'])
def options():
    from perla_ui.catalog import require_internal
    require_internal()
    conf = frappe.get_cached_doc(SETTINGS)
    can_configure = frappe.has_permission(SETTINGS, 'write')
    names = []
    try:
        if conf.company and frappe.has_permission('Warehouse', 'read'):
            names = permitted_warehouses(conf)
    except (frappe.ValidationError, frappe.PermissionError):
        pass  # Keep configuration reachable even when incomplete or unauthorized.
    return dict(enabled=bool(conf.enabled), warehouses=names, can_configure=can_configure,
                opening_hours=conf.get('opening_hours') or '', delivery_methods=conf.get('delivery_methods') or '',
                show_out_of_stock=bool(conf.get('show_out_of_stock')), currency='USD',
                stock_display=conf.get('stock_display') or ('SoldOut' if conf.get('show_out_of_stock') else 'Hide'),
                opening_schedule=conf.get('opening_schedule') or '', delivery_options=conf.get('delivery_options') or '', modified=str(conf.modified))


@frappe.whitelist(methods=['POST'])
def share_link(warehouses):
    from perla_ui.catalog import require_internal, settings
    require_internal()
    conf = settings()
    try:
        names = json.loads(warehouses) if isinstance(warehouses, str) else warehouses
        if not isinstance(names, list) or not names or any(not isinstance(x, str) for x in names) or len(names) != len(set(names)):
            raise ValueError()
    except (ValueError, TypeError):
        frappe.throw('Seleccione al menos un almacén.')
    if not set(names).issubset(permitted_warehouses(conf)):
        frappe.throw('No tiene acceso a uno de los almacenes seleccionados.', frappe.PermissionError)
    url = PUBLIC_URL + '?scope=' + sign_scope(conf.company, names)
    # PyQRCode is a dependency of Frappe v16.53.0. Generated locally, no third party.
    import pyqrcode
    image = io.BytesIO()
    try:
        pyqrcode.create(url, error='L').svg(image, scale=4, xmldecl=False)
        qr = 'data:image/svg+xml;base64,' + base64.b64encode(image.getvalue()).decode()
    except ValueError:
        qr = None  # A long URL still supports copying/sharing without a QR.
    return dict(url=url, qr=qr)


def stock_map(conf, codes, names):
    bins = frappe.get_all('Bin', filters={'item_code':['in',codes], 'warehouse':['in',names]}, fields=['item_code','warehouse','actual_qty','reserved_qty'])
    stock = {}
    for row in bins:
        if row.warehouse not in names:
            continue
        qty = max(Decimal(0), Decimal(str(row.actual_qty or 0)) - Decimal(str(row.reserved_qty or 0)))
        stock.setdefault(row.item_code, {})[row.warehouse] = qty.quantize(Decimal('.001'), rounding='ROUND_DOWN')
    return stock


def allocate(product, qty, names):
    """Deterministic distribution, without reserving or moving inventory."""
    if product['_stock'] is None:
        return [(names[0], qty)]
    remaining = qty
    result = []
    for warehouse in names:
        available = product['_by_warehouse'].get(warehouse, Decimal(0))
        if product['whole']:
            available = available.to_integral_value(rounding='ROUND_FLOOR')
        take = min(available, remaining)
        if take > 0:
            result.append((warehouse, take))
            remaining -= take
        if not remaining:
            break
    if remaining:
        frappe.throw('La cantidad supera las existencias de los almacenes seleccionados.')
    return result


@frappe.whitelist(methods=['POST'])
def save_card(section, value, modified):
    """Allowlisted settings only, with native write permission and stale-edit protection."""
    from perla_ui.catalog import require_internal
    require_internal()
    doc = frappe.get_doc(SETTINGS)
    doc.check_permission('write')
    if str(doc.modified) != str(modified):
        frappe.throw('La configuración cambió. Cierre y abra el catálogo antes de guardar.')
    try:
        value = json.loads(value) if isinstance(value, str) else value
    except (ValueError, TypeError):
        frappe.throw('Configuración inválida.')
    if section == 'hours':
        import re
        if not isinstance(value, list) or len(value) != 7:
            frappe.throw('Indique los siete días de la semana.')
        labels = ['Lunes','Martes','Miércoles','Jueves','Viernes','Sábado','Domingo']
        clean=[];lines=[]
        for label, row in zip(labels,value):
            if not isinstance(row,dict) or type(row.get('enabled')) is not bool:
                frappe.throw('Día inválido.')
            start=row.get('start','');end=row.get('end','')
            if row['enabled'] and (not isinstance(start,str) or not isinstance(end,str) or not re.fullmatch(r'(?:[01]\d|2[0-3]):[0-5]\d',start) or not re.fullmatch(r'(?:[01]\d|2[0-3]):[0-5]\d',end) or start>=end):
                frappe.throw('La hora de cierre debe ser posterior a la apertura, dentro del mismo día.')
            clean.append(dict(enabled=row['enabled'],start=start if row['enabled'] else '',end=end if row['enabled'] else ''))
            lines.append(label+': '+(start+'–'+end if row['enabled'] else 'Cerrado'))
        doc.opening_schedule=json.dumps(clean)
        doc.opening_hours='\n'.join(lines)
    elif section == 'delivery':
        if not isinstance(value,list) or any(v not in ('Pickup','Delivery') for v in value) or len(set(value))!=len(value):
            frappe.throw('Formas de entrega inválidas.')
        doc.delivery_options=json.dumps(value)
        doc.delivery_methods=' · '.join('Recoger en tienda' if v=='Pickup' else 'Entrega a domicilio' for v in value)
    elif section == 'stock':
        if value not in ('Hide','SoldOut','Normal'):
            frappe.throw('Opción de inventario inválida.')
        doc.stock_display=value
        doc.show_out_of_stock=int(value!='Hide')
    else:
        frappe.throw('Sección no permitida.')
    doc.save()
    frappe.clear_cache(doctype=SETTINGS)
    return dict(modified=str(doc.modified))


def delivery_values(conf):
    try:
        values=json.loads(conf.get('delivery_options') or '[]')
        if not isinstance(values,list) or any(v not in ('Pickup','Delivery') for v in values) or len(values)!=len(set(values)):
            raise ValueError()
        return values
    except (ValueError,TypeError):
        frappe.throw('Revise las formas de entrega en la configuración del catálogo.')
