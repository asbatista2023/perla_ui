(()=>{'use strict';
if(window.__gpOverview070)return;window.__gpOverview070=true;
const tr=(es,en)=>window.PerlaI18n?.language()==='en'?en:es;
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const api=(method,args)=>frappe.call({method:'perla_ui.overview.'+method,args,type:'GET',freeze:false}).then(r=>r.message);
const money=(amount,currency)=>Number.isFinite(Number(amount))&&amount!=null?new Intl.NumberFormat(window.PerlaI18n?.locale?.()||'es',{style:'currency',currency,currencyDisplay:'code',maximumFractionDigits:2}).format(Number(amount)):'—';
const route=(dt,name)=>frappe.set_route(name?'Form':'List',dt,...(name?[name]:[]));
const button=(text,fn,cls)=>{const b=el('button',text,cls);b.type='button';b.onclick=fn;return b;};
const statusLabel=s=>window.__?window.__(s):tr(({Paid:'Pagado',Unpaid:'Sin pagar',Overdue:'Atrasado','Partly Paid':'Pago parcial',Submitted:'Confirmado'})[s]||s,s);
const cache=new Map();let state,frame=0,serial=0,companiesPromise,mountRetries=0;
const enabled=()=>document.documentElement.classList.contains('perla-ui');
const isHome=()=>decodeURIComponent(location.pathname).replace(/\/$/,'').endsWith('/inicio-grupo-perla');
function amounts(rows,currencyField,fallback){if(rows===null)return tr('Sin permiso','No permission');if(!rows?.length)return money(0,fallback);return rows.map(r=>money(r.amount,r[currencyField])).join(' · ');}
function draw(s,data){
 s.output.replaceChildren();
 const metrics=el('div',undefined,'gp-overview-metrics');
 const count=data.quotes===null?tr('Sin permiso','No permission'):String(data.quotes?.[0]?.count||0);
 for(const [label,value,hint]of [[tr('Ventas','Sales'),amounts(data.sales,'currency',data.currency),tr('Facturas confirmadas del período','Submitted invoices in period')],[tr('Cobros','Receipts'),amounts(data.receipts,'paid_to_account_currency',data.currency),tr('Entradas de pago confirmadas; incluye anticipos','Submitted payment receipts; includes advances')],[tr('Por cobrar','Receivable'),amounts(data.balances,'party_account_currency',data.currency),tr('Saldo actual de las facturas del período','Current balance of invoices in period')],[tr('Cotizaciones','Quotations'),count,tr('Catálogo pendiente de revisión; todas las fechas','Catalog awaiting review; all dates')]]){
 const c=el('section',undefined,'gp-overview-metric');c.append(el('span',label),el('strong',value));c.title=hint;metrics.append(c);
 }
 s.output.append(metrics);
 const charts=el('div',undefined,'gp-overview-charts'),left=el('section',undefined,'gp-overview-panel'),right=el('section',undefined,'gp-overview-panel');
 left.append(el('h3',tr('Facturas por estado','Invoices by status')));const bars=el('div');left.append(bars);if(data.states===null)bars.append(el('p',tr('Sin permiso para consultar.','No permission to view.')));else window.PerlaCompactCharts.bars(bars,(data.states||[]).map(x=>statusLabel(x.status)),(data.states||[]).map(x=>x.count));left.append(el('small',tr('Cantidad de facturas del período','Invoice count for period')));
 right.append(el('h3',tr('Ventas · últimos 7 días','Sales · last 7 days')));const graph=el('div');right.append(graph);
 if(data.trend===null)graph.append(el('p',tr('Sin permiso para consultar.','No permission to view.')));else{
 const currencies=[...new Set((data.trend||[]).map(x=>x.currency))];if(!currencies.length)currencies.push(data.currency);
 const select=el('select');select.setAttribute('aria-label',tr('Moneda de la gráfica','Chart currency'));for(const c of currencies){const o=el('option',c);o.value=c;select.append(o);}right.insertBefore(select,graph);
 const render=()=>{const dates=[];const d=new Date(data.trend_from+'T00:00:00Z');for(let i=0;i<7;i++){dates.push(d.toISOString().slice(0,10));d.setUTCDate(d.getUTCDate()+1);}const map=new Map((data.trend||[]).filter(x=>x.currency===select.value).map(x=>[String(x.posting_date).slice(0,10),Number(x.amount)]));window.PerlaCompactCharts.line(graph,dates.map(x=>x.slice(8)+'/'+x.slice(5,7)),dates.map(x=>map.get(x)||0));};select.onchange=render;render();
 }
 charts.append(left,right);s.output.append(charts);
 const recent=el('section',undefined,'gp-overview-panel');recent.append(el('h3',tr('Facturas recientes','Recent invoices')));
 if(data.recent===null)recent.append(el('p',tr('Sin permiso para consultar.','No permission to view.')));else if(!data.recent?.length)recent.append(el('p',tr('No hay facturas en este período.','No invoices in this period.')));else{
 const table=el('div',undefined,'gp-overview-list');for(const row of data.recent){const item=el('article',undefined,'gp-overview-row'),identity=el('div'),value=el('div');identity.append(el('strong',row.customer_name),el('small',row.name));value.className='gp-overview-amount';value.append(el('strong',money(row.grand_total,row.currency)),el('small',statusLabel(row.status)));const action=button(Number(row.outstanding_amount)>0?tr('Ver / cobrar','View / collect'):tr('Ver','View'),()=>route('Sales Invoice',row.name));item.append(identity,value,action);table.append(item);}recent.append(table);
 }
 s.output.append(recent);
 const pending=el('section',undefined,'gp-overview-pending');pending.append(el('strong',tr('Cotizaciones del catálogo por revisar','Catalog quotations to review')+' · '+count));if(data.quotes!==null)pending.append(button(tr('Revisar','Review'),()=>{frappe.route_options={company:data.company,status:['in',['New','Awaiting Approval','In Review']]};route('Perla Catalog Request');}));s.output.append(pending);
 s.status.textContent=tr('Datos según tus permisos. Importes separados por moneda.','Data follows your permissions. Amounts separated by currency.');
}
async function refresh(s,force=false){
 if(!s.company.value)return;
 const key=JSON.stringify([frappe.session?.user,s.company.value,s.days.value]);
 const stored=cache.get(key);
 if(!force && s.pendingKey===key && s.pendingGeneration===serial)return;
 if(!force && s.lastDraw===stored && stored && Date.now()-stored.at<20000 && !s.pendingKey)return;
 const generation=++serial;s.pendingKey=key;s.pendingGeneration=generation;
 s.refresh.disabled=true;s.status.textContent=tr('Cargando resumen…','Loading overview…');
 try{let data;if(!force&&stored&&Date.now()-stored.at<20000)data=stored.data;else{data=await api('snapshot',{company:s.company.value,days:s.days.value});if(generation===serial)cache.set(key,{at:Date.now(),data});}
 if(generation!==serial||!isHome()||!enabled()||!s.root.isConnected)return;draw(s,data);s.lastDraw=cache.get(key);
 }catch(_){if(generation===serial){s.lastDraw=null;s.output.replaceChildren();s.status.textContent=tr('No se pudo cargar. Revisa permisos y pulsa Actualizar.','Could not load. Check permissions and press Refresh.');}}
 finally{if(s.pendingGeneration===generation){s.pendingKey=null;s.refresh.disabled=false;}}
}
async function mount(main){
 main.classList.remove('gp-inventory-host','gp-inventory-show-native');main.querySelectorAll(':scope > .gp-inventory-report').forEach(n=>n.remove());
 const root=el('section',undefined,'gp-overview'),head=el('div',undefined,'gp-overview-head'),controls=el('div',undefined,'gp-overview-controls');
 head.append(el('h2',tr('Resumen','Overview')),controls);const company=el('select'),days=el('select');company.setAttribute('aria-label',tr('Empresa','Company'));days.setAttribute('aria-label',tr('Período','Period'));
 for(const [v,label]of [['1',tr('Hoy','Today')],['7',tr('7 días','7 days')],['30',tr('30 días','30 days')],['365',tr('Un año','One year')]]){const o=el('option',label);o.value=v;days.append(o);}
 const status=el('p',tr('Cargando empresas…','Loading companies…'),'gp-overview-note');status.setAttribute('role','status');const output=el('div');
 const s={root,main,company,days,status,output};state=s;
 s.refresh=button(tr('Actualizar','Refresh'),()=>refresh(s,true));controls.append(company,days,s.refresh);
 if(frappe.model?.can_create?.('Sales Invoice'))controls.append(button(tr('+ Nueva venta','+ New sale'),()=>frappe.new_doc('Sales Invoice',{company:company.value}),'gp-overview-primary'));
 const shortcuts=button(tr('Mostrar accesos rápidos','Show quick links'),()=>{const on=main.classList.toggle('gp-overview-show-links');shortcuts.textContent=on?tr('Ocultar accesos rápidos','Hide quick links'):tr('Mostrar accesos rápidos','Show quick links');shortcuts.setAttribute('aria-expanded',String(on));});shortcuts.setAttribute('aria-expanded','false');
 root.append(head,status,output,shortcuts);main.prepend(root);main.classList.add('gp-overview-home');
 company.onchange=()=>refresh(s);days.onchange=()=>refresh(s);
 try{if(!companiesPromise)companiesPromise=api('companies',{}).catch(e=>{companiesPromise=null;throw e;});const list=await companiesPromise;if(!root.isConnected)return;if(!list?.length){status.textContent=tr('No tienes una empresa disponible.','No company is available to you.');s.refresh.disabled=true;return;}
 for(const c of list){const o=el('option',c.name);o.value=c.name;company.append(o);}const preferred=frappe.defaults?.get_user_default?.('Company');if(list.some(c=>c.name===preferred))company.value=preferred;
 if(isHome()&&enabled())refresh(s);
 }catch(_){status.textContent=tr('No se pudieron consultar las empresas. Recarga para reintentar.','Could not retrieve companies. Reload to retry.');}
}
function paint(){frame=0;if(!enabled()||!isHome()){if(state){state.root.remove();state.main.classList.remove('gp-overview-home','gp-overview-show-links');}return;}const page=frappe.container?.page||[...document.querySelectorAll('.page-container')].find(p=>p.getClientRects().length),main=page?.querySelector('.layout-main-section');if(!main){if(mountRetries++<20)setTimeout(schedule,150);return;}mountRetries=0;if(!state||state.main!==main||!state.root.isConnected)mount(main);else if(state.company.options.length)refresh(state);}
function schedule(){if(!frame)frame=requestAnimationFrame(paint);}
let retries=0;function start(){if(!window.frappe?.router){if(retries++<20)setTimeout(start,250);return;}frappe.router.on('change',()=>{mountRetries=0;serial++;schedule();frappe.after_ajax?.(schedule);});if(window.jQuery)window.jQuery(document).on('page-change.gpOverview074',schedule);new MutationObserver(()=>{if(window.document&&enabled()&&isHome()&&(!state||!state.root.isConnected||!state.main.isConnected))schedule();}).observe(document.getElementById('body')||document.body,{childList:true,subtree:true});new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['class']});schedule();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
