"""Pure validation and money rules for the public USD catalog."""
import hashlib
import json
import re
from decimal import Decimal, InvalidOperation, ROUND_HALF_UP


def quantity(value, whole=False):
    try:
        result = Decimal(str(value))
    except (InvalidOperation, ValueError):
        raise ValueError('Cantidad inválida')
    if not result.is_finite() or result <= 0 or result > 1000000 or result.as_tuple().exponent < -3:
        raise ValueError('Cantidad fuera de rango (máximo tres decimales)')
    if whole and result != result.to_integral_value():
        raise ValueError('Esta unidad requiere cantidades enteras')
    return result


def clean_request(value):
    if isinstance(value, str):
        if len(value.encode()) > 20000:
            raise ValueError('Solicitud demasiado grande')
        value = json.loads(value)
    if not isinstance(value, dict):
        raise ValueError('Solicitud inválida')
    if value.get('website'):
        raise ValueError('Solicitud inválida')
    token = str(value.get('token', ''))
    if not re.fullmatch(r'[a-f0-9]{32}', token):
        raise ValueError('Identificador inválido')
    result = {'token': token}
    if value.get('delivery_method'):
        if value['delivery_method'] not in ('Pickup','Delivery'):
            raise ValueError('Forma de entrega inválida')
        result['delivery_method'] = value['delivery_method']
    for key, limit in [('customer_name', 140), ('email', 140), ('phone', 40), ('address', 500), ('tax_id', 60), ('notes', 1000)]:
        text = str(value.get(key, '')).strip()
        if len(text) > limit or any(ord(c) < 32 and c not in '\n\t' for c in text):
            raise ValueError('Datos de contacto inválidos')
        result[key] = text
    if not result['customer_name'] or not result['phone'] or not re.fullmatch(r'[^\s@]+@[^\s@]+\.[^\s@]+', result['email']):
        raise ValueError('Complete nombre, correo válido y teléfono')
    if result.get('delivery_method')=='Delivery' and not result['address']:
        raise ValueError('Indique la dirección de entrega')
    lines = value.get('items')
    if not isinstance(lines, list) or not 1 <= len(lines) <= 100:
        raise ValueError('Seleccione entre 1 y 100 productos')
    result['items'] = []
    seen = set()
    for line in lines:
        if not isinstance(line, dict):
            raise ValueError('Producto inválido')
        code = str(line.get('item_code', ''))
        if not code or len(code) > 140 or code in seen:
            raise ValueError('Producto vacío o repetido')
        seen.add(code)
        if not 1 <= len(str(line.get('revision', ''))) <= 64:
            raise ValueError('Referencia de precio inválida')
        result['items'].append({'item_code': code, 'qty': str(quantity(line.get('qty'))), 'revision': str(line.get('revision', ''))})
    return result


def fingerprint(value):
    return hashlib.sha256(json.dumps(value, sort_keys=True, ensure_ascii=False, separators=(',', ':')).encode()).hexdigest()


def amount(qty, rate):
    rate = Decimal(str(rate))
    if not rate.is_finite() or rate <= 0:
        raise ValueError('Precio inválido')
    return (quantity(qty) * rate).quantize(Decimal('.01'), rounding=ROUND_HALF_UP)
