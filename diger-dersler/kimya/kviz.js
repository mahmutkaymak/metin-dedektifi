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


/* ===== KİMYA ÇİZİMLERİ ===== */
const FM=`stroke="var(--murekkep)" stroke-width="1.3"`;
const FARR=(x1,y1,x2,y2,c="var(--isaret)",w=2.6)=>{const a=Math.atan2(y2-y1,x2-x1),L=8,x3=x2-L*Math.cos(a-.45),y3=y2-L*Math.sin(a-.45),x4=x2-L*Math.cos(a+.45),y4=y2-L*Math.sin(a+.45);return`<path d="M${x1} ${y1}L${x2-3*Math.cos(a)} ${y2-3*Math.sin(a)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x2} ${y2}L${x3} ${y3}L${x4} ${y4}Z" fill="${c}"/>`};
const FSV=(w,h,l,b)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${l}">${b}</svg>`;
const ELC={H:"#cfe9f7",C:"#9aa0a6",N:"#6a9ae8",O:"#e86a6a",Na:"#b79ad8",Cl:"#7fcf6c"};
const BALL=(x,y,s,r=13)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${ELC[s]||"#ddd"}" ${FM}/>`+TX(x,y+4,s,r>10?11:9,900);

/* Periyodik tablo (1-36). o.hl={sembol:renk}, o.ok="period"|"group", o.t */
function Vperiyodik(o){const L=[["H",1,1],["He",1,18],["Li",2,1],["Be",2,2],["B",2,13],["C",2,14],["N",2,15],["O",2,16],["F",2,17],["Ne",2,18],["Na",3,1],["Mg",3,2],["Al",3,13],["Si",3,14],["P",3,15],["S",3,16],["Cl",3,17],["Ar",3,18],["K",4,1],["Ca",4,2],["Sc",4,3],["Ti",4,4],["V",4,5],["Cr",4,6],["Mn",4,7],["Fe",4,8],["Co",4,9],["Ni",4,10],["Cu",4,11],["Zn",4,12],["Ga",4,13],["Ge",4,14],["As",4,15],["Se",4,16],["Br",4,17],["Kr",4,18]];
 const col=s=>{const g=L.find(x=>x[0]===s)[2],p=L.find(x=>x[0]===s)[1];if(g===18)return"#c9b3e8";if(g===17)return"#f6d58a";if(s==="H")return"#cfe9f7";if(["B","Si","Ge","As"].includes(s))return"#cdd8a8";if(g===1)return"#f4a8a0";if(g===2)return"#f6c28f";if(g>=3&&g<=12)return"#a8cbe8";if(g>=13&&(p===4||p===3&&g===13||p===3&&g===13)&&["Al","Ga"].includes(s))return"#cfd6dc";return"#bfe3b4"};
 const cw=19,ox=10,oy=o.t?26:10;let s=o.t?TX(180,14,o.t,12,800):"";
 for(let g=1;g<=18;g++)s+=TX(ox+(g-1)*cw+cw/2,oy-2,g,6,600,"middle","var(--soluk)");
 L.forEach(([sy,p,g])=>{const x=ox+(g-1)*cw,y=oy+(p-1)*cw;const hl=o.hl&&o.hl[sy];s+=`<rect x="${x}" y="${y}" width="${cw-1.2}" height="${cw-1.2}" rx="2.5" fill="${hl||col(sy)}" stroke="${hl?"var(--murekkep)":"var(--cizgi)"}" stroke-width="${hl?1.8:.6}"/>`+TX(x+(cw-1.2)/2,y+(cw-1.2)/2+3,sy,8,hl?900:700)});
 for(let p=1;p<=4;p++)s+=TX(3,oy+(p-1)*cw+12,p,6.5,700,"start","var(--soluk)");
 if(o.ok==="period")s+=FARR(ox+20,oy+4*cw+10,ox+300,oy+4*cw+10,"var(--isaret)",2)+TX(180,oy+4*cw+24,o.oka||"periyotta soldan sağa",10,800);
 if(o.ok==="group")s+=FARR(ox+cw*17+22,oy+2,ox+cw*17+22,oy+4*cw-2,"var(--isaret)",2)+TX(ox+cw*17-6,oy+4*cw+22,o.oka||"grupta yukarıdan aşağıya",10,800,"end");
 if(!o.ok)s+=`<g font-size="8">${[["#f4a8a0","Alkali"],["#f6c28f","Toprak alkali"],["#a8cbe8","Geçiş"],["#cdd8a8","Yarı metal"],["#bfe3b4","Ametal"],["#f6d58a","Halojen"],["#c9b3e8","Soy gaz"]].map((a,i)=>`<rect x="${10+i*48}" y="${oy+4*cw+6}" width="8" height="8" fill="${a[0]}"/>${TX(20+i*48,oy+4*cw+13,a[1],6.5,600,"start")}`).join("")}</g>`;
 return FSV(360,oy+4*cw+(o.ok?32:22),"Periyodik tablo (ilk 36 element)",s)}

