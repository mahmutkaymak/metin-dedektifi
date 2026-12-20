/* Maarif: derslikleri MEB ders kitabındaki tema/tür sırasına göre dizer */
(function(){
 const PLAN={
  9:[["📖 1. Tema · Sözün İnceliği",["k5","k3","k4a","k4b","k4c","k6","k10"]],
     ["📖 2. Tema · Anlam Arayışı",["k7","k8"]],
     ["📖 3. Tema · Anlamın Yapı Taşları",["k13"]],
     ["📖 4. Tema · Dilin Zenginliği",["k14"]],
     ["🧭 Her temada: temel okuma becerileri",["k1","k2","k9"]],
     ["✍️ Her temada: yazım ve noktalama",["y1","y2","y3","y4","y5","y6","n1","n2","n3","n4","n5","n6","n7","n8"]]],
  10:[["📖 1. Tema · Sözün Ezgisi",["c10a","c10b","c10l"]],
     ["📖 2. Tema · Kelimelerin Ritmi",["c10c","c10d","c10m","c10e"]],
     ["📖 3. Tema · Dünden Bugüne",["c10f","c10g"]],
     ["📖 4. Tema · Nesillerin Mirası",["c10h","c10i"]],
     ["🧭 Her temada: metin tahlili",["c10j","c10k"]],
     ["🔁 Tekrar · 9. sınıf kavramları",["k1","k2","k3","k4a","k4b","k4c","k5","k8","k9"]],
     ["✍️ Her temada: yazım ve noktalama",["y1","y2","y3","y4","y5","y6","n1","n2","n3","n4","n5","n6","n7","n8"]]],
  11:[["📖 1. Tema · Bir Diyeceğim Var!",["c11a","c11b"]],
     ["📖 2. Tema · Kültür Yolculuğu",["c11c","c11d"]],
     ["📖 3. Tema · Yaşamın İzinde",["c11e"]],
     ["📖 4. Tema · Hayatın Aynası",["c11f"]],
     ["✍️ Yazma atölyeleri (e-posta, dönüştürme, afiş)",["c11h"]],
     ["🧭 Her temada: metin tahlili",["c11g"]],
     ["🔁 Tekrar · 9. sınıf kavramları",["k1","k2","k3","k4a","k4b","k4c","k5","k8","k9"]],
     ["✍️ Her temada: yazım ve noktalama",["y1","y2","y3","y4","y5","y6","n1","n2","n3","n4","n5","n6","n7","n8"]]]
 };
 window.__PLAN=PLAN;
 function sirala(){
  try{const pl=PLAN[S.sinif];if(!pl||!window.KARTLAR)return;
   const r={};let i=0;pl.forEach(([a,l])=>l.forEach(id=>{if(!(id in r))r[id]=i++}));
   const o=new Map(KARTLAR.map((k,j)=>[k.id,j]));
   KARTLAR.sort((a,b)=>((a.id in r)?r[a.id]:1e4+o.get(a.id))-((b.id in r)?r[b.id]:1e4+o.get(b.id)))}catch(e){}
 }
 window.__kartSirala=sirala;
 function diz(){
  try{
   const pl=PLAN[S.sinif];if(!pl||!app.querySelector(".koridor"))return;
   const els={};app.querySelectorAll(".derslik[data-k]").forEach(e=>els[e.dataset.k]=e);
   const ilk=app.querySelector(".kat");if(!ilk)return;
   const ana=ilk.parentNode,yer=document.createElement("div");ana.insertBefore(yer,ilk);
   const frag=document.createDocumentFragment();let n=0;const kullan=new Set();
   const grupla=(ad,idler)=>{
    const l=idler.filter(id=>els[id]&&!kullan.has(id));if(!l.length)return;
    const k=document.createElement("div");k.className="kat";k.textContent=ad;frag.appendChild(k);
    const c=document.createElement("div");c.className="koridor";
    l.forEach((id,i)=>{kullan.add(id);const e=els[id];n++;e.classList.remove("sol","sag");e.classList.add(i%2?"sag":"sol");
     const p=e.querySelector(".plaka");if(p)p.innerHTML=p.innerHTML.replace(/Derslik \d+/,"Derslik "+n);c.appendChild(e)});
    frag.appendChild(c)};
   pl.forEach(([ad,l])=>grupla(ad,l));
   grupla("📌 Diğer",Object.keys(els));
   app.querySelectorAll(".kat,.koridor").forEach(e=>{if(!e.querySelector(".derslik")&&e.className==="koridor")e.remove();});
   app.querySelectorAll(".kat").forEach(e=>e.remove());
   app.querySelectorAll(".koridor").forEach(e=>e.remove());
   yer.replaceWith(frag);
  }catch(e){}
 }
 if(typeof maarif==="function"){const _m=maarif;maarif=function(){sirala();_m.apply(this,arguments);diz()}}
 ["rehber","sinifHome","gHafiza","gCark","kavramHaritasi","gHarita"].forEach(n=>{try{if(typeof window[n]==="function"){const f=window[n];window[n]=function(){sirala();return f.apply(this,arguments)}}}catch(e){}});
})();
