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


/* ===== FİZİK ÇİZİMLERİ ===== */
const FM=`stroke="var(--murekkep)" stroke-width="1.3"`;
const FARR=(x1,y1,x2,y2,c="var(--isaret)",w=2.6)=>{const a=Math.atan2(y2-y1,x2-x1),L=8,x3=x2-L*Math.cos(a-.45),y3=y2-L*Math.sin(a-.45),x4=x2-L*Math.cos(a+.45),y4=y2-L*Math.sin(a+.45);return`<path d="M${x1} ${y1}L${x2-3*Math.cos(a)} ${y2-3*Math.sin(a)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x2} ${y2}L${x3} ${y3}L${x4} ${y4}Z" fill="${c}"/>`};
const FSV=(w,h,l,b)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${l}">${b}</svg>`;

/* Vektörler: o.v=[[dx,dy,renk,etiket]] (başlangıç noktası ızgarada), o.mod = "uc" (uç uca) | "par" (paralelkenar) */
function Vvektor(o){const u=o.u||34,ox=o.ox||40,oy=o.oy||150;let s=`<g stroke="var(--cizgi)" stroke-width=".6">${Array.from({length:9},(_,i)=>`<path d="M${ox+i*u} 20V${oy+8}"/>`).join("")}${Array.from({length:5},(_,i)=>`<path d="M${ox-8} ${oy-i*u}H${ox+8*u}"/>`).join("")}</g>`;
 let x=ox,y=oy;const pts=[];
 o.v.forEach((v,i)=>{const sx=o.mod==="par"?ox:x,sy=o.mod==="par"?oy:y,ex=sx+v[0]*u,ey=sy-v[1]*u;s+=FARR(sx,sy,ex,ey,v[2]||"var(--su)");s+=TX((sx+ex)/2+(v[1]>0?-12:0),(sy+ey)/2-8,v[3]||"",12,800,"middle",v[2]||"var(--su)");if(o.mod!=="par"){x=ex;y=ey}pts.push([ex,ey])});
 if(o.mod==="par"&&o.v.length==2){const a=pts[0],b=pts[1];s+=`<path d="M${a[0]} ${a[1]}L${a[0]+b[0]-ox} ${a[1]+b[1]-oy}L${b[0]} ${b[1]}" stroke="var(--soluk)" stroke-dasharray="4 3" fill="none"/>`}
 if(o.r){const rx=o.mod==="par"?ox+o.v.reduce((a,v)=>a+v[0],0)*u:x,ry=o.mod==="par"?oy-o.v.reduce((a,v)=>a+v[1],0)*u:y;s+=FARR(ox,oy,rx,ry,"var(--isaret)",3.4)+TX((ox+rx)/2-10,(oy+ry)/2+16,o.r,13,900,"middle","var(--isaret)")}
 return FSV(300,180,"Vektör çizimi",(o.t?TX(150,13,o.t,12.5,800):"")+s)}

/* Serbest cisim diyagramı: o.f=[{y:"yukarı|aşağı|sağ|sol",t:"N",c}] */
function Vscd(o){const bx=120,by=104,D={yukarı:[0,-1],aşağı:[0,1],sağ:[1,0],sol:[-1,0]};let s=`<path d="M10 ${by+30}H290" stroke="#8a7a60" stroke-width="5"/><rect x="${bx}" y="${by-30}" width="60" height="60" rx="4" fill="#d6c3a0" ${FM}/>`+(o.egim?"":"");
 o.f.forEach(f=>{const d=D[f.y],L=(f.l||1)*45;s+=FARR(bx+30+d[0]*(d[0]?30:0),by+d[1]*(d[1]?30:0),bx+30+d[0]*(30+L),by+d[1]*(30+L),f.c||"var(--isaret)");const tx=bx+30+d[0]*(30+L+12),ty=by+d[1]*(30+L+8)+4;s+=TX(tx,ty,f.t,12.5,900,"middle",f.c||"var(--isaret)")});
 return FSV(300,190,"Serbest cisim diyagramı",(o.t?TX(150,13,o.t,12.5,800):"")+s)}

