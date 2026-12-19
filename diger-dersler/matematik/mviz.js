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


/* ===== MATEMATİK ÇİZİMLERİ ===== */
const MFM=`stroke="var(--murekkep)" stroke-width="1.3"`;
const MHALO=(c)=>`style="font:700 10px 'IBM Plex Sans',sans-serif;fill:${c};paint-order:stroke;stroke:var(--kart);stroke-width:3px;stroke-linejoin:round"`;
const MSV=(w,h,l,b)=>`<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(l)}">${b}</svg>`;
const mgcd=(a,b)=>b?mgcd(b,a%b):a;
const FPI=d=>x=>{const k=Math.round(x/(Math.PI/d));if(!k)return"0";const g=mgcd(Math.abs(k),d),n=Math.abs(k)/g,m=d/g;return(k<0?"−":"")+(n===1?"":n)+"π"+(m>1?"/"+m:"")};
const MF1=v=>(+(+v).toFixed(2)).toString().replace(".",",").replace("-","−");

/* Koordinat düzlemi + fonksiyon grafikleri */
let MGN=0;
function MG(o){const W=o.w||300,H=o.h||210,L=o.L||28,R=12,T=o.t?26:10,B=22,[x0,x1]=o.xr,[y0,y1]=o.yr,id="mg"+(MGN++);
 const sx=x=>L+(x-x0)/(x1-x0)*(W-L-R),sy=y=>T+(1-(y-y0)/(y1-y0))*(H-T-B),fx=o.fx||MF1,fy=o.fy||MF1,stx=o.sx||1,sty=o.sy||1;
 let s=(o.t?TX(W/2,15,o.t,12.5,800):"")+`<defs><clipPath id="${id}"><rect x="${L}" y="${T}" width="${W-L-R}" height="${H-T-B}"/></clipPath></defs>`;
 (o.band||[]).forEach(b=>{s+=`<rect x="${sx(b.a)}" y="${T}" width="${Math.max(1,sx(b.b)-sx(b.a))}" height="${H-T-B}" fill="${b.c||"var(--gun)"}" opacity=".22"/>`});
 const ax=(x0<=0&&0<=x1)?sx(0):L,ay=(y0<=0&&0<=y1)?sy(0):H-B;
 for(let k=Math.ceil(x0/stx-1e-9);k<=Math.floor(x1/stx+1e-9);k++){const x=k*stx,X=sx(x);s+=`<line x1="${X}" y1="${T}" x2="${X}" y2="${H-B}" stroke="var(--cizgi)" stroke-width=".7" opacity=".8"/>`;if(k)s+=TX(X,ay+(ay>H-B-14?-4:12),fx(x),8.5,600,"middle","var(--soluk)")}
 for(let k=Math.ceil(y0/sty-1e-9);k<=Math.floor(y1/sty+1e-9);k++){const y=k*sty,Y=sy(y);s+=`<line x1="${L}" y1="${Y}" x2="${W-R}" y2="${Y}" stroke="var(--cizgi)" stroke-width=".7" opacity=".8"/>`;if(k)s+=TX(ax-3,Y+3,fy(y),8.5,600,"end","var(--soluk)")}
 s+=`<path d="M${L} ${ay}H${W-R+4}M${ax} ${H-B}V${T-4}" stroke="var(--murekkep)" stroke-width="1.5" fill="none"/><path d="M${W-R+6} ${ay}l-6 -3v6zM${ax} ${T-6}l-3 6h6z" fill="var(--murekkep)"/>`+TX(W-R+2,ay-5,o.xn||"x",10,800,"end")+TX(ax+8,T+4,o.yn||"y",10,800,"start");
 (o.v||[]).forEach(v=>{s+=`<line x1="${sx(v.x)}" y1="${T}" x2="${sx(v.x)}" y2="${H-B}" stroke="${v.c||"var(--isaret)"}" stroke-width="1.5" stroke-dasharray="5 4"/>`+(v.l?TX(sx(v.x)+3,T+11,v.l,9.5,700,"start",v.c||"var(--isaret)"):"")});
 (o.hz||[]).forEach(v=>{s+=`<line x1="${L}" y1="${sy(v.y)}" x2="${W-R}" y2="${sy(v.y)}" stroke="${v.c||"var(--isaret)"}" stroke-width="1.5" stroke-dasharray="5 4"/>`+(v.l?TX(W-R-2,sy(v.y)-4,v.l,9.5,700,"end",v.c||"var(--isaret)"):"")});
 (o.f||[]).forEach(F=>{const a=F.dom?F.dom[0]:x0,b=F.dom?F.dom[1]:x1,N=F.n||280;let d="",pen=false,py=null;
  for(let i=0;i<=N;i++){const x=a+(b-a)*i/N,y=F.fn(x);if(!isFinite(y)||y<y0-(y1-y0)*2||y>y1+(y1-y0)*2){pen=false;py=null;continue}
   if(py!==null&&Math.abs(y-py)>(y1-y0)*.9)pen=false;d+=(pen?"L":"M")+sx(x).toFixed(1)+" "+sy(y).toFixed(1);pen=true;py=y}
  s+=`<path d="${d}" clip-path="url(#${id})" fill="none" stroke="${F.c||"var(--su)"}" stroke-width="${F.w||2.4}" ${F.dash?'stroke-dasharray="6 4"':""} stroke-linecap="round" stroke-linejoin="round"/>`;
  if(F.l!==undefined){const lx=F.lx!==undefined?F.lx:x1-(x1-x0)*.14,ly=F.fn(lx);if(isFinite(ly))s+=TX(sx(lx)+(F.dx||0),sy(ly)+(F.dy!==undefined?F.dy:-7),F.l,10,800,F.la||"middle",F.c||"var(--su)",MHALO(F.c||"var(--su)"))}});
 (o.sg||[]).forEach(g=>{s+=`<line x1="${sx(g[0])}" y1="${sy(g[1])}" x2="${sx(g[2])}" y2="${sy(g[3])}" stroke="${g[4]||"var(--murekkep)"}" stroke-width="2" ${g[5]?'stroke-dasharray="5 4"':""} stroke-linecap="round"/>`});
 (o.pt||[]).forEach(p=>{s+=`<circle cx="${sx(p.x)}" cy="${sy(p.y)}" r="${p.r||3.6}" fill="${p.o?"var(--kart)":(p.c||"var(--isaret)")}" stroke="${p.c||"var(--isaret)"}" stroke-width="1.8"/>`+(p.l?TX(sx(p.x)+(p.dx||6),sy(p.y)+(p.dy!==undefined?p.dy:-6),p.l,9.5,800,p.a||"start",p.c||"var(--isaret)",MHALO(p.c||"var(--isaret)")):"")});
 return MSV(W,H,o.t||"Grafik",s)}

