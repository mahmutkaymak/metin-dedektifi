"use strict";
/* ===== YARIŞMA SALONU: tema/ünite kapsayıcı, bilenin ödüllendirildiği oyunlar ===== */
S.yar=S.yar||{};S.yar.best=S.yar.best||{};S.yar.gun=S.yar.gun||{};S.yar.gunler=S.yar.gunler||[];S.yar.duello=S.yar.duello||{};
const LIGLER=[{ad:"Çırak",ikon:"🥉",min:0},{ad:"Kalfa",ikon:"🥈",min:60},{ad:"Usta",ikon:"🥇",min:160},{ad:"Üstat",ikon:"💎",min:320}];
const yOlay=(t,d)=>{try{window.TEL&&TEL.olay&&TEL.olay(t,d)}catch(e){}};
(function(){const st=document.createElement("style");st.textContent=`
.y-door{margin-top:12px;display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,#1e3a64,#6a2340);color:#fff;border-radius:16px;padding:14px 16px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.18)}
.y-door .ik{font-size:40px}.y-door b{font-size:18px;display:block}.y-door span{font-size:13px;opacity:.9}
.lig{background:linear-gradient(135deg,var(--navy),#222);color:#fff;border-radius:16px;padding:14px;margin:10px 0}
.lig .ad{font-size:22px;font-weight:700}.lig .bar{background:rgba(255,255,255,.25);height:10px;border-radius:6px;margin-top:8px;overflow:hidden}.lig .bar i{display:block;height:100%;background:#ffd25e}
.mod{display:flex;gap:12px;align-items:center;background:#fff;border-radius:14px;padding:12px;margin:10px 0;box-shadow:0 2px 8px rgba(0,0,0,.08);cursor:pointer;border-left:6px solid var(--gold)}
.mod .ik{font-size:34px}.mod b{display:block;font-size:16px}.mod .muted{font-size:13px}
.zb{height:8px;background:#e6e1d6;border-radius:5px;overflow:hidden;margin:6px 0}.zb i{display:block;height:100%;background:var(--gold);transition:width .1s linear}
.combo{font-weight:700;color:#c0572b}
.med{display:inline-block;margin:3px 6px 3px 0;padding:4px 10px;border-radius:12px;background:#f4efe3;font-size:13px}
.yq{font-size:17px;line-height:1.5}
.yw{background:#fdeeee;border-radius:12px;padding:10px;margin:8px 0;font-size:14px}
`;document.head.appendChild(st)})();

