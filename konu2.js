"use strict";
/* ===== KONU ANLATIMI: tema girişi, tür anlatımı, kart derinliği, oyun ipucu ===== */
S.konu=S.konu||{};
function turKutu(tur,acik){
 const t=KONU.TUR[tur];if(!t)return"";
 const c=String(t.t).split(/(?<=[.!?])\s+/),ilk=c.shift(),ik=(typeof TURIKON!=="undefined"&&(TURIKON[t.b]||TURIKON[tur]))||"📖";
 return `<details class="card konu tk" ${acik?"open":""}><summary><span class="mhr">${ik}</span><span class="bs"><b>${eh(t.b)}</b><small>tür bilgisi · önce oku</small></span></summary><div class="ic"><div class="tn"><small>📌 Tanım</small><b>${eh(ilk)}</b></div>${c.length?`<div class="dt">${eh(c.join(" "))}</div>`:""}<div class="bh">Ayırt edici özellikler</div><div class="og">${t.m.map((x,i)=>`<div><i>${i+1}</i><span>${eh(x)}</span></div>`).join("")}</div><div class="nt"><b>🔎 Okurken dikkat et</b>${eh(t.o)}</div></div></details>`;
}
const _tema=tema;
tema=function(id){
 _tema(id);
 const T=KONU.TEMA[S.sinif+"-"+id];if(!T)return;
 const t=temalar().find(x=>x.id===id),turs=[...new Set(metinler().filter(m=>m.tema===id).map(m=>m.tur))].filter(x=>KONU.TUR[x]);
 const ks=KARTLAR.filter(k=>kartVar(k)&&!kGenel(k)&&kTemalar(k).includes(id)).slice(0,6);
 const box=`<details class="card konu" open><summary><b>📖 Konu anlatımı: ${eh(t.ad)}</b></summary><p>${eh(T.t)}</p><div class="muted"><b>Bu temada öğrenecekleri</b></div><ul>${T.n.map(x=>`<li>${eh(x)}</li>`).join("")}</ul>${turs.length?`<div class="muted"><b>Türler (dokun, anlatımı oku)</b></div><div class="kcs">${turs.map(x=>`<span class="kc turc" data-t="${eh(x)}">${TURIKON[x]||"📄"} ${eh(KONU.TUR[x].b)}</span>`).join("")}</div>`:""}${ks.length?`<div class="muted"><b>İlgili Maarif kartları</b></div><div class="kcs">${ks.map(k=>`<span class="kc kcc" data-k="${k.id}">${k.ikon} ${eh(k.baslik)}</span>`).join("")}</div>`:""}<div class="exb">💡 <b>Çalışma yolu:</b> Önce türün anlatımını oku, kartı çalış, sonra metni ve etkinlikleri yap.</div></details>`;
 const h2=app.querySelector("h2");if(h2)h2.insertAdjacentHTML("afterend",box);
 app.querySelectorAll(".turc").forEach(e=>e.onclick=()=>turModal(e.dataset.t));
 app.querySelectorAll(".kcc").forEach(e=>e.onclick=()=>kart(e.dataset.k));
};
function turModal(tur){
 document.getElementById("modal")?.remove();const el=document.createElement("div");el.id="modal";
 el.innerHTML=`<div class="mbox"><div class="row" style="justify-content:flex-end"><button class="btn ghost" id="mx">✕</button></div>${turKutu(tur,true).replace("<details","<div").replace("</details>","</div>").replace(/<summary>(.*?)<\/summary>/,"<div>$1</div>")}</div>`;
 document.body.appendChild(el);$("#mx").onclick=()=>el.remove();el.onclick=e=>{if(e.target===el)el.remove()};
}
const _metin2=metin;
metin=function(id){
 _metin2(id);const m=METINLER.find(x=>x.id===id);if(!m||!KONU.TUR[m.tur])return;
 const first=!S.konu[m.tur];
 const tx=app.querySelector(".txt,.poem");const card=tx?tx.closest(".card")||tx:null;
 const html=turKutu(m.tur,first);
 if(card)card.insertAdjacentHTML("beforebegin",html);else app.insertAdjacentHTML("afterbegin",html);
 if(first){S.konu[m.tur]=1;save()}
};
const _ust2=ust;
ust=function(m,o,extra){return _ust2(m,o,extra)+(o&&KONU.OIP[o.k]?`<div class="oipucu">💡 ${eh(KONU.OIP[o.k])}</div>`:"")};
