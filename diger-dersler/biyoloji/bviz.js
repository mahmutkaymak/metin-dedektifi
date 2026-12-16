function Vtablo(o){const W=300,cw=(W-8-(o.lw||88))/o.h.length,rh=26,H=34+o.r.length*rh+8;let s=(o.t?TX(W/2,14,esc(o.t),12.5,800):"");
 s+=`<rect x="4" y="22" width="${W-8}" height="22" rx="6" fill="var(--murekkep)"/>`+o.h.map((h,i)=>TXW(4+(o.lw||88)+cw*i+cw/2,36,h,Math.floor(cw/5.6),9.5,700,"middle","var(--kart)")).join("");
 o.r.forEach((r,j)=>{const y=46+j*rh;s+=`<rect x="4" y="${y}" width="${W-8}" height="${rh-2}" fill="${j%2?"var(--kart)":"color-mix(in srgb,var(--izo) 40%,var(--kart))"}"/>`+TX(8,y+16,r[0],10.5,700,"start")+r.slice(1).map((c,i)=>{const x=4+(o.lw||88)+cw*i+cw/2;return c===1?TX(x,y+17,"✓",14,800,"middle","var(--dogru)"):c===0?TX(x,y+17,"✗",13,800,"middle","var(--yanlis)"):TX(x,y+16,c,10,600)}).join("")});
 return`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${esc(o.t||"Tablo")}">${s}</svg>`}
function Vhiyer(){const c=(x,y,r,f,t)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" fill-opacity=".22" stroke="${f}" stroke-width="1.5"/>`;
 let s=TX(150,14,"Kentlerin etki alanları (şematik)",12,800)+c(150,82,66,"var(--isaret)")+[[80,60],[222,58],[96,122],[214,120]].map(p=>c(p[0],p[1],30,"var(--su)")).join("")+[[150,24],[40,100],[262,94],[150,146]].map(p=>c(p[0],p[1],14,"var(--yes)")).join("");
 s+=`<circle cx="150" cy="82" r="6" fill="var(--murekkep)"/>`+[[80,60],[222,58],[96,122],[214,120]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="var(--murekkep)"/>`).join("")+TX(150,100,"büyük kent",10,800)+TX(80,76,"şehir",9.5,700)+TX(150,158,"kasaba",9,700,"middle","var(--yes)");
 return`<svg viewBox="0 0 300 165" width="100%" role="img" aria-label="Etki alanı çemberleri">${s}</svg>`}
const WORLDF=(a,c)=>Object.fromEntries(a.map(i=>[i,c]));


/* Zaman şeridi: o.ev=[[yıl,etiket,renk]] */
function Vseri(o){const W=300,n=o.ev.length,H=o.h||150,y0=H/2+6,dx=(W-40)/(n-1||1);
 let s=(o.t?TX(W/2,13,esc(o.t),12.5,800):"")+`<line x1="14" y1="${y0}" x2="${W-14}" y2="${y0}" stroke="var(--murekkep)" stroke-width="3" stroke-linecap="round"/><path d="M${W-14} ${y0-6}l9 6-9 6z" fill="var(--murekkep)"/>`;
 o.ev.forEach((e,i)=>{const x=20+dx*i,up=i%2===0,c=e[2]||"var(--isaret)";
  s+=`<line x1="${x}" y1="${y0}" x2="${x}" y2="${up?y0-22:y0+22}" stroke="${c}" stroke-width="2"/><circle cx="${x}" cy="${y0}" r="6" fill="${c}" stroke="var(--kart)" stroke-width="2"/>`+
  TX(x,up?y0-48:y0+46,e[0],11,800,"middle",c)+TXW(x,up?y0-33:y0+60,e[1],Math.max(8,Math.floor(dx/5.2)),9,600,"middle","var(--murekkep)")});
 return`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.t||"Zaman şeridi")}">${s}</svg>`}


