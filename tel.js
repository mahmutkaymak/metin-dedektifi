"use strict";
/* ===== ÖĞRETMEN GERİ DÖNÜTÜ: süre, başarı, tamamlanma, sıralama, öğretmen paneli ===== */
S.prof=S.prof||null;S.tel=S.tel||{};S.tel.sure=S.tel.sure||{};S.tel.oyun=S.tel.oyun||{};
if(!S.tel.id){S.tel.id=(Date.now().toString(36)+Math.random().toString(36).slice(2,8));}
const CFG=()=>window.MD_CFG||{};
const gunAnahtar=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
let _lastKey=null,_dirty=false,_sonGonder=0,_sonYedek=0,_sonEtkin=Date.now();
(function(){const st=document.createElement("style");st.textContent=`
.pf{background:#fff;border-radius:14px;padding:12px;margin:10px 0;box-shadow:0 2px 8px rgba(0,0,0,.08)}
.pf input,.pf select{width:100%;padding:11px;font-size:16px;border-radius:10px;border:2px solid #d8d2c4;margin:4px 0 10px;box-sizing:border-box;background:#fff}
.pf label{font-size:13px;color:#555;font-weight:600}
.sir{display:flex;align-items:center;gap:8px;padding:9px 10px;border-radius:10px;margin:4px 0;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.07)}
.sir.ben{background:#fff3c4;border:2px solid var(--gold)}.sir .n{width:30px;text-align:center;font-weight:700;font-size:16px}.sir .ad{flex:1;min-width:0}.sir .ad small{display:block;color:#777}.sir .p{font-weight:700}
.tb{width:100%;border-collapse:collapse;font-size:13px}.tb th,.tb td{padding:6px 5px;border-bottom:1px solid #e6e1d6;text-align:center;white-space:nowrap}.tb td:first-child,.tb th:first-child{text-align:left;position:sticky;left:0;background:#fbf7ee}
.tbw{overflow-x:auto;background:#fff;border-radius:12px}.ozet{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0}.ozet div{background:#fff;border-radius:12px;padding:10px;text-align:center}.ozet b{display:block;font-size:22px;color:var(--navy)}
.pill{display:inline-block;padding:3px 9px;border-radius:10px;margin:2px;font-size:13px;background:#f4efe3}.pill.k{background:#fdeeee}
`;document.head.appendChild(st)})();

/* --- etkinlik takibi (yalnızca ekran açık ve kullanıcı etkinken süre) --- */
["pointerdown","keydown","touchstart","scroll"].forEach(e=>addEventListener(e,()=>{_sonEtkin=Date.now()},{passive:true}));
setInterval(()=>{if(document.hidden||Date.now()-_sonEtkin>45000)return;const g=gunAnahtar();S.tel.sure[g]=(S.tel.sure[g]||0)+5;_dirty=true;
 const k=Object.keys(S.tel.sure).sort();if(k.length>40)k.slice(0,k.length-40).forEach(x=>delete S.tel.sure[x]);
 if(S.tel.sure[g]%30===0)save();TEL.gonder(false)},5000);
addEventListener("visibilitychange",()=>{if(document.hidden){save();TEL.gonder(true)}});

/* award/bitis sarmalayıcıları: etkinlik başarı oranı */
const _award0=award;award=function(k,p){_lastKey=k;return _award0(k,p)};
const _bitis0=bitis;bitis=function(c){
 try{if(c&&typeof c.pt==="number"&&c.max){const k=_lastKey||"";let ad="Diğer";
  if(k.startsWith("m|")){const o=OYUNLAR.find(x=>x.k===k.split("|")[2]);ad=o?o.ad:"Metin etkinliği"}else if(k.startsWith("c|"))ad="Kart sınaması";else if(k.startsWith("w|"))ad="Yazarlık etkinliği";else if(k.startsWith("s|"))ad="Senaryo";
  TEL.kayit(ad,c.pt,c.max)}}catch(e){}
 _lastKey=null;return _bitis0(c)};

const TEL={
 kayit(ad,pt,max){const o=S.tel.oyun[ad]=S.tel.oyun[ad]||{n:0,pt:0,max:0};o.n++;o.pt+=pt;o.max+=max;_dirty=true;save();this.gonder(false)},
 olay(t,d){if(t==="yarisma"){const ad="Yarışma: "+({gun:"Günün yarışması",tema:"Tema finali",hiz:"Hız turu",duello:"Düello"}[d.mod]||d.mod);this.kayit(ad,d.dg||0,d.n||0)}},
 tamam(g){
  const ms=METINLER.filter(m=>m.sinif===g);let d=0,t=0;ms.forEach(m=>{const o=oyl(m);t+=o.length;d+=o.filter(x=>isDone(dkey(m,x.k))).length});
  const ks=KARTLAR.filter(k=>!k.sinif||k.sinif.includes(g)),kd=ks.filter(k=>isDone("c|"+k.id)).length;
  const ss=SENARYOLAR.filter(s=>s.sinif===g),sd=ss.filter(s=>isDone("s|"+s.id)).length;
  const T=t+ks.length+ss.length,D=d+kd+sd;
  return{metin:[d,t],kart:[kd,ks.length],senaryo:[sd,ss.length],genel:T?Math.round(D/T*100):0};
 },
 basari(){let p=0,m=0;const o={};Object.entries(S.tel.oyun).forEach(([k,v])=>{o[k]={n:v.n,d:Math.round(v.pt),y:Math.max(0,Math.round(v.max-v.pt)),pct:v.max?Math.round(v.pt/v.max*100):0};if(!k.startsWith("Yarışma"))({p,m}={p:p+v.pt,m:m+v.max})});return{genel:m?Math.round(p/m*100):0,oyun:o}},
 sure7(){const a=[];for(let i=0;i<7;i++){const d=new Date();d.setDate(d.getDate()-i);a.push(Math.round((S.tel.sure[gunAnahtar(d)]||0)/60))}return a},
 payload(){
  if(S.sinif)S.tel.sinif=S.sinif;const g=S.tel.sinif||9,tm=this.tamam(g),b=this.basari(),s7=this.sure7(),L=(typeof lig==="function")?lig():{l:{ad:"",ikon:""},v:0},P=S.prof||{};
  return{id:S.tel.id,takma:P.takma||"",adSoyad:P.adSoyad||"",okul:P.okul||"",sube:P.sube||"",grup:P.grup||"",sinif:g,puan:S.pts,xp:L.v,lig:L.l.ad,
   sureToplamDk:Math.round(Object.values(S.tel.sure).reduce((a,c)=>a+c,0)/60),sureBugunDk:s7[0],sure7Dk:s7.reduce((a,c)=>a+c,0),sure7:s7,
   metinPct:tm.metin[1]?Math.round(tm.metin[0]/tm.metin[1]*100):0,kartPct:tm.kart[1]?Math.round(tm.kart[0]/tm.kart[1]*100):0,senaryoPct:tm.senaryo[1]?Math.round(tm.senaryo[0]/tm.senaryo[1]*100):0,genelPct:tm.genel,
   basariPct:b.genel,oyun:b.oyun}},
 async _post(govde,keep){const c=CFG();
  try{const r=await fetch(c.endpoint,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:govde,keepalive:keep&&govde.length<60000});const v=await r.json();return !!(v&&v.ok)}
  catch(e){try{await fetch(c.endpoint,{method:"POST",mode:"no-cors",keepalive:govde.length<60000,headers:{"Content-Type":"text/plain;charset=utf-8"},body:govde});return null}catch(e2){return false}}},
 gonder(zorla){
  const c=CFG();if(!c.endpoint||!S.prof||!S.prof.takma)return;
  const now=Date.now();if(!zorla&&!_dirty&&now-_sonGonder<240000)return;
  if(!zorla&&now-_sonGonder<60000)return;_sonGonder=now;_dirty=false;
  this._post(JSON.stringify(this.payload()),true).then(ok=>{if(ok===false){_dirty=true;_sonGonder=Date.now()-45000}});
  if(zorla||now-_sonYedek>300000){_sonYedek=now;const v=this.snap();if(v)this._post(JSON.stringify({islem:"yedek",id:S.tel.id,takma:S.prof.takma,grup:S.prof.grup||"",veri:v}),true)}
 },
 snap(){try{const o={};Object.keys(S).forEach(k=>{if(k==="prof"||k==="tel"||k==="sinif"||k[0]==="_")return;o[k]=S[k]});o.tel={sure:S.tel.sure||{},oyun:S.tel.oyun||{},odevYapildi:S.tel.odevYapildi||{}};let j=JSON.stringify(o);if(j.length>48000){o.tel.sure={};j=JSON.stringify(o)}return j.length>48000?null:j}catch(e){return null}},
 birles(v){const mrg=(a,b)=>{if(typeof a==="number"&&typeof b==="number")return Math.max(a,b);
   if(Array.isArray(a)&&Array.isArray(b)){return(a.concat(b).every(x=>x===null||typeof x!=="object"))?Array.from(new Set(a.concat(b))):a}
   if(a&&b&&typeof a==="object"&&typeof b==="object"&&!Array.isArray(a)&&!Array.isArray(b)){for(const k in b){a[k]=(k in a)?mrg(a[k],b[k]):b[k]}return a}return a};
  if(!v||typeof v!=="object")return;const t=v.tel||{};delete v.tel;
  Object.keys(v).forEach(k=>{S[k]=(k in S)?mrg(S[k],v[k]):v[k]});
  ["sure","oyun","odevYapildi"].forEach(k=>{if(t[k]){S.tel[k]=(k in S.tel&&S.tel[k])?mrg(S.tel[k],t[k]):t[k]}});
  save();_dirty=true},
 async esitle(){const c=CFG();if(!c.endpoint||!S.prof||!S.prof.takma)return;
  try{const v=await this.oku("islem=ogryedek&id="+encodeURIComponent(S.tel.id));if(v&&v.ok&&v.veri){this.birles(JSON.parse(v.veri));this.gonder(true)}}catch(e){}},
 async oku(q){const c=CFG();if(!c.endpoint)throw new Error("Bağlantı yok");const u=c.endpoint+(c.endpoint.includes("?")?"&":"?")+q;const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),12000);
  try{const r=await fetch(u,{signal:ctl.signal});return await r.json()}finally{clearTimeout(t)}}
};
window.TEL=TEL;

/* --- profil formu --- */
const _aktKod=P=>{try{return "AKT"+btoa(unescape(encodeURIComponent(JSON.stringify([P.takma||"",P.adSoyad||"",P.okul||"",P.sube||"",P.grup||""])))).replace(/=+$/,"")}catch(e){return""}},
 _aktOku=k=>{try{k=String(k||"").trim().replace(/\s+/g,"");if(!/^AKT/i.test(k))return null;let b=k.slice(3);while(b.length%4)b+="=";const a=JSON.parse(decodeURIComponent(escape(atob(b))));return Array.isArray(a)&&a.length>=5?a:null}catch(e){return null}};
