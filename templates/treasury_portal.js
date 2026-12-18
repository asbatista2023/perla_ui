"use strict";
const $=id=>document.getElementById(id);
const en=document.documentElement.lang==="en";
const labels={
 "Más":"More","Tesorería":"Treasury","Por cobrar":"Receivables","Por pagar":"Payables","Anticipos":"Advances","Caja por moneda":"Cash by currency","Deudas de clientes":"Customer debts","Deudas con proveedores":"Supplier debts","Solicitudes":"Requests","Anterior":"Previous","Siguiente":"Next","Buscar":"Search","Nombre o referencia":"Name or reference","Cobrar":"Receive","Pagar":"Pay","Aplicar anticipo":"Apply advance","Nuevo anticipo":"New advance","Proponer deuda":"Propose debt","Cliente":"Customer","Proveedor":"Supplier","Cobro":"Receipt","Pago":"Payment","Registrar anticipo":"Record advance","Solicitud de deuda":"Debt request","Operación":"Transaction","Seleccione un pendiente para registrar un movimiento.":"Select an outstanding item to record a transaction.","Vence":"Due","Sin movimientos":"No entries","Volver":"Back","Revisar":"Review","Confirmar":"Confirm","Tercero":"Party","Código del tercero en ERPNext":"Party ID in ERPNext","Referencia de la factura":"Invoice reference","Cuenta":"Account","Forma de pago":"Payment method","Importe":"Amount","Tasa manual":"Manual rate","Referencia bancaria":"Bank reference","Moneda":"Currency","Respaldo o comprobante":"Supporting reference","Saldo pendiente":"Outstanding","Total de la factura":"Invoice total","Aplicado":"Applied","Saldo restante":"Remaining","Equivalente del anticipo":"Advance equivalent","Entrada hoy":"Received today","Salida hoy":"Paid today","Saldo de caja":"Cash balance","Comprobante":"Receipt","Registrado":"Recorded","Pendiente":"Pending","Vinculada":"Linked","Sin datos":"No data","Seleccione una cuenta":"Select an account","Seleccione una forma":"Select a payment method","Pago parcial":"Partial payment","Pago completo":"Full payment","Modalidad":"Settlement","Tasa a moneda base":"Rate to base currency","Revisando…":"Reviewing…","Guardando…":"Saving…","No se completó la consulta.":"The request could not be completed.","Verifique los datos y vuelva a revisar.":"Check the details and review again.","Datos para revisar":"Review details","Código ISO":"ISO code","Tercero y cuenta":"Party and account","Moneda de la cuenta del tercero":"Party account currency","Sin efecto en caja hasta la aprobación contable.":"No cash effect when proposing a debt.","No mueve dinero de caja.":"No cash movement.","Cerrar":"Close","Cobro registrado":"Receipt recorded","Pago registrado":"Payment recorded","Reintentar confirmación":"Retry confirmation","Hay una confirmación pendiente de respuesta.":"A confirmation is awaiting a response.","Historial":"History","Comprobar y cerrar":"Check and close","Saldo":"Balance","Vencimiento":"Due date","Entrada":"Inflow","Salida":"Outflow","Elegir":"Select","Facturas pendientes":"Open invoices","Actualizar":"Refresh","El importe se calculará al revisar.":"The amount will be calculated on review.","Tipo":"Type","Solicitud registrada":"Request recorded","Detalle":"Details","Anticipo aplicado":"Advance applied","Fecha":"Date","Copiar referencia":"Copy reference","Recibido o pagado":"Received or paid","Cargando…":"Loading…","Elija una factura del mismo tercero.":"Choose an invoice belonging to this party.","No se pudo confirmar. Consulte el historial antes de crear otro movimiento.":"Confirmation unavailable. Check the history before creating another transaction."
};
const t=k=>en?(labels[k]||k):k;
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const text=k=>esc(t(k));
const money=(n,c)=>new Intl.NumberFormat(en?"en-US":"es-ES",{useGrouping:"always",minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(n||0))+" "+(c||"");
const date=v=>v?new Intl.DateTimeFormat(en?"en-GB":"es-ES",{day:"2-digit",month:"2-digit",year:"numeric",timeZone:"UTC"}).format(new Date(String(v).slice(0,10)+"T12:00:00Z")):"";
const tabs={Customer:"Por cobrar",Supplier:"Por pagar",Advances:"Anticipos",Cash:"Caja por moneda",Requests:"Solicitudes",History:"Historial"};
const state={tab:"Customer",offset:0,data:{},seq:0,row:null,action:"",checked:null,busy:false};
const storageKey="gp-tesoreria-pending:"+location.host+":"+document.body.dataset.operator;
function setStatus(msg){$("status").textContent=msg;$("status").className=msg?"notice":"status";}
async function api(name,args={}){
 const res=await fetch("/api/method/perla_ui.treasury."+name,{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json","X-Frappe-CSRF-Token":document.querySelector('meta[name="csrf-token"]').content},body:JSON.stringify(args)});
 const data=await res.json();
 if(!res.ok||data.exc_type){let msg=t("No se completó la consulta.");try{msg=JSON.parse(JSON.parse(data._server_messages).at(-1)).message.replace(/<[^>]+>/g,"");}catch{}throw Error(msg);}
 return data.message;
}
function line(label,value){return '<div class="rowline"><span>'+text(label)+'</span><b>'+esc(value)+'</b></div>';}
function idle(){
 state.action="";state.row=null;state.checked=null;$("cols").classList.remove("editing");
 $("form").innerHTML='<h2>'+text("Operación")+'</h2><p class="hint">'+text("Seleccione un pendiente para registrar un movimiento.")+'</p>';
}
async function load(clear=true){
 const request=++state.seq,tab=state.tab;
 if(clear)idle();setStatus(t("Cargando…"));
 for(const b of $("tabs").children)b.setAttribute("aria-selected",String(b.dataset.tab===tab));
 $("section").textContent=t(tabs[tab]);$("searchform").hidden=tab==="Cash";
 $("add").hidden=!["Advances","Requests"].includes(tab);$("add").textContent=t(tab==="Advances"?"Nuevo anticipo":"Proponer deuda");
 $("list").replaceChildren();$("totals").replaceChildren();
 try{const data=await api("dashboard",{tab,offset:state.offset,search:$("search").value});if(request!==state.seq)return;state.data=data;setStatus("");
 $("totals").innerHTML=(data.totals||[]).map(a=>'<div><small>'+esc(a.count)+(en?" open balances":" saldos pendientes")+'</small><b>'+esc(money(a.amount,a.currency))+'</b></div>').join("");
 $("prev").hidden=!state.offset;$("next").hidden=!data.more;
 for(const row of data.rows){const el=document.createElement("div");el.className="row";
 if(tab==="Cash"){el.innerHTML='<div><b>'+esc(row.name)+'</b><small>'+esc(date(data.today))+'</small></div><div class="right"><strong>'+esc(money(row.balance,row.currency))+'</strong><small>'+text("Entrada hoy")+' · '+esc(money(row.incoming,row.currency))+'</small><small>'+text("Salida hoy")+' · '+esc(money(row.outgoing,row.currency))+'</small></div>';}
 else {const isHistory=tab==="History",readonly=tab==="Requests"||isHistory;
 const origin=row.source==="Invoice"?(en?"Invoice":"Factura"):row.source==="Journal"?(en?"Journal entry":"Asiento contable"):"";
 const desc=[origin,row.name,row.date?(row.source==="Invoice"?t("Vence")+" ":"")+date(row.date):null,row.journal].filter(Boolean).join(" · ");
 el.innerHTML='<div><b>'+esc(row.party)+'</b><small>'+esc(desc)+'</small></div><div class="right"><strong>'+esc(money(row.amount,row.currency))+'</strong>'+
 (readonly?'<small>'+esc(t(row.status||"Registrado"))+'</small>':'<button type="button" class="action">'+text(tab==="Advances"?"Aplicar anticipo":tab.includes("Supplier")?"Pagar":"Cobrar")+'</button>')+'</div>';
 if(!readonly)el.querySelector("button").onclick=()=>openForm(tab==="Advances"?"Apply":row.source==="Journal"?"Journal":"Invoice",row);}
 $("list").append(el);}
 if(!data.rows.length)$("list").textContent=t("Sin movimientos");
 resumePending();
 }catch(e){if(request===state.seq)setStatus(e.message);}
}
function input(id,label,opts={}){const type=opts.number?'number':'text';return '<label for="'+id+'">'+esc(label)+'</label><input id="'+id+'" type="'+type+'" '+(opts.number?'step="any" min="0.00000001" inputmode="decimal" ':'')+(opts.required===false?'':'required')+' value="'+esc(opts.value??'')+'">';}
function select(id,label,options){return '<label for="'+id+'">'+esc(label)+'</label><select id="'+id+'" required>'+options.map(([v,k])=>'<option value="'+esc(v)+'">'+esc(k)+'</option>').join("")+'</select>';}
function openForm(action,row={}){
 if(state.busy||sessionStorage.getItem(storageKey)){resumePending();return;}
 state.action=action;state.row=row;state.checked=null;$("cols").classList.add("editing");
 const kind=row.party_type||(state.tab.includes("Supplier")?"Supplier":"Customer");
 const title={Apply:"Aplicar anticipo",Request:"Solicitud de deuda",Advance:"Registrar anticipo",Invoice:kind==="Customer"?"Cobro":"Pago",Journal:kind==="Customer"?"Cobro":"Pago"}[action];
 let html='<h2>'+text(title)+'</h2>';
 if(row.name)html+='<div class="summary">'+line("Tercero",row.party)+line("Comprobante",row.name)+(row.total?line("Total de la factura",money(row.total,row.currency)):"")+line("Saldo",money(row.amount,row.currency))+'</div>';
 html+='<form id="edit">';
 if(["Advance","Request"].includes(action))html+=select("partyType",t("Tipo"),[["Customer",t("Cliente")],["Supplier",t("Proveedor")]])+input("party",t("Código del tercero en ERPNext"));
 if(action==="Apply")html+=input("invoice",t("Referencia de la factura"))+'<p class="hint">'+text("No mueve dinero de caja.")+'</p>';
 if(action==="Request")html+=input("currency",t("Código ISO"),{value:state.data.base})+input("amount",t("Importe"),{number:true})+input("support",t("Respaldo o comprobante"));
 if(["Invoice","Journal","Advance"].includes(action)){
 html+=select("account",t("Cuenta"),[["",t("Seleccione una cuenta")],...state.data.accounts.map(a=>[a.name,a.name+" · "+(a.account_currency||state.data.base)])])+select("mode",t("Forma de pago"),[["",t("Seleccione una forma")]]);
 if(action==="Invoice")html+=select("kind",t("Modalidad"),[["partial",t("Pago parcial")],["full",t("Pago completo")]]);
 html+='<div class="grid"><div id="amountBox">'+input("amount",t("Importe"),{number:true})+'</div><div>'+input("rate",t("Tasa manual"),{number:true})+'</div></div><small id="rateHint"></small><div id="baseBox" hidden>'+input("base",t("Tasa a moneda base"),{number:true,required:false})+'</div>'+input("reference",t("Referencia bancaria"),{required:false});}
 html+='<div class="buttons"><button type="button" id="back" class="outline">'+text("Volver")+'</button><button class="primary" id="review">'+text("Revisar")+'</button></div></form><div id="check"></div>';
 $("form").innerHTML=html;$("form").focus({preventScroll:true});if(matchMedia("(max-width:750px)").matches)$("form").scrollIntoView({block:"start"});
 let revision=0;
 $("back").onclick=idle;$("edit").oninput=()=>{revision++;state.checked=null;$("check").replaceChildren();};
 if($("account")){
 const updateCurrency=async()=>{
 const a=state.data.accounts.find(a=>a.name===$("account").value);
 const partyInput=$("party");let invoiceCurrency=row.currency;
 if(action==="Advance"&&partyInput?.value.trim()){const party=partyInput.value.trim(),type=$("partyType").value;
 try{const resp=await api("party_currency",{party,party_type:type});if(state.action!==action||!$("party")||$("party").value.trim()!==party||$("partyType").value!==type)return;invoiceCurrency=resp;}catch(e){setStatus(e.message);return;}}
 if(!a)return;
 const cash=a.account_currency||state.data.base;
 $("mode").innerHTML=state.data.modes.filter(m=>m.type===a.account_type).map(m=>'<option value="'+esc(m.name)+'">'+esc(m.name)+'</option>').join("");
 $("reference").required=a.account_type==="Bank";
 $("rate").readOnly=cash===invoiceCurrency;if(cash===invoiceCurrency)$("rate").value="1";else if($("rate").value==="1")$("rate").value="";
 $("rateHint").textContent="1 "+(invoiceCurrency||t("Moneda de la cuenta del tercero"))+" = ? "+cash;
 $("baseBox").hidden=!invoiceCurrency||state.data.base===cash||state.data.base===invoiceCurrency;
 $("base").required=!$("baseBox").hidden;$("base").previousElementSibling.textContent=t("Tasa a moneda base")+" · 1 "+(invoiceCurrency||"")+" = ? "+state.data.base;
 $("amount").previousElementSibling.textContent=t("Importe")+" · "+cash;};
 $("account").onchange=updateCurrency;if($("party")){$("party").onchange=updateCurrency;$("partyType").onchange=updateCurrency;}
 if($("kind"))$("kind").onchange=()=>{const full=$("kind").value==="full";$("amountBox").hidden=full;$("amount").required=!full;};}
 $("edit").onsubmit=async ev=>{ev.preventDefault();if(state.busy)return;const val=id=>$(id)?.value?.trim()||null;
 const payload={action,party_type:val("partyType")||kind,party:val("party")||row.party,name:action==="Apply"?val("invoice"):row.name,advance:action==="Apply"?row.name:null,
  account:val("account"),mode:val("mode"),amount:val("amount"),rate:val("rate"),kind:val("kind"),base_rate:val("base"),currency:val("currency"),support:val("support"),reference:val("reference")};
 const submittedRevision=revision;state.busy=true;$("review").disabled=true;
 try{const r=await api("preview",{payload});if(state.action!==action||state.row!==row||revision!==submittedRevision)return;state.checked={payload,review:r.review,request_id:crypto.randomUUID()};const s=r.summary;
 let detail=action==="Request"?line("Tercero",s.party)+line("Importe",money(s.amount,s.currency)):action==="Apply"?line("Aplicado",money(s.applied,s.currency))+line("Saldo restante",money(s.remaining,s.currency)):
 line("Cuenta",s.account)+line("Recibido o pagado",money(s.amount,s.cash_currency))+line("Tasa manual","1 "+s.currency+" = "+s.rate+" "+s.cash_currency)+line(action==="Advance"?"Equivalente del anticipo":"Aplicado",money(s.applied,s.currency))+(action==="Advance"?"":line("Saldo restante",money(s.remaining,s.currency)));
 $("check").innerHTML='<section class="receipt"><h2>'+text("Datos para revisar")+'</h2>'+detail+'<button class="primary" id="confirm">'+text("Confirmar")+'</button></section>';$("confirm").onclick=()=>confirmRecord(state.checked);}
 catch(e){setStatus(e.message);}finally{state.busy=false;if($("review"))$("review").disabled=false;}};
}
async function confirmRecord(packet){
 if(!packet||state.busy)return;
 state.busy=true;if($("edit"))$("edit").inert=true;sessionStorage.setItem(storageKey,JSON.stringify(packet));if($("confirm"))$("confirm").disabled=true;
 try{const res=await api("record",packet);sessionStorage.removeItem(storageKey);idle();await load(false);setStatus(t("Registrado")+" · "+res.reference);}
 catch(e){setStatus(e.message+" "+t("No se pudo confirmar. Consulte el historial antes de crear otro movimiento."));resumePending();}
 finally{state.busy=false;if($("confirm"))$("confirm").disabled=false;}
}
function resumePending(){const raw=sessionStorage.getItem(storageKey);if(!raw)return;
 $("cols").classList.add("editing");$("form").innerHTML='<h2>'+text("Operación")+'</h2><p>'+text("Hay una confirmación pendiente de respuesta.")+'</p><button class="primary" id="retry">'+text("Reintentar confirmación")+'</button> <button class="outline" id="withdraw">'+text("Comprobar y cerrar")+'</button>';
 $("retry").onclick=()=>confirmRecord(JSON.parse(raw));
 $("withdraw").onclick=async()=>{if(state.busy)return;state.busy=true;
 try{const r=await api("withdraw",JSON.parse(raw));sessionStorage.removeItem(storageKey);idle();await load(false);if(r.reference)setStatus(t("Registrado")+" · "+r.reference);}
 catch(e){setStatus(e.message);}finally{state.busy=false;}};}
function switchTab(key){if(state.busy)return;state.tab=key;state.offset=0;$("search").value="";load();}
document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
$("search").placeholder=t("Nombre o referencia");$("search").setAttribute("aria-label",t("Nombre o referencia"));
for(const [key,label] of Object.entries(tabs)){const b=document.createElement("button");b.textContent=t(label);b.dataset.tab=key;if(!["Customer","Supplier","Advances"].includes(key))b.className="secondary";b.onclick=()=>switchTab(key);$("tabs").append(b);}
const more=document.createElement("button");more.id="moreTabs";more.textContent=t("Más");more.setAttribute("aria-expanded","false");
more.onclick=()=>{const expanded=$("tabs").classList.toggle("expanded");more.setAttribute("aria-expanded",String(expanded));};
$("tabs").insertBefore(more,$("tabs").children[3]);
$("add").onclick=()=>openForm(state.tab==="Advances"?"Advance":"Request");
$("searchform").onsubmit=e=>{e.preventDefault();state.offset=0;load();};
$("prev").onclick=()=>{state.offset=Math.max(0,state.offset-50);load();};
$("next").onclick=()=>{state.offset+=50;load();};load();

$("logout").onclick=async()=>{const r=await fetch("/api/method/logout",{method:"POST",credentials:"same-origin",headers:{"X-Frappe-CSRF-Token":document.querySelector('meta[name="csrf-token"]').content}});if(r.ok)location.assign("/login?redirect-to=/tesoreria");};
