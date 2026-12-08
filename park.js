/* ===== Oyun Parkı: refleks ve macera oyunları ===== */
(function(){
const clip=(t,n)=>t.length>n?t.slice(0,n-1)+"…":t;
function kavramlar(){
 const L=KARTLAR.filter(kartVar),YP=window.YAPICI||{},kv=[];
 L.forEach(k=>(YP[k.id]||[]).forEach(x=>kv.push({id:k.id,ex:x[0],t:x[1],d:x[2]})));return kv}
function kayit(key,pt,mod){try{yBest("park|"+key,pt);award("y|park|"+key,pt);save();if(typeof yOlay==="function")yOlay("yarisma",{mod,pt})}catch(e){}}
const hdr=(ad,ik)=>`<button class="btn ghost" id="geri">← Oyun Parkı</button><div class="sahne s-kanit">${ik} ${ad}</div>`;


/* ---- Yönerge ekranı: oku, sonra Başla ---- */
function giris(ik,ad,hedef,adimlar,ornek,bas,tekrarBas){
 app.innerHTML=`<button class="btn ghost" id="geri">← Oyun Parkı</button><div class="card" style="text-align:center"><div style="font-size:50px">${ik}</div><h2 style="margin:4px 0">${ad}</h2><div class="muted">${hedef}</div></div>
 <div class="card"><b>Nasıl oynanır?</b><ol class="pk-ad">${adimlar.map(x=>`<li>${x}</li>`).join("")}</ol></div>
 <div class="card" style="background:#eaf6ee;border:2px solid #7bb88a"><b>✅ Örnek</b><div style="margin-top:4px">${ornek}</div></div>
 <div class="row"><button class="btn gold" id="bas" style="font-size:18px;padding:14px 26px">▶ Başla</button></div>`;
 $("#geri").onclick=park;$("#bas").onclick=bas;toTop();
}
const balon=()=>giris("🎈","Balon Patlat","Doğru kavramın örneklerini patlat, yanlışlara dokunma!",["Üstte bir <b>hedef kavram</b> yazar (ör. benzetme).","Balonlarda cümleler yükselir. Cümle <b>hedef kavrama örnekse</b> balona dokun, patlasın.","Başka kavramın örneğine dokunursan ya da doğru balon kaçarsa <b>can</b> gider (3 canın var).","Her 6 patlatmada hedef kavram değişir, balonlar hızlanır."],`Hedef: <b>benzetme</b> → “Kirpikleri ok gibi keskin.” balonuna dokun ✔. “Sen geldin mi?” balonuna dokunma ✘.`,balonBas);
const kovala=()=>giris("🕵️","Hırsızı Yakala","Doğru bil, hırsızdan kaç, bitişe ulaş!",["Pistte 🕵️ sensin, 🦹 hırsız arkanda.","Soruyu oku, doğru seçeneğe dokun (14 saniyen var).","<b>Doğru:</b> 1 adım ilerlersin (üst üste 3 doğruda 2 adım). <b>Yanlış ya da süre dolması:</b> hırsız 1 adım yaklaşır.","🏁 bitişe ulaşırsan kazanırsın; hırsız seni yakalarsa oyun biter."],`Doğru cevap → 🕵️ bir kare ilerler. Yanlış cevap → 🦹 bir kare yaklaşır.`,kovalaBas);
const esle=()=>giris("🧲","Eşleştirme Yarışı","İfadeyi kavramıyla eşleştir, süreyle yarış!",["İki sütun var: solda ifadeler, sağda kavramlar.","Önce soldan bir ifadeye, sonra ait olduğu kavrama dokun.","Doğruysa ikisi yeşil olur. Yanlışta <b>+3 saniye ceza</b> yazılır.","6 çifti ne kadar hızlı bulursan o kadar çok puan; 3 tur var."],`“Kirpikleri ok gibi keskin.” → <b>benzetme</b> (iki dokunuş: ifade, sonra kavram).`,esleBas);

/* ---- Park ana ekranı ---- */
function park(){
 const b=k=>S.yar.best["park|"+k]||0;
 app.innerHTML=`<button class="btn ghost" id="geri">← ${S.sinif}. Sınıf</button><div class="card"><h2 style="margin:0">🎮 Oyun Parkı</h2><div class="muted">Hızlı, eğlenceli oyunlar. Her biri bir konuyu pekiştirir; rekorunu kır!</div></div>
 <div class="y-door pk" data-g="balon"><span class="ik">🎈</span><div><b>Balon Patlat</b><span>Doğru kavramın balonlarını patlat, yanlışa dokunma! · rekor ${b("balon")}</span></div></div>
 <div class="y-door pk" data-g="kovala"><span class="ik">🕵️</span><div><b>Hırsızı Yakala</b><span>Doğru bil, hırsızdan kaç; yanlışta o yaklaşır! · rekor ${b("kovala")}</span></div></div>
 <div class="y-door pk" data-g="esle"><span class="ik">🧲</span><div><b>Eşleştirme Yarışı</b><span>İfadeyi kavramıyla eşle, süreyle yarış · rekor ${b("esle")}</span></div></div>
 <div class="y-door pk" data-g="merdiven"><span class="ik">🪜</span><div><b>Dedektif Merdiveni</b><span>10 basamak, 3 joker, güvenli basamak · rekor ${b("merdiven")}</span></div></div>
 <div class="y-door pk" data-g="bosluk"><span class="ik">🧩</span><div><b>Boşluğu Doldur</b><span>Tanımdaki gizli kavramı bul · rekor ${b("bosluk")}</span></div></div>`;
 $("#geri").onclick=sinifHome;
 const EK=window.__pkEk||[];EK.forEach(g=>app.insertAdjacentHTML("beforeend",`<div class="y-door pk" data-g="${g.k}"><span class="ik">${g.ik}</span><div><b>${g.ad}</b><span>${g.ac} · rekor ${b(g.k)}</span></div></div>`));
 app.querySelectorAll(".pk").forEach(e=>e.onclick=()=>{const g=e.dataset.g,f=({balon,kovala,esle,merdiven,bosluk})[g];if(f)f();else{const x=EK.find(z=>z.k===g);x&&x.git()}});toTop();
}
function son(ad,ik,satirlar,tekrar,key,pt,rekorMu){
 const yolHook=window.__parkBitti;if(yolHook){window.__parkBitti=null;try{yolHook()}catch(e){}}
 app.innerHTML=`<div class="card" style="text-align:center"><div style="font-size:54px">${ik}</div><h2>${ad}</h2>${satirlar.map(x=>`<p>${x}</p>`).join("")}${rekorMu?`<div class="fb good">🎉 Yeni rekor!</div>`:""}</div><div class="row"><button class="btn gold" id="tk">🔁 Tekrar</button><button class="btn ghost" id="pg">Oyun Parkı</button></div>${yolHook?`<div class="row"><button class="btn" id="yg">🧭 Görev Yoluna dön</button></div>`:""}`;
 if(yolHook&&window.yolGun)$("#yg").onclick=()=>window.yolGun();
 $("#tk").onclick=tekrar;$("#pg").onclick=park;toTop();
 if(typeof konfeti==="function"&&rekorMu)try{konfeti()}catch(e){}
}

/* ---- 1) Balon Patlat ---- */
function balonBas(){
 const KV=kavramlar(),terimler=[...new Set(KV.map(x=>x.t))];
 if(terimler.length<4){app.innerHTML="Yeterli içerik yok.";return}
 let can=3,pt=0,seviye=0,hedef,iv,biten=false,patlak=0;
 const sec=()=>{hedef=terimler[Math.floor(Math.random()*terimler.length)]};sec();
 app.innerHTML=hdr("Balon Patlat","🎈")+`<div class="card pk-bilgi"><div id="pkh"></div></div><div class="pk-sahne" id="sh"></div>`;
 const sh=$("#sh"),ust=()=>{if(!$("#pkh"))return;$("#pkh").innerHTML=`🎯 Hedef kavram: <b>${eh(hedef)}</b><br><small>Bunun ÖRNEĞİ olan balonlara dokun</small> · ${"❤️".repeat(can)||"💔"} · ${pt} puan`};ust();
 $("#geri").onclick=()=>{biten=true;clearInterval(iv);park()};
 function bitir(){if(biten)return;biten=true;clearInterval(iv);const r=pt>(S.yar.best["park|balon"]||0);kayit("balon",pt,"balon");son("Balonlar bitti!","🎈",[`<b>${pt}</b> balon patlattın · en son hedef: <b>${eh(hedef)}</b>`],balonBas,"balon",pt,r&&pt>0)}
 function yarat(){
  const dog=Math.random()<.45,pool=dog?KV.filter(x=>x.t===hedef):KV.filter(x=>x.t!==hedef);if(!pool.length)return;
  const x=pool[Math.floor(Math.random()*pool.length)],e=document.createElement("div");
  e.className="pk-bal "+"b"+(Math.floor(Math.random()*5));e.textContent=clip(x.ex,40);
  e.style.left=(2+Math.random()*52)+"%";e.style.animationDuration=Math.max(4.2,8.5-seviye*0.6)+"s";
  e.onanimationend=()=>{if(biten)return;if(dog&&e.isConnected&&!e.dataset.p){can--;ust();if(can<=0)bitir()}e.remove()};
  e.onpointerdown=()=>{if(biten||e.dataset.p)return;e.dataset.p=1;
   if(dog){pt++;patlak++;e.classList.add("pop");setTimeout(()=>e.remove(),250);if(patlak%6===0){seviye++;sec();sh.querySelectorAll(".pk-bal").forEach(z=>z.remove())}}
   else{can--;e.classList.add("yanlis");setTimeout(()=>e.remove(),400);if(can<=0)bitir()}ust()};
  sh.appendChild(e)}
 let t=0;iv=setInterval(()=>{t+=100;if(t>=Math.max(900,1700-seviye*140)){t=0;yarat()}},100);
}

/* ---- 2) Hırsızı Yakala ---- */
function kovalaBas(){
 const r=rng("kov|"+Date.now()),Q=sh(yHavuz(r,null),r).slice(0,40);const HEDEF=10;
 let d=0,h=-3,n=0,pt=0,seri=0,tl,iv,kilit=false;
 const pist=()=>`<div class="pk-pist">${Array.from({length:HEDEF+4},(_,i)=>{const p=i-3;return `<span class="${p===HEDEF?"fin":""}">${p===d&&p===h?"💥":p===d?"🕵️":p===h?"🦹":p===HEDEF?"🏁":""}</span>`}).join("")}</div>`;
 function bit(kazandi){clearInterval(iv);const toplam=pt+(kazandi?5:0);const rk=toplam>(S.yar.best["park|kovala"]||0);kayit("kovala",toplam,"kovala");
  son(kazandi?"Hırsızı yakaladın!":"Hırsız kaçtı!",kazandi?"🏆":"🦹",[kazandi?`Bitişe ulaştın! <b>${toplam}</b> puan (5 bitiş bonusu)`:`<b>${pt}</b> doğru cevap verdin. Bir dahaki sefere!`],kovalaBas,"kovala",toplam,rk&&toplam>0)}
 function soru(){
  if(n>=Q.length)return bit(d>=HEDEF);
  const it=Q[n];kilit=false;tl=14;
  app.innerHTML=hdr("Hırsızı Yakala","🕵️")+`<div class="card">${pist()}<div class="muted">🕵️ sen · 🦹 hırsız · 🏁 bitiş. Doğru bilirsen 1 adım ilerlersin (3 doğru seri: 2 adım). Yanlışta hırsız yaklaşır. ${pt} puan${seri>1?` · 🔥${seri}`:""}</div></div><div class="zb"><i id="zb" style="width:100%"></i></div><div class="card"><div class="yq">${it.q}</div></div><div id="ops">${it.o.map((x,i)=>`<button class="opt" data-i="${i}">${x.t}</button>`).join("")}</div><div id="fb"></div>`;
  $("#geri").onclick=()=>{clearInterval(iv);park()};
  const t0=Date.now();clearInterval(iv);iv=setInterval(()=>{tl=14-(Date.now()-t0)/1000;const b=$("#zb");if(b)b.style.width=Math.max(tl/14*100,0)+"%";if(tl<=0){clearInterval(iv);cev(-1)}},100);
  app.querySelectorAll("#ops .opt").forEach(b=>b.onclick=()=>cev(+b.dataset.i));
  function cev(i){if(kilit)return;kilit=true;clearInterval(iv);const ok=i>=0&&it.o[i].ok;
   app.querySelectorAll("#ops .opt").forEach((e,j)=>{e.disabled=true;if(it.o[j].ok)e.classList.add("ok");else if(j===i)e.classList.add("no")});
   if(ok){pt++;seri++;d+=seri>=3?2:1;if(d>HEDEF)d=HEDEF}else{seri=0;h++}
   $("#fb").innerHTML=`<div class="fb ${ok?"good":"bad"}">${ok?"✔ Doğru! Hırsızdan uzaklaştın.":(i<0?"⏰ Süre doldu! Hırsız yaklaştı.":"✘ Yanlış! Hırsız yaklaştı.")}<br>${it.why||""}</div>${pist()}<div class="row" style="margin-top:8px"><button class="btn gold" id="ilr">Devam</button></div>`;
   $("#ilr").onclick=()=>{n++;if(d>=HEDEF)bit(true);else if(h>=d)bit(false);else soru()}}
 }
 soru();
}

/* ---- 3) Eşleştirme Yarışı ---- */
function esleBas(){
 const KV=kavramlar();const uniq=[];const gor=new Set();shuf(KV).forEach(x=>{if(!gor.has(x.t)){gor.add(x.t);uniq.push(x)}});
 if(uniq.length<12){app.innerHTML="Yeterli içerik yok.";return}
 let tur=0,pt=0,toplamSn=0;const TUR=3,N=6;
 function oyna(){
  const set=uniq.slice(tur*N,tur*N+N).length===N?uniq.slice(tur*N,tur*N+N):shuf(uniq).slice(0,N);
  const sol=shuf(set.map((x,i)=>({i,t:clip(x.ex,60)}))),sag=shuf(set.map((x,i)=>({i,t:x.t})));
  let secL=null,bulunan=0,ceza=0,hata=0;const t0=Date.now();let iv;
  app.innerHTML=hdr(`Eşleştirme · Tur ${tur+1}/${TUR}`,"🧲")+`<div class="card"><div class="muted">Soldaki ifadeye dokun, sonra ait olduğu kavrama dokun. Her yanlış +3 sn ceza.</div><div id="es-t" class="es-t">⏱️ 0</div></div><div class="es"><div class="es-c" id="esl">${sol.map(x=>`<button class="es-b" data-i="${x.i}">${eh(x.t)}</button>`).join("")}</div><div class="es-c" id="esr">${sag.map(x=>`<button class="es-b k" data-i="${x.i}">${eh(x.t)}</button>`).join("")}</div></div>`;
  $("#geri").onclick=()=>{clearInterval(iv);park()};
  iv=setInterval(()=>{const e=$("#es-t");if(e)e.textContent="⏱️ "+Math.round((Date.now()-t0)/1000+ceza)},250);
  app.querySelectorAll("#esl .es-b").forEach(b=>b.onclick=()=>{if(b.classList.contains("ok"))return;app.querySelectorAll("#esl .es-b").forEach(x=>x.classList.remove("sec"));b.classList.add("sec");secL=b});
  app.querySelectorAll("#esr .es-b").forEach(b=>b.onclick=()=>{if(!secL||b.classList.contains("ok"))return;
   if(secL.dataset.i===b.dataset.i){secL.classList.remove("sec");secL.classList.add("ok");b.classList.add("ok");secL=null;bulunan++;if(bulunan===N){clearInterval(iv);const sn=Math.round((Date.now()-t0)/1000+ceza);toplamSn+=sn;const p=N+(sn<=40?2:sn<=60?1:0)-Math.min(hata,N);pt+=Math.max(p,1);tur++;
     app.innerHTML=`<div class="card" style="text-align:center"><div style="font-size:46px">🧲</div><h3>Tur ${tur} bitti: ${sn} sn</h3><p class="muted">${hata} yanlış eşleştirme</p><button class="btn gold" id="dv">${tur<TUR?"Sonraki tur →":"Sonucu gör"}</button></div>`;$("#dv").onclick=()=>tur<TUR?oyna():bitir()}}
   else{ceza+=3;hata++;b.classList.add("yanlis");secL.classList.add("yanlis");const s=secL;secL=null;setTimeout(()=>{b.classList.remove("yanlis");s.classList.remove("yanlis","sec")},450)}});
 }
 function bitir(){const rk=pt>(S.yar.best["park|esle"]||0);kayit("esle",pt,"esle");son("Eşleştirme bitti!","🧲",[`Toplam süre: <b>${toplamSn} sn</b> · <b>${pt}</b> puan`],esleBas,"esle",pt,rk&&pt>0)}
 oyna();
}

/* ---- 4) Dedektif Merdiveni (jokerli) ---- */
function merdivenBas(){
 const r=rng("mer|"+Date.now()),Q=sh(yHavuz(r,null),r).slice(0,10);let n=0,joker={elli:1,pas:1,sure:1},pt=0,iv,kilit=false,eleme=[];
 const basamak=()=>`<div class="pk-pist" style="grid-template-columns:repeat(10,1fr)">${Q.map((_,i)=>`<span style="${i===n?"background:#ffd25e":i<n?"background:#bfe8c9":""}">${i===4?"🛡️":i+1}</span>`).join("")}</div>`;
 function bit(kazan){clearInterval(iv);const guv=n>=5?5:0,toplam=kazan?10:Math.max(guv,n>=5?5:n>0?0:0);const sonp=kazan?10:(n>=5?5:0);const rk=sonp>(S.yar.best["park|merdiven"]||0);kayit("merdiven",sonp,"merdiven");
  son(kazan?"Zirveye çıktın!":"Merdivenden düştün","🪜",[kazan?`10 basamağı da çıktın! <b>${sonp}</b> puan`:`${n}. basamakta takıldın. 🛡️ güvenli basamağı geçtiysen 5 puan korunur: <b>${sonp}</b> puan`],merdivenBas,"merdiven",sonp,rk&&sonp>0)}
 function soru(){
  const it=Q[n];kilit=false;eleme=[];let tl=20;
  app.innerHTML=hdr("Dedektif Merdiveni","🪜")+`<div class="card">${basamak()}<div class="muted">Basamak ${n+1}/10 · 🛡️ 5. basamak güvenli. Joker: <button class="btn ghost" id="j1" ${joker.elli?"":"disabled"}>✂️ 50:50</button> <button class="btn ghost" id="j2" ${joker.pas?"":"disabled"}>⏭️ Pas</button> <button class="btn ghost" id="j3" ${joker.sure?"":"disabled"}>⏱️ +10 sn</button></div></div><div class="zb"><i id="zb" style="width:100%"></i></div><div class="card"><div class="yq">${it.q}</div></div><div id="ops">${it.o.map((x,i)=>`<button class="opt" data-i="${i}">${x.t}</button>`).join("")}</div><div id="fb"></div>`;
  $("#geri").onclick=()=>{clearInterval(iv);park()};
  let t0=Date.now(),SN=20;const tik=()=>{tl=SN-(Date.now()-t0)/1000;const b=$("#zb");if(b)b.style.width=Math.max(tl/SN*100,0)+"%";if(tl<=0){clearInterval(iv);cev(-1)}};clearInterval(iv);iv=setInterval(tik,100);
  app.querySelectorAll("#ops .opt").forEach(b=>b.onclick=()=>cev(+b.dataset.i));
  $("#j1").onclick=()=>{joker.elli=0;const yan=it.o.map((x,i)=>i).filter(i=>!it.o[i].ok);shuf(yan).slice(0,Math.max(yan.length-1,0)).forEach(i=>{const b=app.querySelector(`#ops .opt[data-i="${i}"]`);b.disabled=true;b.style.opacity=.25});$("#j1").disabled=true};
  $("#j2").onclick=()=>{joker.pas=0;clearInterval(iv);n++;if(n>=Q.length)bit(true);else soru()};
  $("#j3").onclick=()=>{joker.sure=0;SN+=10;$("#j3").disabled=true};
  function cev(i){if(kilit)return;kilit=true;clearInterval(iv);const ok=i>=0&&it.o[i].ok;
   app.querySelectorAll("#ops .opt").forEach((e,j)=>{e.disabled=true;if(it.o[j].ok)e.classList.add("ok");else if(j===i)e.classList.add("no")});
   $("#fb").innerHTML=`<div class="fb ${ok?"good":"bad"}">${ok?"✔ Doğru! Bir basamak yukarı.":(i<0?"⏰ Süre doldu.":"✘ Yanlış.")}<br>${it.why||""}</div><div class="row" style="margin-top:8px"><button class="btn gold" id="ilr">${ok?(n>=Q.length-1?"Zirve!":"Sonraki basamak"):"Devam"}</button></div>`;
   $("#ilr").onclick=()=>{if(!ok)return bit(false);n++;if(n>=Q.length)bit(true);else soru()}}
 }
 soru();
}
const merdiven=()=>giris("🪜","Dedektif Merdiveni","10 basamağı çık, zirveye ulaş!",["10 soru, 10 basamak. Her doğru cevap seni bir basamak yükseltir.","Yanlış cevap ya da süre dolması: düşersin. 5. basamak 🛡️ <b>güvenli</b>: oraya ulaştıysan 5 puan korunur.","3 jokerin var (her biri 1 kez): <b>50:50</b> yanlış şıkları eler, <b>Pas</b> soruyu geçer, <b>+10 sn</b> süre ekler."],`5. basamağı geçip yanlış yaparsan 5 puan alırsın; 10'u da çıkarsan 10 puan.`,merdivenBas);

/* ---- 5) Boşluğu Doldur (tanım → kavram) ---- */
function boslukBas(){
 const KV=kavramlar().filter(x=>x.d&&x.d.length>20),R=shuf(KV).slice(0,12);let n=0,pt=0,seri=0,iv,kilit=false;
 const terimler=[...new Set(KV.map(x=>x.t))];
 const mask=(d,t)=>{let r=d;t.split(/\s+/).filter(w=>w.length>2).forEach(w=>{r=r.replace(new RegExp(w.slice(0,Math.max(3,w.length-2)).replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\S*","giu"),"▢▢▢")});return r};
 function soru(){
  if(n>=R.length){const rk=pt>(S.yar.best["park|bosluk"]||0);kayit("bosluk",pt,"bosluk");return son("Bitti!","🧩",[`<b>${pt}</b> puan · ${R.length} sorudan doğru sayın: ${R.filter(x=>x.dog).length}`],boslukBas,"bosluk",pt,rk&&pt>0)}
  const c=R[n];kilit=false;
  const sec=shuf([c.t,...shuf(terimler.filter(x=>x!==c.t)).slice(0,3)]);let tl=15;
  app.innerHTML=hdr("Boşluğu Doldur","🧩")+`<div class="card"><div class="muted">Soru ${n+1}/${R.length} · ${pt} puan${seri>1?` · 🔥${seri}`:""}</div></div><div class="zb"><i id="zb" style="width:100%"></i></div><div class="card"><div class="muted">Tanımda boş bırakılan kavramı bul:</div><div class="yq">${eh(mask(c.d,c.t))}.</div></div><div id="ops">${sec.map((x,i)=>`<button class="opt" data-t="${eh(x)}">${eh(x)}</button>`).join("")}</div><div id="fb"></div>`;
  $("#geri").onclick=()=>{clearInterval(iv);park()};
  const t0=Date.now();clearInterval(iv);iv=setInterval(()=>{tl=15-(Date.now()-t0)/1000;const b=$("#zb");if(b)b.style.width=Math.max(tl/15*100,0)+"%";if(tl<=0){clearInterval(iv);cev(null)}},100);
  app.querySelectorAll("#ops .opt").forEach(b=>b.onclick=()=>cev(b.dataset.t));
  function cev(t){if(kilit)return;kilit=true;clearInterval(iv);const ok=t===c.t;c.dog=ok;
   app.querySelectorAll("#ops .opt").forEach(e=>{e.disabled=true;if(e.dataset.t===c.t)e.classList.add("ok");else if(e.dataset.t===t)e.classList.add("no")});
   if(ok){pt+=1+(tl>=10?1:0);seri++}else seri=0;
   $("#fb").innerHTML=`<div class="fb ${ok?"good":"bad"}">${ok?"✔ Doğru!":(t===null?"⏰ Süre doldu.":"✘ Yanlış.")} Cevap: <b>${eh(c.t)}</b><br>“${eh(c.ex)}”</div><div class="row" style="margin-top:8px"><button class="btn gold" id="ilr">Devam</button></div>`;
   $("#ilr").onclick=()=>{n++;soru()}}
 }
 soru();
}
const bosluk=()=>giris("🧩","Boşluğu Doldur","Tanımdaki gizli kavramı bul!",["Ekranda bir kavramın tanımı çıkar; kavramın adı ▢▢▢ ile gizlenmiştir.","Dört seçenekten tanıma uyan kavrama dokun (15 saniyen var).","Doğru: 1 puan, ilk 5 saniyede bilirsen +1 daha."],`“▢▢▢ , iki şey arasında “gibi” ile benzerlik kurmaktır.” → <b>benzetme</b>`,boslukBas);
window.parkBas={balon:balonBas,kovala:kovalaBas,esle:esleBas,merdiven:merdivenBas,bosluk:boslukBas};
window.park=park;window.__pk={giris,son,kayit,hdr,kavramlar};
const _sh=sinifHome;
sinifHome=function(){_sh();const d=document.querySelector("#d4")||document.querySelector("#d3")||document.querySelector(".doors");if(d){d.insertAdjacentHTML("afterend",`<div class="y-door" id="d6"><span class="ik">🎮</span><div><b>Oyun Parkı</b><span>Balon patlat, hırsızı yakala, eşleştirme yarışı</span></div></div>`);$("#d6").onclick=park}};
const st=document.createElement("style");st.textContent=`
.pk-ad{margin:6px 0 0 18px;padding:0;line-height:1.5}.pk-sahne{position:relative;height:430px;overflow:hidden;border-radius:16px;background:linear-gradient(#8fd3ff,#e8f7ff);margin:8px 0;touch-action:manipulation}
.pk-bal{position:absolute;bottom:-70px;width:128px;min-height:70px;padding:8px 6px;border-radius:50% 50% 48% 48%;color:#fff;font-size:12px;font-weight:700;text-align:center;display:flex;align-items:center;justify-content:center;line-height:1.2;animation:pkup linear forwards;cursor:pointer;box-shadow:inset -6px -6px 12px rgba(0,0,0,.18)}
.pk-bal.b0{background:#e4572e}.pk-bal.b1{background:#2e86ab}.pk-bal.b2{background:#3a9d5d}.pk-bal.b3{background:#d6336c}.pk-bal.b4{background:#8e44ad}
@keyframes pkup{to{transform:translateY(-520px)}}
.pk-bal.pop{animation:pkpop .25s forwards!important}@keyframes pkpop{to{transform:scale(1.7);opacity:0}}
.pk-bal.yanlis{background:#555!important;animation:pkshake .4s!important}@keyframes pkshake{25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
.pk-pist{display:grid;grid-template-columns:repeat(14,1fr);gap:2px;margin-bottom:6px}.pk-pist span{height:30px;border-radius:6px;background:#e8edf5;text-align:center;line-height:30px;font-size:16px}.pk-pist span.fin{background:#ffe8a3}
.es{display:grid;grid-template-columns:1fr 1fr;gap:8px}.es-c{display:flex;flex-direction:column;gap:6px}
.es-b{padding:10px 6px;border-radius:12px;border:2px solid #c7d6ff;background:#fff;font:inherit;font-size:13px;color:#223}.es-b.k{font-weight:700;background:#eef3ff}
.es-b.sec{border-color:#c9922b;background:#fff4d6}.es-b.ok{background:#d8f3e0;border-color:#3a9d5d;opacity:.7}.es-b.yanlis{background:#fbd5d0;border-color:#c0392b;animation:pkshake .4s}
.es-t{font-size:20px;font-weight:800;text-align:center;margin-top:4px}
.dark .es-b{background:#27324d;color:#e8ecf7;border-color:#40507a}.dark .es-b.k{background:#31405f}.dark .pk-pist span{background:#27324d}`;
document.head.appendChild(st);
if(S.sinif){try{sinifHome()}catch(e){}}
})();
