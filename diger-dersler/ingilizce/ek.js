"use strict";
/* İngilizce içerik yardımcıları — kısa yazım için (kart, etkinlik, ölçme üreticileri) */
const _RC=["var(--su)","var(--isaret)","var(--gun)","var(--yes)"];
/* kart: C(başlık, [paragraflar], özet, görsel fonksiyonu) */
const C=(b,m,k,g)=>({b,m:Array.isArray(m)?m:[m],k,g});
/* görseller */
const GT=(t,lw,h,r)=>()=>Vtablo({t,lw,h,r});
const GS=(t,ev,h)=>()=>Vseri({t,ev:ev.map((e,i)=>[e[0],e[1],e[2]||["#6aa9e8","#f0b45a","#7fbf6f","#e86a6a","#a08ad8"][i%5]]),h:h||150});
const GI=(a,b,la,lb)=>()=>Vikili(a,b,la,lb);
/* etkinlikler */
const EE=(ad,g,cift,w)=>({t:"esle",ad,g,cift,w:w||"Doğru eşleştirmeler."});
const ES=(ad,g,adim,w)=>({t:"sirala",ad,g,adim,w:w||"Doğru sıra."});
const EK=(ad,g,kats,oge)=>({t:"sinif",ad,g,kat:kats.map((x,i)=>({id:"k"+i,ad:x,c:_RC[i%4]})),oge:oge.map(o=>({t:o[0],k:"k"+o[1],w:o[2]||""}))});
const EC=(ad,g,q)=>({t:"mc",ad,g,q:q.map(x=>({q:x[0],o:x[1],w:x[2]||""}))});
const EO=(ad,g,oge)=>({t:"sec",ad,g,oge:oge.map(o=>({t:o[0],ok:o[1],w:o[2]||""}))});
/* ölçme: [[soru,[doğru,yanlış1,yanlış2,yanlış3],açıklama],...] */
const OQ=a=>a.map(x=>({q:x[0],o:x[1],w:x[2]||""}));
/* durak */
const D=(id,ad,ac,b,k,d,o)=>({id,ad,ac:"ENG."+id+": "+ac,b,k,d,o:OQ(o)});
