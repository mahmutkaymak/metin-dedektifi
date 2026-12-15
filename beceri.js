"use strict";
/* ===== BECERİ HARİTASI: etkinlikler Maarif TDE okuma çıktılarına bağlanır (TDE2.1 okumayı yönetme, TDE2.2 anlam oluşturma, TDE2.3 çözümleme) ===== */
const BECERILER=[
 {id:"yon",ik:"🔎",ad:"Okumayı yönetme",kod:"TDE2.1",ac:["kanit","hiz","sozcuk","dizme"],d:"Metni amacına uygun okuyup gereken bilgiyi bulursun."},
 {id:"ilt",ik:"💡",ad:"Açık ve örtük iletiyi belirleme",kod:"TDE2.2",ac:["yalan","ded","zincir"],d:"Metnin söylediğini ve sezdirdiğini kanıtla ayırt edersin."},
 {id:"yor",ik:"🪜",ad:"Yorum kurma ve gerekçelendirme",kod:"TDE2.2",ac:["mer","yap","kisa","dava","curut"],d:"Bulgudan yoruma ilerler, yorumunu gerekçelendirirsin."},
 {id:"coz",ik:"🧩",ad:"Metni çözümleme",kod:"TDE2.3",ac:["ses","mimar","anlatici","uslup","kars","elestiri"],d:"Metnin yapısını, anlatıcısını ve üslubunu çözümlersin."},
 {id:"yaz",ik:"✏️",ad:"Yazım ve noktalama",kod:"",ac:["kural","yazim"],d:"Yazım ve noktalama hatalarını bulup düzeltirsin."}];
const YAPAR={kanit:"Metinde istenen bilgiyi kanıt cümlesiyle gösterebiliyorsun.",hiz:"Kanıt cümlelerini hızlıca bulabiliyorsun.",sozcuk:"Metnin kilit sözcüklerini bulup anlama katkısını açıklayabiliyorsun.",dizme:"Cümleler arasındaki mantıksal sırayı kurabiliyorsun.",
 ses:"Anlatıcıyı ve bakış açısını belirleyebiliyorsun.",yalan:"Metne uymayan ifadeyi gerekçesiyle ayırt edebiliyorsun.",ded:"Bir iddiayı metinden kanıtla destekleyebiliyorsun.",zincir:"Neden-sonuç ilişkisini doğru sıralayabiliyorsun.",
 mer:"Bulgudan çıkarıma, çıkarımdan yoruma adım adım ilerleyebiliyorsun.",yap:"Gönderme, çıkarım ve gerekçeyi birleştirerek yorum kurabiliyorsun.",kisa:"Yorumunu ölçütlere uygun yazabiliyorsun.",dava:"Kanıt toplayıp yorumunu rapora dökebiliyorsun.",curut:"Yanlış bir iddiayı metinden kanıtla çürütebiliyorsun.",
 mimar:"Analiz paragrafını parçalardan kurabiliyorsun.",anlatici:"Metni başka bir bakış açısıyla yeniden yazabiliyorsun.",uslup:"İpuçlarından yazarın üslubunu çözebiliyorsun.",kars:"İki metni benzerlik ve farklarıyla karşılaştırabiliyorsun.",elestiri:"Bir metni tanıtıp çözümleyip değerlendirebiliyorsun.",
 kural:"Yazım ve noktalama hatalarını bulup düzeltebiliyorsun.",yazim:"Cümledeki yazım hatasını bulup düzeltebiliyorsun."};
const SEV=["Başlamadı","Keşfediyor","Gelişiyor","Yetkin","Usta"];
const bcOyun=k=>OYUNLAR.find(o=>o.k===k);
const bcBeceri=k=>BECERILER.find(b=>b.ac.includes(k));
const bcSeviye=(n,pct)=>!n?0:(n>=10&&pct>=80)?4:(n>=6&&pct>=65)?3:(n>=3&&pct>=50)?2:1;
/* oyun: {ad:{n,pt,max}}; bir becerinin toplamı */
function bcTopla(b,oy,ek){let n=0,pt=0,mx=0;b.ac.forEach(k=>{const o=bcOyun(k);if(!o)return;const v=oy[o.ad];if(v){n+=+v.n||0;pt+=+v.pt||0;mx+=+v.max||0}});
 if(ek){n++;pt+=ek.pt;mx+=ek.max}return{n,pct:mx?Math.round(pt/mx*100):0}}
