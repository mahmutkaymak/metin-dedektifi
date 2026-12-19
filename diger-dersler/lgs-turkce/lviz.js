"use strict";
/* LGS Türkçe görselleri */
/* Cümle ögeleri: o.p=[[sözcük,etiket,renk]]; satırlara böler */
function Vcum(o){const W=300,cw=7.2,rows=[];let cur=[],cx=0;
 o.p.forEach(p=>{const w=Math.max(String(p[0]).length*cw+14,String(p[1]||"").length*5.6+10);if(cx+w>W-8&&cur.length){rows.push(cur);cur=[];cx=0}cur.push([p,w]);cx+=w+6});if(cur.length)rows.push(cur);
 let s=o.t?TX(W/2,14,esc(o.t),12.5,800):"",y=o.t?26:6;
 rows.forEach(r=>{let x=4;r.forEach(([p,w])=>{const c=p[2]||"var(--su)";
  s+=`<rect x="${x}" y="${y}" width="${w}" height="28" rx="8" fill="color-mix(in srgb,${c} 16%,var(--kart))" stroke="${c}" stroke-width="1.5"/>`+TX(x+w/2,y+19,p[0],13,700)+(p[1]?`<rect x="${x+2}" y="${y+33}" width="${w-4}" height="3" rx="1.5" fill="${c}"/>`+TX(x+w/2,y+48,p[1],10,800,"middle",c):"");x+=w+6});y+=p1(r)});
 function p1(r){return r.some(([p])=>p[1])?58:38}
 return`<svg viewBox="0 0 ${W} ${y+4}" width="100%" role="img" aria-label="${esc(o.t||"Cümle çözümlemesi")}">${s}</svg>`}
/* Merkez-dal: o.c=merkez, o.d=[[etiket,örnek,renk]] */
function Vdal(o){const W=300,n=o.d.length,H=o.h||190,cx=W/2,cy=H/2+10;let s=o.t?TX(W/2,13,esc(o.t),12.5,800):"";
 o.d.forEach((d,i)=>{const a=-Math.PI/2+i*2*Math.PI/n,x=cx+Math.cos(a)*100,y=cy+Math.sin(a)*(H/2-42),c=d[2]||"var(--su)";
  s+=`<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>`+`<rect x="${x-50}" y="${y-22}" width="100" height="44" rx="12" fill="color-mix(in srgb,${c} 15%,var(--kart))" stroke="${c}" stroke-width="1.6"/>`+TX(x,y-4,d[0],11,800,"middle",c)+TXW(x,y+10,d[1],20,9.5,600)});
 s+=`<circle cx="${cx}" cy="${cy}" r="32" fill="var(--murekkep)"/>`+TXW(cx,cy-2,o.c,9,12,800,"middle","var(--kart)");
 return`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${esc(o.t||o.c)}">${s}</svg>`}
/* Paragraf yapısı: o.b=[[etiket,açıklama,renk]] dikey bloklar */
function Vparag(o){const W=300,rh=o.rh||46;let s=o.t?TX(W/2,13,esc(o.t),12.5,800):"",y=o.t?22:4;
 o.b.forEach((b,i)=>{const c=b[2]||"var(--su)",w=W-8-(o.kademe?i*18:0),x=4+(o.kademe?i*9:0);
  s+=`<rect x="${x}" y="${y}" width="${w}" height="${rh-6}" rx="10" fill="color-mix(in srgb,${c} 16%,var(--kart))" stroke="${c}" stroke-width="1.6"/><rect x="${x}" y="${y}" width="8" height="${rh-6}" rx="4" fill="${c}"/>`+TX(x+18,y+17,b[0],11.5,800,"start",c)+TX(x+18,y+32,b[1],10.5,600,"start");y+=rh});
 return`<svg viewBox="0 0 ${W} ${y+2}" width="100%" role="img" aria-label="${esc(o.t||"Yapı şeması")}">${s}</svg>`}
/* Afiş / ilan: o.e emoji, o.b başlık, o.s=[satırlar], o.a alt not, o.c renk */
function Vafis(o){const c=o.c||"var(--isaret)";let s=`<rect x="14" y="6" width="272" height="${o.h||178}" rx="14" fill="color-mix(in srgb,${c} 10%,var(--kart))" stroke="${c}" stroke-width="3"/><rect x="24" y="16" width="252" height="${(o.h||178)-20}" rx="9" fill="none" stroke="${c}" stroke-width="1.2" stroke-dasharray="5 4"/>`;
 s+=`<text x="150" y="68" text-anchor="middle" font-size="42">${o.e||"📢"}</text>`+TXW(150,92,o.b,22,16,800,"middle",c);
 o.s.forEach((l,i)=>{s+=TXW(150,128+i*17,l,36,11.5,600)});
 if(o.a)s+=TX(150,(o.h||178)-6,o.a,10,700,"middle","var(--soluk)");
 return`<svg viewBox="0 0 300 ${(o.h||178)+14}" width="100%" role="img" aria-label="${esc(o.al||"Afiş")}">${s}</svg>`}
/* Ok şeması (neden→sonuç vb.): o.a=[[kutu,renk]] zincir */
function Vzincir(o){const W=300,n=o.a.length,bw=(W-8-(n-1)*16)/n;let s=o.t?TX(W/2,13,esc(o.t),12.5,800):"",y=o.t?24:6;
 o.a.forEach((a,i)=>{const x=4+i*(bw+16),c=a[1]||"var(--su)";s+=`<rect x="${x}" y="${y}" width="${bw}" height="52" rx="10" fill="color-mix(in srgb,${c} 16%,var(--kart))" stroke="${c}" stroke-width="1.6"/>`+TXW(x+bw/2,y+21,a[0],Math.max(6,Math.floor(bw/6)),10.5,700);if(i<n-1)s+=`<path d="M${x+bw+2} ${y+26}h12m-4 -5l5 5-5 5" stroke="var(--murekkep)" stroke-width="2" fill="none" stroke-linecap="round"/>`});
 return`<svg viewBox="0 0 ${W} ${y+58}" width="100%" role="img" aria-label="${esc(o.t||"Ok şeması")}">${s}</svg>`}
