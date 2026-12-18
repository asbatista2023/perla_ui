(() => {
'use strict';
if (!window.frappe || window.__perlaCatalogForms) return;
window.__perlaCatalogForms = true;
const es=()=>!String(frappe.boot?.lang||'es').startsWith('en');
const call=(method,args,frm,done)=>frappe.call({method,args,freeze:true,callback(r){frm.reload_doc();if(done)done(r.message);}});
function approve(frm){
 const d=new frappe.ui.Dialog({title:es()?'Aprobar cotización':'Approve quotation',fields:[
 {fieldname:'customer',label:es()?'Cliente verificado':'Verified customer',fieldtype:'Link',options:'Customer',reqd:1},
 {fieldname:'recipient',label:es()?'Correo del cliente para la cotización aprobada':'Customer email for the approved quotation',fieldtype:'Data',options:'Email',default:frm.doc.email||''},
 {fieldname:'conversion_rate',label:es()?'Tasa manual: moneda contable por 1 USD (opcional si conserva la tasa revisada)':'Manual rate: company currency per USD (optional to retain reviewed rate)',fieldtype:'Float'}],
 primary_action_label:es()?'Revisar aprobación':'Review approval',primary_action(values){
  d.get_primary_btn().prop('disabled',true);
  frappe.call({method:'perla_ui.catalog_quotes.review_approval',args:{name:frm.doc.name,...values},freeze:true,callback(r){const q=r.message;const safe=x=>frappe.utils.escape_html(String(x));d.hide();frm.reload_doc();frappe.confirm((es()?'Aprobar cotización de ':'Approve quotation for ')+safe(q.customer)+' · '+safe(q.total)+' '+safe(q.currency)+' · '+(es()?'Tasa: ':'Rate: ')+safe(q.conversion_rate)+'<br>'+(es()?'Correo: ':'Email: ')+safe(q.recipient||(es()?'Falta correo; quedará un aviso':'Missing email; an alert will be recorded')),()=>call('perla_ui.catalog_quotes.approve',{name:frm.doc.name,customer:q.customer,expected_hash:q.signature,expected_email:q.recipient||''},frm));},always(){d.get_primary_btn().prop('disabled',false);}});
 }});d.show();
}
frappe.ui.form.on('Perla Catalog Settings',{
 warehouse_mode(frm){frm.toggle_display('warehouse',frm.doc.warehouse_mode==='Single');frm.toggle_display('warehouses',frm.doc.warehouse_mode==='Selected');},
 refresh(frm){
  frm.add_custom_button(es()?'Compartir catálogo':'Share catalog',()=>window.PerlaCatalogShare?.open());
  frm.set_query('warehouse',()=>({filters:{company:frm.doc.company,is_group:0,disabled:0}}));
  frm.set_query('warehouse','warehouses',()=>({filters:{company:frm.doc.company,is_group:0,disabled:0}}));
  frm.toggle_display('warehouse',!frm.doc.warehouse_mode||frm.doc.warehouse_mode==='Single');
  frm.toggle_display('warehouses',frm.doc.warehouse_mode==='Selected');
  frm.add_custom_button(es()?'Cotizaciones del catálogo':'Catalog quotations',()=>{frappe.route_options={custom_perla_catalog_request:['is','set']};frappe.set_route('List','Quotation');});
  frm.add_custom_button(es()?'Solicitudes y seguimiento':'Requests and tracking',()=>frappe.set_route('List','Perla Catalog Request'));
  frm.set_intro(es()?'Las solicitudes generan cotizaciones pendientes de aprobación. El catálogo usa USD. Si la empresa lleva otra moneda contable, configure su tasa manual por 1 USD.':'Requests generate quotations awaiting approval. The catalog uses USD. Set a manual rate per USD if the company uses another accounting currency.');
 }
});
frappe.ui.form.on('Perla Catalog Request',{
 refresh(frm){
  if(frm.is_new())return;
  if(frm.doc.approved_by&&frm.doc.quotation)window.PerlaQuotationMail?.addButton(frm,frm.doc.quotation);
  frm.set_intro(es()?'Cotización pendiente → aprobación del vendedor → factura. No se registra inventario ni cobro al recibir o aprobar la cotización.':'Quotation → seller approval → invoice. Receiving or approving a quotation does not post stock or payments.');
  if(frm.doc.quotation)frm.add_custom_button(es()?'Abrir cotización':'Open quotation',()=>frappe.set_route('Form','Quotation',frm.doc.quotation));
  if(frm.doc.sales_invoice){frm.add_custom_button(es()?'Abrir factura':'Open invoice',()=>frappe.set_route('Form','Sales Invoice',frm.doc.sales_invoice));return;}
  if(!frm.doc.approved_by){
   frm.add_custom_button(es()?'Atender solicitud':'Claim request',()=>call('perla_ui.catalog.claim',{name:frm.doc.name},frm));
   if(!frm.doc.quotation&&frappe.model.can_create('Quotation'))frm.add_custom_button(es()?'Preparar cotización':'Prepare quotation',()=>call('perla_ui.catalog_quotes.prepare',{name:frm.doc.name},frm));
   if(frm.doc.quotation&&(frappe.model.can_submit?.('Quotation')??frappe.model.can_write('Quotation')))frm.add_custom_button(es()?'Aprobar cotización':'Approve quotation',()=>approve(frm));
  }else if(frappe.model.can_create('Sales Invoice')){
   frm.add_custom_button(es()?'Convertir en factura':'Convert to invoice',()=>call('perla_ui.catalog.create_invoice',{name:frm.doc.name},frm,name=>frappe.set_route('Form','Sales Invoice',name)));
  }
 }
});
frappe.ui.form.on('Quotation',{
 refresh(frm){if(frm.doc.custom_perla_catalog_request){const review=()=>frappe.set_route('Form','Perla Catalog Request',frm.doc.custom_perla_catalog_request);frm.add_custom_button(es()?'Ver solicitud del catálogo':'View catalog request',review);if(frm.doc.docstatus===0){frm.set_intro(es()?'Cotización del catálogo pendiente de aprobación del vendedor. Guarda los cambios antes de revisar y aprobar.':'Catalog quotation awaiting seller approval. Save changes before reviewing and approving.');if(!frm.is_dirty())frm.page.set_primary_action(es()?'Revisar y aprobar':'Review and approve',review);}}}
});
})();
