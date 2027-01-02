"use strict";
/* ===== ÖDEV: öğretmen verir, öğrenci sınıf ekranında görür, yapılınca panelde işaretlenir ===== */
const odTarih=t=>{const m=String(t||"").match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?m[3]+"."+m[2]+"."+m[1]:""};
const odGecti=t=>{const m=String(t||"").match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?new Date(+m[1],+m[2]-1,+m[3],23,59,59)<new Date():false};
/* haftalık paket: hedef "p|parça~parça~…" biçimindedir */
const odParca=h=>String(h).startsWith("p|")?String(h).slice(2).split("~").filter(Boolean):[String(h)];
const ddKayit=()=>{try{return JSON.parse(localStorage.getItem("md_dd")||"{}")||{}}catch(e){return{}}};
function odYapildi(h){if(String(h).startsWith("p|"))return odParca(h).every(odYapildi);const p=String(h).split("|");
 if(p[0]==="d"&&p.length===3){const K=ddKayit();if(/^\*\d+$/.test(p[2])){const g=+p[2].slice(1),l=(((window.DKAT||{})[p[1]]||{}).l||[]).filter(x=>x.g===g);return l.length>0&&l.every(x=>K[p[1]+"|"+x.id])}return !!K[p[1]+"|"+p[2]]}
 if(p[0]==="m"&&p.length===2){const m=METINLER.find(x=>x.id===p[1]);if(!m)return false;const l=oyl(m);return l.length>0&&l.every(o=>isDone(dkey(m,o.k)))}
 if(p[0]==="s"&&/^y\d+$/.test(p[1])){const l=SENARYOLAR.filter(x=>x.sinif===+p[1].slice(1));return l.length>0&&l.every(x=>isDone("s|"+x.id))}
 if(p[0]==="z"&&/^g\d+$/.test(p[1])){const l=(window.YAZ2||[]).filter(x=>x.sinif===+p[1].slice(1));return l.length>0&&l.every(x=>isDone("z|"+x.id))}
 return isDone(h)}
function odAc(h){const p=String(h).split("|");
 try{
  if(p[0]==="p")return window.paketEkran&&window.paketEkran(h);
  if(p[0]==="d"){location.href="diger-dersler/"+p[1]+"/index.html#odev="+p[2];return}
  if(p[0]==="w"){S.sinif=9;save();try{applyTheme()}catch(e){}return window.tamamEtkinlik&&window.tamamEtkinlik(p[1])}
  if(p[0]==="c")return kart(p[1]);
  if(p[0]==="z"){if(/^g\d+$/.test(p[1])){S.sinif=+p[1].slice(1);save();try{applyTheme()}catch(e){}return yaz2Liste()}const v=(window.YAZ2||[]).find(x=>x.id===p[1]);if(v){S.sinif=v.sinif;save();try{applyTheme()}catch(e){}return yaz2Giris(v.id)}return}
  if(p[0]==="s"&&/^y\d+$/.test(p[1])){S.sinif=+p[1].slice(1);save();try{applyTheme()}catch(e){}return senaryoListe()}
  if(p[0]==="s")return senaryo(p[1]);
  const m=METINLER.find(x=>x.id===p[1]);if(!m)return;
  if(m.sinif!==S.sinif){S.sinif=m.sinif;save();try{applyTheme()}catch(e){}}
  if(p.length===3)return oyun(m,p[2]);
  return metin(m.id);
 }catch(e){}}
const odListe=()=>(S.tel&&S.tel.odevListe)||[];

/* --- yapılan ödevler yükle: yapıldı bilgisi kalıcı (bir kez yapılan geri alınmaz) --- */
function odTamam(){S.tel.odevYapildi=S.tel.odevYapildi||{};let d=false;
 odListe().forEach(o=>{if(!S.tel.odevYapildi[o.id]&&odYapildi(o.hedef)){S.tel.odevYapildi[o.id]=1;d=true}});
 if(d)save();return Object.keys(S.tel.odevYapildi)}
