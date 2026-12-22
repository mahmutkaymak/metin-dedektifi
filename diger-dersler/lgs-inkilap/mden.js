"use strict";
/* LGS İnkılap Tarihi · Karma deneme: durak sorularından, her ünite dengeli, giderek zorlaşan sırada derlenir. */
const DENEMELER=(()=>{const L=[];(DATA[8]?DATA[8].u:[]).forEach(u=>u.d.forEach(d=>(d.o||[]).forEach((q,i)=>L.push({k:UADs[8][u.n]||"",z:i<2?1:i<4?2:3,q:q.q,o:q.o,w:q.w,not:q.not,v:q.v,u:u.n,i}))));
 let sd=7;const rnd=()=>(sd=(sd*9301+49297)%233280)/233280;const out=[];
 for(let k=1;k<=2;k++){const kul=L.filter(x=>!out.some(d=>d.q.includes(x)));const sec=[];const per={};
  while(sec.length<10&&kul.length){const x=kul.splice(Math.floor(rnd()*kul.length),1)[0];if((per[x.u]||0)>=Math.max(1,Math.ceil(10/(DATA[8].u.length)))+1)continue;per[x.u]=(per[x.u]||0)+1;sec.push(x)}
  sec.sort((a,b)=>a.z-b.z);out.push({id:"d"+k,ad:"Karma Deneme "+k,sure:15,q:sec.map(x=>({k:x.k,z:x.z,q:x.q,o:x.o,w:x.w,not:x.not,v:x.v}))})}
 return out})();
