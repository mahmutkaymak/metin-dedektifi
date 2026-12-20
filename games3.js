"use strict";
/* ===== SINIFA ÖZEL OYUNLAR ===== */
const LAMP3=`<div class="lamps" id="lamps"><span>💡</span><span>💡</span><span>💡</span><span>💡</span></div>`;
const words=s=>tr(s).replace(/[^a-zçğıöşü0-9\s]/g," ").split(/\s+/).filter(Boolean);
const clean=w=>tr(w).replace(/[^a-zçğıöşü0-9]/g,"");
const has1=t=>/(^|\s)(ben|bana|beni|benim|benden|biz|bize|bizi|bizim)(\s|[.,!?;:]|$)/.test(tr(t));
function lampsShow(r,n){document.querySelectorAll("#lamps span").forEach((e,k)=>{if(k<n)e.classList.add("on")});return r.map(x=>`<div class="crit ${x.ok?"y":"n"}">${x.ok?"✔":"✘"} ${x.l}</div>`).join("")}

/* ---- ortak sıralama oyunu (Zincir, Mimar) ---- */
function siraGame(m,o,cfg){
 const S_=cfg.steps,max=S_.length*10;let i=0,pt=0;
 function step(){
  const st=S_[i],n=st.cards.length;let pool=shuf(st.cards.map((c,k)=>k));if(pool.join()===pool.slice().sort().join())pool=pool.reverse();
  let placed=[],tries=0,fin=false,res=[],fb="";
  function draw(){
   let h=ust(m,o,`<span class="torba">${i+1}/${S_.length}</span>`)+`<div class="card"><b>${cfg.title}</b><div class="muted">${cfg.hint}</div><div class="muted" style="margin-top:4px">👆 Alttaki kartlara <b>sırayla</b> dokun; her kart bir sonraki boş kutuya yerleşir. Yanlış koyduysan kutuya dokunup geri al, sonra <b>Kontrol et</b>’e bas.</div></div>`;
   if(st.intro)h+=`<div class="card" style="background:#f6f1e3"><i>${st.intro}</i></div>`;
   for(let k=0;k<n;k++){const v=placed[k];const c=res.length?(res[k]?"ok":"no"):"";h+=`<div class="slot ${v!==undefined?"dolu":""} ${c}" data-k="${k}"><span class="no">${k+1}</span>${v!==undefined?st.cards[v]:`<i class='muted'>${cfg.slots?cfg.slots[k]:"…"}</i>`}</div>`}
   h+=`<div class="muted" style="margin-top:8px">Kartlar:</div>`+pool.filter(k=>!placed.includes(k)).map(k=>`<button class="opt" data-i="${k}" ${fin?"disabled":""}>${st.cards[k]}</button>`).join("");
   h+=`<div id="fb">${fb}</div><div class="row" style="margin-top:8px">${fin?`<button class="btn gold" id="ilr">${i<S_.length-1?"Sonraki":"Bitir"}</button>`:`<button class="btn" id="kon" ${placed.length<n?"disabled":""}>Kontrol et</button>`}</div>`;
   app.innerHTML=h;$("#geri").onclick=()=>metin(m.id);
   app.querySelectorAll(".opt[data-i]").forEach(b=>b.onclick=()=>{if(fin)return;placed.push(+b.dataset.i);res=[];fb="";draw()});
   app.querySelectorAll(".slot[data-k]").forEach(b=>b.onclick=()=>{if(fin)return;const k=+b.dataset.k;if(placed[k]!==undefined){placed.splice(k,1);res=[];fb="";draw()}});
   if(fin)$("#ilr").onclick=()=>{i++;if(i>=S_.length)metinBit(m,o,dkey(m,o.k),pt,max);else step()};else $("#kon").onclick=check;
  }
  function check(){
   tries++;res=placed.map((v,k)=>v===k);const ok=res.every(Boolean);
   if(ok){const p=tries===1?10:5;pt+=p;S.streak++;hud();fin=true;fb=`<div class="fb good">✔ Doğru sıra! +${p} puan${st.after?"<br>"+st.after:""}</div>`}
   else{S.streak=0;hud();if(tries>=2){fin=true;placed=st.cards.map((c,k)=>k);res=placed.map(()=>true);fb=`<div class="fb bad">Doğru sıra gösterildi.${st.after?"<br>"+st.after:""}</div>`}else fb=`<div class="fb bad">Henüz değil. Yeşil olanlar yerinde; kırmızıları geri alıp yeniden dene.</div>`}
   draw();
  }
  draw();
 }
 step();
}
/* 10: Neden-Sonuç Zinciri */
function gZincir(m,o){
 siraGame(m,o,{title:"Halkaları sırala: gözlemden yargıya.",hint:"Önce metinde görülen şey, sonra ondan çıkan anlam, en sonda genel yargı gelir.",slots:["Metinde ne görüyorum?","Bundan ne anlıyorum?","Genel olarak ne söylenebilir?"],
  steps:m.mer.map(s=>({cards:[s[0][0],s[1][0],s[2][0]],after:"Zincir: gözlem → çıkarım → yorum."}))});
}
/* 10: Paragraf Mimarı */
function gMimar(m,o){
 siraGame(m,o,{title:"Analiz paragrafını kur.",hint:"Metne gönderme → çıkarım → gerekçe → genel yorum. Cümle parçalarını bu sırayla diz.",slots:["Metne gönderme","Çıkarım","Gerekçe (çünkü…)","Genel yorum"],
  steps:m.yap.map((y,i)=>{const yo=m.mer[i%m.mer.length][2][0];return{cards:[y[0][0],y[1][0],y[2][0],yo],after:"Gönderme + çıkarım + gerekçe + yorum = tam bir analiz paragrafı."}})});
}

