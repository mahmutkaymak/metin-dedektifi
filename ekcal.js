"use strict";
/* ===== EK ÇALIŞMA: öğrenci paketi bitirince isteğiyle yaptığı fazladan etkinlikler ===== */
(function(){
const gunA=d=>{d=d||new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const gunler=n=>{const a=[];for(let i=0;i<n;i++){const d=new Date();d.setDate(d.getDate()-i);a.push(gunA(d))}return a};
const e=s=>eh(s);
function ad(h){const p=String(h).split("|");
 if(p[0]==="m"){const m=METINLER.find(x=>x.id===p[1]),o=OYUNLAR.find(x=>x.k===p[2]);return(o?o.ad:"Etkinlik")+(m?" — "+m.baslik:"")}
 if(p[0]==="s"){const s=SENARYOLAR.find(x=>x.id===p[1]);return"Senaryo: "+(s?s.baslik:p[1])}
 return"Etkinlik"}
/* ---------- öğrenci tarafı ---------- */
function kayit(h){S.tel.ek=S.tel.ek||{};const g=gunA(),d=S.tel.ek[g]=S.tel.ek[g]||{n:0,ad:[]};d.n++;const a=ad(h);if(!d.ad.includes(a)&&d.ad.length<6)d.ad.push(a);
 const k=Object.keys(S.tel.ek).sort();if(k.length>30)k.slice(0,k.length-30).forEach(x=>delete S.tel.ek[x]);
 _dirty=true;save();try{TEL.gonder(false)}catch(er){}}
try{const b0=bitis;bitis=function(c){try{if(window.__ekH&&c&&typeof c.pt==="number"&&c.max)kayit(window.__ekH)}catch(er){}return b0.apply(this,arguments)}}catch(er){}
if(window.TEL){const p0=TEL.payload;TEL.payload=function(){const o=p0.call(this);try{const ek=S.tel.ek||{},son={};gunler(14).forEach(g=>{if(ek[g])son[g]=ek[g]});if(Object.keys(son).length)o.oyun=Object.assign({},o.oyun,{_ek:son})}catch(er){}return o}}

/* ---------- öğretmen tarafı ---------- */
function oku(x){let o={};try{o=typeof x.oyun==="string"?JSON.parse(x.oyun||"{}"):(x.oyun||{})}catch(er){}return o._ek||{}}
/* öğrenci kimliğine göre birleştir (iki cihaz varsa günlük en büyük değer) */
function topla(rows){const m={};(rows||[]).forEach(x=>{const k=String(x.id||x.takma||"");if(!k)return;const z=m[k]=m[k]||{};const ek=oku(x);Object.keys(ek).forEach(g=>{const v=ek[g]||{};if(!z[g]||(+v.n||0)>(+z[g].n||0))z[g]={n:+v.n||0,ad:v.ad||[]}})});return m}
function ozet(z,gun){let n=0,d=0;const ad=[];gunler(gun).forEach(g=>{const v=z&&z[g];if(v&&v.n){n+=v.n;d++;(v.ad||[]).forEach(a=>{if(!ad.includes(a))ad.push(a)})}});return{n,d,ad}}
window.EKCAL={n7:x=>ozet(topla([x])[String(x.id||x.takma||"")],7).n};
function kur(rows,kod,sube){
 const app=document.getElementById("app");if(!app||!app.querySelector("#yn")||document.getElementById("ekc"))return;
 const R=birlestirSatir(rows).filter(x=>(!sube||x.sube===sube)&&(!_pg||(_pg==="-"?!x.grup:x.grup===_pg)));
 const T=topla(rows),L=R.map(x=>({x,z:ozet(T[String(x.id||x.takma||"")],7)})).filter(v=>v.z.n>0).sort((a,b)=>b.z.n-a.z.n);
 const top=L.reduce((t,v)=>t+v.z.n,0);
 const kart=document.createElement("div");kart.className="card";kart.id="ekc";
 kart.innerHTML=`<b>🌟 Ek çalışma yapanlar${L.length?" · "+L.length:""}</b> <span class="muted">· son 7 gün</span>
  <div class="muted" style="margin:6px 0">Öğrencinin ödev paketini bitirdikten sonra kendi isteğiyle yaptığı fazladan etkinlikler. Ödev sayılmaz, puanı etkilemez.</div>
  ${L.length?`<div style="margin:6px 0"><span style="display:inline-block;background:#e8f6ea;color:#1d4d2a;border-radius:10px;padding:3px 9px;font-size:13px;font-weight:600">${L.length} öğrenci</span> <span style="display:inline-block;background:#e8eefb;color:#1d3a66;border-radius:10px;padding:3px 9px;font-size:13px;font-weight:600">${top} etkinlik</span> <span style="display:inline-block;background:#fff3d6;color:#6b4a00;border-radius:10px;padding:3px 9px;font-size:13px;font-weight:600">sınıfın %${R.length?Math.round(L.length/R.length*100):0}'i</span></div>
  ${L.map(v=>`<div style="background:#f7fbf7;border:1px solid #d6ead8;border-radius:12px;padding:8px 10px;margin:6px 0"><b>${e(v.x.adSoyad||v.x.takma||"Öğrenci")}</b> <span class="muted">${e(v.x.sube||"")}</span><span style="float:right;color:#2e7d32;font-weight:700">${v.z.n} etkinlik · ${v.z.d} gün</span><div class="muted" style="font-size:13px;margin-top:3px">${v.z.ad.slice(0,3).map(e).join(" · ")}${v.z.ad.length>3?" …":""}</div></div>`).join("")}`
  :`<div class="fb">Son 7 günde ek çalışma yapan öğrenci yok. Öğrenciler paketi bitirince ek çalışma seçeneğini görür.</div>`}`;
 const hedef=[...app.children].find(c=>c.classList&&c.classList.contains("card")&&/Öğrenciye geri bildirim/.test((c.querySelector("b")||{}).textContent||""));
 if(hedef)hedef.parentNode.insertBefore(kart,hedef);else app.appendChild(kart)}
const _p=window.ogretmenPanel;
try{ogretmenPanel=function(rows,kod,sube){_p.apply(this,arguments);try{kur(rows,kod,sube||"")}catch(er){console.error(er)}}}catch(er){}
})();