/* ===== BİYOLOJİ ÇİZİMLERİ ===== */
const BM=`stroke="var(--murekkep)" stroke-width="1.2"`;
const BL=(x,y,t,ax,ay)=>`<path d="M${x} ${y}L${ax} ${ay}" stroke="var(--soluk)" stroke-width=".8" fill="none"/>`+TX(x,y-2,t,9.5,700,x>150?"start":"end");

/* Hücre: o.tur = hayvan | bitki | bakteri */
function Vhucre(o){const t=o.tur||"hayvan";let s="";
 if(t==="hayvan"){
  s=`<ellipse cx="150" cy="105" rx="112" ry="78" fill="#fbe3ea" ${BM} stroke-width="2.2"/>
  <circle cx="128" cy="95" r="30" fill="#e5b8d4" ${BM}/><circle cx="123" cy="92" r="9" fill="#b04a7a"/>
  <g ${BM} fill="#f6c28f"><ellipse cx="190" cy="80" rx="17" ry="9"/><ellipse cx="195" cy="132" rx="16" ry="8"/></g>
  <g stroke="#a8541e" fill="none" stroke-width="1"><path d="M178 80q4-5 8 0t8 0t8 0M184 132q4-5 8 0t8 0t8 0"/></g>
  <g ${BM} fill="#cfe3f5"><path d="M82 128q18-10 36 0M82 135q18-10 36 0M82 142q18-10 36 0" fill="none" stroke-width="2"/></g>
  <g fill="#8E6BBF" opacity=".8"><circle cx="105" cy="75" r="2.2"/><circle cx="160" cy="64" r="2.2"/><circle cx="175" cy="110" r="2.2"/><circle cx="150" cy="150" r="2.2"/><circle cx="215" cy="105" r="2.2"/></g>
  <g ${BM}><circle cx="226" cy="130" r="6" fill="#ffd966"/><circle cx="60" cy="100" r="7" fill="#c4e0b2"/></g>
  <path d="M70 80q-10-14 6-22" fill="none" stroke="#7a6a8a" stroke-width="3"/>`;
  if(o.lab)s+=BL(124,60,"Çekirdek",128,90)+BL(240,62,"Mitokondri",204,78)+BL(52,176,"Golgi",96,138)+BL(250,152,"Lizozom",230,134)+BL(60,56,"Hücre zarı",64,82)+BL(205,170,"Ribozom (nokta)",175,111);
 }else if(t==="bitki"){
  s=`<rect x="34" y="28" width="232" height="150" rx="14" fill="#e8f2d8" stroke="#6b8a3a" stroke-width="4"/><rect x="40" y="34" width="220" height="138" rx="10" fill="#f3f8ea" ${BM}/>
  <ellipse cx="170" cy="105" rx="62" ry="42" fill="#cfe9f7" ${BM}/>
  <circle cx="82" cy="78" r="22" fill="#e5b8d4" ${BM}/><circle cx="78" cy="74" r="7" fill="#b04a7a"/>
  <g ${BM} fill="#6fbf5c"><ellipse cx="86" cy="140" rx="18" ry="9"/><ellipse cx="236" cy="58" rx="16" ry="8"/><ellipse cx="236" cy="150" rx="16" ry="8"/><ellipse cx="120" cy="52" rx="15" ry="7"/></g>
  <g ${BM} fill="#f6c28f"><ellipse cx="140" cy="154" rx="12" ry="6"/><ellipse cx="236" cy="104" rx="12" ry="6"/></g>`;
  if(o.lab)s+=BL(74,24,"Çekirdek",80,70)+BL(150,24,"Koful",168,80)+BL(262,24,"Kloroplast",240,56)+BL(36,190,"Hücre çeperi",40,180)+BL(250,190,"Mitokondri",238,106);
 }else{
  s=`<rect x="26" y="52" width="248" height="100" rx="50" fill="#f3e9c6" stroke="#b79a3c" stroke-width="3"/><rect x="34" y="60" width="232" height="84" rx="42" fill="#fff8e1" ${BM}/>
  <path d="M90 100q20-30 30 0t30 0t30 0t30 0" fill="none" stroke="#b04a7a" stroke-width="3"/><circle cx="230" cy="100" r="11" fill="none" stroke="#2A7F9E" stroke-width="2.5"/>
  <g fill="#8E6BBF"><circle cx="70" cy="86" r="2.4"/><circle cx="64" cy="112" r="2.4"/><circle cx="86" cy="124" r="2.4"/><circle cx="200" cy="80" r="2.4"/><circle cx="190" cy="124" r="2.4"/></g>
  <path d="M274 100q18-14 28 0t24 0" fill="none" stroke="var(--murekkep)" stroke-width="2" transform="scale(.9) translate(30 8)"/>`;
  if(o.lab)s+=BL(130,46,"Nükleoid (DNA)",135,84)+BL(236,46,"Plazmit",230,90)+BL(66,184,"Ribozom",68,114)+BL(240,184,"Kapsül",262,140)+BL(300,70,"Kamçı",290,98);
 }
 return`<svg viewBox="-34 0 372 200" role="img" aria-label="${t} hücresi çizimi">${s}</svg>`}

