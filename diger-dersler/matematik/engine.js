"use strict";
/* ================= DURUM ================= */
const KEY="matematik-maarif-v1";
let S={best:{},att:{},gor:{},son:9};
try{const k=JSON.parse(localStorage.getItem(KEY)||"null");if(k&&k.best&&k.att)S=Object.assign(S,k)}catch(e){}
const kaydet=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

/* Program 2026 sırasına geçiş: eski kimlikleri yeni kimliklere taşı (bir kez) */
(()=>{if(S.v>=2)return;const M={9:{3:5,4:3,5:4},10:{1:3,2:4,3:5,4:1,5:6,6:2},11:{1:3,3:1}};
 const nid=id=>{const m=/^(\d+)\.(\d)\.(.*)$/.exec(id);if(!m)return id;const mp=M[+m[1]];return mp&&mp[+m[2]]?m[1]+"."+mp[+m[2]]+"."+m[3]:id};
 ["best","gor"].forEach(k=>{const o=S[k]||{},r={};Object.keys(o).forEach(id=>{r[nid(id)]=o[id]});S[k]=r});S.v=2;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}})();
const $=s=>document.querySelector(s),E=$("#ekran");
const DATA={};            /* DATA[sinif]={u:[{n,ad,saat,d:[durak]}]} */
const BEC=[{id:"mek",ad:"Problem çözme",k:"Problem",kod:"Problem çözme"},{id:"har",ad:"Temsil ve gösterim",k:"Temsil",kod:"Temsil · gösterim"},{id:"sor",ad:"Akıl yürütme",k:"Akıl yürüt",kod:"Akıl yürütme"},{id:"gra",ad:"Veri ve grafik",k:"Veri",kod:"Grafik · veri"},{id:"deg",ad:"Değişim ve ilişki",k:"Değişim",kod:"Değişim · ilişki"},{id:"kav",ad:"Kavramsal anlama",k:"Kavram",kod:"Kavram"}];
const SEVAD=["Başlamadı","Keşfediyor","Gelişiyor","Yetkin","Usta"];
const UADs={9:{1:"Sayılar",2:"Nicelikler ve Değişimler",3:"Geometrik Şekiller",4:"Eşlik ve Benzerlik",5:"Algoritma ve Bilişim",6:"İstatistiksel Araştırma",7:"Veriden Olasılığa"},10:{1:"Geometrik Şekiller",2:"İstatistiksel Araştırma",3:"Sayılar",4:"Nicelikler ve Değişimler",5:"Sayma, Algoritma ve Bilişim",6:"Analitik İnceleme",7:"Veriden Olasılığa"},11:{1:"İstatistiksel Araştırma",2:"Geometrik Şekiller",3:"Trigonometri",4:"Üstel ve Logaritmik Fonksiyonlar",5:"Fonksiyonlarda İşlemler"}};
const sev=(n,pct)=>!n?0:(n>=6&&pct>=80)?4:(n>=4&&pct>=65)?3:(n>=2&&pct>=50)?2:1;
const UREN={1:"#8E6BBF",2:"#D9822B",3:"#4E8F5C",4:"#2A7F9E",5:"#B8892A",6:"#D8452B",7:"#2B8A8A"},SREN={9:"#2A7F9E",10:"#4E8F5C",11:"#D9822B"};
const yukari=()=>window.scrollTo({top:0});
const fn=x=>typeof x==="function"?x():x;
function shuf(a){const r=a.slice();for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r}
const ALL=()=>{const L=[];Object.keys(DATA).forEach(g=>DATA[g].u.forEach(u=>u.d.forEach(d=>{d.g=+g;d.un=u.n;L.push(d)})));return L};
const dBul=id=>ALL().find(d=>d.id===id);
const smax=st=>({mc:()=>st.q.length,sec:()=>st.oge.filter(o=>o.ok).length,sinif:()=>st.oge.length,harita:()=>st.hedef.length,sirala:()=>st.adim.length,esle:()=>st.cift.length,kur:()=>3})[st.t]();
const dmax=d=>d.d.reduce((a,s)=>a+smax(s),0)+d.o.length;
function bDuzey(id,ek){let n=0,pt=0,mx=0;const t=S.att[id];if(t){n=t.n;pt=t.pt;mx=t.max}if(ek){n++;pt+=ek.pt;mx+=ek.max}const pct=mx?Math.round(pt/mx*100):0;return{n,pct,s:sev(n,pct)}}
const puan=()=>Object.values(S.best).reduce((a,b)=>a+b*10,0);
let AS="ogren";