function profilForm(geri){
 const c=CFG(),P=S.prof||{},ok=(c.okullar||[]);
 app.innerHTML=`<button class="btn ghost" id="geri">← Geri</button><h2>🏅 Profilim</h2><div class="card">Sıralamada <b>yalnızca takma adın</b> görünür. Süre, başarı ve ilerleme bilgilerin öğretmenine gönderilir. İstersen gerçek adını da yazabilirsin; onu yalnızca öğretmen görür.</div>
 ${P.takma&&P.grup?`<div class="card"><b>📲 Başka cihaza / uygulamaya aktar</b><div class="muted" style="font-size:13px;margin:4px 0">Tarayıcıda girdiğin profili indirdiğin uygulamaya taşımak için bu kodu kopyala, uygulamada Profil ekranındaki “Aktarma kodu” kutusuna yapıştır.</div><div class="row"><input id="akk" readonly value="${eh(_aktKod(P))}" style="flex:1;min-width:0"><button class="btn gold" id="akc">Kopyala</button></div></div>`:`<div class="card"><b>📲 Aktarma kodum var</b><div class="muted" style="font-size:13px;margin:4px 0">Daha önce tarayıcıda giriş yaptıysan oradaki Profil ekranından aktarma kodunu kopyala ve buraya yapıştır.</div><input id="akg" placeholder="AKT…" autocomplete="off"><div id="akf"></div></div>`}
 <div class="pf"><label>Takma ad (zorunlu)</label><input id="tk" maxlength="20" value="${eh(P.takma||"")}" placeholder="örn. GeceKusu">
 <label>Ad soyad (isteğe bağlı, yalnız öğretmen görür)</label><input id="as" maxlength="40" value="${eh(P.adSoyad||"")}">
 <label>Okul</label><select id="ok">${ok.map(x=>`<option ${P.okul===x?"selected":""}>${eh(x)}</option>`).join("")}<option value="">Diğer / belirtmek istemiyorum</option></select>
 <label>Sınıf ve şube (örn. 9/A)</label><input id="sb" maxlength="8" value="${eh(P.sube||"")}">
 <label>Öğretmenimin sınıf kodu (varsa)</label><input id="gk" maxlength="8" autocapitalize="characters" autocomplete="off" placeholder="örn. H3XUNQ" value="${eh(P.grup||"")}"></div>
 <div class="row"><button class="btn gold" id="kyd">Kaydet</button>${P.takma?`<button class="btn ghost" id="sil">Profili sil</button>`:""}</div><div id="fb"></div>`;
 $("#geri").onclick=geri||salon;
 if($("#akc"))$("#akc").onclick=async()=>{const t=$("#akk").value;try{await navigator.clipboard.writeText(t);$("#akc").textContent="✔ Kopyalandı"}catch(e){$("#akk").select();try{document.execCommand("copy");$("#akc").textContent="✔ Kopyalandı"}catch(x){$("#akc").textContent="Elle kopyala"}}};
 if($("#akg"))$("#akg").oninput=()=>{const a=_aktOku($("#akg").value);if(!a){$("#akf").innerHTML=$("#akg").value.trim()?`<div class="fb bad">Kod geçersiz görünüyor. Baştan sona, “AKT” ile birlikte kopyala.</div>`:"";return}
  $("#tk").value=a[0];$("#as").value=a[1];$("#sb").value=a[3];$("#gk").value=a[4];const o=[...$("#ok").options].find(x=>x.value===a[2]||x.text===a[2]);if(o)$("#ok").value=o.value;
  $("#akf").innerHTML=`<div class="fb ok">✔ Bilgiler dolduruldu. Aşağıdan <b>Kaydet</b>’e bas; önceki ilerlemen ve ödevlerin gelecek.</div>`};
 $("#kyd").onclick=async()=>{const tk=$("#tk").value.trim();if(tk.length<2){$("#fb").innerHTML=`<div class="fb bad">Takma ad en az 2 karakter olmalı.</div>`;return}
  const gk=$("#gk").value.trim().toUpperCase().replace(/[^A-Z0-9]/g,"");
  if(gk&&gk!==(P.grup||"")&&CFG().endpoint){$("#fb").textContent="Sınıf kodu kontrol ediliyor…";
   try{const v=await TEL.oku("islem=grupkontrol&grup="+gk);if(!v||!v.ok){$("#fb").innerHTML=`<div class="fb bad">Bu sınıf kodu bulunamadı. Öğretmenine sor ya da boş bırak.</div>`;return}}catch(e){}}
  if(gk&&CFG().endpoint&&(!P.takma||gk!==(P.grup||"")||tk!==P.takma)){
   try{$("#fb").textContent="Kayıtlı ilerleme aranıyor…";const v=await TEL.oku("islem=ogrbul&grup="+gk+"&takma="+encodeURIComponent(tk)+"&ad="+encodeURIComponent($("#as").value.trim()));
    if(v&&v.ok&&v.ids&&v.ids.length&&v.ids[0]!==S.tel.id){
     const ev=await new Promise(r=>{$("#fb").innerHTML=`<div class="fb ok">Bu takma ad ve sınıf koduyla kayıtlı ilerleme bulundu (önceki giriş ya da başka cihaz). Yüklensin mi?<div class="row" style="margin-top:6px"><button class="btn gold" id="byes">Evet, yükle</button><button class="btn ghost" id="bno">Hayır, yeni başla</button></div></div>`;$("#byes").onclick=()=>r(true);$("#bno").onclick=()=>r(false)});
     if(ev){(v.veriler||[]).forEach(x=>{try{TEL.birles(JSON.parse(x))}catch(e){}});S.tel.id=v.ids[0]}}}catch(e){}}
  S.prof={takma:tk,adSoyad:$("#as").value.trim(),okul:$("#ok").value,sube:$("#sb").value.trim().toUpperCase(),grup:gk};save();_dirty=true;TEL.gonder(true);(geri||salon)()};
 if($("#sil"))$("#sil").onclick=()=>{S.prof=null;save();(geri||salon)()};
 toTop();
}

/* --- sıralama --- */
async function siralama(sek="genel",met="puan"){
 const c=CFG();
 app.innerHTML=`<button class="btn ghost" id="geri">← Yarışma Salonu</button><h2>📊 Sıralama</h2><div class="card">Yükleniyor…</div>`;$("#geri").onclick=salon;
 let veri;try{veri=await TEL.oku("islem=siralama&sinif="+(S.sinif||""))}catch(e){app.querySelector(".card").innerHTML="Sıralama şu an alınamadı. Bağlantını kontrol edip tekrar dene."+(c.endpoint?"":"<br><small>Öğretmen henüz sıralama bağlantısını açmadı.</small>");return}
 if(!veri||!veri.ok){app.querySelector(".card").textContent="Sıralama şu an alınamadı.";return}
 const P=S.prof||{};let L=(veri.liste||[]).filter(x=>x.sinif===S.sinif);
 if(sek==="okul")L=L.filter(x=>x.okul&&x.okul===P.okul);if(sek==="sinif")L=L.filter(x=>x.okul===P.okul&&x.sube&&x.sube===P.sube);
 L.sort((a,b)=>(b[met]||0)-(a[met]||0));
 const ben=L.findIndex(x=>x.id===S.tel.id);
 const tab=(k,ad)=>`<button class="btn ${sek===k?"gold":"ghost"}" data-s="${k}">${ad}</button>`,tab2=(k,ad)=>`<button class="btn ${met===k?"gold":"ghost"}" data-m="${k}">${ad}</button>`;
 app.innerHTML=`<button class="btn ghost" id="geri">← Yarışma Salonu</button><h2>📊 Sıralama · ${S.sinif}. Sınıf</h2><div class="row">${tab("genel","Genel")}${tab("okul","Okulum")}${tab("sinif","Sınıfım")}</div><div class="row">${tab2("puan","Toplam puan")}${tab2("xp","Yarışma puanı")}</div>
 ${ben>=0?`<div class="card">Sıran: <b>${ben+1}.</b> / ${L.length}</div>`:(S.prof&&S.prof.takma?`<div class="card muted">Henüz listede değilsin; birkaç etkinlik yapınca görünürsün.</div>`:`<div class="card">Listede görünmek için önce <b>profil</b> oluştur.</div>`)}
 ${L.slice(0,30).map((x,i)=>`<div class="sir ${x.id===S.tel.id?"ben":""}"><span class="n">${i<3?["🥇","🥈","🥉"][i]:i+1}</span><span class="ad">${eh(x.takma||"?")}<small>${eh(x.okul||"")} ${eh(x.sube||"")}</small></span><span class="p">${x[met]||0}</span></div>`).join("")||`<div class="card muted">Liste boş.</div>`}`;
 $("#geri").onclick=salon;app.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>siralama(b.dataset.s,met));app.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>siralama(sek,b.dataset.m));toTop();
}

/* --- karekod ve öğrenci daveti --- */
const _davet=g=>location.origin+location.pathname.replace(/index\.html$/,"")+"?k="+g;
function qrCiz(cv,metin,px){let q=null;for(let t=2;t<=20&&!q;t++){try{const a=new QRLib(t,0);a.addData(metin);a.make();q=a}catch(e){}}
 if(!q)return false;const n=q.getModuleCount(),m=4,hc=Math.max(2,Math.floor(px/(n+2*m)));px=hc*(n+2*m);cv.width=cv.height=px;const c=cv.getContext("2d");
 c.fillStyle="#fff";c.fillRect(0,0,px,px);c.fillStyle="#1a1a2e";for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(q.isDark(r,k))c.fillRect((k+m)*hc,(r+m)*hc,hc,hc);return true}
function qrIndir(h){const cv=document.createElement("canvas"),qc=document.createElement("canvas");if(!qrCiz(qc,_davet(h.grup),640))return;
 cv.width=800;cv.height=980;const c=cv.getContext("2d");c.fillStyle="#fff";c.fillRect(0,0,800,980);c.textAlign="center";
 c.fillStyle="#7A2B4A";c.font="bold 54px Georgia,serif";c.fillText("Metin Dedektifi",400,92);
 c.fillStyle="#333";c.font="30px Arial,sans-serif";c.fillText("Karekodu telefonunla okut, sınıfına katıl",400,142);
 c.drawImage(qc,80,170,640,640);
 c.fillStyle="#1a1a2e";c.font="bold 44px Arial,sans-serif";c.fillText("Sınıf kodu: "+h.grup,400,880);
 c.fillStyle="#555";c.font="28px Arial,sans-serif";c.fillText(h.ad+(h.okul?" · "+h.okul:""),400,930);
 cv.toBlob(b=>RAPOR.indir(b,"Metin_Dedektifi_Sinif_"+h.grup+".png"),"image/png")}
