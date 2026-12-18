"""Private treasury portal. Clients submit intentions, never ERP documents or ledger entries."""
import copy
import hashlib
import json
from contextlib import contextmanager
from decimal import Decimal, InvalidOperation
from uuid import UUID
import frappe
from frappe.utils import getdate, nowdate
from perla_ui.treasury_setup import ACCESS, LOG, DEBT, ROLE, assert_service

PARTIES = {"Customer": ("Sales Invoice","customer","debit_to"), "Supplier": ("Purchase Invoice","supplier","credit_to")}

def fail(message):
    frappe.throw(frappe._(message))

def deny():
    frappe.throw(frappe._("Acceso restringido a Tesorería"), frappe.PermissionError)

def scope(lock=False):
    user = frappe.session.user
    if user == "Guest" or ROLE not in frappe.get_roles(user):
        deny()
    if lock:
        frappe.db.sql("select name from `tabPerla Treasury Access` where name=%s for update",user)
    profile = frappe.db.get_value(ACCESS, {"name":user,"enabled":1}, ["operator","company","accounts"],as_dict=True)
    if not profile:
        deny()
    names = [n.strip() for n in profile.accounts.splitlines() if n.strip()]
    profile.banks = frappe.get_all("Account",filters={"name":["in",names],"company":profile.company,"disabled":0,"is_group":0,
        "account_type":["in",["Bank","Cash"]]},fields=["name","account_currency","account_type"],order_by="name") if names else []
    if not profile.banks:
        deny()
    profile.base = frappe.get_cached_value("Company",profile.company,"default_currency")
    return profile

@contextmanager
def posting_identity(company):
    """Use only the company-scoped service account for native validation, restore original request state."""
    service = assert_service(company)
    local = frappe.local
    session = local.session
    saved = {k:getattr(local,k,None) for k in ("cache","form_dict","jenv_restricted","jenv_unrestricted","role_permissions","new_doc_templates","user_perms")}
    local.session = copy.copy(session)
    try:
        frappe.set_user(service)
        yield
    finally:
        local.session = session
        for key,value in saved.items():
            setattr(local,key,value)

def number(value):
    try:
        result=Decimal(str(value))
        if not result.is_finite() or result<=0:
            raise ValueError
        return result
    except (InvalidOperation,ValueError):
        fail("Indique un importe o tasa mayor que cero")

def d(value):
    return Decimal(str(value or 0))

def party_spec(kind):
    if kind not in PARTIES:
        fail("Seleccione cliente o proveedor")
    return PARTIES[kind]

def bank_for(s, name):
    for bank in s.banks:
        if bank.name == name:
            return bank
    deny()

def invoice_for(s, kind, name, lock=False):
    dt,party_key,account_key=party_spec(kind)
    fields=["name","company",party_key,"docstatus","is_return","currency","outstanding_amount","party_account_currency",
            "conversion_rate","due_date",account_key, "grand_total", "rounded_total"]
    inv=frappe.db.get_value(dt,{"company":s.company,"name":name,"docstatus":1,"is_return":0},fields,as_dict=True,for_update=lock)
    if not inv or d(inv.outstanding_amount)<=0:
        fail("No hay saldo abierto para esta referencia")
    inv.party=inv[party_key]
    inv.account=inv[account_key]
    return inv

def invoice_balance(row):
    currency = row.party_account_currency or row.currency
    return d(row.outstanding_amount) if currency==row.currency else d(row.outstanding_amount)/number(row.conversion_rate)

def debt_rows(s,kind,needle,offset):
    dt,party,unused=party_spec(kind)
    pattern="%"+needle+"%"
    rows=frappe.db.sql(f"""select name, {party} as party, due_date, currency, party_account_currency,
        conversion_rate,outstanding_amount,grand_total,rounded_total from `tab{dt}`
        where company=%s and docstatus=1 and is_return=0 and outstanding_amount>0 and (name like %s or {party} like %s)
        order by due_date,name limit 51 offset %s""",(s.company,pattern,pattern,offset),as_dict=True)
    return [dict(name=r.name,party=r.party,date=r.due_date,currency=r.currency,amount=float(invoice_balance(r)),
        total=r.rounded_total or r.grand_total) for r in rows]