/* ---- 9: Sözcük Avcısı ---- */
function gSozcuk(m,o){
 const stems=[...new Set(m.kisa.flatMap(k=>k[1][0][1]).map(clean).filter(s=>s.length>=3))];
 const sents=m.sent.map(s=>s.split(/\s+/)),tg=new Set();let id=0;const map=[];
 sents.forEach((ws,si)=>ws.forEach(w=>{const c=clean(w);map.push({si,w,c,id});if(c.length>=3&&stems.some(s=>c.startsWith(s)||c.includes(s)))tg.add(id);id++}));
 const T=tg.size,max=T*5+10;let sel=new Set();
 function draw(done,fb){
  let h=ust(m,o)+`<div class="card"><b>🔍 Sözcük Avcısı: metnin kilit sözcüklerini bul</b><div style="text-align:left;line-height:1.5;margin-top:6px"><b>Kilit sözcük nedir?</b> Metinden çıkarırsan anlamı bozulan, metnin asıl konusunu taşıyan sözcüktür (ad, fiil ya da önemli bir sıfat; “ve, ama, bir” gibi sözcükler değil).<br><i>Örnek:</i> “Çocuk, kırık oyuncağını sessizce toparladı.” → kilit sözcükler: <b>kırık, oyuncak, sessizce</b>.<br><br><b>Ne yapacaksın?</b><br>1️⃣ Metni oku. 2️⃣ Kilit sandığın sözcüklere <b>dokun</b> (renkleri değişir; yanlışsa tekrar dokunup kaldır). Yaklaşık <b>${T}</b> sözcük saklı. 3️⃣ <b>Kontrol et</b>’e bas; bulduklarını göreceksin. 4️⃣ Sonra bu sözcüklerden biriyle <b>kendi cümleni</b> yazarsın.</div><div class="toks ${NAZIM.includes(m.tur)?"poem":""}">`;
  let cur=-1;map.forEach(x=>{if(x.si!==cur){if(cur>=0)h+="<br>";cur=x.si}h+=`<span class="tok ${sel.has(x.id)?"sel":""} ${done&&tg.has(x.id)?"hit":""}" data-i="${x.id}">${esc(x.w)}</span> `});
  h+=`</div></div>${done?"":`<div class="row"><button class="btn" id="kon">Kontrol et</button></div>`}<div id="fb">${fb||""}</div>`;
  app.innerHTML=h;$("#geri").onclick=()=>metin(m.id);
  if(!done){app.querySelectorAll(".tok").forEach(e=>e.onclick=()=>{const i=+e.dataset.i;sel.has(i)?sel.delete(i):sel.add(i);e.classList.toggle("sel")});$("#kon").onclick=check}
 }
 function check(){
  const found=[...sel].filter(i=>tg.has(i)).length,wrong=sel.size-found,p=Math.max(0,found*5-wrong*2);
  S.streak+=found>=T/2?1:0;if(found<T/2)S.streak=0;hud();
  sel=new Set([...sel]);draw(true,`<div class="fb ${found>=T/2?"good":"bad"}"><b>${found}/${T} kilit sözcük bulundu${wrong?` · ${wrong} yanlış işaret`:""}</b> (+${p} puan)<div class="muted">Altın renkli olanlar kilit sözcüklerdi.</div></div><div class="card"><b>Şimdi sıra sende:</b> Bu sözcüklerden en az birini kullanarak metnin anlamını bir cümleyle yaz.<div class="defter"><textarea id="ta" rows="3" placeholder="Bir cümle yaz..."></textarea></div><div id="fb2"></div><div class="row"><button class="btn gold" id="son">Bitir</button></div></div>`);
  $("#son").onclick=()=>{const v=tr($("#ta").value);if(v.trim().split(/\s+/).length<5){$("#fb2").innerHTML=`<div class="fb bad">En az 5 sözcüklük bir cümle yaz.</div>`;return}
   const ok=map.some(x=>tg.has(x.id)&&x.c.length>=3&&v.includes(x.c.slice(0,Math.max(3,x.c.length-2))));
   metinBit(m,o,dkey(m,o.k),p+(ok?10:4),max,ok?"<p>Cümlen kilit sözcük içeriyor. 👏</p>":"<p>Cümlende kilit sözcüklerden birini kullanmaya çalış.</p>");};
 }
 draw(false);
}

