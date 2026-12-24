/* ===== Görev Yolu (günlere yayılmış müfredat süreci) + Yazılıya Hazırlık ===== */
(function(){
S.yol=S.yol||{};S.yaz=S.yaz||{son:[],k:null,d:null};
const OYUN_AD={balon:"🎈 Balon Patlat",kovala:"🕵️ Hırsızı Yakala",esle:"🧲 Eşleştirme Yarışı",merdiven:"🪜 Dedektif Merdiveni",bosluk:"🧩 Boşluğu Doldur"};
const OY=["balon","kovala","esle","merdiven","bosluk"];
const kartOf=id=>KARTLAR.find(k=>k.id===id);
const kisaAd=k=>k.baslik.replace(/^(Söz Sanatları|Yazım|Noktalama) [IVX]+: /,"");
const izKey=t=>t+"|"+S.sinif;
const iz=t=>S.yol[izKey(t)];
let _yd=false;
/* ---------- plan üretimi ---------- */
const HEDEF={9:30,10:40,11:35};
function planUret(ids,hedef){
 const n=ids.length,L=Math.max(3,Math.min(n,Math.round((hedef-1)/1.25)));
 const taban=Math.floor(n/L),fazla=n%L,days=[];let oy=0,og=0,k=0;
 const sinav=()=>{const ogr=days.flatMap(d=>d.gorev.filter(g=>g.t==="kart").map(g=>g.id));return{tip:"sinav",gorev:[{t:"oyun",g:OY[oy++%OY.length]},{t:"sinav",ids:ogr,n:10}]}};
 for(let d=0;d<L;d++){
  if(og>0&&og%4===0&&days[days.length-1].tip!=="sinav")days.push(sinav());
  const adet=taban+(d<fazla?1:0),bu=ids.slice(k,k+adet);k+=adet;og++;
  days.push({tip:"ogren",gorev:[...bu.map(id=>({t:"kart",id})),{t:"test",ids:bu,n:Math.min(8,3+bu.length*2)},...(og%2===0?[{t:"oyun",g:OY[oy++%OY.length]}]:[])]})}
 const all=days.flatMap(d=>d.gorev.filter(g=>g.t==="kart").map(g=>g.id));
 while(days.length<hedef-1)days.push({tip:"tekrar",gorev:[{t:"test",ids:shuf(all).slice(0,Math.min(8,all.length)),n:8,tekrar:1},{t:"oyun",g:OY[oy++%OY.length]}]});
 days.push({tip:"final",gorev:[{t:"oyun",g:OY[oy++%OY.length]},{t:"sinav",ids:all,n:15,final:1}]});
 return days}
function yeniIz(track){
 const ids=KARTLAR.filter(kartVar).map(k=>k.id),hedef=track==="hizli"?14:(HEDEF[S.sinif]||35);
 return{basla:bugun(),plan:planUret(ids,hedef),d:{},bit:{}}
}
const gunBit=(z,i)=>!!z.bit[i];
const gorevBit=(z,i,j)=>!!z.d[i+"-"+j];
function aktifGun(z){for(let i=0;i<z.plan.length;i++)if(!gunBit(z,i))return i;return z.plan.length}
function kilitAcik(z,i){return i===0||(gunBit(z,i-1)&&z.bit[i-1]!==bugun())}
function isaret(t,i,j){const z=iz(t);z.d[i+"-"+j]=1;const g=z.plan[i];if(g.gorev.every((_,k)=>z.d[i+"-"+k])&&!z.bit[i])z.bit[i]=bugun();save()}
/* ---------- test çalıştırıcı ---------- */
function testKos(t,i,j,g){
 const r=rng("yol|"+t+i+j+Date.now());let items=sh(yHavuz(r,null),r).filter(x=>g.ids.includes(x.k)).slice(0,g.n);
 if(items.length<g.n)items=items.concat(sh(yHavuz(r,null),r).filter(x=>!items.includes(x)).slice(0,g.n-items.length));
 yRun({items,sure:20,ad:g.final?"Final sınavı":g.t==="sinav"?"Kısa sınav":"Mini test",ikon:g.t==="sinav"?"📝":"🎯",back:()=>yolGun(t),cb:s=>{
  const gec=s.dg>=Math.ceil(s.n*0.5);
  if(gec||g.tekrar)isaret(t,i,j);save();
  yBitis({baslik:gec?"Görev tamam ✅":"Biraz daha çalış 📚",satirlar:[`<b>${s.dg}/${s.n}</b> doğru`,gec?"Bu görevi tamamladın.":"Görev için en az yarısını doğru yapmalısın. Tekrar dene!"],extra:yanlisHTML(s.yanlis),tekrar:()=>testKos(t,i,j,g)});
  const d=$("#don");if(d){d.textContent="🧭 Görev Yoluna dön";d.onclick=()=>yolGun(t)}}});
}
/* ---------- günlük ekran ---------- */
function yolGun(t,secGun){
 t=t||window.__yolT||"tekrar";window.__yolT=t;window.__yolDon=false;S._nav="yol";
 const z=iz(t);if(!z)return yolBas(t);
 const a=aktifGun(z),D=z.plan.length;
 const i=secGun!==undefined?secGun:Math.min(a,D-1);
 const bitti=a>=D;
 const acik=kilitAcik(z,i)||gunBit(z,i);
 const g=z.plan[i],pct=Math.round(a/D*100);
 const adTrack=t==="hizli"?"Hızlı Tekrar":"Müfredat Tekrarı";
 let h=`<button class="btn ghost" id="geri">← Görev Yolları</button>
 <div class="card" style="display:flex;gap:12px;align-items:center"><div class="halka" style="--p:${pct}"><b>${pct}%</b></div><div><h2 style="margin:0">🧭 ${adTrack}</h2><div class="muted">${S.sinif}. sınıf · ${Math.min(a,D)}/${D} gün tamamlandı${bitti?" 🎉":""}</div></div></div>`;
 if(bitti)h+=`<div class="card fb good"><b>🏆 Yolu tamamladın!</b><p>Bütün müfredatı bir günlük görevlerle bitirdin. Şimdi Yazılıya Hazırlık'ta deneme çöz.</p><button class="btn gold" id="yzb">📝 Yazılıya Hazırlık</button></div>`;
 const tipEtik={ogren:"📖 Öğrenme günü",sinav:"📝 Sınav günü",tekrar:"🔁 Tekrar günü",final:"🏁 Final günü"}[g.tip];
 h+=`<div class="card"><div class="muted">${tipEtik}</div><h3 style="margin:2px 0 6px">Gün ${i+1}${i===a&&!bitti?" · bugün":""}</h3>`;
 if(!acik)h+=`<p>🔒 Bu gün <b>yarın</b> açılır. Bugünlük görevin tamam; dinlen!</p><button class="btn ghost" id="acil">Yine de şimdi aç (sınıf denemesi)</button>`;
 else h+=g.gorev.map((x,j)=>{const ok=gorevBit(z,i,j);
  let ad="";if(x.t==="kart"){const k=kartOf(x.id);ad=`📖 Konu kartı: <b>${eh(k.ikon+" "+kisaAd(k))}</b>`}
  else if(x.t==="test")ad=`🎯 ${x.tekrar?"Tekrar testi":"Mini test"} (${x.n} soru)`;
  else if(x.t==="oyun")ad=`🎮 Oyun: <b>${OYUN_AD[x.g]}</b>`;
  else ad=`📝 ${x.final?"Final sınavı":"Kısa sınav"} (${x.n} soru)`;
  return `<div class="yol-g ${ok?"ok":""}"><span>${ok?"✅":"⬜"}</span><div>${ad}</div>${ok?"":`<button class="btn gold yg" data-j="${j}">Başla</button>`}</div>`}).join("");
 h+=`</div>`;
 if(acik&&g.gorev.every((_,j)=>gorevBit(z,i,j)))h+=`<div class="card fb good">🎉 Gün ${i+1} tamam!${i<D-1?" Bir sonraki gün yarın açılır.":""}</div>`;
 h+=`<div class="card"><b>Yol haritası</b><div class="yol-h">${z.plan.map((p,k)=>`<button class="yol-n ${gunBit(z,k)?"b":""} ${k===a?"a":""} ${k===i?"s":""}" data-k="${k}" title="${k+1}. gün">${gunBit(z,k)?"✓":k+1}</button>`).join("")}</div><div class="muted">✓ tamamlanan · sarı: bugün · 🏁 son günde final sınavı var</div></div>`;
 app.innerHTML=h;$("#geri").onclick=yolHome;
 const yz=$("#yzb");if(yz)yz.onclick=()=>yazili();
 const ac=$("#acil");if(ac)ac.onclick=()=>{z.bit[i-1]="0";save();yolGun(t,i)};
 app.querySelectorAll(".yol-n").forEach(b=>b.onclick=()=>yolGun(t,+b.dataset.k));
 app.querySelectorAll(".yg").forEach(b=>b.onclick=()=>{const j=+b.dataset.j,x=g.gorev[j];
  if(x.t==="kart"){window.__yolDon=true;window.__yolBitis=()=>{if(isDone("c|"+x.id)){isaret(t,i,j)}};
   const ek=window.__yolK={t,i,j,id:x.id};kart(x.id)}
  else if(x.t==="test"||x.t==="sinav")testKos(t,i,j,x);
  else{window.__parkBitti=()=>isaret(t,i,j);window.parkBas[x.g]()}});
 toTop();
}
window.yolGun=yolGun;
/* kart bitince yol işaretlenir: maarif'e dönüşte kontrol */
const _maarif=maarif;
maarif=function(){
 if(window.__yolDon&&window.__yolK){window.__yolDon=false;const k=window.__yolK;window.__yolK=null;if(isDone("c|"+k.id)){isaret(k.t,k.i,k.j)}return yolGun(k.t,k.i)}
 return _maarif.apply(this,arguments)};
/* ---------- yol seçimi ---------- */
function yolBas(t){
 const n=KARTLAR.filter(kartVar).length,gun=t==="hizli"?14:(HEDEF[S.sinif]||35),ad=t==="hizli"?"Hızlı Tekrar":"Müfredat Tekrarı";
 app.innerHTML=`<button class="btn ghost" id="geri">← Görev Yolları</button><div class="card"><h2 style="margin:0">🧭 ${ad}</h2><p class="muted">${S.sinif}. sınıf Türk Dili ve Edebiyatı müfredatındaki <b>${n} konunun hepsini</b> <b>${gun} günde</b> tekrar edersin${t==="hizli"?" (sınava az kala hızlı tekrar: günde 3-4 konu).":" (günde 1-2 konu, makul bir tempo)."}</p></div>
 <div class="card"><b>Her günün görevleri</b><ul><li>📖 Konu kartı(ları): öğren / hatırla</li><li>🎯 Mini test: kendini dene</li><li>🎮 Oyun: eğlenerek pekiştir (gün aşırı)</li><li>📝 Her 4 öğrenme gününde kısa sınav; son gün <b>final sınavı</b></li></ul><p class="muted">Her yeni gün bir sonraki takvim günü açılır; böylece konular oturur. Süreyi bitirince bütün müfredatı tekrar etmiş olursun.</p></div>
 <div class="row"><button class="btn gold" id="bs" style="font-size:18px;padding:14px 26px">▶ ${gun} günlük yolculuğa başla</button></div>`;
 $("#geri").onclick=yolHome;$("#bs").onclick=()=>{S.yol[izKey(t)]=yeniIz(t);save();yolGun(t)};toTop();
}
function yolHome(){
 S._nav="yol";window.__yolDon=false;
  const kart_=(t,ik,ad,ac)=>{const z=iz(t);let alt="Henüz başlamadın";if(z){const a=aktifGun(z);alt=`${Math.min(a,z.plan.length)}/${z.plan.length} gün · ${a>=z.plan.length?"tamamlandı 🎉":"devam et"}`}return `<div class="y-door yl" data-t="${t}"><span class="ik">${ik}</span><div><b>${ad}</b><span>${ac}<br><b>${alt}</b></span></div></div>`};
 app.innerHTML=`<button class="btn ghost" id="geri">← ${S.sinif}. Sınıf</button><div class="card"><h2 style="margin:0">🧭 Görev Yolları</h2><div class="muted">Her gün küçük görevler: konu + test + oyun. Sonunda bütün müfredatı bitirmiş olursun.</div></div>
 ${kart_("tekrar","🗺️",`Müfredat Tekrarı · ${HEDEF[S.sinif]||35} gün`,"Sınıfın bütün konuları günlere yayılır: konu + test + oyun, kısa sınavlar, final")}
 ${kart_("hizli","⚡","Hızlı Tekrar · 14 gün","Sınava az kala: bütün konular 14 günde, günde 3-4 konu")}
 <div class="y-door" id="yzh"><span class="ik">📝</span><div><b>Yazılıya Hazırlık</b><span>Deneme sınavı, konuşma ve dinleme hazırlığı, ders notu hesaplama</span></div></div>`;
 $("#geri").onclick=sinifHome;$("#yzh").onclick=yazili;
 app.querySelectorAll(".yl").forEach(e=>e.onclick=()=>iz(e.dataset.t)?yolGun(e.dataset.t):yolBas(e.dataset.t));toTop();
}
window.yolHome=yolHome;

/* ================= YAZILIYA HAZIRLIK ================= */
const not=(y,k,d)=>Math.round((y*.7+k*.15+d*.15)*10)/10;
function yazili(){
 S._nav="yazili";window.__yolDon=false;
 const Y=S.yaz,son=Y.son[0];
 app.innerHTML=`<button class="btn ghost" id="geri">← ${S.sinif}. Sınıf</button>
 <div class="card"><h2 style="margin:0">📝 Yazılıya Hazırlık</h2><div class="muted">Ders notun: <b>%70 yazılı</b> + <b>%15 konuşma</b> + <b>%15 dinleme</b>. Üçüne de hazırlan.</div>
 <div class="yz-bar"><div style="width:70%;background:#2e86ab">Yazılı 70</div><div style="width:15%;background:#3a9d5d">K 15</div><div style="width:15%;background:#e0a100">D 15</div></div>
 <div class="muted">Son denemen: ${son?`<b>${son.p}</b> puan (${son.t})`:"henüz yok"} · konuşma: ${Y.k!=null?"<b>"+Y.k+"</b>":"—"} · dinleme: ${Y.d!=null?"<b>"+Y.d+"</b>":"—"}</div></div>
 <div class="y-door" id="z1"><span class="ik">📝</span><div><b>Yazılı Denemesi (%70)</b><span>40 dakika · 100 puan: klasik sorular: özetleme, çıkarım, yorumlama, kanıt, değerlendirme, yeniden yazma</span></div></div>
 <div class="y-door" id="z2"><span class="ik">🏁</span><div><b>Konu Tarama</b><span>Bir temanın bütün konularından karma test (anında geri bildirim)</span></div></div>
 <div class="y-door" id="z3"><span class="ik">🎤</span><div><b>Konuşma Sınavı Hazırlığı (%15)</b><span>Konu çek, planını yap, 2 dakika konuş, kendini puanla</span></div></div>
 <div class="y-door" id="z4"><span class="ik">🎧</span><div><b>Dinleme Sınavı Hazırlığı (%15)</b><span>Metni dinle, soruları cevapla</span></div></div>
 <div class="y-door" id="z5"><span class="ik">🧮</span><div><b>Ders Notu Hesaplayıcı</b><span>Yazılı, konuşma, dinleme → ders notu; hedef nota kaç gerek?</span></div></div>
 ${window.yaz2Var&&yaz2Var(S.sinif)?`<div class="y-door" id="z7"><span class="ik">📄</span><div><b>1. Dönem 2. Yazılı Paketi</b><span>Gerçek sınav biçiminde, açık uçlu ${yaz2Var(S.sinif)} yazılı + puanlama anahtarı + PDF</span></div></div>`:""}
 <div class="y-door" id="z6"><span class="ik">📚</span><div><b>Konu Rehberi</b><span>Bütün konuları gözden geçir</span></div></div>`;
 $("#geri").onclick=sinifHome;$("#z1").onclick=denemeBas;$("#z2").onclick=()=>temaSec();$("#z3").onclick=konusma;$("#z4").onclick=dinleme;$("#z5").onclick=hesap;$("#z6").onclick=()=>rehber();{const z7=$("#z7");if(z7)z7.onclick=yaz2Liste}toTop();
}
window.yazili=yazili;
/* --- Yazılı denemesi --- */
function denemeBas(){
 app.innerHTML=`<button class="btn ghost" id="geri">← Yazılıya Hazırlık</button><div class="card"><h2 style="margin:0">📝 Yazılı Denemesi</h2><div class="muted">Klasik (açık uçlu) sınav · 40 dakika · 100 puan</div></div><div class="card"><b>Nasıl işler?</b><ol class="pk-ad"><li>Bir metin verilir. Metni dikkatle oku; sorular onun üzerinedir.</li><li><b>7 klasik soru:</b> özetleme (10), çıkarım (20), yorumlama (20), kanıt gösterme (10), değerlendirme (15), yeniden yazma (15), yazım-noktalama (10).</li><li>Cevapları kendi cümlelerinle yaz; gerekçe ve metinden örnek ver.</li><li>Bitince her soru için <b>ölçüt listesi</b> ve güçlü cevap ipuçları gelir. Cevabını ölçütlere göre <b>kendin puanla</b>; bilgisayar yalnızca öneri yapar.</li></ol></div><div class="row"><button class="btn gold" id="bs" style="font-size:18px;padding:14px 26px">▶ Sınavı başlat</button></div>`;
 $("#geri").onclick=yazili;$("#bs").onclick=deneme;toTop();
}
function deneme(){
 const adaylar=METINLER.filter(m=>m.sinif==S.sinif&&m.kisa&&m.kisa.length>1&&m.kural);const M=adaylar[Math.floor(Math.random()*adaylar.length)];
 if(!M){app.innerHTML="<div class='card'>Bu sınıf için metin bulunamadı.</div>";return}
 const NZ=["Şiir","Koşuk","Türkü","Gazel","Saf Şiir","Mesnevi","Kaside","Tanzimat Şiiri"],siir=NZ.includes(M.tur);
 const nk=x=>tr(String(x||"")).replace(/[^a-zçğıöşü0-9 ]/g," ").replace(/\s+/g," ").trim();
 const kel=t=>(t||"").trim().split(/\s+/).filter(Boolean).length,cum=t=>(t||"").split(/[.!?]+/).filter(x=>kel(x)>=3).length;
 const gerek=v=>/çünkü|bu nedenle|bu yüzden|dolayısıyla|böylece|nedeniyle|sebebiyle/.test(nk(v));
 const gonder=(v,hat)=>{const w=new Set(nk(M.sent.join(" ")).split(" ").filter(x=>x.length>=5));const a=nk(v).split(" ");return a.filter(x=>w.has(x)).length>=(hat||2)};
 const kw=(v,l)=>{const n=nk(v);return l.some(w=>n.includes(nk(w)))};
 const ded=(M.ded||[]).slice(0,2),errs=Object.entries(M.kural.err||{});
 const kural=M.kural;
 const Q=[];
 Q.push({ad:"1 · Özetleme",p:10,s:"Metni kendi cümlelerinle 2-3 cümlede özetle; ana duygu ya da düşünceyi belirt.",c:[["Metnin konusunu ve ana duygu/düşüncesini belirttim",4,null],["Metni kopyalamadım, kendi cümlelerimle yazdım",3,null],["2-3 cümleyle, anlaşılır biçimde yazdım",3,v=>cum(v)>=2&&cum(v)<=4]],ip:"Güçlü özet: ‘Ne anlatılıyor?’ ve ‘Ne hissettiriyor / ne öğütlüyor?’ sorularını aynı anda yanıtlar; metinden sözcük kopyalamaz."});
 Q.push({ad:"2 · Çıkarım",p:20,s:M.kisa[0][0],c:M.kisa[0][1].map((x,n)=>[x[0],n<2?7:6,v=>kw(v,x[1])]),ip:"Güçlü cevap: önce metinden bir ifadeyi gösterir, sonra ondan bir anlam çıkarır, sonra ‘çünkü…’ ile nedenini söyler."});
 Q.push({ad:"3 · Yorumlama",p:20,s:M.kisa[1][0],c:M.kisa[1][1].map((x,n)=>[x[0],n<2?7:6,v=>kw(v,x[1])]),ip:"Güçlü cevap: kendi bakışını metne bağlar; örnek verir, benzetme/duyu gibi anlatım öğelerini fark eder."});
 Q.push({ad:"4 · Kanıt gösterme",p:10,s:"Aşağıdaki yargıların her biri için metindeki kanıtı (dize/cümle) alıntıla ve neden kanıt olduğunu açıkla.<ol>"+ded.map(d=>`<li>${eh(d[0])}</li>`).join("")+"</ol>",
  c:ded.flatMap((d,n)=>{const line=M.sent[(d[1][0]||1)-1]||"";const ks=nk(line).split(" ").filter(x=>x.length>=4);return [[`${n+1}. yargı için doğru ifadeyi buldum`,3,v=>ks.filter(x=>nk(v).includes(x)).length>=Math.min(2,ks.length)],[`${n+1}. yargı için gerekçe yazdım`,2,v=>gerek(v)]]}),
  ip:"Kanıtlar: "+ded.map((d,n)=>`${n+1}) “${M.sent[(d[1][0]||1)-1]||""}” — ${d[2]}`).join(" · ")});
 Q.push({ad:"5 · Değerlendirme",p:15,s:"Metindeki bakış açısına/düşünceye katılıyor musun? Katılıp katılmadığını gerekçelendir; kendi yaşantından ya da gözleminden bir örnek ver.",c:[["Katılıp katılmadığımı açıkça belirttim",4,v=>/katılıyorum|katılmıyorum|kısmen|bence|bana göre/.test(nk(v))],["Gerekçemi ‘çünkü…’ gibi bir bağlaçla açıkladım",4,v=>gerek(v)],["Kendi yaşantımdan/gözlemimden örnek verdim",4,v=>/örneğin|mesela|bir gün|geçen|okulda|evde|arkadaş/.test(nk(v))],["Metne gönderme yaptım",3,v=>gonder(v,1)]],ip:"Güçlü cevap: ‘katılıyorum/katılmıyorum’ der; nedenini söyler; gerçek bir örnekle destekler; metindeki ifadeye bağlar."});
 Q.push({ad:"6 · Yeniden yazma",p:15,s:siir?"Bu şiirin anlattığı duyguyu bozmadan, onu en az 4 cümlelik düz yazı (betimleme) paragrafına dönüştür.":"Metni, olayın içindeki başka bir kişinin ağzından (ya da farklı bir bakış açısıyla) en az 4 cümleyle yeniden anlat.",c:[["Metnin anlamını/duygusunu korudum",5,null],[siir?"Duyulara (görme, işitme…) ve benzetmelere başvurdum":"Bakış açısını/anlatıcıyı gerçekten değiştirdim",4,v=>siir?/gibi|sanki|kokus|ses|renk|görür|duyar|dokun/.test(nk(v)):/ben |bana|benim|onun|ona/.test(nk(v)+" ")],["En az 4 cümle yazdım",3,v=>cum(v)>=4],["Yazım ve noktalamaya dikkat ettim",3,null]],ip:"Güçlü cevap: içeriği korur, ama biçimi gerçekten değiştirir; yeni anlatıcının duygusunu ve sesini hissettirir."});
 const dp=[7,7,6,6,6].slice(0,0);const kp=errs.length?[...Array(errs.length)].map((_,i)=>Math.floor(10/errs.length)+(i<10%errs.length?1:0)):[];
 Q.push({ad:"7 · Yazım ve noktalama",p:10,s:"Aşağıdaki paragrafta <b>"+errs.length+"</b> cümlede yazım ya da noktalama hatası var. Hatalı cümleleri bulup doğrusunu yaz, kuralı kısaca belirt.<div class='txt' style='margin-top:6px'>"+kural.par.map((x,i)=>`${i+1}. ${eh(x)}`).join("<br>")+"</div>",c:errs.map(([ix,e],n)=>[`${+ix+1}. cümleyi doğru düzelttim`,kp[n],v=>nk(v).includes(nk(e[0][0]))]),ip:errs.map(([ix,e])=>`${+ix+1}. cümle: “${e[0][0]}” — ${e[1]}`).join(" · ")});
 const ans=Q.map(()=>""),bas=Date.now(),SURE=40*60;let i=-1,iv;
 const ust=()=>{const k=Math.max(SURE-(Date.now()-bas)/1000,0);return `⏱️ ${Math.floor(k/60)}:${String(Math.floor(k%60)).padStart(2,"0")}`};
 const metinHTML=()=>`<details class="card" ${i<0?"open":""}><summary><b>📄 ${eh(M.baslik)}</b> <span class="muted">(metni aç/kapat)</span></summary><div class="txt" style="margin-top:6px">${sentHTML(M.sent)}</div></details>`;
 const zaman=()=>{clearInterval(iv);iv=setInterval(()=>{const e=$("#zt");if(e)e.textContent=ust();if(Date.now()-bas>SURE*1000){clearInterval(iv);bitir()}},1000)};
 function adim(){
  if(i>=Q.length)return bitir();
  if(i<0){app.innerHTML=`<div class="card"><div class="ar-ust"><b>Önce metni oku</b><span id="zt">${ust()}</span></div></div>${metinHTML()}<div class="row"><button class="btn gold" id="sn">Sorulara geç →</button></div>`;zaman();$("#sn").onclick=()=>{i=0;adim()};toTop();return}
  const q=Q[i];
  app.innerHTML=`<div class="card"><div class="ar-ust"><b>${q.ad} (${q.p}p)</b><span id="zt">${ust()}</span></div><div class="muted">Soru ${i+1}/${Q.length}</div></div>${metinHTML()}<div class="card"><div class="yq">${q.s}</div><div class="defter"><textarea id="ta" rows="${i===0||i===3?6:7}" placeholder="Cevabını buraya yaz…">${eh(ans[i])}</textarea></div></div><div class="row"><button class="btn ghost" id="on">← Önceki</button><button class="btn gold" id="sn">${i===Q.length-1?"Sınavı bitir ✔":"İleri →"}</button></div>`;
  zaman();const ta=$("#ta");ta.oninput=()=>{ans[i]=ta.value};
  $("#on").onclick=()=>{ans[i]=ta.value;i--;adim()};$("#sn").onclick=()=>{ans[i]=ta.value;i++;adim()};toTop();
 }
 function bitir(){
  clearInterval(iv);const sure=Math.round((Date.now()-bas)/60000);
  const hs=()=>{let t=0;app.querySelectorAll(".cb:checked").forEach(c=>t+=+c.dataset.p);return t};
  app.innerHTML=`<div class="card"><h2 style="margin:0">🔍 Cevaplarını puanla</h2><div class="muted">Her ölçüt için cevabına bak; sağlıyorsa kutuyu işaretle. Bilgisayarın önerileri işaretli geldi, sen düzeltebilirsin. Süre: ${sure} dk.</div><div class="yz-top" id="tp" style="font-size:26px;font-weight:800;margin-top:6px"></div></div>
  ${Q.map((q,k)=>`<div class="card"><b>${q.ad} (${q.p}p)</b><div class="muted" style="margin:4px 0">${q.s.replace(/<[^>]+>/g," ")}</div><div class="defter" style="background:#f6f8fc;border-radius:10px;padding:8px;white-space:pre-wrap">${ans[k].trim()?eh(ans[k]):"<i>(boş bıraktın)</i>"}</div>${q.c.map(c=>`<label class="crit" style="display:flex;gap:8px;align-items:flex-start;margin-top:6px"><input type="checkbox" class="cb" data-p="${c[1]}" ${c[2]&&ans[k].trim()&&c[2](ans[k])?"checked":""} style="width:22px;height:22px;flex:none"><span>${eh(c[0])} <b>(${c[1]}p)</b></span></label>`).join("")}<div class="muted" style="margin-top:6px">💡 ${q.ip}</div></div>`).join("")}
  <div class="row"><button class="btn gold" id="kay">💾 Puanımı kaydet</button><button class="btn ghost" id="yz">Yazılıya Hazırlık</button></div><div id="kf"></div>`;
  const gun=()=>{const t=hs();$("#tp").innerHTML=`${t} / 100 ${t>=85?"🏆":t>=70?"🎉":t>=50?"💪":"📚"}`;return t};gun();
  app.querySelectorAll(".cb").forEach(c=>c.onchange=gun);
  $("#kay").onclick=()=>{const t=gun();S.yaz.son.unshift({p:t,t:new Date().toLocaleDateString("tr-TR"),a:0,b:0,c:t});S.yaz.son=S.yaz.son.slice(0,10);save();$("#kf").innerHTML=`<div class="fb good">Kaydedildi: ${t} puan. ${t>=70?"İyi gidiyorsun!":"Güçlü cevap ipuçlarını oku ve yeni bir deneme çöz."}</div>`;$("#kay").disabled=true;if(t>=70&&typeof konfeti==="function")try{konfeti()}catch(e){}};
  $("#yz").onclick=yazili;toTop();
 }
 adim();
}
/* --- Hesaplayıcı --- */
function hesap(){
 const Y=S.yaz,y0=Y.son[0]?Y.son[0].p:70;
 app.innerHTML=`<button class="btn ghost" id="geri">← Yazılıya Hazırlık</button><div class="card"><h2 style="margin:0">🧮 Ders Notu Hesaplayıcı</h2><div class="muted">Not = yazılı×0,70 + konuşma×0,15 + dinleme×0,15</div></div>
 <div class="card"><label>📝 Yazılı <b id="vy">${y0}</b></label><input type="range" id="y" min="0" max="100" value="${y0}" style="width:100%"><label>🎤 Konuşma <b id="vk">${Y.k!=null?Y.k:70}</b></label><input type="range" id="k" min="0" max="100" value="${Y.k!=null?Y.k:70}" style="width:100%"><label>🎧 Dinleme <b id="vd">${Y.d!=null?Y.d:70}</b></label><input type="range" id="d" min="0" max="100" value="${Y.d!=null?Y.d:70}" style="width:100%"><div class="fb good" style="text-align:center;font-size:20px;margin-top:10px" id="sn"></div></div>
 <div class="card"><b>🎯 Hedefim</b><div class="muted">Hedef ders notun kaç olsun? Konuşma ve dinleme değerleri yukarıdakiler kabul edilir.</div><input type="number" id="h" class="inp" min="0" max="100" value="85" style="width:100px"><div id="hs" style="margin-top:8px"></div></div>`;
 const g=id=>+$("#"+id).value,hes=()=>{["y","k","d"].forEach(x=>$("#v"+x).textContent=g(x));$("#sn").innerHTML=`Ders notu: <b>${not(g("y"),g("k"),g("d"))}</b>`;
  const h=g("h"),ger=(h-.15*g("k")-.15*g("d"))/.7;$("#hs").innerHTML=ger>100?`⚠️ Bu konuşma/dinleme notlarıyla ${h} hedefi yazılı 100 alsan bile tutmuyor. Konuşma ve dinlemeni yükselt.`:`Hedef <b>${h}</b> için yazılıdan en az <b>${Math.max(Math.ceil(ger),0)}</b> almalısın.`};
 app.querySelectorAll("input").forEach(e=>e.oninput=hes);hes();$("#geri").onclick=yazili;toTop();
}
/* --- Konuşma hazırlığı --- */
function konusma(){
 const T=temalar().filter(t=>!t.soon).map(t=>t.ad),M=metinler().map(m=>m.baslik);
 const sab=["Okumanın hayatımıza katkısı","Bir şiirin insanı nasıl etkilediği","Dilimizi korumak neden önemli?","Teknoloji çağında kitap","Sessizliğin ve konuşmanın değeri","Örnek aldığım bir edebiyatçı"];
 const konular=[...sab,...T.map(x=>"“"+x+"” teması hakkındaki düşüncelerim"),...M.slice(0,6).map(x=>"“"+x+"” metninden ne öğrendim?")];
 let konu=konular[Math.floor(Math.random()*konular.length)];
 function ekran(){
  app.innerHTML=`<button class="btn ghost" id="geri">← Yazılıya Hazırlık</button><div class="card"><h2 style="margin:0">🎤 Konuşma Sınavı Hazırlığı</h2><div class="muted">Hazırlıklı konuşma: 1 dk planla, 2 dk konuş.</div></div>
  <div class="card" style="text-align:center"><div class="ar-tag">Konun</div><div class="ar-q" style="font-size:20px">${eh(konu)}</div><button class="btn ghost" id="yn">🎲 Başka konu</button></div>
  <div class="card"><b>📋 Plan kartı</b><ol class="pk-ad"><li><b>Giriş (20 sn):</b> dikkat çek: bir soru, söz ya da kısa örnek. Konuyu söyle.</li><li><b>Gelişme (80 sn):</b> 2 düşünce + her biri için gerekçe (“çünkü…”) ve bir örnek (metinden ya da yaşamdan).</li><li><b>Sonuç (20 sn):</b> tek cümlede özetle, mesajını ver.</li></ol><div class="muted">İpucu: “Öncelikle…, ayrıca…, sonuç olarak…” bağlayıcılarını kullan.</div></div>
  <div class="card" style="text-align:center"><div class="ar-sn" id="kz">2:00</div><div class="row" style="justify-content:center"><button class="btn gold" id="ks">▶ Konuşmaya başla</button><button class="btn ghost" id="kd">⏹ Bitir</button></div></div>
  <div class="card"><b>✅ Kendini değerlendir</b><div class="muted">Her ölçüt 0–4 puan (toplam 20 → 100'e çevrilir).</div>${["İçerik ve düzen (giriş-gelişme-sonuç)","Dil ve ifade (doğru, açık, zengin sözcük)","Akıcılık, vurgu ve tonlama","Beden dili ve göz teması","Süre kullanımı"].map((x,i)=>`<div style="margin:8px 0">${x}<br><input type="range" min="0" max="4" value="2" class="kr" data-i="${i}" style="width:70%"> <b class="kv">2</b></div>`).join("")}<div class="fb good" id="ks2"></div><button class="btn gold" id="kk">💾 Puanımı kaydet</button></div>`;
  $("#geri").onclick=yazili;$("#yn").onclick=()=>{konu=konular[Math.floor(Math.random()*konular.length)];ekran()};
  let iv,t0;const durdur=()=>clearInterval(iv);
  $("#ks").onclick=()=>{durdur();t0=Date.now();iv=setInterval(()=>{const k=Math.max(120-(Date.now()-t0)/1000,0);$("#kz").textContent=Math.floor(k/60)+":"+String(Math.floor(k%60)).padStart(2,"0");if(k<=0){durdur();$("#kz").textContent="⏰ Süre bitti"}},250)};
  $("#kd").onclick=durdur;
  const hs=()=>{let t=0;app.querySelectorAll(".kr").forEach(e=>{t+=+e.value;e.nextElementSibling.textContent=e.value});$("#ks2").innerHTML=`Konuşma puanın: <b>${t*5}</b>/100`;return t*5};
  app.querySelectorAll(".kr").forEach(e=>e.oninput=hs);hs();
  $("#kk").onclick=()=>{S.yaz.k=hs();save();$("#ks2").innerHTML+=" ✅ kaydedildi"};toTop();
 }
 ekran();
}
/* --- Dinleme hazırlığı --- */
function dinleme(){
 const ML=metinler().filter(m=>m.ded&&m.ded.length&&m.sent&&m.sent.length>=3);
 if(!ML.length){app.innerHTML="<div class='card'>Bu sınıf için dinleme metni yok.</div>";return}
 const M=ML[Math.floor(Math.random()*ML.length)],metin=M.sent.slice(0,8).join(" ").replace(/\s+/g," ");
 const dogru=M.ded.slice(0,3).map(x=>({q:x[0],ok:true})),
  baska=shuf(METINLER.filter(m=>m.id!==M.id&&m.tur!==M.tur&&m.ded&&m.ded.length)).slice(0,2).map(m=>({q:m.ded[0][0],ok:false}));
 const Q=shuf([...dogru,...baska]),ans=Array(Q.length).fill(null);const ses="speechSynthesis" in window;
 let dinlendi=0;
 app.innerHTML=`<button class="btn ghost" id="geri">← Yazılıya Hazırlık</button><div class="card"><h2 style="margin:0">🎧 Dinleme Sınavı Hazırlığı</h2><div class="muted">Metni dinle (ekranda yazı yok!), sonra ifadelerin metne uyup uymadığını işaretle.</div></div>
 <div class="card" style="text-align:center"><div style="font-size:46px">🎧</div><b>${eh(M.baslik)}</b><p class="muted">En fazla 2 kez dinleyebilirsin. Dinlerken not alabilirsin.</p><div class="row" style="justify-content:center"><button class="btn gold" id="oyn">▶ Dinle</button><button class="btn ghost" id="dur">⏹ Durdur</button></div><div class="muted" id="dd">Dinleme hakkı: 2</div>${ses?"":`<div class="fb bad">Bu cihazda sesli okuma yok. Öğretmenin metni okuması için “Metni göster”i kullan.</div><button class="btn ghost" id="mg">📄 Metni göster (öğretmen okuyacak)</button>`}<div id="mt" style="display:none;text-align:left;margin-top:8px" class="txt">${eh(metin)}</div></div>
 <div class="card"><b>Doğru mu, yanlış mı?</b><div class="muted">İfade metinde anlatılana uyuyorsa Doğru, uymuyorsa Yanlış.</div>${Q.map((x,i)=>`<div class="dn-q"><div>${i+1}) ${eh(x.q)}</div><div class="kcs"><span class="kc dn" data-i="${i}" data-v="1">✔ Doğru</span><span class="kc dn" data-i="${i}" data-v="0">✘ Yanlış</span></div></div>`).join("")}<div id="dsn"></div><button class="btn gold" id="dk">Kontrol et</button></div>`;
 $("#geri").onclick=()=>{try{speechSynthesis.cancel()}catch(e){}yazili()};
 let u;
 $("#oyn").onclick=()=>{if(!ses)return;if(dinlendi>=2){$("#dd").textContent="Dinleme hakkın bitti.";return}dinlendi++;$("#dd").textContent="Dinleme hakkı: "+(2-dinlendi);try{speechSynthesis.cancel();u=new SpeechSynthesisUtterance(metin);u.lang="tr-TR";u.rate=.9;const v=speechSynthesis.getVoices().find(x=>/^tr/i.test(x.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}};
 $("#dur").onclick=()=>{try{speechSynthesis.cancel()}catch(e){}};
 const mg=$("#mg");if(mg)mg.onclick=()=>{$("#mt").style.display="block"};
 app.querySelectorAll(".dn").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;ans[i]=+b.dataset.v;app.querySelectorAll(`.dn[data-i="${i}"]`).forEach(x=>x.classList.remove("usta"));b.classList.add("usta")});
 $("#dk").onclick=()=>{if(ans.some(x=>x===null)){$("#dsn").innerHTML="<div class='fb bad'>Bütün ifadeleri işaretle.</div>";return}
  let d=0;Q.forEach((x,i)=>{if((ans[i]===1)===x.ok)d++});const p=Math.round(d/Q.length*100);S.yaz.d=p;save();
  $("#mt").style.display="block";
  $("#dsn").innerHTML=`<div class="fb ${d>=4?"good":"bad"}"><b>${d}/${Q.length} doğru → dinleme puanın ${p}</b>${Q.map((x,i)=>`<div class="crit ${(ans[i]===1)===x.ok?"y":"n"}">${(ans[i]===1)===x.ok?"✔":"✘"} ${eh(x.q)} → <b>${x.ok?"Doğru":"Yanlış"}</b></div>`).join("")}<div class="muted">Metin aşağıda açıldı; dinlediklerinle karşılaştır.</div></div>`;try{speechSynthesis.cancel()}catch(e){}};
 toTop();
}
/* ---------- giriş kapıları ---------- */
const _sh=sinifHome;
sinifHome=function(){_sh();const d=document.querySelector(".doors");if(d){d.insertAdjacentHTML("afterend",`<div class="y-door" id="d7"><span class="ik">🧭</span><div><b>Görev Yolu</b><span>Bütün müfredatı günlere yayarak tekrar et: konu + test + oyun, 30–40 gün ya da 14 günde hızlı tekrar</span></div></div><div class="y-door" id="d8"><span class="ik">📝</span><div><b>Yazılıya Hazırlık</b><span>Deneme sınavı, konuşma ve dinleme hazırlığı, ders notu hesaplama</span></div></div>`);$("#d7").onclick=yolHome;$("#d8").onclick=yazili}};
const st=document.createElement("style");st.textContent=`.yol-g{display:flex;gap:10px;align-items:center;padding:8px;border-radius:12px;background:#f3f6ff;margin:6px 0;color:#223}.yol-g.ok{background:#e1f4e7}.yol-g>div{flex:1}.yol-h{display:flex;flex-wrap:wrap;gap:5px;margin:8px 0}.yol-n{width:34px;height:34px;border-radius:10px;border:2px solid #c7d6ff;background:#fff;font-weight:700;color:#234}.yol-n.b{background:#bfe8c9;border-color:#3a9d5d}.yol-n.a{background:#ffd25e;border-color:#c9922b}.yol-n.s{outline:3px solid #1f3a68}
.yz-bar{display:flex;margin:8px 0;border-radius:8px;overflow:hidden;color:#fff;font-size:12px;font-weight:700;text-align:center}.yz-bar div{padding:5px 0}.dn-q{margin:10px 0}.opt.sel{background:#fff4d6;border-color:#c9922b}
.dark .yol-g{background:#27324d;color:#e8ecf7}.dark .yol-g.ok{background:#1f4a31}.dark .yol-n{background:#27324d;color:#e8ecf7;border-color:#40507a}.dark .yol-n.b{background:#1f4a31}.dark .yol-n.a{background:#8a6b1c}`;
document.head.appendChild(st);
if(S.sinif){try{sinifHome()}catch(e){}}
})();