if(window.TEL){const _p=TEL.payload;TEL.payload=function(){const o=_p.call(this);try{o.odev=odTamam()}catch(e){o.odev=[]}return o}}

async function odYukle(){
 if(!(S.prof&&S.prof.grup&&CFG().endpoint))return false;
 try{const v=await TEL.oku("islem=odevler&grup="+encodeURIComponent(S.prof.grup));
  if(v&&v.ok){const eski=JSON.stringify(odListe());S.tel.odevListe=v.odevler||[];if(JSON.stringify(S.tel.odevListe)!==eski){save();_dirty=true}return true}}catch(e){}
 return false}

/* --- öğrenci: sınıf ekranında "Ödevlerim" --- */
function odKartHTML(){
 const L=odListe().map(o=>({...o,d:odYapildi(o.hedef)}));if(!L.length)return"";
 L.sort((a,b)=>(a.d-b.d)||String(a.son||"9999").localeCompare(String(b.son||"9999")));
 const bek=L.filter(x=>!x.d).length;
 return`<b>📚 Ödevlerim</b> <span class="muted">${bek?bek+" bekliyor":"hepsi tamam 🎉"}</span>`+L.slice(0,8).map(o=>{const g=!o.d&&odGecti(o.son),kp=!o.d&&o.kapat;
  return`<div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-top:8px"><span style="flex:1;min-width:0">${o.d?"✅":kp?"⛔":g?"⏰":"⏳"} ${eh(o.ad)}${o.son?`<br><small class="muted">Son: ${odTarih(o.son)}${kp?" · süre bitti, puan verilmez":g?" · süresi geçti":""}</small>`:""}</span><button class="btn ${o.d?"ghost":"gold"}" data-od="${eh(o.id)}">${o.d?"Tekrar":"Başla"}</button></div>`}).join("");
}
function odKartCiz(){
 const kt=document.getElementById("odevk");const h=odKartHTML();
 if(!h){if(kt)kt.remove();return}
 if(!kt){const hedef=app.querySelector(".dash")||app.querySelector(".hero")||app.querySelector(".kapi-ust")||app.querySelector("h2");const html=`<div class="card" id="odevk">${h}</div>`;
  if(hedef)hedef.insertAdjacentHTML("afterend",html);else app.insertAdjacentHTML("afterbegin",html)}else kt.innerHTML=h;
 app.querySelectorAll("[data-od]").forEach(b=>b.onclick=()=>{const o=odListe().find(x=>x.id===b.dataset.od);if(o)odAc(o.hedef)})}
if(typeof sinifHome==="function"){const _sh=sinifHome;sinifHome=function(){_sh.apply(this,arguments);
 try{if(S.prof&&S.prof.grup){const ilk=app.firstElementChild;odKartCiz();odYukle().then(ok=>{if(ok&&app.firstElementChild===ilk||ok&&document.getElementById("odevk"))odKartCiz()})}}catch(e){}}}
if(S.prof&&S.prof.grup)setTimeout(()=>odYukle(),1500);

/* --- öğretmen: ödev ver ekranı --- */
function odSecenek(tur,g){
 if(tur==="d"){const e=document.getElementById("odc"),k=(window.DKAT||{})[e?e.value:""];if(!k)return[];const l=k.l.filter(x=>x.g===g);return l.length?[{id:"*"+g,ad:"Tüm senaryolar ("+l.length+")"},...l.map(x=>({id:x.id,ad:"Senaryo "+x.n+" · "+x.t}))]:[]}
 if(tur==="w")return g===9&&window.TAMAM_VERI?window.TAMAM_VERI.TAM.map(x=>({id:x.id,ad:x.tur+" tamamlama · "+(x.ip.t==="gorsel"?"görselden":x.ip.t==="atasozu"?"atasözünden":"konudan")})):[];
 if(tur==="m")return METINLER.filter(m=>m.sinif===g).map(m=>({id:m.id,ad:m.baslik}));
 if(tur==="c")return KARTLAR.filter(k=>!k.sinif||k.sinif.includes(g)).map(k=>({id:k.id,ad:k.baslik}));
 if(tur==="z"){const l=(window.YAZ2||[]).filter(x=>x.sinif===g);return l.length?[{id:"*",ad:"Tüm paket ("+l.length+" yazılı)"},...l.map(x=>({id:x.id,ad:x.baslik}))]:[]}
 const sl=SENARYOLAR.filter(s=>s.sinif===g).map(s=>({id:s.id,ad:s.baslik}));
 if(tur==="y")return sl.length?[{id:"*",ad:"Tüm senaryolar ("+sl.length+")"},...sl]:[];
 return sl}