/* ---- 10: Anlatıcı Değiştir ---- */
function gAnlatici(m,o){
 const part=m.sent.slice(0,Math.min(3,m.sent.length)),orig=part.join(" "),first=has1(orig)||/[ıiuü]m\b/.test(tr(orig).replace(/[.,]/g,""))&&false;
 const to=first?"3. kişi (dışarıdan bakan) anlatıcı":"1. kişi (olayın içinden konuşan) anlatıcı";
 app.innerHTML=ust(m,o)+`<div class="card"><b>Anlatıcıyı değiştir</b><div class="muted">Aşağıdaki bölümü <b>${to}</b> ağzıyla yeniden yaz. Anlam aynı kalsın, bakış değişsin.</div></div><div class="card ${NAZIM.includes(m.tur)?"poem":""} txt">${part.map(s=>esc(s)).join("<br>")}</div><div class="defter"><textarea id="ta" rows="5" placeholder="Yeni anlatımı yaz..."></textarea></div><div class="card"><b>Bakış açısı değişince ne değişti?</b><div class="defter"><textarea id="tb" rows="2" placeholder="1–2 cümleyle açıkla..."></textarea></div></div>${LAMP3}<div id="fb"></div><div class="row"><button class="btn" id="kon">Denetle</button></div>`;
 $("#geri").onclick=()=>metin(m.id);
 $("#kon").onclick=()=>{
  const a=$("#ta").value,b=$("#tb").value,va=tr(a),vb=tr(b);
  if(va.trim().split(/\s+/).length<8||vb.trim().split(/\s+/).length<5){$("#fb").innerHTML=`<div class="fb bad">İki kutuyu da biraz daha uzun doldur.</div>`;return}
  const kw=[...new Set(words(orig).filter(w=>w.length>=5))],hit=kw.filter(w=>va.includes(w.slice(0,w.length-1))).length;
  const r=[{l:"Yeni anlatım yeterince geliştirilmiş",ok:va.trim().split(/\s+/).length>=12},
   {l:first?"Birinci kişi söylemi (ben/biz) bırakılmış":"Birinci kişi söylemi (ben/biz) kullanılmış",ok:first?!has1(a):has1(a)||/(ım|im|um|üm)\b/.test(va)},
   {l:"Metnin anlamı korunmuş (ortak sözcükler)",ok:hit>=2},
   {l:"Değişimin açıklaması yapılmış (anlatıcı/bakış/dil…)",ok:/(anlatıcı|bakış|kişi|ağız|ben|o |dışarı|içer|duygu|uzak|yakın)/.test(vb)}];
  const n=r.filter(x=>x.ok).length,p=n*10;n>=3?S.streak++:(S.streak=0);hud();
  $("#fb").innerHTML=`<div class="fb ${n>=3?"good":"bad"}"><b>${n}/4 ölçüt (+${p} puan)</b>${lampsShow(r,n)}<div class="muted">Bu denetim ipuçlarına bakar; yazının kalitesini öğretmenin değerlendirir.</div></div>`;
  $("#kon").disabled=true;
  const bt=document.createElement("button");bt.className="btn gold";bt.textContent="Bitir";bt.onclick=()=>metinBit(m,o,dkey(m,o.k),p,40);document.querySelector(".row").appendChild(bt);
 };
}