/* ================= ORTAK ARAYÜZ ================= */
const bas=g=>{["bas","not0"].forEach(i=>{const x=document.getElementById(i);if(x)x.style.display=g?"none":""})};
function asamaHTML(){const L=[["ogren","Öğren"],["dene","Dene"],["olc","Ölç"]],i=L.findIndex(x=>x[0]===AS);
 return`<div class="asm" aria-label="Aşama">${L.map((x,k)=>`<span class="${k===i?"on":k<i?"ok":""}">${k<i?"✓ ":(k+1)+". "}${x[1]}</span>`).join("")}</div>`}
function hdr(d,gor,alt){bas(true);
 return`<button class="btn sol" id="geri">← ${UADs[d.g][d.un]}</button>${asamaHTML()}<div class="sahne">${Vunit(d.g+"-"+d.un)}<div class="rozet"><i></i>${d.g}. SINIF · ${d.un}. ÜNİTE</div></div>
 <div class="bas2"><div class="sat" style="align-items:flex-start"><h1>${d.ad}</h1><span class="kod">MAT.${d.id}</span></div>${gor?`<div class="gor"><div class="b">${gor}</div></div>`:""}${alt?`<div class="alt2">${alt}</div>`:""}</div>`}
const geriBagla=d=>{const b=$("#geri");if(b)b.onclick=()=>unite(d.g,d.un)};
const vis=v=>v?`<div class="ill d2">${fn(v)}</div>`:"";
const dots=(n,i)=>`<span style="display:flex;gap:4px">${Array.from({length:n},(_,k)=>`<i style="width:20px;height:6px;border-radius:3px;background:${k<i?"var(--dogru)":k===i?"var(--isaret)":"var(--cizgi)"}"></i>`).join("")}</span>`;
const okc=ok=>ok?"var(--dogru)":"var(--yanlis)";
const geb=(ok,b,w)=>`<div class="yk" style="border-left-color:${okc(ok)};background:color-mix(in srgb,${okc(ok)} 9%,var(--kart))"><b style="color:${okc(ok)}">${b}</b> ${w||""}</div>`;

/* ================= ÖĞREN ================= */
function ogren(d,devam,tekrar){const K=d.k;let i=0;
 const ciz=()=>{AS="ogren";yukari();const c=K[i],son=i===K.length-1;
  E.innerHTML=hdr(d,null,null)+`<section class="kart kk"><div class="sat"><span class="soluk mono">BİLGİ KARTI ${i+1}/${K.length}</span><button class="btn mini" id="atla">${tekrar?"Kapat":"Etkinliğe geç →"}</button></div>
  <div class="dts">${K.map((_,k)=>`<i class="${k<i?"d":k===i?"on":""}"></i>`).join("")}</div>
  ${c.g?`<div class="ill${/id="g[1-5]"/.test(fn(c.g))?"":" d2"}">${fn(c.g)}</div>`:""}
  <h2>${c.b}</h2>${c.m.map(x=>`<p>${x}</p>`).join("")}<div class="hat">💡 ${c.k}</div>
  <div class="sat"><button class="btn" id="onc" ${i?"":"disabled"}>← Önceki</button><button class="btn ana" id="snr">${son?(tekrar?"Anladım":"Anladım, etkinliğe geç"):"Sonraki →"}</button></div></section>`;
  geriBagla(d);$("#atla").onclick=()=>devam();$("#onc").onclick=()=>{i--;ciz()};
  $("#snr").onclick=()=>{if(son){S.gor[d.id]=1;kaydet();devam()}else{i++;ciz()}}};
 ciz()}

/* ================= ETKİNLİK MOTORLARI ================= */
function mcRun(d,items,cb,o={}){let n=0,pt=0;
 const sor=()=>{const it=items[n],sr=shuf(it.o.map((t,i)=>({t,d:i===0})));yukari();
  E.innerHTML=hdr(d,o.g||"Doğru seçeneği bul.",o.alt)+`<section class="kart"><div class="sat"><span class="soluk mono">SORU ${n+1}/${items.length}</span>${dots(items.length,n)}</div>${(it.not||o.not)?`<div class="not">${it.not||o.not}</div>`:""}${vis(it.v)}<h2 class="soru">${it.q}</h2><div class="sec">${sr.map((s,i)=>`<button class="btn sb" data-i="${i}"><b class="mono">${"ABCD"[i]}</b><span>${s.t}</span></button>`).join("")}</div><div id="geb"></div></section>`;
  geriBagla(d);
  E.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{const ok=sr[+b.dataset.i].d;if(ok)pt++;
   E.querySelectorAll("[data-i]").forEach((x,i)=>{x.disabled=true;if(sr[i].d){x.style.borderColor="var(--dogru)";x.style.background="color-mix(in srgb,var(--dogru) 18%,transparent)"}});
   if(!ok){b.style.borderColor="var(--yanlis)";b.style.background="color-mix(in srgb,var(--yanlis) 18%,transparent)"}
   $("#geb").innerHTML=geb(ok,ok?"Doğru.":"Doğrusu yeşil işaretli seçenek.",it.w)+`<button class="btn ana" id="ilr" style="margin-top:10px">${n+1<items.length?"Sonraki soru":"Devam"}</button>`;
   $("#ilr").onclick=()=>{n++;n<items.length?sor():cb(pt)};$("#ilr").scrollIntoView({block:"nearest"})})};
 sor()}