async function davetKontrol(){
 const k=(new URLSearchParams(location.search).get("k")||"").toUpperCase().replace(/[^A-Z0-9]/g,"");if(!k)return;
 const temiz=()=>{try{history.replaceState(null,"",location.pathname)}catch(e){}},devam=()=>{temiz();S.sinif?sinifHome():sinifSec()};
 if(S.prof&&S.prof.takma&&S.prof.grup===k){temiz();return}
 app.innerHTML=`<div class="card">Davet kontrol ediliyor…</div>`;
 let v=null,hata=false;try{v=await TEL.oku("islem=grupkontrol&grup="+k)}catch(e){hata=true}
 if(hata||!v||!v.ok){app.innerHTML=`<div class="card"><b>${hata?"Bağlantı kurulamadı.":"Bu davet bağlantısı geçerli değil."}</b><div class="muted" style="margin:6px 0">${hata?"İnternetini kontrol edip tekrar dene.":"Öğretmeninden yeni bir bağlantı ya da karekod iste."}</div><div class="row">${hata?`<button class="btn gold" id="td">Tekrar dene</button>`:""}<button class="btn ghost" id="dv">Uygulamaya geç</button></div></div>`;
  $("#dv").onclick=devam;if($("#td"))$("#td").onclick=davetKontrol;return}
 const P=S.prof||{},okul=v.okul||P.okul||(CFG().okullar||[])[0]||"",m=(P.sube||"").match(/^(\d+)\s*\/\s*(.*)$/),vm=String(v.sinif||"").match(/^(\d+)\s*\/\s*([A-Za-z0-9ÇĞİÖŞÜçğıöşü]+)/),sn=vm?+vm[1]:(S.sinif||(m?+m[1]:9)),hf=vm?vm[2].toUpperCase():(m?m[2]:(P.sube||""));
 app.innerHTML=`<h2>🔎 Sınıfa katıl</h2><div class="card"><b>${eh(v.ad)}</b> öğretmenin seni ${v.sinif?`<b>${eh(v.sinif)}</b> sınıfına`:"grubuna"} davet etti${okul?` <div class="muted">${eh(okul)}</div>`:""}</div>
 <div class="pf"><label>Ad soyad (yalnız öğretmenin görür)</label><input id="da" maxlength="40" autocomplete="name" value="${eh(P.adSoyad||"")}">
 <label>Takma ad (sıralamada bu görünür)</label><input id="dt" maxlength="20" value="${eh(P.takma||"")}" placeholder="örn. GeceKusu">
 <label>Sınıf</label><select id="ds">${[9,10,11].map(x=>`<option ${x===sn?"selected":""}>${x}</option>`).join("")}</select>
 <label>Şube (örn. A)</label><input id="db" maxlength="3" autocapitalize="characters" value="${eh(hf)}">
 <button class="btn gold" id="dk">Katıl</button></div><div id="fb"></div>`;
 $("#dk").onclick=()=>{const a=$("#da").value.trim(),t=$("#dt").value.trim(),b=$("#db").value.trim().toUpperCase().replace(/[^A-Z0-9ÇĞİÖŞÜ]/g,""),f=$("#fb");
  if(a.length<3){f.innerHTML=`<div class="fb bad">Ad soyadını yaz.</div>`;return}
  if(t.length<2){f.innerHTML=`<div class="fb bad">Takma ad en az 2 karakter olmalı.</div>`;return}
  if(!b){f.innerHTML=`<div class="fb bad">Şubeni yaz (örn. A).</div>`;return}
  const g=+$("#ds").value;S.prof={takma:t,adSoyad:a,okul,sube:g+"/"+b,grup:k};S.sinif=g;save();try{applyTheme()}catch(e){}_dirty=true;TEL.gonder(true);temiz();
  app.innerHTML=`<div class="card"><b>✅ Hoş geldin, ${eh(t)}!</b><div class="muted" style="margin:6px 0">${eh(v.ad)} öğretmeninin ${v.sinif?eh(v.sinif)+" sınıfına":"grubuna"} katıldın. Çalışmaların ve başarın ona görünür.</div><button class="btn gold" id="bs">Başla</button></div>`;
  $("#bs").onclick=()=>sinifHome()};
 toTop();
}
/* --- öğretmen paneli --- */
const _tgiz=()=>{try{return JSON.parse(localStorage.getItem("md_tgiz")||"[]")}catch(e){return[]}},_tl=()=>{const g=_tgiz();return (_pm.talepler||[]).filter(t=>!g.includes(String(t.id)))};
let _pm={rol:"",ogretmen:null,gruplar:[],odevler:[],siniflar:[],ogretmenler:[],talepler:[]},_pg="",_pu="",_pas="",_pt="";
const _pmSet=v=>{_pm={rol:v.rol||"",ogretmen:v.ogretmen||null,gruplar:v.gruplar||[],odevler:v.odevler||[],siniflar:v.siniflar||[],ogretmenler:v.ogretmenler||[],talepler:v.talepler||[]}};
const odList=x=>{try{const a=typeof x.odev==="string"?JSON.parse(x.odev||"[]"):(x.odev||[]);return Array.isArray(a)?a:[]}catch(e){return[]}};
async function paneleDon(kod){const A=window._admSon;
 if(A&&A.kod===kod){_pm=A.pm;_pu=A.u;_pg="";ogretmenPanel(A.rows,kod);
  try{const v=await TEL.oku(_pq(_pu,kod));if(v&&v.ok&&!_pas&&document.getElementById("yn")){_pmSet(v);ogretmenPanel(v.rows||[],kod)}}catch(e){}return}
 try{const v=await TEL.oku(_pq(_pu,kod));if(v&&v.ok){_pmSet(v);ogretmenPanel(v.rows||[],kod);return}}catch(e){}ogretmenGiris()}
const _url=()=>location.origin+location.pathname.replace(/index\.html$/,"");
const _pq=(u,k)=>"islem=panel&u="+encodeURIComponent(u)+"&kod="+encodeURIComponent(k)+(_pas?"&as="+encodeURIComponent(_pas):"");
const _asq=()=>_pas?"&as="+encodeURIComponent(_pas):"";
const _BOSTA=3*36e5;
const _kayitOku=()=>{try{const t=+localStorage.getItem("md_ok_t")||0;if(t&&Date.now()-t>_BOSTA){["md_ok","md_ok2","md_ok_t"].forEach(k=>localStorage.removeItem(k));return null}}catch(e){}return _kayitOku0()};
const _kayitOku0=()=>{let v="";try{v=localStorage.getItem("md_ok")||localStorage.getItem("md_ok2")||""}catch(e){}if(!v)return null;const i=v.indexOf("\n");return i<0?{u:"yonetici",k:v}:{u:v.slice(0,i),k:v.slice(i+1)}};
async function _gonderMetin(m,btn){try{if(navigator.share){await navigator.share({title:"Metin Dedektifi",text:m});return}}catch(e){if(e&&e.name==="AbortError")return}
 try{await navigator.clipboard.writeText(m);if(btn)btn.textContent="✔ Kopyalandı"}catch(e){prompt("Kopyala:",m)}}