/* Sayı doğrusu ve aralıklar: o.r=[min,max], o.iv=[{a,b,ac,bc,l,c}] (a/b = ±Infinity olabilir) */
function Vsayi(o){const W=300,[a0,b0]=o.r,L=18,R=18,sx=x=>L+(x-a0)/(b0-a0)*(W-L-R),rh=36,T=o.t?26:8,H=T+o.iv.length*rh+22;let s=o.t?TX(W/2,15,o.t,12.5,800):"";
 for(let x=Math.ceil(a0);x<=b0;x++){const X=sx(x);s+=`<line x1="${X}" y1="${T}" x2="${X}" y2="${H-18}" stroke="var(--cizgi)" stroke-width=".8"/>`+TX(X,H-5,String(x).replace("-","−"),9.5,700,"middle","var(--soluk)")}
 o.iv.forEach((v,i)=>{const y=T+i*rh+24,c=v.c||"var(--su)",A=isFinite(v.a)?sx(v.a):L-6,B=isFinite(v.b)?sx(v.b):W-R+6;
  s+=`<line x1="${L-6}" y1="${y}" x2="${W-R+6}" y2="${y}" stroke="var(--murekkep)" stroke-width="1.2"/><line x1="${A}" y1="${y}" x2="${B}" y2="${y}" stroke="${c}" stroke-width="5" stroke-linecap="butt"/>`;
  if(!isFinite(v.a))s+=`<path d="M${L-6} ${y}l8 -5v10z" fill="${c}"/>`;else s+=`<circle cx="${A}" cy="${y}" r="5" fill="${v.ac?c:"var(--kart)"}" stroke="${c}" stroke-width="2"/>`;
  if(!isFinite(v.b))s+=`<path d="M${W-R+6} ${y}l-8 -5v10z" fill="${c}"/>`;else s+=`<circle cx="${B}" cy="${y}" r="5" fill="${v.bc?c:"var(--kart)"}" stroke="${c}" stroke-width="2"/>`;
  s+=TX(Math.min(Math.max((A+B)/2,60),W-60),y-11,v.l,11,800,"middle",c)});
 return MSV(W,H,o.t||"Sayı doğrusu",s)}