/* Sıvı basıncı: iki kap, derinlik oklar */
function Vsivi(o){const h=o.h||[1,2,3];let s=`<rect x="70" y="30" width="160" height="130" fill="#cfe9f7" ${FM}/><rect x="70" y="30" width="160" height="14" fill="#e8f5fb"/>`;
 h.forEach((d,i)=>{const y=44+d*30;s+=`<circle cx="150" cy="${y}" r="3.4" fill="var(--murekkep)"/>`+FARR(150,y,150+d*20+10,y,"var(--isaret)",2.4)+TX(54,y+4,"h="+d,11,800,"end")});
 s+=TX(150,18,o.t||"Sıvı basıncı derinlikle artar",12,800);return FSV(300,170,"Sıvı basıncı",s)}

/* Kaldırma kuvveti */
function Vkaldirma(){return FSV(300,190,"Kaldırma kuvveti",`<rect x="80" y="70" width="140" height="100" fill="#cfe9f7" ${FM}/><rect x="80" y="70" width="140" height="10" fill="#e8f5fb"/><rect x="128" y="96" width="44" height="44" rx="3" fill="#b0845a" ${FM}/>${FARR(150,96,150,48,"var(--yes)")}${FARR(150,140,150,184,"var(--isaret)")}${TX(174,60,"F kaldırma",11,800,"start","var(--yes)")}${TX(174,176,"G ağırlık",11,800,"start","var(--isaret)")}${TX(150,14,"Cisim sıvıda: F = ρ·g·V (batan hacim)",11,800)}`)}

/* Bernoulli: daralan boru */
function Vbernoulli(){return FSV(300,170,"Bernoulli ilkesi",`<path d="M20 50H100Q130 50 150 70H200Q220 50 280 50V130Q220 130 200 110H150Q130 130 100 130H20Z" fill="#cfe9f7" ${FM}/>${FARR(30,90,84,90,"var(--su)",2.4)}${FARR(160,90,196,90,"var(--su)",3.6)}${TX(70,40,"geniş: yavaş, basınç çok",10,800)}${TX(176,40,"dar: hızlı, basınç az",10.5,800,"middle","var(--isaret)")}<rect x="44" y="140" width="22" height="22" fill="none" stroke="var(--soluk)"/>${TX(150,14,"Hız artınca basınç azalır",12,800)}<path d="M52 50v-14M176 70v-26" stroke="var(--murekkep)" stroke-width="1.4"/>`)}

/* Isı aktarımı: iletim, konveksiyon, ışıma */
function Visitrans(){const b=(x,t,body)=>`<g transform="translate(${x} 0)"><rect x="2" y="26" width="94" height="110" rx="10" fill="var(--kart)" ${FM}/>${TX(49,20,t,11,800)}${body}</g>`;
 return FSV(300,150,"Isı aktarım yolları",b(0,"İletim",`<rect x="14" y="76" width="70" height="14" rx="3" fill="#bfc7cf" ${FM}/><rect x="14" y="76" width="22" height="14" fill="#e86a6a"/><circle cx="26" cy="110" r="9" fill="#f0a24a"/>${FARR(40,83,78,83,"var(--isaret)",2)}${TX(49,128,"katıda",9.5,700)}`)+b(100,"Konveksiyon",`<path d="M30 110Q20 80 40 56Q60 44 66 62" fill="none" stroke="#e86a6a" stroke-width="3"/><path d="M66 62Q82 90 66 112" fill="none" stroke="#2A7F9E" stroke-width="3"/><circle cx="42" cy="118" r="8" fill="#f0a24a"/>${TX(49,134,"akışkanda",9.5,700)}`)+b(200,"Işıma",`<circle cx="26" cy="80" r="14" fill="var(--gun)"/>${[0,1,2].map(i=>`<path d="M44 ${64+i*16}q10 -8 18 0t18 0" stroke="var(--gun)" stroke-width="2.2" fill="none"/>`).join("")}${TX(49,128,"boşlukta da",9.5,700)}`))}