def journal_rows(s,kind,needle,offset):
    party_spec(kind)
    pattern="%"+needle+"%"
    return frappe.db.sql("""select p.against_voucher_no as name,p.party,p.account_currency as currency,p.account,
        min(j.posting_date) as date,sum(p.amount_in_account_currency) as amount
        from `tabPayment Ledger Entry` p join `tabJournal Entry` j on j.name=p.against_voucher_no and j.company=p.company
        where p.against_voucher_type='Journal Entry' and p.company=%s and p.party_type=%s and p.delinked=0
        and j.docstatus=1 and (p.party like %s or j.name like %s)
        group by p.against_voucher_no,p.party,p.account_currency,p.account having sum(p.amount_in_account_currency)>0
        order by date,name,p.party,p.account limit 51 offset %s""",(s.company,kind,pattern,pattern,offset),as_dict=True)

def adv_rows(s,needle,offset):
    names=[b.name for b in s.banks]
    pattern="%"+needle+"%"
    return frappe.db.sql("""select name,party,party_type,posting_date as date,unallocated_amount as amount,
      if(payment_type='Receive',paid_from_account_currency,paid_to_account_currency) as currency
      from `tabPayment Entry` where company=%s and docstatus=1 and unallocated_amount>0 and
      ((payment_type='Receive' and party_type='Customer' and paid_to in %s) or
       (payment_type='Pay' and party_type='Supplier' and paid_from in %s)) and (party like %s or name like %s)
      order by posting_date desc,name desc limit 51 offset %s""",(s.company,names,names,pattern,pattern,offset),as_dict=True)

@frappe.whitelist()
def dashboard(tab="Customer",search="",offset=0):
    s=scope()
    pos=max(0,int(offset))
    needle=str(search or "").strip()[:140]
    totals=[]
    if tab in PARTIES:
        from perla_ui.treasury_balances import balances
        rows,totals=balances(frappe.db,s.company,tab,needle,pos)
    elif tab in ("Journal Customer","Journal Supplier"):
        rows=journal_rows(s,tab.split()[1],needle,pos)
    elif tab=="Advances":
        rows=adv_rows(s,needle,pos)
    elif tab=="Requests":
        rows=frappe.get_all(DEBT,filters={"company":s.company,"party":["like","%"+needle+"%"]},fields=["name","party","party_type","amount","currency","status","journal"],order_by="creation desc,name",start=pos,page_length=51)
    elif tab=="History":
        audit=frappe.get_all(LOG,filters={"company":s.company,"operator":s.operator,"voucher":["like","%"+needle+"%"]},
            fields=["voucher","creation","details"],order_by="creation desc,name",start=pos,page_length=51)
        rows=[]
        for item in audit:
            receipt=json.loads(item.details)
            op=receipt.get("operation",{})
            rows.append(dict(name=item.voucher,party=op.get("party") or op.get("name") or item.voucher,date=item.creation,
                amount=op.get("amount",op.get("applied",0)),currency=op.get("cash_currency",op.get("currency")),
                status="Pendiente" if op.get("action")=="Request" else "Registrado"))
    elif tab=="Cash":
        names=[b.name for b in s.banks]
        measures=frappe.db.sql("""select account, sum(if(posting_date=%s,debit_in_account_currency,0)) as incoming,
          sum(if(posting_date=%s,credit_in_account_currency,0)) as outgoing,
          sum(debit_in_account_currency-credit_in_account_currency) as balance from `tabGL Entry`
          where company=%s and is_cancelled=0 and account in %s and posting_date<=%s group by account""",
          (nowdate(),nowdate(),s.company,names,nowdate()),as_dict=True)
        by_name={m.account:m for m in measures}
        rows=[dict(name=b.name,currency=b.account_currency or s.base,**{k:(by_name.get(b.name) or {}).get(k,0)
            for k in ("incoming","outgoing","balance")}) for b in s.banks]
        return dict(rows=rows,more=False,company=s.company,today=nowdate(),accounts=s.banks,base=s.base)
    else:
        fail("Sección desconocida")
    modes=frappe.get_all("Mode of Payment",filters={"enabled":1,"type":["in",["Cash","Bank"]]},fields=["name","type"],order_by="name")
    return dict(rows=rows[:50],more=len(rows)>50,totals=totals,company=s.company,today=nowdate(),accounts=s.banks,modes=modes,base=s.base)

