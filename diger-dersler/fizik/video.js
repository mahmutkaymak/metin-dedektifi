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
    0.0,
    9.88,
    "Sabit hızlı harekette cisim eşit zaman aralıklarında eşit yol alır. Burada araç her saniyede yirmi metre gider."
   ],
   [
    9.88,
    16.32,
    "Konumlar birbirine eşit aralıklarla dizilir; hız ne artar ne azalır."
   ],
   [
    16.32,
    26.12,
    "Konum–zaman grafiği doğrusaldır. Doğrunun eğimi, yani konumdaki değişimin zamandaki değişime oranı hızı verir."
   ],
   [
    26.12,
    32.88,
    "İki saniyede kırk metre gidildiğine göre hız yirmi metre bölü saniyedir."
   ],
   [
    32.88,
    40.2,
    "Hız–zaman grafiği zaman eksenine paralel yatay bir doğrudur çünkü hız değişmez."
   ],
   [
    40.2,
    48.64,
    "Doğru ile zaman ekseni arasında kalan alan alınan yolu verir: yirmi çarpı dört, seksen metre."
   ],
   [
    48.64,
    55.32,
    "Daha hızlı cismin konum–zaman doğrusu daha diktir; yani eğimi büyüktür."
   ],
   [
    55.32,
    61.52,
    "A cismi aynı sürede B'nin iki katı yol alır; hızı da iki katıdır."
   ],
   [
    61.52,
    69.32,
    "Sabit hızda konum–zaman grafiğinin eğimi hızı, hız–zaman grafiğinin alanı yolu verir."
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
    0.0,
    6.68,
    "Seri bağlı devrede akım tek yoldan geçer; her elemandan aynı akım akar."
   ],
   [
    6.68,
    14.32,
    "Pilin ürettiği akım önce birinci, sonra ikinci lambadan geçerek devresini tamamlar."
   ],
   [
    14.32,
    20.32,
    "Seri devrede bir lamba sökülürse devre açılır ve akım durur."
   ],
   [
    20.32,
    26.32,
    "Bu yüzden diğer lamba da söner."
   ],
   [
    26.32,
    35.0,
    "Paralel bağlı devrede akım kollara ayrılır; ana koldaki akım, kol akımlarının toplamına eşittir."
   ],
   [
    35.0,
    43.12,
    "Her kolun uçları aynı iki noktaya bağlı olduğundan, her koldaki lamba aynı gerilimi alır."
   ],
   [
    43.12,
    52.04,
    "Paralelde bir kol açılsa da diğer kol çalışmaya devam eder; evlerdeki prizler bu yüzden paraleldir."
   ],
   [
    52.04,
    60.88,
    "Eşdeğer direnç seride artar, paralelde azalır: iki ikişer ohm seride dört, paralelde bir ohm eder."
   ],
   [
    60.88,
    69.32,
    "Seride akım ortak, paralelde gerilim ortaktır; eşdeğer direnç seride artar, paralelde azalır."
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
    0.0,
    10.36,
    "Dalga, ortamı taşımadan enerjiyi bir yerden başka yere iletir. Enine dalgada parçacıklar yayılma yönüne dik titreşir."
   ],
   [
    10.36,
    18.48,
    "İp, su yüzeyi ve ışık enine dalgaya örnektir. Parçacık yerinde yukarı aşağı hareket eder."
   ],
   [
    18.48,
    27.24,
    "Boyuna dalgada parçacıklar yayılma yönüne paralel titreşir; sıkışma ve genleşme bölgeleri oluşur."
   ],
   [
    27.24,
    33.24,
    "Yay üzerindeki dalga ve ses dalgası boyuna dalgadır."
   ],
   [
    33.24,
    41.28,
    "Ses, havadaki taneciklerin sıkışıp genleşmesiyle yayılır; bu yüzden boyuna bir dalgadır."
   ],
   [
    41.28,
    51.32,
    "Ses katı, sıvı ve gazlarda yayılır ama boşlukta yayılamaz. Havada hızı yaklaşık üç yüz kırk metre bölü saniyedir."
   ],
   [
    51.32,
    61.36,
    "İki dalga türünde de dalga boyu bir tam dalganın uzunluğudur; periyot, bir dalganın geçmesi için gereken süredir."
   ],
   [
    61.36,
    73.24,
    "Dalganın hızı dalga boyunun periyoda bölümüne eşittir. Dalga boyu iki metre, periyot yarım saniyeyse hız dört metre bölü saniye bulunur."
   ],
   [
    73.24,
    81.04,
    "Dalga enerji taşır; enine ve boyuna dalgalarda hız, dalga boyunun periyoda bölümüdür."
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
    0.0,
    6.6,
    "Havada düşen cisme ağırlık aşağı, hava direnci yukarı doğru etki eder."
   ],
   [
    6.6,
    13.52,
    "Düşmenin başında hız küçüktür ve direnç çok azdır; cisim hızlanarak düşer."
   ],
   [
    13.52,
    22.12,
    "Hız arttıkça hava direnci de artar. Net kuvvet, ağırlıkla direncin farkıdır ve giderek küçülür."
   ],
   [
    22.12,
    29.6,
    "Net kuvvet küçüldükçe ivme de küçülür; hız artmaya devam eder ama artış yavaşlar."
   ],
   [
    29.6,
    36.52,
    "Hava direnci ağırlığa eşit olduğunda net kuvvet sıfır olur ve ivme kalmaz."
   ],
   [
    36.52,
    48.4,
    "Cisim bundan sonra sabit hızla düşer; bu hıza limit hız denir. Açık vücutla düşen bir insan için yaklaşık elli beş metre bölü saniyedir."
   ],
   [
    48.4,
    55.8,
    "Paraşüt açılınca yüzey alanı büyür ve hava direnci aniden artar; cisim yavaşlar."
   ],
   [
    55.8,
    65.76,
    "Direnç ağırlığa daha küçük bir hızda eşitlendiği için paraşütlü limit hız yaklaşık beş metre bölü saniyeye iner."
   ],
   [
    65.76,
    73.16,
    "Limit hızda net kuvvet sıfırdır; paraşüt direnci artırır ve limit hızı küçültür."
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
    0.0,
    6.36,
    "Düzlem aynada görüntü, cismin ayna arkasındaki simetriğinde oluşur."
   ],
   [
    6.36,
    13.2,
    "Cisim aynaya ne kadar uzaksa görüntü de ayna arkasında o kadar uzaktadır."
   ],
   [
    13.2,
    21.48,
    "Gelen ışın ile yansıyan ışın, normalle eşit açı yapar: gelme açısı yansıma açısına eşittir."
   ],
   [
    21.48,
    27.84,
    "Açılar yüzeye değil, yüzeyin dik doğrusu olan normale göre ölçülür."
   ],
   [
    27.84,
    34.84,
    "Yansıyan ışınların kendisi ayna arkasında kesişmez; ama uzantıları kesişir."
   ],
   [
    34.84,
    42.24,
    "Bu yüzden görüntü sanaldır: ekrana düşürülemez, yalnızca aynaya bakınca görünür."
   ],
   [
    42.24,
    48.24,
    "Görüntü cisimle aynı boydadır ve aynadan aynı uzaklıktadır."
   ],
   [
    48.24,
    56.2,
    "Ayrıca sağ ve sol yön ters görünür; bu yüzden R harfinin görüntüsü ters çevrilmiş olur."
   ],
   [
    56.2,
    64.0,
    "Düzlem aynadaki görüntü sanaldır, cisimle aynı boydadır ve aynadan aynı uzaklıktadır."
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
    0.0,
    8.04,
    "Akışkan dar kesitten geçerken hızlanır; çünkü kesit alanı ile hızın çarpımı sabit kalır."
   ],
   [
    8.04,
    14.04,
    "Boru daralınca aynı miktar akışkan geçebilmek için hız artar."
   ],
   [
    14.04,
    20.88,
    "Akışkanın hızı arttıkça basıncı azalır. Bu ilkeye Bernoulli ilkesi denir."
   ],
   [
    20.88,
    29.56,
    "Manometre tüplerinde dar kesitteki sıvı seviyesi daha alçaktır; yani orada basınç daha küçüktür."
   ],
   [
    29.56,
    36.8,
    "Uçak kanadının üst yüzeyinde hava daha hızlı akar; hız büyük, basınç küçüktür."
   ],
   [
    36.8,
    44.52,
    "Alt yüzeydeki büyük basınç kanadı yukarı iter; bu fark kaldırma kuvvetini oluşturur."
   ],
   [
    44.52,
    51.92,
    "Hızın büyük olduğu yerde basınç küçük, hızın küçük olduğu yerde basınç büyüktür."
   ],
   [
    51.92,
    61.8,
    "Kâğıdın üzerine üflemek, püskürtücüler ve kamyonun yanından geçerken hissedilen çekilme aynı ilkeyle açıklanır."
   ],
   [
    61.8,
    69.68,
    "Hız arttıkça akışkanın basıncı azalır; uçak kanadındaki kaldırma kuvveti buna dayanır."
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
    0.0,
    6.0,
    "Buz ısıtılınca sıcaklığı artar; sıfır derecede erimeye başlar."
   ],
   [
    6.0,
    13.56,
    "Erime bitince su ısınmaya devam eder, yüz derecede kaynar ve sonunda buhar ısınır."
   ],
   [
    13.56,
    23.12,
    "Erime sürerken sıcaklık sabit kalır. Katıdan sıvıya geçerken tanecikler daha serbest hareket etmeye başlar."
   ],
   [
    23.12,
    30.6,
    "Verilen ısı sıcaklığı artırmaz; tanecikler arasındaki bağları koparmaya harcanır."
   ],
   [
    30.6,
    37.04,
    "Su yüz derecede kaynar ve kaynama boyunca sıcaklık yine sabit kalır."
   ],
   [
    37.04,
    45.32,
    "Bir gram suyu kaynatmak için, bir gram buzu eritmekten yaklaşık yedi kat fazla ısı gerekir."
   ],
   [
    45.32,
    53.28,
    "Hâl değişiminde sıcaklık sabittir; ısı, tanecikler arası çekimi yenmek için kullanılır."
   ],
   [
    53.28,
    59.48,
    "Isıtma grafiğindeki yatay bölgeler bu hâl değişimlerini gösterir."
   ],
   [
    59.48,
    67.76,
    "Isıtma grafiğindeki yatay bölgeler hâl değişimini gösterir; bu sırada sıcaklık sabit kalır."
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
    0.0,
    7.88,
    "Yıldırım iletken bir kafese ya da metal kasalı araca düşerse yük dış yüzeyde toplanır."
   ],
   [
    7.88,
    13.88,
    "İçeridekiler zarar görmez; çünkü yük içeriye geçmez."
   ],
   [
    13.88,
    21.44,
    "Yüklü bir iletkende fazla yük yalnızca dış yüzeyde bulunur; iç kısımda yük yoktur."
   ],
   [
    21.44,
    30.04,
    "Aynı cins yükler birbirini ittiği için birbirinden en uzak noktalara, yani dış yüzeye yerleşir."
   ],
   [
    30.04,
    38.08,
    "Kapalı bir iletkenin iç bölgesinde elektrik alan sıfırdır; dışarıdaki alan içeri sızmaz."
   ],
   [
    38.08,
    44.08,
    "Bu yüzden araç içindekiler korunur."
   ],
   [
    44.08,
    52.28,
    "Bu düzene Faraday kafesi denir. Metal kasalı araçlar, asansörler ve uçaklar buna örnektir."
   ],
   [
    52.28,
    59.76,
    "Mikrodalga fırının kapısındaki metal ağ da elektromanyetik ışınımı içeride tutar."
   ],
   [
    59.76,
    68.84,
    "Yük iletkenin dış yüzeyinde toplanır, içeride elektrik alan sıfırdır; bu düzene Faraday kafesi denir."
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
