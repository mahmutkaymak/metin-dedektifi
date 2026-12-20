"use strict";
/* ===== YENİ OYUNLAR: Cümle Dizme, Yazım Doktoru, Hız Avı, Dava Dosyası, Eşleştirme ===== */
const norm=s=>s.replace(/\s+/g," ").trim();
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");

/* ---- Cümle Dizme ---- */
function gDizme(m,o){
 const n=m.sent.length,chunks=[];
 for(let s=0;s<n;s+=6){const e=Math.min(n,s+6);if(e-s>=4)chunks.push([s,e])}
 if(!chunks.length)chunks.push([0,n]);
 let ci=0,pt=0;const max=chunks.length*20;
 function round(){
  const [s,e]=chunks[ci],ids=[];for(let i=s+1;i<e;i++)ids.push(i);
  let pool=shuf(ids);if(pool.join()===ids.join())pool=pool.reverse();
  let placed=[],tries=0,fin=false,res=[];
  function draw(){
   let h=ust(m,o,`<span class="torba">Bölüm ${ci+1}/${chunks.length}</span>`)+`<div class="card"><b>Karışık cümleleri doğru sıraya diz.</b><div class="muted">İlk cümle verildi. Sıradaki cümleye dokun; yanlış yerleştirdiğini yeniden dokunarak geri al. Bağlaçlara, zamirlere, “önce/sonra” gibi sözcüklere dikkat et.</div></div>`;
   h+=`<div class="slot fix"><span class="no">1</span>${esc(m.sent[s])} 🔒</div>`;
   for(let k=0;k<ids.length;k++){
    const v=placed[k];const c=fin||res.length?(res[k]===true?"ok":res[k]===false?"no":""):"";
    h+=`<div class="slot ${v!==undefined?"dolu":""} ${c}" data-k="${k}"><span class="no">${k+2}</span>${v!==undefined?esc(m.sent[v]):"<i class='muted'>…</i>"}</div>`;
   }
   h+=`<div class="muted" style="margin-top:8px">Cümle havuzu:</div>`;
   h+=pool.filter(i=>!placed.includes(i)).map(i=>`<button class="opt" data-i="${i}" ${fin?"disabled":""}>${esc(m.sent[i])}</button>`).join("");
   h+=`<div id="fb"></div><div class="row" style="margin-top:8px">${fin?`<button class="btn gold" id="ilr">${ci<chunks.length-1?"Sonraki bölüm":"Bitir"}</button>`:`<button class="btn" id="kon" ${placed.length<ids.length?"disabled":""}>Kontrol et</button>`}</div>`;
   app.innerHTML=h;$("#geri").onclick=()=>metin(m.id);
   if(window.__dfb){$("#fb").innerHTML=window.__dfb;window.__dfb=""}
   app.querySelectorAll(".opt[data-i]").forEach(b=>b.onclick=()=>{if(fin)return;placed.push(+b.dataset.i);res=[];draw()});
   app.querySelectorAll(".slot[data-k]").forEach(b=>b.onclick=()=>{if(fin)return;const k=+b.dataset.k;if(placed[k]!==undefined){placed.splice(k,1);res=[];draw()}});
   if(fin)$("#ilr").onclick=()=>{ci++;if(ci>=chunks.length)metinBit(m,o,dkey(m,o.k),pt,max);else round()};
   else $("#kon").onclick=check;
  }
  function check(){
   tries++;res=placed.map((v,k)=>v===ids[k]);const okn=res.filter(Boolean).length;
   if(okn===ids.length){const p=tries===1?20:10;pt+=p;S.streak++;hud();fin=true;window.__dfb=`<div class="fb good">✔ Sıra doğru! +${p} puan</div>`}
   else{S.streak=0;hud();
    if(tries>=2){const p=Math.round(okn/ids.length*8);pt+=p;fin=true;placed=ids.slice();res=ids.map(()=>true);window.__dfb=`<div class="fb bad">Doğru sıra gösterildi (+${p} puan).</div>`}
    else window.__dfb=`<div class="fb bad">${okn}/${ids.length} cümle yerinde (yeşil). Kırmızıları geri al, yeniden dene.</div>`}
   draw();
  }
  draw();
 }
 round();
}

