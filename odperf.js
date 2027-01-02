"use strict";
/* ===== ÖDEV PERFORMANS NOTU =====
   Öğrenci tarafı: her ödev için ödev başına veri toplanır (süre, gün, ilk deneme, hatadan öğrenme, öz değerlendirme)
   ve oyun verisi içinde "_od" anahtarıyla öğretmene gönderilir.
   Öğretmen tarafı: 9 ölçütlü dereceli puanlama anahtarıyla her ödev 100 üzerinden puanlanır; yapılmayan ödev 0 sayılır;
   performans notu tüm ödevlerin eşit ağırlıklı ortalamasıdır. */
const ODP=(function(){
 /* ---------- ortak: etkinlik türü, kapsam, hedef süre ---------- */
 const TURK={kanit:"okuma",ses:"okuma",yalan:"okuma",ded:"okuma",mer:"okuma",yap:"okuma",hiz:"okuma",zincir:"okuma",kars:"okuma",
  kural:"dil",yazim:"dil",dizme:"dil",sozcuk:"dil",uslup:"dil",
  kisa:"yorum",dava:"yorum",mimar:"yorum",anlatici:"yorum",curut:"yorum",elestiri:"yorum"};
 const TURAD={okuma:"Okuma",dil:"Dil",yorum:"Yorum",kart:"Kavram kartı",senaryo:"Senaryo",yazma:"Yazma"};
 const SURE={okuma:150,dil:120,yorum:240,kart:150,senaryo:240,yazma:900}; /* etkinlik başına makul süre (sn) */
 const tur=k=>{const p=String(k).split("|");return p[0]==="d"?"yazma":p[0]==="z"?"yazma":p[0]==="w"?"yazma":p[0]==="c"?"kart":p[0]==="s"?"senaryo":(TURK[p[2]]||"okuma")};
 function anahtar(h){if(String(h).startsWith("p|"))return odParca(h).flatMap(anahtar);const p=String(h).split("|");
  if(p[0]==="m"&&p.length===2){const m=METINLER.find(x=>x.id===p[1]);return m?oyl(m).map(o=>dkey(m,o.k)):[]}
  if(p[0]==="s"&&/^y\d+$/.test(p[1]))return SENARYOLAR.filter(x=>x.sinif===+p[1].slice(1)).map(x=>"s|"+x.id);
  if(p[0]==="z"&&/^g\d+$/.test(p[1]))return(window.YAZ2||[]).filter(x=>x.sinif===+p[1].slice(1)).map(x=>"z|"+x.id);
  return[String(h)]}
 function kapsam(h){if(String(h).startsWith("p|"))return odParca(h).flatMap(kapsam);const a=anahtar(h),p=String(h).split("|");if(p[0]==="m"&&p.length>=2)a.push("m|"+p[1]);return a}
 function hedefSn(h){if(String(h).startsWith("p|"))return odParca(h).reduce((t,x)=>t+hedefSn(x),0);const a=anahtar(h),p=String(h).split("|");let s=a.reduce((t,k)=>t+(SURE[tur(k)]||150),0);if(p[0]==="m")s+=120;return s}
 const adAl=k=>{const p=String(k).split("|");if(p[0]==="w")return"Yazarlık etkinliği";if(p[0]==="c")return"Kart sınaması";if(p[0]==="s")return"Senaryo";if(p[0]==="z")return"Yazılı paketi";const o=(typeof OYUNLAR!=="undefined"?OYUNLAR:[]).find(x=>x.k===p[2]);return o?o.ad:"Etkinlik"};
 const gunA=d=>{d=d||new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};

 /* ---------- ÖĞRENCİ TARAFI: veri toplama ---------- */
 const store=()=>{S.tel.od=S.tel.od||{};return S.tel.od};
 const rec=id=>{const s=store();return s[id]=s[id]||{bas:0,bit:0,sn:0,gun:{},k:{},oz:null,ozg:0}};
 const lst=()=>(S.tel&&S.tel.odevListe)||[];
 let ctx=null,odK=null,yeni=[],say=0;
 const icinde=(o,key)=>kapsam(o.hedef).includes(key);
 const sar=(ad,fn)=>{try{const f=window[ad];if(typeof f!=="function")return;window[ad]=function(){try{fn.apply(null,arguments)}catch(e){}return f.apply(this,arguments)}}catch(e){}};
 sar("oyun",(m,k)=>{ctx=dkey(m,k)});sar("metin",id=>{ctx="m|"+id});sar("kart",id=>{ctx="c|"+id});sar("senaryo",id=>{ctx="s|"+id});
 ["sinifHome","sinifSec","maarif","tema","senaryoListe","salon"].forEach(a=>sar(a,()=>{ctx=null}));
 setInterval(()=>{try{if(!ctx||document.hidden||Date.now()-_sonEtkin>45000)return;
  lst().forEach(o=>{if(!icinde(o,ctx))return;const r=rec(o.id);if(r.bit)return;if(!r.bas)r.bas=Date.now();r.sn+=5;r.gun[gunA()]=1;_dirty=true});
  if(++say%6===0)save()}catch(e){}},5000);
 function kayit(key,pt,max){yeni=[];
  lst().forEach(o=>{if(!icinde(o,key))return;const r=rec(o.id);if(!r.bas)r.bas=Date.now();r.gun[gunA()]=1;
   const x=r.k[key];if(!x)r.k[key]={i:[pt,max],b:[pt,max],n:1};else{x.n++;if(pt>x.b[0])x.b=[pt,max]}
   if(!r.bit&&odYapildi(o.hedef))r.bit=Date.now();yeni.push(o.id);_dirty=true});
  if(yeni.length)save()}
 try{const a0=award;award=function(k){odK=k;return a0.apply(this,arguments)}}catch(e){}
 try{const b0=bitis;bitis=function(c){try{if(c&&typeof c.pt==="number"&&c.max&&odK)kayit(odK,c.pt,c.max)}catch(e){}odK=null;const r=b0.apply(this,arguments);try{ozKart()}catch(e){}return r}}catch(e){}

 function ozet(o){const r=store()[o.id];if(!r)return null;const a=anahtar(o.hedef);
  const z={n:a.length,d:a.filter(k=>isDone(k)).length,l:a.filter(k=>isDone(k)&&!r.k[k]).length,b:r.bas,e:r.bit,s:r.sn,g:Object.keys(r.gun).length,h:hedefSn(o.hedef),i:[0,0],t:{},hh:[0,0,0],oz:r.oz||0};
  a.forEach(k=>{const x=r.k[k];if(!x)return;z.i[0]+=x.i[0];z.i[1]+=x.i[1];const t=tur(k),q=z.t[t]=z.t[t]||[0,0];q[0]+=x.i[0];q[1]+=x.i[1];
   if(x.i[0]<x.i[1]){z.hh[0]+=Math.max(0,x.b[0]-x.i[0]);z.hh[1]+=x.i[1]-x.i[0];z.hh[2]++}});
  return z}
 if(window.TEL){const p0=TEL.payload;TEL.payload=function(){const o=p0.call(this);
  try{const od={};lst().slice(-15).forEach(x=>{const z=ozet(x);if(z)od[x.id]=z});if(Object.keys(od).length)o.oyun=Object.assign({},o.oyun,{_od:od})}catch(e){}return o}}

 /* öz değerlendirme: ödev bittiğinde 3 kısa soru */
 function ozKart(){const id=yeni[0];if(!id)return;const o=lst().find(x=>x.id===id),r=o&&store()[id];if(!o||!r||!r.bit||r.oz||(r.ozg||0)>=2)return;
  const act=anahtar(o.hedef).map(adAl).filter((v,i,a)=>a.indexOf(v)===i);
  const sec=["😕","🙂","😀","🤩"],h=`<div class="card" id="odoz" style="background:#fff9e6"><b>📝 Ödev öz değerlendirmesi</b><div class="muted">${eh(o.ad)}</div>
  <p style="margin:8px 0 4px">1) Bu ödevde konuyu ne kadar anladım?</p><div class="row" id="oz1">${sec.map((e,i)=>`<button class="btn ghost" data-v="${i+1}" style="font-size:22px;padding:6px 12px">${e}</button>`).join("")}</div>
  <p style="margin:8px 0 4px">2) En çok zorlandığım etkinlik:</p><select id="oz2" class="sel" style="width:100%"><option value="">Seç…</option>${act.map(a=>`<option>${eh(a)}</option>`).join("")}<option>Hiçbirinde zorlanmadım</option></select>
  <p style="margin:8px 0 4px">3) Bir sonraki ödevde neyi daha iyi yapacağım?</p><input id="oz3" maxlength="120" placeholder="Kısaca yaz…" style="width:100%;padding:10px;font-size:16px;border-radius:10px;border:2px solid #d8d2c4;box-sizing:border-box">
  <div class="row" style="margin-top:10px"><button class="btn gold" id="ozg">Gönder</button><button class="btn ghost" id="ozs">Şimdi değil</button></div><div id="ozf"></div></div>`;
  app.insertAdjacentHTML("beforeend",h);let v=0;
  document.querySelectorAll("#oz1 [data-v]").forEach(b=>b.onclick=()=>{v=+b.dataset.v;document.querySelectorAll("#oz1 [data-v]").forEach(x=>x.style.background=x===b?"#ffe9a8":"")});
  document.getElementById("ozg").onclick=()=>{const b=document.getElementById("oz2").value,t=document.getElementById("oz3").value.trim();
   if(!v||!b||t.length<6){document.getElementById("ozf").innerHTML=`<div class="fb bad">Üç soruyu da yanıtla (3. yanıt en az 6 harf).</div>`;return}
   r.oz=[v,b,t.slice(0,120)];_dirty=true;save();try{TEL.gonder(true)}catch(e){}document.getElementById("odoz").innerHTML=`<b>✔ Teşekkürler!</b><div class="muted">Öz değerlendirmen öğretmenine gönderildi.</div>`};
  document.getElementById("ozs").onclick=()=>{r.ozg=(r.ozg||0)+1;save();document.getElementById("odoz").remove()}}

 /* ---------- ÖĞRETMEN TARAFI: dereceli puanlama anahtarı ---------- */
 const SEV=[[.85,1,"Çok iyi"],[.65,.75,"İyi"],[.4,.5,"Orta"],[0,.25,"Geliştirilmeli"]];
 const sev=f=>SEV.find(s=>f>=s[0])||SEV[3];
 const KRIT=[
  ["tam","Tamamlama ve doğru yapma",20,"Etkinlikleri bitirme puanı, doğru yapma oranıyla orantılı verilir (yalnızca girmek yetmez)"],
  ["zam","Zamanında teslim",10,"Son teslim tarihine göre teslim zamanı"],
  ["dog","Doğruluk",20,"İlk denemedeki doğru oranı"],
  ["oku","Okuma-anlama ve çıkarım",15,"Okuma, yorum ve senaryo etkinliklerindeki ilk deneme başarısı"],
  ["hata","Hatadan öğrenme",10,"Yanlıştan sonra yeniden deneyip düzeltme"],
  ["sure","Etkin çalışma süresi",10,"Ödev büyüklüğüne göre hedef süre; boşta geçen süre sayılmaz"],
  ["duz","Düzenli çalışma",5,"Ödev için çalıştığı farklı gün sayısı"],
  ["cesit","Etkinlik çeşitliliği",5,"Farklı etkinlik türlerinde dengeli başarı"],
  ["oz","Öz değerlendirme",5,"Ödev sonundaki 3 soruluk formu yanıtlama"]];
 const ayr=(v,d)=>{try{return typeof v==="string"?JSON.parse(v||"null")||d:(v||d)}catch(e){return d}};
 const odevlerX=x=>{try{const a=typeof x.odev==="string"?JSON.parse(x.odev||"[]"):(x.odev||[]);return Array.isArray(a)?a:[]}catch(e){return[]}};
 const sonMs=s=>{const m=String(s||"").match(/^(\d{4})-(\d{2})-(\d{2})$/);return m?new Date(+m[1],+m[2]-1,+m[3],23,59,59).getTime():0};

 function sonuc(kr,extra){let ka=0,ma=0;const L=kr.map(k=>{const [id,ad,max,ac]=KRIT.find(z=>z[0]===k.id);
   if(k.f==null)return{id,ad,max,ac,uyg:false,puan:0};
   const s=sev(k.f);const kat=k.lin?k.f:s[1];ka+=max*kat;ma+=max;return{id,ad,max,ac,uyg:true,f:k.f,duzey:s[2],puan:Math.round(max*kat*10)/10,not:k.not||""}});
  return Object.assign({puan:ma?Math.round(ka/ma*100):0,kr:L,yok:false},extra||{})}
 const bos=(ek)=>Object.assign({puan:0,kr:[],yok:true},ek||{});

 /* eski (ayrıntısız) kayıtlar için: toplam etkinlik başarısı üzerinden kısmi puan */
 function kismi(o,x){const oy=ayr(x.oyun,{}),a=anahtar(o.hedef);const pc=k=>{const v=oy[adAl(k)];return v&&v.pct!=null?+v.pct/100:null};
  const ps=a.map(pc).filter(v=>v!=null),po=a.filter(k=>["okuma","yorum","senaryo"].includes(tur(k))).map(pc).filter(v=>v!=null);
  const avg=l=>l.length?l.reduce((s,v)=>s+v,0)/l.length:null;
  return sonuc([{id:"tam",f:avg(ps)==null?1:avg(ps),lin:true},{id:"dog",f:avg(ps)},{id:"oku",f:avg(po)}],{kismi:true})}

 function puanla(o,x){const tamam=odevlerX(x).includes(o.id),oy=ayr(x.oyun,{}),z=(oy._od||{})[o.id];
  if(o.kapat){const kt=+o.kapat;if(!tamam)return bos({durum:"Süre bitti · yapılmadı",kapali:true});if(z&&z.e&&z.e>kt)return bos({durum:"Süre bittikten sonra yapıldı · puan verilmez",kapali:true})}
  if(!tamam)return bos({durum:z&&z.n?"Devam ediyor ("+z.d+"/"+z.n+")":"Yapılmadı"});
  if(!z||!z.s&&!z.i[1])return kismi(o,x);
  const kr=[];const f01=v=>Math.max(0,Math.min(1,v));
  /* zamanında teslim */
  if(z.e){const son=sonMs(o.son);let f=1;if(son&&z.e>son){const g=Math.ceil((z.e-son)/864e5);f=g<=0?1:g<=2?.75:g<=6?.5:.2}kr.push({id:"zam",f})}else kr.push({id:"zam",f:null});
  const i=z.i||[0,0],hb=z.hh||[0,0,0];
  kr.push({id:"tam",f:i[1]?f01((i[0]+hb[0])/i[1]):1,lin:true});
  kr.push({id:"dog",f:i[1]?f01(i[0]/i[1]):null});
  const t=z.t||{},ok=["okuma","yorum","senaryo"].reduce((s,k)=>t[k]?[s[0]+t[k][0],s[1]+t[k][1]]:s,[0,0]);
  kr.push({id:"oku",f:ok[1]?f01(ok[0]/ok[1]):null});
  const hh=z.hh||[0,0,0];kr.push({id:"hata",f:i[1]?(hh[2]?f01(hh[0]/hh[1]):1):null});
  kr.push({id:"sure",f:z.h?f01((z.s/z.h)/.7):null});
  kr.push({id:"duz",f:f01((z.g||0)/(z.h>1500?2:1))});
  const tk=Object.keys(t).filter(k=>t[k][1]>0);
  kr.push({id:"cesit",f:tk.length>=2?(()=>{const p=tk.map(k=>t[k][0]/t[k][1]);return f01(1-(Math.max(...p)-Math.min(...p)))})():null});
  const oz=z.oz||0;kr.push({id:"oz",f:oz?((oz[0]>0?1:0)+(oz[1]?1:0)+((oz[2]||"").length>=6?1:0))/3:0});
  return sonuc(kr)}

 const duzeyAd=p=>p>=85?"Çok iyi":p>=70?"İyi":p>=50?"Orta":"Geliştirilmeli";
 const renk=p=>p<50?"#f8d7d7":p<70?"#fdeabf":"#cdeccd";
 const odevlerG=(x)=>(_pm.odevler||[]).filter(o=>o.grup===x.grup);
 const SURE_HEDEF=480,SURE_AG=10; /* etkin süre hedefi (dk) ve notun % ağırlığı */
 function genel(x){const L=odevlerG(x).map(o=>({o,s:puanla(o,x)}));
  const od=L.length?L.reduce((a,v)=>a+v.s.puan,0)/L.length:null,dk=+x.sureToplamDk||0,sp=Math.min(1,dk/SURE_HEDEF)*SURE_AG;
  return{L,od:od==null?null:Math.round(od),dk,sp:Math.round(sp*10)/10,not:od==null?null:Math.round(od*(100-SURE_AG)/100+sp)}}
 const ad=x=>x.adSoyad||x.takma||"?";

 /* ---------- ekranlar ---------- */
 let K=null;
 const filtre=(rows,sube)=>rows.filter(x=>(!sube||x.sube===sube)&&(!_pg||(_pg==="-"?!x.grup:x.grup===_pg)));
 const geri=()=>ogretmenPanel(K.rows,K.kod,K.sube,K.sirala);
 const rubrikHTML=()=>`<div class="card"><b>📋 Puanlama anahtarı (100 puan)</b><div class="muted" style="margin:4px 0">Her ölçüt 4 düzeyde değerlendirilir: Çok iyi (tam puan), İyi (%75), Orta (%50), Geliştirilmeli (%25). Ödevde ölçülemeyen ölçüt puandan çıkarılır, kalanlar 100'e göre hesaplanır. Yapılmayan ödev 0 sayılır. “Tamamlama ve doğru yapma” ölçütünde etkinliği bitirmek tek başına yetmez; puan, etkinliklerin doğru yapılma oranıyla orantılı verilir.</div><div class="muted" style="margin:4px 0"><b>Performans notu</b> = ödev ortalamasının %90’ı + uygulamada geçirilen etkin sürenin %10’u. Süre puanı: ${SURE_HEDEF} dakikaya ulaşan öğrenci 10 puanın tamamını alır, altında orantılı verilir (kullanılmayan, boşta geçen süre sayılmaz).</div>
  ${KRIT.map(k=>`<div style="border-top:1px solid #eee;padding:6px 0"><b>${k[1]}</b> <span class="pill">${k[2]} p</span><div class="muted" style="font-size:13px">${k[3]}</div></div>`).join("")}</div>`;
 const detayHTML=s=>s.yok?`<div class="muted" style="padding:6px 0">${eh(s.durum||"Yapılmadı")} · 0 puan</div>`:`${s.kismi?`<div class="muted" style="font-size:13px">Ayrıntılı veri yok (eski ödev): yalnız tamamlama ve etkinlik başarısıyla tahmini puan.</div>`:""}
  ${s.kr.map(k=>`<div class="row" style="justify-content:space-between;gap:8px;border-top:1px solid #f0ece2;padding:4px 0;font-size:14px"><span>${k.ad}</span><span>${k.uyg?`<span class="pill" style="background:${renk(k.f*100)};color:#222">${k.duzey}</span> <b>${k.puan}/${k.max}</b>`:`<span class="muted">ölçülmedi</span>`}</span></div>`).join("")}`;
 function csv(ad,satirlar){const t="\ufeff"+satirlar.map(r=>r.map(v=>'"'+String(v==null?"":v).replace(/"/g,'""')+'"').join(";")).join("\r\n");
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"text/csv;charset=utf-8"}));a.download=ad;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)}
 const tr=s=>String(s||"").replace(/ı/g,"i").replace(/İ/g,"I").replace(/ş/g,"s").replace(/Ş/g,"S").replace(/ğ/g,"g").replace(/Ğ/g,"G").replace(/ü/g,"u").replace(/Ü/g,"U").replace(/ö/g,"o").replace(/Ö/g,"O").replace(/ç/g,"c").replace(/Ç/g,"C").replace(/[^A-Za-z0-9]+/g,"_");

 function notEkran(rows,kod,sube,sirala){K={rows,kod,sube,sirala};const R=filtre(rows,sube);
  const G=R.map(x=>({x,g:genel(x)})).sort((a,b)=>(b.g.not==null?-1:b.g.not)-(a.g.not==null?-1:a.g.not)||ad(a.x).localeCompare(ad(b.x),"tr"));
  const dolu=G.filter(v=>v.g.not!=null),ort=dolu.length?Math.round(dolu.reduce((s,v)=>s+v.g.not,0)/dolu.length):0,nod=(_pm.odevler||[]).filter(o=>!_pg||_pg==="-"||o.grup===_pg).length;
  app.innerHTML=`<button class="btn ghost" id="geri">← Panele dön</button><h2>🏅 Performans Notu</h2><div class="muted">%90 ödev ortalaması (yapılmayan ödev 0) + %10 uygulamada geçirilen etkin süre</div>
  <div class="ozet"><div><b>${R.length}</b>öğrenci</div><div><b>${nod}</b>ödev</div><div><b>${dolu.length?ort:"-"}</b>sınıf ortalaması</div><div><b>${dolu.filter(v=>v.g.not>=70).length}</b>70 ve üstü</div></div>
  <div class="row"><button class="btn gold" id="ind">📥 Excel (.xlsx)</button><button class="btn gold" id="orp">📄 Ödev raporu (PDF)</button><button class="btn ghost" id="rub">📋 Puanlama anahtarı</button></div><div id="rbk"></div>
  ${R.length?"":`<div class="card muted">Bu seçimde öğrenci yok.</div>`}${nod?"":`<div class="card muted">Henüz ödev verilmemiş. Ödev verince notlar burada görünür.</div>`}
  ${G.map((v,i)=>{const n=v.g.not;return`<div class="card" style="padding:10px"><div class="row" style="justify-content:space-between;align-items:center;gap:8px;cursor:pointer" data-s="${i}"><span style="flex:1;min-width:0"><b>${eh(ad(v.x))}</b><br><small class="muted">${eh(v.x.sube||"")} · ${v.g.L.filter(z=>!z.s.yok).length}/${v.g.L.length} ödev yaptı</small></span><span style="text-align:center;min-width:76px;border-radius:12px;padding:6px 8px;background:${n==null?"#eee":renk(n)};color:#14201a"><b style="font-size:22px">${n==null?"-":n}</b><br><small>${n==null?"ödev yok":duzeyAd(n)}</small></span></div>
   <div id="sd${i}" hidden style="margin-top:8px">${v.g.L.map(z=>`<div class="row" style="justify-content:space-between;gap:8px;border-top:1px solid #eee;padding:6px 0"><span style="flex:1;min-width:0;font-size:14px">${eh(z.o.ad)}</span><span class="pill" style="background:${renk(z.s.puan)};color:#222"><b>${z.s.puan}</b>${z.s.yok?" · "+eh(z.s.durum||"Yapılmadı"):z.s.kismi?" · tahmini":""}</span></div>`).join("")+`<div class="row" style="justify-content:space-between;gap:8px;border-top:1px solid #eee;padding:6px 0;font-size:14px"><span>⏱️ Uygulamada geçirilen süre: <b>${v.g.dk} dk</b></span><span class="pill"><b>${v.g.sp}</b>/${SURE_AG} p</span></div><div class="muted" style="font-size:13px">Ödev ortalaması ${v.g.od==null?"-":v.g.od} × %${100-SURE_AG} + süre puanı = ${v.g.not==null?"-":v.g.not}</div>`||`<div class="muted">Ödev yok.</div>`}</div></div>`}).join("")}`;
  document.getElementById("geri").onclick=geri;document.getElementById("rub").onclick=()=>{const e=document.getElementById("rbk");e.innerHTML=e.innerHTML?"":rubrikHTML()};
  app.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{const e=document.getElementById("sd"+b.dataset.s);e.hidden=!e.hidden});
  document.getElementById("orp").onclick=()=>{
   const E=t=>String(t==null?"":t).replace(/&/g,"&amp;").replace(/</g,"&lt;"),hd=["Öğrenci","Şube","Durum","Puan","Düzey"].concat(KRIT.map(k=>k[1]+" ("+k[2]+")"));
   const satir=P.map(v=>[ad(v.x),v.x.sube||"",v.s.yok?(v.s.durum||"Yapılmadı"):v.s.kismi?"Tahmini":"Tamam",v.s.puan,v.s.yok?"":duzeyAd(v.s.puan)].concat(KRIT.map(k=>{const z=v.s.kr.find(q=>q.id===k[0]);return z&&z.uyg?z.puan:""})));
   let ov=document.getElementById("raporov");if(ov)ov.remove();ov=document.createElement("div");ov.id="raporov";
   ov.innerHTML=`<style>#raporov{position:fixed;inset:0;z-index:99999;background:#fff;overflow:auto;padding:72px 14px 14px;font-family:Calibri,Arial,sans-serif;color:#222}
   #raporov h1{margin:0 0 4px;font-size:21px;color:#7A2B4A}#raporov .alt{color:#555;margin-bottom:8px}#raporov .rt{border-collapse:collapse;width:100%;font-size:12px}#raporov .rt th{background:#7A2B4A;color:#fff;text-align:left;padding:5px}#raporov .rt td{border:1px solid #ccc;padding:4px 5px}
   #raporov .tw{overflow-x:auto}#raporov .bar{height:auto;overflow:visible;border-radius:0;position:fixed;top:0;left:0;right:0;background:#fff;padding:10px 14px;display:flex;gap:8px;z-index:5;box-shadow:0 2px 8px rgba(0,0,0,.2)}#raporov .bar button{padding:10px 14px;font-size:15px;border-radius:10px;border:2px solid #7A2B4A;background:#7A2B4A;color:#fff}#raporov .bar button.g{background:#fff;color:#7A2B4A}
   @media print{html,body{background:#fff!important}@page{size:A4 landscape;margin:10mm}body>*:not(#raporov){display:none!important}#raporov{position:static;overflow:visible;padding:0!important}#raporov .bar{display:none}#raporov .tw{overflow:visible}#raporov .rt{font-size:10px}#raporov tr{page-break-inside:avoid}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}</style>
   <div class="bar"><button id="orpr">🖨️ Yazdır</button><button id="orpd">📥 PDF kaydet</button><button class="g" id="orpk">Kapat</button></div>
   <h1>Metin Dedektifi — Ödev Raporu</h1><div class="alt"><b>${E(o.ad)}</b>${o.son?" · Son: "+E(odTarih(o.son)):""} · ${E(gunA())}<br>${yap.length}/${P.length} öğrenci yaptı · ortalama ${P.length?ort:"-"} · yapanların ortalaması ${yap.length?ortY:"-"} · 70 ve üstü: ${P.filter(v=>v.s.puan>=70).length}</div>
   <div class="tw"><table class="rt"><thead><tr>${hd.map(h=>"<th>"+E(h)+"</th>").join("")}</tr></thead><tbody>${satir.map(r=>"<tr>"+r.map((c,j)=>"<td"+(j===3?' style="background:'+renk(+c)+';color:#14201a;font-weight:700"':"")+">"+E(c)+"</td>").join("")+"</tr>").join("")}</tbody></table></div>
   <div style="font-size:11px;color:#666;margin-top:8px">Yapmayan öğrenci 0 puan sayılır. Eski ödevlerde puan etkinlik verilerinden tahmin edilir.</div>`;
   document.body.appendChild(ov);ov.scrollTop=0;document.getElementById("orpk").onclick=()=>ov.remove();document.getElementById("orpr").onclick=()=>window.mdYazdir();document.getElementById("orpd").onclick=()=>window.mdPdf()};
  document.getElementById("ind").onclick=()=>{const OD=(_pm.odevler||[]).filter(o=>!_pg||_pg==="-"||o.grup===_pg);
   const ort=a=>a.length?Math.round(a.reduce((s,v)=>s+v,0)/a.length*10)/10:"";
   const s1=[["Öğrenci","Şube"].concat(KRIT.map(k=>k[1]+" ("+k[2]+" p)"),["Ödev ortalaması (/100)","Uygulamada geçirilen süre (dk)","Süre puanı (/"+SURE_AG+")","TOPLAM PUAN (Performans notu /100)","Düzey"])];
   G.forEach(v=>{const kp=KRIT.map(k=>{const a=[];v.g.L.forEach(z=>{if(z.s.yok)a.push(0);else{const q=z.s.kr.find(r=>r.id===k[0]);if(q&&q.uyg)a.push(q.puan)}});return ort(a)});
    s1.push([ad(v.x),v.x.sube||""].concat(kp,[v.g.od==null?"":v.g.od,v.g.dk,v.g.sp,v.g.not==null?"":v.g.not,v.g.not==null?"":duzeyAd(v.g.not)]))});
   const s2=[["Öğrenci","Şube"].concat(OD.map(o=>o.ad),["Ödev ortalaması","Süre puanı (/"+SURE_AG+")","Performans notu"])];
   G.forEach(v=>{s2.push([ad(v.x),v.x.sube||""].concat(OD.map(o=>{const z=v.g.L.find(q=>q.o.id===o.id);return z?z.s.puan:""}),[v.g.od==null?"":v.g.od,v.g.sp,v.g.not==null?"":v.g.not]))});
   const s3=[["Öğrenci","Ödev"].concat(KRIT.map(k=>k[1]+" ("+k[2]+" p)"),["Ödev puanı (/100)"])];
   G.forEach(v=>v.g.L.forEach(z=>{s3.push([ad(v.x),z.o.ad].concat(KRIT.map(k=>{if(z.s.yok)return 0;const q=z.s.kr.find(r=>r.id===k[0]);return q&&q.uyg?q.puan:"-"}),[z.s.puan]))}));
   const b=RAPOR.xlsxGenel([{ad:"Kriterlere göre",t:s1,w:[26,8].concat(KRIT.map(()=>14),[16,16,14,20,14]),pk:KRIT.length+5},{ad:"Ödev puanları",t:s2,w:[26,8].concat(OD.map(()=>16),[16,14,16]),pk:OD.length+4},{ad:"Ödev ayrıntısı",t:s3,w:[26,30].concat(KRIT.map(()=>14),[14]),pk:KRIT.length+2}]);
   RAPOR.indir(b,"Performans_Notu_"+tr(_pg)+"_"+gunA()+".xlsx")};
  toTop()}

 function odevEkran(oid){const o=(_pm.odevler||[]).find(z=>z.id===oid);if(!o)return;const R=filtre(K.rows,K.sube).filter(x=>x.grup===o.grup);
  const P=R.map(x=>({x,s:puanla(o,x)})).sort((a,b)=>b.s.puan-a.s.puan||ad(a.x).localeCompare(ad(b.x),"tr")),yap=P.filter(v=>!v.s.yok),ort=P.length?Math.round(P.reduce((s,v)=>s+v.s.puan,0)/P.length):0,ortY=yap.length?Math.round(yap.reduce((s,v)=>s+v.s.puan,0)/yap.length):0;
  app.innerHTML=`<button class="btn ghost" id="geri">← Panele dön</button><h2>🏅 Ödev puanları</h2><div class="muted"><b>${eh(o.ad)}</b>${o.son?" · Son: "+odTarih(o.son):""}</div>
  <div class="ozet"><div><b>${yap.length}/${P.length}</b>yaptı</div><div><b>${P.length?ort:"-"}</b>ortalama (yapmayan 0)</div><div><b>${yap.length?ortY:"-"}</b>yapanların ortalaması</div><div><b>${P.filter(v=>v.s.puan>=70).length}</b>70 ve üstü</div></div>
  <div class="row"><button class="btn gold" id="ind">📥 Excel (.xlsx)</button><button class="btn gold" id="odrp">📄 Word / PDF</button><button class="btn ghost" id="rub">📋 Puanlama anahtarı</button></div><div id="rbk"></div>
  ${P.map((v,i)=>`<div class="card" style="padding:10px"><div class="row" style="justify-content:space-between;align-items:center;gap:8px;cursor:pointer" data-s="${i}"><span style="flex:1;min-width:0"><b>${eh(ad(v.x))}</b><br><small class="muted">${eh(v.x.sube||"")}${v.s.yok?" · "+eh(v.s.durum||"Yapılmadı"):v.s.kismi?" · tahmini (eski ödev)":""}</small></span><span style="text-align:center;min-width:76px;border-radius:12px;padding:6px 8px;background:${renk(v.s.puan)};color:#14201a"><b style="font-size:22px">${v.s.puan}</b><br><small>${duzeyAd(v.s.puan)}</small></span></div><div id="sd${i}" hidden style="margin-top:8px">${detayHTML(v.s)}</div></div>`).join("")}`;
  document.getElementById("geri").onclick=geri;document.getElementById("rub").onclick=()=>{const e=document.getElementById("rbk");e.innerHTML=e.innerHTML?"":rubrikHTML()};
  app.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{const e=document.getElementById("sd"+b.dataset.s);e.hidden=!e.hidden});
  {const rb=document.getElementById("odrp");if(rb)rb.onclick=()=>odevRaporMenu(oid)}
  document.getElementById("ind").onclick=()=>{const s=[["Öğrenci","Şube","Durum","Puan","Düzey"].concat(KRIT.map(k=>k[1]+" ("+k[2]+")"))];
   P.forEach(v=>s.push([ad(v.x),v.x.sube||"",v.s.yok?(v.s.durum||"Yapılmadı"):v.s.kismi?"Tahmini":"Tamam",v.s.puan,v.s.yok?"":duzeyAd(v.s.puan)].concat(KRIT.map(k=>{const z=v.s.kr.find(q=>q.id===k[0]);return z&&z.uyg?z.puan:""}))));
   const N=s.map((r,i)=>i?r.map(c=>typeof c==="number"||c===""||isNaN(+c)?c:+c):r);
   RAPOR.indir(RAPOR.xlsxGenel([{ad:"Ödev puanları",t:N,w:[28,8,14,8,12].concat(KRIT.map(()=>16)),pk:3}]),"Odev_Puanlari_"+tr(o.ad).slice(0,40)+"_"+gunA()+".xlsx")};
  toTop()}

 const KISA={tam:"Tam.",zam:"Zam.",dog:"Doğ.",oku:"Okuma",hata:"Hata",sure:"Süre",duz:"Düz.",cesit:"Çeş.",oz:"Öz"};
 function pdfBloklar(V,E,not){
  const th="background:#7A2B4A;color:#fff;font-weight:700;text-align:left;padding:4px 3px;border:1px solid #7A2B4A;font-size:10px;font-family:Arial,sans-serif",td="border:1px solid #bbb;padding:3px;font-size:10px;font-family:Arial,sans-serif;color:#222";
  const hd=["Öğrenci","Şube","Durum","Puan","Düzey"].concat(KRIT.map(k=>(KISA[k[0]]||k[1])+" ("+k[2]+")"));
  const w=[24,6,11,6,8].concat(KRIT.map(()=>5));const tw=w.reduce((a,c)=>a+c,0);
  const tabloR=rows=>`<table style="border-collapse:collapse;width:100%;table-layout:fixed"><colgroup>${w.map(x=>`<col style="width:${(x/tw*100).toFixed(1)}%">`).join("")}</colgroup><thead><tr>${hd.map(h=>`<th style="${th}">${E(h)}</th>`).join("")}</tr></thead><tbody>${rows.map(r=>"<tr>"+r.map((c,j)=>`<td style="${td}${j===3&&c!==""?";background:"+renk(+c)+";font-weight:700":""};word-wrap:break-word">${E(c)}</td>`).join("")+"</tr>").join("")}</tbody></table>`;
  const parca=[];for(let i=0;i<V.satir.length;i+=26)parca.push(V.satir.slice(i,i+26));
  const lej=KRIT.map(k=>(KISA[k[0]]||k[1])+" = "+k[1]).join(" · ");
  return `<div style="font-family:Arial,sans-serif;color:#222"><div><div style="font-size:20px;font-weight:700;color:#7A2B4A;margin:0 0 4px">Metin Dedektifi — Ödev Raporu</div><div style="font-size:12px;margin-bottom:4px"><b>${E(V.o.ad)}</b>${V.o.son?" · Son: "+E(odTarih(V.o.son)):""} · ${E(gunA())}</div>${V.ozet.map(t=>`<div style="font-size:11px;margin:2px 0">${E(t)}</div>`).join("")}<div style="height:6px"></div></div>${parca.map(P=>`<div>${tabloR(P)}<div style="height:6px"></div></div>`).join("")}<div style="font-size:9px;color:#666;margin-top:4px">${E(lej)}</div><div style="font-size:9px;color:#666;margin-top:3px">${E(not)}</div></div>`}

 /* --- Tek ödev raporu: Word / PDF / Excel --- */
 function odevVeri(oid){const o=(_pm.odevler||[]).find(z=>z.id===oid);if(!o||!K)return null;
  const R=filtre(K.rows,K.sube).filter(x=>x.grup===o.grup);
  const P=R.map(x=>({x,s:puanla(o,x)})).sort((a,b)=>b.s.puan-a.s.puan||ad(a.x).localeCompare(ad(b.x),"tr")),yap=P.filter(v=>!v.s.yok);
  const ort=P.length?Math.round(P.reduce((s,v)=>s+v.s.puan,0)/P.length):0,ortY=yap.length?Math.round(yap.reduce((s,v)=>s+v.s.puan,0)/yap.length):0;
  const hd=["Öğrenci","Şube","Durum","Puan","Düzey"].concat(KRIT.map(k=>k[1]+" ("+k[2]+")"));
  const satir=P.map(v=>[ad(v.x),v.x.sube||"",v.s.yok?(v.s.durum||"Yapılmadı"):v.s.kismi?"Tahmini":"Tamam",v.s.puan,v.s.yok?"":duzeyAd(v.s.puan)].concat(KRIT.map(k=>{const z=v.s.kr.find(q=>q.id===k[0]);return z&&z.uyg?z.puan:""})));
  const ozet=[yap.length+"/"+P.length+" öğrenci yaptı",
   "Sınıf ortalaması (yapmayan 0): "+(P.length?ort:"-")+"   ·   Yapanların ortalaması: "+(yap.length?ortY:"-")+"   ·   70 ve üstü: "+P.filter(v=>v.s.puan>=70).length,
   "Yapmayanlar: "+([...new Set(P.filter(v=>v.s.yok).map(v=>ad(v.x).trim().toLocaleLowerCase("tr")))].map(n=>P.find(v=>ad(v.x).trim().toLocaleLowerCase("tr")===n&&v.s.yok)).map(v=>ad(v.x)).join(", ")||"yok")];
  const alt=o.ad+(o.son?" · Son: "+odTarih(o.son):"")+" · "+gunA();
  return{o,P,yap,ort,ortY,hd,satir,ozet,alt,dosya:tr(o.ad).replace(/[^A-Za-z0-9]+/g,"_").slice(0,40)+"_"+gunA()}}
 function odevRaporla(oid,tur){const V=odevVeri(oid);if(!V){toast("Rapor için önce paneli aç.");return}
  const E=t=>String(t==null?"":t).replace(/&/g,"&amp;").replace(/</g,"&lt;");
  const not="Yapmayan öğrenci 0 puan sayılır. Eski ödevlerde puan etkinlik verilerinden tahmin edilir.";
  if(tur==="xlsx"){const N=[V.hd].concat(V.satir.map(r=>r.map(c=>typeof c==="number"||c===""||isNaN(+c)?c:+c)));
   const oz=[["Ödev",V.o.ad],["Son tarih",V.o.son?odTarih(V.o.son):""],["Rapor tarihi",gunA()],["Yapan / toplam",V.yap.length+"/"+V.P.length],["Sınıf ortalaması (yapmayan 0)",V.P.length?V.ort:""],["Yapanların ortalaması",V.yap.length?V.ortY:""],["70 ve üstü",V.P.filter(v=>v.s.puan>=70).length]];
   RAPOR.indir(RAPOR.xlsxGenel([{ad:"Özet",t:oz,w:[32,40],pk:0},{ad:"Öğrenciler",t:N,w:[28,8,14,8,12].concat(KRIT.map(()=>16)),pk:3}]),"Odev_Raporu_"+V.dosya+".xlsx");return}
  if(tur==="docx"){RAPOR.indir(RAPOR.docxGenel("Metin Dedektifi — Ödev Raporu",V.alt,V.ozet,[V.hd].concat(V.satir),[2900,800,1200,800,1200].concat(KRIT.map(()=>1500)),3,not),"Odev_Raporu_"+V.dosya+".docx");return}
  let ov=document.getElementById("raporov");if(ov)ov.remove();ov=document.createElement("div");ov.id="raporov";
  ov.innerHTML=`<style>#raporov{position:fixed;inset:0;z-index:99999;background:#fff;overflow:auto;padding:72px 14px 14px;font-family:Calibri,Arial,sans-serif;color:#222}
   #raporov h1{margin:0 0 4px;font-size:21px;color:#7A2B4A}#raporov .alt{color:#555;margin-bottom:8px}#raporov .rt{border-collapse:collapse;width:100%;font-size:12px}#raporov .rt th{background:#7A2B4A;color:#fff;text-align:left;padding:5px}#raporov .rt td{border:1px solid #ccc;padding:4px 5px}
   #raporov .tw{overflow-x:auto}#raporov .bar{height:auto;overflow:visible;border-radius:0;position:fixed;top:0;left:0;right:0;background:#fff;padding:10px 14px;display:flex;gap:8px;z-index:5;box-shadow:0 2px 8px rgba(0,0,0,.2)}#raporov .bar button{padding:10px 14px;font-size:15px;border-radius:10px;border:2px solid #7A2B4A;background:#7A2B4A;color:#fff}#raporov .bar button.g{background:#fff;color:#7A2B4A}
   @media print{html,body{background:#fff!important}@page{size:A4 landscape;margin:10mm}body>*:not(#raporov){display:none!important}#raporov{position:static;overflow:visible;padding:0!important}#raporov .bar{display:none}#raporov .tw{overflow:visible}#raporov .rt{font-size:10px}#raporov tr{page-break-inside:avoid}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}</style>
   <div class="bar"><button id="orpr">🖨️ Yazdır</button><button id="orpd">📥 PDF kaydet</button><button class="g" id="orpk">Kapat</button></div>
   <div id="orpc" style="background:#fff">${pdfBloklar(V,E,not)}</div>`;
  document.body.appendChild(ov);ov.scrollTop=0;document.getElementById("orpk").onclick=()=>ov.remove();document.getElementById("orpr").onclick=()=>window.mdYazdir();document.getElementById("orpd").onclick=()=>window.mdPdf(document.getElementById("orpc"),"Odev_Raporu_"+V.dosya+".pdf")}
 function odevRaporMenu(oid){const V=odevVeri(oid);if(!V){toast("Rapor için önce paneli aç.");return}
  let m=document.getElementById("ormenu");if(m)m.remove();m=document.createElement("div");m.id="ormenu";m.style.cssText="position:fixed;inset:0;z-index:99998;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px";
  m.innerHTML=`<div style="background:#fffaf0;color:#222;border-radius:18px;padding:18px;max-width:420px;width:100%;box-shadow:0 8px 30px rgba(0,0,0,.4)"><b style="font-size:18px">📄 Ödev raporu</b><div style="margin:6px 0 12px;color:#555">${eh(V.o.ad)}<br><small>${V.yap.length}/${V.P.length} öğrenci yaptı · ortalama ${V.P.length?V.ort:"-"}</small></div>
   <div style="display:flex;flex-direction:column;gap:8px"><button class="btn gold" data-rt="docx">📝 Word (.docx)</button><button class="btn gold" data-rt="pdf">📕 PDF</button><button class="btn gold" data-rt="xlsx">📊 Excel (.xlsx)</button><button class="btn ghost" data-rt="x">Vazgeç</button></div></div>`;
  document.body.appendChild(m);m.onclick=e=>{if(e.target===m)m.remove()};
  m.querySelectorAll("[data-rt]").forEach(b=>b.onclick=()=>{const t=b.dataset.rt;m.remove();if(t!=="x")odevRaporla(oid,t)})}

 /* öğretmen paneline düğmeleri ekle */
 function panelEkle(rows,kod,sube,sirala){K={rows,kod,sube,sirala};
  const kart=[...app.querySelectorAll(".card")].find(c=>c.querySelector("b")&&/Ödevler/.test(c.querySelector("b").textContent));if(!kart)return;
  kart.insertAdjacentHTML("afterend",`<div class="card"><div class="row" style="justify-content:space-between;align-items:center;gap:8px"><span style="flex:1;min-width:0"><b>🏅 Performans Notu</b><div class="muted" style="font-size:13px">Ödev puanları ve dönem notu, 100 üzerinden</div></span><button class="btn gold" id="pnb">Aç</button></div></div>`);
  document.getElementById("pnb").onclick=()=>notEkran(rows,kod,sube,sirala);
  app.querySelectorAll("[data-oy]").forEach(b=>{b.insertAdjacentHTML("afterend",` <button class="btn ghost" data-op="${b.dataset.oy}">🏅 Puanlar</button> <button class="btn gold" data-orp="${b.dataset.oy}">📄 Rapor</button>`)});
  app.querySelectorAll("[data-op]").forEach(b=>b.onclick=()=>odevEkran(b.dataset.op));app.querySelectorAll("[data-orp]").forEach(b=>b.onclick=()=>odevRaporMenu(b.dataset.orp))}
 /* aynı öğrenciye ait birden çok kayıt: tek öğrenci, her ödevde en yüksek puan geçerli */
 const puanla0=puanla;puanla=function(o,x){const L=x&&x._L;if(!L||L.length<2)return puanla0(o,x);let b=null;L.forEach(l=>{let s;try{s=puanla0(o,l)}catch(e){return}if(!b||(b.yok&&!s.yok)||(!!b.yok===!!s.yok&&s.puan>b.puan))b=s});return b||puanla0(o,x)};
 function birlesik(rows){const kk=x=>(x.grup||"")+"|"+_ak(x.adSoyad||x.takma),G={};rows.forEach(x=>{(G[kk(x)]=G[kk(x)]||[]).push(x)});const m=birlestirSatir(rows);m.forEach(x=>{x._L=G[kk(x)]||[x]});return m}
 try{const p0=ogretmenPanel;ogretmenPanel=function(rows,kod,sube,sirala){p0.apply(this,arguments);try{panelEkle(birlesik(rows),kod,sube,sirala)}catch(e){}}}catch(e){}

 return{puanla,genel,anahtar,hedefSn,ozet,KRIT,_kayit:kayit};
})();