/* ---- 11: Çürüt ve Savun ---- */
function gCurut(m,o){
 let i=0,pt=0;const L=m.yalan.length,max=L*30;
 function item(){
  const [opts,why]=m.yalan[i];let sel=new Set();
  app.innerHTML=ust(m,o,`<span class="torba">${i+1}/${L}</span>`)+`<div class="card"><div class="muted">İddia (yanlış!)</div><b>“${opts[0]}”</b></div><div class="card"><div class="muted">1) Çürütecek kanıt cümlesini/cümlelerini işaretle:</div><div class="${NAZIM.includes(m.tur)?"poem ":""}txt" id="mt">${sentHTML(m.sent)}</div></div><div class="card"><b>2) İddiayı kanıtınla çürüt:</b><div class="defter"><textarea id="ta" rows="4" placeholder="“Oysa metinde… çünkü…”"></textarea></div></div>${LAMP3.replace("<span>💡</span>","").replace(/(<span>💡<\/span>){0}/,"")}<div id="fb"></div><div class="row"><button class="btn" id="kon">Denetle</button></div>`;
  $("#geri").onclick=()=>metin(m.id);
  app.querySelectorAll(".sent").forEach(e=>e.onclick=()=>{const k=+e.dataset.i;sel.has(k)?sel.delete(k):sel.add(k);e.classList.toggle("sel")});
  $("#kon").onclick=()=>{
   const a=$("#ta").value,v=tr(a);
   if(!sel.size){$("#fb").innerHTML=`<div class="fb bad">Önce kanıt cümlesi işaretle.</div>`;return}
   if(v.trim().split(/\s+/).length<8){$("#fb").innerHTML=`<div class="fb bad">Çürütmen biraz daha uzun olsun.</div>`;return}
   const kw=[...new Set(words(why).filter(w=>w.length>=5))],hit=kw.filter(w=>v.includes(w.slice(0,Math.max(4,w.length-2)))).length;
   const r=[{l:"Kanıt cümlesi işaretlendi",ok:true},{l:"Çürütme dili kullanıldı (oysa, ancak, metinde, çünkü…)",ok:/(oysa|ancak|fakat|halbuki|metinde|metne göre|çünkü|aksine|değil)/.test(v)},{l:"Metindeki asıl bilgiye değinildi",ok:hit>=2}];
   const n=r.filter(x=>x.ok).length,p=n*10;pt+=p;n>=2?S.streak++:(S.streak=0);hud();
   document.querySelectorAll("#lamps span").forEach((e,k)=>{if(k<n)e.classList.add("on")});
   $("#fb").innerHTML=`<div class="fb ${n>=2?"good":"bad"}"><b>${n}/3 ölçüt (+${p} puan)</b>${r.map(x=>`<div class="crit ${x.ok?"y":"n"}">${x.ok?"✔":"✘"} ${x.l}</div>`).join("")}<div class="muted">Örnek çürütme: <i>${why}</i></div></div><div class="row" style="margin-top:8px"><button class="btn gold" id="ilr">${i<L-1?"Sonraki":"Bitir"}</button></div>`;
   $("#kon").disabled=true;$("#ilr").onclick=()=>{i++;if(i>=L)metinBit(m,o,dkey(m,o.k),pt,max);else item()};
  };
 }
 item();
}