/* Sayı kümeleri: N ⊂ Z ⊂ Q ⊂ R */
function Vkume(){let s=TX(150,14,"Sayı kümeleri",12.5,800);
 s+=`<rect x="6" y="22" width="288" height="160" rx="14" fill="var(--izo)" fill-opacity=".35" ${MFM}/><ellipse cx="126" cy="102" rx="106" ry="68" fill="#f6d58a" fill-opacity=".5" ${MFM}/><ellipse cx="100" cy="102" rx="68" ry="48" fill="#cfe9f7" fill-opacity=".75" ${MFM}/><ellipse cx="88" cy="102" rx="32" ry="27" fill="#c6efb8" fill-opacity=".9" ${MFM}/>`;
 s+=TX(88,98,"ℕ",14,900)+TX(88,113,"0, 1, 2…",9,700)+TX(102,70,"ℤ",13,900)+TX(148,106,"−2, −1",9.5,700)+TX(150,50,"ℚ",13,900)+TX(206,98,"1/2",9.5,700)+TX(204,114,"0,75",9.5,700)+TX(194,132,"−2/3",9.5,700)+TX(262,92,"π",14,900,"middle","var(--isaret)")+TX(262,110,"√2",12,900,"middle","var(--isaret)")+TX(262,132,"irrasyonel",8.5,700,"middle","var(--isaret)")+TX(18,38,"ℝ",14,900);
 return MSV(300,190,"Sayı kümeleri",s)}

