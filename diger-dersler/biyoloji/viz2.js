"use strict";
/* Yer şekilleri çizimleri (şematik kesit ve görünüşler) */
const SK={kaya:"#c9b79b",kayaK:"#8a6d4b",kum:"#e6d3a3",dere:"var(--su)"};
const svgw=(al,b,h=150)=>`<svg viewBox="0 0 300 ${h}" width="100%" role="img" aria-label="${al}">${OKDEF}${b}</svg>`;
function Vvadi(){const sky=`<rect width="300" height="150" fill="color-mix(in srgb,var(--gok) 70%,var(--kart))"/>`;
 return svgw("V şekilli akarsu vadisi ve U şekilli buzul vadisi",sky+
 `<path d="M0 40L18 40L70 110L80 112L130 40L148 40V150H0Z" fill="${SK.kaya}"/><path d="M62 108L70 110L80 112L88 108L80 104L70 105Z" fill="${SK.dere}"/>`+
 `<path d="M152 40L170 40Q178 104 196 112Q214 104 222 40L300 40V150H152Z" fill="${SK.kaya}"/><path d="M180 104Q196 118 212 104L212 110Q196 122 180 110Z" fill="#cfe6ee"/>`+
 TX(74,22,"V vadi",12,800)+TX(74,36,"akarsu aşındırması",9.5,600,"middle","var(--soluk)")+TX(224,22,"U vadi",12,800)+TX(224,36,"buzul aşındırması",9.5,600,"middle","var(--soluk)")+
 TX(74,138,"dar ve derin",10,700,"middle","var(--murekkep)")+TX(224,138,"geniş taban, dik yamaç",10,700,"middle","var(--murekkep)"))}
function Vdelta(){return svgw("Akarsu ağzında delta oluşumu",
 `<rect width="300" height="150" fill="color-mix(in srgb,var(--su) 26%,var(--kart))"/><path d="M0 0H150Q130 40 150 80Q140 120 160 150H0Z" fill="#9ccf8c"/>`+
 `<path d="M150 62Q190 50 232 36Q262 70 244 110Q214 128 160 112Z" fill="${SK.kum}" stroke="${SK.kayaK}" stroke-width="1.4"/>`+
 `<path d="M0 74Q70 66 150 78" stroke="${SK.dere}" stroke-width="9" fill="none" stroke-linecap="round"/>`+
 `<path d="M150 78Q196 70 232 44M150 78Q204 84 244 78M150 78Q196 100 232 108" stroke="${SK.dere}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`+
 TX(70,56,"akarsu",11,800,"middle","var(--su)")+TX(200,138,"delta (birikim)",11,800,"middle","var(--murekkep)")+TX(268,24,"deniz",11,700,"middle","var(--su)")+ARR(58,92,122,92,"var(--murekkep)",2.4))}
function Vkiyi(){return svgw("Falez ve plaj kesiti",
 `<rect width="300" height="150" fill="color-mix(in srgb,var(--gok) 70%,var(--kart))"/><path d="M0 90Q60 84 120 92L150 94V150H0Z" fill="color-mix(in srgb,var(--su) 55%,var(--kart))"/>`+
 `<path d="M150 40H300V150H110L150 94Z" fill="${SK.kaya}"/><path d="M150 40V94L128 100" fill="none" stroke="${SK.kayaK}" stroke-width="3"/>`+
 `<path d="M196 150Q226 124 262 150Z" fill="${SK.kum}"/>`+
 `<path d="M20 100Q40 88 60 100T100 100" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/>`+ARR(40,72,112,92,"var(--su)",3)+
 TX(60,126,"dalga",11,800,"middle","#fff")+TX(220,64,"falez (aşınım)",11,800,"middle","var(--murekkep)")+TX(236,142,"plaj (birikim)",10,800,"middle","var(--murekkep)"))}
function Vperi(){const kul=(x,h)=>`<path d="M${x-9} 128L${x-5} ${128-h}H${x+5}L${x+9} 128Z" fill="#d9a77c"/><path d="M${x-13} ${128-h}Q${x} ${128-h-18} ${x+13} ${128-h}Z" fill="#8a6d4b"/>`;
 return svgw("Peribacası: rüzgâr ve yağış aşınımı",`<rect width="300" height="150" fill="color-mix(in srgb,var(--gok) 70%,var(--kart))"/><path d="M0 128H300V150H0Z" fill="#c9b79b"/>`+kul(80,56)+kul(130,78)+kul(185,48)+kul(232,66)+
 ARR(20,40,60,40,"var(--soluk)",3)+ARR(20,56,56,56,"var(--soluk)",3)+TX(38,30,"rüzgâr",10,700)+TX(150,18,"Peribacaları (Kapadokya)",12,800)+TX(150,144,"Sert kayaç başlık, yumuşak kayaç gövde",9.5,700,"middle","var(--murekkep)"))}