/* Bohr atom modeli: o.z (1-20) */
function Vatom(o){const z=o.z||11,sh=[];let r=z;[2,8,8,2].forEach(c=>{const k=Math.min(r,c);if(k>0){sh.push(k);r-=k}});
 const SYM=["","H","He","Li","Be","B","C","N","O","F","Ne","Na","Mg","Al","Si","P","S","Cl","Ar","K","Ca"];let s=`<circle cx="150" cy="95" r="${14+0}" fill="#e86a6a" ${FM}/>`+TX(150,99,SYM[z],10.5,900,"middle","#fff");
 sh.forEach((n,i)=>{const R=28+i*22;s=`<circle cx="150" cy="95" r="${R}" fill="none" stroke="var(--cizgi)" stroke-width="1.2"/>`+s;for(let k=0;k<n;k++){const a=k/n*Math.PI*2-.6;s+=`<circle cx="${150+R*Math.cos(a)}" cy="${95+R*Math.sin(a)}" r="4.2" fill="var(--su)" ${FM}/>`}});
 s+=TX(150,184,"Elektron dizilimi: "+sh.join(" · ")+(o.not?" ("+o.not+")":""),10.5,800);return FSV(300,190,"Atom modeli",s)}

/* Orbital doldurma: o.e elektron sayısı */
function Vdoldur(o){const LV=[["1s",1],["2s",1],["2p",3],["3s",1],["3p",3],["4s",1],["3d",5],["4p",3]];let e=o.e||0,s="";const ys=[170,148,126,104,82,62,40,18];
 LV.forEach(([n,k],i)=>{const cnt=Array(k).fill(0);for(let r=0;r<2&&e>0;r++)for(let j=0;j<k&&e>0;j++){cnt[j]++;e--}const y=ys[i],x0=100;s+=TX(x0-12,y+12,n,11,800,"end");
  cnt.forEach((c,j)=>{const x=x0+j*30;s+=`<rect x="${x}" y="${y}" width="26" height="18" rx="3" fill="${c?"#e8f3ff":"var(--kart)"}" ${FM}/>`+(c>=1?`<path d="M${x+8} ${y+15}V${y+4}" stroke="var(--su)" stroke-width="2"/><path d="M${x+5} ${y+7}L${x+8} ${y+3}L${x+11} ${y+7}" stroke="var(--su)" fill="none" stroke-width="1.6"/>`:"")+(c===2?`<path d="M${x+18} ${y+3}V${y+14}" stroke="var(--isaret)" stroke-width="2"/><path d="M${x+15} ${y+11}L${x+18} ${y+15}L${x+21} ${y+11}" stroke="var(--isaret)" fill="none" stroke-width="1.6"/>`:"")});});
 s+=FARR(250,170,250,20,"var(--soluk)",2)+TX(262,100,"enerji",10,800,"start","var(--soluk)")+TX(150,10,o.t||"Orbitallerin enerji sırası",11,800);return FSV(300,190,"Orbital doldurma",s)}

