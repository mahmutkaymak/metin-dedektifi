"use strict";
/* ===== Öğretmen / yönetici paneli: kartları düğmelerin içine gömer (tek seferde bir tanesi açık) ===== */
(function(){
const RENK=["#E8EEF9","#F3E9F6","#E6F3EC","#FBF0DC","#E9F2F4","#F8E9E9"];
const KALAN=/^(📚 Ödevler|🏅 Performans Notu)/;
const baslik=c=>{const b=c.querySelector("b");return b?b.textContent.replace(/\s+/g," ").trim():""};
function sarmala(kart,ad,i,ek){
 const d=document.createElement("details");d.className="psd";d.dataset.ad=ad;d.style.cssText="margin:8px 0";
 const sm=document.createElement("summary");sm.className="btn";sm.textContent="▸ "+ad;
 sm.style.cssText="display:block;list-style:none;cursor:pointer;text-align:left;font-weight:700;background:"+RENK[i%RENK.length]+";color:#243;border:1px solid rgba(0,0,0,.08);border-radius:14px;padding:13px 16px;box-shadow:none";
 kart.replaceWith(d);d.appendChild(sm);d.appendChild(kart);(ek||[]).forEach(e=>d.appendChild(e));
 if(window._psAcik===ad){d.open=true;sm.textContent="▾ "+ad}
 d.addEventListener("toggle",()=>{sm.textContent=(d.open?"▾ ":"▸ ")+ad;
  if(d.open){window._psAcik=ad;document.querySelectorAll("details.psd").forEach(o=>{if(o!==d&&o.open)o.open=false});setTimeout(()=>{try{sm.scrollIntoView({block:"start",behavior:"smooth"})}catch(e){}},60)}
  else if(window._psAcik===ad)window._psAcik=""})}
function sade(){
 const app=document.getElementById("app");if(!app||!app.querySelector("#yn"))return;
 let i=0;
 /* öğrenci tablosu bölümü: seçici kart + tablo + açıklama (arada başka kartlar olabilir) */
 const ch=()=>[...app.children];
 const ts=ch().find(c=>c.classList.contains("card")&&/📊 Öğrenci tablosu/.test(baslik(c)));
 const tw=ch().find(c=>c.classList.contains("tbw"));
 if(ts||tw){const ek=[];
  if(tw){ek.push(tw);const n=tw.nextElementSibling;if(n&&n.tagName==="P"&&n.classList.contains("muted"))ek.push(n)}
  [...app.children].forEach(n=>{if(n.tagName==="DIV"&&n.classList.contains("muted")&&!n.classList.contains("card")&&n.previousElementSibling&&n.previousElementSibling===ts)ek.push(n)});
  if(ts)sarmala(ts,"📊 Öğrenci puan tablosu",i++,ek);
  else{const kap=document.createElement("div");kap.className="card";tw.replaceWith(kap);ek.forEach(e=>kap.appendChild(e));sarmala(kap,"📊 Öğrenci puan tablosu",i++)}}
 [...app.children].forEach(c=>{
  if(!c.classList||!c.classList.contains("card")||c.parentElement!==app)return;
  const t=baslik(c);if(!t)return;
  if(KALAN.test(t)||/^Yönetici olarak/.test(c.textContent.trim()))return;
  let ad=t;if(/Sınıflarım/.test(c.textContent)&&c.querySelector("[data-dv]"))ad="📋 Sınıflarım ve davet kodları";
  else if(/Öğretmenler/.test(t))ad=t+" ("+c.querySelectorAll("[data-sy]").length+")";
  else if(/Gelen talepler/.test(t)){const y=c.querySelector(".muted");ad="📥 Gelen talepler"+(y?" · "+y.textContent.trim():"")}
  else if(/Yazılı paketi/.test(t))ad="📄 1. Dönem 2. Yazılı paketi (PDF)";
  sarmala(c,ad,i++)})}
const _p=window.ogretmenPanel;
try{ogretmenPanel=function(){_p.apply(this,arguments);try{sade()}catch(e){console.error(e)}}}catch(e){}
})();
