/* ===== Konu Rehberi: sınıf düzeyindeki bütün konular tek panelde ===== */
(function(){
S.oku=S.oku||{};
const norm=t=>tr(String(t||""));
const kkOf=k=>{const x=(KONU.KART||{})[k.id];if(!x)return null;return Array.isArray(x)?{a:x[0],s:x[1]}:x};
function kartHTML(k){
 const kk=kkOf(k),EK=(window.KONU_EK||{})[k.id],YP=(window.YAPICI||{})[k.id]||[];
 const bil=k.bilgi.map(b=>{const p=b.split(/Örnek:/),d=p[0].trim(),ex=p[1]?p[1].trim():null,m=d.match(/^([^:.]{2,48}):\s*(.*)$/);return `<div class="rh-b">${m?`<b>${eh(m[1])}</b> ${eh(m[2])}`:eh(d)}${ex?`<div class="exb">🔎 ${eh(ex)}</div>`:""}</div>`}).join("");
 return `${kk?`<p>${eh(kk.a)}</p>`:""}${bil}${kk?`<div class="rh-s">⭐ <b>Tek cümlede:</b> ${eh(kk.s)}</div>`:""}${EK?`<div class="rh-e"><b>🧭 Nasıl ayırt ederim?</b><ol class="ayr">${EK.a.map(x=>`<li>${eh(x)}</li>`).join("")}</ol></div>`:""}${YP.length?`<div class="rh-e"><b>✍️ Örnekler</b><ul>${YP.slice(0,3).map(x=>`<li>“${eh(x[0])}” → <b>${eh(x[1])}</b></li>`).join("")}</ul></div>`:""}<div class="row"><button class="btn gold rh-git" data-k="${k.id}">🎯 Kartı çalış / sına</button></div>`;
}
function rehber(sekme,ara){
 S._nav="rehber";sekme=sekme||"tema";ara=ara||"";
 const L=KARTLAR.filter(kartVar),u=L.filter(k=>S.usta[k.id]).length,ok=L.filter(k=>S.oku[k.id]).length;
 const pct=Math.round(u/L.length*100);
 let h=`<button class="btn ghost" id="geri">← ${S.sinif}. Sınıf</button>
 <div class="card" style="display:flex;gap:12px;align-items:center"><div class="halka" style="--p:${pct}"><b>${pct}%</b></div><div><h2 style="margin:0">📚 Konu Rehberi</h2><div class="muted">${S.sinif}. sınıfın bütün konuları tek yerde. 🏅 ${u} usta · 👁️ ${ok} okundu · ${L.length} kart</div></div></div>
 <div class="rh-sek">${[["tema","🗂️ Temalar"],["kart","🧩 Kavramlar"],["tur","📖 Türler"]].map(x=>`<button class="rh-t ${x[0]===sekme?"on":""}" data-s="${x[0]}">${x[1]}</button>`).join("")}</div>`;
 if(sekme!=="tema")h+=`<input id="rha" class="inp" placeholder="🔍 Ara: sözcük, kavram, tür…" value="${eh(ara)}" style="width:100%;margin:6px 0">`;
 if(sekme==="tema"){
  temalar().forEach(t=>{if(t.soon)return;const T=KONU.TEMA[S.sinif+"-"+t.id];
   const turs=[...new Set(metinler().filter(m=>m.tema===t.id).map(m=>m.tur))].filter(x=>KONU.TUR[x]);
   const ks=L.filter(k=>!kGenel(k)&&kTemalar(k).includes(t.id));
   h+=`<details class="card konu"><summary><b>${t.ikon} ${t.id}. Tema · ${eh(t.ad)}</b> <span class="muted">${ks.filter(k=>S.usta[k.id]).length}/${ks.length} 🏅</span></summary>${T?`<p>${eh(T.t)}</p><ul>${T.n.map(x=>`<li>${eh(x)}</li>`).join("")}</ul>`:""}${turs.length?`<div class="muted"><b>Türler</b></div><div class="kcs">${turs.map(x=>`<span class="kc rh-tur" data-t="${eh(x)}">${eh(KONU.TUR[x].b)}</span>`).join("")}</div>`:""}${ks.length?`<div class="muted"><b>Kavramlar</b></div><div class="kcs">${ks.map(k=>`<span class="kc ${S.usta[k.id]?"usta":S.oku[k.id]?"bit":""} rh-kc" data-k="${k.id}">${k.ikon} ${eh(k.baslik.replace(/^(Söz Sanatları|Yazım|Noktalama) [IVX]+: /,""))}</span>`).join("")}</div>`:""}</details>`});
  const gen=L.filter(kGenel);if(gen.length)h+=`<details class="card konu"><summary><b>🧰 Her temada işine yarayanlar</b></summary><div class="kcs">${gen.map(k=>`<span class="kc ${S.usta[k.id]?"usta":S.oku[k.id]?"bit":""} rh-kc" data-k="${k.id}">${k.ikon} ${eh(k.baslik)}</span>`).join("")}</div></details>`;
 }
 if(sekme==="kart"){
  const q=norm(ara);
  [["📖 Okuma ve anlam oluşturma","TDE2"],["✍️ Yazma ve kural uygulama","TDE4"]].forEach(([ad,pre])=>{
   const ks=L.filter(k=>k.cikti.startsWith(pre)&&(!q||norm(k.baslik+" "+k.bilgi.join(" ")+" "+((kkOf(k)||{}).a||"")).includes(q)));if(!ks.length)return;
   h+=`<div class="rh-grp">${ad}</div>`+ks.map(k=>`<details class="card konu rh-k" data-k="${k.id}"><summary><b>${k.ikon} ${eh(k.baslik)}</b> ${S.usta[k.id]?"🏅":S.oku[k.id]?"👁️":""}</summary><div class="rh-body"></div></details>`).join("")});
  if(q&&!app.querySelector(".rh-k")&&!/rh-k/.test(h))h+=`<div class="card muted">Sonuç yok. Başka bir sözcük dene.</div>`;
 }
 if(sekme==="tur"){
  const q=norm(ara),turs=[...new Set(metinler().map(m=>m.tur))].filter(x=>KONU.TUR[x]&&(!q||norm(KONU.TUR[x].b+" "+KONU.TUR[x].t+" "+KONU.TUR[x].m.join(" ")).includes(q)));
  h+=turs.length?turs.map(x=>turKutu(x,false)).join(""):`<div class="card muted">Sonuç yok.</div>`;
 }
 app.innerHTML=h;$("#geri").onclick=sinifHome;
 app.querySelectorAll(".rh-t").forEach(b=>b.onclick=()=>rehber(b.dataset.s,""));
 const ia=$("#rha");if(ia)ia.oninput=()=>{const v=ia.value,pos=ia.selectionStart;rehber(sekme,v);const n=$("#rha");n.focus();n.setSelectionRange(pos,pos)};
 app.querySelectorAll(".rh-kc").forEach(e=>e.onclick=()=>{S.oku[e.dataset.k]=1;save();kart(e.dataset.k)});
 app.querySelectorAll(".rh-tur").forEach(e=>e.onclick=()=>turModal(e.dataset.t));
 app.querySelectorAll(".rh-k").forEach(d=>{const k=KARTLAR.find(x=>x.id===d.dataset.k);let dol=false;
  const doldur=()=>{if(dol)return;dol=true;d.querySelector(".rh-body").innerHTML=kartHTML(k);S.oku[k.id]=S.oku[k.id]||1;save();d.querySelector(".rh-git").onclick=()=>kart(k.id)};
  d.addEventListener("toggle",()=>{if(d.open)doldur()});if(ara&&app.querySelectorAll(".rh-k").length<=3){d.open=true;doldur()}});
 toTop&&(sekme&&!ara?toTop():0);
}
window.rehber=rehber;
const _maarif2=maarif;
maarif=function(){_maarif2();const h=app.querySelector("#harita");if(h&&!app.querySelector("#rhb"))h.insertAdjacentHTML("afterend",`<button class="btn gold" id="rhb" style="margin-left:6px">📚 Konu Rehberi</button>`);const b=$("#rhb");if(b)b.onclick=()=>rehber()};
const _sh=sinifHome;
sinifHome=function(){_sh();const d=document.querySelector(".doors");if(d){d.insertAdjacentHTML("afterend",`<div class="y-door" id="d5"><span class="ik">📚</span><div><b>Konu Rehberi</b><span>Bütün konular tek yerde: temalar, kavramlar, türler, arama</span></div></div>`);$("#d5").onclick=()=>rehber()}};
const st=document.createElement("style");st.textContent=`.rh-sek{display:flex;gap:6px;margin:6px 0}.rh-t{flex:1;border:2px solid #c7d6ff;background:#fff;border-radius:12px;padding:8px 4px;font-weight:700;color:#234}.rh-t.on{background:#1f3a68;color:#fff;border-color:#1f3a68}
.rh-grp{font-weight:800;margin:12px 0 4px}.rh-b{margin:8px 0}.rh-s{background:#fff3c4;border-radius:10px;padding:8px;margin:8px 0;color:#332}.rh-e{background:#eaf7ee;border-radius:10px;padding:8px;margin:8px 0;color:#132}
.dark .rh-t{background:#27324d;color:#e8ecf7;border-color:#40507a}.dark .rh-t.on{background:#c9922b;border-color:#c9922b;color:#fff}.dark .rh-s{background:#4a4220;color:#fff3c4}.dark .rh-e{background:#1f3a2c;color:#d9f5e3}`;
document.head.appendChild(st);
if(S.sinif){try{sinifHome()}catch(e){}}
})();
