"""Add an explicit package UOM mapping without changing item units or transactions."""
import frappe
FIELD='custom_perla_package_uom'
OWNER='Grupo Perla Reports 0.7.3'
def install():
    if frappe.session.user!='Administrator':frappe.throw('Administrator required',frappe.PermissionError)
    name='Item-'+FIELD
    if frappe.db.exists('Custom Field',name):
        doc=frappe.get_doc('Custom Field',name)
        if doc.description!=OWNER or doc.fieldtype!='Link' or doc.options!='UOM':
            frappe.throw('Existing package UOM field differs; review before installing.')
    else:
        if frappe.get_meta('Item').has_field(FIELD):frappe.throw('Package UOM field already exists; review required.')
        frappe.get_doc(dict(doctype='Custom Field',dt='Item',fieldname=FIELD,label='Package UOM for reports',fieldtype='Link',options='UOM',insert_after='stock_uom',description=OWNER)).insert(ignore_permissions=True)
    frappe.clear_cache(doctype='Item')
    frappe.db.commit()
