"""Local bench setup. None of these functions are HTTP endpoints."""
import hashlib
import secrets
import frappe
from frappe.utils import validate_email_address

ROLE = "Operador de Tesorería"
ACCESS = "Perla Treasury Access"
LOG = "Perla Treasury Operation"
DEBT = "Perla Treasury Debt"

def field(name, label, typ="Data", options=None, reqd=0):
    return dict(fieldname=name, label=label, fieldtype=typ, options=options, reqd=reqd, in_list_view=int(name in ("company","operator","party","amount","status")))

def custom(name, fields, autoname):
    if frappe.db.exists("DocType", name):
        meta = frappe.get_meta(name)
        if not meta.custom or any(not meta.has_field(f["fieldname"]) for f in fields):
            frappe.throw("Existe una definición incompatible de " + name)
        return
    frappe.get_doc(dict(doctype="DocType", name=name, module="Custom", custom=1, autoname=autoname,
        fields=fields, permissions=[dict(role="System Manager",read=1,write=1,create=1)],
        track_changes=1)).insert()

def install():
    if not frappe.db.exists("Role", ROLE):
        frappe.get_doc(dict(doctype="Role",role_name=ROLE,desk_access=0,home_page="/tesoreria")).insert()
    custom(ACCESS,[field("operator","Operador","Link","User",1),field("company","Empresa","Link","Company",1),
        field("accounts","Cajas y bancos autorizados (una cuenta por línea)","Small Text",reqd=1),
        field("enabled","Activo","Check")],"field:operator")
    custom(LOG,[field("operation_key","Clave",reqd=1),field("fingerprint","Resumen de solicitud"),field("voucher","Comprobante"),
        field("operator","Operador","Link","User"),field("company","Empresa","Link","Company"),
        field("details","Resultado","Long Text")],"field:operation_key")
    custom(DEBT,[field("company","Empresa","Link","Company",1),field("operator","Operador","Link","User",1),
        field("party_type","Tipo de tercero","Select","Customer\nSupplier",1),field("party","Tercero","Dynamic Link","party_type",1),
        field("amount","Importe","Currency","currency",1),field("currency","Moneda","Link","Currency",1),
        field("support","Referencia de respaldo","Small Text",reqd=1),field("status","Estado","Select","Pendiente\nVinculada",1),
        field("journal","Asiento confirmado","Link","Journal Entry")],"format:TES-DEU-{#####}")
    check()

def check():
    from perla_ui.payments import prepare, calculate
    assert callable(prepare) and callable(calculate)
    for name in (ACCESS, LOG, DEBT):
        assert frappe.db.exists("DocType",name) and frappe.db.table_exists(name, cached=False)
    assert "perla_ui.treasury_gate.request_allowed" in frappe.get_hooks("auth_hooks")
    assert frappe.db.exists("Role",ROLE)
    return "TESORERÍA VERIFICADA"

def service_id(company):
    return "gp-tes-" + hashlib.sha256(company.encode()).hexdigest()[:16] + "@erp.invalid"

def setup_operator(email, company, accounts, first_name=None):
    """Create a dedicated login and private service identity scoped to one company."""
    email = validate_email_address(email, throw=True).strip().lower()
    if not email or "," in email:
        frappe.throw("Indique un solo correo válido")
    if not frappe.db.exists("Company",company) or not isinstance(accounts,list) or not accounts:
        frappe.throw("Indique la empresa y al menos una cuenta existente")
    for name in accounts:
        if not frappe.db.exists("Account",dict(name=name,company=company,is_group=0,disabled=0,account_type=["in",["Cash","Bank"]])):
            frappe.throw("Caja o banco inválido para esta empresa: " + name)
    if len(set(accounts)) != len(accounts):
        frappe.throw("Cuenta repetida")
    account = service_id(company)
    if email.endswith("@erp.invalid") or email in ("administrator","guest"):
        frappe.throw("Use un correo propio del operador")
    if not frappe.db.exists("User",account):
        u=frappe.get_doc(dict(doctype="User",email=account,first_name="Servicio Tesorería",
             enabled=1,send_welcome_email=0,new_password=secrets.token_urlsafe(48),
             restrict_ip="127.0.0.1",roles=[dict(role="Accounts User")]))
        u.insert()
        frappe.get_doc(dict(doctype="User Permission",user=account,allow="Company",for_value=company,apply_to_all_doctypes=1)).insert()
    assert_service(company)
    if frappe.db.exists("User",email):
        if not frappe.db.exists(ACCESS,email):
            frappe.throw("Este correo ya pertenece a un usuario. Utilice un correo exclusivo de Tesorería.")
        if frappe.db.get_value(ACCESS,email,"company") != company:
            frappe.throw("El operador ya pertenece a otra empresa.")
    else:
        frappe.get_doc(dict(doctype="User",email=email,first_name=first_name or email.split("@")[0],
            user_type="Website User",send_welcome_email=0,enabled=1,roles=[dict(role=ROLE)])).insert()
    profile=frappe.get_doc(ACCESS,email) if frappe.db.exists(ACCESS,email) else frappe.new_doc(ACCESS)
    profile.update(dict(operator=email,company=company,accounts="\n".join(accounts),enabled=1))
    profile.save()
    exercise(email)
    return "Operador habilitado. Puede iniciar sesión en /tesoreria mediante restablecimiento de contraseña."