function secRun(d,st,cb){let sec=new Set();yukari();const ok=st.oge.filter(o=>o.ok).length;
 E.innerHTML=hdr(d,st.g,st.alt)+`<section class="kart">${st.not?`<div class="not">${st.not}</div>`:""}${vis(st.v)}<div id="cl">${st.oge.map((c,i)=>`<button class="cum" aria-pressed="false" data-i="${i}"><span class="kutu">✓</span><span>${c.t}<span class="et" id="et${i}"></span></span></button>`).join("")}</div><div id="geb"></div>
 <div class="altb" id="alt"><span class="soluk mono" id="say">0 seçtin</span><button class="btn ana" id="kt" disabled>Kontrol et</button></div></section>`;
 geriBagla(d);
 E.querySelectorAll(".cum").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(sec.has(i)){sec.delete(i);b.setAttribute("aria-pressed","false")}else{sec.add(i);b.setAttribute("aria-pressed","true")}$("#say").textContent=sec.size+" seçtin";$("#kt").disabled=!sec.size});
 $("#kt").onclick=()=>{let hit=0;st.oge.forEach((c,i)=>{const s=sec.has(i),b=E.querySelector(`[data-i="${i}"]`),et=$("#et"+i);b.disabled=true;
   if(c.ok&&s){hit++;b.style.borderColor="var(--dogru)";et.textContent="DOĞRU SEÇTİN";et.style.color="var(--dogru)"}
   else if(c.ok&&!s){b.style.borderColor="var(--dogru)";b.style.borderStyle="dashed";et.textContent="KAÇIRDIN"+(c.w?" · "+c.w:"");et.style.color="var(--dogru)"}
   else if(!c.ok&&s){b.style.borderColor="var(--yanlis)";et.textContent="YANLIŞ"+(c.w?" · "+c.w:"");et.style.color="var(--yanlis)"}});
  const al=Math.max(0,Math.min(ok,hit-(sec.size-hit)));
  $("#alt").innerHTML=`<span><b>${al}/${ok}</b> puan</span><button class="btn ana" id="ilr">Devam</button>`;$("#ilr").onclick=()=>cb(al);$("#alt").scrollIntoView({block:"end"})}}
function sinifRun(d,st,cb){let n=0,pt=0;const it=()=>{const o=st.oge[n];yukari();
  E.innerHTML=hdr(d,st.g,st.alt)+`<section class="kart"><div class="sat"><span class="soluk mono">${n+1}/${st.oge.length}</span>${dots(st.oge.length,n)}</div>${vis(o.v)}<div class="tas">${o.t}</div><div class="kats">${st.kat.map(k=>`<button class="btn kb" data-k="${k.id}" style="border-color:${k.c}"><i style="background:${k.c}"></i>${k.ad}</button>`).join("")}</div><div id="geb"></div></section>`;geriBagla(d);
  E.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const ok=b.dataset.k===o.k;if(ok)pt++;const dk=st.kat.find(k=>k.id===o.k);
   E.querySelectorAll("[data-k]").forEach(x=>{x.disabled=true;if(x.dataset.k===o.k)x.style.background="color-mix(in srgb,var(--dogru) 20%,transparent)"});if(!ok)b.style.background="color-mix(in srgb,var(--yanlis) 18%,transparent)";
   $("#geb").innerHTML=geb(ok,ok?"Doğru.":"Doğrusu: "+dk.ad+".",o.w)+`<button class="btn ana" id="ilr" style="margin-top:10px">${n+1<st.oge.length?"Sonraki":"Devam"}</button>`;
   $("#ilr").onclick=()=>{n++;n<st.oge.length?it():cb(pt)};$("#ilr").scrollIntoView({block:"nearest"})})};
 it()}