function ogretmenGiris(atla,msg){
 const kayit=_kayitOku();
 if(kayit&&!atla){
  app.innerHTML=`<h2>👩‍🏫 Öğretmen paneli</h2><div class="card">Giriş yapılıyor…<div class="muted" style="margin-top:6px">Birkaç saniye sürebilir.</div></div>`;
  (async()=>{let hata="";
   for(let i=0;i<4;i++){
    try{const v=await TEL.oku(_pq(kayit.u,kayit.k));
     if(v&&v.ok){try{localStorage.setItem("md_ok_t",String(Date.now()))}catch(e){}_pu=kayit.u;_pas="";_pmSet(v);_pg="";ogretmenPanel(v.rows||[],kayit.k);return}
     if(v&&v.hata&&/yanlış/i.test(String(v.hata))){try{["md_ok","md_ok2","md_ok_t"].forEach(x=>localStorage.removeItem(x))}catch(e){}ogretmenGiris(true,"Şifre değişmiş olabilir; yeniden yaz.");return}
     hata=(v&&v.hata)||"bağlantı"}catch(e){hata="bağlantı"}
    await new Promise(r=>setTimeout(r,1200*(i+1)))}
   ogretmenGiris(true,"Sunucuya ulaşılamadı ("+hata+"). Kayıtlı girişin duruyor; tekrar dene.",1)})();
  return}
 const gir=async(u,k,hatirla,sessiz)=>{u=u.trim().toLowerCase();$("#fb").innerHTML="Yükleniyor…";try{const v=await TEL.oku(_pq(u,k));
  if(!v||!v.ok){try{if(sessiz&&v&&v.hata&&/yanlış/i.test(String(v.hata))){localStorage.removeItem("md_ok");localStorage.removeItem("md_ok2");localStorage.removeItem("md_ok_t")}}catch(e){}$("#fb").innerHTML=sessiz?`<div class="fb bad">Otomatik giriş yapılamadı${v&&v.hata?": "+eh(v.hata):" (bağlantı)"}. Şifreni yeniden yazabilirsin.</div>`:`<div class="fb bad">${eh((v&&v.hata)||"Kullanıcı adı veya şifre yanlış.")}</div>`;return}
  try{if(hatirla){localStorage.setItem("md_ok",u+"\n"+k);localStorage.setItem("md_ok2",u+"\n"+k);localStorage.setItem("md_ok_t",String(Date.now()));try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}}}catch(e){}try{if(hatirla)localStorage.setItem("md_ok_t",String(Date.now()))}catch(e){}_pu=u;_pas="";_pmSet(v);_pg="";ogretmenPanel(v.rows||[],k)}catch(e){$("#fb").innerHTML=`<div class="fb bad">Bağlantı kurulamadı.</div>`}};
 app.innerHTML=`<button class="btn ghost" id="geri">← Geri</button><h2>👩‍🏫 Öğretmen girişi</h2><div class="pf"><label>Kullanıcı adı</label><input id="kul" autocomplete="username" autocapitalize="none" value="${eh(kayit?kayit.u:"")}"><label>Şifre</label><input id="kod" type="password" autocomplete="current-password"><label style="display:flex;gap:8px;align-items:center;margin:8px 0"><input type="checkbox" id="hat" checked style="width:auto;margin:0"> Bu cihazda hatırla</label><button class="btn gold" id="gir">Giriş</button></div><div id="fb"></div>
 <div class="card muted">Hesabın yoksa kullanıcı adı ve şifreni uygulamanın yöneticisinden iste.</div>`;
 $("#geri").onclick=sinifSec;$("#gir").onclick=()=>gir($("#kul").value,$("#kod").value,$("#hat").checked,false);
 if(msg)$("#fb").innerHTML=`<div class="fb bad">${eh(msg)}</div>`+(kayit?`<button class="btn gold" id="td" style="margin-top:6px">↻ Kayıtlı girişle tekrar dene</button>`:"");
 if($("#td"))$("#td").onclick=()=>ogretmenGiris();
}
function hesapSonuc(v,kod,baslik){
 const m=`Metin Dedektifi — öğretmen girişi\nAdres: ${_url()}\nKullanıcı adı: ${v.kullanici}\nŞifre: ${v.sifre}\nSınıf kodun (öğrencilerine ver): ${v.grup}`;
 app.innerHTML=`<button class="btn ghost" id="geri">← Panele dön</button><h2>${baslik}</h2><div class="card"><b>${eh(v.ad)}</b>${v.okul?" · "+eh(v.okul):""}
 <div style="margin:10px 0;line-height:2">Kullanıcı adı: <b>${eh(v.kullanici)}</b><br>Şifre: <b style="font-size:20px;letter-spacing:2px">${eh(v.sifre)}</b><br>Sınıf kodu: <b>${eh(v.grup)}</b></div>
 <div class="muted">Şifre yalnızca şimdi görünür; sistemde şifrelenmiş saklanır. Öğretmene gönder; o da panelden şifresini değiştirebilir.</div>
 <div class="row" style="margin-top:10px"><button class="btn gold" id="gn">📤 Öğretmene gönder</button></div></div>`;
 $("#gn").onclick=()=>_gonderMetin(m,$("#gn"));
 $("#geri").onclick=async()=>{try{const r=await TEL.oku(_pq("yonetici",kod));if(r&&r.ok){_pmSet(r);ogretmenPanel(r.rows||[],kod);return}}catch(e){}ogretmenGiris()};
 toTop();
}
function hesapForm(kod){
 app.innerHTML=`<button class="btn ghost" id="geri">← Geri</button><h2>➕ Öğretmen hesabı aç</h2><div class="pf">
 <label>Öğretmenin ad soyadı</label><input id="ka" maxlength="50" autocomplete="off">
 <label>Okul</label><input id="ko" maxlength="80" value="${eh((CFG().okullar||[])[0]||"")}">
 <label>İlk sınıfının adı (örn. 9/A, boş bırakırsan "Genel")</label><input id="ks" maxlength="30" autocomplete="off">
 <label>Kullanıcı adı (boş bırakırsan addan üretilir)</label><input id="ku" maxlength="30" autocapitalize="none" autocomplete="off" placeholder="örn. ayse.kaya">
 <button class="btn gold" id="ky">Hesabı oluştur ve şifre üret</button></div><div id="fb"></div>`;
 $("#geri").onclick=async()=>{try{const r=await TEL.oku(_pq("yonetici",kod));if(r&&r.ok){_pmSet(r);ogretmenPanel(r.rows||[],kod);return}}catch(e){}ogretmenGiris()};
 $("#ky").onclick=async()=>{const f=$("#fb"),a=$("#ka").value.trim();if(a.length<3){f.innerHTML=`<div class="fb bad">Ad soyadı yaz.</div>`;return}
  f.textContent="Oluşturuluyor…";
  try{const v=await TEL.oku("islem=hesapac&kod="+encodeURIComponent(kod)+"&ad="+encodeURIComponent(a)+"&okul="+encodeURIComponent($("#ko").value.trim())+"&kullanici="+encodeURIComponent($("#ku").value.trim())+"&sinif="+encodeURIComponent($("#ks").value.trim()));
   if(!v||!v.ok){f.innerHTML=`<div class="fb bad">${eh((v&&v.hata)||"Hesap açılamadı.")}</div>`;return}hesapSonuc(v,kod,"✅ Hesap hazır")}
  catch(e){f.innerHTML=`<div class="fb bad">Bağlantı kurulamadı.</div>`}};
 toTop();
}
const TD={Yeni:"🆕",Bakılıyor:"👀",Yapıldı:"✅",Olmadı:"❌"};
const linkG=u=>/^https?:\/\//i.test(u||"")?`<a href="${eh(u).replace(/"/g,"&quot;")}" target="_blank" rel="noopener">🔗 Bağlantıyı aç</a>`:"";
function talepForm(kod){
 app.innerHTML=`<button class="btn ghost" id="geri">← Panele dön</button><h2>✉️ Yöneticiye talep gönder</h2><div class="card muted">Uygulamaya eklenmesini istediğin metin, soru ya da etkinliği; bir hatayı ya da önerini yaz. Dosyan varsa Google Drive'a yükleyip <b>"bağlantısı olan herkes görüntüleyebilir"</b> yaparak bağlantısını aşağıya yapıştır.</div>
 <div class="pf"><label>Talep türü</label><select id="tt"><option>Metin ekle</option><option>Soru / etkinlik ekle</option><option>Hata bildir</option><option>Öneri</option><option>Diğer</option></select>
 <label>Başlık</label><input id="tb" maxlength="120" placeholder="örn. 10. sınıf Divan şiiri metni">
 <label>Açıklama</label><textarea id="tm" maxlength="1500" rows="5" style="width:100%;padding:11px;font-size:16px;border-radius:10px;border:2px solid #d8d2c4;margin:4px 0 10px;box-sizing:border-box;font-family:inherit"></textarea>
 <label>Bağlantı (isteğe bağlı)</label><input id="tl" maxlength="400" placeholder="https://drive.google.com/…" autocapitalize="none">
 <button class="btn gold" id="tg">Gönder</button></div><div id="fb"></div>`;
 $("#geri").onclick=()=>paneleDon(kod);
 $("#tg").onclick=async()=>{const f=$("#fb"),b=$("#tb").value.trim(),m=$("#tm").value.trim();if(b.length<3){f.innerHTML=`<div class="fb bad">Kısa bir başlık yaz.</div>`;return}if(m.length<5){f.innerHTML=`<div class="fb bad">Ne istediğini kısaca anlat.</div>`;return}
  f.textContent="Gönderiliyor…";
  try{const v=await TEL.oku("islem=talep&u="+encodeURIComponent(_pu)+"&kod="+encodeURIComponent(kod)+"&tur="+encodeURIComponent($("#tt").value)+"&baslik="+encodeURIComponent(b)+"&mesaj="+encodeURIComponent(m)+"&baglanti="+encodeURIComponent($("#tl").value.trim())+_asq());
   if(!v||!v.ok){f.innerHTML=`<div class="fb bad">${eh((v&&v.hata)||"Gönderilemedi.")}</div>`;return}
   f.innerHTML=`<div class="fb ok">✔ Talebin gönderildi. Yanıt gelince panelinde görünür.</div>`;setTimeout(()=>paneleDon(kod),1200)}
  catch(e){f.innerHTML=`<div class="fb bad">Bağlantı kurulamadı.</div>`}};
 toTop()}
function davetEkran(c,kod){if(!c){paneleDon(kod);return}const h=_pm.ogretmen||{},link=_davet(c.grup);
 app.innerHTML=`<button class="btn ghost" id="geri">← Panele dön</button><h2>🔗 ${eh(c.ad)} sınıfı daveti</h2><div class="card"><div class="muted">Öğrenciler karekodu okutunca ya da bağlantıyı açınca <b>${eh(c.ad)}</b> sınıfına katılır; adını, sınıfını ve şubesini yazar.</div>
 <div style="text-align:center;margin:12px 0"><canvas id="qrc" style="width:240px;height:240px;max-width:100%;background:#fff;border-radius:10px"></canvas><div style="margin-top:6px">Sınıf kodu: <b style="font-size:24px;letter-spacing:3px;color:var(--navy)">${eh(c.grup)}</b></div><div class="muted" style="word-break:break-all;font-size:12px;margin-top:4px">${eh(link)}</div></div>
 <div class="row"><button class="btn gold" id="kp">📤 Bağlantıyı paylaş</button><button class="btn ghost" id="qi">⬇️ QR resmini indir</button></div></div>`;
 qrCiz($("#qrc"),link,440);$("#geri").onclick=()=>paneleDon(kod);
 $("#kp").onclick=()=>_gonderMetin(`Metin Dedektifi — ${c.ad} sınıfı: ${link}\n(Bağlantıyı aç, adını ve sınıfını yaz. Sınıf kodu: ${c.grup})`,$("#kp"));
 $("#qi").onclick=()=>qrIndir({grup:c.grup,ad:(h.ad?h.ad+" · ":"")+c.ad,okul:h.okul||""});toTop()}
function tabloSec(OD){if(!OD.length)return"";if(_pt&&!OD.some(o=>o.id===_pt))_pt="";
 return `<div class="card" style="padding:10px"><b>📊 Öğrenci tablosu</b><select id="tsec" class="sel" style="width:100%;margin-top:6px"><option value="">Genel · uygulamadaki toplam etkinlik</option>${OD.map(o=>`<option value="${eh(o.id)}" ${o.id===_pt?"selected":""}>📚 Ödev: ${eh(o.ad)}</option>`).join("")}</select></div>`}
function tabloOd(OD,R){const o=OD.find(v=>v.id===_pt);if(!o||typeof ODP==="undefined")return"";
 const L=R.filter(x=>x.grup===o.grup).map(x=>({x,s:ODP.puanla(o,x)})).sort((a,b)=>b.s.puan-a.s.puan||String(a.x.adSoyad||a.x.takma).localeCompare(String(b.x.adSoyad||b.x.takma),"tr"));
 const yap=L.filter(v=>!v.s.yok).length,ort=L.length?Math.round(L.reduce((t,v)=>t+v.s.puan,0)/L.length):0;
 return `<div class="muted" style="margin:6px 0"><b>${eh(o.ad)}</b> · ✅ ${yap}/${L.length} yaptı · ortalama ${ort}/100${o.kapat?" · ⛔ süre bitti":""}</div><div class="tbw"><table class="tb"><tr><th>Öğrenci</th><th>Şube</th><th>Durum</th><th>Puan</th><th>Doğru %</th><th>Teslim</th><th>Süre</th></tr>${L.map(v=>`<tr><td>${eh(v.x.adSoyad||v.x.takma||"?")}${v.x.adSoyad&&v.x.takma?`<br><small>${eh(v.x.takma)}</small>`:""}</td><td>${eh(v.x.sube||"")}</td><td>${v.s.yok?eh(v.s.durum||"Yapılmadı"):"✅ Yapıldı"}</td><td><b>${v.s.puan}</b></td>${["dog","zam","sure"].map(i=>{const k=(v.s.kr||[]).find(z=>z.id===i);return `<td>${!k||!k.uyg?"-":i==="dog"?Math.round(k.f*100):k.puan+"/"+k.max}</td>`}).join("")}</tr>`).join("")}</table></div><p class="muted">Yeni ödev verince tablodan o ödevi seçersin; her ödevin sonucu ayrı tutulur.</p>`}
