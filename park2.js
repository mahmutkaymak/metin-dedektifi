/* ===== Oyun Parkı 2: kaydır, hafıza, karışık cümle ===== */
(function(){
const P=()=>window.__pk;
const cs=a=>[...a].sort(()=>Math.random()-.5);
const ok=()=>{try{if(typeof konfeti==="function")konfeti()}catch(e){}};
function parlat(msg,renk){const d=document.createElement("div");d.className="p2-pop";d.style.color=renk||"#3a9d5d";d.textContent=msg;document.body.appendChild(d);setTimeout(()=>d.remove(),900)}
const bos=()=>P().kavramlar().filter(x=>x.ex&&x.t);
/* ---------- 1) Kaydır: Doğru mu? ---------- */
function kaydirBas(){
 const {son,kayit,hdr}=P(),KV=bos(),T=[...new Set(KV.map(x=>x.t))];
 let dz;do{dz=cs([...Array(7).fill(true),...Array(7).fill(false)])}while(dz.some((v,i)=>i>1&&v===dz[i-1]&&v===dz[i-2]));
 const R=cs(KV).slice(0,14).map((c,i)=>{const dog=dz[i];return {c,dog,iddia:dog?c.t:cs(T.filter(x=>x!==c.t))[0]}});
 const tm=t=>t.replace(/^[“"]\s*/,"").replace(/\s*[”"]$/,"");
 let n=0,pt=0,seri=0,dogru=0,kilit=false;
 function kart(){
  if(n>=R.length){const rk=pt>(S.yar.best["park|kaydir"]||0);kayit("kaydir",pt,"kaydir");return son("Bitti!","👉",[`<b>${pt}</b> puan · ${dogru}/${R.length} doğru`],kaydirBas,"kaydir",pt,rk&&pt>0)}
  const r=R[n];kilit=false;
  app.innerHTML=hdr("Kaydır: Doğru mu?","👉")+`<div class="card"><div class="muted">${n+1}/${R.length} · ${pt} puan${seri>1?` · 🔥${seri}`:""}</div></div>
  <div class="p2-alan"><div class="p2-sol">✘ YANLIŞ</div><div class="p2-sag">DOĞRU ✔</div><div class="p2-kart" id="kk"><div class="muted">Bu cümle…</div><div class="p2-ifade">“${eh(tm(r.c.ex))}”</div><div class="p2-iddia">örneğidir: <b>${eh(r.iddia)}</b></div></div></div>
  <div class="row"><button class="btn" id="yn" style="background:#c0392b;color:#fff">✘ Yanlış</button><button class="btn gold" id="dg">✔ Doğru</button></div><div id="fb"></div>
  <div class="muted" style="text-align:center">Kartı sağa/sola kaydır ya da düğmelere bas.</div>`;
  $("#geri").onclick=park;const kk=$("#kk");let x0=null,dx=0;
  kk.onpointerdown=e=>{x0=e.clientX;kk.setPointerCapture(e.pointerId);kk.style.transition="none"};
  kk.onpointermove=e=>{if(x0===null)return;dx=e.clientX-x0;kk.style.transform=`translateX(${dx}px) rotate(${dx/14}deg)`;kk.style.background=dx>30?"#d8f3e0":dx<-30?"#fbd5d0":""};
  kk.onpointerup=()=>{if(x0===null)return;x0=null;if(Math.abs(dx)>70)cev(dx>0);else{kk.style.transition="transform .2s";kk.style.transform="";kk.style.background=""}dx=0};
  $("#dg").onclick=()=>cev(true);$("#yn").onclick=()=>cev(false);
  function cev(d){if(kilit)return;kilit=true;const yon=d?1:-1;kk.style.transition="transform .3s,opacity .3s";kk.style.transform=`translateX(${yon*420}px) rotate(${yon*25}deg)`;kk.style.opacity=0;
   const dz=d===r.dog;if(dz){pt+=1+(seri>=2?1:0);seri++;dogru++;parlat(seri>2?"🔥 Seri "+seri+"!":"✔ Doğru!")}else{seri=0;parlat("✘ Yanlış","#c0392b")}
   $("#fb").innerHTML=`<div class="fb ${dz?"good":"bad"}">${dz?"✔":"✘"} “${eh(tm(r.c.ex))}” → <b>${eh(r.c.t)}</b></div>`;
   setTimeout(()=>{n++;kart()},dz?800:1700)}
 }
 kart();
}
/* ---------- 2) Hafıza kartları ---------- */
function hafizaBas(){
 const {son,kayit,hdr}=P(),KV=bos();const seen={};const P6=[];
 cs(KV).forEach(x=>{if(P6.length<6&&!seen[x.t]){seen[x.t]=1;P6.push(x)}});
 const tiles=cs(P6.flatMap((x,i)=>[{i,tip:"k",m:x.ex.length>46?x.ex.slice(0,45)+"…":x.ex},{i,tip:"t",m:x.t}]));
 let acik=[],bul=0,hamle=0,kilit=false,t0=Date.now();
 app.innerHTML=hdr("Hafıza Kartları","🃏")+`<div class="card"><div class="muted" id="hm">Hamle: 0 · Eşleşen: 0/6</div></div><div class="hf">${tiles.map((t,k)=>`<button class="hf-k" data-k="${k}"><span class="on">?</span><span class="ar ${t.tip}">${eh(t.m)}</span></button>`).join("")}</div><div id="fb"></div>`;
 $("#geri").onclick=park;
 app.querySelectorAll(".hf-k").forEach(b=>b.onclick=()=>{
  if(kilit||b.classList.contains("acik")||b.classList.contains("es"))return;
  b.classList.add("acik");acik.push(b);
  if(acik.length===2){hamle++;kilit=true;const[a,c]=acik,A=tiles[+a.dataset.k],C=tiles[+c.dataset.k];
   if(A.i===C.i&&A.tip!==C.tip){bul++;a.classList.add("es");c.classList.add("es");acik=[];kilit=false;parlat("✔ Eşleşti!");}
   else setTimeout(()=>{a.classList.remove("acik");c.classList.remove("acik");acik=[];kilit=false},950);
   $("#hm").textContent=`Hamle: ${hamle} · Eşleşen: ${bul}/6`;
   if(bul===6){const sn=Math.round((Date.now()-t0)/1000),pt=Math.max(2,26-(hamle-6)*2);const rk=pt>(S.yar.best["park|hafiza"]||0);kayit("hafiza",pt,"hafiza");setTimeout(()=>son("Hepsini buldun!","🃏",[`<b>${pt}</b> puan · ${hamle} hamle · ${sn} sn`,"İpucu: az hamle = çok puan."],hafizaBas,"hafiza",pt,rk),900)}}
 });
}
/* ---------- 3) Karışık Cümle ---------- */
function karisikBas(){
 const {son,kayit,hdr}=P();
 const KV=bos().filter(x=>{const w=x.ex.replace(/[“”"]/g,"").trim().split(/\s+/);return w.length>=4&&w.length<=9});
 const R=cs(KV).slice(0,8);let n=0,pt=0;
 function tur(){
  if(n>=R.length){const rk=pt>(S.yar.best["park|karisik"]||0);kayit("karisik",pt,"karisik");return son("Bitti!","🔀",[`<b>${pt}</b> puan`],karisikBas,"karisik",pt,rk&&pt>0)}
  const c=R[n],w=c.ex.trim().split(/\s+/);let sira=[],hata=0,ip=false;
  let mix=cs(w.map((x,i)=>({x,i})));if(mix.every((m,i)=>m.i===i)&&w.length>1)mix.reverse();
  app.innerHTML=hdr("Karışık Cümle","🔀")+`<div class="card"><div class="muted">${n+1}/${R.length} · ${pt} puan</div><div style="margin-top:4px">Kelimeleri doğru sıraya diz. Bu cümle bir <b id="ipu">❓ kavram</b> örneği.</div></div><div class="kz-hat" id="kh"></div><div class="kz-hav" id="kv">${mix.map((m,k)=>`<button class="kz-c" data-k="${k}">${eh(m.x)}</button>`).join("")}</div><div class="row"><button class="btn ghost" id="gr">↩ Geri al</button><button class="btn ghost" id="ip">💡 İpucu</button></div><div id="fb"></div>`;
  $("#geri").onclick=park;
  const hat=()=>{$("#kh").innerHTML=sira.map(k=>`<span class="kz-s">${eh(mix[k].x)}</span>`).join("")||"<span class='muted'>Kelimelere dokun…</span>"};hat();
  $("#ip").onclick=()=>{ip=true;$("#ipu").textContent=c.t};
  $("#gr").onclick=()=>{const k=sira.pop();if(k!==undefined)app.querySelector(`.kz-c[data-k="${k}"]`).style.visibility="visible";hat()};
  app.querySelectorAll(".kz-c").forEach(b=>b.onclick=()=>{
   const k=+b.dataset.k;if(sira.includes(k))return;
   if(mix[k].i!==sira.length){hata++;b.classList.add("kz-yanlis");setTimeout(()=>b.classList.remove("kz-yanlis"),400);return}
   sira.push(k);b.style.visibility="hidden";hat();
   if(sira.length===w.length){const p=hata===0&&!ip?3:hata<=2?2:1;pt+=p;parlat("+"+p+" puan");
    $("#fb").innerHTML=`<div class="fb good">✔ Doğru! Bu cümle <b>${eh(c.t)}</b> örneği: ${eh(c.d||"")}</div><div class="row" style="margin-top:8px"><button class="btn gold" id="ilr">Devam</button></div>`;$("#ilr").onclick=()=>{n++;tur()}}
  });
 }
 tur();
}
const G=(f,ik,ad,hedef,ad2,ornek)=>()=>P().giris(ik,ad,hedef,ad2,ornek,f);
window.__pkEk=[
 {k:"kaydir",ik:"👉",ad:"Kaydır: Doğru mu?",ac:"Kartı sağa/sola kaydır, iddia doğru mu?",git:G(kaydirBas,"👉","Kaydır: Doğru mu?","İddia doğruysa sağa, yanlışsa sola kaydır!",["Kartta bir cümle ve bir iddia var: “bu cümle … örneğidir”.","İddia <b>doğruysa sağa</b> (✔), <b>yanlışsa sola</b> (✘) kaydır; düğmeleri de kullanabilirsin.","Doğru: 1 puan; art arda doğrularda +1 bonus. 14 kart."],"“Kirpikleri ok gibi keskin.” — örneğidir: <b>benzetme</b> → sağa ✔")},
 {k:"hafiza",ik:"🃏",ad:"Hafıza Kartları",ac:"Ifade–kavram çiftlerini aç, eşleştir",git:G(hafizaBas,"🃏","Hafıza Kartları","12 kartı çevir, 6 çifti bul!",["Kartlar kapalı. Birer birer dokunup çevir (aynı anda 2 kart).","Bir <b>cümle</b> ile ait olduğu <b>kavram</b> eşleşirse kartlar açık kalır.","Eşleşmezse kartlar kapanır; yerlerini aklında tut. Ne kadar az hamle, o kadar çok puan."],"“Sen geldin mi?” kartı ile <b>soru cümlesi</b> kartı eşleşir.")},
 {k:"karisik",ik:"🔀",ad:"Karışık Cümle",ac:"Kelimeleri sıraya diz, kavramı yakala",git:G(karisikBas,"🔀","Karışık Cümle","Karışık kelimeleri doğru sıraya diz!",["Karışık duran kelimelere sırayla dokun; cümle yukarıda oluşur.","Yanlış kelimede kart sallanır. 💡 İpucu cümlenin hangi kavramın örneği olduğunu söyler.","Hatasız ve ipucusuz: 3 puan; az hata: 2; diğer: 1."],"“ok gibi keskin kirpikleri” karışıksa → “Kirpikleri ok gibi keskin.”")}
];
const st=document.createElement("style");st.textContent=`
.p2-pop{position:fixed;left:50%;top:38%;transform:translateX(-50%);font-size:30px;font-weight:900;z-index:300;pointer-events:none;text-shadow:0 2px 8px rgba(0,0,0,.25);animation:p2up .9s forwards}
@keyframes p2up{from{opacity:1;transform:translate(-50%,0) scale(.8)}to{opacity:0;transform:translate(-50%,-90px) scale(1.3)}}
.p2-alan{position:relative;height:250px;margin:8px 0;display:flex;align-items:center;justify-content:center;border-radius:16px;background:linear-gradient(90deg,#fde4e0,#fff 30%,#fff 70%,#dff3e5);overflow:hidden;touch-action:pan-y}
.p2-sol,.p2-sag{position:absolute;top:10px;font-weight:800;font-size:13px;opacity:.7}.p2-sol{left:12px;color:#c0392b}.p2-sag{right:12px;color:#2e7d4f}
.p2-kart{width:80%;background:#fff;border:3px solid #c9922b;border-radius:18px;padding:16px;text-align:center;box-shadow:0 8px 20px rgba(0,0,0,.18);cursor:grab;user-select:none;touch-action:none;color:#222}
.p2-ifade{font-size:18px;font-weight:700;margin:6px 0}.p2-iddia{font-size:15px}
.hf{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.hf-k{position:relative;height:96px;border-radius:14px;border:2px solid #c9922b;background:#3b4f8f;color:#fff;font:inherit;padding:4px;perspective:600px}
.hf-k .on{font-size:30px;font-weight:900}.hf-k .ar{display:none;font-size:12px;font-weight:700;line-height:1.2}.hf-k .ar.t{font-size:15px}
.hf-k.acik{background:#fff4d6;color:#222;animation:p2flip .35s}.hf-k.acik .on{display:none}.hf-k.acik .ar{display:block}
.hf-k.es{background:#d8f3e0;border-color:#3a9d5d}
@keyframes p2flip{from{transform:rotateY(90deg)}to{transform:rotateY(0)}}
.kz-hat{min-height:56px;margin:8px 0;padding:8px;border-radius:12px;border:2px dashed #c9922b;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.kz-s{background:#d8f3e0;border:2px solid #3a9d5d;border-radius:10px;padding:6px 10px;font-weight:700;color:#222}
.kz-hav{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.kz-c{padding:9px 13px;border-radius:12px;border:2px solid #c7d6ff;background:#eef3ff;font:inherit;font-weight:700;color:#223}
.kz-yanlis{animation:pkshake .4s;background:#fbd5d0!important;border-color:#c0392b!important}
.dark .kz-c{background:#27324d;color:#e8ecf7;border-color:#40507a}.dark .p2-alan{background:linear-gradient(90deg,#4a2a2a,#1c2438 30%,#1c2438 70%,#24402e)}`;
document.head.appendChild(st);
})();
