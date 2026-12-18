"""Print-only integration. URLs contain no credentials. The ERP portal authorizes each read."""
from base64 import b64encode
from html import escape
from io import BytesIO
from urllib.parse import quote, urlencode

ORIGIN = "https://erp.grupo-perla.com"
ROUTES = {"Sales Invoice": "invoices", "Purchase Invoice": "purchase-invoices"}
MARKER = "perla-invoice-qr-v1"


def portal_url(doc):
    route = ROUTES.get(doc.get("doctype"))
    name = doc.get("name")
    if not route or doc.get("docstatus") != 1 or not isinstance(name, str) or not name:
        return None
    path = "/" + route + "/" + quote(name, safe="")
    return ORIGIN + "/login?" + urlencode({"redirect-to": path})


def label():
    import frappe
    language = str(getattr(frappe.local, "lang", "") or "es").lower()
    return "View invoice" if language.startswith("en") else "Ver factura"


def qr_image(link):
    from pyqrcode import create
    buf = BytesIO()
    create(link, error="M").svg(buf, scale=5, quiet_zone=4, background="#fff", xmldecl=False)
    return "data:image/svg+xml;base64," + b64encode(buf.getvalue()).decode("ascii")


def add_builder_section(layout, doc):
    link = portal_url(doc)
    if not link:
        return
    sections = layout.get("sections")
    if not isinstance(sections, list) or any(s.get("perla_qr") for s in sections):
        return
    sections.append({
        "perla_qr": True, "label": label(), "keep_together": True,
        "margin": {"top": 8, "right": 4, "bottom": 5, "left": 4},
        "columns": [{"label": "", "width": 100, "fields": [{
            "label": "", "custom": 1, "fieldtype": "Barcode", "fieldname": "custom_perla_invoice_qr",
            "renderer": "Barcode", "barcode_format": "QR", "barcode_value": link,
            "_qr_data_uri": qr_image(link), "width": "38mm"
        }]}],
    })


def append_html(html, doc):
    if doc is None:
        return html
    link = portal_url(doc)
    if not link or MARKER in html:
        return html
    image = qr_image(link)
    block = (f'<div id="{MARKER}" style="page-break-inside:avoid;padding:4mm;background:#fff">'
             f'<a href="{escape(link, quote=True)}" style="text-decoration:none;color:#0d3021">'
             f'<img alt="QR" width="144" height="144" style="width:38mm;height:38mm" '
             f'src="{image}"/><br>{label()}</a></div>')
    end = html.lower().rfind("</body>")
    return html + block if end < 0 else html[:end] + block + html[end:]