/* Devre: tur = basit | seri | paralel */
function Vdevre(o){const t=o.tur||"basit",R=(x,y,v)=>`<rect x="${x-17}" y="${y-8}" width="34" height="16" rx="3" fill="#f6e3b5" ${FM}/>`+TX(x,y+4,v,10,800);
 const pil=`<path d="M40 88v-16M52 98v-36" stroke="var(--murekkep)" stroke-width="4"/>`;
 let s='';const L=`stroke="var(--murekkep)" stroke-width="2" fill="none"`;
 if(t==="basit")s=`<path d="M46 62V30H240V150H46V98" ${L}/>`+R(140,30,"R")+pil+`<circle cx="240" cy="90" r="14" fill="#fff6a8" ${FM}/><path d="M232 82l16 16M248 82l-16 16" stroke="var(--murekkep)"/>`+FARR(110,62,110,62,"transparent",0);
 else if(t==="seri")s=`<path d="M46 62V30H254V150H46V98" ${L}/>`+R(100,30,o.a||"R₁")+R(190,30,o.b||"R₂")+pil+TX(150,100,"I aynı",12,900,"middle","var(--su)");
 else s=`<path d="M46 62V30H230V150H46V98M130 30V150" ${L}/>`+R(130,90,o.a||"R₁")+R(230,90,o.b||"R₂")+pil+TX(180,24,"U aynı",12,900,"middle","var(--su)");
 return FSV(300,180,"Elektrik devresi",(o.t2?TX(150,13,o.t2,12.5,800):"")+s+TX(44,116,"+",14,900,"end")+(t==="basit"?TX(150,172,"Pil → direnç → lamba",11,700,"middle","var(--soluk)"):""))}

/* Dalga: tur = enine | boyuna */
function Vdalga(o){const t=o.tur||"enine";if(t==="enine"){let d="M14 90";for(let i=0;i<4;i++)d+=`q 33.75 -70 67.5 0 t 67.5 0`;d=`M14 90q33.75 -64 67.5 0t67.5 0t67.5 0t67.5 0`;
  return FSV(300,180,"Enine dalga",`<path d="M10 90H290" stroke="var(--soluk)" stroke-dasharray="4 3"/><path d="${d}" fill="none" stroke="var(--su)" stroke-width="3.2"/>${FARR(14,150,120,150,"var(--murekkep)",2)}${TX(66,168,"yayılma yönü",10.5,700)}<path d="M48 106V140" opacity="0"/>${FARR(214,90,214,36,"var(--isaret)",2)}${TX(228,40,"genlik",10.5,800,"start","var(--isaret)")}<path d="M81.5 100V108M216 100V108" stroke="var(--murekkep)"/><path d="M81.5 106H216" stroke="var(--murekkep)" stroke-width="1.6"/>${TX(150,122,"λ (dalga boyu)",11.5,900,"middle","var(--murekkep)")}${TX(150,14,o.t||"Enine dalga: titreşim yayılmaya dik",12,800)}`)}
 let s=`<rect x="14" y="54" width="272" height="60" rx="8" fill="var(--kart)" ${FM}/>`;[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20].forEach(i=>{const dense=[3,4,12,13].includes(i);const x=22+i*12.4+(dense?-3:3)*(i%8<4?1:0);s+=`<path d="M${x} 58V110" stroke="${dense?"var(--isaret)":"var(--su)"}" stroke-width="${dense?3.4:1.6}"/>`});
 s+=TX(60,46,"sıkışma",10.5,800,"middle","var(--isaret)")+TX(160,46,"genişleme",10.5,800,"middle","var(--su)")+FARR(20,150,130,150,"var(--murekkep)",2)+TX(75,168,"yayılma yönü",10.5,700)+TX(150,14,o.t||"Boyuna dalga: titreşim yayılma ile aynı doğrultuda",11.5,800);return FSV(300,180,"Boyuna dalga",s)}

/* Mıknatıs alan çizgileri */
function Vmiknatis(){let s=`<rect x="110" y="78" width="40" height="24" fill="#e86a6a" ${FM}/><rect x="150" y="78" width="40" height="24" fill="#6a9ae8" ${FM}/>${TX(130,95,"N",13,900,"middle","#fff")}${TX(170,95,"S",13,900,"middle","#fff")}`;
 [28,48,68].forEach(r=>{s+=`<path d="M${130-0} ${78}C${130-r} ${78-r*1.2} ${170+r} ${78-r*1.2} ${170} 78M130 102C${130-r} ${102+r*1.2} ${170+r} ${102+r*1.2} 170 102" fill="none" stroke="var(--su)" stroke-width="1.6"/>`});
 s+=`<path d="M110 90C60 90 60 90 40 90M190 90C240 90 240 90 260 90" stroke="var(--su)" stroke-width="1.6" fill="none"/>`+FARR(150,40,170,42,"var(--su)",1.6)+TX(150,175,"Alan çizgileri N'den çıkar, S'ye girer",11,800);return FSV(300,185,"Çubuk mıknatıs alan çizgileri",s)}