function haritaRun(d,st,cb){let n=0,pt=0;const fill={};const P=mkProj(st.o.v||"tr",MAPW);
 const ciz=()=>{const t=st.hedef[n],poly=!!t.id;yukari();let sec=null;
  const o={...st.o,fill:{...(st.o.fill||{}),...fill},tap:poly?true:false,cb:st.o.cb};
  E.innerHTML=hdr(d,st.g,st.alt)+`<section class="kart"><div class="sat"><span class="soluk mono">${n+1}/${st.hedef.length}</span>${dots(st.hedef.length,n)}</div><div class="soluk" style="margin:2px 0">📍 İpucunu oku, uyan yeri haritada bul ve dokun:</div><div class="tas"><b>${t.ad}</b>${t.ip?`<span class="soluk"> · ${t.ip}</span>`:""}</div><div id="hm">${Vmap(o)}</div>
   <div class="sat"><span class="mono" id="oku" style="font-size:15px;font-weight:500">${poly?"Haritada dokun":"Haritaya dokun"}</span><button class="btn ana" id="kt" disabled>Kontrol et</button></div><div id="geb"></div></section>`;geriBagla(d);
  const sv=$("#harita"),mark=()=>{};
  sv.onpointerdown=ev=>{if($("#kt").style.display==="none")return;const r=sv.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width*MAPW,y=(ev.clientY-r.top)/r.width*MAPW;
   if(poly){const el=ev.target.closest("[data-id]");if(!el)return;sec=el.dataset.id;sv.querySelectorAll(".rg.sel").forEach(q=>q.classList.remove("sel"));el.classList.add("sel");$("#oku").textContent=(st.adlar&&st.adlar[sec])||sec}
   else{sec=P.inv(x,y);let g=sv.querySelector("#pin");if(!g){g=document.createElementNS("http://www.w3.org/2000/svg","g");g.id="pin";sv.appendChild(g)}
    g.innerHTML=`<path transform="translate(${x} ${y})" d="M0 0C-11 -13-11 -26 0 -26C11 -26 11 -13 0 0Z" fill="var(--isaret)" stroke="var(--kart)" stroke-width="2"/><circle cx="${x}" cy="${y-17}" r="3.6" fill="var(--kart)"/>`;$("#oku").textContent=sec[1].toFixed(1)+"° K, "+sec[0].toFixed(1)+"° D"}
   $("#kt").disabled=false};
  $("#kt").onclick=()=>{if(sec===null)return;let ok;
   if(poly){ok=sec===t.id;fill[t.id]="color-mix(in srgb,var(--dogru) 55%,var(--kart))";if(!ok)fill[sec]="color-mix(in srgb,var(--yanlis) 45%,var(--kart))"}
   else{const tl=t.tol||P.tolD;ok=Math.hypot(sec[1]-t.lat,(sec[0]-t.lon)*Math.cos(t.lat*Math.PI/180))<=tl}
   if(ok)pt++;
   const o2={...o,fill:{...o.fill}};if(poly){o2.fill[t.id]="color-mix(in srgb,var(--dogru) 55%,var(--kart))";if(!ok)o2.fill[sec]="color-mix(in srgb,var(--yanlis) 45%,var(--kart))";o2.tap=false;o2.hl=[t.id]}else{o2.tap=false;o2.pins=[...(o.pins||[]),{lon:t.lon,lat:t.lat,c:"var(--dogru)",t:t.ad,r:8}]}
   $("#hm").innerHTML=Vmap(o2);if(!poly){const q=P.f(sec[0],sec[1]);$("#harita").insertAdjacentHTML("beforeend",`<circle cx="${q[0]}" cy="${q[1]}" r="5" fill="var(--isaret)" stroke="var(--kart)" stroke-width="2"/>`)}
   $("#kt").style.display="none";$("#geb").innerHTML=geb(ok,ok?"Doğru.":"Biraz uzak.",t.w||"")+`<button class="btn ana" id="ilr" style="margin-top:10px">${n+1<st.hedef.length?"Sonraki":"Devam"}</button>`;
   $("#ilr").onclick=()=>{n++;n<st.hedef.length?ciz():cb(pt)};$("#ilr").scrollIntoView({block:"nearest"})}};
 ciz()}