/* Genel geometri: o.p noktalar (SVG koordinatı), o.l çizgiler [A,B,{c,w,d,t,o,k}], o.poly, o.ang, o.c daireler, o.txt */
function Vgeo(o){const W=300,H=o.h||190,P=o.p;let s=o.t?TX(W/2,14,o.t,12.5,800):"";
 (o.poly||[]).forEach(q=>{s+=`<polygon points="${q[0].map(k=>P[k].join(",")).join(" ")}" fill="${q[1]||"var(--izo)"}" fill-opacity="${q[2]||.5}" stroke="none"/>`});
 (o.c||[]).forEach(c=>{const C=c.p?P[c.p]:[c.x,c.y];s+=`<circle cx="${C[0]}" cy="${C[1]}" r="${c.r}" fill="${c.f||"none"}" fill-opacity=".35" stroke="${c.c||"var(--murekkep)"}" stroke-width="1.6" ${c.d?'stroke-dasharray="5 4"':""}/>`});
 (o.l||[]).forEach(l=>{const a=P[l[0]],b=P[l[1]],op=l[2]||{};s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${op.c||"var(--murekkep)"}" stroke-width="${op.w||2}" ${op.d?'stroke-dasharray="5 4"':""} stroke-linecap="round"/>`;
  const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
  if(op.k)for(let i=0;i<op.k;i++){const off=(i-(op.k-1)/2)*4;s+=`<line x1="${mx+dx/L*off+nx*5}" y1="${my+dy/L*off+ny*5}" x2="${mx+dx/L*off-nx*5}" y2="${my+dy/L*off-ny*5}" stroke="${op.c||"var(--murekkep)"}" stroke-width="1.6"/>`}
  if(op.t){const of=op.o||[nx*12,ny*12+3];s+=TX(mx+of[0],my+of[1],op.t,10.5,800,"middle",op.tc||op.c||"var(--murekkep)",MHALO(op.tc||op.c||"var(--murekkep)"))}});
 (o.ang||[]).forEach(an=>{const v=P[an.v],a=P[an.a],b=P[an.b],r=an.r||16,t1=Math.atan2(a[1]-v[1],a[0]-v[0]),t2=Math.atan2(b[1]-v[1],b[0]-v[0]);let d=t2-t1;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
  const c=an.c||"var(--isaret)";
  if(an.sq){const q=an.r||10,ua=[Math.cos(t1),Math.sin(t1)],ub=[Math.cos(t2),Math.sin(t2)];s+=`<path d="M${v[0]+ua[0]*q} ${v[1]+ua[1]*q}L${v[0]+(ua[0]+ub[0])*q} ${v[1]+(ua[1]+ub[1])*q}L${v[0]+ub[0]*q} ${v[1]+ub[1]*q}" fill="none" stroke="${c}" stroke-width="1.6"/>`}
  else{const x1=v[0]+r*Math.cos(t1),y1=v[1]+r*Math.sin(t1),x2=v[0]+r*Math.cos(t2),y2=v[1]+r*Math.sin(t2);s+=`<path d="M${x1} ${y1}A${r} ${r} 0 0 ${d>0?1:0} ${x2} ${y2}" fill="none" stroke="${c}" stroke-width="1.8"/>`;
   if(an.l){const tm=t1+d/2;s+=TX(v[0]+(r+9)*Math.cos(tm),v[1]+(r+9)*Math.sin(tm)+4,an.l,10.5,800,"middle",c,MHALO(c))}}});
 const ks=Object.keys(P).filter(k=>k[0]!=="_"),cx=ks.reduce((a,k)=>a+P[k][0],0)/ks.length,cy=ks.reduce((a,k)=>a+P[k][1],0)/ks.length;
 ks.forEach(k=>{const p=P[k],dx=p[0]-cx,dy=p[1]-cy,L=Math.hypot(dx,dy)||1,lb=(o.lb&&o.lb[k]!==undefined)?o.lb[k]:k;if(lb==="")return;s+=`<circle cx="${p[0]}" cy="${p[1]}" r="2.6" fill="var(--murekkep)"/>`+TX(p[0]+dx/L*12,p[1]+dy/L*12+4,lb,11.5,800)});
 (o.txt||[]).forEach(t=>{s+=TX(t[0],t[1],t[2],t[3]||10.5,t[5]||700,t[6]||"middle",t[4]||"var(--murekkep)")});
 return MSV(W,H,o.t||"Geometri şekli",s)}
const MRP=(n,cx,cy,r,rot=-90)=>Array.from({length:n},(_,i)=>{const a=(rot+360*i/n)*Math.PI/180;return[+(cx+r*Math.cos(a)).toFixed(1),+(cy+r*Math.sin(a)).toFixed(1)]});