def client_data(payload):
    x=json.loads(payload) if isinstance(payload,str) else payload
    if not isinstance(x,dict):
        fail("Solicitud no válida")
    return frappe._dict(x)

def journal_balance(s,x,lock):
    if lock:
        frappe.db.sql("select name from `tabJournal Entry` where company=%s and name=%s for update",(s.company,x.name))
    rows=frappe.db.sql("""select p.account,p.account_currency as currency,sum(p.amount_in_account_currency) as amount
        from `tabPayment Ledger Entry` p join `tabJournal Entry` j on j.name=p.against_voucher_no and j.company=p.company
        where p.against_voucher_type='Journal Entry' and j.docstatus=1 and p.delinked=0 and p.company=%s and
        p.party_type=%s and p.party=%s and j.name=%s group by p.account,p.account_currency having sum(p.amount_in_account_currency)<>0""",
        (s.company,x.party_type,x.party,x.name),as_dict=True)
    if len(rows)!=1 or d(rows[0].amount)<=0:
        fail("El asiento requiere una única cuenta pendiente de este tercero")
    return rows[0]

def movement(s,x,lock):
    from perla_ui.payments import prepare,calculate
    from erpnext.accounts.party import get_party_account
    dt,unused,unused2=party_spec(x.party_type)
    bank=bank_for(s,x.account)
    currency=bank.account_currency or s.base
    if frappe.db.get_value("Mode of Payment",dict(name=x.mode,enabled=1),"type")!=bank.account_type:
        fail("La forma de pago debe corresponder a la caja o banco")
    if bank.account_type=="Bank" and not str(x.reference or "").strip():
        fail("Indique la referencia bancaria")
    if x.action == "Invoice":
        inv=invoice_for(s,x.party_type,x.name,lock)
        result=prepare(dt,inv.name,bank.name,currency,"Completo" if x.kind=="full" else "Parcial",x.rate,x.mode,nowdate(),x.amount,x.base_rate,
                       x.reference,notes="Tesorería · "+s.operator)
        calc=result["summary"]
        if abs(invoice_balance(inv)-(d(calc["invoice_applied"])+d(calc["invoice_remaining"])))>Decimal("0.00001"):
            fail("El saldo cambió durante la revisión")
        pe=frappe.get_doc(result["doc"])
        return pe,result["summary"],inv.currency
    if x.action not in ("Advance","Journal") or not frappe.db.exists(x.party_type,{"name":x.party,"disabled":0}):
        fail("Tercero u operación inválidos")
    receive=x.party_type=="Customer"
    if x.action=="Journal":
        row=journal_balance(s,x,lock)
        ledger,led_currency,balance=row.account,row.currency,d(row.amount)
    else:
        ledger=get_party_account(x.party_type,x.party,s.company)
        led_currency=frappe.get_cached_value("Account",ledger,"account_currency") or s.base
        balance=number(x.amount)/number(x.rate)
    calc=calculate(balance,led_currency,led_currency,s.base,currency,1,x.rate,
        "Completo" if x.action=="Advance" else "Parcial",x.amount,x.base_rate)
    if x.action=="Advance" and d(calc["payment_amount"])!=number(x.amount):
        fail("Compruebe los decimales del importe")
    party_amount=d(calc["ledger_applied"]).quantize(Decimal("0.01"))
    if party_amount<=0:
        fail("El equivalente es inferior a la precisión contable")
    pe=frappe.new_doc("Payment Entry")
    pe.update(dict(company=s.company,posting_date=nowdate(),payment_type="Receive" if receive else "Pay",party_type=x.party_type,
        party=x.party,mode_of_payment=x.mode,reference_no=x.reference or "",reference_date=nowdate(),
        paid_from=ledger if receive else bank.name,paid_to=bank.name if receive else ledger,
        paid_from_account_currency=led_currency if receive else currency,paid_to_account_currency=currency if receive else led_currency,
        paid_amount=float(party_amount if receive else calc["payment_amount"]),received_amount=float(calc["payment_amount"] if receive else party_amount),
        source_exchange_rate=float(calc["party_rate"] if receive else calc["bank_rate"]),
        target_exchange_rate=float(calc["bank_rate"] if receive else calc["party_rate"]),
        cost_center=frappe.get_cached_value("Company",s.company,"cost_center"),
        custom_remarks=1,remarks=f"Tesorería · {s.operator}\n1 {led_currency} = {calc['rate']} {currency}"))
    if x.action=="Journal":
        pe.append("references",dict(reference_doctype="Journal Entry",reference_name=x.name,allocated_amount=float(party_amount)))
    pe.run_method("validate")
    if abs(d(pe.difference_amount))>Decimal("0.000001") or pe.get("taxes"):
        fail("El documento requiere revisión contable")
    expected_account=pe.paid_to if receive else pe.paid_from
    actual_currency=pe.paid_from_account_currency if receive else pe.paid_to_account_currency
    actual_amount=pe.received_amount if receive else pe.paid_amount
    if expected_account!=bank.name or actual_currency!=led_currency or d(actual_amount)!=d(calc["payment_amount"]):
        fail("Las cuentas cambiaron al validar. Revise la configuración contable.")
    return pe,{k:float(v) for k,v in calc.items()},led_currency