function siralaRun(d,st,cb){const dz=st.adim;let ix=0,er=0;yukari();const ch=shuf(dz.map((t,i)=>({t,i})));
 E.innerHTML=hdr(d,st.g,st.alt)+`<section class="kart">${st.not?`<div class="not">${st.not}</div>`:""}${vis(st.v)}<div class="soluk">Sırayla dokun:</div><ol class="sr" id="sr"></ol><div class="chs" id="chs">${ch.map(c=>`<button class="btn chip" data-i="${c.i}">${c.t}</button>`).join("")}</div><div id="geb"></div></section>`;geriBagla(d);
 E.querySelectorAll(".chip").forEach(b=>b.onclick=()=>{if(+b.dataset.i===ix){$("#sr").insertAdjacentHTML("beforeend",`<li>${dz[ix]}</li>`);b.remove();ix++;if(ix===dz.length){const p=Math.max(0,dz.length-er);$("#geb").innerHTML=geb(er===0,er===0?"Sıra doğru.":"Tamamlandı.",st.w||"")+`<button class="btn ana" id="ilr" style="margin-top:10px">Devam</button>`;$("#ilr").onclick=()=>cb(p);$("#ilr").scrollIntoView({block:"nearest"})}}else{er++;b.classList.add("sal");setTimeout(()=>b.classList.remove("sal"),400)}})}
function esleRun(d,st,cb){let er=0,sl=null,bit=0;yukari();const R=shuf(st.cift.map((c,i)=>({t:c[1],i})));
 E.innerHTML=hdr(d,st.g,st.alt)+`<section class="kart">${st.not?`<div class="not">${st.not}</div>`:""}${vis(st.v)}<div class="soluk">Soldan birine, sonra sağdan eşine dokun.</div><div class="es"><div>${st.cift.map((c,i)=>`<button class="btn eb" data-l="${i}">${c[0]}</button>`).join("")}</div><div>${R.map(r=>`<button class="btn eb" data-r="${r.i}">${r.t}</button>`).join("")}</div></div><div id="geb"></div></section>`;geriBagla(d);
 E.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{if(b.disabled)return;E.querySelectorAll("[data-l]").forEach(x=>x.classList.remove("on"));b.classList.add("on");sl=+b.dataset.l});
 E.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{if(sl===null||b.disabled)return;if(+b.dataset.r===sl){const l=E.querySelector(`[data-l="${sl}"]`);[l,b].forEach(x=>{x.disabled=true;x.classList.remove("on");x.style.background="color-mix(in srgb,var(--dogru) 22%,transparent)";x.style.borderColor="var(--dogru)"});sl=null;bit++;
   if(bit===st.cift.length){const p=Math.max(0,st.cift.length-er);$("#geb").innerHTML=geb(er===0,er===0?"Hepsi doğru.":"Tamamlandı.",st.w||"")+`<button class="btn ana" id="ilr" style="margin-top:10px">Devam</button>`;$("#ilr").onclick=()=>cb(p);$("#ilr").scrollIntoView({block:"nearest"})}}
  else{er++;b.classList.add("sal");setTimeout(()=>b.classList.remove("sal"),400)}})}
function kurRun(d,st,cb){const v=st.veri,tur=st.tur||["Sütun grafik","Daire grafik","Çizgi grafik"];let pt=0;
 const A=()=>mcRun(d,[{q:st.q||"Bu veri için en uygun gösterim hangisidir?",o:[tur[st.dogru||0],...tur.filter((_,i)=>i!==(st.dogru||0))],w:st.neden,v:st.vt}],p=>{pt=p;B()},{g:st.g,alt:st.alt});
 const B=()=>{const adim=st.adim||5,val=v.map(()=>0);yukari();
  const cz=()=>{$("#gr").innerHTML=Vbar({d:v.map((x,i)=>[x[0],val[i],x[2]]),u:st.u||"",t:st.gt||"Senin grafiğin",max:st.mx||Math.max(...v.map(x=>x[1]))*1.15})};
  E.innerHTML=hdr(d,"Tablodaki değerlere göre sütunları ayarla.",st.alt)+`<section class="kart"><div class="not"><b>Veri tablosu</b><table class="vt">${v.map(x=>`<tr><td>${x[0]}</td><td><b>${x[1]}${st.u||""}</b></td></tr>`).join("")}</table></div><div id="gr"></div><div class="ayar">${v.map((x,i)=>`<div class="ay"><span>${x[0]}</span><button class="btn mini" data-d="${i}" data-s="-1">−</button><b class="mono" id="v${i}">0</b><button class="btn mini" data-d="${i}" data-s="1">+</button></div>`).join("")}</div><button class="btn ana" id="kt">Kontrol et</button><div id="geb"></div></section>`;geriBagla(d);cz();
  E.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{const i=+b.dataset.d;val[i]=Math.max(0,val[i]+adim*+b.dataset.s);$("#v"+i).textContent=val[i];cz()});
  $("#kt").onclick=()=>{const tl=st.tol||adim/2+0.01;const ok=v.filter((x,i)=>Math.abs(val[i]-x[1])<=tl).length;const p=Math.round(2*ok/v.length);pt+=p;$("#kt").remove();$("#geb").innerHTML=geb(ok===v.length,ok===v.length?"Grafik doğru.":`${ok}/${v.length} sütun doğru.`,"Doğru değerler: "+v.map(x=>x[0]+" "+x[1]).join(", ")+".")+`<button class="btn ana" id="ilr" style="margin-top:10px">Devam</button>`;$("#ilr").onclick=()=>cb(pt)}};
 A()}