const bcDuzey=(b,oy,ek)=>{const t=bcTopla(b,oy,ek);return{...t,s:bcSeviye(t.n,t.pct)}};
const bcNokta=s=>"●".repeat(s)+"○".repeat(4-s);

/* --- etkinlik sonu: kazanım satırı --- */
const _bitisB=bitis;bitis=function(c){
 try{const k=(typeof _lastKey!=="undefined"&&_lastKey)||"";const p=k.split("|");
  if(c&&typeof c.pt==="number"&&c.max&&p[0]==="m"&&p[2]){const b=bcBeceri(p[2]);
   if(b){const oy=S.tel.oyun||{},e=bcDuzey(b,oy),y=bcDuzey(b,oy,{pt:c.pt,max:c.max});
    c.extra=(c.extra||"")+`<div class="fb good" style="margin-top:8px"><b>🎓 Bu etkinlikte</b> ${eh(YAPAR[p[2]]||"")}<br><small class="muted">${b.ik} ${eh(b.ad)}${b.kod?" · "+b.kod:""}</small>${y.s>e.s?`<br><b>⬆️ ${eh(b.ad)}: ${SEV[e.s]} → ${SEV[y.s]}</b>`:""}</div>`}}}catch(e){}
 return _bitisB(c)};

/* --- sonraki adım: en zayıf becerinin ilk yapılmamış etkinliği --- */
function bcSonraki(){
 const oy=S.tel.oyun||{},g=S.sinif||9;
 const L=BECERILER.map(b=>({b,...bcDuzey(b,oy)})).sort((a,c)=>a.s-c.s||a.pct-c.pct);
 for(const x of L){for(const m of METINLER.filter(m=>m.sinif===g)){for(const o of oyl(m)){if(x.b.ac.includes(o.k)&&!isDone(dkey(m,o.k)))return{b:x.b,m,o}}}}
 return null}

/* --- Becerilerim ekranı --- */
function becerilerim(){
 const oy=S.tel.oyun||{},sn=bcSonraki();
 app.innerHTML=`<button class="btn ghost" id="geri">← Ana ekran</button><h2>🎓 Becerilerim</h2><div class="muted">Etkinliklerin Maarif programındaki okuma çıktılarına bağlıdır. Seviye, çözdüğün etkinlik sayısı ve başarınla yükselir.</div>`+
 BECERILER.map(b=>{const d=bcDuzey(b,oy),yap=b.ac.filter(k=>{const o=bcOyun(k);return o&&oy[o.ad]&&oy[o.ad].n}).map(k=>YAPAR[k]);
  return`<div class="card"><div class="row" style="justify-content:space-between;align-items:center;gap:8px"><b>${b.ik} ${eh(b.ad)}</b><span class="tag ${d.s>=3?"g":""}">${SEV[d.s]}</span></div>
  <div style="font-size:20px;letter-spacing:4px;margin:4px 0;color:var(--gold,#C78A1A)">${bcNokta(d.s)}</div>
  <div class="muted">${b.kod?"Maarif çıktısı: "+b.kod+" · ":""}${eh(b.d)}</div>
  ${d.n?`<div class="muted" style="margin-top:4px">${d.n} deneme · başarı %${d.pct}</div>`:""}
  ${yap.length?`<div style="margin-top:6px">${yap.map(t=>`<div>✔ ${eh(t)}</div>`).join("")}</div>`:`<div class="muted" style="margin-top:6px">Bu beceriyi geliştiren etkinlikler: ${b.ac.map(k=>(bcOyun(k)||{}).ad).filter(Boolean).join(", ")}</div>`}</div>`}).join("")+
 (sn?`<div class="card" style="background:#fff9e6"><b>👉 Sıradaki adım</b><div style="margin:4px 0">${sn.b.ik} ${eh(sn.b.ad)} becerini güçlendir: <b>${eh(sn.o.ad)}</b> · ${eh(sn.m.baslik)}</div><button class="btn gold" id="bsn">Başla</button></div>`:"");
 $("#geri").onclick=()=>sinifHome();const bs=$("#bsn");if(bs)bs.onclick=()=>odAc("m|"+sn.m.id+"|"+sn.o.k);toTop()}

