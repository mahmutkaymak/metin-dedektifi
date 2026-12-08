/* ===== Görüş ve öneriler ===== */
(function(){
const CFG=()=>window.MD_CFG||{};
S.gorus=S.gorus||[];S.gorusK=S.gorusK||[];
const TUR=[["💡","Öneri"],["🚩","Soru/bilgi hatalı"],["🐞","Hata / anlamadım"],["👍","Beğendim"]];
const ST=["Bu sorunun doğru cevabı bence şu olmalı: …","Bu bilgi yanlış/eksik: …","Şunu anlamadım: …","Şu çok güzel olmuş: …","Şöyle bir oyun olsa: …","Şurada takıldım: …"];
function bolum(){const e=app.querySelector(".sahne")||app.querySelector("h2")||app.querySelector("b");let t=e?e.textContent.replace(/\s+/g," ").trim():"";return (S.sinif?S.sinif+". sınıf · ":"")+t.slice(0,60)}
function ekran(){const e=app.querySelector(".yq,.ar-q,.soru,.q,.sahne");let t=(e?e.textContent:app.textContent).replace(/\s+/g," ").trim();const o=[...app.querySelectorAll(".opt,.sec,.secenek,button.btn")].slice(0,6).map(x=>x.textContent.replace(/\s+/g," ").trim().slice(0,50)).join(" | ");return (t.slice(0,260)+(o?" ▸ "+o:"")).slice(0,420)}
async function yolla(o){const c=CFG();if(!c.endpoint)return false;try{await fetch(c.endpoint,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(o)});return true}catch(e){return false}}
async function bosalt(){if(!CFG().endpoint||!S.gorusK.length)return;const k=S.gorusK.slice();for(const o of k){if(await yolla(o)){S.gorusK=S.gorusK.filter(x=>x.zaman!==o.zaman)}else break}save()}
let acik=false;
function ac(){
 if(acik)return;acik=true;
 const ov=document.createElement("div");ov.className="gv-ov";
 let tur=0,ge=0;const kon=bolum(),ekr=ekran();
 ov.innerHTML=`<div class="gv-kutu"><div class="gv-ust"><b>💬 Görüş ve önerilerin</b><button class="gv-x" id="gvx" aria-label="Kapat">✕</button></div>
 <div class="muted">Uygulamayı senin sayende geliştiriyoruz. Anlamadığın, beğendiğin ya da istediğin şeyi yaz.</div>
 <div class="kcs" id="gvt">${TUR.map((t,i)=>`<span class="kc ${i===0?"usta":""}" data-i="${i}">${t[0]} ${t[1]}</span>`).join("")}</div>
 <div class="muted" style="margin-top:6px">Konu: <b>${eh(kon)}</b> · ekrandaki içerik öğretmene iletilir</div>
 <div class="kcs" id="gvs">${ST.map((x,i)=>`<span class="kc" data-i="${i}">${eh(x)}</span>`).join("")}</div>
 <textarea id="gvm" rows="4" maxlength="600" placeholder="Görüşünü yaz…" style="width:100%;margin-top:6px;border-radius:10px;border:2px solid #cbd5e1;padding:8px;font:inherit"></textarea>
 <div id="gvf" class="muted"></div>
 <div class="row" style="margin-top:8px"><button class="btn gold" id="gvg">Gönder</button><button class="btn ghost" id="gvi">Vazgeç</button></div></div>`;
 document.body.appendChild(ov);
 const kapat=()=>{ov.remove();acik=false};
 ov.querySelector("#gvx").onclick=ov.querySelector("#gvi").onclick=kapat;
 ov.addEventListener("click",e=>{if(e.target===ov)kapat()});
 ov.querySelectorAll("#gvt .kc").forEach(e=>e.onclick=()=>{ov.querySelectorAll("#gvt .kc").forEach(x=>x.classList.remove("usta"));e.classList.add("usta");tur=+e.dataset.i});
 const ta=ov.querySelector("#gvm");
 ov.querySelectorAll("#gvs .kc").forEach(e=>e.onclick=()=>{ta.value=(ta.value&&!/\s$/.test(ta.value)?ta.value+" ":ta.value)+ST[+e.dataset.i];ta.focus()});
 ov.querySelector("#gvg").onclick=async()=>{
  const m=ta.value.trim(),f=ov.querySelector("#gvf");
  if(m.length<5){f.innerHTML="<span style='color:#c0392b'>Biraz daha yaz lütfen (en az 5 karakter).</span>";return}
  if(Date.now()-ge<15000&&ge){f.textContent="Birkaç saniye bekle, tekrar gönder.";return}
  ge=Date.now();
  const p=S.prof||{},o={islem:"gorus",zaman:new Date().toISOString(),tur:TUR[tur][1],bolum:kon,ekran:ekr,mesaj:m,takma:p.takma||"",sinif:S.sinif||"",okul:p.okul||"",sube:p.sube||"",id:(S.tel&&S.tel.id)||""};
  S.gorus.unshift({z:o.zaman,t:o.tur,b:kon,m});S.gorus=S.gorus.slice(0,20);
  const ok=await yolla(o);if(!ok)S.gorusK.push(o);save();
  ov.querySelector(".gv-kutu").innerHTML=`<div style="text-align:center;padding:14px"><div style="font-size:42px">🙏</div><b>Teşekkürler!</b><p class="muted">${ok?"Görüşün öğretmenine ulaştı.":"Görüşün kaydedildi; bağlantı olunca gönderilecek."}</p><button class="btn gold" id="gvk">Tamam</button></div>`;
  ov.querySelector("#gvk").onclick=kapat};
}
const b=document.createElement("button");b.id="gvb";b.title="Görüş ve öneri";b.textContent="💬";b.onclick=ac;document.body.appendChild(b);
const st=document.createElement("style");st.textContent=`#gvb{position:fixed;right:12px;bottom:84px;z-index:50;width:44px;height:44px;border-radius:50%;border:0;background:#c9922b;color:#fff;font-size:22px;box-shadow:0 3px 10px rgba(0,0,0,.3)}
.gv-ov{position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:200;display:flex;align-items:flex-end;justify-content:center}
.gv-kutu{background:#fff;color:#222;width:100%;max-width:520px;border-radius:18px 18px 0 0;padding:14px;max-height:92vh;overflow:auto}
.gv-ust{display:flex;justify-content:space-between;align-items:center;margin-bottom:4px}.gv-x{border:0;background:none;font-size:20px}
.dark .gv-kutu{background:#1c2438;color:#e8ecf7}.dark .gv-kutu textarea{background:#27324d;color:#e8ecf7;border-color:#40507a}
@media(min-width:700px){.gv-ov{align-items:center}.gv-kutu{border-radius:18px}}`;
document.head.appendChild(st);
let hs=0;addEventListener("error",e=>{if(hs>=5)return;hs++;const p=S.prof||{};S.gorusK.push({islem:"gorus",zaman:new Date().toISOString(),tur:"Otomatik hata",bolum:bolum(),ekran:ekran(),mesaj:String(e.message||"").slice(0,200)+" @"+String(e.filename||"").split("/").pop()+":"+(e.lineno||""),takma:p.takma||"",sinif:S.sinif||"",okul:p.okul||"",sube:p.sube||"",id:(S.tel&&S.tel.id)||""});S.gorusK=S.gorusK.slice(-30);save();bosalt()});
bosalt();addEventListener("visibilitychange",()=>{if(!document.hidden)bosalt()});
})();
