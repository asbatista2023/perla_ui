"""Native submit notifications. Installation never sends historical documents."""
import frappe

RULES = {
    "Sales Invoice": "Grupo Perla - Enviar factura confirmada",
    "Quotation": "Grupo Perla - Enviar cotizacion confirmada",
}

def outgoing_ready():
    return bool(frappe.db.exists("Email Account", {"enable_outgoing": 1, "default_outgoing": 1}))


def rule_document(doctype, enabled):
    title = "Factura de venta" if doctype == "Sales Invoice" else "Cotización"
    condition = "doc.contact_email and not doc.is_return" if doctype == "Sales Invoice" else 'doc.contact_email and doc.quotation_to == "Customer"'
    return {
        "doctype": "Notification", "name": RULES[doctype], "enabled": int(enabled),
        "channel": "Email", "document_type": doctype, "event": "Submit",
        "condition_type": "Python", "condition": condition,
        "subject": title + " {{ doc.name }} · {{ doc.company }}",
        "message_type": "HTML",
        "message": "<p>Hola,</p><p>Adjuntamos su " + title.lower() + " <strong>{{ doc.name | e }}</strong>.</p><p>Gracias.<br>{{ doc.company | e }}</p>",
        "recipients": [{"receiver_by_document_field": "contact_email"}],
        "attach_print": 1, "attach_files": "", "send_system_notification": 0,
    }


def configure():
    # Called only by bench installation after its mandatory backup.
    if frappe.session.user != "Administrator":
        frappe.throw("Esta configuración requiere Administrator.", frappe.PermissionError)
    ready = outgoing_ready()
    result = {"created": [], "existing": [], "conflicts": [], "outgoing_ready": ready}
    for doctype, name in RULES.items():
        if frappe.db.exists("Notification", name):
            result["existing"].append(name)
            continue  # Never overwrite a rule the user may have edited.
        other = frappe.get_all("Notification", filters={"document_type": doctype, "event": "Submit", "channel": "Email", "enabled": 1}, pluck="name")
        if other:
            result["conflicts"].append(doctype)
            continue  # Avoid creating a second automatic delivery.
        rule = frappe.get_doc(rule_document(doctype, ready)).insert()
        result["created"].append({"name": rule.name, "modified": str(rule.modified)})
    frappe.db.commit()
    return result


@frappe.whitelist()
def delivery_status():
    if frappe.session.user == "Guest":
        frappe.throw("Se requiere iniciar sesión.", frappe.PermissionError)
    ready = outgoing_ready()
    return {"version": "0.5.2", "ready": {dt: bool(ready and frappe.db.get_value("Notification", name, "enabled")) for dt, name in RULES.items()}}


def undo(created):
    if frappe.session.user != "Administrator":
        frappe.throw("Esta configuración requiere Administrator.", frappe.PermissionError)
    if isinstance(created, str):
        created = frappe.parse_json(created)
    for record in created or []:
        if record.get("name") not in RULES.values():
            frappe.throw("Registro de recuperación inválido.")
        if not frappe.db.exists("Notification", record["name"]):
            continue
        doc = frappe.get_doc("Notification", record["name"])
        if str(doc.modified) != record.get("modified"):
            frappe.throw("La regla de correo fue editada después de instalar. Revísala antes de recuperar.")
        doc.enabled = 0
        doc.save()
    frappe.db.commit()