/* --- Yıllık plana göre sıradaki paket önerisi --- */
function odPlanDizi(g){
 const PL=(window.__PLAN||{})[g];if(!PL)return[];const out=[],kv=new Map((window.KARTLAR||[]).map(k=>[k.id,k]));
 const kartlar=(l,tm)=>l.forEach(id=>{const k=kv.get(id);if(k&&(!k.sinif||k.sinif.includes(g)))out.push({t:"c",id,ad:"Kavram kartı: "+k.baslik,hedef:"c|"+id,tema:tm,kaz:k.cikti||""})});
 PL.filter(x=>x[0].startsWith("🧭")).forEach(x=>kartlar(x[1],"Temel beceriler · "+x[0].replace(/^\S+\s*/,"")));
 let ti=0;
 PL.filter(x=>x[0].startsWith("📖")).forEach(x=>{ti++;const tm=x[0].replace(/^\S+\s*/,"");kartlar(x[1],tm);
  METINLER.filter(m=>m.sinif===g&&m.tema===ti).forEach(m=>out.push({t:"m",id:m.id,ad:"Metin: "+m.baslik,hedef:"m|"+m.id,tema:tm,kaz:"Metin etkinlikleri · "+m.tur+" (okuma, kanıt, yorum, söz sanatı)"}))});
 PL.filter(x=>!x[0].startsWith("🧭")&&!x[0].startsWith("📖")).forEach(x=>kartlar(x[1],x[0].replace(/^\S+\s*/,"")));
 return out}
function odOneri(grup,g){
 const dizi=odPlanDizi(g),ver=(_pm.odevler||[]).filter(o=>o.grup===grup).flatMap(o=>odParca(o.hedef||""));
 const yapildi=p=>ver.some(h=>h===p.hedef||h.startsWith(p.hedef+"|"));
 const kalan=dizi.filter(p=>!yapildi(p));
 return{dizi,kalan,biten:dizi.length-kalan.length}}
function odDk(t,id,g,oe){
 if(t==="d"){if(id[0]==="*"){const e=document.getElementById("odc"),k=(window.DKAT||{})[e?e.value:""];return(k?k.l.filter(x=>x.g===+id.slice(1)).length:1)*40}return 40}
 if(t==="c")return 4;if(t==="w")return 10;
 if(t==="m"){const m=METINLER.find(x=>x.id===id);if(!m)return 15;if(oe)return 5;return Math.min(40,4+Math.round(oyl(m).length*3))}
 if(t==="s")return 15;
 if(t==="y"){if(id==="*")return SENARYOLAR.filter(x=>x.sinif===g).length*15;return 15}
 if(t==="z"){if(id==="*")return (window.YAZ2||[]).filter(x=>x.sinif===g).length*25;return 25}
 return 10}
