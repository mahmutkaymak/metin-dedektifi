/* LGS İngilizce · animasyonlu anlatım. Videolar: video/*.mp4 */
const VID=[
 {
  "id": "invitations",
  "kaz": "E1",
  "b": "Animasyon: Davet, kabul ve ret",
  "m": "Davet etmek için \"Would you like to ...?\" kalıbı kullanılır. Kabul ederken \"I'd love to!\" ya da \"Sure, why not?\" denir. Reddederken önce özür dilenir, sonra neden söylenir: \"I'm afraid I can't. I have homework.\" Alternatif önermek için \"What about ...?\" kullanılır.",
  "k": "Davet: Would you like to...? Kabul: I'd love to! Ret: I'm afraid I can't.",
  "steps": [
   [
    0.0,
    6.0,
    "Davet etmek için \"Would you like to ...?\" kalıbını kullanırız."
   ],
   [
    6.0,
    12.2,
    "Daveti kabul ederken \"I'd love to!\" ya da \"Sure, why not?\" deriz."
   ],
   [
    12.2,
    19.36,
    "Reddederken önce özür dileriz, sonra nedenini söyleriz: \"I'm afraid I can't.\""
   ],
   [
    19.36,
    25.36,
    "Alternatif önermek için \"What about ...?\" kalıbı kullanılır."
   ],
   [
    25.36,
    32.2,
    "Davet: Would you like to...? Kabul: I'd love to! Ret: I'm afraid I can't."
   ]
  ],
  "q": [
   {
    "q": "Bir daveti nazikçe reddetmek için hangisi kullanılır?",
    "o": [
     "I'm afraid I can't.",
     "I'd love to!",
     "Sure, why not?",
     "What about Saturday?"
    ],
    "w": "\"I'm afraid I can't.\" nazik bir ret kalıbıdır."
   },
   {
    "q": "\"What about Saturday?\" cümlesi ne işe yarar?",
    "o": [
     "Alternatif önermeye",
     "Daveti kabul etmeye",
     "Özür dilemeye",
     "Telefonu kapatmaya"
    ],
    "w": "\"What about ...?\" yeni bir öneri sunar."
   }
  ]
 },
 {
  "id": "phone",
  "kaz": "E4",
  "b": "Animasyon: Telefon konuşması",
  "m": "Telefonda \"Hello, may I speak to Ali?\" diyerek aranan kişi istenir. \"Speaking.\" cevabı \"benim\" demektir; \"Hold on, please.\" ise bekleyin anlamına gelir. Kişi yoksa \"Can I take a message?\" diye mesaj bırakılması önerilir.",
  "k": "May I speak to...? ile aranan kişi istenir.",
  "steps": [
   [
    0.0,
    6.44,
    "Telefonda konuşmayı \"Hello, may I speak to ...?\" diyerek başlatırız."
   ],
   [
    6.44,
    14.64,
    "Karşı taraf \"Speaking.\" derse aranan kişi telefondadır; \"Hold on, please.\" derse bekleriz."
   ],
   [
    14.64,
    20.84,
    "Kişi yoksa \"Can I take a message?\" diye mesaj bırakmayı öneririz."
   ],
   [
    20.84,
    26.84,
    "Konuşma \"Thanks for calling. Goodbye!\" ile nazikçe bitirilir."
   ],
   [
    26.84,
    32.84,
    "May I speak to...? ile aranan kişi istenir."
   ]
  ],
  "q": [
   {
    "q": "Telefonda \"Speaking.\" cevabı ne anlama gelir?",
    "o": [
     "Aranan kişi benim",
     "Yanlış numara",
     "Mesaj bırakın",
     "Sonra arayın"
    ],
    "w": "\"Speaking.\" aranan kişinin kendisi olduğunu bildirir."
   },
   {
    "q": "\"Can I take a message?\" ne zaman söylenir?",
    "o": [
     "Aranan kişi orada değilse",
     "Telefonu açarken",
     "Selamlaşırken",
     "Teşekkür ederken"
    ],
    "w": "Kişi yoksa mesaj almayı önerir."
   }
  ]
 },
 {
  "id": "chores",
  "kaz": "E8",
  "b": "Animasyon: must, should, mustn't, don't have to",
  "m": "\"must\" zorunluluğu, \"should\" tavsiyeyi bildirir. \"mustn't\" yasak anlamındadır; \"don't have to\" ise yapmak zorunda olmadığını anlatır. Bu ikisi aynı anlama gelmez.",
  "k": "mustn't = yasak; don't have to = gerek yok.",
  "steps": [
   [
    0.0,
    6.0,
    "\"must\" zorunluluğu bildirir; \"should\" tavsiye verir."
   ],
   [
    6.0,
    12.0,
    "\"mustn't\" yasak bildirir: \"You mustn't touch it.\""
   ],
   [
    12.0,
    18.0,
    "\"don't have to\" ise gerek olmadığını anlatır."
   ],
   [
    18.0,
    25.16,
    "Dikkat: mustn't (yasak) ile don't have to (zorunlu değil) aynı anlama gelmez."
   ],
   [
    25.16,
    31.16,
    "mustn't = yasak; don't have to = gerek yok."
   ]
  ],
  "q": [
   {
    "q": "\"You mustn't touch it.\" cümlesi ne anlatır?",
    "o": [
     "Yasak",
     "Gerek yok",
     "Tavsiye",
     "İzin"
    ],
    "w": "\"mustn't\" yasak bildirir."
   },
   {
    "q": "\"I don't have to cook today.\" ne demektir?",
    "o": [
     "Bugün yemek yapmam gerekmiyor",
     "Bugün yemek yapmam yasak",
     "Bugün yemek yapmalıyım",
     "Yemek yapamam"
    ],
    "w": "\"don't have to\" zorunluluk olmadığını gösterir."
   }
  ]
 },
 {
  "id": "recipe-order",
  "kaz": "E3",
  "b": "Animasyon: Tarifte sıralama",
  "m": "Tarifte sırayı \"First, Then, Next, Finally\" belirtir. First ilk, Then sonraki, Next bir sonraki, Finally en son adımı gösterir. Emir cümleleri fiilin yalın hâliyle kurulur: wash, cut, add, serve.",
  "k": "First → Then → Next → Finally.",
  "steps": [
   [
    0.0,
    6.28,
    "Tarif verirken sırayı \"First, Then, Next, Finally\" ile belirtiriz."
   ],
   [
    6.28,
    12.28,
    "\"First\" ilk adımı, \"Then\" ondan sonraki adımı gösterir."
   ],
   [
    12.28,
    18.28,
    "\"Next\" bir sonraki adımı, \"Finally\" en son adımı belirtir."
   ],
   [
    18.28,
    24.28,
    "Emir cümleleri fiilin yalın hâliyle kurulur: \"wash, cut, add\"."
   ],
   [
    24.28,
    30.28,
    "First → Then → Next → Finally."
   ]
  ],
  "q": [
   {
    "q": "Tarifte en son adımı hangi sözcük gösterir?",
    "o": [
     "Finally",
     "First",
     "Then",
     "Next"
    ],
    "w": "Finally \"son olarak\" demektir."
   },
   {
    "q": "\"Wash the vegetables.\" cümlesi hangi tür cümledir?",
    "o": [
     "Emir cümlesi",
     "Soru cümlesi",
     "Geçmiş zaman",
     "Olumsuz cümle"
    ],
    "w": "Yalın fiil ile kurulan cümle emir bildirir."
   }
  ]
 },
 {
  "id": "natural-forces",
  "kaz": "E10",
  "b": "Animasyon: Doğal afet sözcükleri",
  "m": "Earthquake deprem, flood sel, volcano yanardağ, tornado hortum, avalanche çığ ve drought kuraklık demektir. Afet anında sakin kalınmalı ve talimatlara uyulmalıdır: \"Stay calm!\"",
  "k": "earthquake, flood, volcano, tornado, avalanche, drought.",
  "steps": [
   [
    0.0,
    6.0,
    "Doğal afetler: earthquake (deprem) ve flood (sel)."
   ],
   [
    6.0,
    12.28,
    "Volcano (yanardağ) ve tornado (hortum) de önemli doğa olaylarıdır."
   ],
   [
    12.28,
    18.28,
    "Avalanche (çığ) ve drought (kuraklık) diğer sözcüklerdir."
   ],
   [
    18.28,
    24.4,
    "Afette sakin kalıp talimatlara uymak çok önemlidir: \"Stay calm!\""
   ],
   [
    24.4,
    30.4,
    "earthquake, flood, volcano, tornado, avalanche, drought."
   ]
  ],
  "q": [
   {
    "q": "\"Flood\" sözcüğünün Türkçesi nedir?",
    "o": [
     "Sel",
     "Deprem",
     "Hortum",
     "Kuraklık"
    ],
    "w": "Flood: sel."
   },
   {
    "q": "\"Drought\" sözcüğü neyi ifade eder?",
    "o": [
     "Kuraklığı",
     "Çığı",
     "Yanardağı",
     "Depremi"
    ],
    "w": "Drought: uzun süre yağış olmaması, kuraklık."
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