/* --- tohumlu rastgele --- */
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function rng(seed){let a=typeof seed==="string"?hash(seed):seed;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function sh(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const kes=(s,n)=>{s=String(s);if(s.length<=n)return s;return s.slice(0,n).replace(/\s+\S*$/,"")+"…"};

/* --- soru havuzu (mevcut kartlardan) --- */
function yTerimler(){
 const out=[];
 KARTLAR.filter(kartVar).forEach(k=>k.bilgi.forEach(b=>{
  const p=b.split(/Örnek:/),def=p[0].trim(),ex=p[1]?p[1].trim():null,m=def.match(/^([^:.]{2,48}):\s*(.*)$/);
  if(m){const t=m[1].replace(/\s*\([^)]*\)/,"").trim(),d=m[2].trim();
   if(d.length>12&&t.split(/\s+/).length<=3&&!tr(d).includes(tr(t)))out.push({t,d:d.charAt(0).toLocaleUpperCase("tr")+d.slice(1),ex:ex&&!tr(ex).includes(tr(t))?ex:null,k:k.id,tag:k.baslik})}}));
 return out;
}
function kartTema(k){try{return kTemalar(k)}catch(e){return[]}}
function yHavuz(r,tema){ // [{q,o:[{t,ok}],why,tag,k}]
 const T=yTerimler(),items=[];
 const kartlar=KARTLAR.filter(k=>kartVar(k)&&(tema==null||(()=>{const tt=kartTema(k);return !tt.length||tt.includes(tema)})()));
 const idset=new Set(kartlar.map(k=>k.id));
 const grp=id=>id[0]==="c"?id.slice(0,3):id[0],gOf={};T.forEach(x=>{gOf[x.t]=grp(x.k)});
 const terms=[...new Set(T.map(x=>x.t))];
 const dis=(t,n,k)=>{const g=grp(k),ayni=sh(terms.filter(x=>tr(x)!==tr(t)&&gOf[x]===g),r),diger=sh(terms.filter(x=>tr(x)!==tr(t)&&gOf[x]!==g),r);return ayni.concat(diger).slice(0,n)};
 kartlar.forEach(k=>{
  k.sina.forEach(x=>items.push({q:x[0],o:sh(x[1].map((t,i)=>({t,ok:i===0})),r),why:x[2],tag:k.baslik,k:k.id}));
  const ym=(k.ornek||"").match(/Yanlış:\s*(.+?)\s*→\s*Doğru:\s*(.+)/);
  if(ym)items.push({q:"Hangisi doğru yazılmıştır?",o:sh([{t:ym[2],ok:true},{t:ym[1],ok:false}],r),why:"Doğru yazım: "+ym[2],tag:k.baslik,k:k.id});
 });
 T.filter(x=>idset.has(x.k)).forEach(x=>{
  items.push({q:"Şu açıklama hangi kavrama aittir?<br><i>“"+kes(x.d,150)+"”</i>",o:sh([{t:x.t,ok:true}].concat(dis(x.t,3,x.k).map(t=>({t,ok:false}))),r),why:x.t+": "+kes(x.d,200),tag:x.tag,k:x.k});
  if(x.ex)items.push({q:"Şu örnek hangi kavrama aittir?<br><i>“"+kes(x.ex,120)+"”</i>",o:sh([{t:x.t,ok:true}].concat(dis(x.t,3,x.k).map(t=>({t,ok:false}))),r),why:x.t+": "+kes(x.d,200),tag:x.tag,k:x.k});
 });
 return items;
}
function yDY(r,n){ // doğru/yanlış soruları
 const T=yTerimler(),items=[];
 for(let i=0;i<n;i++){
  const x=T[Math.floor(r()*T.length)];let d=x.d,ok=true;
  if(r()<0.5){const y=T[Math.floor(r()*T.length)];if(tr(y.t)!==tr(x.t)&&y.d!==x.d){d=y.d;ok=false}}
  items.push({q:"<b>"+x.t+"</b> için bu açıklama doğru mu?<br><i>“"+kes(d,140)+"”</i>",o:[{t:"✔ Doğru",ok:ok},{t:"✘ Yanlış",ok:!ok}],why:x.t+": "+kes(x.d,200),tag:x.tag,k:x.k});
 }
 return items;
}
const bugun=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const xp=()=>Object.values(S.yar.best).reduce((a,b)=>a+b,0);
const lig=()=>{const v=xp();let i=0;LIGLER.forEach((l,j)=>{if(v>=l.min)i=j});return{i,l:LIGLER[i],sonraki:LIGLER[i+1],v}};
function gunSeri(){const g=[...new Set(S.yar.gunler)].sort().reverse();let n=0,d=new Date();const f=x=>x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0");
 if(!g.includes(f(d)))d.setDate(d.getDate()-1);
 while(g.includes(f(d))){n++;d.setDate(d.getDate()-1)}return n}
function yBest(key,v){if(v>(S.yar.best[key]||0)){S.yar.best[key]=v;return true}return false}

/* --- ortak oynatıcı (soru başına süre, hız bonusu, seri) --- */
function yRun(c){ // c:{items,sure,ad,ikon,back,cb(sonuc)}
 const items=c.items;let n=0,pt=0,dg=0,seri=0,enSeri=0,yanlis=[],tl,iv,kilit;
 function bitir(){clearInterval(iv);c.cb({pt,dg,n:items.length,enSeri,yanlis})}
 function draw(){
  const it=items[n];tl=c.sure;kilit=false;
  app.innerHTML=`<button class="btn ghost" id="geri">←</button><div class="sahne s-kanit">${c.ikon} ${c.ad}</div><div class="muted">Soru ${n+1}/${items.length} · ${pt} puan${seri>1?` · <span class="combo">🔥 ${seri} seri</span>`:""}${it.tag?` · ${eh(it.tag)}`:""}</div><div class="zb"><i id="zb" style="width:100%"></i></div><div class="card"><div class="yq">${it.q}</div></div><div id="ops">${it.o.map((x,i)=>`<button class="opt" data-i="${i}">${x.t}</button>`).join("")}</div><div id="fb"></div>`;
  $("#geri").onclick=()=>{clearInterval(iv);c.back()};
  const t0=Date.now();clearInterval(iv);
  iv=setInterval(()=>{tl=c.sure-(Date.now()-t0)/1000;const b=$("#zb");if(b)b.style.width=Math.max(tl/c.sure*100,0)+"%";if(tl<=0){clearInterval(iv);cevap(-1)}},100);
  app.querySelectorAll("#ops .opt").forEach(b=>b.onclick=()=>cevap(+b.dataset.i));
  function cevap(i){
   if(kilit)return;kilit=true;clearInterval(iv);
   const ok=i>=0&&it.o[i].ok;
   app.querySelectorAll("#ops .opt").forEach((e,j)=>{e.disabled=true;if(it.o[j].ok)e.classList.add("ok");else if(j===i)e.classList.add("no")});
   let p=0;
   if(ok){dg++;p=2+(tl/c.sure>=2/3?1:0)+(seri>=3?1:0);pt+=p;seri++;enSeri=Math.max(enSeri,seri);S.streak++;hud()}
   else{seri=0;S.streak=0;hud();yanlis.push(it)}
   $("#fb").innerHTML=`<div class="fb ${ok?"good":"bad"}">${ok?`✔ Doğru! +${p} puan`:(i<0?"⏰ Süre doldu.":"✘ Yanlış.")}<br>${it.why||""}</div><div class="row" style="margin-top:8px"><button class="btn gold" id="ilr">${n<items.length-1?"Sonraki":"Bitir"}</button></div>`;
   $("#ilr").onclick=()=>{n++;if(n>=items.length)bitir();else draw()};
  }
 }
 draw();
}
function yanlisHTML(L){return L.length?`<div class="card"><b>🔁 Yanlışların (tekrar et!)</b>${L.slice(0,8).map(x=>`<div class="yw">${eh(String(x.why).replace(/<[^>]+>/g,""))}</div>`).join("")}</div>`:`<div class="card">🎯 Hiç yanlışın yok!</div>`}
function yBitis(a){ // a:{baslik,satirlar,extra,tekrar,s}
 app.innerHTML=`<div class="card"><h2>${a.baslik}</h2>${a.satirlar.map(x=>`<p>${x}</p>`).join("")}</div>${a.extra||""}<div class="row"><button class="btn" id="tek">${a.tekLabel||"Tekrar"}</button><button class="btn ghost" id="don">Yarışma Salonu</button></div>`;
 $("#tek").onclick=a.tekrar;$("#don").onclick=salon;toTop();
}

/* --- 1) Günün Yarışması --- */
function gunYar(){
 const d=bugun(),TUR=3,SORU=8,adlar=["Isınma","Orta","Final"];
 const r=rng("gun|"+S.sinif+"|"+d),all=sh(yHavuz(r,null),r).slice(0,TUR*SORU);
 const kay=S.yar.gun[d],resmi=!kay||!kay.tam;
 let t=kay&&!kay.tam?(kay.tur||0):0;
 const acc={s:kay&&!kay.tam?kay.s:0,dg:kay&&!kay.tam?kay.dg:0,n:kay&&!kay.tam?(kay.n||0):0};
 function tur(){
  const items=all.slice(t*SORU,(t+1)*SORU);if(!items.length){return salon()}
  yRun({items,sure:20,ad:`Günün Yarışması · Tur ${t+1}/${TUR} (${adlar[t]})`,ikon:"📅",back:salon,cb:s=>{
   let toplam;
   if(resmi){acc.s+=s.pt;acc.dg+=s.dg;acc.n+=s.n;const ilk=!S.yar.gun[d];S.yar.gun[d]={s:acc.s,dg:acc.dg,n:acc.n,tur:t+1,tam:t+1>=TUR};if(ilk)S.yar.gunler.push(d);yBest("gun|"+d,acc.s);award("y|gun|"+d,acc.s);toplam=acc.s}
   else toplam=S.yar.gun[d].s;
   save();yOlay("yarisma",{mod:"gun",tur:t+1,pt:s.pt,dg:s.dg,n:s.n,ilk:resmi});
   const son=t+1>=TUR;
   yBitis({baslik:son?(acc.dg>=acc.n*0.8?"Günü bitirdin! 🏆":"Günü bitirdin! 💪"):`Tur ${t+1} bitti ✅`,
    satirlar:[`Bu tur: <b>${s.dg}/${s.n}</b> doğru · <b>${s.pt}</b> puan · seri <b>${s.enSeri}</b>`,resmi?`Günün toplamı: <b>${acc.s}</b> puan (${acc.dg}/${acc.n} doğru)`:`Antrenman. Bugünkü resmî puanın: <b>${toplam}</b>.`,son?`Gün serisi: 🔥 ${gunSeri()} gün`:`Sırada: Tur ${t+2} · ${adlar[t+1]}. İstersen şimdi bırakıp sonra devam edebilirsin.`],
    extra:yanlisHTML(s.yanlis),tekLabel:son?"Yeniden (antrenman)":`Tur ${t+2}'ye geç →`,tekrar:son?gunYar:()=>{t++;tur()}})}});
 }
 tur();
}

/* --- 2) Tema Finali --- */
function temaFinal(id){
 const t=temalar().find(x=>x.id===id),r=rng("tf|"+S.sinif+"|"+id+"|"+Date.now());
 const items=sh(yHavuz(r,id),r).slice(0,15);
 yRun({items,sure:25,ad:t.ad+" Finali",ikon:t.ikon,back:salon,cb:s=>{
  const o=s.dg/s.n,madalya=o>=.8?3:o>=.6?2:o>=.4?1:0,key="tf|"+S.sinif+"|"+id;
  const eski=S.yar.best[key+"|m"]||0;if(madalya>eski)S.yar.best[key+"|m"]=madalya;yBest(key,s.pt);award("y|"+key,s.pt);save();
  yOlay("yarisma",{mod:"tema",tema:id,pt:s.pt,dg:s.dg,n:s.n,madalya});
  yBitis({baslik:["Çalışmaya devam!","🥉 Bronz","🥈 Gümüş","🥇 Altın"][madalya],satirlar:[`<b>${s.dg}/${s.n}</b> doğru · <b>${s.pt}</b> puan`,madalya<3?`Altın için ${Math.ceil(s.n*.8)} doğru gerekir.`:"Bu temanın ustasısın!"],extra:yanlisHTML(s.yanlis),tekrar:()=>temaFinal(id)})}});
}
function temaSec(){
 app.innerHTML=`<button class="btn ghost" id="geri">← Yarışma Salonu</button><h2>🏁 Tema Finali</h2><div class="muted">Temadaki tüm konulardan karma 15 soru. %80 altın, %60 gümüş, %40 bronz.</div>`+temalar().map(t=>{const m=S.yar.best["tf|"+S.sinif+"|"+t.id+"|m"]||0;return `<div class="mod" data-t="${t.id}"><span class="ik">${t.ikon}</span><div><b>${t.id}. ${t.ad}</b><div class="muted">${["Henüz oynanmadı","🥉 Bronz","🥈 Gümüş","🥇 Altın"][m]} · en iyi ${S.yar.best["tf|"+S.sinif+"|"+t.id]||0} puan</div></div></div>`}).join("");
 $("#geri").onclick=salon;app.querySelectorAll("[data-t]").forEach(e=>e.onclick=()=>temaFinal(+e.dataset.t));toTop();
}

/* --- 3) Hız Turu (60 sn, doğru/yanlış, kombo) --- */
function hizTuru(){
 const r=rng("hiz|"+Date.now()),items=yDY(r,120);let n=0,pt=0,dg=0,seri=0,enSeri=0,top=0,yanlis=[],kalan=60,iv,t0=Date.now();
 function draw(){
  const it=items[n];
  app.innerHTML=`<button class="btn ghost" id="geri">←</button><div class="sahne s-kanit">⚡ Hız Turu</div><div class="muted"><b id="sk">${pt}</b> puan · <span class="combo" id="cb">×${1+Math.min(Math.floor(seri/3),3)}</span></div><div class="zb"><i id="zb" style="width:${kalan/60*100}%"></i></div><div class="card"><div class="yq">${it.q}</div></div><div id="ops">${it.o.map((x,i)=>`<button class="opt" data-i="${i}">${x.t}</button>`).join("")}</div>`;
  $("#geri").onclick=()=>{clearInterval(iv);salon()};
  app.querySelectorAll("#ops .opt").forEach(b=>b.onclick=()=>{
   const x=it.o[+b.dataset.i];top++;
   if(x.ok){dg++;const k=1+Math.min(Math.floor(seri/4),2);pt+=k;seri++;enSeri=Math.max(enSeri,seri)}else{seri=0;yanlis.push(it)}
   app.querySelectorAll("#ops .opt").forEach(e=>e.disabled=true);b.classList.add(x.ok?"ok":"no");
   setTimeout(()=>{n++;if(n>=items.length)son();else draw()},300)});
 }
 function son(){clearInterval(iv);const yeni=yBest("hiz",pt);award("y|hiz",pt);save();yOlay("yarisma",{mod:"hiz",pt,dg,n:top});
  yBitis({baslik:"Süre doldu! ⏱️",satirlar:[`<b>${dg}/${top}</b> doğru · <b>${pt}</b> puan · en uzun seri <b>${enSeri}</b>`,yeni?"🎉 Yeni kişisel rekor!":`Rekorun: <b>${S.yar.best.hiz}</b>`],extra:yanlisHTML(yanlis),tekrar:hizTuru})}
 draw();
 iv=setInterval(()=>{kalan=60-(Date.now()-t0)/1000;const b=$("#zb");if(b)b.style.width=Math.max(kalan/60*100,0)+"%";if(kalan<=0)son()},200);
}

/* --- 4) Düello (kod ile aynı sorular; skor karşılaştırılır) --- */
function duello(){
 app.innerHTML=`<button class="btn ghost" id="geri">← Yarışma Salonu</button><h2>⚔️ Düello</h2><div class="card">Arkadaşınla aynı <b>düello kodunu</b> yazın. İkinize de aynı 10 soru gelir. Bitince puanlarınızı karşılaştırın.</div><div class="card"><input id="kod" placeholder="Kod (örn. 9A-KOLAY)" style="width:100%;padding:12px;font-size:18px;border-radius:10px;border:2px solid #ccc;text-transform:uppercase" maxlength="16"><div class="row" style="margin-top:8px"><button class="btn gold" id="bas">Başla</button><button class="btn ghost" id="rast">Rastgele kod</button></div></div>${Object.keys(S.yar.duello).length?`<div class="card"><b>Geçmiş düellolar</b>${Object.entries(S.yar.duello).slice(-5).map(([k,v])=>`<div class="muted">${eh(k)} · ${v} puan</div>`).join("")}</div>`:""}`;
 $("#geri").onclick=salon;$("#rast").onclick=()=>{$("#kod").value=Math.random().toString(36).slice(2,6).toUpperCase()};
 $("#bas").onclick=()=>{const kod=$("#kod").value.trim().toUpperCase();if(kod.length<2){$("#kod").style.borderColor="#b23a3a";return}
  const r=rng("duello|"+S.sinif+"|"+kod),items=sh(yHavuz(r,null),r).slice(0,10);
  yRun({items,sure:20,ad:"Düello: "+kod,ikon:"⚔️",back:duello,cb:s=>{S.yar.duello[kod]=Math.max(S.yar.duello[kod]||0,s.pt);yBest("duello|"+kod,s.pt);save();yOlay("yarisma",{mod:"duello",kod,pt:s.pt,dg:s.dg});
   yBitis({baslik:"Düello bitti ⚔️",satirlar:[`Kod: <b>${eh(kod)}</b>`,`<b>${s.dg}/${s.n}</b> doğru · <b>${s.pt}</b> puan`,"Rakibinin puanıyla karşılaştır; yüksek puan kazanır."],extra:yanlisHTML(s.yanlis),tekrar:duello})}});
 };toTop();
}

/* --- Salon ana ekranı --- */
function salon(){
 const L=lig(),g=bugun(),gp=S.yar.gun[g],bar=L.sonraki?Math.min((L.v-L.l.min)/(L.sonraki.min-L.l.min)*100,100):100;
 const med=temalar().map(t=>{const m=S.yar.best["tf|"+S.sinif+"|"+t.id+"|m"]||0;return `<span class="med">${t.ikon} ${["—","🥉","🥈","🥇"][m]}</span>`}).join("");
 app.innerHTML=`<button class="btn ghost" id="geri">← ${S.sinif}. Sınıf</button><h2>🏆 Yarışma Salonu</h2>
 <div class="lig"><div class="ad">${L.l.ikon} ${L.l.ad} Ligi</div><div>${L.v} yarışma puanı${L.sonraki?` · ${L.sonraki.ikon} ${L.sonraki.ad} için ${L.sonraki.min-L.v} puan kaldı`:" · En üst lig!"}</div><div class="bar"><i style="width:${bar}%"></i></div><div style="margin-top:8px">🔥 Gün serisi: <b>${gunSeri()}</b> · Tema madalyaların:</div><div>${med}</div></div>
 <div class="mod" id="m1"><span class="ik">📅</span><div><b>Günün Yarışması</b><div class="muted">3 tur · 24 soru, herkese aynı · ${gp?(gp.tam?`bugünkü puanın ${gp.s} ✅`:`bugünkü puanın ${gp.s} · ${gp.tur||0}/3 tur, devam et`):"bugün henüz oynamadın"}</div></div></div>
 <div class="mod" id="m2"><span class="ik">🏁</span><div><b>Tema Finali</b><div class="muted">Bir temanın tüm konularından 15 soru · altın, gümüş, bronz</div></div></div>
 <div class="mod" id="m3"><span class="ik">⚡</span><div><b>Hız Turu</b><div class="muted">60 saniye, doğru/yanlış, kombo çarpanı · rekor ${S.yar.best.hiz||0}</div></div></div>
 <div class="mod" id="m4"><span class="ik">⚔️</span><div><b>Düello</b><div class="muted">Arkadaşınla aynı kodla aynı soruları çöz</div></div></div>`;
 $("#geri").onclick=sinifHome;$("#m1").onclick=gunYar;$("#m2").onclick=temaSec;$("#m3").onclick=hizTuru;$("#m4").onclick=duello;toTop();
}

/* --- sınıf ana ekranına üçüncü kapı --- */
const _sinifHome=sinifHome;
sinifHome=function(){_sinifHome();const d=document.querySelector(".doors");if(d){d.insertAdjacentHTML("afterend",`<div class="y-door" id="d3"><span class="ik">🏆</span><div><b>Yarışma Salonu</b><span>Günün yarışması, tema finali, hız turu, düello</span></div></div>`);$("#d3").onclick=salon}};