/* Bağ türleri */
function Vbag(o){const t=o.tur||"iyonik";let s="";
 if(t==="iyonik")s=`<circle cx="70" cy="90" r="30" fill="#e0d1f5" ${FM}/>${TX(70,94,"Na",12,900)}<circle cx="170" cy="90" r="30" fill="#c6efb8" ${FM}/>${TX(170,94,"Cl",12,900)}${FARR(104,74,138,74,"var(--gun)",2.4)}${TX(121,66,"e⁻",10,800)}${TX(120,28,"Elektron aktarımı: metal → ametal",11,800)}<circle cx="246" cy="90" r="16" fill="#e0d1f5" ${FM}/>${TX(246,94,"Na⁺",10,900)}<circle cx="278" cy="90" r="19" fill="#c6efb8" ${FM}/>${TX(278,94,"Cl⁻",10,900)}${TX(262,138,"zıt yükler çeker",9.5,700)}`;
 else if(t==="kovalent")s=`<circle cx="105" cy="92" r="34" fill="#cfe9f7" fill-opacity=".8" ${FM}/><circle cx="165" cy="92" r="34" fill="#cfe9f7" fill-opacity=".8" ${FM}/>${TX(86,96,"H",13,900)}${TX(184,96,"H",13,900)}<circle cx="135" cy="86" r="4" fill="var(--isaret)"/><circle cx="135" cy="98" r="4" fill="var(--su)"/>${TX(135,146,"ortak elektron çifti",10.5,800)}${TX(150,26,"Ametal + ametal: elektron paylaşımı",11,800)}`;
 else s=Array.from({length:3},(_,r)=>Array.from({length:5},(_,c)=>`<circle cx="${60+c*46}" cy="${52+r*38}" r="13" fill="#f6c28f" ${FM}/>${TX(60+c*46,56+r*38,"+",11,900)}`).join("")).join("")+Array.from({length:14},(_,i)=>`<circle cx="${82+(i%7)*34+(i>6?10:0)}" cy="${72+(i>6?38:0)-(i%2?0:2)}" r="3" fill="var(--su)"/>`).join("")+TX(150,16,"Metalik bağ: + yüklü çekirdekler ve serbest e⁻ denizi",10.5,800)+TX(150,174,"iletkenlik, dövülebilirlik",10,700,"middle","var(--soluk)");
 return FSV(300,190,"Kimyasal bağ",s)}

/* Moleküller */
function Vmolekul2(o){const t=o.tur||"su";let s="";
 if(t==="su")s=`<path d="M150 80L108 128M150 80L192 128" stroke="var(--murekkep)" stroke-width="3"/>${BALL(150,80,"O",20)}${BALL(108,128,"H",13)}${BALL(192,128,"H",13)}${TX(104,152,"δ+",11,800,"middle","var(--su)")}${TX(196,152,"δ+",11,800,"middle","var(--su)")}${TX(150,52,"δ−",11,800,"middle","var(--isaret)")}${FARR(150,168,150,100,"var(--gun)",2.4)}${TX(190,168,"net dipol: POLAR",10,800,"start")}`;
 else if(t==="co2")s=`<path d="M70 95H230" stroke="var(--murekkep)" stroke-width="3"/>${BALL(70,95,"O",17)}${BALL(150,95,"C",17)}${BALL(230,95,"O",17)}${FARR(150,60,100,60,"var(--isaret)",2)}${FARR(150,60,200,60,"var(--isaret)",2)}${TX(150,48,"dipoller birbirini götürür",10,800)}${TX(150,150,"Doğrusal, NET dipol = 0: APOLAR",10.5,800)}`;
 else if(t==="nh3")s=`<path d="M150 70L100 124M150 70L200 124M150 70L150 130" stroke="var(--murekkep)" stroke-width="3"/>${BALL(150,70,"N",18)}${BALL(100,124,"H",13)}${BALL(200,124,"H",13)}${BALL(150,134,"H",13)}${FARR(150,166,150,100,"var(--gun)",2.2)}${TX(150,184,"Üçgen piramit: POLAR",10,800)}`;
 else if(t==="ch4")s=`<path d="M150 90L100 60M150 90L200 60M150 90L110 140M150 90L192 140" stroke="var(--murekkep)" stroke-width="3"/>${BALL(150,90,"C",18)}${BALL(100,60,"H",13)}${BALL(200,60,"H",13)}${BALL(110,140,"H",13)}${BALL(192,140,"H",13)}${TX(150,178,"Düzgün dörtyüzlü: APOLAR",10,800)}`;
 else s=[[70,70],[190,110]].map(([x,y],i)=>`<path d="M${x} ${y}L${x-26} ${y+36}M${x} ${y}L${x+26} ${y+36}" stroke="var(--murekkep)" stroke-width="2.6"/>${BALL(x,y,"O",15)}${BALL(x-26,y+36,"H",11)}${BALL(x+26,y+36,"H",11)}`).join("")+`<path d="M96 106L172 100" stroke="var(--isaret)" stroke-width="2.6" stroke-dasharray="4 3"/>${TX(134,92,"hidrojen bağı",10.5,800,"middle","var(--isaret)")}${TX(150,176,"H–O/N/F arası güçlü molekül arası çekim",10,700)}`;
 return FSV(300,190,"Molekül modeli",s)}