const RUN={mc:(d,st,cb)=>mcRun(d,st.q,cb,st),sec:secRun,sinif:sinifRun,harita:haritaRun,sirala:siralaRun,esle:esleRun,kur:kurRun};
const GTIP={sinif:["Her kartı okuyup doğru gruba yerleştirirsin.","Kartı ve ardından gruba dokun; yanlışsa açıklama çıkar."],sec:["Verilen ifadeler arasından doğru olanları seçersin.","Her ifadeye dokunarak işaretle, sonra Kontrol et’e bas."],esle:["Soldaki ile sağdaki kavramları eşleştirirsin.","Önce soldakine, sonra eşine dokun. Doğruysa çift kilitlenir."],sirala:["Karışık verilen adımları doğru sıraya dizersin.","Adımlara sırayla dokun; yanlışsa geri alıp tekrar dene."],harita:["İpucuna uyan yeri haritada bulursun.","İpucunu oku, haritada o yere dokun, sonra Kontrol et’e bas."],kur:["Verilen veriyi uygun grafikle gösterirsin.","Önce grafik türünü seç, sonra istenen adımları tamamla."],mc:["Sorulara doğru seçeneği bularak cevap verirsin.","Soruyu (varsa şekli) oku, bir seçeneğe dokun; açıklaması çıkar."]};
function giris(d,st,alt,devam){const t=GTIP[st.t]||["",""];
 E.innerHTML=hdr(d,"",alt)+`<section class="kart"><h3 style="margin:0 0 6px">🎯 Görevin</h3><p style="margin:4px 0"><b>${st.g||t[0]}</b></p><p class="soluk" style="margin:4px 0">${t[1]}</p></section><section class="kart"><p class="soluk" style="margin:0">Hazır olunca başla. Bu ekranda süre ve puan işlemez.</p><button class="btn" id="basla" style="margin-top:8px">▶ Başla</button></section>`;
 geriBagla(d);$("#basla").onclick=devam}
function seri(d,steps,done){let i=0,tot=0;const next=()=>{if(i>=steps.length)return done(tot);const st=steps[i++];AS="dene";const alt=steps.length>1?`<b>Adım ${i}/${steps.length}</b>${st.ad?" · "+st.ad:""}`:"";giris(d,st,alt,()=>RUN[st.t](d,{...st,alt},p=>{tot+=p;next()}))};next()}

