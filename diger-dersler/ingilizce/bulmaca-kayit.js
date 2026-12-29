"use strict";
/* İngilizce Dedektifi: her üniteye, ünitenin sözcük kartlarından otomatik "Kelime Bulmacası" durağı ekler. */
(function(){
PZ.cfg({al:"ABCDEFGHIJKLMNOPQRSTUVWXYZ",lang:"en",say:w=>{try{if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(w);u.lang=localStorage.getItem("ing_aksan")||"en-GB";u.rate=+localStorage.getItem("ing_hiz")||.9;speechSynthesis.speak(u)}catch(e){}}});
const STOP=new Set(["this","that","with","from","they","them","then","than","have","will","been","were","what","when","your","some","also","only","both","but","because","unlike","whereas","does","doesnt","dont"]);
const temiz=t=>t.replace(/<[^>]*>/g,"").split(/[\/,;]/)[0].replace(/\s+/g," ").trim();
const RE=/<b>([A-Za-z][A-Za-z]{2,13})<\/b>\s*\(([^)<]{2,40})\)/g;
function havuz(u){const seen=new Set(),out=[];
 u.d.forEach(d=>{const txt=d.k.map(k=>k.m.join(" ")).join(" ");let m;RE.lastIndex=0;
  while(m=RE.exec(txt)){const e=m[1].toUpperCase(),t=temiz(m[2]);
   if(e.length<4||e.length>12||seen.has(e)||STOP.has(e.toLowerCase()))continue;
   if(/\b(I|you|we|they|he|she|it)\b/.test(t)||!t)continue;
   seen.add(e);out.push({e,t})}});
 return out}
const dilim=(a,s,n)=>{const r=[];for(let i=0;i<n&&i<a.length;i++)r.push(a[(s+i)%a.length]);return r};
Object.keys(DATA).forEach(g=>DATA[g].u.forEach(u=>{
 if(u.d.some(d=>d.id===g+"."+u.n+".P"))return;
 const P=havuz(u);if(P.length<6)return;
 const R=PZ.rng("u"+g+"-"+u.n),A=P.slice();for(let i=A.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[A[i],A[j]]=[A[j],A[i]]}
 const id=g+"."+u.n+".P",n=A.length;
 const adim=[
  {t:"harf",id:id+"h",ad:"Harf karışık",w:dilim(A,0,5)},
  {t:"capraz",id:id+"c",ad:"Çapraz bulmaca",w:dilim(A,5,9)},
  {t:"avla",id:id+"a",ad:"Kelime avı",w:dilim(A,10,8)},
  {t:"adam",id:id+"d",ad:"Adam asmaca",w:dilim(A,15,4)},
  {t:"eksik",id:id+"e",ad:"Eksik harfler",w:dilim(A,19,6)}];
 const liste=P.slice(0,16).map(x=>`<b>${x.e.toLowerCase()}</b> (${x.t})`).join(" · ");
 const o=dilim(A,3,5).map(x=>{const yan=A.filter(y=>y.e!==x.e);const dis=[];const R2=PZ.rng("o"+x.e);while(dis.length<3&&dis.length<yan.length){const c=yan[Math.floor(R2()*yan.length)];if(!dis.includes(c.e))dis.push(c.e)}
   return{q:`“${x.t}” anlamına gelen İngilizce sözcük hangisi?`,o:[x.e.toLowerCase(),...dis.map(s=>s.toLowerCase())],w:`${x.e.toLowerCase()} = ${x.t}.`}});
 u.d.push({id,ad:"Kelime Bulmacası",ac:"ENG."+id+": Ünite sözcüklerini bulmacalarla pekiştirir.",b:"mek",
  k:[{b:"Ünitenin sözcük hazinesi",m:["Bu ünitede karşılaştığın temel sözcükler: "+liste+".","Bir sözcüğe dokunursan telaffuzunu dinleyebilirsin."],k:"Önce sözcükleri tanı, sonra bulmacayla pekiştir."},
     {b:"Bulmacayı nasıl çözersin?",m:["<b>Çapraz bulmaca:</b> Türkçe ipucunu oku, İngilizce karşılığını kutulara yaz. Kesişen harfler seni doğru yola sokar.","<b>Kelime avı:</b> Izgarada sözcüğün ilk ve son harfine dokun. Sözcük çaprazda da saklanabilir.","<b>Harf karışık:</b> Harflerin ünlü ve ünsüz dağılımına bak; bilinen ekleri (-tion, -ing, -er) ara.","<b>Adam asmaca:</b> Önce sık geçen harflerden (E, A, O, T) başla."],k:"Her bulmaca türünün kendi stratejisi var."}],
  d:adim,o});
}));
})();