/* Lewis: tur = su | co2 | nh3 | ch4 | nacl? */
function Vlewis(o){const t=o.tur||"su";const D=(x,y,sd)=>sd.map(d=>{if(d==="q"||d==="e"){const cx=x+(d==="q"?-15:15),cy=y-15;return`<circle cx="${cx-3.5}" cy="${cy+3.5}" r="2.4" fill="var(--isaret)"/><circle cx="${cx+3.5}" cy="${cy-3.5}" r="2.4" fill="var(--isaret)"/>`}const dx=d==="u"||d==="d"?[-3.5,3.5]:[0,0],dy=d==="l"||d==="r"?[-3.5,3.5]:[0,0],cx=x+(d==="l"?-20:d==="r"?20:0),cy=y+(d==="u"?-20:d==="d"?20:0);return`<circle cx="${cx+dx[0]}" cy="${cy+dy[0]}" r="2.4" fill="var(--isaret)"/><circle cx="${cx+dx[1]}" cy="${cy+dy[1]}" r="2.4" fill="var(--isaret)"/>`}).join("");
 const A=(x,y,sy,lone=[])=>TX(x,y+5,sy,16,900)+D(x,y,lone);const B=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="var(--murekkep)" stroke-width="2.4"/>`;let s="";
 if(t==="su")s=B(130,92,100,120)+B(170,92,200,120)+A(150,80,"O",["q","e"])+A(100,130,"H")+A(200,130,"H")+TX(150,174,"H₂O: 2 ortak çift + 2 ortaklanmamış çift",10,800);
 else if(t==="co2")s=`<path d="M92 92H122M92 98H122M178 92H208M178 98H208" stroke="var(--murekkep)" stroke-width="2.2"/>`+A(70,95,"O",["u","d"])+A(150,95,"C")+A(230,95,"O",["u","d"])+TX(150,150,"CO₂: iki çift bağ",10.5,800);
 else if(t==="nh3")s=B(150,98,110,128)+B(150,98,190,128)+B(150,98,150,134)+A(150,80,"N",["u"])+A(100,138,"H")+A(200,138,"H")+A(150,150,"H")+TX(150,184,"NH₃: 3 bağ + 1 ortaklanmamış çift",10,800);
 else s=B(150,70,150,40)+B(150,110,150,138)+B(130,90,100,90)+B(170,90,200,90)+A(150,90,"C")+A(150,28,"H")+A(150,150,"H")+A(88,90,"H")+A(212,90,"H")+TX(150,184,"CH₄: 4 tek bağ",10.5,800);
 return FSV(300,190,"Lewis yapısı",s)}

/* Gaz kabı: o.n parçacık, o.h piston yüksekliği (30-120) */
function Vgaz(o){const n=o.n||12,h=o.h||110;let s=`<rect x="90" y="20" width="120" height="150" fill="none" stroke="var(--murekkep)" stroke-width="2.4"/><rect x="88" y="${170-h-6}" width="124" height="8" fill="#8a8f99"/><path d="M150 ${170-h-6}V14" stroke="#8a8f99" stroke-width="4"/>`;
 for(let i=0;i<n;i++){const a=(i*137.5)%360*Math.PI/180,r=((i*53)%100)/100,x=96+((i*37+13)%108),y=170-6-((i*61+7)%Math.max(10,h-12));s+=`<circle cx="${x}" cy="${y}" r="4.6" fill="${["#6a9ae8","#e86a6a"][i%2]}" ${FM}/>`+FARR(x,y,x+9*Math.cos(a),y+9*Math.sin(a),"var(--soluk)",1)}
 return FSV(300,190,"Gaz kabı",s+TX(250,100,o.t||"",10,800,"middle"))}