/* ================= AKIŞ ================= */
function baslat(d){ogren(d,()=>seri(d,d.d,pt=>{AS="olc";giris(d,{t:"mc",g:"Kartlarda öğrendiklerini sınıyorsun: "+d.o.length+" kısa soruyu yanıtla."},"<b>Ölç</b> · kısa değerlendirme",()=>mcRun(d,d.o,p=>bitis(d,pt+p),{g:"Kartlarda okuduğun bilgiyi hatırla ve cevapla.",not:"<b>Ölç:</b> Bu durakta öğrendiklerini sına."}))}))}
function bitis(d,pt){const mx=dmax(d),b=d.b,ek=bDuzey(b),yeni=bDuzey(b,{pt,max:mx});
 const t=S.att[b]=S.att[b]||{n:0,pt:0,max:0};t.n++;t.pt+=pt;t.max+=mx;S.best[d.id]=Math.max(S.best[d.id]||0,pt);kaydet();yukari();
 const oran=pt/mx,C=2*Math.PI*54,iyi=oran>=0.6,bb=BEC.find(x=>x.id===b);
 const L=ALL().filter(x=>x.g===d.g&&x.un===d.un),ix=L.findIndex(x=>x.id===d.id),nx=L[ix+1];
 const konf=iyi?Array.from({length:22},(_,i)=>{const a=i/22*Math.PI*2,r=70+(i%3)*22;return`<i style="--x:${(Math.cos(a)*r).toFixed(0)}px;--y:${(Math.sin(a)*r).toFixed(0)}px;--r:${i*37%360}deg;background:${["var(--isaret)","var(--gun)","var(--su)","var(--dogru)"][i%4]};animation-delay:${(i%5)*40}ms"></i>`}).join(""):"";
 E.innerHTML=`<section class="kart"><div class="soluk mono" style="text-align:center">${d.ad.toUpperCase()} · MAT.${d.id}</div><div class="hal"><div class="konf">${konf}</div><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" fill="none" stroke="var(--cizgi)" stroke-width="9"/><circle class="halka" cx="60" cy="60" r="54" fill="none" stroke="${iyi?"var(--dogru)":"var(--isaret)"}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" id="hk"/></svg><div class="big mono">${pt}<span style="font-size:24px;color:var(--soluk)">/${mx}</span></div></div>
 <h2 style="text-align:center;font-size:24px">${iyi?"Durağı geçtin!":"Bir tur daha, yaklaştın."}</h2>
 <div class="yk"><b>Bu durakta kazandığın beceri</b><br>${d.ac}<br><span class="soluk mono">${bb.ad} · ${bb.kod}</span>${yeni.s>ek.s?`<br><b style="color:var(--dogru)">▲ ${bb.ad}: ${SEVAD[ek.s]} → ${SEVAD[yeni.s]}</b>`:""}</div>
 <button class="btn" id="kr" style="text-align:left">📖 Bilgi kartlarını tekrar oku</button><div class="sat"><button class="btn" id="tk">Tekrar dene</button>${nx?`<button class="btn ana" id="sn">Sonraki durak →</button>`:`<button class="btn ana" id="don">Ünite listesi</button>`}</div></section>`;
 requestAnimationFrame(()=>setTimeout(()=>{const h=$("#hk");if(h)h.style.strokeDashoffset=C*(1-oran)},60));
 $("#tk").onclick=()=>baslat(d);$("#kr").onclick=()=>ogren(d,()=>unite(d.g,d.un),true);if(nx)$("#sn").onclick=()=>baslat(nx);else $("#don").onclick=()=>unite(d.g,d.un)}

/* ================= EKRANLAR ================= */
const ilerleme=L=>{const y=L.filter(d=>S.best[d.id]!==undefined).length;return{y,n:L.length}};
function radarSVG(){const bs=BEC.map(b=>({b,...bDuzey(b.id)})),R=70,cx=110,cy=100,aci=i=>-Math.PI/2+i*2*Math.PI/bs.length,pt=(i,r)=>[cx+Math.cos(aci(i))*r,cy+Math.sin(aci(i))*r];
 const halka=[1,2,3,4].map(k=>`<polygon points="${bs.map((_,i)=>pt(i,R*k/4).join(",")).join(" ")}" fill="none" stroke="var(--cizgi)"/>`).join(""),eks=bs.map((_,i)=>`<line x1="${cx}" y1="${cy}" x2="${pt(i,R)[0]}" y2="${pt(i,R)[1]}" stroke="var(--cizgi)"/>`).join(""),
 veri=bs.map((x,i)=>pt(i,R*Math.max(x.s,.001)/4).join(",")).join(" "),nk=bs.map((x,i)=>{const[a,b]=pt(i,R*Math.max(x.s,.001)/4);return`<circle cx="${a}" cy="${b}" r="4.5" fill="var(--isaret)" stroke="var(--kart)" stroke-width="1.5"/>`}).join(""),
 et=bs.map((x,i)=>{const[a,b]=pt(i,R+16),an=Math.abs(Math.cos(aci(i)))<.2?"middle":Math.cos(aci(i))>0?"start":"end";return TX(a,b+4,x.b.k,12,600,an)}).join("");
 return`<svg viewBox="-30 0 280 200" width="100%" style="max-width:380px;align-self:center" role="img" aria-label="Beceri radar grafiği">${halka}${eks}<polygon points="${veri}" fill="var(--isaret)" fill-opacity=".22" stroke="var(--isaret)" stroke-width="2.2" stroke-linejoin="round"/>${nk}${et}</svg><div class="bcl">${bs.map(x=>`<div class="bec"><div class="sat"><b>${x.b.ad}</b><span class="kod">${SEVAD[x.s]}</span></div><div class="soluk mono">${x.b.kod}${x.n?` · başarı %${x.pct}`:""}</div></div>`).join("")}</div>`}
