/* Small SVG/DOM charts. No font imports, new color palette, network, or animation. */
(()=>{'use strict';
const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
const tr=(es,en)=>window.PerlaI18n?.language()==='en'?en:es;
const num=n=>new Intl.NumberFormat(window.PerlaI18n?.locale?.()||'es',{maximumFractionDigits:2}).format(n);
const svg=(tag,attrs={})=>{const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,v);return n;};
function bars(host,labels,values,select){
 host.replaceChildren();host.classList.add('gp-compact-chart');
 const max=Math.max(0,...values.map(x=>Math.abs(Number(x)||0)));
 labels.forEach((label,i)=>{const n=Number(values[i]),row=el(select?'button':'div');row.className='gp-bar-row';if(select){row.type='button';row.onclick=()=>select(i);}
 const title=el('span',label),track=el('span'),fill=el('span'),value=el('strong',Number.isFinite(n)&&values[i]!=null?num(n):'—');title.className='gp-bar-label';track.className='gp-bar-track';fill.className='gp-bar-fill';fill.style.width=(max&&Number.isFinite(n)?100*Math.abs(n)/max:0)+'%';if(n<0)fill.classList.add('gp-negative');track.append(fill);row.append(title,track,value);host.append(row);});
 if(!labels.length)host.append(el('p',tr('Sin datos para mostrar.','No data to show.')));
}
function line(host,labels,values){
 host.replaceChildren();host.classList.add('gp-line-chart');
 const valid=values.map((x,i)=>x!=null&&Number.isFinite(Number(x))?{i,n:Number(x)}:null).filter(Boolean);
 if(!valid.length){host.append(el('p',tr('Sin datos para mostrar.','No data to show.')));return;}
 const min=Math.min(0,...valid.map(x=>x.n)),max=Math.max(0,...valid.map(x=>x.n)),range=max-min||1;
 const graph=svg('svg',{viewBox:'0 0 600 150',role:'img','aria-label':tr('Evolución de ventas','Sales trend')});
 const x=i=>42+i*538/Math.max(1,labels.length-1),y=n=>115-(n-min)/range*94;
 graph.append(svg('line',{x1:42,y1:y(0),x2:580,y2:y(0),class:'gp-chart-axis'}));
 let path='',previous=-2;for(const point of valid){path+=(point.i===previous+1?' L':' M')+x(point.i)+' '+y(point.n);previous=point.i;}
 graph.append(svg('path',{d:path,fill:'none',class:'gp-chart-line'}));
 for(const point of valid){const dot=svg('circle',{cx:x(point.i),cy:y(point.n),r:3,class:'gp-chart-dot'});const title=svg('title');title.textContent=labels[point.i]+': '+num(point.n);dot.append(title);graph.append(dot);}
 for(const n of [min,max]){const label=svg('text',{x:36,y:y(n)+4,'text-anchor':'end',class:'gp-chart-text'});label.textContent=num(n);graph.append(label);}
 labels.forEach((label,i)=>{if(labels.length>8&&i%Math.ceil(labels.length/7)&&i!==labels.length-1)return;const t=svg('text',{x:x(i),y:138,'text-anchor':'middle',class:'gp-chart-text'});t.textContent=label;graph.append(t);});
 host.append(graph);
 const details=el('details'),summary=el('summary',tr('Ver valores','View values'));details.append(summary);const list=el('ul');labels.forEach((label,i)=>list.append(el('li',label+': '+(values[i]!=null?num(Number(values[i])):'—'))));details.append(list);host.append(details);
}
function chart(parent,options={}){
 const host=typeof parent==='string'?document.querySelector(parent):parent;
 const listeners=new Map();let data=options.data||{};
 const render=()=>{host.replaceChildren();for(const ds of data.datasets||[]){const section=el('section');section.className='gp-compact-series';section.append(el('h4',ds.name||options.title||''));const body=el('div');section.append(body);host.append(section);bars(body,data.labels||[],ds.values||[],i=>{const detail={index:i,label:data.labels[i],value:ds.values[i]};host.dispatchEvent(new CustomEvent('data-select',{detail}));for(const fn of listeners.get('data-select')||[])fn(detail);});}};
 const instance={type:'bar',options:{...options,type:'bar'},data};
 instance.update=next=>{data=next;instance.data=next;render();};instance.draw=render;instance.refresh=render;instance.resize=()=>{};
 instance.on=(event,cb)=>{if(!listeners.has(event))listeners.set(event,[]);listeners.get(event).push(cb);return instance;};
 instance.get_svg=()=>{
  const labels=data.labels||[],datasets=data.datasets||[];
  const styles=getComputedStyle(host),ink=styles.color||'#0d3021',primary=styles.getPropertyValue('--primary').trim()||ink;
  const height=Math.max(60,40+datasets.length*(30+labels.length*28));
  const out=svg('svg',{width:800,height,viewBox:`0 0 800 ${height}`,'font-family':styles.fontFamily||'sans-serif',fill:ink});let y=24;
  for(const ds of datasets){
   const title=svg('text',{x:12,y,'font-weight':'bold'});title.textContent=ds.name||options.title||'';out.append(title);y+=30;
   const max=Math.max(0,...labels.map((_,i)=>Math.abs(Number(ds.values?.[i]))||0));
   for(let i=0;i<labels.length;i++){
    const raw=ds.values?.[i],value=Number(raw),valid=raw!=null&&Number.isFinite(value);
    const label=svg('text',{x:12,y,'font-size':12});label.textContent=labels[i];out.append(label);
    const bar=svg('rect',{x:310,y:y-10,width:valid&&max?300*Math.abs(value)/max:0,height:8,rx:4,fill:primary,opacity:value<0?.55:1});out.append(bar);
    const amount=svg('text',{x:788,y,'text-anchor':'end','font-size':12});amount.textContent=valid?num(value):'—';out.append(amount);y+=28;
   }
  }return new XMLSerializer().serializeToString(out);
 };
 instance.export=()=>{const url=URL.createObjectURL(new Blob([instance.get_svg()],{type:'image/svg+xml'})),a=el('a');a.href=url;a.download='grafica.svg';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 instance.destroy=()=>{host.replaceChildren();listeners.clear();};render();return instance;
}
window.PerlaCompactCharts={bars,line,chart};
})();