/* Çözünme: NaCl suda */
function Vcoz(){const W=(x,y,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot})"><circle r="6.5" fill="#e86a6a" ${FM}/><circle cx="-6" cy="8" r="3.6" fill="#fff" ${FM}/><circle cx="6" cy="8" r="3.6" fill="#fff" ${FM}/></g>`;
 return FSV(300,190,"Tuzun suda çözünmesi",`<rect x="10" y="30" width="280" height="146" rx="10" fill="#e3f2fb" ${FM}/><circle cx="100" cy="100" r="14" fill="#e0d1f5" ${FM}/>${TX(100,104,"Na⁺",9,900)}<circle cx="200" cy="100" r="17" fill="#c6efb8" ${FM}/>${TX(200,104,"Cl⁻",9,900)}${W(100,70,0)}${W(72,96,90)}${W(128,96,-90)}${W(100,130,180)}${W(200,66,180)}${W(172,96,-90)}${W(228,96,90)}${W(200,134,0)}${TX(150,20,"İyonlar su molekülleriyle sarılır (hidratasyon)",11,800)}`)}

/* Enerji diyagramı: o.tur=ekzo|endo, o.kat catalyst */
function Vent(o){const ex=(o.tur||"ekzo")==="ekzo",yR=ex?60:120,yP=ex?120:60,yT=20;
 let s=`<path d="M40 170V16M40 170H280" stroke="var(--murekkep)" stroke-width="1.6" fill="none"/><text transform="rotate(-90 24 95)" x="24" y="95" text-anchor="middle" style="font:800 10px sans-serif" fill="var(--soluk)">Enerji</text><path d="M50 ${yR}H110Q150 ${yR} 150 ${yT}Q150 ${yP} 190 ${yP}H260" fill="none" stroke="var(--su)" stroke-width="3"/>`;
 s=s.replace(`Q150 ${yR} 150 ${yT}Q150 ${yP} 190 ${yP}`,`C135 ${yR} 140 ${yT} 150 ${yT}C160 ${yT} 165 ${yP} 190 ${yP}`);
 if(o.kat)s+=`<path d="M110 ${yR}C125 ${yR} 130 ${yT+30} 150 ${yT+30}C170 ${yT+30} 170 ${yP} 190 ${yP}" fill="none" stroke="var(--gun)" stroke-width="2.4" stroke-dasharray="5 3"/>${TX(205,yT+62,"katalizör",10,800,"start","var(--gun)")}`;
 s+=TX(80,(yR+yT)/2,"Ea",11,900,"end","var(--isaret)")+`<path d="M85 ${yT}H150" stroke="var(--soluk)" stroke-dasharray="3 3"/><path d="M85 ${yR}V${yT}" stroke="var(--isaret)" stroke-width="2"/>`+FARR(225,yR,225,yP,"var(--yes)",2.4)+TX(236,(yR+yP)/2+4,"ΔH "+(ex?"< 0":"> 0"),11,900,"start","var(--yes)")+TX(78,yR-6,"Girenler",10,800,"middle")+TX(230,yP-8,"Ürünler",10,800,"middle")+TX(160,184,ex?"Ekzotermik: ısı verir":"Endotermik: ısı alır",11,800);
 return FSV(300,190,"Tepkime enerji diyagramı",s)}

/* Çarpışma kuramı */
function Vcarp(){const m=(x,y,c)=>`<ellipse cx="${x}" cy="${y}" rx="18" ry="11" fill="${c}" ${FM}/>`;
 return FSV(300,170,"Etkin çarpışma",`<rect x="6" y="20" width="140" height="120" rx="10" fill="var(--kart)" ${FM}/><rect x="154" y="20" width="140" height="120" rx="10" fill="var(--kart)" ${FM}/>${TX(76,14,"Etkin çarpışma",11,800,"middle","var(--yes)")}${TX(224,14,"Etkisiz çarpışma",11,800,"middle","var(--isaret)")}${m(40,80,"#f0b45a")}${m(112,80,"#6a9ae8")}${FARR(58,80,92,80,"var(--murekkep)",2)}${TX(76,120,"yeterli enerji + doğru yönelim",8.5,700)}${m(190,80,"#f0b45a")}<ellipse cx="262" cy="80" rx="11" ry="18" fill="#6a9ae8" ${FM}/>${FARR(208,80,240,80,"var(--murekkep)",2)}${TX(224,120,"yanlış yönelim: ürün yok",8.5,700)}`)}

