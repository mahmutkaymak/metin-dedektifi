/* Biyoloji Dedektifi · animasyonlu anlatım. Videolar: video/*.mp4 */
const VID=[
{
"id": "hucre",
"kaz": "9.2.1",
"b": "Animasyon: Hücre ve organeller",
"m": "Çekirdek hücreyi yönetir. Ribozomlar protein üretir, endoplazmik retikulum taşır, golgi aygıtı paketleyip dışarı gönderir. Mitokondri besinden ATP üretir, lizozom yıpranmış parçaları sindirir. Bitki hücresinde ayrıca hücre duvarı, kloroplast ve büyük koful bulunur.",
"k": "Organeller hücrede iş bölümü yapar.",
"steps": [
[
0,
6.5,
"Hücre, canlının yapı ve görev birimidir; organeller hücrede iş bölümü yapar."
],
[
6.5,
13,
"Protein yolu: ribozom üretir, endoplazmik retikulum taşır, golgi paketleyip dışarı gönderir."
],
[
13,
19.5,
"Mitokondri besinden ATP enerjisi üretir; lizozom ise yıpranmış parçaları sindirir."
],
[
19.5,
28.5,
"Bitki hücresinde ayrıca hücre duvarı, kloroplast ve büyük koful bulunur."
]
],
"q": [
{
"q": "Hücrenin enerji üreten organeli hangisidir?",
"o": [
"Mitokondri",
"Golgi aygıtı",
"Lizozom",
"Ribozom"
],
"w": "Mitokondri besinlerdeki enerjiyi ATP'ye çevirir."
},
{
"q": "Aşağıdakilerden hangisi yalnızca bitki hücresinde bulunur?",
"o": [
"Kloroplast",
"Mitokondri",
"Ribozom",
"Çekirdek"
],
"w": "Fotosentez yapan kloroplast hayvan hücresinde yoktur."
}
]
},
{
"id": "hucresel-solunum",
"kaz": "10.1.7",
"b": "Animasyon: Hücresel solunum",
"m": "Hücresel solunumda glikozdan ATP elde edilir. Glikoliz sitoplazmada gerçekleşir ve az miktarda ATP kazandırır. Oksijen varsa piruvat mitokondriye girer; çok daha fazla ATP, CO₂ ve su oluşur. Oksijen yoksa fermantasyon olur ve ATP az çıkar.",
"k": "Oksijenli solunum, fermantasyondan çok daha fazla ATP verir.",
"steps": [
[
0,
6,
"Hücresel solunumda besindeki glikozdan hücrenin enerji parası olan ATP elde edilir."
],
[
6,
13,
"Glikoliz sitoplazmada gerçekleşir: glikoz piruvata yıkılır ve az miktarda ATP kazanılır."
],
[
13,
21,
"Oksijen varsa piruvat mitokondriye girer; çok daha fazla ATP, CO₂ ve su oluşur."
],
[
21,
27.5,
"Oksijen yoksa fermantasyon olur: ATP az çıkar, ürün laktik asit veya alkoldür."
]
],
"q": [
{
"q": "Glikoliz hücrenin neresinde gerçekleşir?",
"o": [
"Sitoplazmada",
"Mitokondride",
"Çekirdekte",
"Golgi aygıtında"
],
"w": "Glikoliz oksijene ihtiyaç duymaz ve sitoplazmada gerçekleşir."
},
{
"q": "Oksijenli solunumun son ürünleri hangileridir?",
"o": [
"CO₂, su ve ATP",
"Laktik asit ve ATP",
"Alkol ve CO₂",
"Glikoz ve oksijen"
],
"w": "Oksijenli solunumda glikoz tamamen yıkılır."
}
]
},
{
"id": "sindirim",
"kaz": "10.1.6",
"b": "Animasyon: İnsanda sindirim",
"m": "Sindirim ağızda çiğneme ve tükürük amilaziyle başlar. Midede asit ve pepsin proteinleri parçalamaya başlar. İnce bağırsakta safra yağları emülsiyona çevirir, pankreas enzimleri besinleri son birimlerine ayırır. Besinler ince bağırsak villuslarından kana geçer; kalın bağırsak suyu emer.",
"k": "Sindirim ağızda başlar, emilim ince bağırsakta olur.",
"steps": [
[
0,
6,
"Sindirim ağızda başlar: çiğneme parçalar, tükürükteki amilaz nişastayı yıkmaya başlar."
],
[
6,
12,
"Mide: asitli ortamda pepsin proteinleri parçalamaya başlar."
],
[
12,
20,
"İnce bağırsakta safra yağları, pankreas enzimleri tüm besinleri son birimlerine ayırır."
],
[
20,
28.5,
"Besinler ince bağırsak villuslarından kana geçer; kalın bağırsak suyu emer."
]
],
"q": [
{
"q": "Besinlerin büyük kısmı nerede emilir?",
"o": [
"İnce bağırsakta",
"Midede",
"Yemek borusunda",
"Ağızda"
],
"w": "Villuslar emilim yüzeyini genişletir."
},
{
"q": "Midede proteinleri parçalamaya başlayan enzim hangisidir?",
"o": [
"Pepsin",
"Amilaz",
"Safra",
"Lipaz"
],
"w": "Pepsin, asitli ortamda proteinlere etki eder."
}
]
},
{
"id": "enerji-akisi",
"kaz": "10.2.3",
"b": "Animasyon: Ekosistemde enerji akışı",
"m": "Ekosistemde enerjinin kaynağı Güneş'tir. Üreticiler ışık enerjisini besine çevirir; enerji besin zinciri boyunca aktarılır. Her basamakta enerjinin büyük kısmı solunumla ve ısı olarak kaybolur, yaklaşık %10'u bir sonraki basamağa geçer.",
"k": "Enerji akar, madde döner; her basamakta yaklaşık %10 aktarılır.",
"steps": [
[
0,
6,
"Ekosistemde enerjinin kaynağı Güneş'tir; üreticiler ışık enerjisini besine çevirir."
],
[
6,
12,
"Enerji üreticiden otçula, otçuldan etçile besin zinciri boyunca aktarılır."
],
[
12,
19,
"Her basamakta enerjinin büyük kısmı solunumla ve ısı olarak kaybolur; yaklaşık %10'u aktarılır."
],
[
19,
26.5,
"Bu yüzden zincir kısadır, üst basamaklarda canlı sayısı azdır; ayrıştırıcılar maddeyi geri kazandırır."
]
],
"q": [
{
"q": "Besin zincirinde bir basamaktan diğerine yaklaşık ne kadar enerji aktarılır?",
"o": [
"Yaklaşık %10",
"Yaklaşık %90",
"Yaklaşık %50",
"Yaklaşık %100"
],
"w": "Enerjinin çoğu solunum ve ısı olarak kaybolur."
},
{
"q": "Besin zincirleri neden uzun olmaz?",
"o": [
"Her basamakta enerji kaybolur",
"Üreticiler çok azdır",
"Güneş ışığı yetmez",
"Ayrıştırıcılar enerji harcar"
],
"w": "Üst basamaklara az enerji ulaşır."
}
]
},
{
"id": "refleks",
"kaz": "11.1.8",
"b": "Animasyon: Refleks yayı",
"m": "Refleks, uyarana verilen hızlı ve istemsiz tepkidir. Reseptör uyarıyı alır, duyu nöronu omuriliğe iletir, ara nöron motor nörona aktarır, motor nöron efektörü çalıştırır. Bilgi aynı anda beyne de gider; acıyı bu yüzden sonra fark ederiz.",
"k": "Reseptör → duyu nöronu → ara nöron → motor nöron → efektör.",
"steps": [
[
0,
6,
"Refleks, uyarana bilinçli karar verilmeden verilen hızlı ve istemsiz tepkidir."
],
[
6,
13,
"Reseptör uyarıyı alır, duyu nöronu omuriliğe, ara nöron motor nörona iletir."
],
[
13,
19,
"Motor nöron efektöre (kasa) ulaşır ve el geri çekilir; yol refleks yayıdır."
],
[
19,
24.5,
"Bilgi aynı anda beyne de gider; acıyı ancak sonra fark ederiz."
]
],
"q": [
{
"q": "Refleks yayında uyarıyı omuriliğe götüren nöron hangisidir?",
"o": [
"Duyu nöronu",
"Motor nöron",
"Efektör",
"Reseptör"
],
"w": "Duyu nöronu bilgiyi merkezî sinir sistemine taşır."
},
{
"q": "Reflekslerin çoğu neden hızlıdır?",
"o": [
"Yol omurilikten geçer, karar için beyin beklenmez",
"Beyin her adımı kontrol eder",
"Kaslar çok güçlüdür",
"Hormonlar iletir"
],
"w": "Kısa yol sayesinde tepki gecikmeden gerçekleşir."
}
]
},
{
"id": "dolasim",
"kaz": "11.2.6",
"b": "Animasyon: Kalp ve kan dolaşımı",
"m": "Kalp dört odacıklıdır. Sağ karıncık oksijensiz kanı akciğere gönderir (küçük dolaşım); kan orada oksijen alır ve sol kulakçığa döner. Sol karıncık oksijenli kanı aortla tüm vücuda pompalar (büyük dolaşım); oksijeni azalan kan sağ kulakçığa döner.",
"k": "Küçük dolaşım akciğerde, büyük dolaşım vücutta gerçekleşir.",
"steps": [
[
0,
6,
"Kalp dört odacıklı bir pompadır: üstte kulakçıklar, altta karıncıklar bulunur."
],
[
6,
13,
"Küçük dolaşım: sağ karıncık, kanı akciğere gönderir; kan orada oksijen alır."
],
[
13,
21,
"Büyük dolaşım: sol karıncık oksijenli kanı aort ile tüm vücuda pompalar."
],
[
21,
28.5,
"Oksijeni azalmış kan ana toplardamarlarla sağ kulakçığa döner; döngü sürer."
]
],
"q": [
{
"q": "Oksijenli kanı vücuda pompalayan odacık hangisidir?",
"o": [
"Sol karıncık",
"Sağ karıncık",
"Sol kulakçık",
"Sağ kulakçık"
],
"w": "Sol karıncık, aorta oksijenli kanı gönderir."
},
{
"q": "Küçük dolaşımda kan nereden nereye gider?",
"o": [
"Kalpten akciğere, akciğerden kalbe",
"Kalpten vücuda, vücuttan kalbe",
"Akciğerden vücuda",
"Vücuttan akciğere"
],
"w": "Kan akciğerde oksijen yüklenir."
}
]
},
{
"id": "geri-bildirim",
"kaz": "11.2.3",
"b": "Animasyon: Negatif geri bildirim ve kan şekeri",
"m": "Negatif geri bildirim, değişimi tersine çevirerek değeri normal düzeyde tutar. Kan şekeri artınca pankreas insülin salgılar ve şeker düşer; kan şekeri azalınca glukagon salgılanır ve şeker yükselir.",
"k": "Sapma, tersi yönde tepkiyle düzeltilir.",
"steps": [
[
0,
6,
"Negatif geri bildirim, değişimi tersine çevirip değeri normal düzeyde tutar."
],
[
6,
14,
"Yemekten sonra kan şekeri artar; pankreas insülin salgılar, kan şekeri düşer."
],
[
14,
21,
"Açlıkta kan şekeri azalır; pankreas glukagon salgılar, kan şekeri yükselir."
],
[
21,
27.5,
"Böylece kan şekeri normal aralıkta kalır; denge (homeostazi) korunur."
]
],
"q": [
{
"q": "Kan şekeri yükselince pankreas hangi hormonu salgılar?",
"o": [
"İnsülin",
"Glukagon",
"Adrenalin",
"Tiroksin"
],
"w": "İnsülin, kan şekerini düşürür."
},
{
"q": "Negatif geri bildirimin sonucu nedir?",
"o": [
"Değer normal düzeye döner",
"Değişim büyür",
"Hormon salgısı durur",
"Hücre bölünür"
],
"w": "Sistem, sapmayı azaltacak yönde çalışır."
}
]
},
{
"id": "bobrek",
"kaz": "11.2.8",
"b": "Animasyon: Böbrekte idrar oluşumu",
"m": "Böbreğin görev birimi nefrondur. Glomerulusta kandan su, glikoz, üre ve tuz gibi küçük moleküller Bowman kapsülüne süzülür. Geri emilimde glikoz, amino asit ve suyun büyük kısmı kana geri alınır. Kalan üre, fazla su ve tuz idrar olarak atılır.",
"k": "Süzülme → geri emilim → idrar.",
"steps": [
[
0,
6,
"Böbrek, kanı süzerek atıkları uzaklaştırır; görevli birimi nefrondur."
],
[
6,
12,
"Süzülme: glomerulusta kandan su, glikoz, üre ve tuzlar Bowman kapsülüne geçer."
],
[
12,
19,
"Geri emilim: glikoz, amino asit ve suyun büyük kısmı kılcal damarlara geri alınır."
],
[
19,
26.5,
"Geri kalan üre, fazla su ve tuzlar idrar olarak toplama kanalına atılır."
]
],
"q": [
{
"q": "Böbreğin yapısal ve işlevsel birimine ne denir?",
"o": [
"Nefron",
"Alveol",
"Villus",
"Nöron"
],
"w": "Her böbrekte milyonlarca nefron bulunur."
},
{
"q": "Geri emilimde kana geri dönen madde hangisidir?",
"o": [
"Glikoz",
"Üre",
"Zararlı atıklar",
"Hiçbiri"
],
"w": "Glikoz normalde idrara geçmez, geri emilir."
}
]
}
];
(function(){
"use strict";
const TTS="speechSynthesis" in window&&"SpeechSynthesisUtterance" in window;
const KAZ={};
const ses=()=>{const L=speechSynthesis.getVoices().filter(v=>v.lang&&v.lang.toLowerCase().replace("_","-").indexOf("tr")===0);return L.find(v=>/yelda|filiz|google|enhanced|premium/i.test(v.name))||L[0]||null};
const duz=t=>t.replace(/CO₂/g,"karbondioksit").replace(/CH₄/g,"metan").replace(/→/g,", ").replace(/%/g,"yüzde ").replace(/\s+/g," ");
function ac(box){return JSON.parse(decodeURIComponent(box.dataset.v))}
window.Vvideo=function(id){const v=VID.find(x=>x.id===id);if(!v)return"";
 const d=window.__vidD&&window.__vidD[id]||{};
 return `<div class="vid" data-id="${id}" data-v="${encodeURIComponent(JSON.stringify({id:v.id,steps:v.steps}))}">
 <div class="vid-on" style="position:relative;border-radius:14px;overflow:hidden;background:#10303B url(video/${v.id}.jpg) center/cover">
  <div style="background:linear-gradient(180deg,rgba(16,48,59,.55),rgba(16,48,59,.88));padding:18px 16px;color:#fff;display:flex;flex-direction:column;gap:10px">
   <span style="font:600 12px/1 'IBM Plex Mono',monospace;letter-spacing:.06em;opacity:.85">KAZANIM ${v.kaz}</span>
   <div style="font:700 19px/1.25 'Bricolage Grotesque',sans-serif">Senden istenen</div>
   <ol style="margin:0;padding-left:20px;font-size:15px;line-height:1.55">
    <li>Başlat'a bas ve videoyu izle.</li><li>${TTS?"Sesli anlatımı dinle (istersen kapatabilirsin).":"Altyazıları oku."}</li><li>Kartı oku ve 2 soruyu yanıtla.</li></ol>
   <button type="button" class="btn ana vid-bas" style="align-self:flex-start">▶ Başlat</button></div></div></div>`};
function baslat(box){const o=ac(box),v=VID.find(x=>x.id===o.id);let sesAcik=TTS;
 box.innerHTML=`<div style="border-radius:14px;overflow:hidden;background:#000"><video playsinline preload="auto" src="video/${v.id}.mp4" style="display:block;width:100%;height:auto" controls controlslist="nodownload"></video></div>
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">${TTS?`<button type="button" class="btn mini vid-ses">🔊 Sesli anlatım: Açık</button>`:""}<button type="button" class="btn mini vid-bas2">↻ Baştan izle</button></div>
 <div class="vid-nt soluk" style="font-size:12px;margin-top:6px">${TTS?"Ses gelmiyorsa telefonun ses düzeyini ve Metin okuma (Türkçe) ayarını kontrol et.":"Bu cihazda sesli anlatım desteklenmiyor; altyazıyı oku."}</div>`;
 const V=box.querySelector("video");let spoken=-1,rf=0,done=true,waiting=-1,wt=0,skip={},tm=0,resum=false;
 const sustur=()=>{try{speechSynthesis.cancel()}catch(e){}clearTimeout(tm)};
 const idx=t=>{for(let i=o.steps.length-1;i>=0;i--)if(t>=o.steps[i][0]-0.02)return i;return 0};
 const bekleBirak=()=>{clearInterval(wt);waiting=-1};
 const soyle=i=>{done=true;if(!sesAcik||!TTS)return;sustur();done=false;const m=duz(o.steps[i][2]);
  const u=new SpeechSynthesisUtterance(m);u.lang="tr-TR";u.rate=1.0;const s=ses();if(s)u.voice=s;
  u.onend=u.onerror=()=>{if(spoken===i)done=true};
  tm=setTimeout(()=>{if(spoken===i)done=true},Math.max(3500,m.length*115));
  setTimeout(()=>{try{speechSynthesis.speak(u)}catch(e){done=true}},60)};
 const dongu=()=>{if(V.paused){rf=0;return}const t=V.currentTime,i=idx(t);
  if(i!==spoken){spoken=i;soyle(i)}
  if(sesAcik&&TTS&&!done&&i<o.steps.length-1&&!skip[i]&&t>=o.steps[i][1]-0.05){
   waiting=i;V.pause();clearInterval(wt);wt=setInterval(()=>{if(done||!sesAcik){skip[waiting]=true;bekleBirak();resum=true;V.play().catch(()=>{resum=false})}},120);rf=0;return}
  rf=requestAnimationFrame(dongu)};
 const git=()=>{if(!rf)rf=requestAnimationFrame(dongu)};
 V.addEventListener("play",()=>{if(waiting>=0){skip[waiting]=true;bekleBirak()}else if(resum){resum=false}else{spoken=-1;skip={}}git()});
 V.addEventListener("pause",()=>{if(waiting<0){sustur();spoken=-1;done=true}});
 V.addEventListener("seeked",()=>{bekleBirak();sustur();spoken=-1;done=true;skip={}});
 V.addEventListener("ended",()=>{bekleBirak();sustur()});
 box.querySelector(".vid-bas2").onclick=()=>{bekleBirak();sustur();spoken=-1;skip={};V.currentTime=0;V.play().catch(()=>{})};
 const sb=box.querySelector(".vid-ses");if(sb)sb.onclick=()=>{sesAcik=!sesAcik;sb.textContent="🔊 Sesli anlatım: "+(sesAcik?"Açık":"Kapalı");if(!sesAcik)sustur();else spoken=-1};
 V.play().catch(()=>{})}
document.addEventListener("click",e=>{const b=e.target.closest(".vid-bas");if(!b)return;const box=b.closest(".vid");if(box)baslat(box)});
/* sayfadan çıkınca / kart değişince sesi sustur */
const susturHepsi=()=>{try{speechSynthesis.cancel()}catch(e){}};
window.addEventListener("pagehide",susturHepsi);
document.addEventListener("visibilitychange",()=>{if(document.hidden)susturHepsi()});
new MutationObserver(()=>{if(!document.querySelector(".vid video"))susturHepsi()}).observe(document.getElementById("ekran")||document.body,{childList:true});
/* kartları ve etkinlikleri ilgili duraklara ekle */
VID.forEach(v=>{
 Object.keys(DATA).forEach(g=>DATA[g].u.forEach(u=>u.d.forEach(d=>{if(d.id!==v.kaz)return;
  d.k.push({b:v.b,m:[v.m],k:v.k,g:()=>Vvideo(v.id)});
  d.d.push({t:"mc",ad:"Animasyonu yorumla: "+v.b.replace("Animasyon: ",""),g:"Az önce izlediğin animasyona göre cevapla.",q:v.q})
 })))});
})();