/* Akım taşıyan tel ve manyetik alan (üstten) */
function Vtelalan(){let s='';[22,40,58].forEach((r,i)=>{s+=`<circle cx="150" cy="95" r="${r}" fill="none" stroke="var(--su)" stroke-width="1.8" stroke-dasharray="${i?"":""}"/>`+FARR(150+r,95,150+r-.1,96,"var(--su)",1.8)});
 s+=`<circle cx="150" cy="95" r="9" fill="var(--murekkep)"/><circle cx="150" cy="95" r="3" fill="#fff"/>${TX(150,172,"Akım kâğıttan okura doğru (●)",11,800)}${TX(150,16,"Sağ el kuralı: baş parmak akım, parmaklar alan yönü",10.5,800)}`;return FSV(300,185,"Akım taşıyan telin manyetik alanı",s)}

/* Elektrik alanı: o.q = [[x,y,+1|-1]] */
function Vyuk(o){const Q=o.q||[[110,95,1],[200,95,-1]];let s='';
 Q.forEach(([x,y,k])=>{for(let a=0;a<8;a++){const an=a*Math.PI/4,x1=x+Math.cos(an)*16,y1=y+Math.sin(an)*16,x2=x+Math.cos(an)*44,y2=y+Math.sin(an)*44;s+=k>0?FARR(x1,y1,x2,y2,"var(--isaret)",1.5):FARR(x2,y2,x1,y1,"var(--su)",1.5)}});
 Q.forEach(([x,y,k])=>{s+=`<circle cx="${x}" cy="${y}" r="14" fill="${k>0?"#e86a6a":"#6a9ae8"}" ${FM}/>`+TX(x,y+5,k>0?"+":"−",15,900,"middle","#fff")});
 return FSV(300,190,"Elektrik alan çizgileri",s+TX(150,16,o.t||"Alan çizgileri + yükten çıkar, − yüke girer",11,800))}

/* Düzgün çembersel hareket */
function Vcember(){return FSV(300,190,"Düzgün çembersel hareket",`<circle cx="150" cy="100" r="62" fill="none" stroke="var(--soluk)" stroke-dasharray="4 3"/><circle cx="150" cy="100" r="3" fill="var(--murekkep)"/><circle cx="212" cy="100" r="10" fill="#e86a6a" ${FM}/>${FARR(212,90,212,40,"var(--su)")}${FARR(202,100,160,100,"var(--isaret)")}${TX(228,52,"v (teğet)",11,800,"start","var(--su)")}${TX(172,118,"Fm (merkeze)",10.5,800,"start","var(--isaret)")}<circle cx="88" cy="100" r="6" fill="#e86a6a" opacity=".35"/>${TX(150,184,"Hız yön değiştirir, büyüklük sabit; ivme merkeze doğru",10.5,700)}`)}

/* İki boyutlu hareket: eğik atış */
function Vatis(){let p="M30 160";const pts=[];for(let i=0;i<=20;i++){const x=30+i*12,t=i/20,y=160-4*100*t*(1-t);pts.push([x,y])}p="M"+pts.map(a=>a.join(" ")).join("L");
 return FSV(300,190,"Eğik atış",`<path d="M20 162H290" stroke="#8a7a60" stroke-width="3"/><path d="${p}" fill="none" stroke="var(--su)" stroke-width="2.5" stroke-dasharray="5 3"/><circle cx="30" cy="160" r="6" fill="#e86a6a"/>${FARR(30,160,80,120,"var(--isaret)",2.4)}${TX(88,118,"v₀",11,900,"start","var(--isaret)")}${FARR(150,60,150,92,"var(--murekkep)",2)}${TX(158,84,"g",11,900,"start")}${TX(150,50,"tepe: düşey hız = 0",10.5,800)}${TX(150,16,"Yatay: sabit hız · Düşey: sabit ivme",11,800)}`)}

