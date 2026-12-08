/* ===== Sınıf Arenası: tahta modu, öğretmen yönetir ===== */
(function(){
const RENK=["#e4572e","#2e86ab","#3a9d5d","#e0a100","#8e44ad","#d6336c"];
const clip=(t,n)=>t.length>n?t.slice(0,n-1)+"…":t;
function havuz(){
 const L=KARTLAR.filter(kartVar),YP=window.YAPICI||{};
 const sorular=[];
 L.forEach(k=>(k.sina||[]).forEach(s=>{if(s[1]&&s[1].length>=2)sorular.push({q:s[0],o:s[1].slice(0,4),w:s[2]||"",k:k.baslik})}));
 const grp=id=>id[0]==="c"?id.slice(0,3):id[0];
 const kav=[];
 L.forEach(k=>(YP[k.id]||[]).forEach(x=>kav.push({id:k.id,ex:x[0],t:x[1],d:x[2],k:k.baslik})));
 kav.forEach(x=>{const tum=[...new Set(kav.filter(y=>y.t!==x.t&&grp(y.id)===grp(x.id)).map(y=>y.t))];
  const dig=[...new Set(kav.filter(y=>y.t!==x.t).map(y=>y.t))];
  x.opts=shuf([x.t,...shuf(tum).slice(0,3),...shuf(dig.filter(z=>!tum.includes(z)))].filter((v,i,a)=>a.indexOf(v)===i).slice(0,4))});
 return{sorular,kav:kav.filter(x=>x.opts.length>=3)};
}
const OY=[
 {id:"bilgi",ik:"🧠",ad:"Bilgi Yarışı",ac:"Soru tahtada, 4 seçenek. Takımlar fikir birliğiyle bir harf söyler."},
 {id:"dy",ik:"✅",ad:"Doğru mu, Yanlış mı?",ac:"Tahtada bir iddia çıkar. Sınıf ayağa kalkar (doğru) ya da oturur (yanlış)."},
 {id:"kav",ik:"🔎",ad:"Hangi Kavram?",ac:"Bir cümle gösterilir; takımlar hangi kavramın örneği olduğunu bulur."},
 {id:"gizli",ik:"🔒",ad:"Gizli Kavram",ac:"Cevap gizli! İpuçları tek tek açılır; erken bilen takım daha çok puan alır."},
 {id:"arka",ik:"🙈",ad:"Arkası Dönük",ac:"Bir öğrenci tahtaya sırtını döner; sınıf yasak sözcükleri kullanmadan kavramı anlatır."},
 {id:"sessiz",ik:"🎭",ad:"Sessiz Sinema",ac:"Anlatıcı kavramı telefonunda görür, sözsüz canlandırır; tahtada yalnızca ipuçları görünür."}
];
function kur(){
 const H=havuz();
 app.innerHTML=`<button class="btn ghost" id="geri">← ${S.sinif}. Sınıf</button>
 <div class="card"><h2 style="margin:0">🎬 Sınıf Arenası</h2><div class="muted">Tahtaya yansıt, bütün sınıf oynasın. Öğrenci cihazı gerekmez: takımlar el kaldırır/söyler, sen puan verirsin.</div></div>
 <div class="card"><b>Kaç takım?</b><div class="kcs" id="tk">${[2,3,4,5,6].map(n=>`<span class="kc ${n===(S.arena&&S.arena.n||4)?"usta":""}" data-n="${n}">${n} takım</span>`).join("")}</div>
 <b style="display:block;margin-top:10px">Kaç tur?</b><div class="kcs" id="tr">${[8,12,16].map(n=>`<span class="kc ${n===(S.arena&&S.arena.t||12)?"usta":""}" data-n="${n}">${n}</span>`).join("")}</div></div>
 <div class="y-door" id="ar-tel" style="border:3px solid #c9922b;background:#fff7e0"><span class="ik">📱</span><div><b>Anlatıcı kartı (telefon)</b><span>Anlatıcı olan öğrenci KENDİ telefonunda buradan kodu girip gizli kartını görür</span></div></div>
 ${OY.map(o=>`<div class="y-door ar-oy" data-o="${o.id}"><span class="ik">${o.ik}</span><div><b>${o.ad}</b><span>${o.ac}</span></div></div>`).join("")}
<div class="muted" style="margin-top:8px">💡 Tam ekran için tarayıcıdan tam ekran yap; yazılar büyüktür.</div>`;
 let n=S.arena&&S.arena.n||4,t=S.arena&&S.arena.t||12;
 const sec=(box,f)=>app.querySelectorAll(box+" .kc").forEach(e=>e.onclick=()=>{app.querySelectorAll(box+" .kc").forEach(x=>x.classList.remove("usta"));e.classList.add("usta");f(+e.dataset.n)});
 sec("#tk",v=>n=v);sec("#tr",v=>t=v);
 $("#geri").onclick=sinifHome;$("#ar-tel").onclick=()=>window.ARENA2.tel(kur);
 app.querySelectorAll(".ar-oy").forEach(e=>e.onclick=()=>{S.arena={n,t};save();const x=window.ARENA2&&window.ARENA2[e.dataset.o];x?x(n,t,kur):oyna(e.dataset.o,n,t,H)});
 toTop();
}
function oyna(oy,n,tur,H){
 const takim=Array.from({length:n},(_,i)=>({ad:(i+1)+". Takım",p:0}));
 let items=[];
 if(oy==="bilgi")items=shuf(H.sorular).slice(0,tur).map(s=>({tip:"b",s,opts:shuf(s.o.map((x,i)=>({x,d:i===0})))}));
 if(oy==="dy"){const pool=shuf(H.sorular);items=pool.slice(0,tur).map((s,i)=>{const dogru=i%2===0;const yan=s.o[1+Math.floor(Math.random()*(s.o.length-1))];return{tip:"d",s,ifade:dogru?s.o[0]:yan,dogru}});items=shuf(items)}
 if(oy==="kav")items=shuf(H.kav).slice(0,tur).map(x=>({tip:"k",x}));
 if(!items.length){app.innerHTML=`<button class="btn ghost" id="geri">← Arena</button><div class="card">Bu sınıf için yeterli soru yok.</div>`;$("#geri").onclick=kur;return}
 let i=0,gor=false;
 const skor=()=>`<div class="ar-sk">${takim.map((t,j)=>`<div class="ar-t" style="--c:${RENK[j]}"><div class="ar-ad" data-j="${j}" title="Adı değiştir">${eh(t.ad)}</div><div class="ar-p">${t.p}</div><div class="ar-b"><button data-j="${j}" data-d="-5">−5</button><button data-j="${j}" data-d="10">+10</button></div></div>`).join("")}</div>`;
 function ciz(){
  const it=items[i];let govde="";
  if(it.tip==="b")govde=`<div class="ar-q">${eh(it.s.q)}</div><div class="ar-ops">${it.opts.map((o,j)=>`<div class="ar-o ${gor&&o.d?"dog":""} ${gor&&!o.d?"sol":""}"><b>${"ABCD"[j]}</b> ${eh(o.x)}</div>`).join("")}</div>${gor&&it.s.w?`<div class="ar-w">💡 ${eh(it.s.w)}</div>`:""}`;
  if(it.tip==="d")govde=`<div class="ar-tag">${eh(it.s.k)}</div><div class="ar-q">${eh(it.s.q)}</div><div class="ar-iddia">“${eh(it.ifade)}”</div><div class="ar-dy"><span>🧍 Doğruysa AYAKTA</span><span>🪑 Yanlışsa OTUR</span></div>${gor?`<div class="ar-ans ${it.dogru?"dog":"yan"}">${it.dogru?"✅ DOĞRU":"❌ YANLIŞ"}</div>${it.dogru?"":`<div class="ar-w">Doğrusu: ${eh(it.s.o[0])}</div>`}${it.s.w?`<div class="ar-w">💡 ${eh(it.s.w)}</div>`:""}`:""}`;
  if(it.tip==="k")govde=`<div class="ar-tag">${eh(it.x.k)}</div><div class="ar-iddia">“${eh(it.x.ex)}”</div><div class="ar-q" style="font-size:20px">Bu ifade hangi kavramın örneği?</div><div class="ar-ops">${it.x.opts.map((o,j)=>`<div class="ar-o ${gor&&o===it.x.t?"dog":""} ${gor&&o!==it.x.t?"sol":""}"><b>${"ABCD"[j]}</b> ${eh(o)}</div>`).join("")}</div>${gor?`<div class="ar-w">💡 ${eh(it.x.t)}: ${eh(it.x.d)}.</div>`:""}`;
  app.innerHTML=`<div class="ar-ust"><button class="btn ghost" id="cik">✕ Çık</button><span>Tur ${i+1}/${items.length}</span></div>${skor()}<div class="card ar-kart">${govde}</div>
  <div class="row"><button class="btn gold" id="gos" ${gor?"disabled":""}>👁️ Cevabı göster</button><button class="btn" id="ileri">${i<items.length-1?"Sonraki →":"🏁 Bitir"}</button></div>`;
  $("#cik").onclick=()=>{const b=$("#cik");if(b.dataset.s){kur();return}b.dataset.s=1;b.textContent="Emin misin? Evet, çık";b.style.borderColor="#c0392b";b.style.color="#c0392b";setTimeout(()=>{if($("#cik")===b&&b.dataset.s){delete b.dataset.s;b.textContent="✕ Çık";b.style.borderColor="";b.style.color=""}},3000)};
  $("#gos").onclick=()=>{gor=true;ciz()};
  $("#ileri").onclick=()=>{if(i<items.length-1){i++;gor=false;ciz()}else bitir()};
  app.querySelectorAll(".ar-b button").forEach(b=>b.onclick=()=>{takim[+b.dataset.j].p=Math.max(0,takim[+b.dataset.j].p+ +b.dataset.d);const ts=app.querySelectorAll(".ar-p");ts.forEach((e,j)=>e.textContent=takim[j].p)});
  app.querySelectorAll(".ar-ad").forEach(e=>e.onclick=()=>{if(e.querySelector("input"))return;const j=+e.dataset.j,inp=document.createElement("input");inp.value=takim[j].ad;inp.maxLength=18;inp.style.cssText="width:100%;font:inherit;text-align:center;border:0;border-radius:6px;padding:2px";e.textContent="";e.appendChild(inp);inp.focus();inp.select();const bit=()=>{const v=inp.value.trim();if(v)takim[j].ad=v.slice(0,18);e.textContent=takim[j].ad};inp.onblur=bit;inp.onkeydown=ev=>{if(ev.key==="Enter")inp.blur()}});
  toTop();
 }
 function bitir(){
  const sira=[...takim].sort((a,b)=>b.p-a.p),mx=sira[0].p;
  app.innerHTML=`<div class="card ar-kart" style="text-align:center"><h2>🏆 Arena bitti!</h2>${sira.map((t,j)=>`<div class="ar-pod" style="--c:${RENK[takim.indexOf(t)]}"><span>${["🥇","🥈","🥉"][j]||(j+1)+"."}</span><b>${eh(t.ad)}</b><em>${t.p} puan</em></div>`).join("")}<p class="muted">${sira.filter(t=>t.p===mx).length>1?"Berabere! İstersen bir altın soru daha sor.":"Tebrikler "+eh(sira[0].ad)+"!"}</p></div>
  <div class="row"><button class="btn gold" id="yn">🔁 Yeni oyun</button><button class="btn ghost" id="g2">← ${S.sinif}. Sınıf</button></div>`;
  if(typeof konfeti==="function")try{konfeti()}catch(e){}
  $("#yn").onclick=kur;$("#g2").onclick=sinifHome;toTop();
 }
 ciz();
}
const _sh=sinifHome;
sinifHome=function(){_sh();const d=document.querySelector("#d3")||document.querySelector(".doors");if(d){d.insertAdjacentHTML("afterend",`<div class="y-door" id="d4"><span class="ik">🎬</span><div><b>Sınıf Arenası</b><span>Tahtaya yansıt: bütün sınıf takımlarla oynar (öğretmen yönetir)</span></div></div>`);$("#d4").onclick=kur}};
window.arenaKur=kur;
const st=document.createElement("style");st.textContent=`
.ar-ust{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}
.ar-sk{display:grid;grid-template-columns:repeat(auto-fit,minmax(86px,1fr));gap:6px;margin-bottom:8px}
.ar-t{background:var(--c);color:#fff;border-radius:12px;padding:6px;text-align:center}
.ar-ad{font-size:12px;font-weight:700;cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ar-p{font-size:30px;font-weight:800;line-height:1.1}
.ar-b{display:flex;gap:4px;justify-content:center}.ar-b button{border:0;border-radius:8px;background:rgba(255,255,255,.28);color:#fff;font-weight:700;padding:4px 8px;min-width:36px}
.ar-kart{padding:14px}.ar-q{font-size:24px;font-weight:700;margin:8px 0;line-height:1.3}
.ar-tag{font-size:12px;opacity:.65}.ar-iddia{font-size:24px;font-style:italic;background:#fff7e0;border-radius:12px;padding:12px;margin:8px 0;color:#222;line-height:1.35}
.ar-ops{display:grid;grid-template-columns:1fr;gap:8px}.ar-o{font-size:20px;padding:12px;border-radius:12px;background:#eef3ff;border:2px solid #c7d6ff;color:#223}
.ar-o b{display:inline-block;width:30px;height:30px;line-height:30px;text-align:center;border-radius:50%;background:#2e86ab;color:#fff;margin-right:6px}
.ar-o.dog{background:#d8f3e0;border-color:#3a9d5d}.ar-o.sol{opacity:.45}
.ar-dy{display:flex;gap:8px;justify-content:space-around;font-size:15px;margin:8px 0}.ar-ans{font-size:34px;font-weight:800;text-align:center}.ar-ans.dog{color:#2e8b4f}.ar-ans.yan{color:#c0392b}
.ar-w{margin-top:8px;padding:8px 10px;border-radius:10px;background:#fff7e0;color:#333;font-size:16px}
.ar-pod{display:flex;gap:10px;align-items:center;font-size:22px;padding:10px;margin:6px 0;border-radius:12px;background:var(--c);color:#fff}.ar-pod em{margin-left:auto;font-style:normal;font-weight:800}
.dark .ar-o{background:#27324d;border-color:#40507a;color:#e8ecf7}.dark .ar-o.dog{background:#1f4a31;border-color:#3a9d5d}
@media(min-width:900px){.ar-q{font-size:38px}.ar-iddia{font-size:36px}.ar-o{font-size:30px}.ar-ops{grid-template-columns:1fr 1fr}.ar-p{font-size:48px}.ar-ad{font-size:18px}}`;
document.head.appendChild(st);
if(S.sinif){try{sinifHome()}catch(e){}}
})();