function ana(){yukari();bas(false);const G=Object.keys(DATA).map(Number);
 E.innerHTML=`<section class="kart"><div class="sat"><div><div class="soluk mono">PUAN</div><div class="say mono">${puan()}</div></div><div style="text-align:right"><div class="soluk mono">TAMAMLANAN DURAK</div><div class="say mono">${Object.keys(S.best).length}<span style="font-size:22px;color:var(--soluk)">/${ALL().length}</span></div></div></div>
 <div class="soluk">Her durakta üç aşama var: <b>Öğren</b> (bilgi kartları), <b>Dene</b> (etkinlik), <b>Ölç</b> (kısa kontrol). Sınıfını seç.</div></section>
 ${[9,10,11].map(g=>{const has=!!DATA[g],L=has?ALL().filter(d=>d.g===g):[],p=ilerleme(L);return`<button class="sinifk" style="--tn:${SREN[g]}" data-g="${g}" ${has?"":"disabled"}><div class="gno mono">${g}</div><div class="gg"><h3>${g}. Sınıf Matematik</h3><span class="soluk">${has?`${DATA[g].u.length} ünite · ${p.n} durak · ${p.y} tamamlandı`:"Hazırlanıyor"}</span><div class="pb"><i style="width:${p.n?Math.round(p.y/p.n*100):0}%"></i></div></div></button>`}).join("")}
 <section class="kart"><h2 style="font-size:22px">Becerilerim</h2><div class="soluk">Tüm sınıflardaki duraklardan toplanır. Dış çizgiye yaklaştıkça beceri güçlenir.</div>${radarSVG()}</section>
 <section class="kart"><h2 style="font-size:20px">Öğretmen notu</h2><div class="soluk">Üniteler, öğrenme çıktıları ve beceri kodları Türkiye Yüzyılı Maarif Modeli Matematik Dersi Öğretim Programı'ndan (<a href="https://tymm.meb.gov.tr/ogretim-programlari/kimya-dersi/11" target="_blank" rel="noopener" style="color:var(--su)">9</a>, <a href="https://tymm.meb.gov.tr/ogretim-programlari/kimya-dersi/12" target="_blank" rel="noopener" style="color:var(--su)">10</a>, <a href="https://tymm.meb.gov.tr/ogretim-programlari/kimya-dersi/13" target="_blank" rel="noopener" style="color:var(--su)">11. sınıf</a>) alındı. Metinleri, soruları ve sayısal verileri Claude yazdı; çizimler öğretici şemalardır, ölçekli değildir; kazanımlar yayımlanan Matematik programının 9-11. sınıf bölümlerine göre özetlenmiştir. Yayından önce bir matematik öğretmeni içeriği ve güncel istatistikleri kontrol etmelidir.</div></section>`;
 E.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>sinifEkran(+b.dataset.g))}
function sinifEkran(g){S.son=g;kaydet();yukari();bas(true);const D=DATA[g];
 E.innerHTML=`<button class="btn sol" id="geri">← Sınıf seçimi</button><h1 class="bsl">${g}. Sınıf Matematik</h1>${D.u.map(u=>{const p=ilerleme(u.d);return`<button class="unk" style="--tn:${UREN[u.n]}" data-u="${u.n}"><div class="ub">${Vunit(g+"-"+u.n)}</div><div class="ui"><div class="sat"><span class="soluk mono">${u.n}. ÜNİTE · ${u.saat} DERS SAATİ</span><span class="kod">${p.y}/${p.n}</span></div><h3>${UADs[g][u.n]}</h3><div class="pb"><i style="width:${p.n?Math.round(p.y/p.n*100):0}%"></i></div></div></button>`}).join("")}`;
 $("#geri").onclick=ana;E.querySelectorAll("[data-u]").forEach(b=>b.onclick=()=>unite(g,+b.dataset.u))}
function unite(g,n){yukari();bas(true);const u=DATA[g].u.find(x=>x.n===n);
 E.innerHTML=`<button class="btn sol" id="geri">← ${g}. Sınıf</button><div class="sahne">${Vunit(g+"-"+n)}<div class="rozet"><i></i>${g}. SINIF · ${n}. ÜNİTE</div></div><h1 class="bsl">${UADs[g][n]}</h1><div class="soluk mono">${u.saat} DERS SAATİ · ${u.d.length} DURAK</div>
 ${u.d.map((d,i)=>{const b=S.best[d.id],ok=b!==undefined,mx=dmax(d),tam=ok&&b>=mx*.6;return`<button class="etk ${tam?"ok":ok?"orta":""}" style="--tn:${UREN[n]}" data-id="${d.id}"><span class="no">${tam?"✓":i+1}</span><span class="g"><h3>${d.ad}</h3><span class="soluk">${d.ac}</span><br><span class="y">MAT.${d.id} · ${ok?"En iyi "+b+"/"+mx:"Yapılmadı"}</span></span></button>`}).join("")}`;
 $("#geri").onclick=()=>sinifEkran(g);E.querySelectorAll("[data-id]").forEach(b=>b.onclick=()=>baslat(dBul(b.dataset.id)))}