/* Düzlem ayna, küresel ayna, mercek, kırılma */
function Vayna(o){const t=o.tur||"duz";if(t==="duz")return FSV(300,180,"Düzlem ayna",`<path d="M150 20V160" stroke="#6a9ae8" stroke-width="4"/><path d="M150 20V160" stroke="var(--murekkep)" stroke-width="1" stroke-dasharray="3 3" transform="translate(5 0)"/><path d="M60 150V110M240 150V110" stroke="none"/><path d="M80 130V90" stroke="var(--murekkep)" stroke-width="4"/><circle cx="80" cy="84" r="6" fill="#f6c28f" ${FM}/><path d="M220 130V90" stroke="var(--soluk)" stroke-width="4" stroke-dasharray="3 3"/><circle cx="220" cy="84" r="6" fill="none" stroke="var(--soluk)" stroke-dasharray="3 3"/>${TX(80,150,"cisim",11,800)}${TX(220,150,"görüntü (sanal)",10.5,800,"middle","var(--soluk)")}<path d="M80 100L150 100" stroke="var(--isaret)" stroke-width="2"/><path d="M150 100L220 100" stroke="var(--isaret)" stroke-width="1.6" stroke-dasharray="4 3"/>${TX(150,14,"Cisim ve görüntü aynadan eşit uzaklıkta",11.5,800)}`);
 const cu=t==="cukur",cx=150;let s=`<path d="M20 100H290" stroke="var(--soluk)" stroke-dasharray="4 3"/><path d="${cu?"M250 20Q285 100 250 180":"M250 20Q215 100 250 180"}" fill="none" stroke="#6a9ae8" stroke-width="5"/><circle cx="${cu?160:230}" cy="100" r="3" fill="var(--murekkep)"/><circle cx="${cu?70:300}" cy="100" r="0"/>`;
 if(cu){s+=`<path d="M60 70H250L160 100M60 130H250L160 100" stroke="var(--isaret)" stroke-width="1.8" fill="none"/><path d="M250 70L160 100M250 130L160 100" stroke="none"/>`+TX(160,116,"F",12,900)+TX(250,196-8,"odak noktası F'de toplanır",10.5,800,"end")}
 else{s+=`<path d="M70 70H250M70 130H250" stroke="var(--isaret)" stroke-width="1.8"/><path d="M250 70L290 60M250 130L290 140" stroke="var(--isaret)" stroke-width="1.8"/><path d="M250 70L150 100M250 130L150 100" stroke="var(--soluk)" stroke-dasharray="4 3"/>`+TX(150,116,"F (sanal)",11,900)}
 return FSV(300,200,(cu?"Çukur":"Tümsek")+" ayna",s+TX(150,14,cu?"Çukur ayna ışınları toplar":"Tümsek ayna ışınları dağıtır",12,800))}

function Vmercek(o){const yk=(o.tur||"yakinsak")==="yakinsak";let s=`<path d="M20 100H290" stroke="var(--soluk)" stroke-dasharray="4 3"/><ellipse cx="150" cy="100" rx="${yk?12:7}" ry="70" fill="#cfe9f7" fill-opacity=".8" ${FM}/>`;
 if(yk)s+=`<path d="M40 60H150L230 100M40 140H150L230 100M40 100H230" stroke="var(--isaret)" stroke-width="1.8" fill="none"/><circle cx="230" cy="100" r="3.4" fill="var(--murekkep)"/>${TX(230,118,"F",12,900)}`;
 else s+=`<path d="M40 60H150L240 36M40 140H150L240 164" stroke="var(--isaret)" stroke-width="1.8" fill="none"/><path d="M150 60L70 100M150 140L70 100" stroke="var(--soluk)" stroke-dasharray="4 3"/><circle cx="70" cy="100" r="3.4" fill="var(--murekkep)"/>${TX(70,118,"F (sanal)",10.5,900)}`;
 return FSV(300,190,yk?"Yakınsak mercek":"Iraksak mercek",s+TX(150,16,yk?"Yakınsak (kenarları ince) mercek ışınları toplar":"Iraksak (kenarları kalın) mercek dağıtır",11,800))}

function Vkirilma(o){const a=o.a||50,b=o.b||32;const ia=a*Math.PI/180,rb=b*Math.PI/180;
 return FSV(300,200,"Işığın kırılması",`<rect x="0" y="100" width="300" height="100" fill="#cfe9f7"/><path d="M0 100H300" stroke="var(--murekkep)" stroke-width="1.4"/><path d="M150 10V190" stroke="var(--soluk)" stroke-dasharray="4 3"/>${FARR(150-90*Math.sin(ia),100-90*Math.cos(ia),150,100,"var(--gun)",2.6)}${FARR(150,100,150+90*Math.sin(rb),100+90*Math.cos(rb),"var(--isaret)",2.6)}${TX(100,50,"θ₁ (gelme)",11,800,"end")}${TX(212,160,"θ₂ (kırılma)",11,800,"start")}${TX(270,92,"hava (n küçük)",10,700,"end")}${TX(270,188,"su/cam (n büyük)",10,700,"end")}${TX(150,16,o.t||"Yoğun ortama girince normale yaklaşır",11.5,800)}`)}

