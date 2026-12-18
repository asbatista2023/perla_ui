"""Read-only, permission-aware overview. One request, no financial writes or FX guesses."""
import frappe
from frappe.utils import nowdate, add_days


def internal():
    user=frappe.session.user
    if user=='Guest' or not frappe.db.exists('User',{'name':user,'enabled':1,'user_type':'System User'}):
        frappe.throw(frappe._('Not permitted'),frappe.PermissionError)


def rows(doctype, limit=1001, **kwargs):
    if not frappe.has_permission(doctype,'read'):
        return None
    try:
        result=frappe.get_list(doctype,limit_page_length=limit,**kwargs)
    except frappe.PermissionError:
        return None
    if limit==1001 and len(result)>=1001:
        frappe.throw(frappe._('Too many result groups. Select a shorter period.'))
    return result


@frappe.whitelist(methods=['GET'])
def companies():
    internal()
    return frappe.get_list('Company',fields=['name','default_currency'],order_by='name',limit_page_length=0)


@frappe.whitelist(methods=['GET'])
def snapshot(company, days=1):
    internal()
    if str(days) not in ('1','7','30','365'):
        frappe.throw(frappe._('Invalid period'))
    doc=frappe.get_doc('Company',company)
    doc.check_permission('read')
    end=nowdate();start=str(add_days(end,-int(days)+1));trend_start=str(add_days(end,-6))
    invoices={'company':company,'docstatus':1,'is_return':0,'posting_date':['between',[start,end]]}
    # All lists use Frappe row/role/User Permission filters. Never get_all/SQL.
    totals=rows('Sales Invoice',filters=invoices,
                fields=['currency',{'SUM':'grand_total','as':'amount'},{'COUNT':'name','as':'count'}],
                group_by='currency',order_by='currency')
    balances=rows('Sales Invoice',filters={**invoices,'outstanding_amount':['>',0]},
                  fields=['party_account_currency',{'SUM':'outstanding_amount','as':'amount'}],
                  group_by='party_account_currency',order_by='party_account_currency')
    receipts=rows('Payment Entry',filters={'company':company,'docstatus':1,'payment_type':'Receive','posting_date':['between',[start,end]]},
                  fields=['paid_to_account_currency',{'SUM':'received_amount','as':'amount'}],
                  group_by='paid_to_account_currency',order_by='paid_to_account_currency')
    states=rows('Sales Invoice',filters=invoices,fields=['status',{'COUNT':'name','as':'count'}],group_by='status',order_by='status')
    trend=rows('Sales Invoice',filters={**invoices,'posting_date':['between',[trend_start,end]]},
               fields=['currency','posting_date',{'SUM':'grand_total','as':'amount'}],group_by='currency, posting_date',order_by='posting_date, currency')
    recent=rows('Sales Invoice',limit=6,filters=invoices,fields=['name','customer_name','currency','grand_total','status','outstanding_amount'],order_by='posting_date desc, creation desc')
    # Only six recent documents are exposed, not all invoice data.
    if recent is not None:recent=recent[:6]
    quotes=rows('Perla Catalog Request',filters={'company':company,'status':['in',['New','Awaiting Approval','In Review']]},fields=[{'COUNT':'name','as':'count'}],order_by='')
    return dict(company=company,currency=doc.default_currency,from_date=start,to_date=end,trend_from=trend_start,
                sales=totals,receipts=receipts,balances=balances,states=states,trend=trend,recent=recent,quotes=quotes)