def match_advance(s,x,lock):
    dt,unused,unused2=party_spec(x.party_type)
    if lock:
        frappe.db.sql("select name from `tabPayment Entry` where name=%s and company=%s for update",(x.advance,s.company))
    pe=frappe.get_doc("Payment Entry",x.advance)
    receive=x.party_type=="Customer"
    if pe.company!=s.company or pe.docstatus!=1 or pe.party_type!=x.party_type or pe.payment_type!=("Receive" if receive else "Pay"):
        deny()
    bank_for(s,pe.paid_to if receive else pe.paid_from)
    inv=invoice_for(s,x.party_type,x.name,lock)
    if pe.party!=inv.party or not d(pe.unallocated_amount)>0:
        fail("Seleccione una factura del mismo tercero con saldo pendiente")
    rec=frappe.get_doc("Payment Reconciliation")
    rec.company=s.company
    rec.party_type=x.party_type
    rec.party=pe.party
    rec.receivable_payable_account=inv.account
    if pe.book_advance_payments_in_separate_party_account:
        rec.default_advance_account=pe.paid_from if receive else pe.paid_to
    rec.payment_name=pe.name
    rec.invoice_name=inv.name
    rec.get_unreconciled_entries()
    pays=[p.as_dict() for p in rec.payments if p.reference_type=="Payment Entry" and p.reference_name==pe.name]
    invoices=[i.as_dict() for i in rec.invoices if i.invoice_type==dt and i.invoice_number==inv.name]
    if len(pays)!=1 or len(invoices)!=1:
        fail("El anticipo y la factura requieren revisión contable")
    rec.allocate_entries({"invoices":invoices,"payments":pays})
    if len(rec.allocation)!=1 or d(rec.allocation[0].allocated_amount)<=0:
        fail("No hay una asignación disponible")
    applied=d(rec.allocation[0].allocated_amount)
    return rec,dict(applied=float(applied),remaining=float(d(inv.outstanding_amount)-applied),
                    currency=inv.party_account_currency or inv.currency,advance=pe.name,name=inv.name)

def plan(s,x,lock=False):
    if x.action=="Request":
        party_spec(x.party_type)
        if not frappe.db.exists(x.party_type,{"name":x.party,"disabled":0}) or not frappe.db.exists("Currency",x.currency):
            fail("Revise el tercero y la moneda")
        if not str(x.support or "").strip():
            fail("Indique el comprobante o referencia que respalda la deuda")
        return None,dict(action=x.action,party=x.party,amount=float(number(x.amount)),currency=x.currency)
    with posting_identity(s.company):
        if x.action=="Apply":
            rec,out=match_advance(s,x,lock)
            return rec,dict(action=x.action,**out)
        pe,calc,currency=movement(s,x,lock)
        return pe,dict(action=x.action,party=pe.party,account=x.account,rate=calc["rate"],amount=calc["payment_amount"],
            cash_currency=bank_for(s,x.account).account_currency or s.base,currency=currency,
            applied=calc["invoice_applied"],remaining=calc["invoice_remaining"],name=x.name)

