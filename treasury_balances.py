"""Documentos abiertos por tercero, en la moneda de cada saldo."""
def balances(db, company, kind, needle, offset):
    doctype, party = {"Customer": ("Sales Invoice", "customer"),
                      "Supplier": ("Purchase Invoice", "supplier")}[kind]
    documents = f"""
        select 'Invoice' as source, name, {party} as party, due_date as date,
               currency, ifnull(nullif(rounded_total,0), grand_total) as total,
               case when coalesce(nullif(party_account_currency,''), currency)=currency
                    then outstanding_amount else outstanding_amount/nullif(conversion_rate,0) end as amount,
               '' as account
        from `tab{doctype}`
        where company=%s and docstatus=1 and is_return=0 and outstanding_amount>0
              and (name like %s or {party} like %s)
        union all
        select 'Journal', j.name, p.party, j.posting_date, p.account_currency, null,
               sum(p.amount_in_account_currency), p.account
        from `tabPayment Ledger Entry` p join `tabJournal Entry` j
          on j.name=p.against_voucher_no and j.company=p.company
        where j.company=%s and j.docstatus=1 and p.against_voucher_type='Journal Entry'
              and p.party_type=%s and p.delinked=0 and (j.name like %s or p.party like %s)
        group by j.name,j.posting_date,p.party,p.account_currency,p.account
        having sum(p.amount_in_account_currency)>0"""
    term = "%" + needle + "%"
    params = (company, term, term, company, kind, term, term)
    rows = db.sql("select * from (" + documents + ") docs order by date,name,source,party,currency,account limit 51 offset %s",
                  (*params, offset), as_dict=True)
    totals = db.sql("select currency,count(*) as count,sum(amount) as amount from (" + documents +
                    ") docs group by currency order by currency", params, as_dict=True)
    return rows, totals
