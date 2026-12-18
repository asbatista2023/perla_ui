"""Targeted, reversible repair of the letterhead observed in Grupo Perla."""
import hashlib
import re
import frappe

NAME = 'Company Letterhead - Grey'
MARKER = '<!-- perla-language-056 -->'
LABELS = {'Sitio Web:': 'Website:', 'Correo electrónico:': 'Email:', 'Contacto:': 'Contact:'}
STYLE = '''<!-- perla-language-056 -->
{% if perla_hide_duplicate_number(doc) %}
<style>.invoice-title, .invoice-number { display: none !important; }</style>
{% endif %}
'''

def digest(text):
    return hashlib.sha256(text.encode()).hexdigest()

def revised_content(content):
    if MARKER in content:
        return content
    # Only labels in the observed contact-title element. Never contact values.
    pattern = re.compile(r'(<span\b[^>]*\bclass=["\']contact-title["\'][^>]*>)([^<]*)(</span>)', re.I)
    found = set()
    def replace(match):
        key = match[2].strip()
        if key not in LABELS: return match[0]
        found.add(key)
        return match[1] + '{{ _("' + LABELS[key] + '") }}' + match[3]
    result = pattern.sub(replace, content)
    if found != set(LABELS):
        raise ValueError('El membrete cambió; faltan las tres etiquetas esperadas. No se modifica.')
    if not re.search(r'class=["\']invoice-number["\']', content):
        raise ValueError('No se reconoce el número superior del membrete. No se modifica.')
    return STYLE + result

def require_admin():
    if frappe.session.user != 'Administrator':
        frappe.throw('Administrator required', frappe.PermissionError)

def plan():
    require_admin()
    if not frappe.db.exists('Letter Head', NAME):
        return {'status':'not_found','name':NAME}
    doc=frappe.get_doc('Letter Head', NAME)
    before=doc.content or ''
    try: after=revised_content(before)
    except ValueError as exc: return {'status':'manual_review','reason':str(exc),'name':NAME}
    return {'status':'unchanged' if before==after else 'ready','name':NAME,'before':before,'before_hash':digest(before),'after':after,'after_hash':digest(after)}

def apply(plan):
    require_admin()
    if isinstance(plan,str): plan=frappe.parse_json(plan)
    if plan.get('status')!='ready':return {'status':plan.get('status')}
    if plan.get('name')!=NAME:raise ValueError('Unexpected letterhead')
    doc=frappe.get_doc('Letter Head',NAME)
    if digest(doc.content or '')!=plan['before_hash']:raise ValueError('El membrete cambió después del respaldo')
    after=revised_content(doc.content or '')
    if digest(after)!=plan['after_hash']:raise ValueError('La propuesta no coincide')
    doc.content=after;doc.save();frappe.db.commit();frappe.clear_cache(doctype='Letter Head')
    return {'status':'applied','name':NAME}

def undo(plan):
    require_admin()
    if isinstance(plan,str):plan=frappe.parse_json(plan)
    if plan.get('status')!='ready':return
    if plan.get('name')!=NAME or digest(plan['before'])!=plan['before_hash']:raise ValueError('Invalid backup')
    doc=frappe.get_doc('Letter Head',NAME);current=digest(doc.content or '')
    if current==plan['before_hash']:return
    if current!=plan['after_hash']:raise ValueError('El membrete fue editado después; no se sobrescribe')
    doc.content=plan['before'];doc.save();frappe.db.commit();frappe.clear_cache(doctype='Letter Head')