/* ===== Animasyonlu Videolar galerisi (ana ekran düğmesi) ===== */
(function(){
const ad=v=>v.b.replace("Animasyon: ","");
const sinif=v=>+v.kaz.split(".")[0];
function dur(v){let r=null;Object.keys(DATA).forEach(g=>DATA[g].u.forEach(u=>u.d.forEach(d=>{if(d.id===v.kaz)r={g:+g,n:u.n,d}})));return r}
const sirali=()=>VID.slice().sort((a,b)=>{const x=a.kaz.split(".").map(Number),y=b.kaz.split(".").map(Number);return x[0]-y[0]||x[1]-y[1]||x[2]-y[2]||a.b.localeCompare(b.b,"tr")});
let SF=0;
const RN={9:"#CFE8D5",10:"#F6DDB0",11:"#CFD9F2"};
window.videoGaleri=function(){yukari();bas(true);
 const L=sirali().filter(v=>!SF||sinif(v)===SF);
 E.innerHTML=`<button class="btn sol" id="geri">← Ana ekran</button><h1 class="bsl">🎬 Animasyonlu Videolar</h1>
 <div class="soluk">Tüm sınıfların animasyonları burada. Her video ayrıca kendi kazanımının bilgi kartları arasında da yer alır.</div>
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0">${[[0,"Tümü"],[9,"9. sınıf"],[10,"10. sınıf"],[11,"11. sınıf"]].map(([g,n])=>`<button type="button" class="btn mini vg-f" data-f="${g}" style="${SF===g?"outline:3px solid var(--isaret);font-weight:700":""}">${n}</button>`).join("")}</div>
 ${L.map(v=>{const q=dur(v);return`<button class="etk vg-v" data-id="${v.id}" style="--tn:${RN[sinif(v)]};gap:12px;align-items:center"><img src="video/${v.id}.jpg" alt="" loading="lazy" style="width:112px;height:63px;object-fit:cover;border-radius:10px;flex:none"><span class="g"><h3 style="font-size:16px;line-height:1.25">${ad(v)}</h3><span class="y">${sinif(v)}. SINIF · COĞ.${v.kaz}${q?" · "+q.d.ad:""}</span></span></button>`}).join("")}`;
 $("#geri").onclick=ana;
 E.querySelectorAll(".vg-f").forEach(b=>b.onclick=()=>{SF=+b.dataset.f;videoGaleri()});
 E.querySelectorAll(".vg-v").forEach(b=>b.onclick=()=>videoAc(b.dataset.id))};
function videoAc(id){yukari();bas(true);const v=VID.find(x=>x.id===id),q=dur(v);
 E.innerHTML=`<button class="btn sol" id="geri">← Videolar</button><h1 class="bsl" style="font-size:22px">${ad(v)}</h1>
 <div class="soluk mono">${sinif(v)}. SINIF · COĞ.${v.kaz}${q?" · "+q.d.ad:""}</div>
 <div style="margin:12px 0">${Vvideo(v.id)}</div>
 <section class="kart"><p style="margin:0 0 8px">${v.m}</p><p style="margin:0"><b>${v.k}</b></p></section>
 ${q?`<button class="btn ana" id="vg-git" style="margin-top:12px">Bu kazanımın durağına git →</button>`:""}`;
 $("#geri").onclick=videoGaleri;const gb=$("#vg-git");if(gb)gb.onclick=()=>unite(q.g,q.n)}
const _ana=window.ana;
window.ana=function(){_ana();if(!VID.length)return;
 const bt=[...E.querySelectorAll(".sinifk")].pop();if(!bt)return;
 const b=document.createElement("button");b.className="sinifk";b.style.setProperty("--tn","#E9C8F0");
 b.innerHTML=`<div class="gno mono">▶</div><div class="gg"><h3>Animasyonlu Videolar</h3><span class="soluk">${VID.length} video · tüm sınıflar · sesli anlatımlı</span></div>`;
 b.onclick=videoGaleri;bt.after(b)};
})();