const _ak=s=>String(s||"").replace(/İ/g,"i").replace(/I/g,"ı").toLowerCase().replace(/ı/g,"i").replace(/ş/g,"s").replace(/ğ/g,"g").replace(/ü/g,"u").replace(/ö/g,"o").replace(/ç/g,"c").replace(/[^a-z0-9]/g,"");
function birlestirSatir(rows){const G={};rows.forEach(x=>{const k=(x.grup||"")+"|"+_ak(x.adSoyad||x.takma);(G[k]=G[k]||[]).push(x)});
 return Object.values(G).map(L=>{if(L.length===1){L[0]._ids=[String(L[0].id)];return L[0]}
  L.sort((a,b)=>String(b.sonGorulme).localeCompare(String(a.sonGorulme)));const m=Object.assign({},L[0]);m._ids=L.map(x=>String(x.id));
  const oy={};L.forEach(x=>{let o={};try{o=typeof x.oyun==="string"?JSON.parse(x.oyun||"{}"):(x.oyun||{})}catch(e){}Object.keys(o).forEach(k=>{const v=o[k];if(!oy[k]||(k[0]==="_"?(+v.n||0)>(+oy[k].n||0):((+v.pct||0)>(+oy[k].pct||0)||((+v.pct||0)===(+oy[k].pct||0)&&(+v.n||0)>(+oy[k].n||0)))))oy[k]=v})});m.oyun=JSON.stringify(oy);
  const s7=[0,0,0,0,0,0,0];L.forEach(x=>{let a=x.sure7;try{if(typeof a==="string")a=JSON.parse(a||"[]")}catch(e){a=[]}(a||[]).forEach((v,i)=>{if(i<7)s7[i]=Math.max(s7[i],+v||0)})});m.sure7=s7;m.sure7Dk=s7.reduce((a,c)=>a+c,0);m.sureBugunDk=s7[0];
  ["puan","xp","sureToplamDk","genelPct","metinPct","kartPct","senaryoPct"].forEach(f=>{m[f]=Math.max(...L.map(x=>+x[f]||0))});
  let p=0,mx=0;Object.keys(oy).forEach(k=>{if(k.indexOf("Yarışma")===0)return;const v=oy[k];p+=+v.d||0;mx+=(+v.d||0)+(+v.y||0)});if(mx)m.basariPct=Math.round(p/mx*100);
  const od=new Set();L.forEach(x=>odList(x).forEach(i=>od.add(i)));m.odev=JSON.stringify([...od]);return m})}
