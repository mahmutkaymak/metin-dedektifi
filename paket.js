"use strict";
/* ===== 📅 HAFTALIK PAKET: öğretmen için otomatik öneri (süre sınırlı, tutarlı), öğrenci için paket ekranı ===== */
(function(){
const GUN_DK=30,HAFTA_GUN=5,SINIR_DK=100; /* günlük üst sınır (dk), çalışma günü, haftalık toplam üst sınırı */
const DK={kart:10,kanit:7,ses:5,kisa:7,kural:5,yalan:5,ded:6,mer:5,yap:5,hiz:4,dizme:5,yazim:5,sozcuk:6,zincir:6,curut:8,uslup:7,kars:10,mimar:10,anlatici:10,elestiri:15,dava:15,s:8,w:18,m:15};
const ROL={c:"🧠 Öğren",kanit:"🔎 Uygula",ses:"🔎 Uygula",sozcuk:"🔎 Uygula",zincir:"🔎 Uygula",curut:"🔎 Uygula",uslup:"🔎 Uygula",kars:"🔎 Uygula",yalan:"🎮 Oyun",ded:"🎮 Oyun",mer:"🎮 Oyun",yap:"🎮 Oyun",hiz:"🎮 Oyun",dizme:"🎮 Oyun",yazim:"🎮 Oyun",kisa:"✍️ Üret",mimar:"✍️ Üret",anlatici:"✍️ Üret",elestiri:"✍️ Üret",dava:"✍️ Üret",kural:"🧩 Dil",s:"🎯 Soru çöz",w:"✍️ Üret",m:"🔎 Uygula"};
/* paket türleri: öğretmen seçer; ilerleme (yıllık plan sırası) hepsinde aynı çalışır */
const MOD={
 konu:{ad:"📘 Konu ağırlıklı",acik:"Daha çok konu çalışması: 3 kavram kartı, metinde soru çözme, senaryo sorusu ve yazma. Konu hızlı ilerler.",kart:3,soru:3,yaz:1,oyun:0,sen:1,w:1,renk:"#e3f0ff",ç:"#7fb2e5"},
 etkinlik:{ad:"🧩 Etkinlik ağırlıklı",acik:"Dengeli paket: 1–2 kavram kartı, metin etkinlikleri (kanıt, anlam, yorum), senaryo ve yazarlık.",kart:1,soru:2,yaz:1,oyun:0,sen:1,w:1,renk:"#fff3d6",ç:"#e6b84f",ozel:1},
 oyun:{ad:"🎮 Oyun ağırlıklı",acik:"Eğlenceli paket: 1 kısa kavram kartı ve metin oyunları (süre tutan, dedektif ve yapboz oyunları).",kart:1,soru:0,yaz:0,oyun:4,sen:0,w:0,renk:"#efe4fa",ç:"#a98bd6"}};
const SORU=["kanit","ses","kural","sozcuk","zincir","curut","uslup","kars"],YAZ=["kisa","mimar","anlatici","elestiri"],OYN=["hiz","yalan","ded","yap","mer","dizme","yazim"];
const modOku=()=>{try{const v=localStorage.getItem("md_pkmod");return MOD[v]?v:"konu"}catch(e){return"konu"}};
const E=s=>eh(s);
function bilgi(h){const p=String(h).split("|");
 if(p[0]==="c"){const k=KARTLAR.find(x=>x.id===p[1]);return{ad:"Kavram kartı: "+(k?k.baslik:p[1]),dk:DK.kart,rol:ROL.c}}
 if(p[0]==="m"){const m=METINLER.find(x=>x.id===p[1]),o=p[2]?OYUNLAR.find(x=>x.k===p[2]):null;return{ad:"Metin: "+(m?m.baslik:p[1])+(o?" — "+o.ad:" (tüm etkinlikler)"),dk:p[2]?(DK[p[2]]||5):DK.m*3,rol:ROL[p[2]||"m"]||ROL.m}}
 if(p[0]==="s"){const s=SENARYOLAR.find(x=>x.id===p[1]);return{ad:"Senaryo: "+(s?s.baslik:p[1]),dk:DK.s,rol:ROL.s}}
 if(p[0]==="w"){const x=((window.TAMAM_VERI||{}).TAM||[]).find(z=>z.id===p[1]);return{ad:"Yazarlık: "+(x?x.tur+" tamamlama":p[1]),dk:DK.w,rol:ROL.w}}
 return{ad:h,dk:5,rol:"•"}}
/* günlük plan: sırayı koruyarak günlük üst sınırı aşmayacak şekilde dağıt */
function gunPlan(list){const g=[[]];let t=0;list.forEach(h=>{const d=bilgi(h).dk;if(t+d>GUN_DK&&g[g.length-1].length){g.push([]);t=0}g[g.length-1].push(h);t+=d});return g}
const topla=l=>l.reduce((t,h)=>t+bilgi(h).dk,0);

/* ---------- otomatik öneri ---------- */
function oner(grup,g,mod){
 mod=MOD[mod]?mod:"konu";const M=MOD[mod];
 const ver=(_pm.odevler||[]).filter(o=>o.grup===grup).flatMap(o=>odParca(o.hedef||""));
 const verildi=pre=>ver.some(h=>h===pre||h.startsWith(pre+"|"));
 const dizi=odPlanDizi(g),kartlar=dizi.filter(x=>x.t==="c"&&!verildi(x.hedef)),metinler=dizi.filter(x=>x.t==="m"&&!verildi(x.hedef));
 const hafta=(_pm.odevler||[]).filter(o=>o.grup===grup&&String(o.hedef).startsWith("p|")).length+1;
 const it=[];let tema="",tno=null;
 kartlar.slice(0,M.kart).forEach(k=>it.push(k.hedef));
 const k1=kartlar[0],met=metinler[0];
 if(k1)tema=k1.tema;
 if(met){const m=METINLER.find(x=>x.id===met.id);tno=m.tema;tema=met.tema;
  const ok=new Set(oyl(m).map(o=>o.k));let sec=[];
  if(mod==="etkinlik")sec=["kanit","ses","kisa","kural"].filter(k=>ok.has(k));
  else{sec=SORU.filter(k=>ok.has(k)).slice(0,M.soru).concat(YAZ.filter(k=>ok.has(k)).slice(0,M.yaz),OYN.filter(k=>ok.has(k)).slice(0,M.oyun))}
  sec.forEach(k=>it.push("m|"+m.id+"|"+k));
  if(M.sen){const sen=SENARYOLAR.find(s=>s.sinif===g&&s.tema===tno&&!verildi("s|"+s.id));if(sen)it.push("s|"+sen.id)}}
 if(M.w&&g===9&&window.TAMAM_VERI){const T=TAMAM_VERI.TAM.filter(x=>!verildi("w|"+x.id));const w=T.find(x=>x.tema===tno)||T[0];if(w)it.push("w|"+w.id)}
 /* etkinlik ağırlıklı pakette süre uygunsa aynı konudan ikinci kavram kartı */
 if(M.ozel){const k2=kartlar.find((x,i)=>i>0&&(x.tema===(k1||{}).tema));if(k2&&topla(it)+DK.kart<=70)it.splice(1,0,k2.hedef)}
 /* haftalık üst sınırı aşarsa sondan kırp */
 while(it.length>2&&topla(it)>SINIR_DK)it.pop();
 return{it,hafta,tema}}

/* ---------- öğretmen: ödev formuna haftalık paket kartı ---------- */
function paketKur(kod){
 const oner0=document.getElementById("oner");if(!oner0||document.getElementById("pkt"))return;
 oner0.insertAdjacentHTML("beforebegin",'<div id="pkt"></div>');
 let durum={grup:"",it:[],on:new Set(),hafta:1,tema:""},sonKey="",mod=modOku();
 const sinif=()=>{const c=[...app.querySelectorAll(".osc:checked")][0],gr=c?c.value:"",sn=(_pm.siniflar||[]).find(x=>x.grup===gr),m=sn&&String(sn.ad||"").match(/\b(9|10|11)\b/);return{grup:gr,g:m?+m[1]:+$("#og").value,ad:sn?sn.ad:""}};
 const yeni=()=>{const k=sinif();if(!k.grup){durum={grup:"",it:[],on:new Set(),hafta:1,tema:"",g:k.g,ad:""};return}
  const key=k.grup+"|"+(_pm.odevler||[]).length+"|"+mod;if(key===sonKey&&durum.grup===k.grup)return;sonKey=key;
  const o=oner(k.grup,k.g,mod);durum={grup:k.grup,g:k.g,ad:k.ad,it:o.it,on:new Set(o.it),hafta:o.hafta,tema:o.tema}};
 const secili=()=>durum.it.filter(h=>durum.on.has(h));
 const ciz=()=>{yeni();const box=$("#pkt");if(!box)return;
  if(!durum.grup){box.innerHTML="";return}
  if(!durum.it.length){box.innerHTML=`<div class="card" style="background:#e8f6ea"><b>🎉 ${E(durum.ad)} için ${durum.g}. sınıf planındaki paketler tamamlandı.</b></div>`;return}
  const sec=secili(),tp=topla(sec),gp=gunPlan(sec),enY=Math.max(0,...gp.map(d=>topla(d)));
  const uyari=gp.length>HAFTA_GUN?`<div class="fb bad">Bu paket ${gp.length} güne yayılıyor; haftada ${HAFTA_GUN} gün çalışma varsayıldığı için biraz fazla. Bir iki bölüm çıkarabilirsin.</div>`:"";
  box.innerHTML=`<div class="card" style="background:#eef6ff;border:2px solid #7fb2e5"><b>📅 Haftalık paket önerisi</b> <span class="muted">· ${E(durum.ad)} · Hafta ${durum.hafta}</span>
   <div class="muted" style="margin:4px 0">${E(durum.tema)}</div>
   <div style="margin:8px 0 2px;font-weight:600;color:#1d3a66">Paket türü</div>
   <div style="display:flex;flex-wrap:wrap;gap:6px;margin:4px 0">${Object.keys(MOD).map(k=>`<button type="button" data-pm="${k}" style="flex:1 1 30%;min-width:96px;border:2px solid ${k===mod?MOD[k].ç:"transparent"};background:${MOD[k].renk};color:#222;border-radius:12px;padding:9px 6px;font-weight:${k===mod?700:500};font-size:14px">${MOD[k].ad}</button>`).join("")}</div>
   <div class="muted" style="margin:4px 0 8px;font-size:13px">${E(MOD[mod].acik)}</div>
   <div style="margin:6px 0">${[["≈ "+tp+" dk toplam"],["en yoğun gün "+enY+" dk"],[gp.length+" günde biter"]].map(x=>`<span style="display:inline-block;background:#fff;color:#1d3a66;border-radius:10px;padding:3px 9px;margin:2px 4px 2px 0;font-size:13px;font-weight:600">${x[0]}</span>`).join("")}</div>${uyari}
   ${durum.it.map((h,i)=>{const b=bilgi(h);return `<div style="display:flex;gap:10px;align-items:center;background:#fff;border-radius:10px;padding:8px 10px;margin:6px 0"><input type="checkbox" data-pi="${i}" ${durum.on.has(h)?"checked":""} style="width:24px;height:24px;margin:0;padding:0;flex:none"><span style="flex:1;min-width:0;color:#222"><small style="color:#6b7280">${b.rol}</small><br>${E(b.ad)}</span><span style="flex:none;background:#e8eefb;color:#1d3a66;border-radius:10px;padding:3px 9px;font-size:13px">${b.dk} dk</span></div>`}).join("")}
   <details style="margin:8px 0"><summary class="muted">📆 Günlere göre dağılım</summary>${gp.map((d,i)=>`<div style="margin:6px 0"><b>Gün ${i+1}</b> <span class="muted">(≈ ${topla(d)} dk)</span><br><span style="font-size:14px">${d.map(h=>E(bilgi(h).ad)).join("<br>")}</span></div>`).join("")}</details>
   <details style="margin:8px 0"><summary class="muted">➕ Pakete etkinlik ekle</summary>
    <select id="pkt-t"><option value="c">Kavram kartı</option><option value="m">Metin etkinliği</option><option value="s">Senaryo</option>${durum.g===9?'<option value="w">Yazarlık</option>':""}</select>
    <select id="pkt-i"></select><select id="pkt-e" hidden></select>
    <button class="btn ghost" id="pkt-ekle" type="button">Ekle</button></details>
   <button class="btn gold" id="pkv" type="button" ${sec.length?"":"disabled"}>📅 Haftalık paketi ver (${sec.length} bölüm)</button>
   <div id="pkf"></div>
   <div class="muted" style="font-size:13px;margin-top:6px">Süreler tahminîdir. Günlük 30 dakikayı aşmayacak şekilde sıralanır. İstemediğin bölümün işaretini kaldır ya da yukarıdan yeni bölüm ekle. Son teslim tarihini aşağıdaki “Son teslim” alanından değiştirebilirsin.</div></div>`;
  box.querySelectorAll("[data-pm]").forEach(b=>b.onclick=()=>{mod=b.dataset.pm;try{localStorage.setItem("md_pkmod",mod)}catch(e){}sonKey="";ciz()});
  box.querySelectorAll("[data-pi]").forEach(c=>c.onchange=()=>{const h=durum.it[+c.dataset.pi];c.checked?durum.on.add(h):durum.on.delete(h);ciz()});
  const T=$("#pkt-t"),I=$("#pkt-i"),Ev=$("#pkt-e");
  const dol=()=>{I.innerHTML=odSecenek(T.value,durum.g).map(x=>`<option value="${E(x.id)}">${E(x.ad)}</option>`).join("");ek()},
   ek=()=>{if(T.value==="m"&&I.value){const m=METINLER.find(x=>x.id===I.value);Ev.hidden=false;Ev.innerHTML=`<option value="">Tüm etkinlikler</option>`+oyl(m).map(o=>`<option value="${E(o.k)}">${E(o.ad)}</option>`).join("")}else{Ev.hidden=true;Ev.innerHTML=""}};
  T.onchange=dol;I.onchange=ek;dol();
  $("#pkt-ekle").onclick=()=>{if(!I.value)return;let h=T.value+"|"+I.value;if(T.value==="m"&&Ev.value)h+="|"+Ev.value;if(!durum.it.includes(h))durum.it.push(h);durum.on.add(h);ciz()};
  $("#pkv").onclick=ver};
 const ver=async()=>{const f=$("#pkf"),sec=secili(),kodlar=[...app.querySelectorAll(".osc:checked")].map(x=>x.value);
  if(!sec.length||!kodlar.length){f.innerHTML=`<div class="fb bad">En az bir sınıf ve bir bölüm seç.</div>`;return}
  let son=$("#os").value;if(!son){const d=new Date();d.setDate(d.getDate()+7);son=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");$("#os").value=son}
  const hedef="p|"+sec.join("~"),ad="Hafta "+durum.hafta+" · "+MOD[mod].ad+" · "+durum.tema+" (≈ "+topla(sec)+" dk)";
  f.textContent="Kaydediliyor…";const sonuc=[];
  for(const g of kodlar){try{const v=await TEL.oku("islem=odevver&u="+encodeURIComponent(_pu)+"&kod="+encodeURIComponent(kod)+"&grup="+encodeURIComponent(g)+"&hedef="+encodeURIComponent(hedef)+"&ad="+encodeURIComponent(ad)+"&son="+encodeURIComponent(son)+_asq());sonuc.push({g,ok:!!(v&&v.ok),hata:(v&&v.hata)||"Verilemedi"})}catch(e){sonuc.push({g,ok:false,hata:"Bağlantı kurulamadı"})}}
  const ad2=g=>((_pm.siniflar.find(c=>c.grup===g)||{}).ad||g),kotu=sonuc.filter(x=>!x.ok),iyi=sonuc.filter(x=>x.ok);
  if(!kotu.length){paneleDon(kod);return}
  f.innerHTML=`<div class="fb ${iyi.length?"ok":"bad"}">${iyi.length?"✔ Verildi: "+iyi.map(x=>E(ad2(x.g))).join(", ")+"<br>":""}${kotu.map(x=>E(ad2(x.g))+": "+E(x.hata)).join("<br>")}</div>
   ${kotu.some(x=>/Geçersiz/i.test(x.hata))?`<div class="muted" style="margin:6px 0">Sunucu henüz “paket” biçimini tanımıyor (Apps Script güncellemesi gerekiyor). O zamana kadar paketi bölümlerine ayırıp her bölümü ayrı ödev olarak verebilirsin.</div><button class="btn ghost" id="pkay" type="button">Bölümleri ayrı ödevler olarak ver</button><div id="pkay2"></div>`:""}`;
  const ay=$("#pkay");if(ay)ay.onclick=async()=>{const o=$("#pkay2");let ok=0,hata=[];const n=sec.length;
   for(let i=0;i<n;i++){const h=sec[i],ad="Hafta "+durum.hafta+" · "+(i+1)+"/"+n+" · "+bilgi(h).ad;o.textContent="Veriliyor… "+(i+1)+"/"+n;
    for(const g of kotu.map(x=>x.g)){try{const v=await TEL.oku("islem=odevver&u="+encodeURIComponent(_pu)+"&kod="+encodeURIComponent(kod)+"&grup="+encodeURIComponent(g)+"&hedef="+encodeURIComponent(h)+"&ad="+encodeURIComponent(ad)+"&son="+encodeURIComponent(son)+_asq());if(v&&v.ok)ok++;else hata.push(bilgi(h).ad)}catch(e){hata.push(bilgi(h).ad)}}}
   o.innerHTML=`<div class="fb ${hata.length?"bad":"ok"}">✔ ${ok} ödev verildi.${hata.length?"<br>Verilemeyenler: "+[...new Set(hata)].map(E).join(", "):""}</div><button class="btn gold" id="pkd2" type="button">Panele dön</button>`;$("#pkd2").onclick=()=>paneleDon(kod)}};
 app.querySelectorAll(".osc").forEach(c=>c.addEventListener("change",ciz));
 ciz()}
{const f0=odevForm;odevForm=function(kod){f0.apply(this,arguments);try{paketKur(kod)}catch(e){}}}

/* ---------- öğrenci: paket ekranı ---------- */
/* paket bitince: konuyla ilgili isteğe bağlı ek çalışma önerileri */
function ekstra(list){
 const ids=[...new Set(list.map(h=>h.split("|")).filter(p=>p[0]==="m").map(p=>p[1]))],out=[];
 ids.forEach(id=>{const m=METINLER.find(x=>x.id===id);if(!m)return;
  oyl(m).forEach(o=>{const h="m|"+id+"|"+o.k;if(list.includes(h)||list.includes("m|"+id))return;
   const tur=YAZ.includes(o.k)?"✍️ Yazma":OYN.includes(o.k)?"🎮 Oyun":"🔎 Soru çözme";out.push({h,ik:o.ikon,ad:o.ad,alt:m.baslik,tur})});
  const sen=SENARYOLAR.filter(x=>x.sinif===m.sinif&&x.tema===m.tema);
  sen.forEach(x=>{const h="s|"+x.id;if(!list.includes(h))out.push({h,ik:"🎯",ad:x.baslik,alt:"Senaryo sorusu",tur:"🔎 Soru çözme"})})});
 return out.slice(0,10)}
function paketEkran(h){
 const o=odListe().find(x=>x.hedef===h)||{ad:"Haftalık paket"},list=odParca(h),b=list.map(x=>({h:x,i:bilgi(x),d:odYapildi(x)})),bit=b.filter(x=>x.d).length,tp=b.reduce((t,x)=>t+x.i.dk,0),gp=gunPlan(list);
 window.__pk=h;
 app.innerHTML=`<button class="btn ghost" id="geri">← ${S.sinif}. Sınıf</button>
 <div class="card" style="background:linear-gradient(135deg,#e1ecfb,#e8d2f2)"><h2 style="margin:0">📅 ${E(o.ad)}</h2><div class="muted">${o.son?"Son teslim: "+odTarih(o.son)+" · ":""}Toplam ≈ ${tp} dk · günde yaklaşık ${Math.ceil(tp/Math.max(1,Math.min(gp.length,HAFTA_GUN)))} dk yeter</div>
  <div style="height:12px;border-radius:8px;background:#fff;margin-top:8px;overflow:hidden"><div style="width:${Math.round(bit/b.length*100)}%;height:100%;background:#43a047"></div></div><div class="muted" style="margin-top:4px">${bit}/${b.length} bölüm tamam</div></div>
 <div class="card"><b>🎯 Görevin</b><div style="margin-top:4px">Bölümleri sırayla yap. Önce konuyu öğren, sonra metinde uygula, ardından kendin üret. Her gün küçük bir parça yeterli; hepsini bir günde yapmak zorunda değilsin.</div></div>
 ${gp.map((d,i)=>`<div class="muted" style="margin:10px 2px 2px"><b>Gün ${i+1}</b> · ≈ ${d.reduce((t,x)=>t+bilgi(x).dk,0)} dk</div>`+d.map(x=>{const r=b.find(z=>z.h===x);return `<div class="ya-k" data-h="${E(x)}" style="${r.d?"background:#eef7ee":""}"><i>${r.d?"✅":"⏳"}</i><div><small class="muted">${r.i.rol}</small><b>${E(r.i.ad)}</b><span class="muted">≈ ${r.i.dk} dk</span></div></div>`}).join("")).join("")}${bit===b.length&&bit?ekHTML(list):""}`;
 $("#geri").onclick=sinifHome;
 window.__ekH=null;app.querySelectorAll("[data-h]").forEach(e=>e.onclick=()=>{window.__ekH=null;odAc(e.dataset.h)});app.querySelectorAll("[data-x]").forEach(e=>e.onclick=()=>{window.__ekH=e.dataset.x;odAc(e.dataset.x)});toTop()}
function ekHTML(list){const L=ekstra(list);if(!L.length)return`<div class="card" style="background:#e8f6ea"><b>🎉 Paket tamam!</b><div class="muted">Bu paketteki her şeyi bitirdin. Aferin!</div></div>`;
 return`<div class="card" style="background:linear-gradient(135deg,#e8f6ea,#fff3d6);border:2px solid #8fcf98"><h3 style="margin:0">🎉 Paketi bitirdin!</h3><div style="margin:4px 0 8px">İstersen bu konuyla ilgili fazladan çalışabilirsin. Zorunlu değil; sadece istersen.</div>
 <details id="pkx"><summary class="btn gold" style="display:block;text-align:center;list-style:none;cursor:pointer">➕ Konuyla ilgili ek çalışma yap (${L.length})</summary>${L.map(x=>`<div class="ya-k" data-x="${E(x.h)}" style="margin-top:8px;${odYapildi(x.h)?"background:#eef7ee":""}"><i>${odYapildi(x.h)?"✅":x.ik}</i><div><small class="muted">${x.tur}</small><b>${E(x.ad)}</b><span class="muted">${E(x.alt)}</span></div></div>`).join("")}</details></div>`}
window.paketEkran=paketEkran;
/* bölüm bitince pakete dönüş düğmesi; ana ekrana çıkınca paketi bırak */
{const b0=bitis;bitis=function(c){const r=b0.apply(this,arguments);try{if(window.__pk){const k=app.querySelector(".card");if(k)k.insertAdjacentHTML("beforeend",`<div class="row" style="margin-top:8px"><button class="btn gold" id="pkd">📅 Haftalık pakete dön</button></div>`);$("#pkd").onclick=()=>paketEkran(window.__pk)}}catch(e){}return r}}
{const s0=sinifHome;sinifHome=function(){window.__pk=null;window.__ekH=null;return s0.apply(this,arguments)}}
window.PAKET={oner,bilgi,gunPlan,topla};
})();
