const COLORS=["#0072B2","#E69F00","#009E73","#CC79A7","#D55E00","#56B4E9"];
const active=new Set(ATTRS.map(a=>a.key));
const $=id=>document.getElementById(id), tip=$("tip");
const fmt=(v,d=2)=>Number(v).toFixed(d);
$("attrs").innerHTML=ATTRS.map(a=>`<label title="${a.desc}"><input type="checkbox" data-k="${a.key}" checked> ${a.label}</label>`).join("");
$("attrs").addEventListener("change",e=>{const k=e.target.dataset.k; e.target.checked?active.add(k):active.delete(k); if(active.size<2){active.add(k);e.target.checked=true;} render();});
$("k").addEventListener("change",render);
function describe(vec,attrs){
  const s=attrs.map((a,i)=>({a,w:vec[i]})).sort((x,y)=>Math.abs(y.w)-Math.abs(x.w)).slice(0,3);
  const pos=s.filter(x=>x.w>0).map(x=>x.a.label.replace(/ \(.*\)/,"")), neg=s.filter(x=>x.w<0).map(x=>x.a.label.replace(/ \(.*\)/,""));
  return `<b>Higher</b> = more ${pos.join(", ")||"—"}${neg.length?`; less ${neg.join(", ")}`:""}`;
}
function render(){
  $("human").style.display=(active.size===ATTRS.length)?"block":"none";
  const attrs=ATTRS.filter(a=>active.has(a.key)), k=+$("k").value||null;
  const R=Analysis.run(BRANDS,attrs,k), S=R.pca.scores, L=R.pca.loadings;
  $("kval").textContent=R.k; $("ev1").textContent=Math.round(R.pca.explained[0]*100)+"%"; $("ev2").textContent=Math.round(R.pca.explained[1]*100)+"%";
  $("silnote").textContent="Silhouette by k: "+Object.entries(R.silhouettes).map(([kk,v])=>`k=${kk}: ${fmt(v)}`).join(" · ");
  $("axes").innerHTML=`<div class="axis-note"><b>PC1 (horizontal)</b><br>${describe(L[0],attrs)}</div><div class="axis-note"><b>PC2 (vertical)</b><br>${describe(L[1],attrs)}</div>`;
  // map
  const W=760,H=520,pad=50, xs=S.map(s=>s[0]), ys=S.map(s=>s[1]);
  const xr=[Math.min(...xs)-0.8,Math.max(...xs)+0.8], yr=[Math.min(...ys)-0.8,Math.max(...ys)+0.8];
  const X=v=>pad+(v-xr[0])/(xr[1]-xr[0])*(W-2*pad), Y=v=>H-pad-(v-yr[0])/(yr[1]-yr[0])*(H-2*pad);
  let g=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="PCA map of seasoning brands">`;
  g+=`<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" fill="#9a978f"/></marker></defs>`;
  g+=`<line x1="${X(0)}" x2="${X(0)}" y1="${pad/2}" y2="${H-pad/2}" stroke="#e4e2dd"/><line y1="${Y(0)}" y2="${Y(0)}" x1="${pad/2}" x2="${W-pad/2}" stroke="#e4e2dd"/>`;
  const sc=Math.min(xr[1]-xr[0],yr[1]-yr[0])*0.42;
  attrs.forEach((a,i)=>{const x2=X(L[0][i]*sc),y2=Y(L[1][i]*sc);g+=`<line x1="${X(0)}" y1="${Y(0)}" x2="${x2}" y2="${y2}" stroke="#9a978f" stroke-width="1.2" marker-end="url(#ar)"/><text x="${x2}" y="${y2-4}" font-size="10.5" fill="#9a978f" text-anchor="middle">${a.label.replace(/ \(.*\)/,"")}</text>`;});
  const placed=[]; // simple label collision avoidance
  const order=S.map((s,i)=>i).sort((a,b)=>S[b][1]-S[a][1]);
  order.forEach(i=>{const s=S[i],w=BRANDS[i].name.length*7;let x=X(s[0])+11,y=Y(s[1])+4;
    const hit=(x,y)=>placed.some(p=>x<p.x+p.w&&x+w>p.x&&Math.abs(y-p.y)<14);
    for(const dy of [0,14,-14,28,-28]){if(!hit(x,Y(s[1])+4+dy)){y=Y(s[1])+4+dy;break;}}
    placed.push({x,y,w});});
  S.forEach((s,i)=>{const c=COLORS[R.labels[i]];g+=`<circle data-i="${i}" cx="${X(s[0])}" cy="${Y(s[1])}" r="8" fill="${c}" stroke="#fff" stroke-width="2"/>`;});
  order.forEach((i,n)=>{const p=placed[n];g+=`<text x="${p.x}" y="${p.y}" font-size="12.5" fill="#1d1d1f" paint-order="stroke" stroke="#fff" stroke-width="3">${BRANDS[i].name}</text>`;});
  g+=`<text x="${W/2}" y="${H-10}" text-anchor="middle" font-size="12" fill="#6b6b70">PC1 (${Math.round(R.pca.explained[0]*100)}% of variance)</text><text transform="translate(14,${H/2}) rotate(-90)" text-anchor="middle" font-size="12" fill="#6b6b70">PC2 (${Math.round(R.pca.explained[1]*100)}% of variance)</text></svg>`;
  $("map").innerHTML=g;
  $("map").querySelectorAll("circle").forEach(c=>{c.onmousemove=e=>{const b=BRANDS[c.dataset.i];tip.style.display="block";tip.style.left=e.clientX+12+"px";tip.style.top=e.clientY+12+"px";tip.innerHTML=`<b>${b.name}</b><br>`+attrs.map(a=>`${a.label}: ${b[a.key]}`).join("<br>");};c.onmouseleave=()=>tip.style.display="none";});
  // groups with profiles
  let gh=`<table><tr><th>Group</th><th>Members</th>`+attrs.map(a=>`<th>${a.label}</th>`).join("")+`</tr>`;
  for(let j=0;j<R.k;j++){const idx=BRANDS.map((_,i)=>i).filter(i=>R.labels[i]===j);
    gh+=`<tr><td><span class="sw" style="background:${COLORS[j]}"></span>${j+1}</td><td>${idx.map(i=>BRANDS[i].name).join(", ")}</td>`+attrs.map(a=>{const vals=idx.map(i=>BRANDS[i][a.key]).sort((x,y)=>x-y);return `<td class="num">${fmt(vals[Math.floor((vals.length-1)/2)],a.key==="price_oz"?2:0)}</td>`;}).join("")+`</tr>`;}
  $("groups").innerHTML=gh+`</table><div class="src">Group values are medians.</div>`;
  $("loadings").innerHTML=`<table><tr><th>Attribute</th><th>PC1</th><th>PC2</th><th>Definition</th></tr>`+attrs.map((a,i)=>`<tr><td>${a.label}</td><td class="num">${fmt(L[0][i])}</td><td class="num">${fmt(L[1][i])}</td><td>${a.desc}</td></tr>`).join("")+`</table>`;
  let t=`<table><tr><th>Brand</th><th>Group</th>`+ATTRS.map(a=>`<th>${a.label}</th>`).join("")+`</tr>`;
  BRANDS.forEach((b,i)=>{t+=`<tr><td><b>${b.name}</b></td><td><span class="sw" style="background:${COLORS[R.labels[i]]}"></span>${R.labels[i]+1}</td>`+ATTRS.map(a=>{const s=b.src[a.key];return `<td class="num" title="${s[1]}">${b[a.key]}<br><a class="src" href="${s[0]}" target="_blank" rel="noopener">${s[1].startsWith("scraped")?"scraped":"source"}</a></td>`;}).join("")+`</tr>`;});
  $("table").innerHTML=t+`</table>`;
}
render();