function ogretmenPanel(rows,kod,sube="",sirala="sure7Dk"){if(!_pas&&_pm.rol==="admin")window._admSon={rows:rows,pm:_pm,u:_pu,kod:kod};rows=birlestirSatir(rows);
 const fark=x=>{const s=new Date(x.sonGorulme);return isNaN(s)?999:Math.floor((Date.now()-s)/864e5)};
 const admin=_pm.rol==="admin",hoca=_pm.ogretmen,SN=admin?_pm.gruplar:(_pm.siniflar||[]),sAd=g=>((SN.find(c=>c.grup===g)||{}).ad||""),sEt=g=>{const c=SN.find(c=>c.grup===g);return c?(admin&&c.ogretmen?c.ogretmen+" · ":"")+c.ad:""};
 const sb=[...new Set(rows.map(x=>x.sube).filter(Boolean))].sort();
 let R=rows.filter(x=>(!sube||x.sube===sube)&&(!_pg||(_pg==="-"?!x.grup:x.grup===_pg)));R.sort((a,b)=>(b[sirala]||0)-(a[sirala]||0));
 const ort=k=>R.length?Math.round(R.reduce((a,x)=>a+(+x[k]||0),0)/R.length):0,bugun=R.filter(x=>fark(x)===0).length;
 const agg={};R.forEach(x=>{let o={};try{o=typeof x.oyun==="string"?JSON.parse(x.oyun||"{}"):(x.oyun||{})}catch(e){}Object.entries(o).forEach(([k,v])=>{if(k[0]==="_")return;const a=agg[k]=agg[k]||{n:0,s:0};a.n+=v.n;a.s+=v.pct*v.n})});
 const zor=Object.entries(agg).filter(([k,a])=>a.n>=3).map(([k,a])=>[k,Math.round(a.s/a.n),a.n]).sort((a,b)=>a[1]-b[1]).slice(0,6);
 const gelmeyen=R.filter(x=>fark(x)>=3);

 const OD=(_pm.odevler||[]).filter(o=>!_pg||_pg==="-"?(!_pg||false):o.grup===_pg),bitti=o=>!!o.kapat||(!!o.son&&o.son<new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10)),odSat=o=>{const og=rows.filter(x=>x.grup===o.grup),yap=og.filter(x=>odList(x).includes(o.id)),yok=og.filter(x=>!odList(x).includes(o.id)),hg=sEt(o.grup);
  return `<div style="border-top:1px solid #eee;padding:8px 0"><div style="display:flex;flex-direction:column;gap:6px"><span style="min-width:0"><label style="display:flex;gap:8px;align-items:flex-start"><input type="checkbox" class="obk" value="${eh(o.id)}" data-g="${eh(o.grup)}" data-h="${eh(o.hedef||"")}" data-s="${eh(o.son||"")}" style="width:24px;height:24px;flex:none;margin:2px 0 0"><b>${eh(o.ad)}</b></label><small class="muted">${hg?eh(hg)+" · ":""}${o.son?"Son: "+odTarih(o.son)+" · ":""}${o.kapat?"⛔ Süre bitti · ":""}✅ ${yap.length}/${og.length} yaptı</small></span><span style="display:flex;flex-wrap:wrap;gap:6px"><button class="btn ghost" data-oy="${eh(o.id)}">Kim yapmadı?</button> <button class="btn ghost" data-ok="${eh(o.id)}"${o.kapat?' data-oac="1"':""}>${o.kapat?"🔓 Yeniden aç":"⏹ Süreyi bitir"}</button> <button class="btn ghost" data-oc="${eh(o.id)}" data-g="${eh(o.grup)}" data-h="${eh(o.hedef||"")}" data-a="${eh(o.ad||"")}" data-s="${eh(o.son||"")}">📤 Başka sınıfa da ver</button> <button class="btn ghost" data-os="${eh(o.id)}">🗑</button></span></div><div class="muted" id="oy_${eh(o.id)}" hidden style="margin-top:4px">${yok.length?"Yapmayanlar: "+yok.map(x=>eh(x.adSoyad||x.takma)).join(", "):"Herkes yaptı 🎉"}</div></div>`},odA=OD.filter(o=>!bitti(o)),odB=OD.filter(bitti),odHTML=odA.map(odSat).join(""),odArs=odB.length?`<details id="odarsiv" ${window._arAcik?"open":""} style="margin-top:8px"><summary class="btn gold" style="display:block;list-style:none;text-align:center;cursor:pointer">🗄 Arşiv (${odB.length} biten ödev) — aç / kapat</summary><div class="muted" style="margin-top:4px"><small>Son tarihi geçen veya süresi bitirilen ödevler burada durur.</small></div>${odB.map(odSat).join("")}</details>`:"";
 const th=(k,ad)=>`<th data-o="${k}" style="cursor:pointer">${ad}${sirala===k?" ▼":""}</th>`;
 const gAd=admin?(_pg===""?"Tüm gruplar":_pg==="-"?"Grupsuz öğrenciler":(sEt(_pg)||_pg)):(hoca?hoca.ad+(_pg?" · "+sAd(_pg):""):"");
 app.innerHTML=`<button class="btn ghost" id="geri">${_pas?"← Yönetici paneline dön":"← Çıkış"}</button>${admin&&!_pas&&(_pm.ogretmenler||[]).length||_pas?`<div class="card" id="gecbar" style="padding:10px;background:#2a3550;border:2px solid #e6b84f"><div class="row" style="gap:8px;align-items:center;flex-wrap:wrap">${_pas?`<button class="btn gold" id="gecyon">🛡️ Yönetici paneline dön</button>`:`<b style="color:#f3d98a">👩‍🏫 Öğretmen paneline geç:</b>`}<select id="gecsel" class="sel" style="flex:1;min-width:140px">${_pas?`<option value="">Başka öğretmene geç…</option>`:`<option value="">Öğretmen seç…</option>`}${(_pm.ogretmenler||[]).filter(t=>t.kullanici!==_pas).map(t=>`<option value="${eh(t.kullanici)}">${eh(t.ad||t.kullanici)}${t.okul?" · "+eh(t.okul):""}</option>`).join("")}</select></div></div>`:""}<h2>👩‍🏫 ${admin?"Yönetici paneli":"Öğretmen paneli"}</h2>${admin?"":`<button class="btn gold" id="oa2" style="display:block;width:100%;font-size:18px;padding:14px;margin:8px 0">➕ Yeni ödev ver</button>`}${_pas?`<div class="card muted">Yönetici olarak <b>${eh(hoca?hoca.ad:_pas)}</b> öğretmenin panelini görüntülüyorsun. Buradan ödev verebilir, verileri indirebilirsin.</div>`:""}
 ${hoca&&!admin?`<div class="card"><b>${eh(hoca.ad)}</b>${hoca.okul?" · "+eh(hoca.okul):""}
 <div class="muted" style="margin:6px 0 2px">Her sınıfın kendi kodu, karekodu ve ödevi var. Öğrenciler karekodu okutunca ya da bağlantıyı açınca o sınıfa katılır.</div>
 <b>📋 Sınıflarım</b>${(_pm.siniflar||[]).map(c=>{const n=rows.filter(x=>x.grup===c.grup).length;return `<div class="row" style="justify-content:space-between;align-items:center;gap:6px;margin:8px 0"><span style="flex:1;min-width:0"><b>${eh(c.ad)}</b><br><small class="muted">kod ${eh(c.grup)} · ${n} öğrenci</small></span><span><button class="btn gold" data-dv="${eh(c.grup)}">🔗 Davet</button> <button class="btn ghost" data-ad="${eh(c.grup)}">✏️</button></span></div>`}).join("")}
 <div class="row" style="margin-top:6px"><button class="btn ghost" id="sk">➕ Yeni sınıf</button>${_pas?"":`<button class="btn ghost" id="sd">🔑 Şifremi değiştir</button>`}</div></div>`:""}
 <div class="row"><select id="gf" class="sel"><option value="">${admin?"Tüm gruplar":"Tüm sınıflarım"}</option>${admin?`<option value="-" ${_pg==="-"?"selected":""}>Grupsuz (kodsuz) öğrenciler</option>`:""}${SN.map(g=>`<option value="${eh(g.grup)}" ${_pg===g.grup?"selected":""}>${eh(sEt(g.grup))}</option>`).join("")}</select><select id="sf" class="sel"><option value="">Tüm şubeler</option>${sb.map(x=>`<option ${x===sube?"selected":""}>${eh(x)}</option>`).join("")}</select><button class="btn ghost" id="yn">↻ Yenile</button>${admin?`<button class="btn ghost" id="yh">➕ Öğretmen hesabı aç</button>`:""}</div>
 ${admin&&_pm.ogretmenler.length?`<div class="card"><b>👥 Öğretmenler</b>${_pm.ogretmenler.map(t=>`<div class="row" style="justify-content:space-between;align-items:center;margin:8px 0;flex-wrap:wrap;gap:6px"><span style="flex:1 1 100%;min-width:0"><b>${eh(t.ad)}</b><br><small class="muted">${eh(t.kullanici)} · ${eh(_pm.gruplar.filter(c=>c.kullanici===t.kullanici).map(c=>c.ad+" ("+c.grup+")").join(", "))}</small></span><span><button class="btn ghost" data-ac="${eh(t.kullanici)}">👁 Panelini aç</button> <button class="btn ghost" data-sy="${eh(t.kullanici)}">🔑 Şifre yenile</button></span></div>`).join("")}</div>`:""}
 ${admin?`<div class="card"><b>📥 Gelen talepler</b> <span class="muted">${_tl().filter(t=>t.durum==="Yeni").length} yeni</span>${_tl().length?_tl().slice(0,15).map(t=>`<div style="border-top:1px solid #eee;padding:8px 0"><div>${TD[t.durum]||""} <b>${eh(t.baslik)}</b> <small class="muted">· ${eh(t.tur)}</small></div><div class="muted" style="font-size:13px">${eh(t.ad)}${t.okul?" · "+eh(t.okul):""} · ${eh(odTarih(String(t.tarih).slice(0,10)))}</div><div style="margin:4px 0;white-space:pre-wrap">${eh(t.mesaj)}</div>${t.baglanti?`<div>${linkG(t.baglanti)}</div>`:""}${t.yanit?`<div class="muted">💬 ${eh(t.yanit)}</div>`:""}<div class="row" style="margin-top:6px"><button class="btn ghost" data-td="${eh(t.id)}|Bakılıyor">👀 Bakıyorum</button><button class="btn gold" data-td="${eh(t.id)}|Yapıldı">✅ Yapıldı</button><button class="btn ghost" data-ty="${eh(t.id)}">💬 Yanıtla</button><button class="btn ghost" data-tsil="${eh(t.id)}" title="Talebi sil">🗑️ Sil</button></div></div>`).join(""):`<div class="muted" style="margin-top:6px">Henüz talep yok.</div>`}</div>`:""}
 <div class="card"><div class="row" style="justify-content:space-between;align-items:center"><b>📚 Ödevler</b>${admin?"":`<button class="btn gold" id="oa">➕ Ödev ver</button>`}</div>${odArs}${odHTML?`<details id="odl" ${window._odAcik?"open":""} style="margin-top:8px"><summary class="btn ghost" style="display:block;list-style:none;text-align:center;cursor:pointer">📋 Ödev listesi (${odA.length}) — aç / kapat</summary><div class="row" style="margin:8px 0;flex-wrap:wrap"><button class="btn ghost" id="obt" type="button">☑ Tümünü işaretle</button><button class="btn gold" id="obp" type="button">📦 İşaretlileri tek pakete birleştir</button><button class="btn ghost" id="obd" type="button">🗑 İşaretlileri sil</button></div><div id="obf" class="muted"></div>${odHTML}</details>`:(OD.length?"":`<div class="muted" style="margin-top:6px">${admin?"Henüz ödev yok. Ödevi öğretmenler kendi hesabıyla verir.":"Henüz ödev vermedin. Metin, kavram kartı ya da senaryo seçip ödev verebilirsin; öğrenciler sınıf ekranında görür."}</div>`)}</div>
 <div class="card"><b>📄 1. Dönem 2. Yazılı paketi (PDF)</b><div class="muted">MEB biçiminde açık uçlu yazılılar. Öğrenci kâğıdını sınıfa göndermek için PDF kaydedip WhatsApp'tan paylaşabilirsin; öğretmen anahtarı puanlama içindir.</div><div class="row" style="margin-top:6px"><select id="y2g" style="width:auto"><option>9</option><option>10</option><option>11</option></select><button class="btn ghost" id="y2o">Öğrenci kâğıtları</button><button class="btn ghost" id="y2a">Öğretmen anahtarı</button></div></div>
 <div class="card"><b>📥 Öğrenci verilerini indir</b><div class="muted" style="margin:2px 0 8px">${R.length} öğrenci${sube?" · "+eh(sube):""}${admin?" · "+eh(gAd):""} için doğru/yanlış, başarı, süre ve ilerleme.</div><div class="row"><button class="btn gold" id="xl">📊 Excel</button><button class="btn gold" id="pd">📄 PDF</button><button class="btn gold" id="wd">📝 Word</button><button class="btn ghost" id="yd">💾 Yedekle (JSON)</button></div><div id="ifb"></div></div>
 <div class="card"><b>🗂 Öğrenci kayıtları</b><div class="muted" style="margin:2px 0 6px">Aynı sınıf kodu ve aynı ad/takma adla gelen kayıtlar tek öğrenci olarak birleştirilip gösterilir (${R.filter(x=>x._ids.length>1).length} öğrencide birden fazla kayıt var). Fazla kayıtları buradan silebilirsin.</div>${R.some(x=>x._ids.length>1)?`<button class="btn gold" id="fsil">🧹 Fazla kayıtları sil (en yeni kalsın)</button>`:""}<details style="margin-top:6px"><summary>Öğrenciyi tamamen sil…</summary>${R.map(x=>`<div class="row" style="justify-content:space-between;align-items:center;margin:6px 0"><span style="flex:1;min-width:0">${eh(x.adSoyad||x.takma||"?")} <small class="muted">${eh(x.sube||"")} · ${x._ids.length} kayıt</small></span><button class="btn ghost" data-ks="${eh(x._ids.join(","))}">🗑 Sil</button></div>`).join("")}</details><div id="ksf"></div></div>
 <div class="card"><b>💬 Öğrenciye geri bildirim</b><div class="muted" style="margin:2px 0 6px">Öğrenci seç, şablonu seç, düzenle ve kopyala / WhatsApp'tan gönder.</div><select id="gbo" class="sel"><option value="">Öğrenci seç…</option>${R.map((x,i)=>`<option value="${i}">${eh(x.adSoyad||x.takma||"?")}</option>`).join("")}</select><div class="row" style="margin:6px 0;flex-wrap:wrap" id="gbs"></div><textarea id="gbt" rows="4" style="width:100%;box-sizing:border-box;border-radius:10px;border:1px solid #ccd;padding:8px;font:inherit" placeholder="Geri bildirim metni…"></textarea><div class="row" style="margin-top:6px"><button class="btn gold" id="gbk">📋 Kopyala</button><button class="btn ghost" id="gbw">💬 WhatsApp</button><button class="btn ghost" id="gbv">👪 Veli özeti (PDF)</button></div><div id="gbf"></div></div>
 <div class="ozet"><div><b>${R.length}</b>öğrenci</div><div><b>${bugun}</b>bugün aktif</div><div><b>${ort("sure7Dk")} dk</b>ort. 7 günlük süre</div><div><b>%${ort("genelPct")}</b>ort. tamamlama</div><div><b>%${ort("basariPct")}</b>ort. başarı</div><div><b>${ort("xp")}</b>ort. yarışma puanı</div></div>
 ${zor.length?`<div class="card"><b>⚠️ En çok zorlanılan etkinlikler</b><div>${zor.map(z=>`<span class="pill k">${eh(z[0])} · %${z[1]} (${z[2]})</span>`).join("")}</div></div>`:""}
 ${gelmeyen.length?`<div class="card"><b>😴 3+ gündür girmeyenler</b><div>${gelmeyen.map(x=>`<span class="pill">${eh(x.adSoyad||x.takma)}</span>`).join("")}</div></div>`:""}
 ${R.length?"":`<div class="card muted">Henüz öğrenci yok. ${admin?"":"Öğrenciler profillerine sınıf kodunu yazıp birkaç etkinlik yapınca burada görünür."}</div>`}
 ${tabloSec(OD)}
 ${tabloOd(OD,R)||`<div class="tbw"><table class="tb"><tr><th>Öğrenci</th>${th("sube","Şube")}${th("puan","Toplam puan")}<th>Son</th></tr>
 ${R.map(x=>`<tr><td>${eh(x.adSoyad||x.takma||"?")}${x.adSoyad&&x.takma?`<br><small>${eh(x.takma)}</small>`:""}</td><td>${eh(x.sube||"")}</td><td><b>${x.puan||0}</b></td><td>${fark(x)>=999?"-":fark(x)===0?"bugün":fark(x)+" g"}</td></tr>`).join("")}</table></div><p class="muted">Başlığa dokunarak sırala. Toplam puan uygulamadaki tüm etkinliklerden birikir. Ödevin ayrıntısı için yukarıdan ödevi seç.</p>`}
 ${!admin?`<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><b>✉️ Yöneticiye talep</b><button class="btn ghost" id="tf">➕ Talep gönder</button></div><div class="muted" style="margin-top:4px">Eklenmesini istediğin metin, soru ya da etkinlik için yöneticiye yaz.</div>${(_pm.talepler||[]).slice(0,5).map(t=>`<div style="border-top:1px solid #eee;padding:6px 0">${TD[t.durum]||""} <b>${eh(t.baslik)}</b> <small class="muted">· ${eh(t.durum)}</small>${t.yanit?`<div class="muted">💬 ${eh(t.yanit)}</div>`:""}</div>`).join("")}</div>`:""}
 <div class="row" style="justify-content:center"><button class="btn ghost" id="ku" style="opacity:.8">🔒 Bilgilerimi bu cihazdan sil</button></div>`;
 if($("#tsec"))$("#tsec").onchange=e=>{_pt=e.target.value;ogretmenPanel(rows,kod,sube,sirala)};
 $("#geri").onclick=()=>{if(_pas){_pas="";paneleDon(kod)}else sinifSec()};{const gs=$("#gecsel"),gy=$("#gecyon");if(gy)gy.onclick=()=>{_pas="";paneleDon(kod)};if(gs)gs.onchange=async()=>{const u=gs.value;if(!u)return;const eski=_pas;_pas=u;try{const v=await TEL.oku(_pq(_pu,kod));if(v&&v.ok){_pmSet(v);_pg="";ogretmenPanel(v.rows||[],kod);return}}catch(e){}_pas=eski;gs.value="";gs.options[0].textContent="Açılamadı, tekrar dene"}};$("#sf").onchange=e=>ogretmenPanel(rows,kod,e.target.value,sirala);
 if($("#gf"))$("#gf").onchange=e=>{_pg=e.target.value;ogretmenPanel(rows,kod,sube,sirala)};
 $("#ku").onclick=()=>{try{localStorage.removeItem("md_ok");localStorage.removeItem("md_ok2")}catch(e){}$("#ku").textContent="✔ Silindi"};
 $("#yn").onclick=async()=>{try{const v=await TEL.oku(_pq(_pu,kod));if(v&&v.ok){_pmSet(v);ogretmenPanel(v.rows||[],kod,sube,sirala)}}catch(e){}};
 if($("#yh"))$("#yh").onclick=()=>hesapForm(kod);
 if($("#oa"))$("#oa").onclick=()=>odevForm(kod);
 if($("#oa2"))$("#oa2").onclick=()=>odevForm(kod);
 app.querySelectorAll("[data-ac]").forEach(b=>b.onclick=async()=>{const u=b.dataset.ac;if(!u)return;_pas=u;try{const v=await TEL.oku(_pq(_pu,kod));if(v&&v.ok){_pmSet(v);_pg="";ogretmenPanel(v.rows||[],kod);return}}catch(e){}_pas="";b.textContent="Açılamadı"});
 app.querySelectorAll("[data-ok]").forEach(b=>b.onclick=()=>{
  const id=b.dataset.ok,ac=!!b.dataset.oac,kap=b.closest("div[style*='border-top']");if(!kap||kap.querySelector(".okc"))return;
  const kt=document.createElement("div");kt.className="okc card";kt.style.cssText="margin-top:8px;background:#fff4e0;border:2px solid #e0a030";
  kt.innerHTML=`<b>${ac?"Ödev yeniden açılsın mı?":"Ödevin süresi bitirilsin mi?"}</b><div class="muted" style="margin:4px 0">${ac?"Süre kapanışı kaldırılır; sonradan yapanlar da puan alır.":"Bundan sonra bu ödevi yapan öğrenci puan alamaz. Önceden yapanların puanı korunur."}</div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn gold" data-ev>${ac?"Evet, aç":"Evet, bitir"}</button><button class="btn ghost" data-vz>Vazgeç</button></div><div class="muted okm" style="margin-top:6px"></div>`;
  kap.appendChild(kt);
  kt.querySelector("[data-vz]").onclick=()=>kt.remove();
  kt.querySelector("[data-ev]").onclick=async()=>{const m=kt.querySelector(".okm");m.textContent="Kaydediliyor…";
   try{const v=await TEL.oku("islem=odevkapat&u="+encodeURIComponent(_pu)+"&kod="+encodeURIComponent(kod)+"&id="+encodeURIComponent(id)+(ac?"&ac=1":"")+_asq());
    if(v&&v.ok){paneleDon(kod);return}
    m.innerHTML=`<span style="color:#b3261e">${v&&v.hata?eh(v.hata):"Sunucuda bu özellik henüz yüklü değil. Güncel Apps Script ekini yükledikten sonra çalışır."}</span>`}catch(e){m.innerHTML=`<span style="color:#b3261e">Bağlantı kurulamadı.</span>`}}});
 {const g=()=>+$("#y2g").value,o=$("#y2o"),k=$("#y2a");if(o)o.onclick=()=>yaz2PDF(g(),"ogrenci","*");if(k)k.onclick=()=>yaz2PDF(g(),"anahtar","*")}
 app.querySelectorAll("[data-oy]").forEach(b=>b.onclick=()=>{const e=document.getElementById("oy_"+b.dataset.oy);if(e)e.hidden=!e.hidden});
 app.querySelectorAll("[data-oc]").forEach(b=>b.onclick=()=>{const dg=b.dataset.g,AL=(_pm.siniflar&&_pm.siniflar.length)?_pm.siniflar:(_pm.gruplar||[]),ow=(AL.find(c=>c.grup===dg)||{}).kullanici,L=AL.filter(c=>c.grup!==dg&&(!ow||c.kullanici===ow));const box=b.closest("div[style*='border-top']")||b.parentElement;let w=box.querySelector(".ocb");if(w){w.remove();return}
  if(!L.length){alert("Verilecek başka sınıf yok.");return}
  box.insertAdjacentHTML("beforeend",`<div class="ocb" style="margin-top:8px;padding:10px;background:#fff8e1;border:2px solid #f0c75e;border-radius:12px"><b>Bu ödev hangi sınıflara da verilsin?</b>${L.map(c=>`<label style="display:flex;gap:8px;align-items:center;margin:8px 0;font-size:16px"><input type="checkbox" class="occ" value="${eh(c.grup)}" style="width:22px;height:22px"> ${eh(c.ad)}</label>`).join("")}<button class="btn gold ocv" type="button">Ver</button> <span class="ocf muted"></span></div>`);
  w=box.querySelector(".ocb");w.querySelector(".ocv").onclick=async()=>{const K=[...w.querySelectorAll(".occ:checked")].map(x=>x.value),f=w.querySelector(".ocf");if(!K.length){f.textContent="Sınıf seç.";return}f.textContent="Veriliyor…";let hata=0,msj=[];
   for(const g of K){try{const v=await TEL.oku("islem=odevver&u="+encodeURIComponent(_pu)+"&kod="+encodeURIComponent(kod)+"&grup="+encodeURIComponent(g)+"&hedef="+encodeURIComponent(b.dataset.h)+"&ad="+encodeURIComponent(b.dataset.a)+"&son="+encodeURIComponent(b.dataset.s)+_asq());if(!(v&&v.ok)){hata++;msj.push((v&&v.hata)||"yanıt yok")}}catch(e){hata++;msj.push("bağlantı kurulamadı")}}
   if(hata)f.textContent=hata+" sınıfta verilemedi: "+[...new Set(msj)].join(", ");else paneleDon(kod)}});
 const obSec=()=>[...app.querySelectorAll(".obk:checked")];
 const obSil=async L=>{for(const c of L){try{await TEL.oku("islem=odevsil&u="+encodeURIComponent(_pu)+"&kod="+encodeURIComponent(kod)+"&id="+encodeURIComponent(c.value)+_asq())}catch(e){}}};
 if($("#obt"))$("#obt").onclick=()=>{const k=app.querySelectorAll(".obk"),h=[...k].every(c=>c.checked);k.forEach(c=>c.checked=!h)};
 if($("#obd"))$("#obd").onclick=async()=>{const L=obSec();if(!L.length){$("#obf").textContent="Önce silinecek ödevleri işaretle.";return}if(!confirm("DİKKAT: "+L.length+" ödev silinirse öğrencilerin bu ödevlere ait puan ve sonuçları da sıfırlanır. Yine de silinsin mi?"))return;$("#obf").textContent="Siliniyor…";await obSil(L);paneleDon(kod)};
 if($("#obp"))$("#obp").onclick=async()=>{const L=obSec();if(L.length<2){$("#obf").textContent="Birleştirmek için en az 2 ödev işaretle.";return}
  if(!confirm(L.length+" ödev, her sınıf için tek paket olarak birleştirilsin ve eskileri silinsin mi?\n\nDİKKAT: Eski ödevlerin puanları sıfırlanır; öğrenciler uygulamayı açtıkça yeni pakete göre yeniden hesaplanır."))return;$("#obf").textContent="Birleştiriliyor…";
  const G={};L.forEach(c=>{(G[c.dataset.g]=G[c.dataset.g]||[]).push(c)});let hata=0;
  for(const g in G){const h=[...new Set(G[g].flatMap(c=>odParca(c.dataset.h)).filter(Boolean))],son=G[g].map(c=>c.dataset.s).filter(Boolean).sort().pop()||"";
   try{const K=[];let c=[],n=2;for(const x of h){if(c.length&&(c.length>=25||n+x.length+1>1100)){K.push(c);c=[];n=2}c.push(x);n+=x.length+1}if(c.length)K.push(c);let tamam=true;
    for(let ci=0;ci<K.length;ci++){const v=await TEL.oku("islem=odevver&u="+encodeURIComponent(_pu)+"&kod="+encodeURIComponent(kod)+"&grup="+encodeURIComponent(g)+"&hedef="+encodeURIComponent("p|"+K[ci].join("~"))+"&ad="+encodeURIComponent("Ödev paketi"+(K.length>1?" "+(ci+1)+"/"+K.length:"")+": "+K[ci].length+" bölüm")+"&son="+encodeURIComponent(son)+_asq());if(!(v&&v.ok))tamam=false}
    if(tamam)await obSil(G[g]);else hata++}catch(e){hata++}}
  if(hata){$("#obf").textContent="Bazı sınıflarda paket oluşturulamadı; o sınıfların eski ödevleri silinmedi."}else paneleDon(kod)};
 app.querySelectorAll("[data-os]").forEach(b=>b.onclick=async()=>{if(!confirm("DİKKAT: Bu ödev silinirse öğrencilerin bu ödeve ait puan ve sonuçları da sıfırlanır (aynı ödevi yeniden versen bile hemen geri gelmez). Yine de silinsin mi?"))return;
  try{const v=await TEL.oku("islem=odevsil&u="+encodeURIComponent(_pu)+"&kod="+encodeURIComponent(kod)+"&id="+encodeURIComponent(b.dataset.os)+_asq());if(v&&v.ok)paneleDon(kod);else b.textContent="!"}catch(e){b.textContent="!"}});
 app.querySelectorAll("[data-sy]").forEach(b=>b.onclick=async()=>{const u=b.dataset.sy;if(!u||!confirm(u+" için yeni şifre üretilsin mi? Eski şifre geçersiz olur."))return;
  try{const v=await TEL.oku("islem=sifreyenile&kod="+encodeURIComponent(kod)+"&kullanici="+encodeURIComponent(u));if(v&&v.ok)hesapSonuc(v,kod,"🔑 Yeni şifre");else b.textContent="Olmadı"}catch(e){b.textContent="Bağlantı yok"}});
 if($("#sd"))$("#sd").onclick=async()=>{const y=prompt("Yeni şifre (en az 6 karakter):");if(!y)return;
  try{const v=await TEL.oku("islem=sifredegistir&u="+encodeURIComponent(_pu)+"&kod="+encodeURIComponent(kod)+"&yeni="+encodeURIComponent(y));
   if(v&&v.ok){try{if(_kayitOku()){localStorage.setItem("md_ok",_pu+"\n"+y);localStorage.setItem("md_ok2",_pu+"\n"+y)}}catch(e){}$("#sd").textContent="✔ Değişti";ogretmenPanel(rows,y,sube,sirala)}else alert((v&&v.hata)||"Değiştirilemedi.")}catch(e){alert("Bağlantı kurulamadı.")}};
 if($("#tf"))$("#tf").onclick=()=>talepForm(kod);
 app.querySelectorAll("[data-td]").forEach(b=>b.onclick=async()=>{const [id,d]=b.dataset.td.split("|");try{const v=await TEL.oku("islem=talepdurum&kod="+encodeURIComponent(kod)+"&id="+encodeURIComponent(id)+"&durum="+encodeURIComponent(d));if(v&&v.ok)paneleDon(kod);else b.textContent="!"}catch(e){b.textContent="!"}});
