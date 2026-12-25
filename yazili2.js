/* ===== 1. DÖNEM 2. YAZILI PAKETİ (MEB biçimi: açık uçlu + puanlama anahtarı + PDF) =====
   İçerik Claude tarafından hazırlanmıştır; alan öğretmeni doğrulamalıdır. */
(function(){
const V=()=>window.YAZ2||[],G=g=>V().filter(x=>x.sinif===g);
const grp=v=>v.grup||v.id;
const lab=v=>{const L=G(v.sinif),gs=[];L.forEach(x=>{if(!gs.includes(grp(x)))gs.push(grp(x))});const n=gs.indexOf(grp(v))+1,m=L.filter(x=>grp(x)===grp(v)).length>1;return n+". Senaryo"+(m?" · "+(v.var||"A")+" Grubu":"")};
const E=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const NZ=["Şiir","Ninni","Gazel","Kaside","Koşma","Koşuk","Türkü","Saf Şiir"];
const RM=["I","II","III"];
const st=()=>{S.yz2=S.yz2||{};return S.yz2};
const kayit=id=>{const s=st();return s[id]=s[id]||{a:[],y:"",k:{}}};
const kel=t=>(String(t||"").trim().match(/\S+/g)||[]).length;
const metinlerHTML=v=>v.metinler.map((m,i)=>{const sat=m.tur==="Karagöz"||NZ.includes(m.tur)||m.tur==="Mektup"||m.tur==="Dilekçe"?m.satir.map(E).join("<br>"):m.satir.map(x=>"<p style='margin:4px 0'>"+E(x)+"</p>").join("");
 return `<div class="y2m"><div class="y2mh"><b>${RM[i]}. METİN</b> · ${E(m.tur)} · <i>${E(v.tema[m.tema]||"")}</i></div><div class="y2mt"><b>${E(m.baslik)}</b><br>${sat}</div></div>`}).join("");
const CSS=`<style id="y2css">.y2m{background:#fffaf0;border:2px solid #e8d9b5;border-radius:14px;padding:10px 12px;margin:8px 0}.y2mh{font-size:13px;color:#8a5a00;margin-bottom:4px}.y2mt{line-height:1.6;font-size:16px}
.y2t{display:inline-block;font-size:12px;border-radius:99px;padding:2px 9px;margin:0 4px 4px 0;background:#e9eefa;color:#1b2f66}.y2t.p{background:#fde7c8;color:#7a4a00}.y2t.b{background:#e0f3e6;color:#1c6b36}
.y2c{border-left:6px solid var(--c,#7a2b4a);background:#fff;border-radius:14px;padding:12px;margin:10px 0;box-shadow:0 1px 4px #0001}
.y2c textarea{width:100%;box-sizing:border-box;min-height:90px;border:2px solid #d8d2c4;border-radius:10px;padding:8px;font:inherit;background:#fffef9}
.y2k{display:flex;gap:8px;align-items:flex-start;margin:6px 0;font-size:15px}.y2k input{width:22px;height:22px;flex:none;margin-top:2px}.y2o{background:#e9f7ee;border-radius:10px;padding:8px;margin-top:6px;font-size:15px}.y2a{background:#f3f0e8;border-radius:10px;padding:8px;margin:6px 0;white-space:pre-wrap;font-size:15px}
.y2top{position:sticky;top:50px;z-index:5;background:#fff8e1;border:2px solid #e0a100;border-radius:12px;padding:8px 12px;font-weight:700;margin:8px 0}
.y2cd{border-radius:16px;padding:14px;margin:10px 0;cursor:pointer;background:linear-gradient(120deg,#fbeaf0,#fdf6e3);border:2px solid #e6c9d4}
#y2p{position:fixed;inset:0;background:#fff;z-index:9999;overflow:auto;color:#111}#y2p .pbar{position:sticky;top:0;background:#7a2b4a;padding:calc(env(safe-area-inset-top,0px) + 34px) 8px 10px;display:flex;gap:8px;z-index:2}#y2p .pbar button{padding:10px 14px;border-radius:10px;border:0;font-weight:700;font-size:15px}
.y2s{font-family:Georgia,serif;font-size:11.5pt;max-width:780px;margin:0 auto;padding:18px;page-break-after:always}.y2s h1{font-size:15pt;margin:0 0 4px;text-align:center}.y2s .hd{border:1.5px solid #333;padding:6px 10px;margin:8px 0;display:flex;flex-wrap:wrap;gap:6px 24px;font-size:10.5pt}
.y2s .q{margin:12px 0;page-break-inside:avoid}.y2s .ln{border-bottom:1px dotted #555;height:22px}.y2s table{border-collapse:collapse;width:100%;margin:8px 0}.y2s td,.y2s th{border:1px solid #333;padding:4px 6px;font-size:10.5pt;text-align:left;vertical-align:top}.y2s .tm{background:#f6f1e6;border:1px solid #bbb;padding:6px 10px;margin:6px 0;line-height:1.5}
@media print{body>*:not(#y2p){display:none!important}#y2p{position:static;overflow:visible}#y2p .pbar{display:none}.y2s{padding:0;max-width:none}@page{size:A4;margin:14mm}}</style>`;
function css(){if(!document.getElementById("y2css"))document.head.insertAdjacentHTML("beforeend",CSS)}
const don=()=>{try{return window.yazili()}catch(e){return window.sinifHome()}};
const sk=id=>S.done["z|"+id];

/* ---------- Liste ---------- */
function yaz2Liste(){css();const L=G(S.sinif);S._nav="yazili";
 app.innerHTML=`<button class="btn ghost" id="geri">← Yazılıya Hazırlık</button><div class="card"><h2 style="margin:0">📝 1. Dönem 2. Yazılı Paketi</h2><div class="muted">${S.sinif}. sınıf · gerçek sınav biçiminde, her biri <b>100 puanlık</b> ${L.length} yazılı.</div>
 <div class="fb" style="margin-top:8px"><b>Ne yapacaksın?</b><br>1) Bir yazılı seç. 2) Metni oku, soruları kendi cümlelerinle yaz. 3) “Bitirdim” de; örnek cevaplar ve puanlama anahtarı açılır, kendini puanla. 4) İstersen kâğıdını PDF olarak al.</div></div>`+
 (L.length?L.map((v,i)=>{const d=sk(v.id);return`<div class="y2cd" data-i="${v.id}" style="--c:hsl(${340+i*25},40%,38%)"><div class="row"><span style="font-size:28px">📄</span><div style="flex:1"><b>${lab(v)} · ${E(v.baslik)}</b><div class="muted">${v.sorular.length+1} soru · 100 puan · ${E(Object.values(v.tema).join(" + "))}</div></div>${d!==undefined?`<span class="tag g">✔ ${d}/100</span>`:""}</div></div>`}).join(""):`<div class="card muted">Bu sınıf düzeyi için paket yok.</div>`)+
 (L.length?`<div class="row" style="margin-top:8px"><button class="btn ghost" id="pk">📄 Tüm paketi PDF yap</button></div>`:"");
 $("#geri").onclick=don;app.querySelectorAll("[data-i]").forEach(e=>e.onclick=()=>yaz2Giris(e.dataset.i));const pk=$("#pk");if(pk)pk.onclick=()=>yaz2PDF(S.sinif,"ogrenci","*");toTop()}

/* ---------- Giriş ekranı (ne yapılacak + Başla) ---------- */
function yaz2Giris(id){css();const v=V().find(x=>x.id===id);S.sinif=v.sinif;
 app.innerHTML=`<button class="btn ghost" id="geri">← Paket</button><div class="card"><h2 style="margin:0">📄 ${E(v.baslik)}</h2><div class="muted">${v.sinif}. sınıf · 1. Dönem 2. Yazılı · ${v.sorular.length+1} soru · 100 puan</div>
 <div class="fb" style="margin:10px 0"><b>Senden istenen:</b><br>• Önce metinleri dikkatle oku.<br>• Soruları <b>kendi cümlelerinle</b> yaz; süre sınırı yok ama sınav gibi 40 dakikada bitirmeyi dene.<br>• Son soru bir <b>yazma</b> sorusudur ve yönergeye uymalısın.<br>• Bitirince örnek cevapları ve puanlama anahtarını görüp kendini puanlayacaksın.</div>
 <div class="muted">Durum: ${E(v.durum)}</div></div>
 <button class="btn gold" id="bas" style="width:100%;font-size:18px">▶ Başla</button>
 <div class="row" style="margin-top:8px">${v.test.length?`<button class="btn ghost" id="ht">⚡ Hızlı test (çoktan seçmeli)</button>`:""}<button class="btn ghost" id="pf">📄 Öğrenci kâğıdı (PDF)</button></div>`;
 $("#geri").onclick=yaz2Liste;$("#bas").onclick=()=>yaz2Cevap(id);const h=$("#ht");if(h)h.onclick=()=>yaz2Test(id);$("#pf").onclick=()=>yaz2PDF(v.sinif,"ogrenci",id);toTop()}

/* ---------- Cevaplama ---------- */
function yaz2Cevap(id){css();const v=V().find(x=>x.id===id),r=kayit(id);let tm=null;const sv=()=>{clearTimeout(tm);tm=setTimeout(save,600)};
 app.innerHTML=`<button class="btn ghost" id="geri">← Çıkış</button><h2 style="margin:6px 0">📝 ${E(v.baslik)}</h2><div class="card">${metinlerHTML(v)}</div>`+
 v.sorular.map((q,i)=>`<div class="y2c"><div><span class="y2t">Soru ${q.no}</span><span class="y2t">${q.kod}</span><span class="y2t">${RM[q.m]}. metin</span><span class="y2t p">${q.puan} puan</span></div><b>${E(q.soru)}</b><textarea id="a${i}" placeholder="Cevabını buraya yaz…">${E(r.a[i]||"")}</textarea></div>`).join("")+
 `<div class="y2c" style="--c:#2e6b4f"><div><span class="y2t">Soru ${v.yaz.no}</span><span class="y2t">${v.yaz.kod}</span><span class="y2t p">${v.yaz.puan} puan</span><span class="y2t b">${E(v.yaz.kelime)} kelime</span></div><b>${E(v.yaz.gorev).replace(/\n/g,"<br>")}</b><div style="margin:6px 0"><b>Yönerge:</b><ul style="margin:4px 0">${v.yaz.yonerge.map(x=>"<li>"+E(x)+"</li>").join("")}</ul></div><textarea id="ay" style="min-height:200px" placeholder="Yazını buraya yaz…">${E(r.y||"")}</textarea><div class="muted" id="kc">${kel(r.y)} kelime</div></div>
 <button class="btn gold" id="bit" style="width:100%">✔ Bitirdim — örnek cevapları gör</button>`;
 $("#geri").onclick=()=>{save();yaz2Giris(id)};
 v.sorular.forEach((q,i)=>$("#a"+i).oninput=e=>{r.a[i]=e.target.value;sv()});
 $("#ay").oninput=e=>{r.y=e.target.value;$("#kc").textContent=kel(r.y)+" kelime";sv()};
 $("#bit").onclick=()=>{save();yaz2Anahtar(id)};toTop()}

/* ---------- Anahtar + öz değerlendirme ---------- */
function yaz2Anahtar(id){css();const v=V().find(x=>x.id===id),r=kayit(id);
 const blok=(q,i,yaz)=>{const ans=yaz?r.y:r.a[i];return`<div class="y2c" style="--c:${yaz?"#2e6b4f":"#7a2b4a"}"><div><span class="y2t">Soru ${q.no}</span><span class="y2t">${q.kod}</span><span class="y2t p">${q.puan} puan</span></div><b>${E(yaz?q.gorev:q.soru).replace(/\n/g,"<br>")}</b><div class="muted" style="margin-top:6px">Senin cevabın:</div><div class="y2a">${ans&&ans.trim()?E(ans):"(boş bırakıldı)"}</div><div class="muted">Ölçütleri karşılıyorsan işaretle:</div>${q.kriter.map((k,j)=>`<label class="y2k"><input type="checkbox" data-k="${yaz?"y":i}_${j}" data-p="${k[1]}" ${r.k[(yaz?"y":i)+"_"+j]?"checked":""}><span>${E(k[0])} <b>(${k[1]} p)</b></span></label>`).join("")}<div class="y2o"><b>Örnek cevap:</b> ${E(q.ornek)}</div></div>`};
 app.innerHTML=`<button class="btn ghost" id="geri">← Cevaplarıma dön</button><h2 style="margin:6px 0">✅ Puanlama anahtarı</h2><div class="muted">Cevabını örnek cevapla karşılaştır. Ölçütün bir kısmını karşıladıysan yalnız o ölçütü işaretle (kısmi puan). Metni özetlemek, konu dışı yazmak ya da boş bırakmak 0 puandır.</div><div class="y2top">Toplam: <span id="top">0</span> / 100</div>`+
 v.sorular.map((q,i)=>blok(q,i,false)).join("")+blok(v.yaz,0,true)+`<button class="btn gold" id="ks" style="width:100%">💾 Puanımı kaydet</button>`;
 const hes=()=>{let t=0;app.querySelectorAll("[data-k]").forEach(c=>{const on=c.checked;r.k[c.dataset.k]=on?1:0;if(on)t+=+c.dataset.p});$("#top").textContent=t;return t};
 app.querySelectorAll("[data-k]").forEach(c=>c.onchange=()=>{hes();save()});hes();
 $("#geri").onclick=()=>yaz2Cevap(id);
 $("#ks").onclick=()=>{const t=hes();save();award("z|"+id,t);bitis({pt:t,max:100,back:yaz2Liste,backLabel:"Pakete dön",again:()=>yaz2Giris(id),extra:`<div class="muted">Bu puan senin kendi değerlendirmendir; öğretmenin kâğıdını ayrıca inceleyebilir.</div>`})};toTop()}

/* ---------- Hızlı test (çoktan seçmeli) ---------- */
function yaz2Test(id){css();const v=V().find(x=>x.id===id);
 const items=v.test.map(t=>({q:t.q,o:opts(t.o),why:t.why,tag:"Hızlı test · "+(t.k==="4.3"?"kural uygulama":"anlam/çözümleme")}));
 runMC({back:()=>yaz2Giris(id),title:"⚡ "+v.baslik,cls:"s-kisa",items,textHTML:()=>metinlerHTML(v),cb:(pt,max)=>{award("zt|"+id,pt);bitis({pt,max,back:()=>yaz2Giris(id),backLabel:"Yazılıya dön",again:()=>yaz2Test(id)})}})}

/* ---------- PDF ---------- */
function satir(n){return Array.from({length:n},()=>'<div class="ln"></div>').join("")}
function ogrKagit(v,i){return`<div class="y2s"><h1>${v.sinif}. SINIF TÜRK DİLİ VE EDEBİYATI · 1. DÖNEM 2. YAZILI</h1><div style="text-align:center;font-size:10.5pt">${E(v.baslik)} (${lab(v)})</div>
 <div class="hd"><span>Adı Soyadı: ____________________</span><span>Sınıfı/No: ________</span><span>Tarih: ____/____/______</span><span>Puan: ______ / 100</span></div>
 ${v.metinler.map((m,k)=>`<div class="tm"><b>${RM[k]}. METİN</b> · ${E(m.tur)}<br><b>${E(m.baslik)}</b><br>${(NZ.includes(m.tur)||m.tur==="Karagöz"||m.tur==="Mektup"||m.tur==="Dilekçe")?m.satir.map(E).join("<br>"):m.satir.map(E).join(" ")}</div>`).join("")}
 ${v.sorular.map(q=>`<div class="q"><b>${q.no}. (${q.puan} puan) ${E(q.soru)}</b>${satir(Math.max(3,Math.ceil(q.puan/3)))}</div>`).join("")}
 <div class="q"><b>${v.yaz.no}. (${v.yaz.puan} puan) ${E(v.yaz.gorev).replace(/\n/g,"<br>")}</b><div style="margin:4px 0 4px 14px"><i>Yönerge:</i><br>${v.yaz.yonerge.map((x,j)=>(j+1)+". "+E(x)).join("<br>")}</div>${satir(12)}</div>
 <table><tr>${v.sorular.map(q=>"<th>"+q.no+"</th>").join("")}<th>${v.yaz.no}</th><th>TOPLAM</th></tr><tr>${v.sorular.map(q=>"<td>/ "+q.puan+"</td>").join("")}<td>/ ${v.yaz.puan}</td><td>/ 100</td></tr></table><div style="font-size:9pt;color:#555">Başarılar dilerim.</div></div>`}
function ogrtAnahtar(v,i){const tab=`<table><tr>${v.sorular.map(q=>"<th>"+q.no+"</th>").join("")}<th>${v.yaz.no}</th><th>TOPLAM</th></tr><tr>${v.sorular.map(q=>"<td>"+q.puan+"</td>").join("")}<td>${v.yaz.puan}</td><td>100</td></tr></table>`;
 const b=(q,yaz)=>`<div class="q"><b>${q.no}. Soru (${q.puan} puan)</b> · ${q.kod} · ${E(q.beceri)}<br>${E(yaz?q.gorev:q.soru).replace(/\n/g,"<br>")}<table><tr><th>Ölçüt (tam puan)</th><th style="width:60px">Puan</th></tr>${q.kriter.map(k=>`<tr><td>${E(k[0])}</td><td>${k[1]}</td></tr>`).join("")}</table><div style="font-size:10pt"><b>Kısmi puan:</b> Ölçütlerden karşılananların puanları toplanır. <b>Sıfır puan:</b> Hiçbir ölçütü karşılamayan, yalnızca metni özetleyen, konu dışı kalan ya da boş bırakılan cevaplar.</div><div style="font-size:10.5pt;margin-top:3px"><b>Örnek doğru cevap:</b> ${E(q.ornek)}</div></div>`;
 return`<div class="y2s"><h1>ÖĞRETMEN ANAHTARI · ${v.sinif}. Sınıf TDE · 1. Dönem 2. Yazılı</h1><div style="text-align:center;font-size:10.5pt">${E(v.baslik)} (${lab(v)})</div><div style="font-size:9.5pt;margin:6px 0">Puanlama tablosu</div>${tab}${v.sorular.map(q=>b(q,false)).join("")}${b(v.yaz,true)}<div style="font-size:9pt;color:#555">Bu içerik Claude tarafından hazırlanmıştır; kullanmadan önce alan öğretmeni doğrulamalıdır.</div></div>`}
function yaz2PDF(g,mod,hangi){css();const L=G(g),sel=hangi==="*"||!hangi?L:L.filter(x=>x.id===hangi);
 const body=sel.map(v=>{const i=L.indexOf(v);return mod==="anahtar"?ogrtAnahtar(v,i):ogrKagit(v,i)}).join("");
 const old=document.getElementById("y2p");if(old)old.remove();
 document.body.insertAdjacentHTML("beforeend",`<div id="y2p"><div class="pbar"><button id="y2pr" style="background:#e0a100">🖨 Yazdır</button><button id="y2pd" style="background:#fff">📥 PDF kaydet</button><button id="y2x" style="background:#fff">Kapat</button></div>${body||"<p style='padding:20px'>İçerik yok.</p>"}</div>`);
 $("#y2x").onclick=()=>document.getElementById("y2p").remove();$("#y2pr").onclick=()=>window.mdYazdir();$("#y2pd").onclick=()=>window.mdPdf(document.getElementById("y2p"),"Metin-Dedektifi-yazili.pdf")}

window.yaz2Liste=yaz2Liste;window.yaz2Cevap=yaz2Cevap;window.yaz2Anahtar=yaz2Anahtar;window.yaz2Test=yaz2Test;window.yaz2Giris=yaz2Giris;window.yaz2PDF=yaz2PDF;window.yaz2Var=g=>new Set(G(g).map(grp)).size;
})();
