"use strict";
/* ===== MAARİF 2: mini ders, şema, canlı metin, köprü, hatırlatma, harita ===== */
S.hak=S.hak||0;S.usta=S.usta||{};
const KTUR={k5:["Şiir"],k6:["Deneme"],k7:["Hikâye","Anı"],k13:["Gezi yazısı"],k14:["Roman","Eleştiri"],
 c10a:["Koşuk","Türkü"],c10b:["Masal"],c10c:["Gazel"],c10d:["Saf Şiir"],c10e:["Söyleşi"],c10f:["Destan","Dede Korkut"],c10g:["Mesnevi","Fabl"],c10h:["Tanzimat Şiiri"],c10i:["Hikâye"],c10l:["Masal"],
 c11a:["Tiyatro"],c11b:["Mektup","Dilekçe"],c11c:["Hikâye","Anı"],c11d:["Orhun Abideleri","Sözlük"],c11e:["Roman","Biyografi","Tezkire"],c11f:["Tiyatro","Küçürek Hikâye"]};
const KSUG={k3:["Şiir","Deneme"],k4a:["Şiir","Deneme"],k4b:["Şiir","Deneme"],k4c:["Şiir","Deneme"],k8:["Hikâye","Anı","Roman"],k10:["Hikâye","Anı","Gezi yazısı"]};
const KRE={y1:/büyük|özel ad/,y2:/\bde\b|\bda\b|\bki\b|\bmi\b|bağlaç/,y3:/bitişik|ayrı|birleşik/,y4:/yanlış|yalnız|herkes|herşey|her şey/,y5:/kesme|kısaltma/,y6:/sayı|tarih|rakam/,n1:/nokta/,n2:/virgül/,n3:/noktalı virgül/,n4:/iki nokta/,n5:/üç nokta/,n6:/soru|ünlem/,n7:/tırnak/,n8:/çizgi|parantez|eğik/};
const eh=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
function kMetinler(k){ // ilgili metinler (sınıf süzgeçli)
 const L=metinler();
 if(KTUR[k.id])return L.filter(m=>KTUR[k.id].includes(m.tur));
 if(KRE[k.id]){const re=KRE[k.id];return L.filter(m=>m.kural&&Object.values(m.kural.err).some(e=>re.test(tr(e[1]))&&(k.id!=="n1"||!/virgül|iki nokta|üç nokta/.test(tr(e[1])))))}
 if(KSUG[k.id])return L.filter(m=>KSUG[k.id].includes(m.tur));
 return [];
}
const kGenel=k=>!KTUR[k.id];
function kTemalar(k){return [...new Set(kMetinler(k).map(m=>m.tema))]}
function kartlarOf(m){ // bir metinle ilgili kartlar
 return KARTLAR.filter(k=>kartVar(k)&&(KTUR[k.id]?KTUR[k.id].includes(m.tur):(KSUG[k.id]?KSUG[k.id].includes(m.tur):(KRE[k.id]?kMetinler(k).some(x=>x.id===m.id):["k9","k1","k2"].includes(k.id)))));
}
/* --- şema --- */
function wrapT(s,n,max){const w=String(s).split(/\s+/),L=[];let c="";w.forEach(x=>{if((c+" "+x).trim().length>n){L.push(c);c=x}else c=(c+" "+x).trim()});if(c)L.push(c);if(L.length>max){L.length=max;L[max-1]=L[max-1].replace(/[\s,.;:]*\S*$/,"")+"…"}return L}
const tspans=(L,x,y,lh)=>L.map((t,i)=>`<tspan x="${x}" dy="${i?lh:0}">${eh(t)}</tspan>`).join("");
function semaSVG(k){
 const items=k.bilgi.map(b=>{const p=b.split(/Örnek:/)[0].trim(),m=p.match(/^([^:.]{2,48}):\s*(.*)$/);return m?{t:m[1].replace(/\s*\([^)]*\)/,""),d:m[2]}:{t:null,d:p}});
 const cols=["#B23A3A","#2f7f86","#C98A1B","#7a4b9a","#2f7d5b","#c0572b"];
 const terms=items.filter(i=>i.t);
 if(terms.length>=2){
  const n=terms.length,W=340,bw=160,bh=96,gap=12,rows=Math.ceil(n/2),H=60+rows*(bh+gap)+8;
  let s=`<svg viewBox="0 0 ${W} ${H}" class="sema" role="img" aria-label="${eh(k.baslik)} şeması"><rect x="20" y="4" width="300" height="40" rx="20" fill="#1f2d4d"/><text x="170" y="29" text-anchor="middle" fill="#fff" font-weight="700" font-size="11.5">${k.ikon} ${eh(wrapT(k.baslik,34,1)[0])}</text>`;
  terms.forEach((it,i)=>{const c=i%2,r=Math.floor(i/2),x=c?W-bw-4:4,y=56+r*(bh+gap),col=cols[i%6],cx=x+bw/2;
   s+=`<path d="M170 44 V${y-6} H${cx} V${y}" fill="none" stroke="${col}" stroke-width="2"/><rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="10" fill="#fff" stroke="${col}" stroke-width="2.5"/><rect x="${x}" y="${y}" width="${bw}" height="24" rx="10" fill="${col}"/><rect x="${x}" y="${y+12}" width="${bw}" height="12" fill="${col}"/><text x="${cx}" y="${y+17}" text-anchor="middle" fill="#fff" font-weight="700" font-size="11.5">${eh(wrapT(it.t,24,1)[0])}</text><text x="${x+8}" y="${y+40}" font-size="10" fill="#333">${tspans(wrapT(it.d,29,4),x+8,y+40,12)}</text>`});
  return s+`</svg>`;
 }
 const n=items.length,W=340,sh=58,H=n*sh+16;let s=`<svg viewBox="0 0 ${W} ${H}" class="sema" role="img" aria-label="${eh(k.baslik)} basamakları">`;
 items.forEach((it,i)=>{const x=6+i*(Math.min(40,(W-200)/Math.max(n-1,1))),y=8+i*sh,w=W-x-6,col=cols[i%6];
  s+=`<rect x="${x}" y="${y}" width="${w}" height="${sh-6}" rx="9" fill="#fff" stroke="${col}" stroke-width="2.2"/><circle cx="${x+18}" cy="${y+(sh-6)/2}" r="12" fill="${col}"/><text x="${x+18}" y="${y+(sh-6)/2+4.5}" text-anchor="middle" fill="#fff" font-weight="700" font-size="12">${i+1}</text><text x="${x+38}" y="${y+16}" font-size="10" fill="#333">${tspans(wrapT(it.d,Math.floor((w-50)/5.6),3),x+38,y+16,12)}</text>`});
 return s+`</svg>`;
}
/* --- mini ders --- */
function kart(id){
 const k=KARTLAR.find(x=>x.id===id),dots=a=>`<div class="adim">${["Tahmin","Öğren","Metinde gör","Dene"].map((t,i)=>`<span class="${i<a?"y":i===a?"b":""}">${i+1}. ${t}</span>`).join("")}</div>`;
 const head=a=>`<button class="btn ghost" id="geri">← Maarif</button><h2>${k.ikon} ${k.baslik}</h2><div class="muted">${k.cikti}</div>${dots(a)}`;
 let pre=null,pt=0,max=0;
 /* 1: tahmin */
 function s1(){
  const q=k.sina[0],o=opts(q[1]);
  app.innerHTML=head(0)+`<div class="card"><b>Isınma: önce tahmin et!</b><div class="muted">Henüz öğrenmedin; bilmesen de dene. Cevabını sonda karşılaştıracağız.</div></div><div class="card"><b>${q[0]}</b></div><div id="ops">${o.map((x,i)=>`<button class="opt" data-i="${i}">${x.t}</button>`).join("")}</div><div class="row"><button class="btn ghost" id="bil">Hiç bilmiyorum, öğrenmeye geç →</button></div>`;
  $("#geri").onclick=maarif;$("#bil").onclick=()=>{pre=null;s2(0)};
  app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{pre=o[+b.dataset.i].ok;b.classList.add("sel");app.querySelectorAll(".opt").forEach(x=>x.disabled=true);setTimeout(()=>s2(0),500)});toTop();
 }
 /* 2: öğren */
 function s2(i){
  const B=k.bilgi,parts=B[i].split(/Örnek:/),def=parts[0].trim(),ex=parts[1]?parts[1].trim():null,m=def.match(/^([^:.]{2,48}):\s*(.*)$/);
  const KK=KONU.KART[k.id],EK=(window.KONU_EK||{})[k.id];
  let h=head(1)+(i===0&&KK?`<div class="card" style="background:#eef3ff"><b>📖 Kısaca</b><p>${eh(KK.a)}</p></div>`:"")+`<div class="card lesson"><div class="muted">Bilgi ${i+1}/${B.length}</div>${m?`<h3>${eh(m[1])}</h3><p>${eh(m[2])}</p>`:`<p>${eh(def)}</p>`}${ex?`<div class="exb">🔎 <b>Örnek:</b> ${eh(ex)}</div>`:""}</div>`;
  if(i<B.length-1){h+=`<div class="row"><button class="btn" id="nx">Sonraki bilgi →</button></div>`}
  else{const q=k.sina[0];
   h+=(KK?`<div class="card" style="background:#fff3c4"><b>⭐ Tek cümlede</b><p>${eh(KK.s)}</p></div>`:"")+(KTUR[k.id]?KTUR[k.id].filter(x=>KONU.TUR[x]).map(x=>turKutu(x,false)).join(""):"")+`${EK?`<div class="card" style="background:#eaf7ee"><b>🧭 Nasıl ayırt ederim?</b><ol class="ayr">${EK.a.map(x=>`<li>${eh(x)}</li>`).join("")}</ol></div>`:""}<div class="card">${semaSVG(k)}</div><div class="card" style="background:#fff9e6"><b>🔎 Örnek çözümleme</b><p>${eh(k.ornek)}</p></div>${EK?`<div class="card" style="background:#fff"><b>✍️ Sen dene</b><p>${eh(EK.q)}</p><button class="btn ghost" id="cvp">Cevabı göster</button><p id="cvb" style="display:none;margin-top:8px"><b>Cevap:</b> ${eh(EK.c)}</p></div><div class="card" style="background:#fdeeee"><b>❌ Sık yapılan hata</b><p>${eh(EK.h[0])}</p><p>✅ ${eh(EK.h[1])}</p><p class="muted">${eh(EK.h[2])}</p></div>`:""}<div class="card" style="background:#fdeeee"><b>⚠️ Tuzağa düşme!</b><p>${eh(q[0])}<br>Akla gelen ama yanlış: <i>${eh(q[1][1]||"")}</i><br>Doğrusu: <b>${eh(q[1][0])}</b> — ${eh(q[2])}</p></div>${EK?`<div class="card" style="background:#fff3c4"><b>🧠 Hatırla</b><ul class="hat">${EK.r.map(x=>`<li>${eh(x)}</li>`).join("")}</ul></div>`:""}<div class="row"><button class="btn gold" id="nx">Metinde göster →</button></div>`}
  app.innerHTML=h;$("#geri").onclick=maarif;const cv=$("#cvp");if(cv)cv.onclick=()=>{$("#cvb").style.display="block";cv.style.display="none"};$("#nx").onclick=()=>i<B.length-1?s2(i+1):s3();toTop();
 }
 /* 3: metinde gör */
 function s3(){
  const L=kMetinler(k);
  if(!L.length){s4();return}
  const done0=L.filter(m=>S.done["w3|"+k.id+"|"+m.id]===undefined),m=shuf(done0.length?done0:L)[0],yaz=!!KRE[k.id];
  const kk=yaz?Object.keys(m.kural.err).filter(i=>KRE[k.id].test(tr(m.kural.err[i][1]))):[];
  const mk=yaz&&kk.length?kk[0]:null,hasDed=!yaz&&m.ded&&m.ded.length;
  if(!(mk!==null||hasDed)){s4();return}
  const köprü=`<div class="row"><button class="btn ghost" id="cars">🛒 Çarşıda dene: ${m.baslik}</button><button class="btn gold" id="nx">Kendini dene →</button></div>`;
  if(mk!==null){
   const wrong=m.kural.par[+mk],right=m.kural.err[mk][0][0];
   app.innerHTML=head(2)+`<div class="card"><b>Canlı örnek: ${m.baslik}</b><div class="muted">Bu paragraftaki bir cümle ${k.baslik.split(":").pop().trim()} bilgisine aykırı. Doğrusunu yaz.</div></div><div class="card">${m.kural.par.map((s,j)=>`<span class="sent ${j===+mk?"hasta":""}"><sup>${j+1}</sup>${eh(s)}</span>`).join(" ")}</div><div class="card"><b>Hasta cümle (${+mk+1}): </b>“${eh(wrong)}”<div class="defter"><textarea id="ta" rows="2" placeholder="Doğrusunu yaz..."></textarea></div></div><div id="fb"></div><div class="row"><button class="btn" id="kon">Kontrol et</button></div>`;
   $("#geri").onclick=maarif;
   $("#kon").onclick=()=>{const n_=s=>tr(s.normalize("NFC")).replace(/[\u200b-\u200f\u2060\ufeff\u00ad]/g,"").replace(/[\u2018\u2019\u02bc`´]/g,"'").replace(/\s+/g," ").replace(/\s*([.,;:!?])/g,"$1").trim();const ok=n_($("#ta").value)===n_(right);max+=10;if(ok){pt+=10;S.streak++}else S.streak=0;hud();S.done["w3|"+k.id+"|"+m.id]=1;save();
    $("#fb").innerHTML=`<div class="fb ${ok?"good":"bad"}">${ok?"✔ Doğru! +10 puan":"Doğrusu:"}<br><b>${eh(right)}</b><br>${eh(m.kural.err[mk][1])}</div>`+köprü;$("#kon").disabled=true;bind()};
  }else{
   const d=shuf(m.ded)[0],sel=new Set();
   app.innerHTML=head(2)+`<div class="card"><b>Canlı örnek: ${m.baslik}</b> <span class="muted">${m.tur}</span><div class="muted">Kavramı metin üzerinde yakala: iddianın kanıtı olan cümleleri işaretle.</div></div><div class="card ${NAZIM.includes(m.tur)?"poem ":""}txt">${sentHTML(m.sent)}</div><div class="card"><div class="muted">İddia</div><b>“${eh(d[0])}”</b></div><div id="fb"></div><div class="row"><button class="btn" id="kon">Kontrol et</button></div>`;
   $("#geri").onclick=maarif;
   app.querySelectorAll(".sent").forEach(e=>e.onclick=()=>{const j=+e.dataset.i;sel.has(j)?sel.delete(j):sel.add(j);e.classList.toggle("sel")});
   $("#kon").onclick=()=>{if(!sel.size){$("#fb").innerHTML=`<div class="fb bad">En az bir cümle işaretle.</div>`;return}
    const ok=[...sel].every(j=>d[1].includes(j))&&d[1].every(j=>sel.has(j));max+=10;const part=[...sel].some(j=>d[1].includes(j));const p=ok?10:part?5:0;pt+=p;p?S.streak++:(S.streak=0);hud();S.done["w3|"+k.id+"|"+m.id]=1;save();
    app.querySelectorAll(".sent").forEach(e=>{if(d[1].includes(+e.dataset.i))e.classList.add("hit")});
    $("#fb").innerHTML=`<div class="fb ${ok?"good":"bad"}"><b>${ok?"Tam isabet!":part?"Kısmen doğru.":"Kanıt başka cümlede."} (+${p} puan)</b><br>${eh(d[2])}</div>`+köprü;$("#kon").disabled=true;bind()};
  }
  function bind(){const c=$("#cars");if(c)c.onclick=()=>metin(m.id);const n=$("#nx");if(n)n.onclick=s4}
  toTop();
 }
 /* 4: dene */
 function s4(){
  const items=k.sina.map(x=>({q:x[0],o:opts(x[1]),why:x[2]}));
  runMC({back:()=>kart(id),title:k.ikon+" "+k.baslik,cls:"s-kanit",items,cb:(p,mx)=>{pt+=p;max+=mx;s5(p,mx)}});
 }
 /* 5: cümle yapıcı (yazmadan, seçerek kurma) */
 function s5(p4,m4){
  const clean=t=>t.replace(/\s*\([^)]*\)/,"").trim(),lo=t=>t.replace(/^./,c=>c.toLocaleLowerCase("tr")),cut=(t,n)=>t.length<=n?t:t.slice(0,n).replace(/\s+\S*$/,"")+"…";
  const parse=kk=>kk.bilgi.map(b=>{const pp=b.split(/Örnek:/),m=pp[0].trim().match(/^([^:.]{2,48}):\s*(.*)$/);return m?{t:clean(m[1]),d:m[2].trim().replace(/[.\s]+$/,""),ex:pp[1]?pp[1].trim().replace(/^[“"]|[”"]$/g,"").replace(/[.\s]+$/,""):null}:null}).filter(Boolean);
  const grp=id=>id[0]==="c"?id.slice(0,3):id[0],YP=window.YAPICI||{};
  const trip=parse(k);let own=(YP[k.id]||[]).map(x=>({ex:x[0],t:x[1],d:x[2]}));
  if(!own.length)own=trip.filter(x=>x.ex);
  if(!own.length&&trip.length){const q=(k.ornek.match(/[“"]([^”"]+)[”"]/)||[])[1]||k.ornek.split("→")[0];own=[{t:trip[0].t,d:trip[0].d,ex:q.replace(/[.\s]+$/,"")}]}
  const allT=Object.entries(YP).filter(([id])=>id!==k.id&&grp(id)===grp(k.id)).flatMap(([id,a])=>a.map(x=>({ex:x[0],t:x[1],d:x[2]})));
  const ifl=shuf([...own.slice(0,3).map(x=>({...x,own:1})),...shuf(allT.filter(x=>x.ex&&!own.some(o=>o.ex===x.ex))).slice(0,2).map(x=>({...x,own:0}))]);
  const trms=[...new Set(own.slice(0,3).map(x=>x.t))],kvl=shuf([...trms,...shuf([...new Set(allT.map(x=>x.t))].filter(x=>!trms.includes(x))).slice(0,2)]);
  const ds=[...new Set(own.slice(0,3).map(x=>x.d))],ndl=shuf([...ds,...shuf([...new Set(allT.map(x=>x.d))].filter(x=>!ds.includes(x))).slice(0,1)]);
  let sI=null,sK=null,sN=null,edited=false;
  const eg=k.ornek.split("→");
  app.innerHTML=head(3)+`<div class="card"><b>Son görev: Cümle yapıcı</b><div class="muted">Yazmak yok! 3 seçim yap, cümlen kendiliğinden kurulur. Önce çözümlü örneğe bak.</div></div>
  <div class="card" style="background:#eaf6ee;border:2px solid #7bb88a"><b>✅ Çözümlü örnek</b><p style="margin:6px 0"><b>1. İfade:</b> ${eh(eg[0].trim())}</p>${eg[1]?`<p style="margin:6px 0"><b>2-3. Kavram ve neden:</b> ${eh(eg[1].trim())}</p>`:""}</div>
  <div class="card"><div class="adm"><span class="no">1</span><div><b>Bir ifade seç</b><div class="muted">Bu kartta öğrendiğin kavramlardan birinin örneği hangisi? Dokun.</div></div></div><div class="ndl" id="c1">${ifl.map((x,i)=>`<div class="nd" data-i="${i}" ${x.own?'data-z="1"':""}>“${eh(cut(x.ex,90))}”</div>`).join("")}</div></div>
  <div class="card"><div class="adm"><span class="no">2</span><div><b>Hangi kavram?</b><div class="muted">Seçtiğin ifade hangi kavramı gösteriyor?</div></div></div><div class="kcs" id="c2">${kvl.map((x,i)=>`<span class="kc" data-i="${i}">${eh(x)}</span>`).join("")}</div></div>
  <div class="card"><div class="adm"><span class="no">3</span><div><b>Neden öyle? (çünkü …)</b><div class="muted">Kavramın tanımına en uygun açıklamayı seç.</div></div></div><div class="ndl" id="c3">${ndl.map((x,i)=>`<div class="nd" data-i="${i}">${eh(cut(x,140))}</div>`).join("")}</div></div>
  <div class="card"><b>✍️ Cümlen</b><div class="muted">Seçimlerinle kurulur. İstersen kendi sözcüklerinle düzeltebilirsin.</div><div class="defter"><textarea id="t1" rows="4" placeholder="Seçimlerini yapınca cümlen burada görünecek."></textarea></div></div>
  <div class="lamps" id="lamps"><span>💡</span><span>💡</span><span>💡</span></div><div id="fb"></div><div class="row"><button class="btn" id="kon">Denetle</button></div>`;
  $("#geri").onclick=maarif;
  const build=()=>{if(sI===null&&sK===null&&sN===null)return "";const f=sI!==null?"“"+ifl[sI].ex+"”":"“…”",kv=sK!==null?kvl[sK]:"…",nd=sN!==null?lo(ndl[sN]):"…";return `${f} ifadesinde ${kv} var; çünkü ${nd}.`};
  const upd=()=>{if(!edited)$("#t1").value=build()};
  $("#t1").oninput=()=>{edited=true};
  const pick=(box,get)=>app.querySelectorAll(box+" > *").forEach(e=>e.onclick=()=>{app.querySelectorAll(box+" > *").forEach(x=>x.classList.remove("usta","sel"));e.classList.add(box==="#c2"?"usta":"sel");get(+e.dataset.i);edited=false;upd()});
  pick("#c1",i=>sI=i);pick("#c2",i=>sK=i);pick("#c3",i=>sN=i);
  $("#kon").onclick=()=>{const eks=[];
   if(sI===null)eks.push([1,"1. adım eksik: bir ifade seç."]);if(sK===null)eks.push([2,"2. adım eksik: bir kavram seç."]);if(sN===null)eks.push([3,"3. adım eksik: bir neden seç."]);
   app.querySelectorAll(".card.eksik").forEach(c=>c.classList.remove("eksik"));
   if(eks.length){const cs=[...app.querySelectorAll(".adm")].map(x=>x.closest(".card"));eks.forEach(e=>cs[e[0]-1].classList.add("eksik"));$("#fb").innerHTML=`<div class="fb bad">${eks.map(e=>"⚠️ "+e[1]).join("<br>")}</div>`;cs[eks[0][0]-1].scrollIntoView({behavior:"smooth",block:"center"});return}
   const f=ifl[sI],r=[{l:"1) Seçtiğin ifade bu karttaki bir örnek"+(f.own?"":" (bu ifade başka bir karta ait)"),ok:!!f.own},{l:"2) Kavram, ifadeye uygun"+(kvl[sK]!==f.t?" (bu ifade “"+f.t+"” örneğidir)":""),ok:kvl[sK]===f.t},{l:"3) Neden, kavramın tanımına uygun"+(ndl[sN]!==f.d?" (uygun açıklama: “"+cut(f.d,110)+"”)":""),ok:ndl[sN]===f.d}];
   const n=r.filter(x=>x.ok).length,p=n*5;pt+=p;max+=15;hud();document.querySelectorAll("#lamps span").forEach((e,i)=>{if(i<n)e.classList.add("on")});
   $("#fb").innerHTML=`<div class="fb ${n>=2?"good":"bad"}"><b>${n}/3 adım tamam (+${p} puan)</b>${r.map(x=>`<div class="crit ${x.ok?"y":"n"}">${x.ok?"✔":"✘"} ${x.l}</div>`).join("")}</div><div class="row"><button class="btn gold" id="son">Bitir</button></div>`;$("#kon").disabled=true;$("#son").onclick=final;$("#fb").scrollIntoView({behavior:"smooth",block:"center"})};
  toTop();
 }
 function final(){
  award("c|"+k.id,pt);
  const usta=max&&pt>=max*0.7,yeni=usta&&!S.usta[k.id];if(usta){S.usta[k.id]=1;if(yeni)S.hak++;save()}
  const post=k.sina[0];
  const cmp=pre===null?"":`<p>Isınmada: ${pre?"✔ doğru":"✘ yanlış"} tahmin etmiştin. Şimdi bu bilgi sende!</p>`;
  const tm=kMetinler(k).slice(0,3);
  bitis({pt,max,back:maarif,backLabel:"Maarif'e dön",again:()=>kart(id),extra:`${cmp}${usta?`<div class="fb good"><b>🏅 Ustalık rozeti!</b> “${k.baslik}” kartında ustalaştın.${yeni?`<br>💡 +1 ipucu hakkı kazandın (şu an ${S.hak}). Çarşıda oyun sırasında 💡 düğmesiyle kullanabilirsin.`:""}</div>`:`<p class="muted">Ustalık için %70 puan gerek; kartı tekrar deneyebilirsin.</p>`}${tm.length?`<div class="muted" style="margin-top:6px">Bilgiyi Çarşı'da kullan:</div>${tm.map(x=>`<button class="btn ghost cars-b" data-m="${x.id}">🛒 ${x.baslik}</button>`).join("")}`:""}`});
  app.querySelectorAll(".cars-b").forEach(b=>b.onclick=()=>metin(b.dataset.m));
 }
 s1();toTop();
}
/* --- Maarif girişi: harita + hak --- */
const _maarif=maarif;
maarif=function(){
 _maarif();
 const L=KARTLAR.filter(kartVar),u=L.filter(k=>S.usta[k.id]).length;
 const ust_=app.querySelector(".kapi-ust");
 if(ust_)ust_.insertAdjacentHTML("beforeend",`<div class="row" style="justify-content:center;margin-top:8px"><button class="btn gold" id="harita">🗺️ Kavram Haritası</button><span class="torba">🏅 ${u}/${L.length} · 💡 ${S.hak}</span></div>`);
 const h=$("#harita");if(h)h.onclick=harita;
 app.querySelectorAll(".derslik").forEach(e=>{const k=KARTLAR.find(x=>x.id===e.dataset.k);if(k&&S.usta[k.id]){const p=e.querySelector(".plaka");if(p&&!/🏅/.test(p.textContent))p.insertAdjacentText("beforeend"," 🏅")}});
};
/* --- Kavram haritası --- */
function harita(){
 const L=KARTLAR.filter(kartVar),T=temalar(),R=TEMA_RENK[S.sinif]||TEMA_RENK[9];
 const chip=k=>`<span class="kc ${S.usta[k.id]?"usta":isDone("c|"+k.id)?"bit":""}" data-k="${k.id}">${k.ikon} ${k.baslik.replace(/^(Söz Sanatları|Yazım|Noktalama) [IVX]+: /,"")}</span>`;
 const gen=L.filter(kGenel),u=L.filter(k=>S.usta[k.id]).length,pct=Math.round(u/L.length*100);
 let h=`<button class="btn ghost" id="geri">← Maarif</button><div class="card" style="display:flex;gap:12px;align-items:center"><div class="halka" style="--p:${pct}"><b>${pct}%</b></div><div><h2 style="margin:0">🗺️ Kavram Haritası</h2><div class="muted">Öğrendiğin kavramlar, kullanılacağı Çarşı tezgâhlarına bağlanır. 🏅 usta · ✔ bitti · soluk: yeni.</div></div></div>`;
 h+=`<div class="hub"><b>🧰 Her metinde işine yarayanlar</b><div class="muted">Hangi tezgâha gidersen git yanında olsun</div><div class="kcs">${gen.map(chip).join("")}</div></div>`;
 T.forEach((t,i)=>{if(t.soon)return;const ks=L.filter(k=>!kGenel(k)&&kTemalar(k).includes(t.id)),ms=metinler().filter(m=>m.tema===t.id);const ud=ks.filter(k=>S.usta[k.id]).length;
  h+=`<div class="tez" style="--c1:${R[i%4]}"><div class="tez-b"><span style="font-size:22px">${t.ikon}</span> <b>${t.id}. Tema · ${t.ad}</b><span class="torba">${ud}/${ks.length} 🏅</span></div><div class="kcs">${ks.length?ks.map(chip).join(""):`<span class="muted">Bu temaya özel kart yok; genel kartlar yardımcı olur.</span>`}</div><button class="btn ghost tz" data-t="${t.id}">🛒 ${ms.length} metinle uygula →</button></div>`});
 app.innerHTML=h;$("#geri").onclick=maarif;
 app.querySelectorAll(".kc").forEach(e=>e.onclick=()=>kart(e.dataset.k));
 app.querySelectorAll(".tz").forEach(e=>e.onclick=()=>tema(+e.dataset.t));toTop();
}
/* --- metin sayfasında ilgili kartlar --- */
const _metin=metin;
metin=function(id){
 _metin(id);const m=METINLER.find(x=>x.id===id),ks=kartlarOf(m).slice(0,5);
 if(!ks.length)return;
 const h3=[...app.querySelectorAll("h3")].pop();
 const box=`<div class="card" style="background:#eef3ff"><b>📚 Bu metinde işine yarayacak Maarif kartları</b><div class="kcs">${ks.map(k=>`<span class="kc ${S.usta[k.id]?"usta":isDone("c|"+k.id)?"bit":""}" data-k="${k.id}">${k.ikon} ${k.baslik.replace(/^(Söz Sanatları|Yazım|Noktalama) [IVX]+: /,"")}</span>`).join("")}</div></div>`;
 if(h3)h3.insertAdjacentHTML("beforebegin",box);else app.insertAdjacentHTML("beforeend",box);
 app.querySelectorAll(".kc").forEach(e=>e.onclick=()=>kart(e.dataset.k));
};
/* --- oyun içi kart hatırlatma (💡) --- */
const _ust=ust;
ust=function(m,o,extra){return _ust(m,o,(extra||"")+`<button class="ipucu-btn" data-m="${m.id}" title="Kavram kartı">💡</button>`)};
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".ipucu-btn");if(b){e.preventDefault();e.stopPropagation();hatirlat(b.dataset.m)}},true);
function hatirlat(mid){
 const m=METINLER.find(x=>x.id===mid),ks=kartlarOf(m).slice(0,4);
 document.getElementById("modal")?.remove();
 const el=document.createElement("div");el.id="modal";
 const kb=ks.map(k=>{const ok=S.usta[k.id]||isDone("c|"+k.id);const b=k.bilgi[0].split(/Örnek:/)[0].trim();return `<div class="mk"><b>${k.ikon} ${k.baslik}</b> ${S.usta[k.id]?"🏅":ok?"✔":""}<p>${eh(b.length>190?b.slice(0,187)+"…":b)}</p><button class="btn ghost" data-k="${k.id}">Kartı aç</button></div>`}).join("")||`<p class="muted">Bu metin için özel kart yok.</p>`;
 el.innerHTML=`<div class="mbox"><div class="row" style="justify-content:space-between"><b>💡 Kavram hatırlatma</b><button class="btn ghost" id="mx">✕</button></div>${kb}<div class="card" style="background:#fff9e6"><b>İpucu hakkı: ${S.hak}</b><div class="muted">Maarif kartlarında ustalaşınca kazanılır.</div><button class="btn gold" id="hk" ${S.hak<1||!(m.ded&&m.ded.length)?"disabled":""}>Metin için ipucu al (−1 hak)</button><div id="hkb"></div></div></div>`;
 document.body.appendChild(el);
 $("#mx").onclick=()=>el.remove();el.onclick=e=>{if(e.target===el)el.remove()};
 el.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{el.remove();kart(b.dataset.k)});
 $("#hk").onclick=()=>{if(S.hak<1)return;S.hak--;save();const d=shuf(m.ded)[0];$("#hkb").innerHTML=`<div class="fb good">İpucu: “${eh(d[0])}” iddiası, <b>${d[1].map(i=>i+1).join(" ve ")}.</b> cümleye dayanır.</div>`;$("#hk").disabled=true}
}
