(()=>{'use strict';
if(window.PerlaReportExplorer)return;
const tr=(es,en)=>window.PerlaI18n?.language()==='en'?en:es;
const lang=()=>window.PerlaI18n?.locale?.()||'es';
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
const btn=(text,fn,cls)=>{const b=el('button',text,cls);b.type='button';b.onclick=fn;return b;};
const api=(method,args)=>frappe.call({method:'perla_ui.report_explorer.'+method,args,type:'GET',freeze:false}).then(r=>r.message);
const groups=[
 {id:'sales',title:['Ventas','Sales'],icon:'↗',cards:[['sales_summary','Resumen de ventas','Sales summary'],['sales_product','Por producto','By product'],['sales_warehouse','Por almacén','By warehouse'],['sales_user','Por usuario','By user'],['sales_party','Por cliente','By customer'],['sales_status','Por estado de pago','By payment status']]},
 {id:'purchases',title:['Compras','Purchases'],icon:'↙',cards:[['purchases_summary','Resumen de compras','Purchases summary'],['purchases_product','Por producto','By product'],['purchases_warehouse','Por almacén','By warehouse'],['purchases_user','Por usuario','By user'],['purchases_party','Por proveedor','By supplier'],['purchases_status','Por estado de pago','By payment status']]},
 {id:'inventory',title:['Inventario','Inventory'],icon:'▦',cards:[['inventory_stock','Existencias','Stock balances'],['inventory_movements','Movimientos','Movements'],['inventory_product','Por producto','By product'],['inventory_warehouse','Por almacén','By warehouse']]},
 {id:'accounts',title:['Cuentas y caja','Accounts and cash'],icon:'↔',cards:[['receivable','Por cobrar','Receivables'],['payable','Por pagar','Payables'],['cash_currency','Caja por moneda','Cash by currency'],['daily_close','Cierre diario','Daily close']]}
];
const vocabulary={
 'Detail':'Detalle','Net amount':'Importe neto','Packages':'Bultos','Invoices':'Facturas','Invoice':'Factura','Customer':'Cliente','Supplier':'Proveedor','Date':'Fecha','Product':'Producto','Warehouse':'Almacén','Status':'Estado','Value at cost':'Valor al costo','Document':'Documento','Account / currency':'Cuenta / moneda','Currency':'Moneda','Opening':'Saldo inicial','Money in':'Entradas de dinero','Money out':'Salidas de dinero','Closing':'Saldo final',
 'No warehouse':'Sin almacén','Paid':'Pagado','Unpaid':'Sin pagar','Overdue':'Vencido','Partly Paid':'Pago parcial','Return':'Devolución','Credit Note Issued':'Nota de crédito emitida','Debit Note Issued':'Nota de débito emitida','Internal Transfer':'Transferencia interna','Submitted':'Confirmado','Unpaid and Discounted':'Pendiente y descontada','Overdue and Discounted':'Vencida y descontada',
 'Net amounts in company currency, excluding taxes. Returns reduce the totals.':'Importes netos en moneda contable, sin impuestos. Las devoluciones restan del total.',
 'Packages use stock quantities; services do not add packages.':'Los bultos corresponden a la cantidad de inventario; los servicios no suman bultos.',
 'Only selected authorized warehouses are included. Stock invoice lines without a warehouse are excluded.':'Solo se incluyen los almacenes autorizados seleccionados. Se excluyen líneas de mercancía sin almacén en la factura.',
 'User means the person who created the invoice, not the assigned salesperson.':'Usuario es quien registró la factura; puede ser distinto del vendedor asignado.',
 'Payment status is current, for invoices issued during the selected period. Amounts are invoiced net amounts, not outstanding balances.':'Estado de pago actual de las facturas emitidas en el período. Se muestra el importe neto facturado, no el saldo pendiente.',
 'Inventory is valued at cost. Quantities are packages, without conversion to loose units.':'Inventario valorado al costo. Cantidades en bultos, sin conversión a unidades sueltas.',
 'Balances are calculated at the end of the period.':'Existencias calculadas al cierre del período.',
 'Movements are signed. Internal transfers remain visible; their net effect may be zero.':'Los movimientos conservan su signo. Las transferencias internas aparecen y pueden tener efecto neto cero.',
 'Company-wide report for authorized cash and bank accounts. Warehouse filters do not apply.':'Reporte de la empresa y las cuentas de caja y banco autorizadas. No se filtra por almacén.',
 'Currencies are kept separate. No exchange rate or currency conversion is applied.':'Cada moneda se muestra por separado, sin aplicar tasas ni conversiones.',
 'Money in and out includes transfers between accounts; it is not the sales total.':'Las entradas y salidas incluyen traspasos entre cuentas; no equivalen al total de ventas.',
 'Only the default finance book and entries without a finance book are included.':'Incluye el libro financiero predeterminado y los asientos sin libro financiero.',
 'Expected ledger balances by day with movements. This is not a physical cash count or a posted daily close.':'Saldos contables esperados por día con movimientos. No es un arqueo físico ni un cierre registrado.',
 'Company-wide outstanding balances as of the selected end date. Warehouse and start date do not apply.':'Saldos pendientes de la empresa hasta la fecha final seleccionada. No se aplican el almacén ni la fecha inicial.'
};
const translate=s=>tr(vocabulary[s]||s,s);
const format=(v,kind,currency)=>{if(v===null||v===undefined)return'—';if(kind==='money')return new Intl.NumberFormat(lang(),{style:'currency',currency:currency||'USD',currencyDisplay:'code'}).format(Number(v));if(kind==='quantity')return new Intl.NumberFormat(lang(),{maximumFractionDigits:6}).format(Number(v));if(kind==='integer')return new Intl.NumberFormat(lang(),{maximumFractionDigits:0}).format(Number(v));return String(v);};
const normalize=v=>String(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
let current=null;
function close(){if(current){const d=current;current=null;d.close();}}
function open(reportId,title,filters){
 close();const d=el('dialog',undefined,'gp-report-view'),top=el('header',undefined,'gp-report-view-head'),h=el('h2',title),status=el('p',undefined,'gp-report-status'),body=el('div',undefined,'gp-report-body'),foot=el('footer',undefined,'gp-report-pages');
 let page=0,group=null,sequence=0;
 const back=btn(tr('← Volver al resumen','← Back to summary'),()=>{group=null;page=0;load();}),prev=btn(tr('Anterior','Previous'),()=>{page--;load();}),next=btn(tr('Siguiente','Next'),()=>{page++;load();}),retry=btn(tr('Reintentar','Retry'),()=>load());
 const closeButton=btn('×',()=>d.close(),'gp-report-close');closeButton.setAttribute('aria-label',tr('Cerrar reporte','Close report'));
 h.id='gp-report-title';d.setAttribute('aria-labelledby',h.id);status.setAttribute('role','status');top.append(h,closeButton);foot.append(back,prev,next,retry);d.append(top,status,body,foot);document.body.append(d);current=d;d.addEventListener('close',()=>{sequence++;if(current===d)current=null;d.remove();},{once:true});d.showModal();
 function drill(key){group=key;page=0;load();}
 function routeDocument(r){d.close();frappe.set_route('Form',r.doctype,r.document);}
 function routeAccount(r,data){d.close();frappe.route_options={company:filters.company,from_date:r.date||data.from_date,to_date:r.date||data.to_date,account:[r.account],include_default_book_entries:1,show_amount_in_company_currency:0};frappe.set_route('query-report','General Ledger');}
 function draw(data){
  if(data.route){
   d.close();frappe.route_options=data.filters;frappe.set_route(...data.route);return;
  }
  status.textContent=filters.company+' · '+data.from_date+' — '+data.to_date+' · '+data.total+' '+tr('registros','records');
  if(data.totals?.amount!==undefined){const total=el('div',undefined,'gp-report-total');total.append(el('strong',format(data.totals.amount,'money',data.currency)),el('small',format(data.totals.packages,'quantity')+' '+tr('bultos','packages')));body.append(total);}
  const notices=el('details',undefined,'gp-report-notes');notices.append(el('summary',tr('Qué incluye este reporte','What this report includes')));for(const note of data.notes||[])notices.append(el('p',translate(note)));body.append(notices);
  if(!data.rows.length){body.append(el('p',tr('No hay registros para estos filtros.','No records match these filters.'),'gp-report-empty'));}
  else{const wrap=el('div',undefined,'gp-report-table-wrap'),table=el('table',undefined,'gp-report-table'),thead=el('thead'),headrow=el('tr'),tbody=el('tbody');
   for(const col of data.columns){const th=el('th',translate(col.label));th.scope='col';headrow.append(th);}headrow.append(el('th',tr('Detalle','Details')));thead.append(headrow);
   for(const r of data.rows){const row=el('tr');for(const col of data.columns){const raw=r[col.key],text=col.kind==='text'&&(col.key==='status'||raw==='No warehouse'||(col.key==='label'&&reportId.endsWith('_status')&&group===null))?translate(raw):format(raw,col.kind,r.currency||data.currency);const cell=el('td',text);cell.dataset.label=translate(col.label);if(['money','quantity','integer'].includes(col.kind))cell.className='gp-report-number';row.append(cell);}
    const action=el('td');action.dataset.label=tr('Detalle','Details');if(r.group!==undefined)action.append(btn(tr('Ver detalle ›','View details ›'),()=>drill(r.group)));else if(r.document&&r.doctype)action.append(btn(tr('Abrir ›','Open ›'),()=>routeDocument(r)));else if(r.account)action.append(btn(tr('Ver movimientos ›','View movements ›'),()=>routeAccount(r,data)));else action.textContent='—';row.append(action);tbody.append(row);
   }table.append(thead,tbody);wrap.append(table);body.append(wrap);
  }prev.hidden=next.hidden=false;prev.disabled=page===0;next.disabled=(page+1)*data.page_size>=data.total;
 }
 async function load(){const seq=++sequence;prev.disabled=next.disabled=true;retry.hidden=true;back.hidden=group===null;body.replaceChildren();status.textContent=tr('Consultando reporte…','Loading report…');try{const data=await api('run',{...filters,report_id:reportId,page,...(group!==null?{group}:{})});if(!d.isConnected||seq!==sequence)return;draw(data);}catch(_){if(!d.isConnected||seq!==sequence)return;status.textContent=tr('No se pudo consultar el reporte. Revisa los permisos o reduce el período.','Could not load the report. Check permissions or shorten the period.');retry.hidden=false;}}
 load();
}
function mount(host,getFilters){
 const root=el('section',undefined,'gp-report-explorer'),header=el('div',undefined,'gp-report-explorer-head'),search=el('input'),grid=el('div',undefined,'gp-report-groups'),empty=el('p',tr('No se encontraron reportes.','No reports found.'));
 search.type='search';search.placeholder=tr('Buscar un reporte…','Find a report…');search.setAttribute('aria-label',search.placeholder);empty.hidden=true;
 header.append(el('h2',tr('Explorar reportes','Explore reports')),search);root.append(header,grid,empty);host.append(root);const sections=[],cards=[];let permissions=null;
 const wide=()=>window.matchMedia?.('(min-width: 1000px)').matches;
 for(const g of groups){const section=el('details',undefined,'gp-report-group gp-report-group-'+g.id),summary=el('summary'),content=el('div',undefined,'gp-report-card-grid');section.open=wide()||g.id==='sales';summary.append(el('span',g.icon,'gp-report-icon'),el('strong',tr(...g.title)),el('small',String(g.cards.length)));section.append(summary,content);grid.append(section);sections.push({section,group:g});
  for(const [id,es,en]of g.cards){const b=btn('',()=>{const filters=getFilters();if(!filters?.company)return;open(id,tr(es,en),filters);},'gp-report-card');b.dataset.report=id;b.disabled=true;b.append(el('span',tr(es,en)),el('span','›','gp-report-arrow'));content.append(b);cards.push({b,id,search:normalize(tr(...g.title)+' '+tr(es,en))});}
  if(g.id==='accounts')content.after(el('p',tr('Cuentas y caja: por empresa. Pendientes al cierre de la fecha seleccionada.','Accounts and cash: by company. Outstanding balances at the selected cutoff date.'),'gp-report-scope'));
 }
 function applyPermissions(){for(const {b,id}of cards){const allowed=permissions?.[id]===true;b.disabled=!allowed;b.title=permissions===null?tr('Cargando permisos…','Loading permissions…'):permissions===false?tr('Accesos no disponibles. Pulsa Actualizar.','Access unavailable. Press Refresh.'):allowed?tr('Abrir reporte','Open report'):tr('Tu usuario no tiene acceso a este reporte.','Your user does not have access to this report.');}}
 search.oninput=()=>{const q=normalize(search.value.trim());let count=0;for(const {b,search:term}of cards){b.hidden=!!q&&!term.includes(q);if(!b.hidden)count++;}for(const {section,group:g}of sections){section.hidden=!g.cards.some(([id])=>!cards.find(c=>c.id===id).b.hidden);if(q&&!section.hidden)section.open=true;}empty.hidden=count>0;};
 return{root,setPermissions(value){permissions=value;applyPermissions();},invalidate(){close();},destroy(){close();root.remove();}};
}
window.PerlaReportExplorer={mount,open,close,options:company=>api('options',{company})};
})();