/* Hücre zarı ve taşıma */
function Vzar(){let s=TX(150,13,"Hücre zarında madde geçişi",12.5,800)+`<rect x="0" y="20" width="300" height="52" fill="#dff0f8"/><rect x="0" y="130" width="300" height="52" fill="#fbeadd"/>`+TX(6,34,"Dış ortam",10,700,"start","var(--su)")+TX(6,176,"Hücre içi",10,700,"start","var(--isaret)");
 for(let i=0;i<13;i++){const x=16+i*22;s+=`<g><circle cx="${x}" cy="82" r="6" fill="#f0b45a" ${BM}/><path d="M${x-2} 88v14M${x+2} 88v14" stroke="#a8541e" stroke-width="1.4"/><circle cx="${x}" cy="120" r="6" fill="#f0b45a" ${BM}/><path d="M${x-2} 114v-14M${x+2} 114v-14" stroke="#a8541e" stroke-width="1.4"/></g>`}
 s+=`<rect x="72" y="76" width="22" height="50" rx="8" fill="#8E6BBF" fill-opacity=".85" ${BM}/><rect x="172" y="74" width="30" height="54" rx="10" fill="#4E8F5C" fill-opacity=".85" ${BM}/>`+
  `<path d="M60 44v76" stroke="var(--su)" stroke-width="3" fill="none" marker-end="url(#ok)"/>`+TX(56,56,"Difüzyon",9,700,"end","var(--su)")+
  `<path d="M83 44v82" stroke="#8E6BBF" stroke-width="3" fill="none"/><path d="M78 118l5 8 5-8z" fill="#8E6BBF"/>`+TX(83,60,"Kanal",9,700,"middle","#8E6BBF")+
  `<path d="M150 44v76" stroke="var(--gun)" stroke-width="3" fill="none"/><path d="M145 112l5 8 5-8z" fill="var(--gun)"/>`+TX(150,56,"Su (ozmoz)",9,700,"middle","var(--gun)")+
  `<path d="M205 146v-80" stroke="var(--isaret)" stroke-width="3" fill="none"/><path d="M200 72l5-8 5 8z" fill="var(--isaret)"/>`+TX(244,150,"Aktif taşıma",9.5,700,"middle","var(--isaret)")+TX(244,162,"+ ATP",9.5,800,"middle","var(--isaret)")+
  `<circle cx="205" cy="150" r="3" fill="var(--isaret)"/>`;
 return`<svg viewBox="0 0 300 190" role="img" aria-label="Zar yapısı ve madde geçişi">${s}</svg>`}