/* ---- Yazım Doktoru ---- */
function tokDiff(a,b){ // a,b: token dizileri; a'da LCS dışında kalan indeksler
 const n=a.length,k=b.length,dp=Array.from({length:n+1},()=>Array(k+1).fill(0));
 for(let i=n-1;i>=0;i--)for(let j=k-1;j>=0;j--)dp[i][j]=a[i]===b[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
 const keep=new Set();let i=0,j=0;
 while(i<n&&j<k){if(a[i]===b[j]){keep.add(i);i++;j++}else if(dp[i+1][j]>=dp[i][j+1])i++;else j++}
 const d=[];for(let x=0;x<n;x++)if(!keep.has(x))d.push(x);return d;
}
function gYazim(m,o){
 const K=m.kural,errs=Object.keys(K.err).map(Number).sort((a,b)=>a-b);
 let r=0,pt=0;const max=errs.length*15;
 function hasta(){
  const idx=errs[r],wrong=K.par[idx],right=K.err[idx][0][0],why=K.err[idx][1];
  const toks=wrong.split(/\s+/),diff=tokDiff(toks,right.split(/\s+/));
  let step=1,sel=new Set(),t1=0,t2=0,fb="";
  function draw(){
   let h=ust(m,o,`<span class="torba">Hasta ${r+1}/${errs.length}</span>`)+`<div class="card" style="text-align:center">🩺 <b>Hasta cümle</b><br><span class="muted">${idx+1}. cümle</span></div>`;
   if(step===1){
    h+=`<div class="card"><b>1. Muayene:</b> Hatalı sözcüğe (ya da noktalama yerine) dokun.<div class="toks">${toks.map((t,i)=>`<span class="tok ${sel.has(i)?"sel":""}" data-i="${i}">${esc(t)}</span>`).join(" ")}</div></div><div id="fb">${fb}</div><div class="row"><button class="btn" id="kon">Muayene et</button></div>`;
   }else if(step===2){
    h+=`<div class="card"><b>2. Tedavi:</b> Cümleyi düzelt: doğru yazımını aşağıya yaz.<div class="muted">Noktalama ve boşluklar da önemli.</div><div class="defter"><textarea id="ta" rows="3">${esc(wrong)}</textarea></div></div><div id="fb">${fb}</div><div class="row"><button class="btn" id="kon">Tedavi et</button></div>`;
   }else{
    h+=`<div class="card"><div class="fb good">✔ Doğrusu: <b>${esc(right)}</b><br>${why}</div></div><div class="row"><button class="btn gold" id="ilr">${r<errs.length-1?"Sonraki hasta":"Bitir"}</button></div>`;
   }
   app.innerHTML=h;$("#geri").onclick=()=>metin(m.id);
   app.querySelectorAll(".tok").forEach(e=>e.onclick=()=>{const i=+e.dataset.i;sel.has(i)?sel.delete(i):sel.add(i);e.classList.toggle("sel")});
   if(step===3)$("#ilr").onclick=()=>{r++;if(r>=errs.length)metinBit(m,o,dkey(m,o.k),pt,max);else hasta()};
   else $("#kon").onclick=check;
  }
  function check(){
   if(step===1){
    if(!sel.size){$("#fb").innerHTML=`<div class="fb bad">Önce hatalı yeri işaretle.</div>`;return}
    const ok=[...sel].every(i=>diff.includes(i));t1++;
    if(ok){const p=t1===1?5:2;pt+=p;S.streak++;hud();step=2;fb=`<div class="fb good">✔ Teşhis doğru! +${p} puan</div>`}
    else{S.streak=0;hud();
     if(t1>=2){sel=new Set(diff);step=2;fb=`<div class="fb bad">Hatalı yer: <b>${diff.map(i=>esc(toks[i])).join(" ")}</b></div>`}
     else{fb=`<div class="fb bad">Bu yer sağlam görünüyor. Bir hakkın daha var.</div>`;draw();return}}
    draw();
   }else{
    const v=norm($("#ta").value);t2++;
    if(v===norm(right)){const p=t2===1?10:5;pt+=p;S.streak++;hud();step=3;draw()}
    else{S.streak=0;hud();
     if(t2>=2){step=3;draw()}
     else $("#fb").innerHTML=`<div class="fb bad">Henüz değil. İpucu: ${why}</div>`}
   }
  }
  draw();
 }
 hasta();
}

/* ---- Hız Avı ---- */
function gHiz(m,o){
 const bir=a=>a.length>1?" <span class=\"muted\">(Bu dizelerden herhangi birine dokunman yeter.)</span>":"";
 const items=shuf([...m.kanit.map(x=>({q:"👆 "+x[0].replace(/işaretle\.?$/,"bul ve dokun.")+bir(x[1]),a:x[1]})),...m.ded.map(x=>({q:"👆 Şu bilgi doğru kabul edilsin: <i>“"+x[0]+"”</i><br>Metinde <b>bunu kanıtlayan</b> cümleyi bul ve dokun."+bir(x[1]),a:x[1]}))]);
 const max=items.length*10;let i=0,pt=0,tl=60,iv=null,locked=false,ended=false;
 app.innerHTML=ust(m,o,`<span class="torba">⏸ Süre işlemiyor</span>`)+`<div class="card" style="text-align:center"><b>⏱️ Hız Avı: 60 saniyede kaç kanıt yakalarsın?</b><div style="text-align:left;margin:8px 0;line-height:1.5"><b>Ne yapacaksın?</b><br>1️⃣ Ekranda bir <b>soru</b> çıkar.<br>2️⃣ Aşağıdaki metinde cevabı veren <b>cümleye bir kez dokun</b>.<br>3️⃣ Doğruysa yeşil olur, <b>+10 puan</b> alırsın ve yeni soru gelir. Yanlışsa kırmızı olur, tekrar dene.<br>4️⃣ Bilmiyorsan <b>Pas</b> de, sıradaki soruya geç.</div><div class="muted">✅ Önce <b>süresiz bir deneme sorusu</b> çözeceksin. Süre, sen “Süreyi başlat” diyene kadar işlemez.</div><button class="btn gold" id="go" style="margin-top:8px">▶ Deneme sorusuna geç</button></div>`;
 $("#geri").onclick=()=>{clearInterval(iv);metin(m.id)};
 $("#go").onclick=pratik;
 function pratik(){
  const it=items[0];
  app.innerHTML=ust(m,o,`<span class="torba">🎯 Deneme</span>`)+`<div class="card" style="background:#fff6d6"><b>🎯 DENEME TURU — süre işlemiyor, puan yok.</b><div class="muted">Aşağıdaki soruyu oku, cevabı veren cümleye dokun.</div></div><div class="card"><b>${it.q}</b></div><div class="card ${NAZIM.includes(m.tur)?"poem":""} txt" id="mt">${sentHTML(m.sent)}</div><div id="pf"></div>`;
  $("#geri").onclick=()=>metin(m.id);
  app.querySelectorAll(".sent").forEach(e=>e.onclick=()=>{const k=+e.dataset.i;
   if(it.a.includes(k)){e.classList.add("ok");$("#pf").innerHTML=`<div class="fb good"><b>Tam böyle! 👏</b> Gerçek turda aynısını süreyle yapacaksın. Soru değiştikçe metin aynı kalır, sen yeni cümleyi bulursun.</div><div class="row"><button class="btn gold" id="go2">⏱️ Süreyi başlat (60 sn)</button></div>`;app.querySelectorAll(".sent").forEach(x=>x.onclick=null);$("#go2").onclick=start;window.scrollTo(0,document.body.scrollHeight)}
   else{e.classList.add("no");setTimeout(()=>e.classList.remove("no"),500);$("#pf").innerHTML=`<div class="fb bad">Bu cümle değil. Soruda ne isteniyorsa onu söyleyen cümleyi ara, tekrar dene.</div>`}})}
 function start(){
  function draw(){
   if(i>=items.length){return fin()}
   app.innerHTML=ust(m,o,`<span class="torba" id="tm">⏱️ ${tl}</span>`)+`<div class="card"><div class="muted">Soru ${i+1}/${items.length} · Puan: ${pt}</div><b>${items[i].q}</b></div><div class="card ${NAZIM.includes(m.tur)?"poem":""} txt" id="mt">${sentHTML(m.sent)}</div><div class="row"><button class="btn ghost" id="pas">Pas →</button></div>`;
   $("#geri").onclick=()=>{clearInterval(iv);metin(m.id)};
   app.querySelectorAll(".sent").forEach(e=>e.onclick=()=>{
    if(locked||ended)return;const k=+e.dataset.i;
    if(items[i].a.includes(k)){locked=true;e.classList.add("ok");pt+=10;S.streak++;hud();setTimeout(()=>{locked=false;i++;draw()},350)}
    else{e.classList.add("no");S.streak=0;hud();setTimeout(()=>e.classList.remove("no"),400)}});
   $("#pas").onclick=()=>{if(locked||ended)return;i++;draw()};
  }
  iv=setInterval(()=>{tl--;const e=$("#tm");if(!e){clearInterval(iv);return}e.textContent="⏱️ "+Math.max(tl,0);if(tl<=0){clearInterval(iv);fin()}},1000);
  draw();
 }
 function fin(){if(ended)return;ended=true;clearInterval(iv);metinBit(m,o,dkey(m,o.k),pt,max,`<p>${tl>0?"Hepsini "+(60-tl)+" saniyede bitirdin!":"Süre doldu."}</p>`)}
}

/* ---- Dava Dosyası ---- */
function gDava(m,o){
 const [istem,cr]=m.kisa[0];const evid=new Set([].concat(...m.ded.map(x=>x[1]),...m.kanit.map(x=>x[1])));
 const sel=new Set();
 app.innerHTML=ust(m,o)+`<div class="card"><b>📁 Dava: ${m.baslik}</b><div class="muted">Önce kanıtlarını işaretle, sonra yorumunu yaz. Sonunda indirilebilir bir Dedektif Raporu hazırlanır.</div></div>
 <div class="card"><b>1. Kanıt topla</b> <span class="muted">(en az 1 cümle işaretle)</span><div class="${NAZIM.includes(m.tur)?"poem ":""}txt" id="mt">${sentHTML(m.sent)}</div></div>
 <div class="card"><b>2. Dava sorusu</b><p>${istem}</p><div class="muted" style="margin:6px 0 4px"><b>Yazmakta zorlanırsan:</b> aşağıdaki parçalara dokun, cümlen kurulsun; sonra kendi sözcüklerinle düzelt.</div><div class="kcs" id="yy">${["Bence …","Çünkü …","Bunun kanıtı: “…”","Bu yüzden …"].map((x,i)=>`<span class="kc" data-p="${i}">${x}</span>`).join("")}<span class="kc" data-p="k">📌 İşaretlediğim kanıtı ekle</span>${cr.map((c,i)=>`<span class="kc" data-c="${i}">💡 ${eh(c[0])}</span>`).join("")}</div><div class="defter"><textarea id="ta" rows="6" placeholder="Yorumunu yaz ya da yukarıdaki parçalara dokun."></textarea></div><input id="ad" class="inp" placeholder="Dedektif adın (isteğe bağlı)" maxlength="30"></div>
 <div id="fb"></div><div class="row"><button class="btn gold" id="kon">📁 Raporu hazırla</button></div>`;
 $("#geri").onclick=()=>metin(m.id);
 app.querySelectorAll(".sent").forEach(e=>e.onclick=()=>{const i=+e.dataset.i;sel.has(i)?sel.delete(i):sel.add(i);e.classList.toggle("sel")});
  const add=t=>{const ta=$("#ta");ta.value=(ta.value&&!/\s$/.test(ta.value)?ta.value+" ":ta.value)+t;ta.focus()};
 app.querySelectorAll("#yy .kc").forEach(e=>e.onclick=()=>{
  if(e.dataset.p==="k"){const i=[...sel].sort((x,y)=>x-y)[0];if(i===undefined){$("#fb").innerHTML=`<div class="fb bad">Önce metinden bir kanıt cümlesi işaretle.</div>`;return}add("Metinde “"+m.sent[i].replace(/\s+/g," ").trim().replace(/^[“"]+|[”"]+$/g,"")+"” denmesi,");return}
  if(e.dataset.c!==undefined){const c=cr[+e.dataset.c];add("Bence "+c[0].toLocaleLowerCase("tr")+" açısından "+c[1][0]+" öne çıkıyor, çünkü …");return}
  add(["Bence …","Çünkü …","Bunun kanıtı: “…”","Bu yüzden …"][+e.dataset.p]);e.classList.add("usta")});
 $("#kon").onclick=()=>{
  const raw=$("#ta").value.trim(),v=tr(raw);
  if(!sel.size){$("#fb").innerHTML=`<div class="fb bad">Önce en az bir kanıt cümlesi işaretle.</div>`;return}
  if(raw.split(/\s+/).length<8){$("#fb").innerHTML=`<div class="fb bad">Yorumun biraz daha uzun olsun (en az 2 cümle).</div>`;return}
  const r=cr.map(c=>({l:c[0],ok:c[1].some(w=>v.includes(tr(w)))}));const n=r.filter(x=>x.ok).length;
  const evOk=[...sel].some(i=>evid.has(i));const pt=n*10+(evOk?10:0);
  rapor(m,o,{sel:[...sel].sort((a,b)=>a-b),yorum:raw,ad:$("#ad").value.trim(),r,evOk,pt});
 };
}
function wrapText(ctx,text,w){const out=[];text.split(/\n/).forEach(par=>{let line="";par.split(/\s+/).forEach(wd=>{const t=line?line+" "+wd:wd;if(ctx.measureText(t).width>w&&line){out.push(line);line=wd}else line=t});out.push(line)});return out}
function rapor(m,o,d){
 const TH=TEMALAR_THEME[S.sinif]||TEMALAR_THEME[9];
 const W=1000,P=60,cw=W-2*P;const c=document.createElement("canvas");c.width=W;c.height=3000;let x=c.getContext("2d");
 const body=()=>{
  x.font="30px Georgia,serif";
  const ev=d.sel.map(i=>wrapText(x,(i+1)+". "+m.sent[i],cw-40));
  x.font="32px Georgia,serif";const yl=wrapText(x,d.yorum,cw-40);
  return {ev,yl};
 };
 const {ev,yl}=body();
 let H=P+170+60+60;ev.forEach(l=>H+=l.length*42+14);H+=70+yl.length*46+60+130+P;
 c.height=H;x=c.getContext("2d");
 x.fillStyle=TH.cream;x.fillRect(0,0,W,H);x.strokeStyle=TH.navy;x.lineWidth=10;x.strokeRect(14,14,W-28,H-28);x.strokeStyle=TH.gold;x.lineWidth=3;x.strokeRect(30,30,W-60,H-60);
 x.fillStyle=TH.navy;x.fillRect(30,30,W-60,170);
 x.fillStyle="#fff";x.font="bold 54px Georgia,serif";x.fillText("DEDEKTİF RAPORU",P+130,105);
 x.fillStyle=TH.gold;x.font="28px Georgia,serif";x.fillText(d.ad?("Dedektif: "+d.ad):"Metin Dedektifi",P+130,152);
 let y=P+170+50;
 x.fillStyle=TH.navy;x.font="bold 38px Georgia,serif";wrapText(x,"Dava: "+m.baslik,cw).forEach(l=>{x.fillText(l,P,y);y+=46});
 x.fillStyle=TH.gold;x.font="bold 28px Georgia,serif";x.fillText("🔍 Kanıtlarım",P,y+10);y+=50;
 x.fillStyle="#222";x.font="30px Georgia,serif";
 ev.forEach(ls=>{x.fillStyle=TH.gold;x.fillRect(P,y-28,6,ls.length*42);x.fillStyle="#222";ls.forEach(l=>{x.fillText(l,P+22,y);y+=42});y+=14});
 y+=30;x.fillStyle=TH.gold;x.font="bold 28px Georgia,serif";x.fillText("✍️ Yorumum",P,y);y+=46;
 x.fillStyle="#222";x.font="32px Georgia,serif";yl.forEach(l=>{x.fillText(l,P+20,y);y+=46});
 y+=40;x.fillStyle="#666";x.font="italic 24px Georgia,serif";x.fillText("Metin Dedektifi · "+S.sinif+". Sınıf · "+new Date().toLocaleDateString("tr-TR"),P,y);
 x.fillText("Hazırlayan: Mahmut Kaymak",P,y+34);
 if(d.noIcon)show();else{const img=new Image();img.onload=()=>{x.drawImage(img,P-6,48,130,130);show()};img.onerror=show;img.src="icon192.png"}
 function show(){
  let url="";try{url=c.toDataURL("image/png")}catch(e){}
  if(!url&&!d.noIcon){d.noIcon=true;return rapor(m,o,d)}
  award(dkey(m,o.k),d.pt);S.streak+=d.r.filter(z=>z.ok).length>=2?1:0;hud();
  app.innerHTML=ust(m,o)+`<div class="fb ${d.r.filter(z=>z.ok).length>=2?"good":"bad"}"><b>${d.pt}/40 puan</b>${d.r.map(z=>`<div class="crit ${z.ok?"y":"n"}">${z.ok?"✔":"✘"} ${z.l}</div>`).join("")}<div class="crit ${d.evOk?"y":"n"}">${d.evOk?"✔":"✘"} Kanıt cümlesi metindeki asıl kanıtlarla örtüşüyor</div><div class="muted">Denetim anahtar kavramlara bakar; yorumunun kalitesini öğretmenin değerlendirir.</div></div>
  <div class="card"><b>Dedektif Raporun</b>${url?`<img src="${url}" alt="Dedektif Raporu" style="width:100%;border-radius:8px;margin-top:8px"><div class="muted">Kaydetmek için resme uzun bas ya da butona dokun.</div>`:"<div class='muted'>Rapor görseli bu cihazda oluşturulamadı.</div>"}</div>
  <div class="row">${url?`<a class="btn gold" download="dedektif-raporu.png" href="${url}">⬇️ Raporu indir</a>`:""}<button class="btn" id="ilr">Sıradaki etkinlik →</button><button class="btn ghost" id="don">Metne dön</button></div>`;
  $("#geri").onclick=()=>metin(m.id);$("#ilr").onclick=sonraki(m,o);$("#don").onclick=()=>metin(m.id);toTop();
 }
}

/* ---- Eşleştirme Atölyesi (Maarif) ---- */
function gHafiza(){
 const pool=KARTLAR.filter(k=>kartVar(k)&&k.ornek);const N=Math.min(6,pool.length);
 const pick=shuf(pool).slice(0,N);
 const cut=s=>{s=s.replace(/\s+/g," ");return s.length>100?s.slice(0,97)+"…":s};
 const cards=shuf(pick.flatMap(k=>[{p:k.id,t:`<span style="font-size:22px">${k.ikon}</span><br><b>${k.baslik}</b>`,a:1},{p:k.id,t:cut(k.ornek),a:0}]));
 let open=[],matched=new Set(),moves=0,lock=false;
 function draw(){
  let h=`<button class="btn ghost" id="geri">← Maarif</button><div class="sahne s-hafiza"><span style="font-size:22px">🎴</span>Eşleştirme Atölyesi<span class="torba">Hamle ${moves}</span></div><div class="card"><div class="muted">Kavram kartını, ona uyan örnekle eşleştir. İki karta dokun; eşleşirse açık kalır.</div></div><div class="hgrid">`;
  cards.forEach((c,i)=>{const on=open.includes(i)||matched.has(c.p);h+=`<div class="hcard ${on?"on":""} ${matched.has(c.p)?"eş":""} ${c.a?"kv":"or"}" data-i="${i}">${on?c.t:"❓"}</div>`});
  h+=`</div>`;app.innerHTML=h;$("#geri").onclick=maarif;
  app.querySelectorAll(".hcard").forEach(e=>e.onclick=()=>tap(+e.dataset.i));
 }
 function tap(i){
  if(lock||open.includes(i)||matched.has(cards[i].p))return;
  open.push(i);draw();
  if(open.length===2){moves++;const [a,b]=open;
   if(cards[a].p===cards[b].p&&cards[a].a!==cards[b].a){matched.add(cards[a].p);open=[];S.streak++;hud();setTimeout(()=>{if(matched.size===N)fin();else draw()},300)}
   else{lock=true;S.streak=0;hud();setTimeout(()=>{open=[];lock=false;draw()},1000)}}
 }
 function fin(){
  const pt=Math.max(N*3,N*10-Math.max(0,moves-N)*2),max=N*10;award("h|"+S.sinif,pt);
  bitis({pt,max,extra:`<p>${moves} hamlede tamamladın.</p>`,back:maarif,backLabel:"Maarif'e dön",again:gHafiza});
 }
 draw();toTop();
}
