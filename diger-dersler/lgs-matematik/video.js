/* LGS Matematik · animasyonlu anlatım. Videolar: video/*.mp4 */
const VID=[
{
"id": "pisagor",
"kaz": "8.9.1",
"b": "Animasyon: Pisagor bağıntısı",
"m": "Dik üçgende dik kenarlar üzerine çizilen karelerin alanları toplamı, hipotenüs üzerine çizilen karenin alanına eşittir. 3-4-5 üçgeninde 9 + 16 = 25 olur. Bağıntı a² + b² = c² biçiminde yazılır.",
"k": "Dik üçgende a² + b² = c².",
"steps": [
[
0,
6,
"Dik üçgende dik kenarlar a ve b, hipotenüs c'dir."
],
[
6,
14,
"Her kenar üzerine kare çizelim: dik kenarlardaki karelerin alanları 9 ve 16."
],
[
14,
21,
"Hipotenüs üzerindeki karenin alanı 25'tir: 9 + 16 = 25."
],
[
21,
26.5,
"Pisagor bağıntısı: a² + b² = c² (3-4-5 üçgeni)."
]
],
"q": [
{
"q": "Dik kenarları 6 ve 8 olan dik üçgenin hipotenüsü kaçtır?",
"o": [
"10",
"12",
"14",
"48"
],
"w": "6² + 8² = 36 + 64 = 100 ve √100 = 10."
},
{
"q": "Pisagor bağıntısı hangi üçgende kullanılır?",
"o": [
"Dik üçgende",
"Eşkenar üçgende",
"Her üçgende",
"Yalnızca ikizkenar üçgende"
],
"w": "Bağıntı dik üçgene özgüdür."
}
]
},
{
"id": "dogrusal",
"kaz": "8.7.1",
"b": "Animasyon: Eğim ve doğrunun denklemi",
"m": "y = mx + n doğrusunda m eğimdir, n ise doğrunun y eksenini kestiği noktadır. m büyüdükçe doğru dikleşir; m negatifse doğru aşağı iner. Eğim, x bir birim artınca y'nin ne kadar değiştiğini gösterir.",
"k": "m eğimi, n y eksenini kesim noktasını verir.",
"steps": [
[
0,
6,
"Doğrusal fonksiyon f(x) = mx + n biçimindedir; grafiği bir doğrudur."
],
[
6,
13,
"n, doğrunun y eksenini kestiği noktadır: n değişince doğru yukarı ya da aşağı kayar."
],
[
13,
20,
"m eğimdir: m büyüdükçe doğru dikleşir, m negatifse doğru aşağı iner."
],
[
20,
26.5,
"Eğim, x bir birim artınca y'nin ne kadar değiştiğini gösterir."
]
],
"q": [
{
"q": "y = 2x + 3 doğrusunun eğimi kaçtır?",
"o": [
"2",
"3",
"5",
"1"
],
"w": "x'in katsayısı eğimdir."
},
{
"q": "y = 2x + 3 doğrusu y eksenini hangi noktada keser?",
"o": [
"(0, 3)",
"(0, 2)",
"(3, 0)",
"(2, 0)"
],
"w": "x = 0 için y = 3 olur."
}
]
},
{
"id": "ebob-ekok",
"kaz": "8.1.2",
"b": "Animasyon: EBOB ve EKOK",
"m": "12 ve 18'in ortak bölenleri 1, 2, 3 ve 6'dır; en büyüğü EBOB'dur. 12×18'lik dikdörtgen, kenarı 6 olan kare karolarla artmadan döşenebilir. Ortak katlardan en küçüğü EKOK'tur.",
"k": "EBOB ortak bölenlerin en büyüğü, EKOK ortak katların en küçüğüdür.",
"steps": [
[
0,
7,
"12 ve 18'in ortak bölenleri 1, 2, 3 ve 6'dır; en büyüğü EBOB'dur."
],
[
7,
14,
"12×18'lik dikdörtgeni artmadan kare karolarla döşemek için karo kenarı ortak bölen olmalı; en büyüğü 6."
],
[
14,
21,
"EKOK: 4 ve 6'nın katlarını yazarsak ilk ortak katları 12'dir."
],
[
21,
28.5,
"EBOB en büyük ortak karo kenarını, EKOK en küçük ortak tekrar noktasını verir."
]
],
"q": [
{
"q": "12 ve 18'in EBOB'u kaçtır?",
"o": [
"6",
"3",
"36",
"2"
],
"w": "Ortak bölenlerin en büyüğü 6'dır."
},
{
"q": "12 ve 18'in EKOK'u kaçtır?",
"o": [
"36",
"6",
"72",
"216"
],
"w": "12 ve 18'in ortak katlarının en küçüğü 36'dır."
}
]
},
{
"id": "olasilik",
"kaz": "8.5.1",
"b": "Animasyon: Deneysel ve teorik olasılık",
"m": "Bir para çok kez atıldığında Tura sayısının atış sayısına oranına göreli sıklık denir. Deney sayısı arttıkça deneysel olasılık, teorik olasılık olan 1/2 değerine yaklaşır. Olasılık her zaman 0 ile 1 arasındadır.",
"k": "Deney sayısı arttıkça deneysel olasılık teorik olasılığa yaklaşır.",
"steps": [
[
0,
6,
"Bir para birçok kez atılır; her atışta Yazı ya da Tura gelir."
],
[
6,
14,
"Atış sayısı arttıkça Tura'nın göreli sıklığı (Tura sayısı ÷ atış sayısı) değişir."
],
[
14,
21,
"Çok sayıda denemede göreli sıklık, teorik olasılık olan 1/2 değerine yaklaşır."
],
[
21,
26.5,
"Deney sayısı arttıkça deneysel olasılık teorik olasılığa yaklaşır."
]
],
"q": [
{
"q": "Adil bir paranın atılmasında Tura gelme olasılığı kaçtır?",
"o": [
"1/2",
"1/3",
"1",
"0"
],
"w": "İki eşit olasılıklı sonuç vardır."
},
{
"q": "Hiçbir zaman gerçekleşmeyen bir olayın olasılığı kaçtır?",
"o": [
"0",
"1",
"1/2",
"−1"
],
"w": "İmkânsız olayın olasılığı 0'dır."
}
]
},
{
"id": "karekok",
"kaz": "8.3.1",
"b": "Animasyon: Karekök",
"m": "Alanı 9 birimkare olan karenin bir kenarı 3 birimdir; √9 = 3. Alanı 10 olan karenin kenarı tam sayı değildir, 3 ile 4 arasındadır. 3² = 9 ve 4² = 16 olduğundan 3 < √10 < 4 yazılır.",
"k": "Karekök, karesi o sayıya eşit olan pozitif sayıdır.",
"steps": [
[
0,
6,
"Alanı 9 birimkare olan karenin bir kenarı 3 birimdir: √9 = 3."
],
[
6,
13,
"Alanı 10 olan karenin kenarı tam sayı değildir; √10, 3 ile 4 arasındadır."
],
[
13,
19,
"3² = 9 ve 4² = 16 olduğundan √10 için √9 < √10 < √16 yazarız."
],
[
19,
24.5,
"Karekök, karesi o sayıya eşit olan pozitif sayıdır."
]
],
"q": [
{
"q": "√50 hangi iki tam sayı arasındadır?",
"o": [
"7 ile 8",
"6 ile 7",
"8 ile 9",
"5 ile 6"
],
"w": "7² = 49 ve 8² = 64 olduğundan 7 < √50 < 8."
},
{
"q": "√81 kaçtır?",
"o": [
"9",
"8",
"81",
"18"
],
"w": "9² = 81 olduğundan √81 = 9."
}
]
},
{
"id": "ozdeslik",
"kaz": "8.6.1",
"b": "Animasyon: Tam kare özdeşliği",
"m": "Kenarı (a + b) olan karenin alanı, a² ve b² alanlı iki kare ile alanları ab olan iki dikdörtgenin toplamıdır. Buradan (a + b)² = a² + 2ab + b² bulunur. a = 3 ve b = 2 için 5² = 9 + 12 + 4 = 25 olur.",
"k": "(a + b)² = a² + 2ab + b².",
"steps": [
[
0,
6,
"Kenarı (a + b) olan karenin alanı (a + b)² dir."
],
[
6,
14,
"Bu kare, a² ve b² alanlı iki kare ile alanları ab olan iki dikdörtgene ayrılır."
],
[
14,
21,
"Parçaların alanları toplamı: (a + b)² = a² + 2ab + b² olur."
],
[
21,
26.5,
"Sayılarla: a = 3, b = 2 için 5² = 9 + 12 + 4 = 25."
]
],
"q": [
{
"q": "(x + 3)² açılımı hangisidir?",
"o": [
"x² + 6x + 9",
"x² + 9",
"x² + 3x + 9",
"x² + 6x + 6"
],
"w": "(a + b)² = a² + 2ab + b² ve a = x, b = 3."
},
{
"q": "(a + b)² ifadesindeki 2ab terimi neyi gösterir?",
"o": [
"İki dikdörtgenin alanı toplamını",
"Bir karenin alanını",
"Çevreyi",
"Hipotenüsü"
],
"w": "Alanı ab olan iki dikdörtgen vardır."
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
const sinif=v=>{const n=+v.kaz.split(".")[0];return n>=8&&n<=12?n:((dur(v)||{}).g||8)};
function dur(v){let r=null;Object.keys(DATA).forEach(g=>DATA[g].u.forEach(u=>u.d.forEach(d=>{if(d.id===v.kaz)r={g:+g,n:u.n,d}})));return r}
const sirali=()=>VID.slice().sort((a,b)=>a.kaz.localeCompare(b.kaz,"tr",{numeric:true})||a.b.localeCompare(b.b,"tr"));
let SF=0;
const RN={8:"#E3D5F0",9:"#CFE8D5",10:"#F6DDB0",11:"#CFD9F2"};
window.videoGaleri=function(){yukari();bas(true);
 const L=sirali().filter(v=>!SF||sinif(v)===SF);
 E.innerHTML=`<button class="btn sol" id="geri">← Ana ekran</button><h1 class="bsl">🎬 Animasyonlu Videolar</h1>
 <div class="soluk">Tüm sınıfların animasyonları burada. Her video ayrıca kendi kazanımının bilgi kartları arasında da yer alır.</div>
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0">${[[0,"Tümü"],...[...new Set(VID.map(sinif))].sort((a,b)=>a-b).map(g=>[g,g+". sınıf"])].map(([g,n])=>`<button type="button" class="btn mini vg-f" data-f="${g}" style="${SF===g?"outline:3px solid var(--isaret);font-weight:700":""}">${n}</button>`).join("")}</div>
 ${L.map(v=>{const q=dur(v);return`<button class="etk vg-v" data-id="${v.id}" style="--tn:${RN[sinif(v)]};gap:12px;align-items:center"><img src="video/${v.id}.jpg" alt="" loading="lazy" style="width:112px;height:63px;object-fit:cover;border-radius:10px;flex:none"><span class="g"><h3 style="font-size:16px;line-height:1.25">${ad(v)}</h3><span class="y">${sinif(v)}. SINIF · ${v.kaz}${q?" · "+q.d.ad:""}</span></span></button>`}).join("")}`;
 $("#geri").onclick=ana;
 E.querySelectorAll(".vg-f").forEach(b=>b.onclick=()=>{SF=+b.dataset.f;videoGaleri()});
 E.querySelectorAll(".vg-v").forEach(b=>b.onclick=()=>videoAc(b.dataset.id))};
function videoAc(id){yukari();bas(true);const v=VID.find(x=>x.id===id),q=dur(v);
 E.innerHTML=`<button class="btn sol" id="geri">← Videolar</button><h1 class="bsl" style="font-size:22px">${ad(v)}</h1>
 <div class="soluk mono">${sinif(v)}. SINIF · ${v.kaz}${q?" · "+q.d.ad:""}</div>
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