/* Ozmoz: hücre üç ortamda */
function Vozmoz(){const c=(x,r,f,t,a,b)=>`<g><rect x="${x-44}" y="30" width="88" height="106" rx="8" fill="${f}" ${BM}/><circle cx="${x}" cy="86" r="${r}" fill="#fbe3ea" ${BM} stroke-width="2"/><circle cx="${x}" cy="86" r="${r*0.35}" fill="#e5b8d4"/></g>`+TX(x,22,t,10.5,800)+TX(x,152,a,9,600,"middle","var(--soluk)")+TX(x,164,b,9.5,800,"middle","var(--isaret)");
 return`<svg viewBox="0 0 300 175" role="img" aria-label="Ozmoz çizimi">${c(52,24,"#dff0f8","Hipotonik","Dışarıda az madde","Hücre ŞİŞER")+c(150,20,"#e8e8d0","İzotonik","Eşit derişim","Boyut AYNI")+c(248,13,"#f5d9a8","Hipertonik","Dışarıda çok madde","Hücre BÜZÜLÜR")}<g stroke="var(--su)" stroke-width="2" fill="none"><path d="M26 86h10M36 82l-6 4 6 4" /><path d="M150 76v-4M150 100v4" opacity=".0"/><path d="M262 86h-10M252 82l6 4-6 4"/></g></svg>`}

/* Fotosentez */
function Vfoto(){return`<svg viewBox="0 0 300 200" role="img" aria-label="Fotosentez şeması"><rect width="300" height="200" fill="#e9f4fb" rx="10"/><circle cx="46" cy="40" r="20" fill="var(--gun)"/><g stroke="var(--gun)" stroke-width="2.5"><path d="M46 8v8M46 64v8M14 40h8M70 40h8M24 18l6 6M62 56l6 6M68 18l-6 6M30 56l-6 6"/></g><path d="M74 62l54 44" stroke="var(--gun)" stroke-width="3" stroke-dasharray="5 4"/>${TX(100,70,"Işık",10,800,"start","#a8741a")}
 <path d="M0 176h300v24H0z" fill="#9b7b55"/><path d="M150 176v-70" stroke="#4E8F5C" stroke-width="6"/><path d="M150 120c-40-4-70-30-76-62 38 2 72 24 76 62z" fill="#6fbf5c" ${BM}/><path d="M150 100c36-2 66-24 72-52-36 2-66 20-72 52z" fill="#7fcf6c" ${BM}/>
 <path d="M60 134q20 8 40 -2" stroke="var(--murekkep)" fill="none" opacity="0"/>
 <g stroke-width="3" fill="none" stroke-linecap="round"><path d="M254 128l-40-26" stroke="var(--soluk)"/><path d="M230 92l-14 8" stroke="var(--soluk)" opacity="0"/><path d="M96 184l30-16" stroke="var(--su)"/><path d="M200 66l50-30" stroke="var(--yes)"/></g>
 ${TX(258,138,"CO₂ girer",10,800,"middle","#5c5c5c")+TX(80,194,"H₂O (kökten)",10,800,"middle","var(--su)")+TX(252,30,"O₂ çıkar",10,800,"middle","#2d7a3a")+TX(150,16,"6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂",10.5,800,"middle","var(--murekkep)")+TX(268,176,"Glikoz",10,800,"end","var(--isaret)")}
 <circle cx="236" cy="162" r="9" fill="#f0b45a" ${BM}/></svg>`}

/* Nöron */
function Vnoron(){return`<svg viewBox="0 0 300 150" role="img" aria-label="Nöron çizimi"><g stroke="#7a5aa0" stroke-width="3" fill="none" stroke-linecap="round"><path d="M64 70L28 40M64 70L22 78M64 78L34 112M70 62L52 26M64 70L30 60"/></g><circle cx="84" cy="74" r="26" fill="#e8d9f5" ${BM} stroke-width="2"/><circle cx="84" cy="74" r="10" fill="#b79ad8" ${BM}/><path d="M110 74H238" stroke="#7a5aa0" stroke-width="4"/>${[0,1,2,3].map(i=>`<rect x="${120+i*28}" y="64" width="22" height="20" rx="10" fill="#fff3c4" ${BM}/>`).join("")}<g stroke="#7a5aa0" stroke-width="3" fill="none" stroke-linecap="round"><path d="M238 74l28-22M238 74l32 4M238 74l26 26"/></g><g fill="#4E8F5C"><circle cx="268" cy="50" r="5"/><circle cx="274" cy="78" r="5"/><circle cx="266" cy="102" r="5"/></g>${TX(40,20,"Dendrit",9.5,700)+TX(84,118,"Hücre gövdesi",9.5,700)+TX(170,56,"Miyelin kılıf",9.5,700)+TX(170,98,"Akson",9.5,700)+TX(262,128,"Akson uçları",9.5,700)}<path d="M90 124l-4-8" stroke="var(--soluk)"/></svg>`}