function odevForm(kod){
 app.innerHTML=`<button class="btn ghost" id="geri">← Panele dön</button><h2>📚 Ödev ver</h2><div class="pf">
 <div id="oner"></div>
 <label>Ödev türü</label><select id="ot"><option value="m">Metin / metin etkinliği</option><option value="c">Kavram kartı</option><option value="s">Senaryo</option><option value="y">Yazılıya hazırlık</option><option value="z">1. Dönem 2. Yazılı paketi (açık uçlu)</option><option value="w">Yazarlık: metin tamamlama (9. sınıf)</option><option value="d">Diğer dersler: yazılı senaryosu (Coğrafya, Fizik, Biyoloji…)</option></select>
 <div id="odcw" style="display:none"><label>Ders</label><select id="odc">${Object.entries(window.DKAT||{}).map(([k,v])=>`<option value="${k}">${v.ad}</option>`).join("")}</select></div>
 <label>Sınıf düzeyi</label><select id="og"><option>9</option><option>10</option><option>11</option></select>
 <label>Konu <small class="muted">(birden fazla seçebilirsin)</small></label><div id="oi" style="max-height:260px;overflow:auto;border:2px solid #d8cfb8;border-radius:12px;padding:6px 10px;background:#fff"></div><div id="osr" style="margin:6px 0;font-weight:700;color:#7a4a00"></div><div class="row" style="margin:4px 0"><button type="button" class="btn ghost" id="otum">Tümünü seç</button><button type="button" class="btn ghost" id="otem">Temizle</button></div>
 <div id="oek"></div>
 <label>Hangi sınıflara verilsin?</label><div id="osn" style="margin:4px 0 10px">${((_pm.siniflar)||[]).map(c=>`<label style="display:flex;gap:8px;align-items:center;font-size:15px;color:#222;font-weight:500;margin:6px 0"><input type="checkbox" class="osc" value="${eh(c.grup)}" ${(!_pg||_pg===c.grup)?"checked":""} style="width:auto;margin:0"> ${eh(c.ad)}</label>`).join("")||`<div class="muted">Önce bir sınıf aç.</div>`}</div>
 <label>Son teslim tarihi (isteğe bağlı)</label><input id="os" type="date">
 <button class="btn gold" id="ov">Ödevi ver</button></div><div id="fb"></div>`;
 const sure=()=>{const t=$("#ot").value,g=+$("#og").value,oe=$("#oe")?$("#oe").value:"",ch=[...app.querySelectorAll(".oik:checked")],tp=ch.reduce((a,c)=>a+odDk(t,c.value,g,ch.length===1?oe:""),0);
  $("#osr").innerHTML=ch.length?`⏱ Tahmini yapma süresi: yaklaşık ${tp>=60?Math.floor(tp/60)+" sa "+(tp%60?tp%60+" dk":""):tp+" dk"} <small class="muted">(${ch.length} konu, öğrenci başına)</small>`:`<span class="muted" style="font-weight:400">Konu seçince tahmini süre burada görünür.</span>`};
 const dol=()=>{const t=$("#ot").value,g=+$("#og").value;$("#odcw").style.display=t==="d"?"":"none";$("#oi").innerHTML=odSecenek(t,g).map(x=>`<label style="display:flex;gap:8px;align-items:flex-start;font-size:15px;color:#222;font-weight:500;margin:7px 0"><input type="checkbox" class="oik" value="${eh(x.id)}" style="width:auto;margin:3px 0 0"> <span>${eh(x.ad)} <small class="muted">· ~${odDk(t,x.id,g,"")} dk</small></span></label>`).join("")||`<div class="muted">(bu düzeyde yok)</div>`;app.querySelectorAll(".oik").forEach(c=>c.onchange=ek);ek()},
  ek=()=>{const t=$("#ot").value;if(t!=="m"){$("#oek").innerHTML="";sure();return}const sc=[...app.querySelectorAll(".oik:checked")];const m=sc.length===1?METINLER.find(x=>x.id===sc[0].value):null;
   $("#oek").innerHTML=m?`<label>Hangi etkinlik?</label><select id="oe"><option value="">Tüm etkinlikler</option>${oyl(m).map(o=>`<option value="${eh(o.k)}">${eh(o.ad)}</option>`).join("")}</select>`:"";if($("#oe"))$("#oe").onchange=sure;sure()};
 $("#ot").onchange=dol;$("#og").onchange=dol;$("#odc").onchange=dol;$("#otum").onclick=()=>{app.querySelectorAll(".oik").forEach(c=>c.checked=true);ek()};$("#otem").onclick=()=>{app.querySelectorAll(".oik").forEach(c=>c.checked=false);ek()};dol();
 const oGrade=()=>{const c=[...app.querySelectorAll(".osc:checked")][0];const gr=c?c.value:"";const sn=(_pm.siniflar||[]).find(x=>x.grup===gr);const m=sn&&String(sn.ad||"").match(/\b(9|10|11)\b/);return{grup:gr,g:m?+m[1]:+$("#og").value,ad:sn?sn.ad:""}};
 function onerCiz(){const k=oGrade(),R=odOneri(k.grup,k.g),box=$("#oner");if(!box)return;
  if(!R.dizi.length){box.innerHTML="";return}
  if(!R.kalan.length){box.innerHTML=`<div class="card" style="background:#e8f6ea"><b>🎉 ${eh(k.ad||"Bu sınıf")} için ${k.g}. sınıf planındaki tüm paketler verilmiş.</b></div>`;return}
  const p=R.kalan[0],nx=R.kalan.slice(1,4);
  box.innerHTML=`<div class="card" style="background:#fff8e1;border:2px solid #f0c75e"><b>💡 Önerilen sıradaki paket</b> <span class="muted">· ${eh(k.ad||"")} ${k.g}. sınıf · plan: ${R.biten}/${R.dizi.length}</span>
   <div style="margin:8px 0"><b style="font-size:17px">${eh(p.ad)}</b><br><span class="muted">${eh(p.tema)}</span>${p.kaz?`<br><span class="muted">Kazanım/içerik: ${eh(p.kaz)}</span>`:""}</div>
   <button class="btn gold" id="onkul">✔ Bu paketi kullan</button>
   ${nx.length?`<details style="margin-top:8px"><summary class="muted">Sonraki öneriler</summary>${nx.map((x,i)=>`<div class="row" style="justify-content:space-between;align-items:center;gap:8px;margin-top:6px"><span style="flex:1;min-width:0;font-size:14px">${eh(x.ad)}<br><small class="muted">${eh(x.tema)}</small></span><button class="btn ghost" data-on="${i}">Seç</button></div>`).join("")}</details>`:""}
   <div class="muted" style="margin-top:6px;font-size:13px">Öneri, ders kitabındaki tema sırasına göre bu sınıfa daha önce verdiğin ödevlere bakılarak yapılır. Dilersen aşağıdan başka bir ödev seçebilirsin.</div></div>`;
  const sec=x=>{$("#ot").value=x.t;$("#og").value=String(k.g);dol();app.querySelectorAll(".oik").forEach(c=>c.checked=c.value===x.id);ek();$("#ov").scrollIntoView({behavior:"smooth",block:"center"});$("#fb").innerHTML=`<div class="fb ok">✔ “${eh(x.ad)}” seçildi. Sınıfı ve son teslim tarihini kontrol edip <b>Ödevi ver</b>’e bas.</div>`};
  $("#onkul").onclick=()=>sec(p);box.querySelectorAll("[data-on]").forEach(b=>b.onclick=()=>sec(nx[+b.dataset.on]))}
 app.querySelectorAll(".osc").forEach(c=>c.onchange=onerCiz);onerCiz();
 $("#geri").onclick=()=>paneleDon(kod);
 $("#ov").onclick=async()=>{const t=$("#ot").value,ids=[...app.querySelectorAll(".oik:checked")].map(c=>c.value),f=$("#fb");if(!ids.length){f.innerHTML=`<div class="fb bad">En az bir konu seç.</div>`;return}
  const adlar={m:"Metin",c:"Kart",w:"Yazarlık (metin tamamlama)",s:"Senaryo",y:"Yazılıya hazırlık",z:"Yazılı paketi",d:"Diğer ders yazılısı"},liste=odSecenek(t,+$("#og").value);
  const mk=id=>{const sec=liste.find(x=>x.id===id);let hedef=t+"|"+id,ad=adlar[t]+": "+(sec?sec.ad:id);
  if(t==="d"){const c=$("#odc").value,dn=(window.DKAT[c]||{}).ad||c;hedef="d|"+c+"|"+id;ad=dn+" yazılısı: "+(id[0]==="*"?"Tüm senaryolar · "+id.slice(1)+". sınıf":(sec?sec.ad:id))}
  if(t==="z"){const g=+$("#og").value;if(id==="*"){hedef="z|g"+g;ad="1. Dönem 2. Yazılı paketi: "+g+". sınıf"}else hedef="z|"+id}
  if(t==="y"){const g=+$("#og").value;if(id==="*"){hedef="s|y"+g;ad="Yazılıya hazırlık: "+g+". sınıf senaryo sınavları"}else hedef="s|"+id}
  if(t==="m"&&ids.length===1&&$("#oe")&&$("#oe").value){const m=METINLER.find(x=>x.id===id),o=oyl(m).find(x=>x.k===$("#oe").value);hedef+="|"+$("#oe").value;ad+=" — "+(o?o.ad:"")}
  return{hedef,ad}};
  const kodlar=[...app.querySelectorAll(".osc:checked")].map(x=>x.value);if(!kodlar.length){f.innerHTML=`<div class="fb bad">En az bir sınıf seç.</div>`;return}
  f.textContent="Kaydediliyor…";const sonuc=[];
  const odKes=a=>{const R=[];let c=[],n=2;for(const x of a){if(c.length&&(c.length>=20||n+x.length+1>650)){R.push(c);c=[];n=2}c.push(x);n+=x.length+1}if(c.length)R.push(c);return R};
  const isler=ids.length>1?(()=>{const L=ids.map((id,i)=>({id,h:mk(id).hedef})),K=odKes(L.map(x=>x.h));let k=0;return K.map((C,ci)=>{const ii=L.slice(k,k+C.length).map(x=>x.id);k+=C.length;const tp=ii.reduce((q,id)=>q+odDk(t,id,+$("#og").value,""),0);return{hedef:"p|"+C.join("~"),ad:"Ödev paketi"+(K.length>1?" "+(ci+1)+"/"+K.length:"")+": "+ii.length+" konu · "+adlar[t]+" (≈ "+tp+" dk)"}})})():[mk(ids[0])];
  for(const g of kodlar)for(const {hedef,ad} of isler){try{const v=await TEL.oku("islem=odevver&u="+encodeURIComponent(_pu)+"&kod="+encodeURIComponent(kod)+"&grup="+encodeURIComponent(g)+"&hedef="+encodeURIComponent(hedef)+"&ad="+encodeURIComponent(ad)+"&son="+encodeURIComponent($("#os").value)+_asq());
    sonuc.push({g,ok:!!(v&&v.ok),hata:(v&&v.hata)||"Verilemedi"})}catch(e){sonuc.push({g,ok:false,hata:"Bağlantı kurulamadı"})}}
  const ad2=g=>((_pm.siniflar.find(c=>c.grup===g)||{}).ad||g),iyi=sonuc.filter(x=>x.ok),kotu=sonuc.filter(x=>!x.ok);
  if(!kotu.length){paneleDon(kod);return}
  f.innerHTML=`<div class="fb ${iyi.length?"ok":"bad"}">${iyi.length?"✔ Verildi: "+[...new Set(iyi.map(x=>eh(ad2(x.g))))].join(", ")+"<br>":""}${kotu.map(x=>eh(ad2(x.g))+": "+eh(x.hata)).join("<br>")}</div>${iyi.length?`<button class="btn gold" id="pd2" style="margin-top:8px">Panele dön</button>`:""}`;
  if($("#pd2"))$("#pd2").onclick=()=>paneleDon(kod)};
 toTop();
}
