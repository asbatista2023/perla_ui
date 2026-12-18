(() => {
'use strict';
if(window.PerlaCatalogShare)return;
const english=()=>window.PerlaI18n?.language()==='en';
const tr=(es,en)=>english()?en:es;
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const api=(method,args={})=>new Promise((resolve,reject)=>frappe.call({method:'perla_ui.catalog_scope.'+method,args,type:method==='options'?'GET':'POST',callback:r=>r.exc?reject(new Error()):resolve(r.message),error:reject}));
function cleanup(page){
 page?.querySelectorAll('.gp-share-catalog').forEach(n=>{if(!n.closest('#gp-tools-navigation'))n.remove();});
 // Only exact catalog shortcuts on Home/Reports; no blanket text replacement.
 if(!/inicio-grupo-perla|dashboard\.|dashboard-view|query-report/.test(location.pathname))return;
 page?.querySelectorAll('a[href*="catalogo"],a[href*="perla-catalog-settings"],a[href*="Perla%20Catalog%20Settings"],a[href*="Perla Catalog Settings"]').forEach(a=>{let p;try{p=decodeURIComponent(new URL(a.href,location.origin).pathname).replace(/\/$/,'');}catch(_){return;}
 if(p==='/catalogo'||/\/(perla-catalog-settings|Perla Catalog Settings)$/.test(p)){
 const card=a.closest('.shortcut-widget-box,.link-item,.gp-home-card');(card||a).hidden=true;(card||a).dataset.gpCatalogShortcutHidden='1';
 }});
}
async function open(){
 document.getElementById('gp-catalog-share-dialog')?.remove();
 const dialog=el('dialog');dialog.id='gp-catalog-share-dialog';
 const title=el('h2',tr('Catálogo virtual','Virtual catalog'));
 const feedback=el('p',tr('Cargando configuración…','Loading settings…'));feedback.setAttribute('role','status');
 const actions=el('div',undefined,'gp-catalog-share-actions');
 function button(parent,es,en,fn){const b=el('button',tr(es,en));b.type='button';b.onclick=fn;parent.append(b);return b;}
 button(actions,'Cerrar','Close',()=>dialog.close());
 dialog.append(title,feedback,actions);document.body.append(dialog);dialog.addEventListener('close',()=>dialog.remove(),{once:true});dialog.showModal();
 try{
 const data=await api('options');if(!dialog.isConnected)return;
 feedback.textContent=data.enabled?tr('Precios en USD. Las solicitudes requieren aprobación del vendedor.','Prices in USD. Requests require seller approval.'):tr('El catálogo está desactivado. Configúralo antes de compartir.','The catalog is disabled. Configure it before sharing.');
 const settings=el('div',undefined,'gp-catalog-setting-cards');
 function editor(section){
  const sub=el('dialog');sub.className='gp-catalog-editor';const heading=el('h2',section==='hours'?tr('Horario de atención','Opening hours'):section==='delivery'?tr('Formas de entrega','Delivery methods'):tr('Productos sin stock','Out-of-stock products'));
  const form=el('form'),message=el('p');form.addEventListener('submit',event=>event.preventDefault());message.setAttribute('role','status');let getValue;
  if(section==='hours'){
   let values=[];try{values=JSON.parse(data.opening_schedule||'[]');}catch(_){}
   if(!values.length&&data.opening_hours)form.append(el('p',tr('Horario anterior: ','Previous hours: ')+data.opening_hours));
   const controls=[];
   [tr('Lunes','Monday'),tr('Martes','Tuesday'),tr('Miércoles','Wednesday'),tr('Jueves','Thursday'),tr('Viernes','Friday'),tr('Sábado','Saturday'),tr('Domingo','Sunday')].forEach((name,i)=>{
    const row=el('div',undefined,'gp-catalog-hour'),label=el('label'),check=el('input'),start=el('input'),end=el('input');check.type='checkbox';check.checked=Boolean(values[i]?.enabled);start.type=end.type='time';start.value=values[i]?.start||'09:00';end.value=values[i]?.end||'17:00';start.setAttribute('aria-label',name+' '+tr('apertura','opening'));end.setAttribute('aria-label',name+' '+tr('cierre','closing'));label.append(check,document.createTextNode(name));const toggle=()=>{start.disabled=end.disabled=!check.checked||!data.can_configure;};check.onchange=toggle;toggle();row.append(label,start,end);form.append(row);controls.push({check,start,end});
   });getValue=()=>controls.map(c=>({enabled:c.check.checked,start:c.start.value,end:c.end.value}));
  }else if(section==='delivery'){
   let values=[];try{values=JSON.parse(data.delivery_options||'[]');}catch(_){}
   if(!values.length&&data.delivery_methods)form.append(el('p',tr('Configuración anterior: ','Previous settings: ')+data.delivery_methods));
   const controls=[];for(const [value,name]of [['Pickup',tr('Recoger en tienda','Store pickup')],['Delivery',tr('Entrega a domicilio','Home delivery')]]){const label=el('label'),input=el('input');input.type='checkbox';input.value=value;input.checked=values.includes(value);label.append(input,document.createTextNode(name));form.append(label);controls.push(input);}getValue=()=>controls.filter(c=>c.checked).map(c=>c.value);
  }else{
   for(const [value,name]of [['Normal',tr('Exhibir normalmente','Display normally')],['Hide',tr('No mostrar en el catálogo','Hide from catalog')],['SoldOut',tr('Mostrar «Producto agotado»','Show “Sold out”')]]){const label=el('label'),input=el('input');input.type='radio';input.name='stock_display';input.value=value;input.checked=value===data.stock_display;label.append(input,document.createTextNode(name));form.append(label);}getValue=()=>form.querySelector('input:checked')?.value;
   form.append(el('p',tr('Exhibir un producto no autoriza vender sin existencias. Se verifica el stock al solicitar.','Displaying a product does not authorize selling without stock. Availability is checked on submission.')));
  }
  const bar=el('div',undefined,'gp-catalog-share-actions');button(bar,'Volver','Back',()=>sub.close());const save=button(bar,'Guardar','Save',async()=>{
   if(!form.reportValidity())return;save.disabled=true;
   try{await api('save_card',{section,value:JSON.stringify(getValue()),modified:data.modified});sub.close();dialog.close();open();}
   catch(_){message.textContent=tr('No se guardó. Revisa los valores y permisos; si la configuración cambió, vuelve a abrir el catálogo.','Not saved. Check values and permissions; if settings changed, reopen the catalog.');}
   finally{save.disabled=!data.can_configure;}
  });save.disabled=!data.can_configure;
  if(!data.can_configure){form.querySelectorAll('input').forEach(i=>i.disabled=true);message.textContent=tr('Solo lectura. El administrador puede guardar cambios.','Read only. An administrator can save changes.');}
  sub.append(heading,form,message,bar);document.body.append(sub);sub.addEventListener('close',()=>sub.remove(),{once:true});sub.showModal();
 }
 for(const [section,label,value]of [['hours',tr('Horario de atención','Opening hours'),data.opening_hours],['delivery',tr('Formas de entrega','Delivery methods'),data.delivery_methods],['stock',tr('Productos sin stock','Out-of-stock products'),data.stock_display==='Normal'?tr('Exhibir normalmente','Display normally'):data.stock_display==='Hide'?tr('Ocultar','Hide'):tr('Mostrar como agotados','Show as sold out')]]){
  const card=el('button',undefined,'gp-catalog-setting-card');card.type='button';card.append(el('h3',label+' ›'),el('p',value||tr('Sin configurar','Not configured')));card.onclick=()=>editor(section);settings.append(card);
 }
 if(data.can_configure)button(settings,'Configurar catálogo, almacenes y productos','Configure catalog, warehouses and products',()=>{dialog.close();frappe.set_route('Form','Perla Catalog Settings');});
 else settings.append(el('p',tr('La configuración general la gestiona el administrador.','General settings are managed by the administrator.')));
 dialog.insertBefore(settings,actions);
 const scope=el('fieldset');scope.append(el('legend',tr('Almacenes incluidos en este enlace','Warehouses included in this link')));
 const allLabel=el('label'),all=el('input');all.type='checkbox';all.checked=true;allLabel.append(all,document.createTextNode(tr('Todos los almacenes autorizados','All authorized warehouses')));scope.append(allLabel);
 const checks=[];let current=null,qrDownload;
 const output=el('section',undefined,'gp-catalog-link-result');output.hidden=true;
 const input=el('input');input.readOnly=true;input.setAttribute('aria-label',tr('URL del catálogo','Catalog URL'));
 const qr=el('img');qr.alt=tr('Código QR del catálogo filtrado','Filtered catalog QR code');qr.className='gp-catalog-qr';
 const shareActions=el('div',undefined,'gp-catalog-share-actions');
 const invalidate=()=>{current=null;output.hidden=true;input.value='';qr.removeAttribute('src');if(qrDownload)qrDownload.disabled=true;feedback.textContent=tr('Prepara un enlace para esta selección.','Prepare a link for this selection.');};
 for(const name of data.warehouses){const label=el('label'),check=el('input');check.type='checkbox';check.checked=true;check.value=name;check.onchange=()=>{all.checked=checks.every(c=>c.checked);all.indeterminate=!all.checked&&checks.some(c=>c.checked);invalidate();};label.append(check,document.createTextNode(name));scope.append(label);checks.push(check);}
 all.onchange=()=>{checks.forEach(c=>c.checked=all.checked);all.indeterminate=false;invalidate();};
 const generate=button(scope,'Preparar enlace y QR','Prepare link and QR',async()=>{
 const names=checks.filter(c=>c.checked).map(c=>c.value);invalidate();
 if(!names.length){feedback.textContent=tr('Selecciona al menos un almacén.','Select at least one warehouse.');return;}
 generate.disabled=true;scope.querySelectorAll('input').forEach(c=>c.disabled=true);
 try{const result=await api('share_link',{warehouses:JSON.stringify(names)});if(!dialog.isConnected)return;const url=new URL(result.url);if(url.origin!=='https://erp.grupo-perla.com'||url.pathname!=='/catalogo')throw new Error();current=result.url;input.value=current;if(result.qr?.startsWith('data:image/svg+xml;base64,')){qr.src=result.qr;qr.hidden=false;}else qr.hidden=true;qrDownload.disabled=qr.hidden;output.hidden=false;feedback.textContent=tr('Enlace preparado para la selección indicada.','Link prepared for the selected warehouses.');}
 catch(_){feedback.textContent=tr('No se pudo preparar el enlace. Revisa la configuración y tus permisos.','Could not prepare the link. Check settings and permissions.');}
 finally{generate.disabled=false;scope.querySelectorAll('input').forEach(c=>c.disabled=false);}
 });generate.disabled=!data.enabled||!checks.length;
 if(!checks.length)scope.append(el('p',tr('No hay almacenes publicados que puedas consultar.','No published warehouses are accessible to you.')));
 if(navigator.share)button(shareActions,'Compartir…','Share…',async()=>{if(!current)return;try{await navigator.share({title:'Grupo Perla',url:current});}catch(e){if(e.name!=='AbortError')feedback.textContent=tr('Utiliza Copiar enlace.','Use Copy link.');}});
 button(shareActions,'Copiar enlace','Copy link',async()=>{if(!current)return;try{await navigator.clipboard.writeText(current);feedback.textContent=tr('Enlace copiado.','Link copied.');}catch(_){input.focus();input.select();feedback.textContent=tr('Selecciona y copia el enlace de este campo.','Select and copy the link from this field.');}});
 button(shareActions,'Abrir catálogo','Open catalog',()=>{if(current)window.open(current,'_blank','noopener,noreferrer');});
 qrDownload=button(shareActions,'Descargar QR','Download QR',()=>{if(!current||!qr.hasAttribute('src'))return;const a=el('a');a.href=qr.src;a.download='Grupo_Perla_Catalogo.svg';a.click();});
 output.append(el('h3',tr('URL del catálogo','Catalog URL')),input,qr,shareActions);
 for(const [es,en]of [['Almacenes','Warehouses'],['URL del catálogo','Catalog URL'],['Compartir QR','Share QR']])button(settings,es+' ›',en+' ›',()=>{
  const sub=el('dialog');sub.className='gp-catalog-editor';const bar=el('div',undefined,'gp-catalog-share-actions');button(bar,'Volver','Back',()=>sub.close());feedback.textContent=tr('Selecciona almacenes y prepara el enlace y su QR.','Select warehouses and prepare the link and its QR.');sub.append(el('h2',tr(es,en)),feedback,scope,output,bar);document.body.append(sub);sub.addEventListener('close',()=>{if(dialog.isConnected){dialog.insertBefore(feedback,settings);dialog.insertBefore(scope,actions);dialog.insertBefore(output,actions);}sub.remove();},{once:true});sub.showModal();generate.focus();
 });
 dialog.insertBefore(scope,actions);dialog.insertBefore(output,actions);
 }catch(_){feedback.textContent=tr('No se pudo cargar el catálogo. Revisa la configuración y los permisos de almacén.','Could not load the catalog. Check settings and warehouse permissions.');}
}
function mount(parent){
 if(!parent||parent.id!=='gp-tools-navigation'||parent.querySelector(':scope > .gp-share-catalog'))return;
 const b=el('button',tr('Catálogo','Catalog'),'gp-share-catalog');b.type='button';b.onclick=open;parent.append(b);
}
window.PerlaCatalogShare={mount,open,cleanup};
mount(document.getElementById('gp-tools-navigation'));
document.querySelectorAll('.page-container').forEach(cleanup);
})();