/* Birim çember */
function Vbirim(o){const W=300,H=200,cx=100,cy=102,r=74,th=o.a===undefined?40:o.a,a=th*Math.PI/180,px=cx+r*Math.cos(a),py=cy-r*Math.sin(a);
 let s=TX(W/2,14,o.t||"Birim çember",12.5,800)+`<path d="M${cx-r-12} ${cy}H${cx+r+14}M${cx} ${cy+r+12}V${cy-r-14}" stroke="var(--murekkep)" stroke-width="1.3"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--izo)" fill-opacity=".3" stroke="var(--murekkep)" stroke-width="1.6"/>`;
 s+=`<line x1="${cx}" y1="${cy}" x2="${px}" y2="${py}" stroke="var(--murekkep)" stroke-width="2"/><line x1="${cx}" y1="${cy}" x2="${px}" y2="${cy}" stroke="var(--su)" stroke-width="4"/><line x1="${px}" y1="${cy}" x2="${px}" y2="${py}" stroke="var(--isaret)" stroke-width="4"/>`;
 s+=`<path d="M${cx+20} ${cy}A20 20 0 0 0 ${cx+20*Math.cos(a)} ${cy-20*Math.sin(a)}" fill="none" stroke="var(--gun)" stroke-width="2"/>`+TX(cx+30,cy-6,"θ",12,900,"middle","var(--gun)");
 s+=`<circle cx="${px}" cy="${py}" r="4.5" fill="var(--murekkep)"/>`+TX(px+(Math.cos(a)>=0?6:-6),py-7,"P",11,900,Math.cos(a)>=0?"start":"end")+TX(cx+(px-cx)/2,cy+(Math.sin(a)>=0?15:-7),"cos θ",10,800,"middle","var(--su)")+TX(px+(Math.cos(a)>=0?6:-6),(cy+py)/2+4,"sin θ",10,800,Math.cos(a)>=0?"start":"end","var(--isaret)");
 s+=TX(cx+r+2,cy+13,"1",9,700,"start","var(--soluk)")+TX(cx-r-2,cy+13,"−1",9,700,"end","var(--soluk)")+TX(cx+7,cy-r-3,"1",9,700,"start","var(--soluk)")+TX(cx+7,cy+r+9,"−1",9,700,"start","var(--soluk)");
 const f=v=>MF1(+v.toFixed(2)),cs=Math.cos(a),sn=Math.sin(a);
 s+=TX(212,70,"θ = "+th+"°",12,800,"start")+TX(212,92,"cos θ ≈ "+f(cs),11,700,"start","var(--su)")+TX(212,112,"sin θ ≈ "+f(sn),11,700,"start","var(--isaret)")+(Math.abs(cs)>1e-6?TX(212,132,"tan θ ≈ "+f(sn/cs),11,700,"start","var(--yes)"):TX(212,132,"tan θ tanımsız",11,700,"start","var(--yes)"));
 return MSV(W,H,"Birim çember",s)}