app.querySelectorAll("[data-tsil]").forEach(b=>b.onclick=async()=>{if(!confirm("Bu talep silinsin mi?"))return;const id=b.dataset.tsil;let sunucu=false;try{const v=await TEL.oku("islem=talepsil&kod="+encodeURIComponent(kod)+"&id="+encodeURIComponent(id));sunucu=!!(v&&v.ok)}catch(e){}
  if(!sunucu){try{const g=_tgiz();g.push(String(id));localStorage.setItem("md_tgiz",JSON.stringify(g))}catch(e){}}
  _pm.talepler=(_pm.talepler||[]).filter(t=>String(t.id)!==String(id));paneleDon(kod)});
 if($("#odarsiv"))$("#odarsiv").addEventListener("toggle",e=>{window._arAcik=e.target.open});
 if($("#odl"))$("#odl").addEventListener("toggle",e=>{window._odAcik=e.target.open});
 app.querySelectorAll("[data-ty]").forEach(b=>b.onclick=async()=>{const y=prompt("Öğretmene kısa yanıtın:");if(y===null)return;const t=(_pm.talepler||[]).find(x=>x.id===b.dataset.ty);
  try{const v=await TEL.oku("islem=talepdurum&kod="+encodeURIComponent(kod)+"&id="+encodeURIComponent(b.dataset.ty)+"&durum="+encodeURIComponent(t&&t.durum==="Yeni"?"Bakılıyor":(t?t.durum:"Bakılıyor"))+"&yanit="+encodeURIComponent(y));if(v&&v.ok)paneleDon(kod);else b.textContent="!"}catch(e){b.textContent="!"}});
 app.querySelectorAll("[data-dv]").forEach(b=>b.onclick=()=>davetEkran((_pm.siniflar||[]).find(c=>c.grup===b.dataset.dv),kod));
 if($("#sk"))$("#sk").onclick=async()=>{const ad=prompt("Yeni sınıfın adı (örn. 9/A):");if(!ad||!ad.trim())return;
  try{const v=await TEL.oku("islem=sinifekle&u="+encodeURIComponent(_pu)+"&kod="+encodeURIComponent(kod)+"&ad="+encodeURIComponent(ad.trim())+_asq());if(v&&v.ok)paneleDon(kod);else alert((v&&v.hata)||"Sınıf açılamadı.")}catch(e){alert("Bağlantı kurulamadı.")}};
 app.querySelectorAll("[data-ad]").forEach(b=>b.onclick=async()=>{const c=(_pm.siniflar||[]).find(x=>x.grup===b.dataset.ad);const ad=prompt("Sınıfın yeni adı:",c?c.ad:"");if(!ad||!ad.trim())return;
  try{const v=await TEL.oku("islem=sinifadi&u="+encodeURIComponent(_pu)+"&kod="+encodeURIComponent(kod)+"&grup="+encodeURIComponent(b.dataset.ad)+"&ad="+encodeURIComponent(ad.trim())+_asq());if(v&&v.ok)paneleDon(kod);else alert((v&&v.hata)||"Değiştirilemedi.")}catch(e){alert("Bağlantı kurulamadı.")}});
 const meta={etiket:gAd,okul:hoca?hoca.okul:"",sube,odevler:OD};
 const ver=(uz,fn)=>()=>{if(!R.length){$("#ifb").innerHTML=`<div class="fb bad">İndirilecek öğrenci yok.</div>`;return}
  try{if(uz==="pdf"){RAPOR.pdf(R,meta);return}RAPOR.indir(fn(R,meta),RAPOR.dosyaAd(meta,uz));$("#ifb").innerHTML=`<div class="fb ok">✔ Hazırlandı (${uz==="xlsx"?"Excel":"Word"})</div>`}catch(e){$("#ifb").innerHTML=`<div class="fb bad">Dosya hazırlanamadı.</div>`}};
 {const sil=async(ids,b)=>{if(b.dataset.on!=="1"){b.dataset.on="1";b.dataset.m=b.textContent;b.textContent="Emin misin? Tekrar dokun";setTimeout(()=>{b.dataset.on="";b.textContent=b.dataset.m},4000);return}
   b.disabled=true;try{const v=await TEL.oku("islem=ogrsil&u="+encodeURIComponent(_pu)+"&kod="+encodeURIComponent(kod)+"&ids="+encodeURIComponent(ids.join(","))+_asq());if(v&&v.ok)paneleDon(kod);else{b.disabled=false;$("#ksf").innerHTML=`<div class="fb bad">${eh((v&&v.hata)||"Silinemedi. (Apps Script güncel sürümde mi?)")}</div>`}}catch(e){b.disabled=false;$("#ksf").innerHTML=`<div class="fb bad">Bağlantı kurulamadı.</div>`}};
  if($("#fsil"))$("#fsil").onclick=function(){sil(R.reduce((a,x)=>a.concat(x._ids.slice(1)),[]),this)};
  app.querySelectorAll("[data-ks]").forEach(b=>b.onclick=function(){sil(this.dataset.ks.split(","),this)})}
 $("#yd").onclick=()=>{if(!R.length){$("#ifb").innerHTML=`<div class="fb bad">Yedeklenecek öğrenci yok.</div>`;return}
  try{const t=new Date().toISOString().slice(0,10);RAPOR.indir(new Blob([JSON.stringify({yedek:"Metin Dedektifi",tarih:new Date().toISOString(),etiket:gAd,sube,odevler:OD,ogrenciler:R},null,1)],{type:"application/json"}),"Yedek_"+String(gAd||"tum").replace(/[^\wÇĞİÖŞÜçğıöşü-]+/g,"_")+"_"+t+".json");$("#ifb").innerHTML=`<div class="fb ok">✔ Yedek indirildi (${R.length} öğrenci)</div>`}catch(e){$("#ifb").innerHTML=`<div class="fb bad">Yedek hazırlanamadı.</div>`}};
 {const SB=[["👍 Genel iyi","{ad}, düzenli çalışmanı görüyorum, böyle devam et. Doğruluk oranını biraz daha artırmak için yanlış yaptığın soruların açıklamalarını tekrar oku."],["⏱ Süre","{ad}, bu hafta çalışma süren düşük kaldı. Günde 15 dakikayı hedefleyelim; küçük ama düzenli çalışma daha etkili."],["🎯 Doğruluk","{ad}, etkinlikleri tamamlıyorsun ama doğruluk oranın düşük. Acele etmeden soruyu iki kez oku, sonra cevapla."],["🌟 Tebrik","Tebrikler {ad}! Bu haftaki başarın çok güzel. Şimdi bir üst zorluğa geçmeye hazırsın."],["📌 Eksik ödev","{ad}, teslim edilmemiş ödevin var. Uygulamadaki ödev kartından kaldığın yerden devam edebilirsin."]];
  const g=$("#gbo"),t=$("#gbt");$("#gbs").innerHTML=SB.map((x,i)=>`<button class="btn ghost" data-sb="${i}">${x[0]}</button>`).join("");
  const ad=()=>{const x=R[+g.value];return x?String(x.adSoyad||x.takma||"").split(" ")[0]:"Merhaba"};
  const oto=()=>{const x=R[+g.value];if(!x)return;const b=+x.basariPct||0,d=+x.sure7Dk||0;t.value=SB[b>=80?3:d<30?1:b<60?2:0][1].replace("{ad}",ad())};
  g.onchange=oto;app.querySelectorAll("[data-sb]").forEach(b=>b.onclick=()=>{t.value=SB[+b.dataset.sb][1].replace("{ad}",ad())});
  $("#gbk").onclick=async()=>{try{await navigator.clipboard.writeText(t.value);$("#gbf").innerHTML=`<div class="fb ok">✔ Kopyalandı</div>`}catch(e){t.select();document.execCommand("copy");$("#gbf").innerHTML=`<div class="fb ok">✔ Kopyalandı</div>`}};
  $("#gbv").onclick=()=>{const x=R[+g.value];if(!x){$("#gbf").innerHTML=`<div class="fb bad">Önce öğrenci seç.</div>`;return}RAPOR.veli(x,meta,t.value)};
  $("#gbw").onclick=()=>{if(t.value.trim())window.open("https://wa.me/?text="+encodeURIComponent(t.value),"_blank")}}
 $("#xl").onclick=ver("xlsx",RAPOR.xlsx);$("#wd").onclick=ver("docx",RAPOR.docx);$("#pd").onclick=ver("pdf");
 app.querySelectorAll("th[data-o]").forEach(h=>h.onclick=()=>ogretmenPanel(rows,kod,sube,h.dataset.o));toTop();
}