function Vprizma(){return FSV(300,180,"Prizma",`<path d="M120 140L180 140L150 40Z" fill="#cfe9f7" fill-opacity=".85" ${FM}/><path d="M30 110L136 94" stroke="#fff" stroke-width="4"/><path d="M30 110L136 94" stroke="var(--murekkep)" stroke-width="1" /><path d="M165 80L270 62" stroke="#e86a6a" stroke-width="2.6"/><path d="M165 80L270 78" stroke="#f0b45a" stroke-width="2.6"/><path d="M165 80L270 94" stroke="#7fbf6f" stroke-width="2.6"/><path d="M165 80L270 110" stroke="#2A7F9E" stroke-width="2.6"/><path d="M165 80L270 126" stroke="#8E6BBF" stroke-width="2.6"/>${TX(60,100,"beyaz ışık",10.5,800)}${TX(270,150,"renklere ayrılır",10.5,800,"end")}`)}

function Vfiber(){return FSV(300,170,"Fiber optik",`<path d="M20 60Q150 20 280 60V110Q150 70 20 110Z" fill="#dff0f8" ${FM}/><path d="M26 85L70 66L110 78L150 62L190 74L230 62L274 74" stroke="var(--isaret)" stroke-width="2.4" fill="none"/>${TX(150,24,"Işık, tam yansımayla fiberin içinde ilerler",11,800)}${TX(150,150,"Çekirdek (n büyük) · Kılıf (n küçük)",10.5,700)}`)}

/* Isınma eğrisi etiketi: Vline kullanılır. Direnç/Ohm grafiği Vline. */