/* Refleks yayı */
function Vrefleks(){return`<svg viewBox="0 0 300 180" role="img" aria-label="Refleks yayı"><rect x="108" y="56" width="84" height="84" rx="30" fill="#e8e8e8" ${BM}/><path d="M150 66c-16 10-18 32-10 44M150 66c16 10 18 32 10 44M150 112c-8 8-18 16-22 22M150 112c8 8 18 16 22 22" fill="#c9c9c9" stroke="#777" stroke-width="1.4"/><g fill="none" stroke-width="3.5" stroke-linecap="round"><path d="M44 40C80 40 110 60 138 84" stroke="#2A7F9E"/><path d="M162 84C196 74 222 60 252 56" stroke="#D8452B"/></g><circle cx="38" cy="40" r="10" fill="#f6c28f" ${BM}/><rect x="244" y="46" width="42" height="22" rx="10" fill="#e98fa4" ${BM}/>${TX(38,20,"Reseptör",9.5,700,"middle")+TX(80,86,"Duyu nöronu",9.5,700,"middle","#2A7F9E")+TX(150,158,"Omurilik",10,800)+TX(228,36,"Motor nöron",9.5,700,"middle","#D8452B")+TX(266,88,"Kas",9.5,700)}<path d="M96 70l4 6" stroke="none"/></svg>`}

/* Sindirim sistemi (şematik) */
function Vsindirim(){return`<svg viewBox="0 0 300 220" role="img" aria-label="Sindirim sistemi şeması"><ellipse cx="150" cy="22" rx="30" ry="16" fill="#f6b8a8" ${BM}/><path d="M150 38v44" stroke="#d9856f" stroke-width="9" stroke-linecap="round"/><path d="M146 80c-34 0-48 22-30 44 14 16 38 6 40-12 4-16-6-30-10-32z" fill="#f0a48c" ${BM}/><path d="M168 86c26-10 52 4 48 26-20 6-44-2-48-26z" fill="#b5542b" fill-opacity=".85" ${BM}/><path d="M160 140q-30-6-30 12 20 14 50 6 22-6 16-18" fill="#e8c48c" ${BM}/><path d="M120 168q40-16 60 0t-40 24q-36 6-32-14t30-6" fill="none" stroke="#e58fa4" stroke-width="9" stroke-linecap="round"/><path d="M82 154v50h140v-50" fill="none" stroke="#c98a50" stroke-width="12" stroke-linejoin="round"/>${TX(190,22,"Ağız",9.5,700,"start")+TX(160,58,"Yemek borusu",9.5,700,"start")+TX(66,100,"Mide",9.5,700,"end")+TX(226,100,"Karaciğer",9.5,700,"start")+TX(238,154,"Pankreas",9.5,700,"start")+TX(150,214,"İnce ve kalın bağırsak",10,800)}</svg>`}

