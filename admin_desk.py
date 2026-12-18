"""Select Desk only for the built-in administrator after successful authentication."""
import frappe

def after_login(login_manager):
    if login_manager.user == "Administrator" and frappe.session.user == "Administrator":
        frappe.local.flags.home_page = "/desk"

def check():
    from frappe.website.utils import get_home_page
    from perla_ui.treasury_gate import request_allowed
    from perla_ui.www.tesoreria import get_context
    if frappe.session.user != "Administrator":
        raise RuntimeError("La comprobación requiere una sesión local de Bench Administrator")
    account = frappe.db.get_value("User","Administrator",["enabled","user_type"],as_dict=True)
    if not account or not account.enabled or account.user_type != "System User":
        raise RuntimeError("Revise el estado y tipo del usuario Administrator")
    assert "perla_ui.admin_desk.after_login" in frappe.get_hooks("on_session_creation")
    request_allowed()
    after_login(frappe._dict(user="Administrator"))
    assert get_home_page()=="/desk"
    try:
        get_context(frappe._dict())
    except frappe.Redirect:
        assert frappe.local.flags.redirect_location=="/desk"
    else:
        raise RuntimeError("El portal no redirige al escritorio")
    return "RUTAS DE ADMINISTRATOR VERIFICADAS"
