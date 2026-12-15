"use strict";
/* ===== TEKRAR SEPETİ: başarısı %60'ın altında kalan etkinlikler birikir, bir sonraki iyi sonuçta çıkar ===== */
const TKR_ESIK=0.6;
const tkrListe=()=>{const t=(S.tel&&S.tel.tekrar)||{};return Object.keys(t).map(k=>({k,...t[k]})).sort((a,b)=>(a.o-b.o)||(b.t-a.t))};
function tkrAd(k){const p=k.split("|");
 if(p[0]==="m"){const m=METINLER.find(x=>x.id===p[1]),o=OYUNLAR.find(x=>x.k===p[2]);return m?(o?o.ad:"Etkinlik")+" · "+m.baslik:""}
 if(p[0]==="c"){const c=KARTLAR.find(x=>x.id===p[1]);return c?"Kart sınaması · "+c.baslik:""}
 if(p[0]==="s"){const s=SENARYOLAR.find(x=>x.id===p[1]);return s?"Senaryo · "+s.baslik:""}
 return""}
const _bitisT=bitis;bitis=function(c){
 try{const k=(typeof _lastKey!=="undefined"&&_lastKey)||"";
  if(c&&typeof c.pt==="number"&&c.max&&/^[mcs]\|/.test(k)){S.tel.tekrar=S.tel.tekrar||{};const o=c.pt/c.max;
   if(o<TKR_ESIK)S.tel.tekrar[k]={o:Math.round(o*100),t:Date.now()};else delete S.tel.tekrar[k];save()}}catch(e){}
 return _bitisT(c)};
function tkrKartHTML(){
 const L=tkrListe().filter(x=>tkrAd(x.k));if(!L.length)return"";
 return`<b>🔁 Tekrar sepetim</b> <span class="muted">${L.length} etkinlik · %60'ın altında kaldı</span>`+L.slice(0,5).map(x=>`<div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-top:8px"><span style="flex:1;min-width:0">${eh(tkrAd(x.k))}<br><small class="muted">Son sonuç: %${x.o}</small></span><button class="btn gold" data-tk="${eh(x.k)}">Tekrar</button></div>`).join("")+(L.length>5?`<div class="muted" style="margin-top:8px">+${L.length-5} etkinlik daha</div>`:"")}
function tkrKartCiz(){
 const kt=document.getElementById("tekrark"),h=tkrKartHTML();
 if(!h){if(kt)kt.remove();return}
 if(!kt){const hedef=document.getElementById("odevk")||app.querySelector(".dash")||app.querySelector(".hero")||app.querySelector("h2");const html=`<div class="card" id="tekrark">${h}</div>`;
  if(hedef)hedef.insertAdjacentHTML("afterend",html);else app.insertAdjacentHTML("afterbegin",html)}else kt.innerHTML=h;
 app.querySelectorAll("[data-tk]").forEach(b=>b.onclick=()=>odAc(b.dataset.tk))}
if(typeof sinifHome==="function"){const _shT=sinifHome;sinifHome=function(){_shT.apply(this,arguments);try{tkrKartCiz()}catch(e){}}}
