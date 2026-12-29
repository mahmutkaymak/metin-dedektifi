/* Fizik Dedektifi · animasyonlu anlatım. Videolar: video/*.mp4 */
const VID=[
{
"id": "sabit-hiz",
"kaz": "10.1.1",
"b": "Animasyon: Sabit hızlı hareket",
"m": "Sabit hızlı harekette cisim eşit zaman aralıklarında eşit yol alır. Konum–zaman grafiği doğrusaldır ve eğimi hızı verir. Hız–zaman grafiği yatay bir doğrudur; grafiğin altındaki alan alınan yola eşittir.",
"k": "Konum–zaman grafiğinin eğimi hızdır; hız–zaman grafiğinin alanı yoldur.",
"steps": [
[
0,
6.5,
"Sabit hızlı harekette cisim eşit zaman aralıklarında eşit yol alır."
],
[
6.5,
14,
"Konum–zaman grafiği doğrusaldır; doğrunun eğimi hızı verir."
],
[
14,
21,
"Hız–zaman grafiği zaman eksenine paralel yatay doğrudur; altındaki alan yolu verir."
],
[
21,
28.5,
"Daha hızlı cismin konum–zaman doğrusu daha diktir (eğim büyüktür)."
]
],
"q": [
{
"q": "Sabit hızlı harekette konum–zaman grafiğinin eğimi neyi verir?",
"o": [
"Hızı",
"İvmeyi",
"Kuvveti",
"Kütleyi"
],
"w": "Eğim, birim zamandaki konum değişimi yani hızdır."
},
{
"q": "Hız–zaman grafiğinde eksenle çizgi arasında kalan alan neyi gösterir?",
"o": [
"Alınan yolu",
"Hızı",
"İvmeyi",
"Zamanı"
],
"w": "Sabit hızda alan = v·t = yol."
}
]
},
{
"id": "seri-paralel",
"kaz": "10.3.4",
"b": "Animasyon: Seri ve paralel devreler",
"m": "Seri bağlamada akım tek yoldan geçer, bir eleman çıkarılırsa devre açılır ve hepsi durur. Paralel bağlamada akım kollara ayrılır, her kolun gerilimi aynıdır; bir kol açılsa da diğerleri çalışır. Seri bağlamada eşdeğer direnç artar, paralel bağlamada azalır.",
"k": "Seride akım ortak, paralelde gerilim ortaktır.",
"steps": [
[
0,
7,
"Seri bağlı devrede akım tek yoldan geçer; her elemandan aynı akım akar."
],
[
7,
13,
"Seri devrede bir lamba sökülürse devre açılır ve diğer lamba da söner."
],
[
13,
21,
"Paralel devrede akım kollara ayrılır; her koldaki lamba aynı gerilimi alır."
],
[
21,
28.5,
"Paralelde bir kol açılsa da diğer lamba yanar; eşdeğer direnç seride artar, paralelde azalır."
]
],
"q": [
{
"q": "Seri bağlı bir devrede lambalardan biri sökülürse ne olur?",
"o": [
"Devre açılır, diğer lamba da söner",
"Diğer lamba daha parlak yanar",
"Hiçbir şey değişmez",
"Akım artar"
],
"w": "Seride tek yol vardır; yol kesilince akım durur."
},
{
"q": "Paralel bağlı kolların hangi büyüklüğü ortaktır?",
"o": [
"Gerilim",
"Akım",
"Direnç",
"Güç"
],
"w": "Paralel kolların uçları aynı iki noktaya bağlıdır; gerilim aynıdır."
}
]
},
{
"id": "dalga-cesitleri",
"kaz": "10.4.3",
"b": "Animasyon: Enine ve boyuna dalgalar",
"m": "Dalga ortamı taşımadan enerji taşır. Enine dalgada titreşim yayılma yönüne diktir (su, ip, ışık). Boyuna dalgada titreşim yayılma yönüne paraleldir ve sıkışma–genleşme bölgeleri oluşur (ses, yay). Her ikisinde de hız, dalga boyunun periyoda bölümüdür.",
"k": "Enine: titreşim dik. Boyuna: titreşim paralel.",
"steps": [
[
0,
6,
"Dalga, ortamı taşımadan enerjiyi bir yerden başka yere taşır."
],
[
6,
13,
"Enine dalgada ortamın parçacıkları yayılma yönüne dik titreşir (ip, su, ışık)."
],
[
13,
21,
"Boyuna dalgada parçacıklar yayılma yönüne paralel titreşir: sıkışma ve genleşme oluşur (ses)."
],
[
21,
26.5,
"İki dalgada da dalga boyu ve periyot; hız = dalga boyu ÷ periyot ilişkisi geçerlidir."
]
],
"q": [
{
"q": "Ses dalgası hangi tür dalgadır?",
"o": [
"Boyuna dalga",
"Enine dalga",
"Elektromanyetik dalga",
"Yüzey dalgası"
],
"w": "Sesin yayılmasında ortamın tanecikleri yayılma yönünde titreşir."
},
{
"q": "Enine dalgada ortamın parçacıkları nasıl titreşir?",
"o": [
"Yayılma yönüne dik",
"Yayılma yönüne paralel",
"Hiç titreşmez",
"Dairesel olarak sürekli ilerler"
],
"w": "Enine dalgada titreşim yönü ile yayılma yönü diktir."
}
]
},
{
"id": "limit-hiz",
"kaz": "11.1.8",
"b": "Animasyon: Limit hız",
"m": "Havada düşen cisme ağırlık aşağı, hava direnci yukarı etki eder. Hız arttıkça direnç artar ve net kuvvet azalır. Direnç ağırlığa eşit olunca net kuvvet sıfır olur ve cisim sabit limit hızla düşer. Paraşüt direnci artırır ve limit hızı küçültür.",
"k": "Limit hızda net kuvvet sıfırdır, ivme yoktur.",
"steps": [
[
0,
6,
"Havada düşen cisme ağırlık (aşağı) ve hava direnci (yukarı) etki eder."
],
[
6,
13,
"Hız arttıkça hava direnci de artar; net kuvvet ve ivme küçülür."
],
[
13,
20,
"Direnç ağırlığa eşitlenince net kuvvet sıfır olur ve cisim sabit limit hızla düşer."
],
[
20,
28.5,
"Paraşüt açılınca direnç artar, cisim yavaşlar ve daha küçük bir limit hıza ulaşır."
]
],
"q": [
{
"q": "Cisim limit hıza ulaştığında net kuvvet nasıl olur?",
"o": [
"Sıfır",
"Ağırlığa eşit",
"Dirence eşit",
"Sürekli artar"
],
"w": "Direnç ağırlığa eşitlenir, kuvvetler dengelenir."
},
{
"q": "Paraşüt açılınca ne olur?",
"o": [
"Hava direnci artar, limit hız küçülür",
"Ağırlık artar",
"Limit hız büyür",
"Direnç kaybolur"
],
"w": "Yüzey alanı büyür, direnç artar ve denge daha düşük hızda sağlanır."
}
]
},
{
"id": "duzlem-ayna",
"kaz": "11.3.2",
"b": "Animasyon: Düzlem ayna",
"m": "Düzlem aynada gelme açısı yansıma açısına eşittir. Yansıyan ışınların uzantıları ayna arkasında kesişir; bu yüzden görüntü sanaldır. Görüntü cisimle aynı boydadır ve aynaya cisimle aynı uzaklıktadır.",
"k": "Görüntü sanal, aynı boyda ve aynadan aynı uzaklıktadır.",
"steps": [
[
0,
6,
"Düzlem aynada görüntü, cismin ayna arkasındaki simetriğinde oluşur."
],
[
6,
14,
"Gelen ışın ile yansıyan ışın, normalle eşit açı yapar: gelme açısı = yansıma açısı."
],
[
14,
21,
"Yansıyan ışınların uzantıları ayna arkasında kesişir; görüntü sanaldır."
],
[
21,
26.5,
"Görüntü cisimle aynı boyda, aynadan aynı uzaklıkta ve sağ-sol yönde ters görünür."
]
],
"q": [
{
"q": "Düzlem aynada görüntü aynaya göre nerede oluşur?",
"o": [
"Cisim ile aynı uzaklıkta, ayna arkasında",
"Ayna üzerinde",
"Cisimden daha uzakta",
"Cisimden daha yakında"
],
"w": "Görüntü cismin ayna düzlemine göre simetriğindedir."
},
{
"q": "Düzlem aynadaki görüntü nasıl bir görüntüdür?",
"o": [
"Sanal ve cisimle aynı boyda",
"Gerçek ve büyük",
"Gerçek ve küçük",
"Sanal ve küçük"
],
"w": "Işınlar gerçekte kesişmez, uzantıları kesişir."
}
]
},
{
"id": "bernoulli",
"kaz": "9.3.7",
"b": "Animasyon: Bernoulli ilkesi",
"m": "Akışkan dar kesitten geçerken hızlanır. Akışkanın hızı arttıkça basıncı azalır. Bu yüzden dar kesitte manometre daha alçak kalır. Uçak kanadında üst yüzeyde hız büyük, basınç küçüktür; alttaki büyük basınç yukarı kaldırma kuvveti oluşturur.",
"k": "Hızın büyük olduğu yerde basınç küçüktür.",
"steps": [
[
0,
6,
"Akışkan dar kesitten geçerken hızlanır: süreklilik, A·v = sabit."
],
[
6,
14,
"Hız arttıkça akışkanın basıncı azalır: dar kesitte manometre daha alçak."
],
[
14,
21,
"Kanatta üst yüzeyde hız büyük, basınç küçüktür; alttaki büyük basınç yukarı kuvvet doğurur."
],
[
21,
26.5,
"Hızın büyük olduğu yerde basınç küçük, hızın küçük olduğu yerde basınç büyüktür."
]
],
"q": [
{
"q": "Akışkanın hızı arttığında basıncı nasıl değişir?",
"o": [
"Azalır",
"Artar",
"Değişmez",
"Önce artar sonra azalır"
],
"w": "Bernoulli ilkesine göre hız artarsa basınç azalır."
},
{
"q": "Uçak kanadının üst yüzeyinde hız ve basınç nasıldır?",
"o": [
"Hız büyük, basınç küçük",
"Hız küçük, basınç büyük",
"İkisi de büyük",
"İkisi de küçük"
],
"w": "Basınç farkı yukarı doğru kaldırma kuvveti oluşturur."
}
]
},
{
"id": "hal-degisimi",
"kaz": "9.4.3",
"b": "Animasyon: Hâl değişimi ve ısıtma grafiği",
"m": "Buz ısıtılınca sıcaklığı artar, 0 °C'de erimeye başlar. Erime sürerken sıcaklık sabit kalır, ısı tanecikler arası bağları koparmaya harcanır. Su 100 °C'de kaynar ve kaynama boyunca sıcaklık yine sabittir.",
"k": "Hâl değişimi sırasında sıcaklık sabit kalır.",
"steps": [
[
0,
7,
"Buz ısıtılınca sıcaklığı artar; 0 °C'ye gelince erimeye başlar."
],
[
7,
14,
"Erime sürerken sıcaklık sabit kalır; ısı tanecikler arası bağları koparmaya harcanır."
],
[
14,
21,
"Su ısınır, 100 °C'de kaynar ve kaynama boyunca sıcaklık yine sabit kalır."
],
[
21,
28.5,
"Hâl değişiminde sıcaklık sabit; ısı, tanecikler arası çekimi yenmek için kullanılır."
]
],
"q": [
{
"q": "Erime sırasında sıcaklık nasıl değişir?",
"o": [
"Sabit kalır",
"Artar",
"Azalır",
"Önce artar sonra azalır"
],
"w": "Verilen ısı bağları koparmak için kullanılır, sıcaklığı artırmaz."
},
{
"q": "Isıtma grafiğindeki yatay bölgeler neyi gösterir?",
"o": [
"Hâl değişimini",
"Isı kaybını",
"Kütle artışını",
"Soğumayı"
],
"w": "Yatay bölgelerde ısı alınır ama sıcaklık değişmez."
}
]
},
{
"id": "faraday-kafesi",
"kaz": "11.2.3",
"b": "Animasyon: Faraday kafesi",
"m": "Yüklü bir iletkende fazla yük yalnızca dış yüzeyde toplanır. Kapalı bir iletkenin iç bölgesinde elektrik alan sıfırdır. Bu yüzden metal kasalı bir araca yıldırım düşse içindekiler korunur. Bu düzene Faraday kafesi denir.",
"k": "İletkenin içinde elektrik alan sıfırdır.",
"steps": [
[
0,
6,
"Yıldırım, iletken bir kafese düşerse yük dış yüzeyde toplanır."
],
[
6,
13,
"Yük iletkenin yalnızca dış yüzeyine dağılır; iç kısımda yük bulunmaz."
],
[
13,
20,
"İçerideki elektrik alan sıfırdır; bu yüzden araç içindekiler korunur."
],
[
20,
26.5,
"Bu düzene Faraday kafesi denir; metal kasalı araç ve uçaklar buna örnektir."
]
],
"q": [
{
"q": "Yüklü bir iletkende fazla yük nerede toplanır?",
"o": [
"Dış yüzeyde",
"İç bölgede",
"Her yerde eşit",
"Yalnızca merkezde"
],
"w": "Yükler birbirini iter ve dış yüzeye yerleşir."
},
{
"q": "Faraday kafesinin içinde elektrik alan nasıldır?",
"o": [
"Sıfırdır",
"Dışarıdakinden büyüktür",
"Dışarıyla aynıdır",
"Düzensizdir"
],
"w": "İletkenin içinde net elektrik alan yoktur."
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