/* Kalp ve dolaşım */
function Vkalp(){return`<svg viewBox="0 0 300 190" role="img" aria-label="Kalp ve kan dolaşımı"><path d="M150 168C88 128 62 92 66 62c4-28 44-36 66-12 8 8 12 8 18 12 6-4 10-4 18-12 22-24 62-16 66 12 4 30-22 66-84 106z" fill="#fbe3ea" ${BM} stroke-width="2"/><path d="M150 54v108" stroke="var(--murekkep)" stroke-width="2"/><path d="M92 92h116" stroke="var(--murekkep)" stroke-width="1.5" stroke-dasharray="4 3"/><rect x="92" y="62" width="50" height="30" rx="14" fill="#8fb9e6" fill-opacity=".8"/><rect x="158" y="62" width="50" height="30" rx="14" fill="#e86a6a" fill-opacity=".8"/><path d="M104 96h38v46c-26-4-38-20-38-46z" fill="#8fb9e6" fill-opacity=".9"/><path d="M158 96h40c0 26-14 42-40 46z" fill="#e86a6a" fill-opacity=".9"/>${TX(72,78,"Sağ kulakçık",9,700,"end")+TX(228,78,"Sol kulakçık",9,700,"start")+TX(70,128,"Sağ karıncık",9,700,"end")+TX(230,128,"Sol karıncık",9,700,"start")+TX(60,20,"Kirli kan",9.5,800,"start","#2A7F9E")+TX(240,20,"Temiz kan",9.5,800,"end","#D8452B")}<path d="M62 24l22 36M238 24l-22 36" stroke="var(--soluk)" stroke-width="1.3" fill="none"/></svg>`}

/* Nefron */
function Vnefron(){return`<svg viewBox="0 0 300 190" role="img" aria-label="Nefron şeması"><circle cx="64" cy="48" r="22" fill="#f7d4d4" ${BM} stroke-width="2"/><path d="M52 44q12-10 24 0t-24 8z" fill="#e86a6a" opacity=".8"/><path d="M86 48h28c24 0 26 50 0 50h-18c-24 0-22 44 6 44h40c28 0 28-60 56-60h46" fill="none" stroke="#e8b45a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M258 112v50" stroke="#c98a50" stroke-width="9" stroke-linecap="round"/><path d="M40 110v-36M58 110v-36" stroke="#e86a6a" stroke-width="3" opacity="0"/>${TX(64,88,"Glomerül",9.5,800)+TX(118,28,"Süzülme",9.5,800,"middle","#2A7F9E")+TX(150,76,"Geri emilim",9.5,800,"middle","#4E8F5C")+TX(188,164,"Salgılama",9.5,800,"middle","#D8452B")+TX(258,178,"İdrar",9.5,800)}</svg>`}

/* Enerji piramidi: o.d=[[ad,değer,renk]] alttan üste */
function Vpiramit(o){const n=o.d.length,W=300,H=30+n*34;let s=o.t?TX(W/2,14,esc(o.t),12.5,800):"";
 o.d.forEach((e,i)=>{const y=H-34-i*34+(-4),wB=250-i*(210/Math.max(1,n-1))*0.8,w=Math.max(60,wB),x=(W-w)/2;
  s+=`<rect x="${x}" y="${y}" width="${w}" height="30" rx="5" fill="${e[2]}" fill-opacity=".85" ${BM}/>`+TX(W/2,y+19,e[0]+" · "+e[1],10.5,800,"middle","#102a33")});
 return`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.t||"Piramit")}">${s}</svg>`}