/* ---- 11: Üslup Dedektifi ---- */
function gUslup(m,o){
 const ss=m.sent,wc=ss.map(s=>s.split(/\s+/).length),avg=(wc.reduce((a,b)=>a+b,0)/ss.length).toFixed(1),txt=ss.join(" ");
 const ex=(txt.match(/!/g)||[]).length,qu=(txt.match(/\?/g)||[]).length,fp=(tr(txt).match(/\b(ben|bana|beni|benim|biz|bize|bizim)\b/g)||[]).length;
 const freq={};words(txt).filter(w=>w.length>=4).forEach(w=>freq[w]=(freq[w]||0)+1);const rep=Object.entries(freq).filter(e=>e[1]>1).map(e=>e[0]);
 const chips=["Sade ve açık","Süslü, söz sanatlı","Duygusal","Coşkulu","Resmî, ağırbaşlı","Samimi, konuşma diline yakın"];
 const sug=new Set();if(avg<7)sug.add(0);if(+avg>=9)sug.add(1);if(NAZIM.includes(m.tur)||rep.length>=2)sug.add(1);if(ex)sug.add(3);if(fp)sug.add(5);if(["Dilekçe","Tezkire","Sözlük","Orhun Abideleri","Biyografi"].includes(m.tur))sug.add(4);if(["Mektup","Anı","Tiyatro"].includes(m.tur))sug.add(5);if(!sug.size)sug.add(0);
 const pick=new Set();
 app.innerHTML=ust(m,o)+`<div class="card ${NAZIM.includes(m.tur)?"poem":""} txt">${sentHTML(ss)}</div><div class="card"><b>🔎 İpucu panosu</b><table class="pano"><tr><td>Cümle sayısı</td><td>${ss.length}</td></tr><tr><td>Cümle başına sözcük</td><td>${avg}</td></tr><tr><td>Ünlem / soru</td><td>${ex} / ${qu}</td></tr><tr><td>1. kişi sözcüğü</td><td>${fp}</td></tr><tr><td>Tekrarlanan sözcük</td><td>${rep.length?rep.slice(0,4).join(", "):"yok"}</td></tr></table></div><div class="card"><b>Üslubu nasıl niteler­sin?</b> <span class="muted">(en fazla 2)</span><div class="chips">${chips.map((c,i)=>`<span class="chip" data-i="${i}">${c}</span>`).join("")}</div></div><div class="card"><b>Gerekçen:</b> Panodaki bir ipucuna ve metinden bir sözcüğe dayanarak yaz.<div class="defter"><textarea id="ta" rows="4" placeholder="Bence üslup … çünkü …"></textarea></div></div>${LAMP3}<div id="fb"></div><div class="row"><button class="btn" id="kon">Denetle</button></div>`;
 $("#geri").onclick=()=>metin(m.id);
 app.querySelectorAll(".chip").forEach(e=>e.onclick=()=>{const i=+e.dataset.i;if(pick.has(i))pick.delete(i);else if(pick.size<2)pick.add(i);e.classList.toggle("sel",pick.has(i))});
 $("#kon").onclick=()=>{
  const a=$("#ta").value,v=tr(a);
  if(!pick.size){$("#fb").innerHTML=`<div class="fb bad">En az bir nitelik seç.</div>`;return}
  if(v.trim().split(/\s+/).length<8){$("#fb").innerHTML=`<div class="fb bad">Gerekçeni biraz uzat.</div>`;return}
  const kw=[...new Set(words(txt).filter(w=>w.length>=5))];
  const r=[{l:"Seçtiğin nitelik ipuçlarıyla örtüşüyor",ok:[...pick].some(i=>sug.has(i))},{l:"Panodaki bir ölçüte değinildi (kısa/uzun cümle, ünlem, tekrar, ben…)",ok:/(kısa|uzun|cümle|ünlem|soru|tekrar|ben|biz|sözcük|dize)/.test(v)},{l:"Metinden bir sözcük/ifade kullanıldı",ok:kw.some(w=>v.includes(w.slice(0,w.length-1)))},{l:"Gerekçelendirme yapıldı (çünkü, bu yüzden…)",ok:/(çünkü|bu yüzden|dolayısıyla|nedeniyle|bu nedenle)/.test(v)}];
  const n=r.filter(x=>x.ok).length,p=n*10;n>=3?S.streak++:(S.streak=0);hud();
  $("#fb").innerHTML=`<div class="fb ${n>=3?"good":"bad"}"><b>${n}/4 ölçüt (+${p} puan)</b>${lampsShow(r,n)}<div class="muted">İpuçlarına göre öne çıkanlar: <b>${[...sug].map(i=>chips[i]).join(" · ")}</b>. Üslup yorumu tek doğrulu değildir; kanıta dayanması önemlidir.</div></div>`;
  $("#kon").disabled=true;const bt=document.createElement("button");bt.className="btn gold";bt.textContent="Bitir";bt.onclick=()=>metinBit(m,o,dkey(m,o.k),p,40);document.querySelector(".row").appendChild(bt);
 };
}

