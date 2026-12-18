(()=>{'use strict';
if(window.PerlaQuotationMail||!window.frappe)return;
const tr=(es,en)=>String(frappe.boot?.lang||'es').startsWith('en')?en:es;
const states={
 'Queued':['En cola de correo','Queued for delivery'],'Sending':['Enviando','Sending'],
 'Sent':['Enviado por el servidor de correo; no confirma lectura ni llegada a la bandeja.','Sent by the mail server; this does not confirm inbox delivery or reading.'],
 'Error':['Falló el envío. El administrador debe revisar la cola existente. No se generará un correo duplicado.','Sending failed. The administrator must review the existing queue. A duplicate email will not be created.'],
 'Missing Email':['Falta un correo válido del cliente.','A valid customer email is missing.'],
 'Preparation Error':['No se pudo preparar el PDF o el correo. Revisa el formato de impresión y la cuenta saliente.','Could not prepare the PDF or email. Check the print format and outgoing email account.'],
 'Notification Conflict':['Existe otra regla de correo para la aprobación. Revisarla antes de activar un segundo envío.','Another approval email rule exists. Review it before enabling a second delivery.'],
 'History Unavailable':['El registro de la cola ya no está disponible. No se reenvía automáticamente.','Queue history is no longer available. It will not be resent automatically.'],
 'Not Tracked':['Esta cotización no tiene un envío automático registrado. No se envían cotizaciones anteriores al instalar.','This quotation has no tracked automatic email. Installation does not send historical quotations.']
};
function open(quotation){
 const d=new frappe.ui.Dialog({title:tr('Correo de cotización','Quotation email'),fields:[{fieldname:'state',fieldtype:'HTML'},{fieldname:'recipient',label:tr('Correo del cliente','Customer email'),fieldtype:'Data',options:'Email',read_only:1}],primary_action_label:tr('Actualizar estado','Refresh status'),primary_action:()=>load()});
 let data,busy=false;
 async function load(){if(busy)return;busy=true;d.get_primary_btn().prop('disabled',true);try{const r=await frappe.call({method:'perla_ui.quotation_mail.status',args:{quotation},type:'GET'});data=r.message;render();}catch(_){d.fields_dict.state.$wrapper.text(tr('No se pudo consultar el estado. Pulsa Actualizar.','Could not load status. Press Refresh.'));}finally{busy=false;d.get_primary_btn().prop('disabled',false);}}
 function render(){const label=states[data.state]||[data.state,data.state];d.fields_dict.state.$wrapper.text(tr(...label));d.set_value('recipient',data.recipient||'');d.set_df_property('recipient','read_only',!data.can_prepare);d.get_secondary_btn().off('click').addClass('hide');
  if(data.can_prepare){d.set_secondary_action_label(tr('Preparar correo','Prepare email'));d.set_secondary_action(()=>{const recipient=d.get_value('recipient')||'';frappe.confirm(tr('Preparar y enviar la cotización a ','Prepare and send the quotation to ')+frappe.utils.escape_html(recipient)+'?',()=>retry(recipient));});}
 }
 async function retry(recipient){if(busy)return;busy=true;try{const r=await frappe.call({method:'perla_ui.quotation_mail.retry',args:{quotation,recipient},type:'POST',freeze:true});data=r.message;render();}catch(_){d.fields_dict.state.$wrapper.text(tr('No se pudo preparar. Consulta el estado antes de repetir.','Preparation failed. Check the status before retrying.'));}finally{busy=false;}}
 d.show();load();return d;
}
function addButton(frm,quotation){frm.add_custom_button(tr('Estado del correo','Email status'),()=>open(quotation));}
window.PerlaQuotationMail={open,addButton};
frappe.ui.form.on('Quotation',{refresh(frm){if(!frm.is_new()&&frm.doc.docstatus===1)addButton(frm,frm.doc.name);}});
})();
