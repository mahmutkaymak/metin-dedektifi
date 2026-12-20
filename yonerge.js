/* ===== Her etkinlikte "Nasıl oynanır?" kutusu + yazma etkinliklerinde dokunarak cümle kurma parçaları ===== */
(function(){
const N={
kanit:["Soruyu oku: metinde hangi bilgi isteniyor?","Bu bilgiyi veren cümleye dokun, cümle renklenir. Yanlış seçtiysen tekrar dokunup kaldır.","Seçimin bitince ekrandaki düğmeye bas; doğru ve eksikler gösterilir."],
ses:["Önce metni oku.","Soruyu oku (kim anlatıyor, yazarın bakışı nasıl?).","Seçeneklerden birine dokun; doğruysa açıklaması çıkar."],
kural:["Paragraftaki hatalı cümleleri bul: yazım (de/da, ki, mi…) ya da noktalama hatası arıyoruz.","Hatalı bulduğun cümlelere dokun.","Sonra hatayı düzeltme adımı gelir; kuralı hatırlayarak seç."],
yalan:["Metni oku.","Dört ifadeden üçü metne uyuyor, biri uymuyor.","Metne UYMAYAN ifadeye dokun. Süre işliyor ama acele etme."],
ded:["Üstte bir iddia var.","İddiayı destekleyen, metinde açıkça yazan cümleye dokun (kırmızı iple bağlamış olursun).","Birden fazla cümle gerekebilir; bitince düğmeye bas."],
mer:["Metni oku.","Merdivenin her basamağında üç seçenek var: BULGU metinde yazanı, ÇIKARIM ondan çıkan sonucu, YORUM genel değerlendirmeyi söyler.","Her basamak için doğru cümleye dokun."],
yap:["Metni oku.","Üç parçayı sırayla seç: 1) metne gönderme, 2) çıkarım, 3) gerekçe (çünkü…).","Seçtiklerin birleşip bir yorum cümlesi olur."],
kisa:["Metni oku ve soruyu düşün.","Yorumun 3 parça olsun: metne gönderme + çıkarım + gerekçe (çünkü…).","Yazmakta zorlanırsan altındaki parçalara dokun, cümlen kurulsun; sonra kendi sözcüklerinle düzelt."],
dizme:["Cümleler karışık verildi, ilk cümle yerinde.","Sıradaki cümleye dokun; yanlış yerleştirdiysen yeniden dokunup geri al.","Bağlaçlara, zamirlere, “önce/sonra” gibi sözcüklere bak."],
yazim:["Hasta cümle ekranda: içinde bir yazım ya da noktalama hatası var.","1) Hatalı sözcüğe (ya da noktalama yerine) dokun.","2) Doğru yazımı seç; kural açıklaması çıkar."],
dava:["1) Metinde dediğini destekleyen cümlelere dokun (kanıt).","2) Dava sorusuna yorumunu yaz; parçalara dokunarak da kurabilirsin.","3) Sonunda indirilebilir Dedektif Raporu hazırlanır."],
zincir:["Üç halka var: BULGU (metinde ne görüyorum?), ÇIKARIM (bundan ne anlıyorum?), YORUM (genel olarak ne söylenebilir?).","Her halka için bir cümle yaz ya da kartlardan seç.","Sırayla dolunca zincir tamamlanır."],
mimar:["Güçlü bir analiz paragrafı 4 parçadan oluşur: metne gönderme → çıkarım → gerekçe (çünkü…) → genel yorum.","Cümle parçalarına bu sırayla dokun.","Parçalar yerine oturunca paragraf hazır."],
anlatici:["Aşağıdaki bölümü başka bir anlatıcının ağzından yeniden yaz: olay aynı, bakış değişir.","1. kişiye çevirirken “o/onlar” yerine “ben/biz” kullan; fiil kişisi de değişir.","Zorlanırsan başlangıç parçalarına dokun. En altta ne değiştiğini 1–2 cümleyle açıkla."],
curut:["Üstteki iddia YANLIŞ.","1) Bu iddiayı çürüten cümleyi metinde işaretle.","2) “Oysa metinde … çünkü …” kalıbıyla çürüt; parçalara dokunarak başlayabilirsin."],
uslup:["Pano, metnin cümle uzunluğu, ünlem, tekrar gibi ipuçlarını gösterir.","Üslubu en iyi anlatan 1–2 sözcüğe dokun.","Gerekçeni yaz: panodaki bir ipucu + metinden bir sözcük."],
kars:["İki metin var: A ve B.","1) Benzerlikleri yaz: “Her ikisinde de …”","2) Farkları yaz: “A …, oysa B …” Parçalara dokunarak başlayabilirsin."],
elestiri:["Üç adımda kısa bir eleştiri yaz: 1) Tanıt: metin ne anlatıyor? 2) Çözümle: bir ayrıntıyı göster. 3) Değerlendir: bence … çünkü …","Her kutu için altındaki parçalara dokun; sonra kendi sözcüklerinle düzelt.","Her yargın bir gerekçeye dayansın."]
};
const C={
kisa:{ta:["Bence …","Metinde “…” denmesi,","Bu da gösteriyor ki …","Çünkü …"]},
anlatici:{ta:["Ben …","Benim …","O gün …","Gözlerimi …"],tb:["Zamirler … oldu.","Fiil kişisi … oldu.","Bakış açısı … oldu.","Anlatıcı artık …"]},
curut:{ta:["İddiaya göre …","Oysa metinde “…” denmektedir.","Bu nedenle iddia yanlıştır, çünkü …"]},
uslup:{ta:["Bence üslup …","Çünkü panoda … var.","Ayrıca metinde “…” sözcüğü …"]},
kars:{ta:["Her ikisinde de …","Ortak nokta: …","Bu yüzden benzerler, çünkü …"],tb:["A …, oysa B …","Fark: …","A’da …, B’de …"]},
elestiri:{t1:["Bu metin … anlatıyor.","Metin … hakkındadır."],t2:["Metinde “…” ayrıntısı var.","Bu ayrıntı … gösteriyor."],t3:["Bence … çünkü …","Güçlü yönü …, çünkü …","Zayıf yönü …, çünkü …"]}
};
S.ny=S.ny||{};
if(typeof yRun==='function'){const _yr=yRun;yRun=function(c){if(c.__g)return _yr(c);const n=c.items.length;app.innerHTML=`<button class="btn ghost" id="geri">←</button><div class="sahne s-kanit">${c.ikon} ${c.ad}</div><div class="card" style="background:#fff8e1"><b>🎯 Görevin</b><p style="margin:6px 0">${n} soruyu yanıtla. Her sorunun süresi <b>${c.sure} saniye</b>.</p></div><div class="card"><b>📋 Ne yapacaksın?</b><ol style="margin:6px 0 0 18px;padding:0;line-height:1.5"><li>Soruyu oku, seçeneklerden birine <b>bir kez dokun</b>.</li><li>Üstteki süre çubuğu azalır; süre dolarsa soru yanlış sayılır.</li><li>Doğru cevap puan verir; <b>hızlı</b> cevaplarsan ve <b>üst üste</b> doğru yaparsan ekstra puan kazanırsın.</li><li>Her cevaptan sonra açıklama çıkar; hazır olunca <b>Sonraki</b>’ye bas.</li></ol></div><div class="muted" style="text-align:center;margin:6px 0">Süre, <b>Başla</b>’ya basınca işlemeye başlar.</div><div class="row" style="justify-content:center"><button class="btn gold" id="basla">▶ Başla</button></div>`;toTop();$("#geri").onclick=c.back;$("#basla").onclick=()=>{c.__g=1;_yr(c)}}}
window.__oy=null;
const _oyun=oyun;
const KENDI={hiz:1,sozcuk:1}; /* kendi giriş ekranı olanlar */
const ORNEK={kanit:"Soru: “Şair neden üzgün?” → metinde bunu söyleyen cümleye dokunursun.",ded:"İddia: “Anlatıcı yalnızdır.” → bunu doğrulayan cümleye dokunursun.",yalan:"Dört ifadeden üçü metne uyar; uymayanı seçersin.",kural:"“Herşey yolunda de.” gibi hatalı cümleleri bulursun.",dava:"Önce kanıt cümlelere dokunur, sonra “Bence … çünkü metinde ‘…’ deniyor.” diye yazarsın."};
function giris(m,k,devam){
 const o=OYUNLAR.find(x=>x.k===k)||{ad:"Etkinlik",ikon:"🎯",acik:""};
 const st=N[k]||[];
 app.innerHTML=`<button class="btn ghost" id="geri">← ${esc(m.baslik)}</button><div class="sahne s-${k}"><span style="font-size:22px">${o.ikon}</span>${o.ad}</div>
 <div class="card" style="background:#fff8e1"><b>🎯 Görevin</b><p style="margin:6px 0">${o.acik}</p>${ORNEK[k]?`<div class="muted"><b>Örnek:</b> ${ORNEK[k]}</div>`:""}</div>
 ${st.length?`<div class="card"><b>📋 Ne yapacaksın?</b><ol style="margin:6px 0 0 18px;padding:0;line-height:1.5">${st.map(x=>`<li>${x}</li>`).join("")}</ol></div>`:""}
 <div class="muted" style="text-align:center;margin:6px 0">Hazır olunca başla. Bu ekranda süre ve puan işlemez.</div>
 <div class="row" style="justify-content:center"><button class="btn gold" id="basla">▶ Başla</button></div>`;
 toTop();$("#geri").onclick=()=>metin(m.id);$("#basla").onclick=devam}
oyun=function(m,k){window.__oy=null;S.ny[k]=(S.ny[k]||0)+1;save();
 if(KENDI[k]||!N[k]){window.__oy=k;return _oyun(m,k)}
 giris(m,k,()=>{window.__oy=k;_oyun(m,k)})};
["metin","sinifHome","maarif","carsi","salon"].forEach(f=>{try{const o=eval(f);if(typeof o==="function")eval(f+"=function(){window.__oy=null;return o.apply(this,arguments)}")}catch(e){}});
let busy=false;
function guncelle(){
 const k=window.__oy;if(!k||busy)return;
 const sh=app.querySelector(".sahne.s-"+k);if(!sh)return;
 busy=true;
 if(N[k]&&!app.querySelector(".nasil")){
  const ac="";
  sh.insertAdjacentHTML("afterend",`<details class="nasil"${ac}><summary>❓ Nasıl oynanır?</summary><ol>${N[k].map(x=>`<li>${x}</li>`).join("")}</ol></details>`)}
 const cm=C[k]||{};
 Object.keys(cm).forEach(id=>{const ta=app.querySelector("#"+id);if(!ta||ta.dataset.yy)return;ta.dataset.yy=1;
  const box=document.createElement("div");box.className="kcs yy-row";box.innerHTML=cm[id].map((x,i)=>`<span class="kc" data-i="${i}">${x}</span>`).join("");
  const host=ta.closest(".defter")||ta;host.parentNode.insertBefore(box,host);
  box.querySelectorAll(".kc").forEach(e=>e.onclick=()=>{const t=cm[id][+e.dataset.i];ta.value=(ta.value&&!/\s$/.test(ta.value)?ta.value+" ":ta.value)+t;ta.focus();e.classList.add("usta")})});
 busy=false;
}
new MutationObserver(guncelle).observe(app,{childList:true,subtree:false});
const st=document.createElement("style");st.textContent=`.nasil{background:#eef6ff;border:2px solid #9cc3ee;border-radius:14px;padding:8px 12px;margin:8px 0;color:#16324f}.nasil summary{font-weight:700;cursor:pointer}.nasil ol{margin:6px 0 2px 18px;padding:0;font-size:15px;line-height:1.45}.dark .nasil{background:#1d2c44;border-color:#3d5f93;color:#dbe7fb}.yy-row{margin:4px 0}`;
document.head.appendChild(st);
})();