def digest(x):
    return hashlib.sha256(json.dumps(x,sort_keys=True,separators=(",",":"),default=str).encode()).hexdigest()

@frappe.whitelist(methods=["POST"])
def preview(payload):
    s=scope()
    _,out=plan(s,client_data(payload))
    return dict(summary=out,review=digest([s.operator,s.company,nowdate(),out]))

@frappe.whitelist(methods=["POST"])
def record(payload,review,request_id):
    s=scope(lock=True)
    x=client_data(payload)
    key=digest([s.operator,str(UUID(request_id))])
    fp=digest([x,review])
    prior=frappe.db.get_value(LOG,key,["fingerprint","details"],as_dict=True,for_update=True)
    if prior:
        if prior.fingerprint!=fp:
            fail("La referencia ya se utilizó para otra operación")
        earlier=json.loads(prior.details)
        if earlier.get("withdrawn"):
            fail("Esta confirmación fue descartada. Revise de nuevo.")
        return earlier
    doc,out=plan(s,x,True)
    if digest([s.operator,s.company,nowdate(),out])!=review:
        fail("El saldo o la fecha cambió. Revise de nuevo antes de confirmar.")
    if x.action=="Request":
        debt=frappe.get_doc(dict(doctype=DEBT,company=s.company,operator=s.operator,party_type=x.party_type,
            party=x.party,amount=out["amount"],currency=x.currency,support=x.support,status="Pendiente"))
        debt.insert(ignore_permissions=True)
        voucher=debt.name
    else:
        with posting_identity(s.company):
            if x.action=="Apply":
                doc.reconcile()
                voucher=x.advance
            else:
                doc.insert()
                doc.submit()
                receive=x.party_type=="Customer"
                cash_amount=doc.received_amount if receive else doc.paid_amount
                cash_account=doc.paid_to if receive else doc.paid_from
                if cash_account!=x.account or d(cash_amount)!=d(out["amount"]):
                    fail("El asiento difiere del movimiento revisado")
                if x.action=="Invoice":
                    dt,_,_=party_spec(x.party_type)
                    remaining=frappe.db.get_value(dt,x.name,["outstanding_amount","currency","party_account_currency","conversion_rate"],as_dict=True,for_update=True)
                    if abs(invoice_balance(remaining)-d(out["remaining"]))>Decimal("0.005"):
                        fail("El saldo contabilizado difiere del saldo revisado")
                voucher=doc.name
    result=dict(reference=voucher,operation=out)
    frappe.get_doc(dict(doctype=LOG,operation_key=key,fingerprint=fp,voucher=voucher,operator=s.operator,company=s.company,
        details=json.dumps(result,ensure_ascii=False,default=str))).insert(ignore_permissions=True)
    return result

@frappe.whitelist(methods=["POST"])
def withdraw(payload,review,request_id):
    """Serialize with record. A late retry cannot book after the request is withdrawn."""
    s=scope(lock=True)
    key=digest([s.operator,str(UUID(request_id))])
    fp=digest([client_data(payload),review])
    prior=frappe.db.get_value(LOG,key,["fingerprint","details"],as_dict=True,for_update=True)
    if prior:
        if prior.fingerprint!=fp:
            deny()
        return json.loads(prior.details)
    out={"withdrawn":True}
    frappe.get_doc(dict(doctype=LOG,operation_key=key,fingerprint=fp,operator=s.operator,company=s.company,
        details=json.dumps(out))).insert(ignore_permissions=True)
    return out

@frappe.whitelist(methods=["POST"])
def party_currency(party_type,party):
    from erpnext.accounts.party import get_party_account
    s=scope()
    party_spec(party_type)
    if not frappe.db.exists(party_type,{"name":party,"disabled":0}):
        fail("Tercero no disponible")
    with posting_identity(s.company):
        account=get_party_account(party_type,party,s.company)
        return frappe.get_cached_value("Account",account,"account_currency") or s.base