/* --- ekranlara bağlama --- */
const _salon0=salon;salon=function(){_salon0();
 const P=S.prof,l=document.querySelector(".lig");
 if(l)l.insertAdjacentHTML("afterend",`<div class="mod" id="mp"><span class="ik">🏅</span><div><b>${P&&P.takma?"Profilim: "+eh(P.takma):"Sıralamaya katıl"}</b><div class="muted">${P&&P.takma?`${eh(P.okul||"")} ${eh(P.sube||"")} · değiştirmek için dokun`:"Takma ad seç; öğretmenin gelişimini görsün"}</div></div></div>`);
 app.insertAdjacentHTML("beforeend",`<div class="mod" id="m5"><span class="ik">📊</span><div><b>Sıralama</b><div class="muted">Genel, okul ve sınıf sıralaması</div></div></div>`);
 $("#mp").onclick=()=>profilForm(salon);$("#m5").onclick=()=>siralama();
};
const _sinifSec0=sinifSec;sinifSec=function(){_sinifSec0();app.insertAdjacentHTML("beforeend",`<div class="row" style="justify-content:center;margin-top:6px"><button class="btn ghost" id="ogr" style="opacity:.75">👩‍🏫 Öğretmen paneli</button></div>`);$("#ogr").onclick=()=>ogretmenGiris()};

/* ilk ekran app.js içinde çizildi; sarmalayıcılarla yeniden çiz */
$("#snf").onclick=sinifSec;S.sinif?sinifHome():sinifSec();
/* davet ekranı, bütün betikler ilk ekranı çizdikten sonra açılır (yoksa üzerine yazılabilir) */
if(document.readyState==="complete")setTimeout(davetKontrol,0);else addEventListener("load",()=>setTimeout(davetKontrol,0));

/* açılışta ve düzenli aralıklarla cihazlar arası ilerleme eşitleme */
setTimeout(()=>{try{TEL.esitle()}catch(e){}},4000);
setInterval(()=>{if(!document.hidden){try{TEL.esitle()}catch(e){}}},600000);
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}

_kayitOku();
/* etkinlik oldukça oturum süresi uzar; yalnızca birkaç saat hiç kullanılmazsa şifre yeniden istenir */
(function(){let son=0;const yenile=()=>{const n=Date.now();if(n-son<30000)return;son=n;try{if(localStorage.getItem("md_ok")||localStorage.getItem("md_ok2"))localStorage.setItem("md_ok_t",String(n))}catch(e){}};
 ["pointerdown","keydown","touchstart","scroll"].forEach(t=>addEventListener(t,yenile,{passive:true,capture:true}));
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)return;yenile()});})();
