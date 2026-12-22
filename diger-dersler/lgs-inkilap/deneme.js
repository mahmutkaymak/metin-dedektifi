"use strict";
/* LGS İnkılap Tarihi · Süreli deneme sınavı modu */
S.dn=S.dn||{};
const HRF="ABCD",ZAD={1:"Orta",2:"Orta üstü",3:"Zor"},ZRN={1:"#4E8F5C",2:"#D9822B",3:"#D8452B"};
let EX=null,TMR=null;
const dnDur=()=>{if(TMR){clearInterval(TMR);TMR=null}};
const dmk=s=>{s=Math.max(0,s);return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")};
const dnNet=(d,y)=>Math.round((d-y/3)*100)/100;

const _ana=ana;
ana=function(){dnDur();EX=null;_ana();
 const en=Object.values(S.dn).map(x=>x.net);
 const html=`<section class="kart" style="background:#fdeede"><h2 style="font-size:22px">📝 Deneme Sınavları</h2>
 <div class="soluk">${DENEMELER.length} deneme · her biri ${DENEMELER[0].q.length} soru · giderek zorlaşan · bağlam temelli problemler${en.length?` · en iyi net: <b>${Math.max(...en)}</b>`:""}</div>
 <button class="btn ana" id="dnGit" style="margin-top:10px">Denemelere git</button></section>`;
 const k=E.querySelector("section.kart");if(k)k.insertAdjacentHTML("afterend",html);else E.insertAdjacentHTML("afterbegin",html);
 const b=document.getElementById("dnGit");if(b)b.onclick=dnListe};

function dnListe(){dnDur();EX=null;bas(true);yukari();
 E.innerHTML=`<button class="btn mini" id="gr">← Ana sayfa</button>
 <section class="kart"><h2 style="font-size:22px">📝 Deneme Sınavları</h2><div class="soluk">Gerçek sınav havasında çöz: süre işler, soru soru ilerlersin. Net = doğru − yanlış/3. Sonunda konu ve zorluk analizini görürsün.</div></section>
 ${DENEMELER.map(d=>{const r=S.dn[d.id];const zk=d.q.filter(q=>q.z==3).length;return`<section class="kart" style="background:#f8e9dc"><h3 style="margin:0 0 4px">${d.ad}</h3>
 <div class="soluk">${d.q.length} soru · ${d.sure} dk · zorluk: ${"●".repeat(Math.min(5,Math.ceil((+d.id.slice(1))/2)))}${"○".repeat(5-Math.min(5,Math.ceil((+d.id.slice(1))/2)))} · ${zk} zor soru · ${d.q.filter(q=>q.not||q.v).length} bağlamlı</div>
 ${r?`<div style="margin:8px 0"><span class="kod">En iyi net: ${r.net}</span> <span class="kod">${r.d}D ${r.y}Y ${r.b}B</span></div>`:""}
 <button class="btn ana" data-d="${d.id}">${r?"Tekrar çöz":"Başla"}</button></section>`}).join("")}`;
 document.getElementById("gr").onclick=ana;
 E.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>dnHazir(DENEMELER.find(x=>x.id===b.dataset.d)))}

function dnHazir(d){bas(true);yukari();
 E.innerHTML=`<button class="btn mini" id="gr">← Listeye dön</button>
 <section class="kart"><h2 style="font-size:22px">${d.ad}</h2>
 <p>${d.q.length} soru · ${d.sure} dakika.</p>
 <ul style="line-height:1.7;padding-left:18px"><li>Her soruda tek doğru cevap var.</li><li>Soruları geçebilir, <b>⚑ işaretleyip</b> sonra dönebilirsin.</li><li>4 yanlış 1 doğruyu götürmez; <b>3 yanlış 1 doğruyu</b> götürür.</li><li>Süre bitince sınav kendiliğinden biter.</li></ul>
 <button class="btn ana" id="bs">Sınavı başlat</button></section>`;
 document.getElementById("gr").onclick=dnListe;
 document.getElementById("bs").onclick=()=>dnSinav(d)}

function dnSinav(d){
 EX={d,i:0,cev:d.q.map(()=>null),isa:d.q.map(()=>false),kal:d.sure*60,
  sira:d.q.map(q=>shuf(q.o.map((_,k)=>k)))};
 dnDur();TMR=setInterval(()=>{if(!EX)return dnDur();EX.kal--;const z=document.getElementById("zm");if(z){z.textContent=dmk(EX.kal);if(EX.kal<=300)z.style.color="var(--yanlis)"}
  if(EX.kal<=0){dnDur();dnBitir()}},1000);
 dnSoru()}

