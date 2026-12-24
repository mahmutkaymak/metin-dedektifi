"use strict";
/* 9. SINIF BİYOLOJİ · 1. DÖNEM 2. YAZILI PAKETİ (açık uçlu, MEB biçimi) */
(function(){
const CSS=`<style id="bzcss">
.bzt{width:100%;border-collapse:collapse;margin:8px 0;font-size:14px;background:var(--kart)}.bzt th,.bzt td{border:1px solid var(--cizgi);padding:6px 8px;text-align:left;vertical-align:top}.bzt th{background:color-mix(in srgb,var(--su) 18%,var(--kart))}
.bzg{width:100%;height:auto;background:var(--kart);border:1px solid var(--cizgi);border-radius:12px;margin:8px 0}.bzn{font-size:12px;color:var(--soluk);margin:2px 0}
.bzq{border-left:6px solid var(--c);background:color-mix(in srgb,var(--c) 7%,var(--kart));border:1.5px solid color-mix(in srgb,var(--c) 40%,var(--cizgi));border-left-width:6px;border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:8px}
.bzq .ctx{background:var(--kart);border-radius:10px;padding:8px 10px;line-height:1.55}.bzq .ctx p{margin:4px 0}
.bzs{font-weight:600}.bzp{display:inline-block;font:600 12px "IBM Plex Mono",monospace;background:var(--c);color:#fff;border-radius:99px;padding:2px 8px;margin-left:4px}
.bzq textarea{width:100%;min-height:96px;border:2px solid var(--cizgi);border-radius:10px;padding:8px;font:inherit;background:var(--kart);color:inherit;box-sizing:border-box}
.bzk{display:flex;gap:8px;align-items:flex-start;margin:5px 0;font-size:15px}.bzk input{width:22px;height:22px;flex:none;margin-top:2px}
.bzo{background:color-mix(in srgb,var(--dogru) 12%,var(--kart));border-radius:10px;padding:8px;font-size:15px;margin-top:4px}.bzb{background:var(--kart);border:1px dashed var(--soluk);border-radius:10px;padding:8px;white-space:pre-wrap;font-size:15px}
.bztop{position:sticky;top:6px;z-index:5;background:color-mix(in srgb,var(--gun) 30%,var(--kart));border:2px solid var(--gun);border-radius:12px;padding:8px 12px;font-weight:700}
.bzc{display:flex;flex-direction:column;text-align:left;width:100%;border-radius:16px;padding:12px 14px;gap:4px;background:color-mix(in srgb,var(--c) 14%,var(--kart));border:1.5px solid color-mix(in srgb,var(--c) 50%,var(--cizgi))}
.bzc h3{font-size:19px}.bzr{display:inline-block;font:600 11px "IBM Plex Mono",monospace;border:1px solid var(--c);color:var(--c);border-radius:5px;padding:2px 6px;margin:0 4px 2px 0;background:var(--kart)}
#bzp{position:fixed;inset:0;background:#fff;z-index:9999;overflow:auto;color:#111}#bzp .bar{position:sticky;top:0;background:#2E7A52;padding:8px;display:flex;gap:8px;z-index:2}#bzp .bar button{padding:10px 14px;border-radius:10px;border:0;font-weight:700;font-size:15px}
.bzs2{font-family:Georgia,serif;font-size:11.5pt;max-width:780px;margin:0 auto;padding:18px;page-break-after:always}.bzs2 h1{font-size:15pt;margin:0 0 4px;text-align:center}.bzs2 .hd{border:1.5px solid #333;padding:6px 10px;margin:8px 0;display:flex;flex-wrap:wrap;gap:6px 24px;font-size:10.5pt}
.bzs2 .q{margin:12px 0;page-break-inside:avoid}.bzs2 .ln{border-bottom:1px dotted #555;height:22px}.bzs2 table{border-collapse:collapse;width:100%;margin:8px 0}.bzs2 td,.bzs2 th{border:1px solid #333;padding:4px 6px;font-size:10.5pt;text-align:left;vertical-align:top}.bzs2 svg{max-width:420px;display:block;margin:6px auto}.bzs2 .tm{background:#f6f1e6;border:1px solid #bbb;padding:6px 10px;margin:6px 0;line-height:1.5}
@media print{body>*:not(#bzp){display:none!important}#bzp{position:static;overflow:visible}#bzp .bar{display:none}.bzs2{padding:0;max-width:none}@page{size:A4;margin:14mm}}</style>`;
const css=()=>{if(!document.getElementById("bzcss"))document.head.insertAdjacentHTML("beforeend",CSS)};
const Y=()=>(S.yaz=S.yaz||{}),K=id=>(Y()[id]=Y()[id]||{a:{},k:{},pt:null});
const V=id=>BYZ.find(x=>x.id===id),L="abcdefgh";
const no=(i,j)=>(i+1)+"."+(j+1);
const KOD="Sorular; BİY.9.1.1–9.1.6 öğrenme çıktılarına, MEB “Yazılıya Hazırlanıyorum” örneğinin biçimine göre Claude tarafından yazıldı.";
const esc=s=>String(s||"").replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const kisaCtx=h=>h;

function liste(){css();bas(true);yukari();
 E.innerHTML=`<button class="btn sol" id="geri">← Ana ekran</button><h1 class="bsl">📝 1. Dönem 2. Yazılı Paketi</h1><div class="soluk mono">9. SINIF BİYOLOJİ · 4 SENARYO · AÇIK UÇLU</div>
 <section class="kart"><b>Ne yapacaksın?</b><div class="soluk">Bir senaryo seç. Okuyup bağlamdan yararlanarak sorulara <b>kendi cümlelerinle</b> yaz. Bitirince örnek cevaplara ve ölçütlere bakıp kendini puanla. Gerçek sınavda her senaryo 100 puandır; sorular tam, kısmi ve sıfır puan ölçütleriyle değerlendirilir.</div></section>
 ${BYZ.map(s=>{const r=Y()[s.id];return`<button class="bzc" style="--c:${s.renk}" data-i="${s.id}"><div class="soluk mono">SENARYO ${s.id.slice(1)} · ${s.q.length} SORU · 100 PUAN</div><h3>${s.baslik}</h3><span class="soluk">${s.tema}</span><div>${[...new Set(s.q.map(q=>q.k))].map(k=>`<span class="bzr">${k}</span>`).join("")}</div><div class="soluk">${r&&r.pt!=null?"✓ Son puanın: <b>"+r.pt+"/100</b>":"Yapılmadı"}</div></button>`}).join("")}
 <section class="kart"><b>📄 PDF olarak al</b><div class="soluk">Öğrenciye göndermek için öğrenci kâğıdı, kendin için puanlama anahtarı.</div><div class="sat"><button class="btn mini" id="po">Öğrenci kâğıtları (4)</button><button class="btn mini" id="pa">Öğretmen anahtarı (4)</button></div></section>
 <div class="not"><b>Taslak sürüm.</b> ${KOD} Sınavda kullanmadan önce bir biyoloji öğretmeni içeriği, grafik değerlerini ve puanlama ölçütlerini kontrol etmelidir.</div>`;
 $("#geri").onclick=ana;$("#po").onclick=()=>pdf("ogrenci","*");$("#pa").onclick=()=>pdf("anahtar","*");
 E.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>giris(b.dataset.i))}

function giris(id){css();const s=V(id);yukari();
 E.innerHTML=`<button class="btn sol" id="geri">← Paket</button><h1 class="bsl">${s.baslik}</h1><div class="soluk mono">SENARYO ${id.slice(1)} · ${s.q.length} SORU · 100 PUAN</div>
 <div class="gor"><div class="b">Senden istenen</div></div>
 <section class="kart" style="--c:${s.renk}"><div>${s.giris}</div><ol style="margin:4px 0 0 18px;padding:0;line-height:1.6"><li>Her soruda önce <b>bağlamı</b> (metin, tablo, grafik) dikkatle oku.</li><li>Soruyu istenen şekilde, <b>gerekçelerinle ve kendi cümlelerinle</b> yanıtla.</li><li>Bitirince anahtara bakıp her ölçütü işaretleyerek kendini puanla.</li></ol></section>
 <button class="btn ana" id="bas1" style="background:${s.renk};border-color:${s.renk};color:#fff">▶ Başla</button><button class="btn" id="pf">📄 Bu yazılıyı PDF yap (öğrenci kâğıdı)</button>`;
 $("#geri").onclick=liste;$("#bas1").onclick=()=>cevap(id);$("#pf").onclick=()=>pdf("ogrenci",id)}

function soruHTML(s,q,i,cevapAlani){return`<section class="bzq" style="--c:${s.renk}"><div class="sat"><b>SORU ${i+1}</b><span class="bzr">${q.k} · ${q.b}</span></div><div class="ctx">${q.c}</div>${q.a.map((a,j)=>`<div><div class="bzs">${no(i,j)}. ${a.s}<span class="bzp">${a.p}p</span></div>${cevapAlani?`<textarea data-n="${no(i,j)}" placeholder="Cevabını buraya yaz…">${esc(K(s.id).a[no(i,j)])}</textarea>`:""}</div>`).join("")}</section>`}

function cevap(id){css();const s=V(id),r=K(id);yukari();
 E.innerHTML=`<button class="btn sol" id="geri">← Çıkış</button><h1 class="bsl">${s.baslik}</h1>${s.q.map((q,i)=>soruHTML(s,q,i,true)).join("")}<button class="btn ana" id="bit" style="background:${s.renk};border-color:${s.renk};color:#fff">Bitir → Cevap anahtarı ve puanlama</button>`;
 let tm=null;E.querySelectorAll("textarea").forEach(t=>t.oninput=()=>{r.a[t.dataset.n]=t.value;clearTimeout(tm);tm=setTimeout(kaydet,500)});
 $("#geri").onclick=()=>{kaydet();liste()};$("#bit").onclick=()=>{kaydet();anahtar(id)}}

function anahtar(id){css();const s=V(id),r=K(id);yukari();
 E.innerHTML=`<button class="btn sol" id="geri">← Paket</button><h1 class="bsl">Cevap anahtarı</h1><div class="bztop" id="top">Puanın: 0 / 100</div><div class="soluk">Her ölçütü <b>cevabında gerçekten varsa</b> işaretle. Kısmi puan, ölçütlerden bir kısmını sağlamandır; hiçbiri yoksa o bölüm 0 puandır.</div>
 ${s.q.map((q,i)=>`<section class="bzq" style="--c:${s.renk}"><div class="sat"><b>SORU ${i+1}</b><span class="bzr">${q.k}</span></div>${q.a.map((a,j)=>{const n=no(i,j);return`<div><div class="bzs">${n}. ${a.s}<span class="bzp">${a.p}p</span></div><div class="bzb">${esc(r.a[n])||"(cevap yazılmadı)"}</div>${a.kr.map((k,x)=>`<label class="bzk"><input type="checkbox" data-n="${n}" data-x="${x}" data-p="${k[1]}" ${r.k[n+"|"+x]?"checked":""}><span>${k[0]} <b>(${k[1]}p)</b></span></label>`).join("")}<div class="bzo"><b>Örnek yanıt:</b> ${a.o}</div></div>`}).join("")}</section>`).join("")}
 <button class="btn ana" id="kay" style="background:${s.renk};border-color:${s.renk};color:#fff">Puanı kaydet</button>`;
 const topla=()=>{let t=0;E.querySelectorAll("input[data-p]").forEach(c=>{if(c.checked)t+=+c.dataset.p});$("#top").textContent=`Puanın: ${t} / 100`;return t};topla();
 E.querySelectorAll("input[data-p]").forEach(c=>c.onchange=()=>{r.k[c.dataset.n+"|"+c.dataset.x]=c.checked;topla();kaydet()});
 $("#geri").onclick=liste;
 $("#kay").onclick=()=>{r.pt=topla();kaydet();yukari();
  const m=r.pt>=85?"Çok iyi! Ölçütlerin büyük kısmını karşılıyorsun.":r.pt>=60?"İyi gidiyorsun. İşaretlemediğin ölçütlere bakıp cevaplarını güçlendir.":"Önce örnek yanıtları oku, sonra aynı senaryoyu yeniden dene.";
  E.innerHTML=`<button class="btn sol" id="g2">← Paket</button><section class="kart" style="--c:${s.renk};text-align:center"><div class="soluk mono">${s.baslik.toUpperCase()}</div><div class="say mono">${r.pt}<span style="font-size:22px;color:var(--soluk)">/100</span></div><div>${m}</div><div class="soluk">Bu puan senin kendi değerlendirmendir; resmî not değildir.</div></section><button class="btn" id="tk">Cevap anahtarına dön</button><button class="btn" id="ty">Cevaplarımı yeniden düzenle</button>`;
  $("#g2").onclick=liste;$("#tk").onclick=()=>anahtar(id);$("#ty").onclick=()=>cevap(id)}}

function kagit(s){const n=s.id.slice(1);
 return`<div class="bzs2"><h1>9. SINIF BİYOLOJİ · 1. DÖNEM 2. YAZILI</h1><div style="text-align:center">Senaryo ${n}: ${s.baslik}</div><div class="hd"><span>Adı Soyadı: ..............................</span><span>Sınıfı/No: ..........</span><span>Süre: 40 dk</span><span>Puan: ......... / 100</span></div>
 ${s.q.map((q,i)=>`<div class="q"><b>${i+1}.</b> <small>(${q.k})</small><div class="tm">${q.c}</div>${q.a.map((a,j)=>`<div style="margin-top:6px"><b>${no(i,j)}.</b> ${a.s} <b>(${a.p} puan)</b></div>${Array.from({length:Math.max(3,Math.round(a.p/2))},()=>`<div class="ln"></div>`).join("")}`).join("")}</div>`).join("")}
 <table><tr>${s.q.flatMap((q,i)=>q.a.map((a,j)=>`<th>${no(i,j)}</th>`)).join("")}<th>TOPLAM</th></tr><tr>${s.q.flatMap(q=>q.a.map(a=>`<td>${a.p}</td>`)).join("")}<td>100</td></tr></table></div>`}
function ogrt(s){return`<div class="bzs2"><h1>ÖĞRETMEN ANAHTARI · Senaryo ${s.id.slice(1)}: ${s.baslik}</h1><div class="tm">${KOD} Sınavda kullanmadan önce alan öğretmeni kontrol etmelidir. Her alt soruda ölçütler toplamı tam puandır; ölçütlerin bir kısmı karşılanırsa kısmi puan verilir; cevap yoksa veya tamamen yanlışsa 0 puan.</div>
 ${s.q.map((q,i)=>`<div class="q"><b>${i+1}.</b> ${q.k} · ${q.b} (${q.p} puan)${q.a.map((a,j)=>`<div style="margin:6px 0"><b>${no(i,j)}.</b> ${a.s} <b>(${a.p}p)</b><ul style="margin:3px 0 3px 18px;padding:0">${a.kr.map(k=>`<li>${k[0]} — <b>${k[1]} p</b></li>`).join("")}</ul><div class="tm"><b>Örnek yanıt:</b> ${a.o}</div></div>`).join("")}</div>`).join("")}</div>`}
function pdf(mod,hangi){css();const sel=hangi==="*"?BYZ:BYZ.filter(x=>x.id===hangi);
 const old=document.getElementById("bzp");if(old)old.remove();
 document.body.insertAdjacentHTML("beforeend",`<div id="bzp"><div class="bar"><button id="bzr" style="background:#F0B032">🖨 Yazdır / PDF kaydet</button><button id="bzx" style="background:#fff">Kapat</button></div>${sel.map(mod==="anahtar"?ogrt:kagit).join("")}</div>`);
 $("#bzx").onclick=()=>document.getElementById("bzp").remove();$("#bzr").onclick=()=>window.print()}

const _ana=window.ana;
window.ana=function(){_ana();css();
 const b=[...E.querySelectorAll(".sinifk")].pop();if(!b)return;
 b.insertAdjacentHTML("afterend",`<button class="bzc" id="bzgit" style="--c:#2E7A52"><div class="soluk mono">YAZILIYA HAZIRLIK</div><h3>📝 1. Dönem 2. Yazılı Paketi</h3><span class="soluk">9. sınıf · 4 senaryo · MEB biçiminde açık uçlu sorular · PDF olarak da alınabilir</span></button>`);
 $("#bzgit").onclick=liste};
})();
