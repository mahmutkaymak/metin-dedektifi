"use strict";
/* ===== GÖRSEL İYİLEŞTİRMELER: pano, devam et, günlük hedef, animasyon, konfeti ===== */
const GUNLUK_HEDEF_DK=10;
(function(){const st=document.createElement("style");st.textContent=`
@keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes pop{0%{transform:scale(1)}40%{transform:scale(1.04)}100%{transform:scale(1)}}
@keyframes shk{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
@keyframes dusme{0%{transform:translateY(-20px) rotate(0);opacity:1}100%{transform:translateY(105vh) rotate(540deg);opacity:.9}}
#app>*{animation:fadeUp .28s ease both}
.opt.ok{animation:pop .35s ease}.opt.no{animation:shk .3s ease}
.btn:active,.opt:active,.mod:active,.door:active,.y-door:active{transform:scale(.98)}
.fb{animation:fadeUp .25s ease both}
.dash{background:#fff;border-radius:16px;padding:14px;margin:10px 0;box-shadow:0 2px 10px rgba(0,0,0,.08)}
.dash .g{display:flex;gap:10px;align-items:center}
.halkad{--p:0;width:64px;height:64px;border-radius:50%;background:conic-gradient(var(--gold) calc(var(--p)*1%),#e8e2d4 0);display:grid;place-items:center;flex:none}
.halkad i{width:48px;height:48px;border-radius:50%;background:#fff;display:grid;place-items:center;font-style:normal;font-weight:700;font-size:14px;color:var(--navy)}
.dash .t{flex:1;min-width:0}.dash .t b{display:block;font-size:15px}.dash .t span{font-size:13px;color:#666}
.dash .mini{display:flex;gap:8px;margin-top:10px}.dash .mini div{flex:1;background:#f7f2e6;border-radius:10px;padding:7px;text-align:center;font-size:12px;color:#555}.dash .mini b{display:block;font-size:17px;color:var(--navy)}
.devam{width:100%;margin-top:10px}
.door small{display:block;margin-top:6px;font-size:12px;color:#555;font-weight:600}
.konf{position:fixed;top:0;font-size:22px;pointer-events:none;z-index:99;animation:dusme 2.2s linear forwards}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;document.head.appendChild(st)})();

function konfeti(){
 if(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 const E=["🎉","⭐","✨","🏆","🎊","📚"];
 for(let i=0;i<18;i++){const s=document.createElement("span");s.className="konf";s.textContent=E[i%E.length];s.style.left=(Math.random()*95)+"vw";s.style.animationDelay=(Math.random()*.6)+"s";s.style.fontSize=(18+Math.random()*14)+"px";document.body.appendChild(s);setTimeout(()=>s.remove(),3200)}
}
const _bitis1=bitis;bitis=function(c){const r=_bitis1(c);try{if(c&&c.max&&c.pt/c.max>=.8)konfeti()}catch(e){}return r};
if(typeof yBitis==="function"){const _yb=yBitis;yBitis=function(a){const r=_yb(a);try{if(/Harika|Altın|Gümüş/.test(a.baslik)||a.satirlar.some(x=>/rekor/.test(x)))konfeti()}catch(e){}return r}}

function devamEt(){
 const k=KARTLAR.filter(kartVar).sort((a,b)=>(a.cikti.startsWith("TDE2")?0:1)-(b.cikti.startsWith("TDE2")?0:1)).find(x=>!isDone("c|"+x.id));
 if(k)return {ad:k.ikon+" "+k.baslik,git:()=>kart(k.id),tur:"Maarif kartı"};
 const m=metinler().slice().sort((a,b)=>a.tema-b.tema||a.seviye-b.seviye).find(x=>metinBitti(x)<oyl(x).length);
 if(m)return {ad:(TURIKON[m.tur]||"📖")+" "+m.baslik,git:()=>metin(m.id),tur:"Metin etkinliği"};
 return {ad:"🏆 Günün Yarışması",git:gunYar,tur:"Yarışma"};
}
const _sinifHome2=sinifHome;
sinifHome=function(){_sinifHome2();
 try{
  const g=S.sinif,tm=TEL.tamam(g),dk=Math.round((S.tel.sure[gunAnahtar()]||0)/60),p=Math.min(Math.round(dk/GUNLUK_HEDEF_DK*100),100),L=lig(),d=devamEt();
  const first=app.querySelector(".card");
  if(first)first.insertAdjacentHTML("afterend",`<div class="dash"><div class="g"><div class="halkad" style="--p:${p}"><i>${dk}/${GUNLUK_HEDEF_DK}</i></div><div class="t"><b>${p>=100?"Günlük hedef tamam! 🎉":"Günlük hedef: "+GUNLUK_HEDEF_DK+" dakika"}</b><span>${p>=100?"Harikasın, bir yarışmaya ne dersin?":"Bugün "+dk+" dakika çalıştın."}</span></div></div>
  <div class="mini"><div><b>%${tm.genel}</b>tamamlanan</div><div><b>🔥 ${S.streak}</b>doğru serisi</div><div><b>${L.l.ikon} ${L.l.ad}</b>lig</div></div>
  <button class="btn gold devam" id="dv">▶ Devam et: ${eh(d.ad)}</button></div>`);
  $("#dv").onclick=d.git;
  const k1=$("#d1 span"),k2=$("#d2 span");
  if(k1)k1.insertAdjacentHTML("afterend",`<small>${tm.kart[0]}/${tm.kart[1]} kart</small>`);
  if(k2)k2.insertAdjacentHTML("afterend",`<small>${tm.metin[0]}/${tm.metin[1]} etkinlik</small>`);
 }catch(e){}
};
$("#home").onclick=()=>{S.sinif?sinifHome():sinifSec()};
S.sinif?sinifHome():sinifSec();
