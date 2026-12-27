"use strict";
/* ===== Öğrenci: öğretmeninden gelen kişiye özel geri bildirimi gösterir ===== */
(function(){
const SEEN="md_gb_g";let kontrol=0;
const oku=()=>{try{return localStorage.getItem(SEEN)||""}catch(e){return""}};
function kartYap(v){
 const e=a=>String(a).replace(/&/g,"&amp;").replace(/</g,"&lt;");
 const d=document.createElement("div");d.className="card";d.id="gbk";d.style.cssText="background:#fff7e0;border:2px solid #e0a800";
 d.innerHTML=`<b>💬 Öğretmeninden geri bildirim</b><div style="white-space:pre-wrap;margin:8px 0">${e(v.metin)}</div><button class="btn gold" id="gbok">Okudum</button>`;
 d.querySelector("#gbok").onclick=()=>{try{localStorage.setItem(SEEN,v.tarih||"x")}catch(x){}d.remove()};
 return d}
async function bak(zorla){
 try{
  if(!S||!S.tel||!S.tel.id||!S.prof||!S.prof.takma||!S.prof.grup)return;
  const n=Date.now();if(!zorla&&n-kontrol<10*6e4)return;kontrol=n;
  const v=await TEL.oku("islem=gbal&id="+encodeURIComponent(S.tel.id));
  if(!v||!v.ok||!v.metin||(v.tarih||"x")===oku())return;
  if(document.getElementById("gbk"))return;
  const a=document.getElementById("app");if(!a||!a.querySelector(".doors"))return;
  a.insertBefore(kartYap(v),a.firstChild)
 }catch(e){}}
try{const _h=sinifHome;sinifHome=function(){_h.apply(this,arguments);kontrol=0;bak(true)}}catch(e){}
setTimeout(()=>bak(true),2500);
})();