/* pH ölçeği */
function Vph(){const cs=["#e53935","#ef5a30","#f57c20","#f9a825","#fbc02d","#d8d63a","#9ccc4a","#4caf50","#26a69a","#26a0c8","#3a78d6","#4a58c8","#5a3fb8","#6a2fa8","#7a1f98"];
 return FSV(300,150,"pH ölçeği",cs.map((c,i)=>`<rect x="${12+i*18}" y="50" width="18" height="30" fill="${c}"/>`+TX(21+i*18,95,i,9,700)).join("")+TX(12,36,"ASİT",11,900,"start")+TX(150,36,"NÖTR",11,900)+TX(288,36,"BAZ",11,900,"end")+[[2,"limon"],[7,"saf su"],[9,"sabunlu su"],[13,"çamaşır suyu"]].map(([p,n])=>FARR(21+p*18,128,21+p*18,100,"var(--murekkep)",1.6)+TX(21+p*18,142,n,8.5,700)).join(""))}

/* Büret ve beher (titrasyon) */
function Vburet(){return FSV(300,200,"Titrasyon düzeneği",`<rect x="136" y="14" width="22" height="100" rx="4" fill="#e8f5fb" ${FM}/><path d="M142 14v100M152 14v100" stroke="var(--cizgi)"/><path d="M147 114v26" stroke="var(--murekkep)" stroke-width="3"/><rect x="141" y="104" width="12" height="8" fill="var(--murekkep)"/><circle cx="147" cy="148" r="3" fill="var(--su)"/><path d="M100 190L112 152H182L194 190Z" fill="#fbe3ea" ${FM}/><path d="M104 180L113 160H181L190 180Z" fill="#ec7aa4" opacity=".7"/>${TX(8,40,"Büret: ayarlı baz/asit",10,800,"start")}${TX(8,190,"Erlen: asit + indikatör",10,800,"start")}${TX(150,10,"Renk değişimi = eşdeğerlik noktası",10.5,800)}`)}