/* ---- 11: İki Metin Karşılaştır ---- */
function gKars(m,o){
 const sib=metinler().filter(x=>x.tema===m.tema&&x.id!==m.id),b=sib.find(x=>x.id>m.id)||sib[0];
 if(!b){metinBit(m,o,dkey(m,o.k),0,0);return}
 const ttl=x=>words(x.baslik).filter(w=>w.length>=4),prev=x=>x.sent.slice(0,3).map(esc).join("<br>");
 app.innerHTML=ust(m,o)+`<div class="card"><b>A) ${m.baslik}</b> <span class="muted">${m.tur}</span><div class="txt">${prev(m)}</div></div><div class="card"><b>B) ${b.baslik}</b> <span class="muted">${b.tur}</span><div class="txt">${prev(b)}</div></div><div class="card"><b>Benzerlikleri:</b> <span class="muted">A ve B hangi noktada ortaklaşıyor?</span><div class="defter"><textarea id="ta" rows="3" placeholder="Her ikisinde de…"></textarea></div><b>Farkları:</b> <span class="muted">Nerede ayrışıyorlar?</span><div class="defter"><textarea id="tb" rows="3" placeholder="A…, oysa B…"></textarea></div></div>${LAMP3}<div id="fb"></div><div class="row"><button class="btn" id="kon">Denetle</button></div>`;
 $("#geri").onclick=()=>metin(m.id);
 $("#kon").onclick=()=>{
  const va=tr($("#ta").value),vb=tr($("#tb").value),vv=va+" "+vb;
  if(va.trim().split(/\s+/).length<6||vb.trim().split(/\s+/).length<6){$("#fb").innerHTML=`<div class="fb bad">İki kutuyu da doldur (en az 6 sözcük).</div>`;return}
  const ka=[...ttl(m),...words(m.sent.join(" ")).filter(w=>w.length>=6)],kb=[...ttl(b),...words(b.sent.join(" ")).filter(w=>w.length>=6)];
  const r=[{l:"A metnine değinildi",ok:ka.some(w=>vv.includes(w.slice(0,Math.max(4,w.length-2))))||/\ba\b/.test(vv)},{l:"B metnine değinildi",ok:kb.some(w=>vv.includes(w.slice(0,Math.max(4,w.length-2))))||/\bb\b/.test(vv)},{l:"Benzerlik dili (ortak, benzer, aynı, her ikisi…)",ok:/(ortak|benzer|aynı|her ikisi|ikisi de|hem|da\b)/.test(va)},{l:"Fark dili (oysa, ise, farklı, buna karşılık…)",ok:/(oysa|\bise\b|farklı|buna karşılık|ancak|fakat|ayrılır|değil)/.test(vb)}];
  const n=r.filter(x=>x.ok).length,p=n*10;n>=3?S.streak++:(S.streak=0);hud();
  $("#fb").innerHTML=`<div class="fb ${n>=3?"good":"bad"}"><b>${n}/4 ölçüt (+${p} puan)</b>${lampsShow(r,n)}<div class="muted">Karşılaştırma tek doğrulu değildir; öğretmenin yazını değerlendirir.</div></div>`;
  $("#kon").disabled=true;const bt=document.createElement("button");bt.className="btn gold";bt.textContent="Bitir";bt.onclick=()=>metinBit(m,o,dkey(m,o.k),p,40);document.querySelector(".row").appendChild(bt);
 };
}