def assert_service(company):
    email=service_id(company)
    u=frappe.get_doc("User",email)
    permitted=frappe.get_all("User Permission",filters=dict(user=email,allow="Company"),fields=["for_value","apply_to_all_doctypes"])
    if (not u.enabled or u.api_key or u.restrict_ip != "127.0.0.1" or
        not ({"Accounts User"} <= {r.role for r in u.roles} <= {"Accounts User","Perla Catalog User"}) or len(permitted)!=1 or
        permitted[0].for_value != company or not permitted[0].apply_to_all_doctypes):
        frappe.throw("Revise los permisos de la cuenta de servicio")
    return email

def verify_operator(email):
    u=frappe.get_doc("User",email)
    if not u.enabled or u.user_type != "Website User" or {r.role for r in u.roles} != {ROLE}:
        frappe.throw("El usuario debe ser exclusivo de Tesorería")
    for dt in ("Stock Entry","Bin","Sales Invoice","Purchase Invoice","Payment Entry","Journal Entry"):
        for action in ("read","create","write","submit","cancel"):
            if frappe.has_permission(dt,action,user=email):
                frappe.throw("Permiso adicional del operador: " + dt + " / " + action)
    return True

def approve_debt(request, journal):
    """Admin links an existing posted journal. Never posts the debt twice."""
    from decimal import Decimal
    from perla_ui.treasury import journal_balance
    frappe.db.sql("select name from `tabPerla Treasury Debt` where name=%s for update",request)
    item=frappe.get_doc(DEBT,request)
    frappe.db.sql("select name from `tabJournal Entry` where company=%s and name=%s for update",(item.company,journal))
    if item.status=="Vinculada" and item.journal==journal:
        return journal
    if item.status!="Pendiente" or frappe.db.exists(DEBT,{"journal":journal,"status":"Vinculada"}):
        frappe.throw("Esta solicitud o este asiento ya está vinculado")
    row=journal_balance(item,frappe._dict(name=journal,party=item.party,party_type=item.party_type),False)
    if Decimal(str(row.amount))!=Decimal(str(item.amount)) or row.currency!=item.currency:
        frappe.throw("El saldo, el tercero y la moneda deben coincidir con el respaldo")
    item.update(dict(status="Vinculada",journal=journal))
    item.save()
    return journal

def exercise(email):
    """Read-only post-install verification under the actual operator's identity."""
    from perla_ui.treasury import dashboard
    verify_operator(email)
    company=frappe.db.get_value(ACCESS,email,"company")
    service=assert_service(company)
    for dt,act in (("Sales Invoice","read"),("Purchase Invoice","read"),("Payment Entry","create"),("Payment Entry","submit")):
        if not frappe.has_permission(dt,act,user=service):
            frappe.throw("Falta permiso para la cuenta de servicio: "+dt+" / "+act)
    saved=frappe.session.user
    try:
        frappe.set_user(email)
        for tab in ("Customer","Supplier","Advances","Cash","Journal Customer","Journal Supplier","Requests","History"):
            data=dashboard(tab)
            if not isinstance(data["rows"],list):
                frappe.throw("Respuesta inesperada en "+tab)
    finally:
        frappe.set_user(saved)
    return "PERFIL Y OCHO VISTAS COMPROBADOS"

def suspend():
    """Leave documents intact. Disable dedicated identities before reverting the image."""
    if not frappe.db.exists("DocType",ACCESS):
        return
    profiles=frappe.get_all(ACCESS,fields=["operator","company"])
    for item in profiles:
        for user in (item.operator,service_id(item.company)):
            if frappe.db.get_value("User",user,"enabled"):
                account=frappe.get_doc("User",user)
                account.enabled=0
                account.save()
    frappe.clear_cache()

def available(company=None):
    if company is None:
        return frappe.get_all("Company",pluck="name",order_by="name")
    return frappe.get_all("Account",filters={"company":company,"disabled":0,"is_group":0,"account_type":["in",["Cash","Bank"]]},
        fields=["name","account_currency"],order_by="name")