/* Ünite sahneleri */
function Vunit(k){const gid="ku"+k.replace("-","_"),d=`<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--gok)"/><stop offset="1" stop-color="var(--kart)"/></linearGradient></defs><rect width="400" height="120" fill="url(#${gid})"/>`;
 const bench=`<rect x="0" y="100" width="400" height="20" fill="#c9bfa8"/>`;
 const flask=(x,c)=>`<path d="M${x-8} 40h16v28l22 32h-60l22-32z" fill="${c}" fill-opacity=".75" ${FM}/>`;
 let s=bench;
 switch(k){
 case "9-1":s+=`<g fill="none" stroke="var(--su)" stroke-width="1.8"><ellipse cx="100" cy="60" rx="46" ry="16"/><ellipse cx="100" cy="60" rx="46" ry="16" transform="rotate(60 100 60)"/><ellipse cx="100" cy="60" rx="46" ry="16" transform="rotate(-60 100 60)"/></g><circle cx="100" cy="60" r="8" fill="#e86a6a"/>${flask(250,"#cfe9f7")}${flask(310,"#f6d58a")}`;break;
 case "9-2":s+=`<path d="M60 100l22-13l22 13v26l-22 13l-22-13z" fill="none"/>${[0,1,2].map(r=>[0,1,2,3].map(c=>`<circle cx="${60+c*24}" cy="${44+r*20}" r="8" fill="${(r+c)%2?"#c6efb8":"#e0d1f5"}" ${FM}/>`).join("")).join("")}<path d="M230 80L260 50L290 80" stroke="var(--murekkep)" stroke-width="3" fill="none"/>${BALL(260,50,"O",12)}${BALL(230,80,"H",9)}${BALL(290,80,"H",9)}`;break;
 case "9-3":s+=`<path d="M120 100v-40q0 -10 10 -10h20q10 0 10 10v40z" fill="#9fcf7a" ${FM}/><path d="M138 50v-12" stroke="var(--murekkep)" stroke-width="2"/><g fill="#8a8f99">${[0,1,2,3,4].map(i=>`<circle cx="${230+i*20}" cy="${90-(i%2)*10}" r="${3+i%3}"/>`).join("")}</g><path d="M320 100q-14 -30 0 -50q14 20 0 50z" fill="#7fbf6f" ${FM}/>`;break;
 case "10-1":s+=flask(80,"#cfe9f7")+`<circle cx="140" cy="58" r="14" fill="#f06a6a" ${FM}/><path d="M140 72v18" stroke="var(--murekkep)"/>${[0,1,2].map(i=>`<circle cx="${210+i*12}" cy="${86-i*14}" r="${3+i}" fill="none" stroke="var(--su)" stroke-width="1.6"/>`).join("")}${TX(300,60,"2H₂ + O₂ → 2H₂O",11,800)}`;break;
 case "10-2":s+=`<path d="M90 50h70l-8 50h-54z" fill="#cfe9f7" ${FM}/>${[0,1,2,3,4].map(i=>`<circle cx="${110+i*9}" cy="${86-(i%3)*10}" r="2.4" fill="var(--murekkep)"/>`).join("")}<path d="M250 50h70l-8 50h-54z" fill="#e3f2fb" ${FM}/><path d="M260 70h50" stroke="#fff" stroke-width="3"/>`;break;
 case "10-3":s+=`<path d="M60 100V50h30v-18h12v18h30v50z" fill="#b8b2a0" ${FM}/>${[0,1,2].map(i=>`<circle cx="${96+i*14}" cy="${22-i*5}" r="${7+i*3}" fill="#9aa0a6" fill-opacity=".6"/>`).join("")}<path d="M250 100q-14 -30 0 -50q14 20 0 50zM290 100q-14 -30 0 -50q14 20 0 50z" fill="#7fbf6f" ${FM}/><circle cx="350" cy="24" r="12" fill="var(--gun)"/>`;break;
 case "11-1":s+=`<path d="M100 100q-20 -30 0 -60q8 20 14 10q14 20 -6 50z" fill="#f09a30" ${FM}/><path d="M104 100q-8 -20 0 -34q6 12 8 6q8 12 -2 28z" fill="#f6d44a"/><path d="M200 100h-8v-30l16 -20h40l16 20v30z" fill="#e8f5fb" ${FM}/>${FARR(300,60,360,60,"var(--isaret)",3)}${TX(330,50,"ΔH",11,900)}`;break;
 case "11-2":s+=`<path d="M60 60h120" stroke="var(--su)" stroke-width="3"/><path d="M60 78h120" stroke="var(--isaret)" stroke-width="3"/>${FARR(150,60,180,60,"var(--su)",0)}<path d="M174 54l8 6l-8 6M66 72l-8 6l8 6" stroke="var(--murekkep)" stroke-width="2" fill="none"/>${[0,1,2,3,4].map(i=>`<rect x="${230+i*24}" y="40" width="20" height="46" fill="${["#e53935","#f9a825","#9ccc4a","#26a0c8","#6a2fa8"][i]}" ${FM}/>`).join("")}`;break;
 case "11-3":s+=`<path d="M70 100V50q0 -8 8 -8h24q8 0 8 8v50z" fill="#cfe9f7" ${FM}/><path d="M80 42v-8h12v8" stroke="var(--murekkep)" fill="none"/>${TX(90,76,"H₂",14,900)}<g fill="#8a8f99">${Array.from({length:12},(_,i)=>`<circle cx="${220+(i*37)%150}" cy="${60+(i*23)%36}" r="2.4"/>`).join("")}</g>${TX(300,36,"mikroplastik",10,800)}`;break;
 default:s+=""}
 return`<svg viewBox="0 0 400 120" role="img" aria-label="Ünite çizimi" preserveAspectRatio="xMidYMid slice">${d}${s}</svg>`}