/* ---- 11: Eleştiri Yazısı ---- */
function gElestiri(m,o){
 const [istem,cr]=m.kisa[m.kisa.length-1];
 app.innerHTML=ust(m,o)+`<div class="card ${NAZIM.includes(m.tur)?"poem":""} txt">${metinHTML(m)}</div><div class="card"><b>Dava:</b> ${istem}<div class="muted">Kısa bir eleştiri yaz: önce tanıt, sonra çözümle, en sonda değerlendir.</div></div><div class="card"><b>1) Tanıt</b> <span class="muted">(Metin ne anlatıyor/yapıyor? 1 cümle)</span><div class="defter"><textarea id="t1" rows="2"></textarea></div><b>2) Çözümle</b> <span class="muted">(Bir ayrıntıyı alıntıla, ne sağladığını açıkla)</span><div class="defter"><textarea id="t2" rows="3"></textarea></div><b>3) Değerlendir</b> <span class="muted">(Başarılı/etkili mi? Neden?)</span><div class="defter"><textarea id="t3" rows="2" placeholder="Bence… çünkü…"></textarea></div></div>${LAMP3}<div id="fb"></div><div class="row"><button class="btn" id="kon">Denetle</button></div>`;
 $("#geri").onclick=()=>metin(m.id);
 $("#kon").onclick=()=>{
  const a=$("#t1").value,b=$("#t2").value,c=$("#t3").value,L=x=>x.trim().split(/\s+/).filter(Boolean).length;
  if(L(a)<4||L(b)<6||L(c)<4){$("#fb").innerHTML=`<div class="fb bad">Üç bölümü de doldur (en az 4 / 6 / 4 sözcük).</div>`;return}
  const v=tr(a+" "+b+" "+c),r=cr.map(x=>({l:x[0],ok:x[1].some(w=>v.includes(tr(w)))}));
  r.push({l:"Değerlendirmede görüş bildirildi (bence, etkili, başarılı, eksik…)",ok:/(bence|etkili|başarılı|zayıf|eksik|güçlü|katılıyorum|başarı)/.test(tr(c))});
  const n=r.filter(x=>x.ok).length,p=n*10;n>=3?S.streak++:(S.streak=0);hud();
  $("#fb").innerHTML=`<div class="fb ${n>=3?"good":"bad"}"><b>${n}/4 ölçüt (+${p} puan)</b>${lampsShow(r,n)}<div class="muted">Yazını öğretmenin değerlendirir.</div></div><div class="card" style="margin-top:8px"><b>Eleştiri kartın</b><p><b>Tanıt:</b> ${esc(a)}</p><p><b>Çözümle:</b> ${esc(b)}</p><p><b>Değerlendir:</b> ${esc(c)}</p></div>`;
  $("#kon").disabled=true;const bt=document.createElement("button");bt.className="btn gold";bt.textContent="Bitir";bt.onclick=()=>metinBit(m,o,dkey(m,o.k),p,40);document.querySelector(".row").appendChild(bt);
 };
}

/* ---- 9: Kavram Çarkı (Maarif) ---- */
function gCark(){
 const pool=KARTLAR.filter(k=>kartVar(k)&&k.ornek);let n=0,pt=0;const R=6,max=R*10;
 function spin(){
  const k=shuf(pool)[0],kind=["Tanımla","Örnek ver","Uygula"][n%3];
  let q,model;
  if(kind==="Tanımla"){q=`“${k.baslik}” nedir? Kendi cümlenle anlat.`;model=k.bilgi.slice(0,2).join(" ")}
  else if(kind==="Örnek ver"){q=`“${k.baslik}” için kendi örneğini yaz.`;model=k.ornek}
  else{const s=k.sina.find(x=>!/hangisi|doğrudur/i.test(x[0]));if(s){q=s[0];model=s[1][0]+" — "+s[2]}else{q=`“${k.baslik}” bilgisini kullanan bir cümle kur.`;model=k.ornek}}
  app.innerHTML=`<button class="btn ghost" id="geri">← Maarif</button><div class="sahne s-cark"><span style="font-size:22px">🎡</span>Kavram Çarkı<span class="torba">${n+1}/${R}</span></div><div class="card" style="text-align:center"><div style="font-size:34px">${k.ikon}</div><b>${k.baslik}</b><div class="muted">Çarkın görevi: <b>${kind}</b></div></div><div class="card"><b>${q}</b><div class="defter"><textarea id="ta" rows="4" placeholder="Yaz..."></textarea></div></div><div id="fb"></div><div class="row"><button class="btn" id="goster">Örnek cevabı göster</button></div>`;
  $("#geri").onclick=maarif;
  $("#goster").onclick=()=>{
   if($("#ta").value.trim().split(/\s+/).filter(Boolean).length<3){$("#fb").innerHTML=`<div class="fb bad">Önce kendi cevabını yaz.</div>`;return}
   $("#fb").innerHTML=`<div class="fb good"><b>Örnek cevap:</b><br>${model}</div><div class="muted">Kendi cevabını karşılaştır:</div><div class="row"><button class="btn gold" id="ok">✔ Doğru yazdım</button><button class="btn ghost" id="eks">Eksiğim var</button></div>`;
   $("#goster").disabled=true;
   const nx=p=>{pt+=p;p>=10?S.streak++:(S.streak=0);hud();n++;if(n>=R){award("w|"+S.sinif,pt);bitis({pt,max,extra:"",back:maarif,backLabel:"Maarif'e dön",again:gCark})}else spin()};
   $("#ok").onclick=()=>nx(10);$("#eks").onclick=()=>nx(4);
  };
 }
 spin();toTop();
}
