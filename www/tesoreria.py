import frappe
from frappe.sessions import get_csrf_token
from perla_ui.treasury import scope

no_cache = 1

def get_context(context):
    if frappe.session.user=="Administrator":
        frappe.local.flags.redirect_location="/desk"
        raise frappe.Redirect
    if frappe.session.user=="Guest":
        frappe.local.flags.redirect_location="/login?redirect-to=/tesoreria"
        raise frappe.Redirect
    profile=scope()
    context.company_name=profile.company
    context.operator=profile.operator
    context.page_lang="en" if (frappe.local.lang or "es").startswith("en") else "es"
    context.token=get_csrf_token()
    context.no_cache=1
    return context