function dnSoru(){const {d,i}=EX,q=d.q[i];bas(true);yukari();
 const s=EX.sira[i],c=EX.cev[i],cevS=EX.cev.filter(x=>x!==null).length;
 E.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
  <span class="kod">Soru ${i+1}/${d.q.length}</span><span class="kod mono" id="zm">${dmk(EX.kal)}</span>
  <button class="btn mini" id="isa">${EX.isa[i]?"⚑ İşaretli":"⚐ İşaretle"}</button></div>
 <div class="pb" style="margin-bottom:10px"><i style="width:${cevS/d.q.length*100}%"></i></div>
 <section class="kart">${q.not||""}${q.v?`<div style="margin:8px 0">${fn(q.v)}</div>`:""}
 <div style="font-weight:700;line-height:1.5;margin:8px 0 12px">${q.q}</div>
 ${s.map((k,j)=>`<button class="btn sb" data-j="${j}" style="${c===j?"border-color:var(--su);background:#e4eef6;":""}"><b class="mono">${HRF[j]}</b><span>${q.o[k]}</span></button>`).join("")}
 ${c!==null?`<button class="btn mini" id="tmz" style="margin-top:6px">Seçimi temizle</button>`:""}</section>
 <div style="display:flex;gap:8px;margin-top:10px">
  <button class="btn" id="on" ${i?"":"disabled"} style="flex:1">← Önceki</button>
  <button class="btn" id="gr" style="flex:1">▦ Sorular</button>
  <button class="btn ana" id="sn" style="flex:1">${i<d.q.length-1?"Sonraki →":"Bitir"}</button></div>`;
 E.querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>{EX.cev[i]=+b.dataset.j;dnSoru()});
 const t=document.getElementById("tmz");if(t)t.onclick=()=>{EX.cev[i]=null;dnSoru()};
 document.getElementById("isa").onclick=()=>{EX.isa[i]=!EX.isa[i];dnSoru()};
 document.getElementById("on").onclick=()=>{EX.i--;dnSoru()};
 document.getElementById("sn").onclick=()=>{if(i<d.q.length-1){EX.i++;dnSoru()}else dnGrid()};
 document.getElementById("gr").onclick=dnGrid}

function dnGrid(){const {d}=EX;bas(true);yukari();
 const bos=EX.cev.filter(x=>x===null).length,isa=EX.isa.filter(Boolean).length;
 E.innerHTML=`<div style="display:flex;justify-content:space-between;margin-bottom:8px"><span class="kod">Soru haritası</span><span class="kod mono" id="zm">${dmk(EX.kal)}</span></div>
 <section class="kart"><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px">
 ${d.q.map((q,k)=>{const c=EX.cev[k]!==null;return`<button class="btn" data-k="${k}" style="padding:10px 0;${c?"background:#dcefe0;border-color:var(--dogru);":"background:#fff;"}">${k+1}${EX.isa[k]?" ⚑":""}</button>`}).join("")}</div>
 <div class="soluk" style="margin-top:10px">Cevaplanan: ${d.q.length-bos} · Boş: ${bos} · İşaretli: ${isa}</div></section>
 <div style="display:flex;gap:8px;margin-top:10px"><button class="btn" id="dn" style="flex:1">← Soruya dön</button><button class="btn ana" id="bt" style="flex:1">Sınavı bitir</button></div>`;
 E.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{EX.i=+b.dataset.k;dnSoru()});
 document.getElementById("dn").onclick=dnSoru;
 document.getElementById("bt").onclick=()=>dnOnay(bos)}

function dnOnay(bos){
 E.insertAdjacentHTML("beforeend",`<section class="kart" id="onay" style="background:#fdeede;margin-top:10px"><b>Sınavı bitirmek istiyor musun?</b><div class="soluk">${bos?bos+" soru boş kalacak.":"Tüm sorular cevaplandı."} Bitirdikten sonra cevapları değiştiremezsin.</div>
 <div style="display:flex;gap:8px;margin-top:8px"><button class="btn" id="vz" style="flex:1">Vazgeç</button><button class="btn ana" id="ev" style="flex:1">Evet, bitir</button></div></section>`);
 document.getElementById("vz").onclick=()=>document.getElementById("onay").remove();
 document.getElementById("ev").onclick=dnBitir;
 document.getElementById("onay").scrollIntoView({behavior:"smooth"})}

function dnBitir(){dnDur();const {d}=EX;let D=0,Y=0,B=0;const konu={},zor={};
 const sonuc=d.q.map((q,k)=>{const c=EX.cev[k];const dog=c===null?null:EX.sira[k][c]===0;
  if(c===null)B++;else if(dog)D++;else Y++;
  const K=konu[q.k]=konu[q.k]||{n:0,d:0};K.n++;if(dog)K.d++;
  const Z=zor[q.z]=zor[q.z]||{n:0,d:0};Z.n++;if(dog)Z.d++;
  return{q,k,c,dog,gor:c===null?null:EX.sira[k][c],dogruSira:EX.sira[k].indexOf(0)}});
 const net=dnNet(D,Y),sure=d.sure*60-Math.max(0,EX.kal);
 const o=S.dn[d.id];if(!o||net>o.net){S.dn[d.id]={net,d:D,y:Y,b:B,sure};S.son=S.son||9;kaydet()}
 EX.sonuc={D,Y,B,net,konu,zor,sonuc,sure};dnSonuc()}

function dnBar(ad,n,dg,renk){const p=n?Math.round(dg/n*100):0;
 return`<div style="margin:7px 0"><div style="display:flex;justify-content:space-between;font-size:14px"><span>${ad}</span><b>${dg}/${n} · %${p}</b></div>
 <div class="pb"><i style="width:${p}%;background:${renk}"></i></div></div>`}

function dnSonuc(){const {d,sonuc:R}=EX;bas(true);yukari();
 const yuz=Math.round(R.net/d.q.length*100);
 const ks=Object.entries(R.konu).sort((a,b)=>a[1].d/a[1].n-b[1].d/b[1].n);
 const zayif=ks.filter(x=>x[1].d<x[1].n).slice(0,3).map(x=>x[0]);
 E.innerHTML=`<section class="kart" style="background:#fdeede;text-align:center"><div class="soluk">${d.ad} sonucu</div>
 <div style="font-size:46px;font-weight:800">${R.net}</div><div class="soluk">net · %${Math.max(0,yuz)} · süre ${dmk(R.sure)}</div>
 <div style="display:flex;justify-content:center;gap:8px;margin-top:8px"><span class="kod" style="color:var(--dogru)">${R.D} doğru</span><span class="kod" style="color:var(--yanlis)">${R.Y} yanlış</span><span class="kod">${R.B} boş</span></div></section>
 <section class="kart"><h3 style="margin:0 0 6px">Konu analizi</h3>${ks.map(([a,v])=>dnBar(a,v.n,v.d,v.d===v.n?"var(--dogru)":v.d/v.n>=.5?"#D9822B":"var(--yanlis)")).join("")}
 ${zayif.length?`<div class="soluk" style="margin-top:8px">Önce şu konulara dön: <b>${zayif.join(", ")}</b></div>`:`<div class="soluk" style="margin-top:8px">Tüm konularda tam puan. 🎉</div>`}</section>
 <section class="kart"><h3 style="margin:0 0 6px">Zorluk analizi</h3>${[1,2,3].filter(z=>R.zor[z]).map(z=>dnBar(ZAD[z],R.zor[z].n,R.zor[z].d,ZRN[z])).join("")}</section>
 <section class="kart"><h3 style="margin:0 0 6px">Cevap anahtarı ve açıklamalar</h3>
 <div style="display:flex;gap:6px;margin-bottom:8px"><button class="btn mini" data-f="h">Hepsi</button><button class="btn mini" data-f="y">Yanlış + boş</button></div><div id="ink"></div></section>
 <div style="display:flex;gap:8px"><button class="btn" id="ls" style="flex:1">Listeye dön</button><button class="btn ana" id="tk" style="flex:1">Tekrar çöz</button></div>`;
 const ink=f=>{document.getElementById("ink").innerHTML=R.sonuc.map((r,k)=>{if(f==="y"&&r.dog)return"";
  const q=r.q,s=EX.sira[k];const st=r.c===null?"Boş":r.dog?"Doğru ✓":"Yanlış ✗";const cl=r.c===null?"var(--soluk)":r.dog?"var(--dogru)":"var(--yanlis)";
  return`<div style="border-left:4px solid ${cl};padding:6px 10px;margin:10px 0;background:#fffaf3;border-radius:8px">
  <div style="display:flex;justify-content:space-between"><b>Soru ${k+1}</b><span class="kod" style="color:${cl}">${st}</span></div>
  <div class="soluk" style="margin:2px 0">${q.k} · ${ZAD[q.z]}</div>
  ${q.not||""}${q.v?`<div style="margin:6px 0">${fn(q.v)}</div>`:""}
  <div style="margin:6px 0">${q.q}</div>
  ${s.map((k2,j)=>{const dg=k2===0,sec=r.c===j;return`<div style="padding:5px 8px;margin:3px 0;border-radius:8px;border:2px solid ${dg?"var(--dogru)":sec?"var(--yanlis)":"transparent"};${dg?"background:#e5f3e8":sec?"background:#f9e3df":""}"><b class="mono">${HRF[j]}</b> ${q.o[k2]}${sec?" ← seçimin":""}${dg?" ✓":""}</div>`}).join("")}
  <div class="not" style="margin-top:6px">💡 ${q.w}</div></div>`}).join("")||"<div class='soluk'>Hepsi doğru!</div>"};
 ink("h");
 E.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>ink(b.dataset.f));
 document.getElementById("ls").onclick=dnListe;
 document.getElementById("tk").onclick=()=>dnHazir(d)}