/* Ünite sahneleri */
function Vunit(k){const gid="fu"+k.replace("-","_"),d=`<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--gok)"/><stop offset="1" stop-color="var(--kart)"/></linearGradient></defs><rect width="400" height="120" fill="url(#${gid})"/>`;
 const gr=`<path d="M0 120V100H400V120Z" fill="#c9d3c4"/>`;let s="";
 const sun=(x,y)=>`<circle cx="${x}" cy="${y}" r="14" fill="var(--gun)"/>`;
 const bolt=(x,y)=>`<path d="M${x+14} ${y}L${x} ${y+28}h11l-4 22 22-32h-12l6-18z" fill="var(--gun)" ${FM}/>`;
 const water=`<path d="M0 104Q60 94 120 104T240 104T400 102V120H0Z" fill="var(--su)" opacity=".75"/>`;
 switch(k){
 case "9-1":s=gr+`<g ${FM}><circle cx="90" cy="60" r="22" fill="#e8f2ff"/><circle cx="90" cy="60" r="6" fill="#6a9ae8"/></g><path d="M90 60m-40 0a40 16 0 1 0 80 0a40 16 0 1 0 -80 0" fill="none" stroke="var(--su)" stroke-width="1.6" transform="rotate(30 90 60)"/><path d="M90 60m-40 0a40 16 0 1 0 80 0a40 16 0 1 0 -80 0" fill="none" stroke="var(--isaret)" stroke-width="1.6" transform="rotate(-30 90 60)"/>${bolt(250,24)}<path d="M320 100V50l30 -14v64" stroke="var(--murekkep)" fill="#e8e0cf" ${FM}/>`;break;
 case "9-2":s=gr+`<g ${FM}><rect x="110" y="72" width="60" height="28" rx="6" fill="#e86a6a"/><circle cx="124" cy="102" r="8" fill="#444"/><circle cx="158" cy="102" r="8" fill="#444"/></g>${FARR(60,86,100,86,"var(--su)",3)}${FARR(176,86,236,86,"var(--isaret)",3)}<path d="M260 100q20 -50 50 -40t30 40" fill="none" stroke="var(--murekkep)" stroke-dasharray="4 3"/>`;break;
 case "9-3":s=gr+water+`<g ${FM}><rect x="150" y="50" width="70" height="40" rx="6" fill="#e86a6a"/><path d="M150 90h70l-10 14h-50z" fill="#b84a3a"/></g>${FARR(100,100,100,60,"var(--yes)",3)}<g fill="none" stroke="#fff" stroke-width="2"><circle cx="300" cy="80" r="6"/><circle cx="320" cy="64" r="4"/></g>`;break;
 case "9-4":s=gr+sun(60,34)+`<g ${FM}><path d="M180 100V50q20 -10 30 0v50z" fill="#d6c3a0"/><path d="M200 50q0 -30 10 -30" fill="none" stroke="#e86a6a" stroke-width="4"/></g>${[0,1,2].map(i=>`<path d="M${250+i*22} 96q8 -14 0 -28t0 -28" stroke="var(--isaret)" stroke-width="3" fill="none"/>`).join("")}`;break;
 case "10-1":s=gr+`<g ${FM}><rect x="60" y="74" width="70" height="26" rx="8" fill="#6a9ae8"/><circle cx="76" cy="102" r="7" fill="#444"/><circle cx="116" cy="102" r="7" fill="#444"/></g><path d="M150 90H340" stroke="var(--soluk)" stroke-dasharray="6 4"/>${FARR(200,84,330,84,"var(--isaret)",3)}${TX(270,70,"v",12,900)}`;break;
 case "10-2":s=gr+sun(340,30)+`<g ${FM}><path d="M60 100L120 40" stroke="#8a7a60" stroke-width="5"/><circle cx="124" cy="36" r="9" fill="#e86a6a"/></g>${FARR(150,52,210,76,"var(--su)",2.6)}<g ${FM}><rect x="236" y="62" width="56" height="38" fill="#e8d9a8"/><path d="M236 62l28 -22l28 22" fill="#c8523a"/></g>`;break;
 case "10-3":s=gr+`<path d="M60 40H340V96H60Z" fill="none" stroke="var(--murekkep)" stroke-width="3"/><rect x="84" y="32" width="30" height="16" rx="3" fill="#f6e3b5" ${FM}/><circle cx="300" cy="68" r="13" fill="#fff6a8" ${FM}/>${bolt(180,44)}<path d="M200 96v8" stroke="none"/>`;break;
 case "10-4":s=gr+water+`<path d="M0 70q25 -34 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0" fill="none" stroke="var(--su)" stroke-width="3.2"/><path d="M0 46q25 -34 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0" fill="none" stroke="var(--isaret)" stroke-width="1.6" opacity=".6"/>`;break;
 case "11-1":s=gr+`<path d="M30 100Q110 -20 230 100" fill="none" stroke="var(--soluk)" stroke-dasharray="5 4"/><circle cx="118" cy="46" r="9" fill="#e86a6a" ${FM}/>${FARR(120,56,120,96,"var(--isaret)",3)}<circle cx="320" cy="60" r="28" fill="none" stroke="var(--su)" stroke-width="2"/><circle cx="348" cy="60" r="8" fill="#e86a6a" ${FM}/>${FARR(348,52,348,28,"var(--su)",2.4)}`;break;
 case "11-2":s=gr+`<rect x="90" y="46" width="50" height="22" fill="#e86a6a" ${FM}/><rect x="140" y="46" width="50" height="22" fill="#6a9ae8" ${FM}/>${[0,1].map(i=>`<path d="M${110} ${46}C${70-i*30} ${10-i*8} ${230+i*30} ${10-i*8} ${170} 46" fill="none" stroke="var(--su)" stroke-width="1.6"/>`).join("")}<path d="M260 100v-40h100v40" fill="none" stroke="var(--murekkep)" stroke-width="3"/><circle cx="310" cy="60" r="12" fill="#fff6a8" ${FM}/>${bolt(300,66)}`;break;
 case "11-3":s=gr+`<path d="M30 70H240" stroke="var(--gun)" stroke-width="4"/><ellipse cx="260" cy="70" rx="10" ry="40" fill="#cfe9f7" ${FM}/><path d="M270 60L340 42M270 70L350 70M270 80L340 98" stroke="var(--gun)" stroke-width="2"/><circle cx="60" cy="40" r="12" fill="var(--gun)"/>`;break;
 default:s=gr}
 return`<svg viewBox="0 0 400 120" role="img" aria-label="Ünite çizimi" preserveAspectRatio="xMidYMid slice">${d}${s}</svg>`}
