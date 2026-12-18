"""One language per authenticated user; no financial document writes."""
import json
import re
from pathlib import Path
import frappe
from frappe.translate import print_language

SUPPORTED = frozenset(('Sales Invoice', 'Purchase Invoice', 'Quotation'))
CATALOG = json.loads(Path(__file__).with_name('language_catalog.json').read_text())
REVERSE = {v: k for k, v in CATALOG.items()}

def user_language():
    forced = getattr(frappe.local, 'perla_approved_email_language', None)
    if forced in ('es', 'en'):
        return forced
    user = frappe.session.user
    if user == 'Guest':
        return 'en' if str(getattr(frappe.local, 'lang', 'es')).split('-')[0] == 'en' else 'es'
    value = frappe.db.get_value('User', user, 'language') or frappe.db.get_single_value('System Settings', 'language')
    return 'en' if str(value).split('-')[0] == 'en' else 'es'

@frappe.whitelist(methods=['POST'])
def set_language(language):
    if frappe.session.user == 'Guest':
        frappe.throw('Authentication required', frappe.PermissionError)
    if language not in ('es', 'en'):
        frappe.throw('Choose Español or English')
    # Current user only. The normal User controller validates access.
    user = frappe.get_doc('User', frappe.session.user)
    user.language = language
    user.save()
    frappe.clear_cache(user=frappe.session.user)
    return {'language': language}

def localize_template(source, language):
    """Translate authored HTML labels, never Jinja, attributes, scripts or data."""
    mapping = CATALOG if language == 'en' else REVERSE
    tokens = re.compile(r"{{.*?}}|{%.*?%}|{\#.*?\#}|<!--.*?-->|<(?:[^>\"']|\"[^\"]*\"|'[^']*')+>", re.S)
    output, last, opaque, raw_jinja = [], 0, None, False
    def text(value):
        key = value.strip()
        return value.replace(key, mapping[key], 1) if not opaque and not raw_jinja and key in mapping else value
    for match in tokens.finditer(source):
        output.append(text(source[last:match.start()]))
        token = match.group(); output.append(token); last = match.end()
        if re.match(r'{%[-+]?\s*raw\b', token): raw_jinja = True
        elif re.match(r'{%[-+]?\s*endraw\b', token): raw_jinja = False
        elif not raw_jinja:
            tag = re.match(r'<\s*(/?)\s*(script|style)\b', token, re.I)
            if tag:
                if tag.group(1): opaque = None
                else: opaque = tag.group(2).lower()
    output.append(text(source[last:]))
    return ''.join(output)


def pdf_body_html(jenv, template, print_format, args):
    from frappe.utils.pdf import pdf_body_html as render
    doc = args.get('doc')
    if not doc or doc.doctype not in SUPPORTED:
        return render(jenv=jenv, template=template, print_format=print_format, args=args)
    with print_language(user_language()):
        # Preserve the chosen format and layout. Standard formats stay untouched.
        if print_format and print_format.custom_format:
            from frappe.www.printview import get_print_format
            source = get_print_format(doc.doctype, print_format)
            template = jenv.from_string(localize_template(source, user_language()))
        return render(jenv=jenv, template=template, print_format=print_format, args=args)

def select_request_language(language):
    frappe.local.lang = language
    # Frappe's Jinja environment caches language-dependent globals.
    frappe.local.jenv_restricted = None
    frappe.local.jenv_unrestricted = None


def before_request():
    form = frappe.form_dict
    path = str(getattr(getattr(frappe.local, 'request', None), 'path', ''))
    command = str(form.get('cmd', ''))
    if frappe.session.user == 'Guest' or ('print' not in path and 'print' not in command):
        return
    doctype = form.get('doctype')
    if not doctype and form.get('doc'):
        try:
            doc = frappe.parse_json(form['doc'])
            doctype = doc.get('doctype') if isinstance(doc, dict) else form['doc']
        except (TypeError, ValueError):
            doctype = form['doc']  # get_html_and_style also accepts a DocType name
    if doctype in SUPPORTED:
        language = user_language()
        form['_lang'] = language
        if 'language' in form: form['language'] = language
        select_request_language(language)


def before_print(doc, method=None, *args, **kwargs):
    """Also cover Frappe's builder renderer, which bypasses pdf_body_html.

    Derived text is changed only in this print request, never saved to the DB.
    """
    if doc.doctype not in SUPPORTED:
        return
    select_request_language(user_language())
    from frappe.utils import money_in_words
    if doc.get('currency') and doc.get('grand_total') is not None:
        amount = doc.get('rounded_total') or doc.get('grand_total')
        doc.in_words = money_in_words(amount, doc.currency)


def translate_message(message):
    message = str(message)
    if user_language() != 'en':
        return message
    if message in CATALOG:
        return CATALOG[message]
    for es, en in ((': valor no válido', ': invalid value'), (': debe ser mayor que cero', ': must be greater than zero')):
        if message.endswith(es):
            key = message[:-len(es)]
            return CATALOG.get(key, key) + en
    return message


def perla_hide_duplicate_number(doc):
    form = getattr(frappe.local, 'form_dict', None) or frappe.form_dict
    format_name = form.get('print_format') or form.get('format')
    return doc.get('doctype') == 'Sales Invoice' and format_name == 'Sales Invoice Classic'

# Grupo Perla: preserve localization and decorate the rendered invoice.
_perla_existing_pdf_body = pdf_body_html

def pdf_body_html(jenv, template, print_format, args):
    from perla_ui.invoice_qr import append_html
    result = _perla_existing_pdf_body(jenv, template, print_format, args)
    return append_html(result, args.get('doc'))