function bcKartHTML(){
 const oy=S.tel.oyun||{};if(!Object.keys(oy).some(k=>!k.startsWith("Yarışma")))return"";
 return`<div class="row" style="justify-content:space-between;align-items:center"><b>🎓 Becerilerim</b><button class="btn ghost" id="bcac">Ayrıntı</button></div>`+BECERILER.map(b=>{const d=bcDuzey(b,oy);return`<div class="row" style="justify-content:space-between;align-items:center;margin-top:6px"><span>${b.ik} ${eh(b.ad)}</span><span style="letter-spacing:2px;color:var(--gold,#C78A1A)">${bcNokta(d.s)}</span></div>`}).join("")}
function bcCiz(){
 const kt=document.getElementById("becerik"),h=bcKartHTML();
 if(!h){if(kt)kt.remove();return}
 if(!kt){const hedef=document.getElementById("gunsoru")||app.querySelector(".dash")||app.querySelector("h2");const html=`<div class="card" id="becerik">${h}</div>`;
  if(hedef)hedef.insertAdjacentHTML("afterend",html);else app.insertAdjacentHTML("afterbegin",html)}else kt.innerHTML=h;
 const b=document.getElementById("bcac");if(b)b.onclick=becerilerim}
if(typeof sinifHome==="function"){const _shB=sinifHome;sinifHome=function(){_shB.apply(this,arguments);try{bcCiz()}catch(e){}}}

/* --- öğretmen paneli: sınıfın beceri düzeyi (etkinlik başarılarından) --- */
if(typeof ogretmenPanel==="function"){const _opB=ogretmenPanel;ogretmenPanel=function(rows,kod,sube,sirala){
 _opB.apply(this,arguments);
 try{const R=rows.filter(x=>(!sube||x.sube===sube)&&(!_pg||(_pg==="-"?!x.grup:x.grup===_pg)));if(!R.length)return;
  const acc={};R.forEach(x=>{let o={};try{o=typeof x.oyun==="string"?JSON.parse(x.oyun||"{}"):(x.oyun||{})}catch(e){}
   BECERILER.forEach(b=>{let n=0,d=0,y=0;b.ac.forEach(k=>{const ob=bcOyun(k),v=ob&&o[ob.ad];if(v){n+=+v.n||0;d+=+v.d||0;y+=+v.y||0}});
    if(n){const a=acc[b.id]=acc[b.id]||{ogr:0,n:0,d:0,y:0};a.ogr++;a.n+=n;a.d+=d;a.y+=y}})});
  const satir=BECERILER.map(b=>{const a=acc[b.id];const pct=a&&(a.d+a.y)?Math.round(a.d/(a.d+a.y)*100):null;
   return`<div style="border-top:1px solid #eee;padding:6px 0"><div class="row" style="justify-content:space-between;gap:6px"><span>${b.ik} <b>${eh(b.ad)}</b>${b.kod?` <small class="muted">${b.kod}</small>`:""}</span><span>${pct===null?"—":"%"+pct}</span></div><small class="muted">${a?a.ogr+"/"+R.length+" öğrenci denedi":"Henüz denenmedi"}</small></div>`}).join("");
  const kart=`<div class="card" id="bcpanel"><b>🎓 Sınıfın beceri düzeyi</b><div class="muted" style="margin:2px 0 4px">Maarif okuma çıktılarına göre doğru oranı (etkinlik cevapları).</div>${satir}</div>`;
  const tb=app.querySelector(".tbw");if(tb)tb.insertAdjacentHTML("beforebegin",kart)}catch(e){}}}