/* Olasılık ağacı: o.b=[{n,p,c:[{n,p,j}]}] */
function Vagac(o){const leaf=o.b.reduce((a,b)=>a+b.c.length,0),W=300,H=Math.max(150,30+leaf*30),top=o.t?30:16,sp=(H-top-12)/Math.max(1,leaf-1);let s=o.t?TX(W/2,14,o.t,12.5,800):"",li=0;const rx=22,ry=(top+H-12)/2,x1=112,x2=196;
 const node=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="11" fill="var(--kart)" stroke="var(--murekkep)" stroke-width="1.4"/>`+TX(x,y+4,n,10.5,800);
 o.b.forEach(b=>{const ys=b.c.map(()=>top+(li++)*sp),y1=ys.reduce((a,c)=>a+c,0)/ys.length;
  s+=`<line x1="${rx+11}" y1="${ry}" x2="${x1-11}" y2="${y1}" stroke="var(--murekkep)" stroke-width="1.4"/>`+TX((rx+x1)/2,(ry+y1)/2-4,b.p,10,800,"middle","var(--su)",MHALO("var(--su)"))+node(x1,y1,b.n);
  b.c.forEach((c,i)=>{s+=`<line x1="${x1+11}" y1="${y1}" x2="${x2-11}" y2="${ys[i]}" stroke="var(--murekkep)" stroke-width="1.4"/>`+TX((x1+x2)/2,(y1+ys[i])/2-4,c.p,10,800,"middle","var(--su)",MHALO("var(--su)"))+node(x2,ys[i],c.n)+(c.j?TX(x2+18,ys[i]+4,c.j,10.5,800,"start","var(--isaret)"):"")})});
 s+=`<circle cx="${rx}" cy="${ry}" r="5" fill="var(--murekkep)"/>`;
 return MSV(W,H,o.t||"Olasılık ağacı",s)}

/* Histogram: o.k etiketler, o.v değerler */
function Vhist(o){const W=300,H=170,L=30,R=10,T=o.t?30:14,B=34,n=o.v.length,mx=o.max||Math.max(...o.v)*1.15,bw=(W-L-R)/n;let s=o.t?TX(W/2,15,o.t,12.5,800):"";
 for(let i=0;i<=4;i++){const y=T+(H-T-B)*(1-i/4);s+=`<line x1="${L}" y1="${y}" x2="${W-R}" y2="${y}" stroke="var(--cizgi)" stroke-width=".8"/>`+TX(L-4,y+3,MF1(mx*i/4),8.5,600,"end","var(--soluk)")}
 o.v.forEach((v,i)=>{const h=(H-T-B)*v/mx,x=L+i*bw,y=H-B-h;s+=`<rect x="${x+1}" y="${y}" width="${bw-2}" height="${h}" fill="${(o.c&&o.c[i])||"var(--su)"}" fill-opacity=".8" ${MFM}/>`+TX(x+bw/2,y-4,String(v),9.5,800)+TX(x+bw/2,H-B+13,o.k[i],9,700)});
 s+=`<line x1="${L}" y1="${H-B}" x2="${W-R}" y2="${H-B}" stroke="var(--murekkep)" stroke-width="1.5"/>`+(o.xn?TX(W/2,H-4,o.xn,9.5,700,"middle","var(--soluk)"):"");
 return MSV(W,H,o.t||"Histogram",s)}

/* Kutu grafiği */
function Vkutu(o){const W=300,[a0,b0]=o.r,L=16,R=16,sx=x=>L+(x-a0)/(b0-a0)*(W-L-R),y=70,H=130;let s=TX(W/2,14,o.t||"Kutu grafiği",12.5,800);
 const st=o.st||10;for(let x=Math.ceil(a0/st)*st;x<=b0;x+=st)s+=`<line x1="${sx(x)}" y1="40" x2="${sx(x)}" y2="${H-26}" stroke="var(--cizgi)" stroke-width=".8"/>`+TX(sx(x),H-12,String(x),9,700,"middle","var(--soluk)");
 s+=`<line x1="${sx(o.min)}" y1="${y}" x2="${sx(o.max)}" y2="${y}" stroke="var(--murekkep)" stroke-width="2"/><line x1="${sx(o.min)}" y1="${y-9}" x2="${sx(o.min)}" y2="${y+9}" stroke="var(--murekkep)" stroke-width="2"/><line x1="${sx(o.max)}" y1="${y-9}" x2="${sx(o.max)}" y2="${y+9}" stroke="var(--murekkep)" stroke-width="2"/><rect x="${sx(o.q1)}" y="${y-18}" width="${sx(o.q3)-sx(o.q1)}" height="36" fill="var(--su)" fill-opacity=".35" ${MFM}/><line x1="${sx(o.m)}" y1="${y-18}" x2="${sx(o.m)}" y2="${y+18}" stroke="var(--isaret)" stroke-width="3"/>`;
 [["en küçük",o.min,y-16,"middle"],["Q₁",o.q1,y-24,"middle"],["medyan",o.m,y-24,"middle"],["Q₃",o.q3,y-24,"middle"],["en büyük",o.max,y-16,"middle"]].forEach((t,i)=>{s+=TX(sx(t[1]),t[2]-(i%2?0:0)-2-(i===0||i===4?0:0),t[0],9,800,t[3],i===2?"var(--isaret)":"var(--murekkep)")});
 return MSV(W,H,"Kutu grafiği",s)}

/* Ünite sahneleri */
/* ünite çizimi eski sıraya göre çizildi; yeni numaradan eskiye çevir */
const VOLD={"9-3":"9-4","9-4":"9-5","9-5":"9-3","10-1":"10-4","10-2":"10-6","10-3":"10-1","10-4":"10-2","10-5":"10-3","10-6":"10-5","11-1":"11-5","11-2":"11-4","11-3":"11-1","11-4":"11-2","11-5":"11-3"};
function Vunit(k){k=VOLD[k]||k;const gid="mu"+k.replace("-","_"),d=`<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--gok)"/><stop offset="1" stop-color="var(--kart)"/></linearGradient></defs><rect width="400" height="120" fill="url(#${gid})"/>`;
 const gr=`<rect x="0" y="102" width="400" height="18" fill="#d8cfb8"/>`,pen=`<path d="M300 20l60 60l-10 14l-14-10z" fill="#f0c04a" ${MFM}/><path d="M350 94l-14 -10l4 -12z" fill="#f2d7b0" ${MFM}/>`;
 const sym=(x,y,t,c,sz=34)=>TX(x,y,t,sz,900,"middle",c||"var(--murekkep)");
 const ax=(x,y,w,h)=>`<path d="M${x} ${y+h}H${x+w}M${x} ${y+h}V${y}" stroke="var(--murekkep)" stroke-width="2" fill="none"/>`;
 let s=gr;
 switch(k){
 case "9-1":s+=sym(70,70,"√2","var(--isaret)",36)+sym(150,66,"2³","var(--su)",34)+sym(230,70,"[−2, 3)","var(--yes)",24)+sym(325,66,"ℝ","var(--gun)",40);break;
 case "9-2":s+=ax(60,16,130,86)+`<path d="M62 92L186 28" stroke="var(--su)" stroke-width="4" fill="none"/><path d="M230 30L260 90L290 30" stroke="var(--isaret)" stroke-width="4" fill="none" transform="translate(0 0)"/>`+sym(330,72,"|x|","var(--murekkep)",30);break;
 case "9-3":s+=[[40,"başla","#c6efb8"],[130,"işlem","#cfe9f7"],[220,"karar?","#f6d58a"],[310,"bitir","#f4a8a0"]].map(b=>`<rect x="${b[0]}" y="42" width="72" height="32" rx="10" fill="${b[2]}" ${MFM}/>`+TX(b[0]+36,63,b[1],11,800)).join("")+`<path d="M112 58H130M202 58H220M292 58H310" stroke="var(--murekkep)" stroke-width="2.2"/>`;break;
 case "9-4":s+=`<polygon points="60,98 170,98 120,30" fill="#cfe9f7" ${MFM}/><polygon points="220,98 330,98 330,40" fill="#c6efb8" ${MFM}/>`+sym(120,84,"α","var(--isaret)",18)+TX(330,92,"90°",11,800,"end");break;
 case "9-5":s+=`<polygon points="40,98 130,98 90,36" fill="#f6d58a" ${MFM}/><polygon points="160,98 250,98 210,36" fill="#f6d58a" ${MFM}/><polygon points="290,98 350,98 320,56" fill="#cfe9f7" ${MFM}/>`+sym(146,70,"≅","var(--isaret)",30)+sym(272,76,"~","var(--su)",26);break;
 case "9-6":s+=ax(60,14,170,88)+[40,62,30,76,50].map((h,i)=>`<rect x="${72+i*30}" y="${100-h}" width="22" height="${h}" fill="${["#f4a8a0","#f6d58a","#c6efb8","#cfe9f7","#d8c6f0"][i]}" ${MFM}/>`).join("")+sym(300,70,"x̄","var(--su)",40);break;
 case "9-7":s+=`<rect x="70" y="40" width="54" height="54" rx="10" fill="#fff" ${MFM}/>`+[[85,55],[109,79],[97,67],[85,79],[109,55]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="var(--murekkep)"/>`).join("")+sym(230,70,"P(A)","var(--isaret)",30)+sym(325,70,"3/6","var(--su)",30);break;
 case "10-1":s+=sym(80,70,"12","var(--murekkep)",36)+`<path d="M90 76L120 98M70 76L40 98" stroke="var(--murekkep)" stroke-width="2"/>`+sym(40,94,"3","var(--isaret)",18)+sym(120,94,"4","var(--su)",18)+sym(250,66,"EBOB","var(--yes)",26)+sym(335,66,"EKOK","var(--gun)",26);break;
 case "10-2":s+=ax(60,14,140,88)+`<path d="M80 30Q130 150 180 30" stroke="var(--isaret)" stroke-width="4" fill="none"/>`+`<path d="M250 96Q270 40 330 34" stroke="var(--su)" stroke-width="4" fill="none"/>`+sym(220,40,"x²","var(--isaret)",20)+sym(340,80,"√x","var(--su)",20);break;
 case "10-3":s+=[["A","#f4a8a0"],["B","#cfe9f7"],["C","#c6efb8"]].map((b,i)=>`<rect x="${70+i*44}" y="46" width="36" height="36" rx="8" fill="${b[1]}" ${MFM}/>`+TX(88+i*44,70,b[0],18,900)).join("")+sym(250,72,"3! = 6","var(--murekkep)",26)+sym(340,72,"C(n,r)","var(--su)",18);break;
 case "10-4":s+=`<polygon points="50,98 190,98 150,34" fill="#cfe9f7" ${MFM}/><path d="M150 34V98" stroke="var(--isaret)" stroke-width="2.4" stroke-dasharray="5 4"/>`+sym(62,86,"θ","var(--isaret)",14)+sym(280,70,"sin","var(--su)",28)+sym(350,70,"cos","var(--yes)",28);break;
 case "10-5":s+=ax(60,14,150,88)+`<path d="M62 94L200 30" stroke="var(--su)" stroke-width="3.4"/><circle cx="90" cy="81" r="5" fill="var(--isaret)"/><circle cx="170" cy="44" r="5" fill="var(--isaret)"/>`+sym(280,66,"m = ?","var(--isaret)",28)+sym(345,66,"d","var(--yes)",34);break;
 case "10-6":s+=`<g ${MFM}>${[0,1].map(r=>[0,1].map(c=>`<rect x="${70+c*58}" y="${30+r*32}" width="56" height="30" fill="${(r+c)%2?"#f6d58a":"#cfe9f7"}"/>`+TX(98+c*58,50+r*32,["32","18","14","36"][r*2+c],13,800)).join("")).join("")}</g>`+sym(260,70,"χ?","var(--isaret)",30)+sym(335,70,"ilişki","var(--su)",20);break;
 case "10-7":s+=`<circle cx="70" cy="60" r="8" fill="var(--murekkep)"/><path d="M78 60L130 36M78 60L130 84" stroke="var(--murekkep)" stroke-width="2"/><circle cx="138" cy="36" r="8" fill="#f4a8a0" ${MFM}/><circle cx="138" cy="84" r="8" fill="#cfe9f7" ${MFM}/>`+sym(240,66,"P(A|B)","var(--isaret)",26)+sym(335,66,"Bayes","var(--su)",24);break;
 case "11-1":s+=ax(40,14,330,88)+`<path d="M44 58C80 -4 110 -4 150 58S220 120 260 58S320 -4 366 58" stroke="var(--isaret)" stroke-width="4" fill="none"/><path d="M44 58C80 120 110 120 150 58S220 -4 260 58S320 120 366 58" stroke="var(--su)" stroke-width="3" fill="none" opacity=".7"/>`;break;
 case "11-2":s+=ax(50,14,150,88)+`<path d="M54 96Q130 94 190 20" stroke="var(--isaret)" stroke-width="4" fill="none"/>`+`<path d="M230 96V20M230 96Q250 40 300 28" stroke="var(--su)" stroke-width="4" fill="none"/>`+sym(335,60,"2ˣ","var(--isaret)",24)+sym(335,92,"log","var(--su)",22);break;
 case "11-3":s+=[[50,"x","#c6efb8"],[150,"g","#cfe9f7"],[250,"f","#f6d58a"],[340,"f(g(x))","#f4a8a0"]].map((b,i)=>`<rect x="${b[0]-(i===3?38:22)}" y="46" width="${i===3?76:44}" height="34" rx="9" fill="${b[2]}" ${MFM}/>`+TX(b[0],69,b[1],i===3?12:16,900)).join("")+`<path d="M76 63H124M176 63H224M276 63H298" stroke="var(--murekkep)" stroke-width="2.4"/>`;break;
 case "11-4":s+=`<polygon points="${MRP(4,70,62,36,-45).join(" ")}" fill="#cfe9f7" ${MFM}/><polygon points="${MRP(5,160,62,38).join(" ")}" fill="#c6efb8" ${MFM}/><polygon points="${MRP(6,250,62,38,0).join(" ")}" fill="#f6d58a" ${MFM}/><polygon points="320,30 372,50 346,64 372,96 316,86" fill="#f4a8a0" ${MFM}/>`;break;
 case "11-5":s+=ax(50,14,170,88)+[[70,86],[90,76],[110,70],[130,62],[150,52],[170,48],[190,36],[100,82],[160,60]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="var(--su)"/>`).join("")+`<path d="M60 92L205 30" stroke="var(--isaret)" stroke-width="3"/>`+sym(300,64,"r ≈ 0,9","var(--isaret)",26);break;
 default:s+=""}
 return`<svg viewBox="0 0 400 120" role="img" aria-label="Ünite çizimi" preserveAspectRatio="xMidYMid slice">${d}${s}</svg>`}