/* Biyomoleküller */
function Vmolekul(){const hx=(x,y,c)=>`<path d="M${x} ${y-12}l11 6v12l-11 6-11-6v-12z" fill="${c}" fill-opacity=".8" ${BM}/>`;
 return`<svg viewBox="0 0 300 150" role="img" aria-label="Organik moleküller"><g>${hx(36,40,"#f0b45a")}${hx(58,52,"#f0b45a")}${hx(80,40,"#f0b45a")}${TX(58,84,"Karbonhidrat",10.5,800)+TX(58,98,"şeker halkaları",9,600,"middle","var(--soluk)")}</g><g><rect x="118" y="26" width="14" height="40" rx="5" fill="#e8b4b4" ${BM}/><path d="M132 32h34M132 46h34M132 60h34" stroke="#d98a2b" stroke-width="3" stroke-linecap="round"/>${TX(144,84,"Lipit",10.5,800)+TX(144,98,"gliserol + yağ asidi",9,600,"middle","var(--soluk)")}</g><g>${[0,1,2,3,4].map(i=>`<circle cx="${190+i*14}" cy="${46+(i%2)*10}" r="7" fill="${["#8E6BBF","#2A7F9E","#4E8F5C","#D9822B","#D8452B"][i]}" ${BM}/>`).join("")}${TX(224,84,"Protein",10.5,800)+TX(224,98,"amino asit zinciri",9,600,"middle","var(--soluk)")}</g><g><path d="M40 112q20-20 40 0t40 0M40 132q20 20 40 0t40 0" fill="none" stroke="#2A7F9E" stroke-width="3"/><path d="M60 118v8M100 118v8M140 118v8" stroke="var(--soluk)"/>${TX(150,122,"Nükleik asit",10.5,800,"start")+TX(150,136,"DNA / RNA (nükleotit)",9,600,"start","var(--soluk)")}</g></svg>`}

/* Kas kasılması: iplikçikler */
function Vkas(){const th=(y,d)=>`<g>${[0,1,2,3,4,5,6].map(i=>`<circle cx="${d+i*16}" cy="${y}" r="3" fill="#e86a6a"/>`).join("")}</g>`;
 const row=(y,off,t)=>`<rect x="20" y="${y}" width="260" height="50" rx="6" fill="#fbe3ea" ${BM}/><path d="M${20+off} ${y+4}v42M${280-off} ${y+4}v42" stroke="var(--murekkep)" stroke-width="2.5"/><path d="M${24+off} ${y+14}h${86-off*2}M${24+off} ${y+36}h${86-off*2}M${276-off} ${y+14}h${-(86-off*2)}M${276-off} ${y+36}h${-(86-off*2)}" stroke="#2A7F9E" stroke-width="2.5" opacity=".0"/><path d="M${20+off} ${y+14}h${130-off} M${20+off} ${y+36}h${130-off} M${280-off} ${y+14}h${-(130-off)} M${280-off} ${y+36}h${-(130-off)}" stroke="#2A7F9E" stroke-width="2.5"/><rect x="${70+off*0.6}" y="${y+22}" width="${160-off*1.2}" height="6" rx="3" fill="#D8452B"/>`+TX(150,y-4,t,10,800);
 return`<svg viewBox="0 0 300 150" role="img" aria-label="Kas kasılması">${row(16,10,"Gevşek kas")}${row(88,40,"Kasılı kas")}<path d="M284 70v14" stroke="var(--isaret)" stroke-width="2.5"/><path d="M279 80l5 6 5-6z" fill="var(--isaret)"/>${TX(280,145,"Mavi: aktin · Kırmızı: miyozin",9,700,"end","var(--soluk)")}</svg>`}

/* Ünite sahneleri: anahtar "sınıf-ünite" */
function Vunit(k){const gid="bu"+k.replace("-","_"),d=`<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--gok)"/><stop offset="1" stop-color="var(--kart)"/></linearGradient></defs><rect width="400" height="120" fill="url(#${gid})"/>`;
 const ground=c=>`<path d="M0 120V98Q100 88 200 98T400 94V120Z" fill="${c||"var(--yes)"}"/>`,sun=(x,y)=>`<circle cx="${x}" cy="${y}" r="15" fill="var(--gun)"/><circle cx="${x}" cy="${y}" r="24" fill="none" stroke="var(--gun)" stroke-opacity=".35" stroke-width="2"/>`;let s="";
 switch(k){
 case "9-1":s=sun(350,28)+ground()+`<g ${BM}><path d="M70 98h40l-6-12h-28z" fill="#5c6c7a"/><rect x="84" y="40" width="12" height="46" rx="3" fill="#7a8896"/><path d="M96 46l24 24" stroke="#7a8896" stroke-width="8" stroke-linecap="round"/><circle cx="62" cy="62" r="14" fill="var(--kart)" fill-opacity=".85"/></g><g ${BM}><path d="M230 98c-6-30 14-52 40-56-2 30-14 50-40 56z" fill="#7fbf6f"/><path d="M270 98c6-24 24-40 46-42-2 24-14 38-46 42z" fill="#6fbf5c"/></g>`;break;
 case "9-2":s=ground("#bfd9c0")+`<g ${BM}>${[0,1,2,3,4].map(i=>[0,1,2].map(j=>`<circle cx="${70+i*34}" cy="${28+j*26}" r="12" fill="${["#fbe3ea","#e8f2d8","#cfe9f7"][(i+j)%3]}"/><circle cx="${70+i*34}" cy="${28+j*26}" r="4" fill="#b04a7a"/>`).join("")).join("")}</g><g stroke="#2A7F9E" stroke-width="3" fill="none" stroke-linecap="round"><path d="M290 20q16 16 0 32t0 32M310 20q-16 16 0 32t0 32"/></g><g stroke="var(--soluk)"><path d="M296 30h8M296 52h8M296 74h8"/></g>`;break;
 case "10-1":s=sun(60,34)+ground()+`<path d="M120 98c-14-40 18-70 64-74-2 44-24 70-64 74z" fill="#7fbf6f" ${BM}/><path d="M120 98c40-30 48-52 64-74" fill="none" stroke="#4E8F5C" stroke-width="2"/><g stroke="var(--gun)" stroke-width="3" stroke-dasharray="5 4"><path d="M84 46l30 14"/></g><g transform="translate(290 30)"><path d="M16 0L2 26h12l-4 22 26-34H22L28 0z" fill="var(--gun)" ${BM}/></g>`;break;
 case "10-2":s=sun(340,28)+ground()+`<path d="M0 108Q60 98 120 108T240 108T400 106V120H0Z" fill="var(--su)" opacity=".8"/><g ${BM}><rect x="56" y="54" width="8" height="46" fill="#8a6a45"/><circle cx="60" cy="46" r="26" fill="#6fbf5c"/><circle cx="82" cy="58" r="16" fill="#7fcf6c"/></g><g ${BM}><ellipse cx="220" cy="104" rx="20" ry="8" fill="#f0b45a"/><path d="M240 104l14-8v16z" fill="#f0b45a"/></g><g stroke="var(--murekkep)" stroke-width="2" fill="none"><path d="M150 40q8-8 16 0M170 34q8-8 16 0"/></g>`;break;
 case "11-1":s=ground("#bfd9c0")+`<g ${BM}><ellipse cx="90" cy="60" rx="34" ry="20" fill="#fff"/><circle cx="90" cy="60" r="12" fill="#6aa7d6"/><circle cx="90" cy="60" r="5" fill="#102a33"/></g><g stroke="#7a5aa0" stroke-width="3" fill="none" stroke-linecap="round"><path d="M140 62h60l16-18M200 62l16 20"/></g><g ${BM}><circle cx="140" cy="62" r="7" fill="#e8d9f5"/><circle cx="216" cy="44" r="5" fill="#4E8F5C"/><circle cx="216" cy="82" r="5" fill="#4E8F5C"/></g><g ${BM}><path d="M290 96v-34q0-8 6-8t6 8v-10q0-8 6-8t6 8v10q0-6 6-6t6 6v32z" fill="#f6c28f"/></g>`;break;
 case "11-2":s=ground("#bfd9c0")+`<g ${BM}><rect x="70" y="26" width="14" height="60" rx="7" fill="#fff"/><circle cx="77" cy="92" r="12" fill="#e86a6a"/><rect x="74" y="50" width="6" height="40" fill="#e86a6a"/></g><path d="M150 96C118 74 106 56 108 42c2-14 22-18 34-6 4 4 6 4 8 6 2-2 4-2 8-6 12-12 32-8 34 6 2 14-10 32-42 54z" fill="#f2a0b0" ${BM} stroke-width="2"/><g ${BM}><path d="M290 24c14 26 22 40 14 58a22 22 0 0 1-44 0c-8-18 4-34 16-58 4-8 10-8 14 0z" fill="#8fc7ec"/></g><g stroke="var(--soluk)" stroke-width="1.5" fill="none" stroke-dasharray="3 3"><path d="M110 60h-20M232 56q20 0 26 20"/></g>`;break;
 default:s=ground()}
 return`<svg viewBox="0 0 400 120" role="img" aria-label="Ünite çizimi" preserveAspectRatio="xMidYMid slice">${d}${s}</svg>`}
