"use strict";
/* ORTAK: 9. SINIF · 1. DÖNEM 2. YAZILI PAKETİ (açık uçlu, MEB biçimi). Veri: window.YZ, ayar: window.YZCFG */
(function(){
const H={};
/* helpers */
const BT=(h,r)=>`<table class="bzt"><tr>${h.map(x=>`<th>${x}</th>`).join("")}</tr>${r.map(a=>`<tr>${a.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</table>`;
const BB=(t,lab,val,u,col)=>{const W=330,H=170,m=Math.max(...val)*1.15,bw=Math.min(54,(W-50)/lab.length-14);
 return`<svg viewBox="0 0 ${W} ${H+34}" class="bzg" role="img" aria-label="${t}"><text x="${W/2}" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#10303B">${t}</text>`+
 [0,.25,.5,.75,1].map(f=>{const y=24+H-f*(H-20);return`<line x1="38" x2="${W-6}" y1="${y}" y2="${y}" stroke="#C3D4D2"/><text x="34" y="${y+3}" text-anchor="end" font-size="9" fill="#4C6970">${Math.round(m*f)}</text>`}).join("")+
 val.map((v,i)=>{const x=44+i*((W-50)/lab.length)+((W-50)/lab.length-bw)/2,h=v/m*(H-20),y=24+H-h;return`<rect x="${x}" y="${y}" width="${bw}" height="${h}" rx="4" fill="${(col||["#2A7F9E","#D8452B","#2E7A52","#F0B032"])[i%4]}"/><text x="${x+bw/2}" y="${y-3}" text-anchor="middle" font-size="10" font-weight="700" fill="#10303B">${v}</text><text x="${x+bw/2}" y="${H+38}" text-anchor="middle" font-size="9" fill="#10303B">${lab[i]}</text>`}).join("")+
 `<text x="10" y="${H/2+24}" font-size="9" fill="#4C6970" transform="rotate(-90 10 ${H/2+24})" text-anchor="middle">${u}</text></svg>`};
const BL=(t,xs,ys,xl,yl,lines)=>{const W=330,H=170,Ls=lines||[{y:ys,c:"#2A7F9E"}],m=Math.max(...Ls.flatMap(l=>l.y))*1.15,px=i=>48+i*((W-64)/(xs.length-1)),py=v=>24+H-v/m*(H-20);
 return`<svg viewBox="0 0 ${W} ${H+34}" class="bzg" role="img" aria-label="${t}"><text x="${W/2}" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="#10303B">${t}</text>`+
 [0,.25,.5,.75,1].map(f=>`<line x1="40" x2="${W-6}" y1="${py(m*f)}" y2="${py(m*f)}" stroke="#C3D4D2"/><text x="36" y="${py(m*f)+3}" text-anchor="end" font-size="9" fill="#4C6970">${Math.round(m*f)}</text>`).join("")+
 Ls.map(l=>`<polyline fill="none" stroke="${l.c}" stroke-width="2.5" points="${l.y.map((v,i)=>px(i)+","+py(v)).join(" ")}"/>`+l.y.map((v,i)=>`<circle cx="${px(i)}" cy="${py(v)}" r="3.5" fill="${l.c}"/><text x="${px(i)}" y="${py(v)-6}" text-anchor="middle" font-size="9" font-weight="700" fill="#10303B">${v}</text>`).join("")).join("")+
 xs.map((x,i)=>`<text x="${px(i)}" y="${H+36}" text-anchor="middle" font-size="9" fill="#10303B">${x}</text>`).join("")+
 `<text x="${W/2}" y="${H+30}" font-size="0"> </text><text x="${W/2}" y="${H+48}" text-anchor="middle" font-size="9" fill="#4C6970">${xl}</text><text x="10" y="${H/2+24}" font-size="9" fill="#4C6970" transform="rotate(-90 10 ${H/2+24})" text-anchor="middle">${yl}</text></svg>`};
const BTEM="Grafik ve sayısal değerler temsilî (öğretim amaçlı) veridir.";
window.YZH={BT,BB,BL,BTEM};
const CF=()=>window.YZCFG;
function init(){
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
#bzp{position:fixed;inset:0;background:#fff;z-index:9999;overflow:auto;color:#111}#bzp .pbar{position:sticky;top:0;background:#2E7A52;padding:calc(env(safe-area-inset-top,0px) + 34px) 8px 10px;display:flex;gap:8px;z-index:2}#bzp .pbar button{padding:10px 14px;border-radius:10px;border:0;font-weight:700;font-size:15px}
.bzs2{font-family:Georgia,serif;font-size:11.5pt;max-width:780px;margin:0 auto;padding:18px;page-break-after:always}.bzs2 h1{font-size:15pt;margin:0 0 4px;text-align:center}.bzs2 .hd{border:1.5px solid #333;padding:6px 10px;margin:8px 0;display:flex;flex-wrap:wrap;gap:6px 24px;font-size:10.5pt}
.bzs2 .q{margin:12px 0;page-break-inside:avoid}.bzs2 .ln{border-bottom:1px dotted #555;height:22px}.bzs2 table{border-collapse:collapse;width:100%;margin:8px 0}.bzs2 td,.bzs2 th{border:1px solid #333;padding:4px 6px;font-size:10.5pt;text-align:left;vertical-align:top}.bzs2 svg{max-width:420px;display:block;margin:6px auto}.bzs2 .tm{background:#f6f1e6;border:1px solid #bbb;padding:6px 10px;margin:6px 0;line-height:1.5}
@media print{body>*:not(#bzp){display:none!important}#bzp{position:static;overflow:visible}#bzp .pbar{display:none}.bzs2{padding:0;max-width:none}@page{size:A4;margin:14mm}}</style>`;
const css=()=>{if(!document.getElementById("bzcss"))document.head.insertAdjacentHTML("beforeend",CSS)};
const Y=()=>(S.yaz=S.yaz||{}),K=id=>(Y()[id]=Y()[id]||{a:{},k:{},pt:null});
const V=id=>window.YZ.find(x=>x.id===id),L="abcdefgh";
/* ÖDEV: öğrenci yazılıyı bitirince ana uygulamanın ödev listesi için "yapıldı" kaydı tutulur */
const ODC=(location.pathname.match(/diger-dersler\/([^\/]+)\//)||[])[1]||"";
function isaret(id){try{const o=JSON.parse(localStorage.getItem("md_dd")||"{}")||{};o[ODC+"|"+id]=Date.now();localStorage.setItem("md_dd",JSON.stringify(o))}catch(e){}}
const no=(i,j)=>(i+1)+"."+(j+1);
const KODF=()=>`Sorular; ${CF().kod} öğrenme çıktılarına, MEB “Yazılıya Hazırlanıyorum” örneğinin biçimine göre Claude tarafından yazıldı.`;
const esc=s=>String(s||"").replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const kisaCtx=h=>h;

function liste(){css();bas(true);yukari();
 E.innerHTML=`<button class="btn sol" id="geri">← Ana ekran</button><h1 class="bsl">📝 1. Dönem 2. Yazılı Paketi</h1><div class="soluk mono">${CF().sinif}. SINIF ${CF().kisa.toUpperCase()} · ${window.YZ.length} SENARYO · AÇIK UÇLU</div>
 <section class="kart"><b>Ne yapacaksın?</b><div class="soluk">Bir senaryo seç. Okuyup bağlamdan yararlanarak sorulara <b>kendi cümlelerinle</b> yaz. Bitirince örnek cevaplara ve ölçütlere bakıp kendini puanla. Gerçek sınavda her senaryo 100 puandır; sorular tam, kısmi ve sıfır puan ölçütleriyle değerlendirilir.</div></section>
 ${window.YZ.map(s=>{const r=Y()[s.id];return`<button class="bzc" style="--c:${s.renk}" data-i="${s.id}"><div class="soluk mono">SENARYO ${s.no||s.id.slice(1)} · ${s.q.length} SORU · 100 PUAN</div><h3>${s.baslik}</h3><span class="soluk">${s.tema}</span><div>${[...new Set(s.q.map(q=>q.k))].map(k=>`<span class="bzr">${k}</span>`).join("")}</div><div class="soluk">${r&&r.pt!=null?"✓ Son puanın: <b>"+r.pt+"/100</b>":"Yapılmadı"}</div></button>`}).join("")}
 <section class="kart"><b>📄 PDF olarak al</b><div class="soluk">Öğrenciye göndermek için öğrenci kâğıdı, kendin için puanlama anahtarı.</div><div class="sat"><button class="btn mini" id="po">Öğrenci kâğıtları (${window.YZ.length})</button><button class="btn mini" id="pa">Öğretmen anahtarı (${window.YZ.length})</button></div></section>
 <div class="not"><b>Taslak sürüm.</b> ${KODF()} Sınavda kullanmadan önce bir alan öğretmeni içeriği, grafik değerlerini ve puanlama ölçütlerini kontrol etmelidir.</div>`;
 $("#geri").onclick=ana;$("#po").onclick=()=>pdf("ogrenci","*");$("#pa").onclick=()=>pdf("anahtar","*");
 E.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>giris(b.dataset.i))}

function giris(id){css();const s=V(id);yukari();
 E.innerHTML=`<button class="btn sol" id="geri">← Paket</button><h1 class="bsl">${s.baslik}</h1><div class="soluk mono">SENARYO ${s.no||id.slice(1)} · ${s.q.length} SORU · 100 PUAN</div>
 <div class="gor"><div class="b">Senden istenen</div></div>
 <section class="kart" style="--c:${s.renk}"><div>${s.giris}</div><ol style="margin:4px 0 0 18px;padding:0;line-height:1.6"><li>Her soruda önce <b>bağlamı</b> (metin, tablo, grafik) dikkatle oku.</li><li>Soruyu istenen şekilde, <b>gerekçelerinle ve kendi cümlelerinle</b> yanıtla.</li><li>Bitirince anahtara bakıp her ölçütü işaretleyerek kendini puanla.</li></ol></section>
 <button class="btn ana" id="bas1" style="background:${s.renk};border-color:${s.renk};color:#fff">▶ Başla</button><button class="btn" id="pf">📄 Bu yazılıyı PDF yap (öğrenci kâğıdı)</button>`;
 $("#geri").onclick=liste;$("#bas1").onclick=()=>cevap(id);$("#pf").onclick=()=>pdf("ogrenci",id)}

function soruHTML(s,q,i,cevapAlani){return`<section class="bzq" style="--c:${s.renk}"><div class="sat"><b>SORU ${i+1}</b><span class="bzr">${q.k} · ${q.b}</span></div><div class="ctx">${q.c}</div>${q.a.map((a,j)=>`<div><div class="bzs">${no(i,j)}. ${a.s}<span class="bzp">${a.p}p</span></div>${cevapAlani?`<textarea data-n="${no(i,j)}" placeholder="Cevabını buraya yaz…">${esc(K(s.id).a[no(i,j)])}</textarea>`:""}</div>`).join("")}</section>`}

function cevap(id){css();const s=V(id),r=K(id);yukari();
 E.innerHTML=`<button class="btn sol" id="geri">← Çıkış</button><h1 class="bsl">${s.baslik}</h1>${s.q.map((q,i)=>soruHTML(s,q,i,true)).join("")}<button class="btn ana" id="bit" style="background:${s.renk};border-color:${s.renk};color:#fff">Bitir → Cevap anahtarı ve puanlama</button>`;
 let tm=null;E.querySelectorAll("textarea").forEach(t=>t.oninput=()=>{r.a[t.dataset.n]=t.value;clearTimeout(tm);tm=setTimeout(kaydet,500)});
 $("#geri").onclick=()=>{kaydet();liste()};$("#bit").onclick=()=>{kaydet();isaret(id);anahtar(id)}}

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

function kagit(s){const n=s.no||s.id.slice(1);
 return`<div class="bzs2"><h1>${CF().sinif}. SINIF ${CF().ders} · 1. DÖNEM 2. YAZILI</h1><div style="text-align:center">Senaryo ${n}: ${s.baslik}</div><div class="hd"><span>Adı Soyadı: ..............................</span><span>Sınıfı/No: ..........</span><span>Süre: 40 dk</span><span>Puan: ......... / 100</span></div>
 ${s.q.map((q,i)=>`<div class="q"><b>${i+1}.</b> <small>(${q.k})</small><div class="tm">${q.c}</div>${q.a.map((a,j)=>`<div style="margin-top:6px"><b>${no(i,j)}.</b> ${a.s} <b>(${a.p} puan)</b></div>${Array.from({length:Math.max(3,Math.round(a.p/2))},()=>`<div class="ln"></div>`).join("")}`).join("")}</div>`).join("")}
 <table><tr>${s.q.flatMap((q,i)=>q.a.map((a,j)=>`<th>${no(i,j)}</th>`)).join("")}<th>TOPLAM</th></tr><tr>${s.q.flatMap(q=>q.a.map(a=>`<td>${a.p}</td>`)).join("")}<td>100</td></tr></table></div>`}
function ogrt(s){return`<div class="bzs2"><h1>ÖĞRETMEN ANAHTARI · Senaryo ${s.no||s.id.slice(1)}: ${s.baslik}</h1><div class="tm">${KODF()} Sınavda kullanmadan önce alan öğretmeni kontrol etmelidir. Her alt soruda ölçütler toplamı tam puandır; ölçütlerin bir kısmı karşılanırsa kısmi puan verilir; cevap yoksa veya tamamen yanlışsa 0 puan.</div>
 ${s.q.map((q,i)=>`<div class="q"><b>${i+1}.</b> ${q.k} · ${q.b} (${q.p} puan)${q.a.map((a,j)=>`<div style="margin:6px 0"><b>${no(i,j)}.</b> ${a.s} <b>(${a.p}p)</b><ul style="margin:3px 0 3px 18px;padding:0">${a.kr.map(k=>`<li>${k[0]} — <b>${k[1]} p</b></li>`).join("")}</ul><div class="tm"><b>Örnek yanıt:</b> ${a.o}</div></div>`).join("")}</div>`).join("")}</div>`}
function pdf(mod,hangi){css();const sel=hangi==="*"?window.YZ:window.YZ.filter(x=>x.id===hangi);
 const old=document.getElementById("bzp");if(old)old.remove();
 document.body.insertAdjacentHTML("beforeend",`<div id="bzp"><div class="pbar"><button id="bzr" style="background:#F0B032">🖨 Yazdır</button><button id="bzd" style="background:#fff">📥 PDF kaydet</button><button id="bzx" style="background:#fff">Kapat</button></div>${sel.map(mod==="anahtar"?ogrt:kagit).join("")}</div>`);
 $("#bzx").onclick=()=>document.getElementById("bzp").remove();$("#bzr").onclick=()=>window.mdYazdir();$("#bzd").onclick=()=>window.mdPdf(document.getElementById("bzp"),"Metin-Dedektifi-yazili.pdf")}

const _ana=window.ana;
window.ana=function(){_ana();css();
 const b=[...E.querySelectorAll(".sinifk")].pop();if(!b)return;
 const sets=(window.YZSET||[]).slice();if(window.YZ&&window.YZCFG)sets.unshift({cfg:window.YZCFG,list:window.YZ});
 let at=b;sets.forEach((st,k)=>{at.insertAdjacentHTML("afterend",`<button class="bzc" id="bzgit${k?k:""}" style="--c:#2E7A52"><div class="soluk mono">YAZILIYA HAZIRLIK</div><h3>📝 ${st.cfg.sinif}. Sınıf · 1. Dönem 2. Yazılı Paketi</h3><span class="soluk">${st.cfg.sinif}. sınıf · ${st.list.length} senaryo · MEB biçiminde açık uçlu sorular · PDF olarak da alınabilir</span></button>`);at=$("#bzgit"+(k?k:""));at.onclick=()=>{window.YZ=st.list;window.YZCFG=st.cfg;liste()}})};

/* ödev bağlantısı: index.html#odev=<senaryo> ya da #odev=*<sınıf> */
const mh=(location.hash||"").match(/^#odev=(.+)$/);
if(mh){const v=decodeURIComponent(mh[1]),sets0=(window.YZSET||[]).slice();if(window.YZ&&window.YZCFG)sets0.unshift({cfg:window.YZCFG,list:window.YZ});
 setTimeout(()=>{try{if(v[0]==="*"){const st=sets0.find(x=>x.cfg.sinif===+v.slice(1));if(st){window.YZ=st.list;window.YZCFG=st.cfg;liste()}}
  else{const st=sets0.find(x=>x.list.some(y=>y.id===v));if(st){window.YZ=st.list;window.YZCFG=st.cfg;css();bas(true);giris(v)}}}catch(e){}},400)}
}
window.YZINIT=init;
})();
