"use strict";
/* ===== GÜNÜN SORUSU: sınıf ekranında her gün tek bir kısa soru (kavram kartı sınamalarından) ===== */
function gsHavuz(){const g=S.sinif||9,a=[];KARTLAR.filter(k=>!k.sinif||k.sinif.includes(g)).forEach(k=>(k.sina||[]).forEach((x,i)=>a.push({id:k.id+"#"+i,kart:k.baslik,ikon:k.ikon,q:x[0],o:x[1],why:x[2]||""})));return a}
function gsSec(){const h=gsHavuz();if(!h.length)return null;const gun=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
 const s=h[(gun*7+(S.sinif||9))%h.length];let r=gun*31+(S.sinif||9)*17;const rnd=()=>(r=(r*1103515245+12345)&0x7fffffff)/0x7fffffff;
 const o=s.o.map((t,i)=>({t,d:i===0}));for(let i=o.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[o[i],o[j]]=[o[j],o[i]]}
 return{...s,opts:o,gun}}
function gsKartHTML(){
 const s=gsSec();if(!s)return"";S.tel.gun=S.tel.gun||{};const c=S.tel.gun,yap=c.d===s.gun&&c.id===s.id;
 if(yap)return`<b>🌅 Günün sorusu</b> <span class="muted">${c.ok?"✅ doğru bildin":"bugünkü soruyu yaptın"}</span><div style="margin-top:6px">${eh(s.q)}</div><div class="fb ${c.ok?"ok":"bad"}" style="margin-top:6px">${c.ok?"Doğru! ":"Doğru cevap: <b>"+eh(s.o[0])+"</b>. "}${eh(s.why)}</div><div class="muted" style="margin-top:6px">Yarın yeni soru gelir.</div>`;
 return`<b>🌅 Günün sorusu</b> <span class="muted">${s.ikon||""} ${eh(s.kart)}</span><div style="margin:6px 0">${eh(s.q)}</div>`+s.opts.map((x,i)=>`<button class="btn ghost" data-gs="${i}" style="display:block;width:100%;text-align:left;margin:6px 0">${eh(x.t)}</button>`).join("")}
function gsCiz(){
 const kt=document.getElementById("gunsoru"),h=gsKartHTML();
 if(!h){if(kt)kt.remove();return}
 if(!kt){const hedef=app.querySelector(".dash")||app.querySelector(".hero")||app.querySelector("h2");const html=`<div class="card" id="gunsoru">${h}</div>`;
  if(hedef)hedef.insertAdjacentHTML("afterend",html);else app.insertAdjacentHTML("afterbegin",html)}else document.getElementById("gunsoru").innerHTML=h;
 app.querySelectorAll("[data-gs]").forEach(b=>b.onclick=()=>{const s=gsSec(),ok=s.opts[+b.dataset.gs].d;
  S.tel.gun={d:s.gun,id:s.id,ok};if(ok){S.pts+=2;try{hud()}catch(e){}}save();_dirty=true;gsCiz()})}
if(typeof sinifHome==="function"){const _shG=sinifHome;sinifHome=function(){_shG.apply(this,arguments);try{gsCiz()}catch(e){}}}
