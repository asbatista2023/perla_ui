"""Limit every authenticated operator HTTP request, including Desk and REST."""
import re
import frappe

API="/api/method/perla_ui.treasury."
ENDPOINTS=frozenset(API + fn for fn in ("dashboard","party_currency","preview","record","withdraw"))
SERVICE=re.compile(r"gp-tes-[0-9a-f]{16}@erp\.invalid\Z")

def request_allowed():
    user=frappe.session.user
    if not user or user in ("Guest","Administrator"):
        return
    if SERVICE.fullmatch(user):
        raise frappe.PermissionError
    if "Operador de Tesorería" not in frappe.get_roles(user):
        return
    path=frappe.request.path.rstrip("/") or "/"
    method=frappe.request.method
    cmd=frappe.form_dict.get("cmd")
    if path in ENDPOINTS and method=="POST" and not cmd:
        return
    if method=="GET" and not cmd and path in ("/tesoreria","/login","/update-password"):
        return
    if not cmd and path in ("/api/method/logout","/api/method/frappe.core.doctype.user.user.update_password") and method=="POST":
        return
    if path in ("/login","/","/api/method/login") and method=="POST" and cmd=="login":
        return
    if path=="/api/method/login" and method=="POST" and not cmd:
        return
    if path=="/" and method=="GET" and not cmd:
        from werkzeug.exceptions import HTTPException
        from werkzeug.utils import redirect
        raise HTTPException(response=redirect("/tesoreria",302))
    frappe.throw("Acceso limitado al portal de Tesorería",frappe.PermissionError)
