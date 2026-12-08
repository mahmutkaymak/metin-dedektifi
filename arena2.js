/* ===== Arena: gizli cevaplı etkinlikler (tahtada ipucu görünür, cevap gizli) ===== */
(function(){
const RENK=["#e4572e","#2e86ab","#3a9d5d","#e0a100","#8e44ad","#d6336c"];
function havuz(){
 const L=KARTLAR.filter(kartVar),YP=window.YAPICI||{},EKm=window.KONU_EK||{},m=new Map();
 L.forEach(k=>(YP[k.id]||[]).forEach(x=>{if(!m.has(x.t||x[1]))m.set(x[1],{t:x[1],ex:x[0],d:x[2],k:k.baslik,ayr:(EKm[k.id]||{}).a||[]})}));
 return [...m.values()].sort((a,b)=>a.t<b.t?-1:1)}
const maske=(txt,t)=>{let r=txt;t.split(/\s+/).filter(w=>w.length>2).forEach(w=>{r=r.replace(new RegExp(w.slice(0,Math.max(3,w.length-2)).replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\S*","giu"),"▢▢▢")});return r};
const harfler=t=>t.split("").map((c,i)=>c===" "?"　":i===0?c.toLocaleUpperCase("tr"):"＿").join(" ");
const skor=takim=>`<div class="ar-sk">${takim.map((t,j)=>`<div class="ar-t" style="--c:${RENK[j]}"><div class="ar-ad">${eh(t.ad)}</div><div class="ar-p" data-p="${j}">${t.p}</div></div>`).join("")}</div>`;
const yenile=takim=>app.querySelectorAll(".ar-p").forEach((e,j)=>e.textContent=takim[j].p);
function bitis(takim,tekrar,kur){const sira=[...takim].sort((a,b)=>b.p-a.p),mx=sira[0].p;
 app.innerHTML=`<div class="card ar-kart" style="text-align:center"><h2>🏆 Oyun bitti!</h2>${sira.map((t,j)=>`<div class="ar-pod" style="--c:${RENK[takim.indexOf(t)]}"><span>${["🥇","🥈","🥉"][j]||(j+1)+"."}</span><b>${eh(t.ad)}</b><em>${t.p} puan</em></div>`).join("")}<p class="muted">${sira.filter(t=>t.p===mx).length>1?"Berabere!":"Tebrikler "+eh(sira[0].ad)+"!"}</p></div><div class="row"><button class="btn gold" id="yn">🔁 Yeniden</button><button class="btn ghost" id="ar">← Arena</button></div>`;
 $("#yn").onclick=tekrar;$("#ar").onclick=kur;if(typeof konfeti==="function")try{konfeti()}catch(e){}}
const cikBtn=(kur)=>{const b=$("#cik");b.onclick=()=>{if(b.dataset.s){kur();return}b.dataset.s=1;b.textContent="Emin misin? Evet, çık";b.style.color="#c0392b";setTimeout(()=>{if($("#cik")===b&&b.dataset.s){delete b.dataset.s;b.textContent="✕ Çık";b.style.color=""}},3000)}};
const yeni=(n)=>Array.from({length:n},(_,i)=>({ad:(i+1)+". Takım",p:0}));

/* --- Gizli Kavram --- */
function gizli(n,tur,kur){
 const H=havuz(),takim=yeni(n),it=shuf(H).slice(0,tur);let i=0,ip=0,acik=false;
 function ciz(){
  const c=it[i],ipuclari=[
   ["🧩 Tanım",c.d?maske(c.d,c.t)+".":"…"],
   ["🔎 Örnek ifade","“"+c.ex+"”"],
   ["🔤 Harfler",harfler(c.t)+"  ("+c.t.replace(/\s/g,"").length+" harf)"]],pv=[3,2,1];
  const deger=acik?0:pv[Math.min(Math.max(ip-1,0),2)];
  app.innerHTML=`<div class="ar-ust"><button class="btn ghost" id="cik">✕ Çık</button><span>Tur ${i+1}/${it.length}</span></div>${skor(takim)}
  <div class="card ar-kart"><div class="ar-tag">Konu: ${eh(c.k)}</div><div class="ar-q">🔒 Gizli kavram nedir?</div>
  ${ipuclari.map((x,j)=>j<ip?`<div class="ar-ip"><b>${x[0]}</b><br>${eh(x[1])}</div>`:`<div class="ar-ip kilit">${x[0]} · kilitli</div>`).join("")}
  ${acik?`<div class="ar-ans dog">✅ ${eh(c.t)}</div><div class="ar-w">💡 ${eh(c.d)}.</div>`:""}</div>
  ${acik?"":`<div class="muted" style="text-align:center">Şu an doğru bilene: <b>+${ip?deger:"?"} puan</b> ${ip?"":"(önce ipucu aç)"}</div>`}
  <div class="row">${!acik&&ip<3?`<button class="btn gold" id="ipb">💡 ${ip===0?"İlk ipucunu aç":"Sonraki ipucu"}</button>`:""}${!acik&&ip>0?`<button class="btn ghost" id="cvp">👁️ Cevabı aç</button>`:""}${acik?`<button class="btn" id="ile">${i<it.length-1?"Sonraki →":"🏁 Bitir"}</button>`:""}</div>
  ${!acik&&ip>0?`<div class="muted" style="text-align:center;margin-top:6px">Bilen takım:</div><div class="ar-bt">${takim.map((t,j)=>`<button style="background:${RENK[j]}" data-j="${j}">${j+1}</button>`).join("")}</div>`:""}`;
  cikBtn(kur);
  const ipb=$("#ipb");if(ipb)ipb.onclick=()=>{ip++;ciz()};
  const cv=$("#cvp");if(cv)cv.onclick=()=>{acik=true;ciz()};
  const ile=$("#ile");if(ile)ile.onclick=()=>{if(i<it.length-1){i++;ip=0;acik=false;ciz()}else bitis(takim,()=>gizli(n,tur,kur),kur)};
  app.querySelectorAll(".ar-bt button").forEach(b=>b.onclick=()=>{takim[+b.dataset.j].p+=deger;acik=true;ciz()});
  toTop();
 }
 ciz();
}

/* --- Arkası Dönük --- */
function arka(n,tur,kkur){
 const H=havuz(),takim=yeni(n),it=shuf(H).slice(0,tur);let i=0,sure=60,iv=null,basla=false,bitti=false;
 function ciz(){
  const c=it[i],yasak=c.t.split(/\s+/).filter(w=>w.length>2);
  app.innerHTML=`<div class="ar-ust"><button class="btn ghost" id="cik">✕ Çık</button><span>Tur ${i+1}/${it.length}</span></div>${skor(takim)}
  <div class="card ar-kart" style="text-align:center">${basla?`<div class="ar-tag">🙈 Tahmin eden öğrenci tahtaya SIRTINI DÖNSÜN!</div><div class="ar-tag">Konu: ${eh(c.k)}</div><div class="ar-big">${eh(c.t)}</div><div class="ar-w">🚫 Yasak: ${yasak.map(eh).join(", ")||"—"} ve kavramın kendisi</div><div class="ar-sn" id="sn">⏱️ ${Math.ceil(sure)}</div>`:`<div class="ar-q">🙈 Arkası Dönük</div><p class="ar-w" style="text-align:left">1) Bir öğrenci tahtaya sırtını dönsün.<br>2) “Başla”ya basınca kavram tahtada çıkar; sınıf <b>yasak sözcükleri kullanmadan</b> anlatır (tanım, örnek, benzetme…).<br>3) Öğrenci kavramı bulursa ✔ ile puan ver.</p>`}</div>
  <div class="row">${!basla?`<button class="btn gold" id="bs">▶ Başla (60 sn)</button>`:`<button class="btn ghost" id="ps">⏭ Pas</button>`}</div>
  ${basla?`<div class="muted" style="text-align:center;margin-top:6px">Bildirdiği takım (+2):</div><div class="ar-bt">${takim.map((t,j)=>`<button style="background:${RENK[j]}" data-j="${j}">${j+1}</button>`).join("")}</div>`:""}`;
  cikBtn(()=>{clearInterval(iv);kkur()});
  const bs=$("#bs");if(bs)bs.onclick=()=>{basla=true;sure=60;const t0=Date.now();clearInterval(iv);iv=setInterval(()=>{sure=60-(Date.now()-t0)/1000;const e=$("#sn");if(e)e.textContent="⏱️ "+Math.max(Math.ceil(sure),0);if(sure<=0){clearInterval(iv);if(e)e.textContent="⏰ Süre bitti!"}},250);ciz()};
  const ileri=()=>{clearInterval(iv);basla=false;if(i<it.length-1){i++;ciz()}else bitis(takim,()=>arka(n,tur,kkur),kkur)};
  const ps=$("#ps");if(ps)ps.onclick=ileri;
  app.querySelectorAll(".ar-bt button").forEach(b=>b.onclick=()=>{takim[+b.dataset.j].p+=2;ileri()});
  toTop();
 }
 ciz();
}

/* --- Sessiz Sinema (2 cihaz: tahta ipucu, telefon gizli kart) --- */
const deste=(kod)=>{const r=rng("sessiz|"+S.sinif+"|"+kod);return sh(havuz(),r)};
function sessiz(n,tur,kur){
 const kod=Math.random().toString(36).slice(2,6).toUpperCase(),D=deste(kod),takim=yeni(n);let i=0,ip=0,sure=90,iv=null,basla=false;
 function ciz(){
  const c=D[i],kelime=c.t.split(/\s+/).length;
  app.innerHTML=`<div class="ar-ust"><button class="btn ghost" id="cik">✕ Çık</button><span>Tur ${i+1}/${tur}</span></div>${skor(takim)}
  <div class="card ar-kart" style="text-align:center"><div class="ar-tag">📱 Anlatıcı kendi telefonunda: uygulamayı aç → alttaki <b>🧺 Çarşı</b> → <b>Sınıf Arenası</b> → en üstteki <b>📱 Anlatıcı kartı</b> → bu KOD ve TUR numarasını gir</div><div class="ar-kod">KOD: ${kod} · TUR ${i+1}</div>
  <div class="ar-q">🎭 Sessiz Sinema</div><div class="ar-ip"><b>Konu:</b> ${eh(c.k)}</div><div class="ar-ip"><b>Kelime sayısı:</b> ${kelime}</div>${ip>=1?`<div class="ar-ip"><b>Harf sayısı:</b> ${c.t.replace(/\s/g,"").length}</div>`:""}${ip>=2?`<div class="ar-ip"><b>İlk harf:</b> ${eh(c.t[0].toLocaleUpperCase("tr"))}</div>`:""}
  ${basla?`<div class="ar-sn" id="sn">⏱️ ${Math.ceil(sure)}</div>`:`<p class="ar-w" style="text-align:left">Anlatıcı telefondaki gizli kartı görür, <b>konuşmadan</b> canlandırır. Sınıf (takımlar) tahmin eder.</p>`}</div>
  <div class="row">${!basla?`<button class="btn gold" id="bs">▶ Başla (90 sn)</button>`:`<button class="btn ghost" id="ipb" ${ip>=2?"disabled":""}>💡 İpucu aç</button><button class="btn ghost" id="cv">👁️ Cevabı göster</button>`}<button class="btn" id="ile">${i<tur-1?"Sonraki →":"🏁 Bitir"}</button></div>
  ${basla?`<div class="muted" style="text-align:center;margin-top:6px">Bilen takım (+3, ipucu açıldıkça azalır):</div><div class="ar-bt">${takim.map((t,j)=>`<button style="background:${RENK[j]}" data-j="${j}">${j+1}</button>`).join("")}</div>`:""}`;
  cikBtn(()=>{clearInterval(iv);kur()});
  const bs=$("#bs");if(bs)bs.onclick=()=>{basla=true;sure=90;const t0=Date.now();clearInterval(iv);iv=setInterval(()=>{sure=90-(Date.now()-t0)/1000;const e=$("#sn");if(e)e.textContent="⏱️ "+Math.max(Math.ceil(sure),0);if(sure<=0){clearInterval(iv);if(e)e.textContent="⏰ Süre bitti!"}},250);ciz()};
  const ipb=$("#ipb");if(ipb)ipb.onclick=()=>{ip=Math.min(ip+1,2);ciz()};
  const cv=$("#cv");if(cv)cv.onclick=()=>{clearInterval(iv);const e=$("#sn");if(e)e.outerHTML=`<div class="ar-ans dog">✅ ${eh(c.t)}</div>`;cv.disabled=true};
  const ile=$("#ile");ile.onclick=()=>{clearInterval(iv);basla=false;ip=0;if(i<tur-1){i++;ciz()}else bitis(takim,()=>sessiz(n,tur,kur),kur)};
  app.querySelectorAll(".ar-bt button").forEach(b=>b.onclick=()=>{takim[+b.dataset.j].p+=Math.max(3-ip,1);yenile(takim);b.textContent="✔"});
  toTop();
 }
 ciz();
}
/* Telefon: anlatıcı kartı */
function tel(kur){
 app.innerHTML=`<button class="btn ghost" id="geri">← Arena</button><div class="card"><h2 style="margin:0">📱 Anlatıcı kartı</h2><div class="muted">Tahtadaki KOD ve TUR numarasını gir. Kartı yalnızca sen gör, kimseye gösterme!</div></div><div class="card"><input id="ko" class="inp" placeholder="Kod (örn. 4FQ2)" maxlength="8" style="width:100%;text-transform:uppercase;font-size:20px;padding:10px"><input id="tu" class="inp" type="number" min="1" max="30" value="1" placeholder="Tur numarası" style="width:100%;font-size:20px;padding:10px;margin-top:8px"><div class="muted">Tahtada yazan <b>TUR</b> numarasını gir.</div><div class="row" style="margin-top:8px"><button class="btn gold" id="go">Kartı göster</button></div></div><div id="kt"></div>`;
 $("#geri").onclick=kur;
 $("#go").onclick=()=>{const kod=$("#ko").value.trim().toUpperCase();if(kod.length<2)return;let t=Math.max(1,+$("#tu").value||1);const D=deste(kod);
  const goster=()=>{const c=D[t-1];$("#kt").innerHTML=c?`<div class="card ar-kart" style="text-align:center"><div class="ar-tag">TUR ${t} · KOD ${eh(kod)}</div><div class="ar-tag">🤫 Sadece sen gör!</div><div class="ar-big">${eh(c.t)}</div><div class="ar-w">🎭 Sözsüz anlat: jest, mimik, beden dili. Ses çıkarma, ağzını oynatma. Konu: ${eh(c.k)}</div></div><div class="row"><button class="btn ghost" id="gr">◀ Önceki tur</button><button class="btn gold" id="il">Sonraki tur ▶</button></div>`:`<div class="card">Bu turda kart yok.</div>`;
   const g=$("#gr"),l=$("#il");if(g)g.onclick=()=>{t=Math.max(1,t-1);goster()};if(l)l.onclick=()=>{t++;goster()}};goster()};
}
window.ARENA2={gizli,arka,sessiz,tel};
const st=document.createElement("style");st.textContent=`.ar-ip{background:#fff7e0;color:#222;border-radius:12px;padding:10px;margin:6px 0;font-size:18px;text-align:left}.ar-ip.kilit{opacity:.5;text-align:center;font-size:14px}.ar-big{font-size:38px;font-weight:800;margin:10px 0}.ar-sn{font-size:44px;font-weight:800;margin:6px 0}.ar-kod{font-size:22px;font-weight:800;letter-spacing:2px;background:#1f3a68;color:#fff;border-radius:10px;padding:6px;margin:6px 0}
.ar-bt{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:6px 0}.ar-bt button{width:56px;height:56px;border:0;border-radius:14px;color:#fff;font-size:24px;font-weight:800}
@media(min-width:900px){.ar-ip{font-size:28px}.ar-big{font-size:64px}.ar-sn{font-size:64px}}`;
document.head.appendChild(st);
})();