function Vkarst(){return svgw("Karstik şekiller kesiti",
 `<rect width="300" height="150" fill="color-mix(in srgb,var(--gok) 70%,var(--kart))"/><path d="M0 40H300V150H0Z" fill="#d9d2c0"/><path d="M0 40L30 36L50 42L80 38L110 44H300" stroke="${SK.kayaK}" stroke-width="3" fill="none"/>`+
 `<path d="M130 40Q150 66 170 40" fill="color-mix(in srgb,var(--gok) 70%,var(--kart))"/><path d="M150 54V84" stroke="${SK.dere}" stroke-width="4"/>`+
 `<path d="M50 100Q80 80 140 88Q200 82 250 100Q240 128 170 126Q90 130 50 100Z" fill="#7c8b96" opacity=".7"/>`+
 `<path d="M96 90L100 104L104 90M170 88L174 108L178 88" fill="#efe9dc" stroke="${SK.kayaK}"/><path d="M130 126L134 112L138 126M200 124L204 108L208 124" fill="#efe9dc" stroke="${SK.kayaK}"/>`+
 `<path d="M252 100L300 100" stroke="${SK.dere}" stroke-width="5"/>`+
 TX(60,30,"lapya",10.5,800,"middle","var(--murekkep)")+TX(150,30,"düden",10.5,800)+TX(136,146,"mağara (sarkıt–dikit)",10,800,"middle","var(--murekkep)")+TX(272,92,"kaynak",10,800,"middle","var(--su)"))}
function Vkatman(){return svgw("Yeryüzü katmanları ve levha hareketi",
 `<rect width="300" height="150" fill="color-mix(in srgb,var(--gok) 40%,var(--kart))"/><path d="M0 40H300V54H0Z" fill="#8a6d4b"/><path d="M0 54H300V110H0Z" fill="#d9825a"/><path d="M0 110H300V150H0Z" fill="#E9B04A"/>`+
 TX(150,35,"Yer kabuğu (levhalar)",10.5,800)+TX(150,86,"Manto (akıcı, yavaş hareket eder)",11,800,"middle","#fff")+TX(150,134,"Çekirdek",11,800)+ARR(40,47,100,47,"var(--murekkep)",3)+ARR(260,47,200,47,"var(--murekkep)",3))}
function Vsektor(){return svgw("Ekonomik sektörlerden örnekler",
 `<rect width="300" height="150" fill="color-mix(in srgb,var(--kart) 100%,transparent)"/>`+
 [["Birincil","tarım, madencilik","var(--yes)",8],["İkincil","sanayi, inşaat","var(--su)",82],["Üçüncül","ticaret, turizm","var(--gun)",156],["Dördüncül","bilgi, yazılım","#8E6BBF",228]].map(a=>`<rect x="${a[3]}" y="22" width="64" height="94" rx="10" fill="${a[2]}" fill-opacity=".22" stroke="${a[2]}" stroke-width="1.6"/>${TX(a[3]+32,44,a[0],11.5,800)}${TXW(a[3]+32,64,a[1],10,10,600)}`).join("")+TX(150,138,"Doğadan alma → işleme → hizmet → bilgi",10,700,"middle","var(--soluk)"))}
function Vkroki(){return svgw("Saha çalışması sırası",
 `<rect width="300" height="150" fill="color-mix(in srgb,var(--yes) 14%,var(--kart))"/><path d="M0 110Q70 90 150 104T300 92" stroke="${SK.dere}" stroke-width="8" fill="none" opacity=".8"/><path d="M40 20L60 60L90 40L120 70L150 30L180 62L220 24L260 58" stroke="${SK.kayaK}" stroke-width="3" fill="none" stroke-dasharray="7 5"/>`+
 `<circle cx="60" cy="60" r="6" fill="var(--isaret)"/><circle cx="150" cy="30" r="6" fill="var(--isaret)"/><circle cx="220" cy="24" r="6" fill="var(--isaret)"/>`+TX(60,76,"1",11,800)+TX(150,46,"2",11,800)+TX(220,40,"3",11,800)+TX(150,138,"Güzergâh, gözlem noktaları ve kroki",10.5,800))}
