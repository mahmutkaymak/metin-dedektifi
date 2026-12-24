(function(){"use strict";
const {BT}=window.YZH;
const YZ=window.YZ=[];
window.YZCFG={ders:"COĞRAFYA",kisa:"Coğrafya",sinif:9,kod:"COĞ.9",sure:40};
const sum=a=>a.reduce((x,y)=>x+y.p,0);
const A=(s,p,kr,o)=>({s,p,kr,o});
const Q=(k,b,c,a)=>({k:"COĞ."+k,b,c,p:sum(a),a});
const KL=(n,t,p)=>Vklimo({n,t,p,sub:"Aylık ortalama sıcaklık (°C) ve yağış (mm) · yaklaşık, öğretim amaçlı"});
const AY=["O","Ş","M","N","M","H","T","A","E","E","K","A"];
const TB=(ad,t,p)=>{const c="padding:3px 1px;text-align:center;border:1px solid var(--cizgi,#ccc);font-size:10.5px";return`<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;table-layout:fixed"><tr><th style="${c};width:15%">${ad}</th>${AY.map(a=>`<th style="${c}">${a}</th>`).join("")}</tr><tr><th style="${c}">°C</th>${t.map(v=>`<td style="${c}">${v}</td>`).join("")}</tr><tr><th style="${c}">mm</th>${p.map(v=>`<td style="${c}">${v}</td>`).join("")}</tr></table></div>`};
const MAP=(pins,extra)=>`<div class="hrk">${Vmap(Object.assign({v:"tr",w:420,pins,grid:true,cb:true,al:"Türkiye haritası"},extra||{}))}</div>`;
const RENK=["#2A7F9E","#C2603B","#2E7A52","#7A5BA8","#B8860B","#C0506B","#3F7CAC","#8A6D4B","#4F8F7A","#B5651D"];
const PUSH=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI",baslik,s);YZ.push({id:"c"+i,baslik,tema,renk:RENK[i-1],giris,q})};
window.YZX={A,Q,KL,TB,MAP,PUSH,AY};
})();
(function(){"use strict";const {A,Q,KL,TB,MAP,PUSH}=window.YZX;
const T=window.YZH.BT;
/* ===== SENARYO 1 ===== (9.2.3×2, 9.3.1×2, 9.3.2×2, 9.3.3×2) */
PUSH(1,"Belediye Harita Ofisinde Bir Hafta","Taşkın riski, CBS ve hava olayları","Bir belediyenin harita ofisinde çalışan ekip, dere taşkınlarına karşı hazırlık için CBS kullanıyor ve hava olaylarını izliyor.",[
Q("9.2.3","Mekânsal bilgi teknolojileri",`<p>Ofis, taşkın riskini belirlemek için bir CBS çalışması yürütür: sunucu ve bilgisayarlar (A), harita ve analiz programı (B), uydu görüntüsü ile yağış tablosu (C), analizi yapan harita mühendisi (D), “veriyi topla → katmanlara ayır → analiz et → haritala” adımları (E) kullanılır.</p>${Vlayers()}`,[
 A("A, B, C, D ve E ile gösterilenlerin CBS'nin hangi bileşenlerine karşılık geldiğini yazınız.",6,[["A → donanım",1],["B → yazılım",1],["C → veri",1],["D → insan (kullanıcı)",1],["E → yöntem",2]],"A donanım, B yazılım, C veri, D insan (kullanıcı), E yöntemdir."),
 A("Şekildeki katman mantığından yararlanarak taşkın riski haritası için hangi iki katmanın üst üste bindirilmesi gerektiğini yazınız ve nedenini açıklayınız.",6,[["Akarsu ağı/yağış gibi uygun iki katman belirtir",3],["Katmanların birlikte okunmasıyla yeni bilgi (riskli alan) elde edildiğini açıklar",3]],"Akarsu ve yapı/arazi kullanımı katmanları. Katmanlar üst üste bindirilince dere kıyısındaki yapılaşmış alanlar bulunur; tek katman bu bilgiyi vermez.")]),
Q("9.2.3","Mekânsal bilgi teknolojileri",`<p>Ekip, taşkın bölgesinin son durumunu görmek için uydu görüntülerinden, bir ekip arkadaşı ise sahada GPS alıcısı ile ölçülen konum noktalarından yararlanmıştır.</p>${Vsat()}`,[
 A("Uydu görüntüsü ile veri toplamanın adını yazınız ve sahada ölçüm yapmaya göre bir avantajını belirtiniz.",6,[["Uzaktan algılama",2],["Geniş alanı kısa sürede, ulaşılması zor yerleri de kapsaması gibi bir avantaj",4]],"Uzaktan algılama. Geniş alanı, ulaşılamayan yerleri de kısa sürede ve düzenli aralıklarla görüntüler."),
 A("GPS ile alınan noktaların CBS'de nasıl kullanılacağını bir örnekle açıklayınız.",7,[["GPS'in konum (koordinat) verisi sağladığını belirtir",3],["Bu noktaların CBS'de bir katman olarak haritaya işlendiğini örnekle açıklar",4]],"GPS taşkın sınırındaki noktaların enlem-boylamını verir. Bu noktalar CBS'ye yüklenir, taşkın sınırı katmanı oluşturulur ve yapılarla birlikte okunur.")]),
Q("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Meteoroloji 3 günlük tahmini paylaşmıştır.</p>${Vhava([{g:"Salı",i:"bulut",t:14},{g:"Çarşamba",i:"yagmur",t:11},{g:"Perşembe",i:"yagmur",t:9}])}<p>Belediyenin dere kıyısındaki park ve yürüyüş yolu bu günlerde açıktır.</p>`,[
 A("Tahmine bakarak Perşembe günü için bir olası hava olayı sonucunu (taşkın, trafik vb.) yazınız ve gerekçelendiriniz.",6,[["Makul bir sonuç belirtir (dere taşması, yolda su birikmesi gibi)",3],["Ardışık yağışlı günlerle ilişkilendirir",3]],"Salıdan itibaren iki gün yağış olduğu için toprak doymuş olabilir; Perşembe yağışı derenin taşmasına ve yolda su birikmesine yol açabilir."),
 A("Belediyenin alması gereken iki önlemi yazınız.",4,[["Önlem 1 (yürüyüş yolunu kapatma, uyarı vb.)",2],["Önlem 2 (mazgalları temizleme, vatandaşı bilgilendirme vb.)",2]],"Yürüyüş yolu geçici kapatılır, mazgallar temizlenir; halk kısa mesaj ve afişle uyarılır.")]),
Q("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Bir lise öğrencisi hava olaylarını şu tabloya not almıştır.</p>${T(["Gün","Gözlem"],[["1","Sabah yoğun sis, görüş 200 m; öğlen dağıldı"],["2","Gece açık ve durgun hava, sabah bahçede kırağı"],["3","Öğleden sonra sağanak, rüzgâr hızlandı"]])}`,[
 A("Her gözlemin günlük hayata (ulaşım, tarım, giyim vb.) bir etkisini yazınız.",7,[["1. gözlem için doğru etki",2],["2. gözlem için doğru etki",2],["3. gözlem için doğru etki",3]],"Sis ulaşımı yavaşlatır; kırağı çiçeklenmiş meyve ağaçlarına zarar verir; sağanak trafik ve su baskınını artırır."),
 A("Üç gözlem arasında “tarım ürünleri açısından” en riskli olanı seçip nedenini açıklayınız.",6,[["Seçim mantıklı (kırağı vb.)",2],["Gerekçe gözlemle desteklenir",4]],"Kırağı en risklidir; gece sıcaklığı donma noktasına düşer, çiçek ve körpe sürgünler zarar görür.")]),
Q("9.3.2","İklim sistemi",`<p>Ekip üyelerinden biri, bölgede yağış rejiminin değiştiğini söylemiştir. İklimi etkileyen bileşenler: <b>atmosfer</b>, <b>hidrosfer</b>, <b>kriyosfer</b>, <b>litosfer</b>, <b>biyosfer</b>.</p>`,[
 A("Aşağıdaki durumların hangi iklim sistemi bileşeniyle ilgili olduğunu yazınız: (I) Denizden buharlaşma (II) Dağların yağış bulutlarını yükseltmesi (III) Buzulların erimesi (IV) Ormanın nem salması.",8,[["I → hidrosfer",2],["II → litosfer (yer şekilleri)",2],["III → kriyosfer",2],["IV → biyosfer",2]],"I hidrosfer, II litosfer, III kriyosfer, IV biyosfer."),
 A("Bileşenlerden ikisinin birbirini nasıl etkilediğini bir örnekle açıklayınız.",5,[["İki bileşeni doğru seçer",2],["Etkileşimi örnekle açıklar",3]],"Hidrosfer-atmosfer: deniz yüzeyi ısınınca buharlaşma artar, atmosferin nemi ve yağış artar.")]),
Q("9.3.2","İklim sistemi",`<p>Belediye bölgesinde iklim değişkenleri ölçülmüştür.</p>${T(["Değişken","Ocak","Temmuz"],[["Sıcaklık (°C)","4","24"],["Hava basıncı (hPa)","1018","1010"],["Bağıl nem (%)","78","55"],["Yağış (mm)","95","15"]])}`,[
 A("Tabloya göre kış ve yaz arasındaki farkı iki değişken üzerinden yorumlayınız.",7,[["Sıcaklık farkını sayısal verir",3],["Yağış veya nem farkını yorumlar",4]],"Sıcaklık 20 °C artarken yağış 95 mm'den 15 mm'ye düşüyor; yaz sıcak ve kurak, kış ılık ve yağışlı."),
 A("Ocak ayında basıncın daha yüksek olması rüzgâr ve yağışı nasıl etkileyebilir? Tahminde bulununuz.",6,[["Yüksek basınçta havanın alçalıcı olduğunu belirtir",3],["Bulut/yağış ile ilişkilendirir (ör. daha az yağış beklenir)",3]],"Yüksek basınç alanında hava alçalır, bulut oluşumu zorlaşır; ancak veride Ocak yağışlı olduğu için cepheler/alçak basınç geçişleriyle yağış gelebilir.")]),
Q("9.3.3","İklim verileriyle grafik",`<p>Ankara için iklim verileri verilmiştir.</p>${TB("Ankara",[0.1,1.7,5.9,11.4,16.1,20.3,23.7,23.3,18.5,12.9,6.5,2.1],[34,30,33,43,52,35,15,12,19,29,31,40])}`,[
 A("Verilerle bir klimogram hazırlayacaksınız. Sıcaklık ve yağış için hangi grafik türlerini, hangi eksenlerle kullanacağınızı yazınız.",7,[["Sıcaklık için çizgi grafik",2],["Yağış için sütun grafik",2],["Eksen düzeni (aylar x, sıcaklık/yağış ayrı y)",3]],"Sıcaklık çizgi, yağış sütun grafikle aynı grafikte gösterilir; x ekseni aylar, soldaki y ekseni °C, sağdaki y ekseni mm."),
 A("En sıcak ve en soğuk ayı belirleyip yıllık sıcaklık farkını hesaplayınız.",6,[["En sıcak Temmuz (23,7), en soğuk Ocak (0,1)",3],["Fark 23,6 °C",3]],"En sıcak Temmuz, en soğuk Ocak; 23,7 − 0,1 = 23,6 °C.")]),
Q("9.3.3","İklim verileriyle grafik",`<p>Aynı istasyonun yağış verileri (mm): O 34, Ş 30, M 33, N 43, M 52, H 35, T 15, A 12, E 19, E 29, K 31, A 40.</p>`,[
 A("Yıllık toplam yağışı hesaplayınız. Mevsimlere göre yağış dağılımını (kış-ilkbahar-yaz-sonbahar) sıralayınız.",7,[["Toplam 373 mm",3],["Mevsim toplamlarını doğru hesaplar ve sıralar",4]],"Toplam 373 mm. İlkbahar 128 (33+43+52), kış 104 (40+34+30), sonbahar 79 (19+29+31), yaz 62 (35+15+12). Sıra: ilkbahar > kış > sonbahar > yaz."),
 A("Bu dağılımdan hareketle bölgedeki bir tarımsal uygulamayı (sulama, ürün seçimi) yorumlayınız.",6,[["Yaz kuraklığını belirtir",3],["Uygun uygulamayı belirtir (yaz sulaması, kuru tarım vb.)",3]],"Yaz yağışı az olduğu için sulama gerekir; tahıl gibi ilkbahar yağışından yararlanan ürünler uygundur.")])
]);
/* ===== SENARYO 2 ===== (9.2.2×2, 9.2.3×1, 9.3.1×2, 9.3.2×2) */
PUSH(2,"Türkiye'nin Yeri ve Havası","Konum ve hava olayları","Bir ders projesinde Türkiye'nin konumu ve bu konumun hava ve iklim üzerindeki etkisi araştırılıyor.",[
Q("9.2.2","Türkiye'nin konumu",`<p>Haritada A (Edirne), B (Iğdır), C (Sinop) ve D (Hatay) işaretlenmiştir.</p>${MAP([{lon:26.55,lat:41.68,t:"A",c:"#C2603B"},{lon:44.05,lat:39.92,t:"B",c:"#C2603B"},{lon:35.15,lat:42.03,t:"C",c:"#C2603B"},{lon:36.16,lat:36.2,t:"D",c:"#C2603B"}])}`,[
 A("Türkiye'nin matematik konumunu enlem ve boylam aralığıyla yazınız.",5,[["36°–42° kuzey enlemleri",2],["26°–45° doğu boylamları",3]],"36°–42° kuzey enlemleri ile 26°–45° doğu boylamları arasındadır."),
 A("A ile B arasındaki boylam farkını yaklaşık hesaplayınız ve A'da saat 12.00 iken B'de yerel saatin kaç olduğunu bulunuz (1° = 4 dakika).",8,[["Boylam farkı yaklaşık 17–18°",2],["Süre farkı yaklaşık 70–72 dk",3],["B doğuda olduğu için saat ileri: yaklaşık 13.10–13.12",3]],"Edirne ≈ 26,5°D, Iğdır ≈ 44°D; fark ≈ 17,5° → 70 dk. Iğdır doğuda olduğundan saat yaklaşık 13.10 civarıdır.")]),
Q("9.2.2","Türkiye'nin konumu",`<p>Türkiye; Asya, Avrupa ve Afrika kıtalarının birleştiği bölgede, üç yanı denizlerle çevrili bir yarımadadır.</p>${MAP([{lon:32.86,lat:39.93,t:"Ankara",c:"#2A7F9E"},{lon:28.97,lat:41.01,t:"İstanbul",c:"#2A7F9E"}])}`,[
 A("Türkiye'nin özel konumunu belirten iki özelliği yazınız.",6,[["Üç kıtanın birleştiği yerde, kara ve deniz ticaret yollarının kesişiminde",3],["Üç yanı denizle çevrili / Boğazlara sahip vb. ikinci özellik",3]],"Üç kıtanın kavşağındadır; boğazlar (İstanbul, Çanakkale) ve üç yanı deniz olduğu için ticaret ve ulaşımda önemlidir."),
 A("Özel konumun Türkiye'nin ekonomisi açısından bir sonucunu açıklayınız.",8,[["Ticaret/ulaşım/turizm gibi bir sonuç belirtir",4],["Konumla ilişkisini kurar",4]],"Boğazlar deniz ticaretine, kavşak konumu enerji ve ulaşım hatlarına imkân verir; transit geçiş ve limanlar ekonomiye katkı sağlar.")]),
Q("9.2.3","Mekânsal bilgi teknolojileri",`<p>Bir navigasyon uygulaması, telefondaki GPS alıcısıyla konumu belirleyip yol haritasında rota önerir.</p>`,[
 A("Bu uygulamada GPS'in ve haritanın görevini ayrı ayrı yazınız.",7,[["GPS: konumu belirler",3],["Harita/veri: yolu, rotayı gösterir",4]],"GPS aracın konumunu bulur; harita yol ağı verisi sunar; ikisi birleşince rota çizilir."),
 A("Bu teknolojinin günlük hayatta bir yararını ve bir sınırını yazınız.",7,[["Yarar (zaman tasarrufu, güvenlik vb.)",3],["Sınır (sinyal kesilmesi, eski veri vb.)",4]],"Yararı: yolu kısaltır. Sınırı: tünel veya dağlık alanda sinyal zayıflar, yol verisi güncel değilse yanıltabilir.")]),
Q("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Doğu Anadolu'da bir kasabada hava durumu şöyle verilmiştir.</p>${Vhava([{g:"Pzt",i:"kar",t:-8},{g:"Salı",i:"kar",t:-11},{g:"Çarşamba",i:"bulut",t:-6}])}`,[
 A("Bu üç günlük hava durumunun okul, ulaşım ve enerji kullanımına etkisini yazınız.",7,[["Okul (ara verme, gecikme vb.)",2],["Ulaşım (kapanan yollar, buzlanma)",2],["Enerji (ısınma talebi artar)",3]],"Yoğun kar okulu aksatabilir, yolları kapatabilir; düşük sıcaklık ısınma için doğal gaz ve elektrik tüketimini artırır."),
 A("Çarşamba günü sıcaklık artmasına rağmen buzlanmanın sürmesinin nedenini tahmin ediniz.",7,[["Sıcaklığın hâlâ 0 °C'nin altında olduğunu belirtir",3],["Gece sıcaklığı düşer / erimiş su donar mantığı",4]],"Sıcaklık hâlâ −6 °C olduğundan kar erimez, geceleri daha da soğur; yolda buzlanma sürer.")]),
Q("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Ege kıyısında bir gün: Sabah güneşli; öğleden sonra rüzgâr hızı 70 km/saate çıkıyor, deniz dalgalanıyor.</p>`,[
 A("Bu durumun balıkçılık ve feribot seferlerine etkisini yazınız.",7,[["Balıkçılık için doğru etki",3],["Sefer iptali/gecikmesi",4]],"Balıkçılar denize çıkamaz; feribotlar seferleri iptal edebilir veya erteleyebilir."),
 A("Kıyıdaki kafe işletmecisinin alması gereken iki önlemi yazınız.",7,[["Önlem 1 (şemsiyeleri toplama)",3],["Önlem 2 (hava durumunu izleme, müşteriyi içeri alma)",4]],"Şemsiyeler ve hafif eşyalar toplanır; resmi uyarılar takip edilir.")]),
Q("9.3.2","İklim sistemi",`<p>Türkiye'nin konumu, sahip olduğu iklim çeşitliliğini de etkiler. Aynı enlemde olan iki şehir: A: Antalya (30 m), B: Erzurum (1 757 m).</p>`,[
 A("İki şehrin yıllık sıcaklığının farklı olmasında etkili olan iklim kontrol etkenini yazınız ve gerekçelendiriniz.",7,[["Yükselti",3],["Her 100 m'de yaklaşık 0,5–0,6 °C düşme gibi gerekçe",4]],"Yükselti farkı (≈1 700 m) sıcaklığı düşürür; Erzurum belirgin biçimde daha soğuktur."),
 A("Antalya'nın kış aylarında yağış alması iklim sisteminin hangi bileşenleriyle ilişkilidir?",9,[["Atmosfer (alçak basınç, cepheler)",4],["Hidrosfer (Akdeniz'in nem kaynağı olması)",5]],"Akdeniz (hidrosfer) nem sağlar, kışın gelen alçak basınç sistemleri (atmosfer) yağış getirir.")]),
Q("9.3.2","İklim sistemi",`<p>Bir öğrenci “Bölgemizde ağaçlar kesilirse yağış etkilenebilir.” demiştir.</p>`,[
 A("Biyosfer ile atmosferin etkileşimine göre bu ifadeyi açıklayınız.",8,[["Bitkilerin nem (terleme) verdiğini belirtir",4],["Azalan bitki örtüsüyle nem/bulut/yağış değişimini açıklar",4]],"Ormanlar terleme ile havaya nem verir; ormanlar azalırsa nem ve yerel yağış azalabilir, sıcaklık dalgalanması artar."),
 A("Bu etkileşimin insan faaliyetleriyle ilişkisini bir örnekle yorumlayınız.",7,[["İnsan faaliyetini belirtir (ormansızlaşma, tarım alanı açma)",3],["İklim üzerindeki etkisini yorumlar",4]],"Orman alanlarının tarlaya dönüştürülmesi buharlaşma ve toprak yapısını değiştirir; yerel iklimde kuraklık eğilimi artabilir.")])
]);
})();
(function(){"use strict";const {A,Q,KL,TB,MAP,PUSH}=window.YZX;const T=window.YZH.BT;
const KR=(p,...l)=>{const n=l.length,b=Math.floor(p/n);return l.map((t,i)=>[t,i<n-1?b:p-b*(n-1)])};
const B=(s,p,o,...l)=>A(s,p,KR(p,...l),o);
window.YZX.KR=KR;window.YZX.B=B;
const ANT=[[10.1,10.9,13.0,16.7,21.5,26.2,29.2,28.9,25.0,20.2,14.9,11.5],[220,150,95,50,34,10,3,6,23,80,150,250]];
const ERZ=[[-8.5,-7.6,-2.3,5.1,10.2,14.4,18.6,18.5,13.9,7.7,0.3,-5.8],[24,25,36,60,67,45,22,17,19,43,36,23]];
const MOS=[[-6.5,-5.5,-0.5,7,13.5,17.5,19.5,17.5,12,6,0,-4.5],[52,43,36,38,52,80,88,80,65,60,55,51]];
const MUM=[[24.5,25,27,28.8,29.5,28.7,27.3,27,27.2,28.2,27.2,25.5],[2,1,1,3,12,520,710,430,300,70,15,2]];
const TRB=[[7.3,7.2,8.7,12.2,16.4,20.4,23.4,23.7,20.4,16.4,12.3,9.1],[80,60,65,60,55,55,35,40,80,105,90,80]];
window.YZX.D={ANT,ERZ,MOS,MUM,TRB};
/* ===== S3 ===== */
PUSH(3,"Antalya'da Kırmızı Kod","Şiddetli hava olayları ve iklim verileri","Antalya'da şiddetli sağanak için meteoroloji kırmızı kod uyarısı verildi. Bir lise öğrencisi hem uyarıyı hem de Antalya'nın iklim verilerini inceliyor.",[
Q("9.2.3","Mekânsal bilgi teknolojileri",`<p>Meteoroloji, uydu görüntüleri ve yer istasyonlarından gelen verileri CBS'de birleştirerek yağış tahmin haritası hazırlamıştır.</p>${Vsat()}`,[
 B("Uydu görüntüsünün (uzaktan algılama) bu çalışmaya katkısını açıklayınız.",7,"Uydu geniş alanı aynı anda görüntüler; bulut ve yağış sistemlerinin hareketi izlenir.","Uzaktan algılamayı doğru adlandırır","Bulut/yağış izleme gibi somut katkıyı açıklar"),
 B("Bu CBS çıktısının belediyeler ve vatandaşlar için hangi kararlara yardımcı olabileceğini yazınız.",7,"Taşkın riski taşıyan mahalleler belirlenir, tahliye ve önlem planlanır; vatandaşa uyarı gönderilir.","Karar/uygulama örneği verir","Çıktının neden yararlı olduğunu gerekçelendirir")]),
Q("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Kırmızı kod uyarısı: Önümüzdeki 24 saatte metrekareye 150 mm yağış bekleniyor.</p>${Vhava([{g:"Bugün",i:"bulut",t:17},{g:"Yarın",i:"yagmur",t:14},{g:"Ertesi gün",i:"yagmur",t:13}])}`,[
 B("Bu yağışın ulaşım ve konut yaşamına olası iki etkisini yazınız.",7,"Alt geçitler su basar, trafik durur; bodrum katlarında su baskını olur.","Ulaşım etkisi","Konut/altyapı etkisi"),
 B("Okul yönetiminin bu uyarı karşısında alması gereken iki önlemi gerekçeleriyle belirtiniz.",7,"Eğitime ara verilebilir (öğrenci güvenliği); servis ve dere yakını yollardan kaçınılır.","Önlem 1 ve gerekçe","Önlem 2 ve gerekçe")]),
Q("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Antalya'da seracılık yapan bir çiftçi, sera çevresinde “gece don, öğleden sonra dolu” uyarısı almıştır.</p>`,[
 B("Don ve dolunun sera ürünlerine etkisini ayrı ayrı yazınız.",7,"Don hücre sıvısını dondurup bitkiyi bozar; dolu cam/naylonu ve yaprağı parçalar.","Don etkisi","Dolu etkisi"),
 B("Çiftçinin bu uyarıdan yararlanarak alacağı iki önlemi yazınız.",7,"Seraya ısıtma/örtü, dolu için koruyucu ağ; hasat zamanını öne çekme.","Önlem 1","Önlem 2")]),
Q("9.3.2","İklim sistemi",`<p>Antalya'da kışın yağış fazladır. Olay şöyle sıralanmıştır: (I) Akdeniz yüzeyinden buharlaşma artar, (II) Nemli hava Toros Dağları'na çarpıp yükselir, (III) Yağış oluşur ve akarsulara karışır.</p>`,[
 B("I, II ve III numaralı olayların iklim sisteminin hangi bileşenleriyle ilgili olduğunu yazınız.",7,"I hidrosfer ve atmosfer, II litosfer (yer şekli) ve atmosfer, III atmosfer ve hidrosfer.","I için doğru bileşen","II için doğru bileşen","III için doğru bileşen"),
 B("Bu olayların bir iklim değişkeni olan yağışı nasıl etkilediğini açıklayınız.",7,"Nem ve yükselme bulutları oluşturur; yamaç yağışı denizden gelen yağışı artırır.","Nem/buharlaşma etkisini belirtir","Yükselme ve yağış ilişkisini kurar")]),
Q("9.3.2","İklim sistemi",`<p>Antalya'da yazın kıyıya doğru hafif bir esinti hissedilir; gündüz karada sıcaklık deniz yüzeyinden belirgin biçimde yüksektir.</p>`,[
 B("Bu esintinin oluşum nedenini sıcaklık ve basınç değişkenleriyle açıklayınız.",7,"Karanın daha hızlı ısınması karada alçak basınç, denizde göreli yüksek basınç oluşturur; rüzgâr denizden karaya eser.","Karanın daha çok ısındığını belirtir","Basınç farkı ve rüzgâr yönünü kurar"),
 B("Gece bu rüzgâr yönünün nasıl değişeceğini nedeniyle yazınız.",7,"Gece kara daha çabuk soğur, karada yüksek basınç oluşur; rüzgâr karadan denize eser.","Yönün tersine döndüğünü belirtir","Nedenini basınçla açıklar")]),
Q("9.3.3","İklim verileriyle grafik",`<p>Antalya iklim verileri:</p>${TB("Antalya",...ANT)}`,[
 B("Yıllık ortalama sıcaklığı ve toplam yağışı hesaplayınız.",7,"Ortalama ≈ 19,0 °C (228,1 ÷ 12); toplam yağış 1071 mm.","Sıcaklık ortalaması","Yağış toplamı"),
 B("En kurak üç ayı yazınız ve klimogramda bu aylar için sütunların nasıl görüneceğini açıklayınız.",8,"Temmuz (3), Ağustos (6), Haziran (10). Sütunlar çok kısa, sıcaklık çizgisi ise en yüksek bölgede olur.","En kurak üç ayı doğru belirler","Sütun/çizgi ilişkisini doğru yorumlar")]),
Q("9.3.3","İklim verileriyle grafik",`<p>Aynı sıcaklık ve yağış verileri için Erzurum'a ait tablo verilmiştir.</p>${TB("Erzurum",...ERZ)}`,[
 B("Antalya ve Erzurum için yıllık sıcaklık farkını (en sıcak − en soğuk ay) hesaplayarak karşılaştırınız.",7,"Antalya 29,2−10,1 = 19,1 °C; Erzurum 18,6−(−8,5) = 27,1 °C. Erzurum'da fark daha büyüktür.","Antalya farkını doğru bulur","Erzurum farkını doğru bulur"),
 B("Bu farkın temel nedenini bir iklim kontrol etkeniyle açıklayınız.",8,"Erzurum yüksek ve denizden uzaktır (karasal); Antalya denize yakındır. Yükselti ve denizellik farkı sıcaklık farkını açıklar.","Doğru etkeni belirtir (yükselti/denizellik)","Veri ile ilişkilendirir")])
]);
/* ===== S4 ===== */
PUSH(4,"Kutup Soğuğu ve Muson","Enlem, basınç ve mevsimlik rüzgârlar","Bir ders projesinde Türkiye'nin kışları ile Güney Asya'nın muson yağmurları karşılaştırılıyor.",[
Q("9.2.2","Türkiye'nin konumu",`<p>Edirne (A) Türkiye'nin kuzeybatısında, Hatay (B) güneyindedir.</p>${MAP([{lon:26.55,lat:41.68,t:"A Edirne",c:"#7A5BA8"},{lon:36.16,lat:36.2,t:"B Hatay",c:"#7A5BA8"}])}`,[
 B("Edirne'nin yaklaşık 41,7° K, Hatay'ın 36,2° K enleminde olduğunu kullanarak iki şehrin enlem farkını bulunuz.",6,"41,7 − 36,2 ≈ 5,5°.","Fark hesaplanır (yaklaşık 5,5°)","Doğru birim/yaklaşık değer"),
 B("Bu enlem farkının iki şehrin kış sıcaklığına olası etkisini yorumlayınız.",6,"Güneye indikçe güneş ışınları daha dik gelir; Hatay'da kışlar daha ılık olur.","Işınların geliş açısı ile ilişkilendirir","Sıcaklık sonucunu belirtir")]),
Q("9.2.3","Mekânsal bilgi teknolojileri",`<p>Bir meteoroloji ekibi, kış aylarında Doğu Anadolu'daki kar örtüsünün yayılışını uydu görüntülerinden izlemektedir.</p>${Vsat()}`,[
 B("Bu çalışmada kullanılan teknolojiyi adlandırınız ve bu yöntemin sahada ölçüme göre bir üstünlüğünü yazınız.",6,"Uzaktan algılama; geniş alanı kısa sürede ve ulaşılması zor yerlerde izler.","Teknoloji adı","Üstünlük"),
 B("Elde edilen kar örtüsü verisini CBS'de hangi başka veriyle birleştirerek karar desteği üretebilirsiniz? Bir örnek veriniz.",6,"Yol ağı katmanıyla birleştirilince kapanabilecek yollar belirlenir.","Başka katmanı belirtir","Hangi karara yardım ettiğini açıklar")]),
Q("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Kış başında Trakya'ya ulaşan soğuk hava dalgası: ${"“"}Sıcaklık 3 günde 8 °C'den −6 °C'ye düşecek, kar yağışı bekleniyor.${"”"}</p>${Vhava([{g:"Gün 1",i:"bulut",t:8},{g:"Gün 2",i:"kar",t:0},{g:"Gün 3",i:"kar",t:-6}])}`,[
 B("Bu tahminin enerji ve ulaşım üzerindeki olası etkilerini yazınız.",6,"Isınma talebi artar; yollarda buzlanma, uçak/otobüs gecikmeleri olur.","Enerji etkisi","Ulaşım etkisi"),
 B("Vatandaş ve belediye için birer önlem öneriniz.",6,"Vatandaş: sıcak giyinir, araç lastiğini kontrol eder. Belediye: tuzlama ve kar küreme çalışması yapar.","Vatandaş önlemi","Belediye önlemi")]),
Q("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Mumbai'de Haziran–Eylül döneminde çok şiddetli yağışlar görülür. Sokaklarda su birikir, banliyö trenleri aksar.</p>`,[
 B("Bu mevsimlik yağışın günlük hayata iki olumsuz etkisini yazınız.",6,"Ulaşım aksar, su baskınları evlere zarar verir.","Etki 1","Etki 2"),
 B("Aynı yağışın tarım için olumlu bir etkisini açıklayınız.",6,"Yaz yağmurları sulama ihtiyacını karşılar, pirinç gibi ürünler yetişir.","Olumlu etkiyi belirtir","Tarımla ilişkilendirir")]),
Q("9.3.2","İklim sistemi",`<p>Sibirya'da kışın havanın çok soğuması karada yüksek basınç alanı oluşturur; İzlanda çevresinde ise yıl boyunca alçak basınç bulunur.</p>`,[
 B("Sibirya'da kışın yüksek basınç oluşmasının nedenini sıcaklıkla ilişkilendirerek açıklayınız.",6,"Soğuyan hava ağırlaşıp çöker, yüzeyde basınç yükselir.","Soğumayı belirtir","Basınç artışıyla bağlar"),
 B("Rüzgârın basınç alanları arasında hangi yönde estiğini ve bunun Türkiye'ye etkisini yazınız.",6,"Rüzgâr yüksek basınçtan alçak basınca eser; Sibirya'dan gelen soğuk hava Türkiye'de kışı soğutur.","Rüzgâr yönünü doğru yazar","Türkiye'ye etkisini belirtir")]),
Q("9.3.2","İklim sistemi",`<p>Güney Asya'da yaz mevsiminde rüzgârlar denizden karaya, kış mevsiminde karadan denize eser (muson rüzgârları).</p>`,[
 B("Muson rüzgârlarının mevsime göre yön değiştirmesinin nedenini kara-deniz ısınma farkıyla açıklayınız.",7,"Yaz: kara denizden fazla ısınır, alçak basınç; nemli rüzgâr denizden gelir. Kış: kara soğur, rüzgâr karadan denize eser.","Kara-deniz ısınma farkını belirtir","Yaz yönünü açıklar","Kış yönünü açıklar"),
 B("Yaz musonunun yağışı etkilediğini iklim sistemi bileşenleriyle (hidrosfer, atmosfer) ilişkilendiriniz.",7,"Hint Okyanusu'ndan (hidrosfer) nem taşınır, atmosferde yükselen nemli hava yağış bırakır.","Bileşenleri doğru belirtir","Nem-yağış ilişkisini kurar")]),
Q("9.3.3","İklim verileriyle grafik",`<p>Moskova iklim verileri:</p>${TB("Moskova",...MOS)}`,[
 B("Yıllık ortalama sıcaklığı ve toplam yağışı hesaplayınız.",6,"Ortalama ≈ 6,3 °C; toplam 700 mm.","Ortalama sıcaklık","Toplam yağış"),
 B("En soğuk ay ile en sıcak ay arasındaki farkı yazıp bunu karasallıkla ilişkilendiriniz.",6,"19,5 − (−6,5) = 26 °C; fark büyüktür, kara iklimi özelliğidir.","Farkı hesaplar","Karasallıkla ilişkilendirir")]),
Q("9.3.3","İklim verileriyle grafik",`<p>Mumbai iklim verileri:</p>${TB("Mumbai",...MUM)}`,[
 B("Haziran–Eylül dönemindeki toplam yağışı hesaplayınız ve bunun yıllık toplam içindeki yaklaşık yüzdesini yazınız.",7,"520+710+430+300 = 1960 mm; yıllık toplam 2066 mm; ≈ %95.","Dönem toplamı","Yüzdeyi yaklaşık doğru bulur"),
 B("Bu veriyi göstermek için uygun grafik türünü ve eksen düzenini yazınız.",7,"Yağış için sütun grafik; x ekseni aylar, y ekseni mm. Sıcaklık varsa çizgi grafik eklenir.","Grafik türünü seçer","Eksenleri doğru düzenler")])
]);
/* ===== S5 ===== */
PUSH(5,"Haritada Kayıp Kâşif","Konum bulma, teknoloji ve iklim","Haritada işaretlenen noktaları bulmaya çalışan bir kâşif; konum, teknoloji ve iklim bilgilerinden yararlanıyor.",[
Q("9.2.2","Türkiye'nin konumu",`<p>Haritada X noktası (Trabzon çevresi) işaretlenmiştir.</p>${MAP([{lon:39.72,lat:41.0,t:"X",c:"#B8860B",r:8}])}`,[
 B("X noktasının yaklaşık enlem ve boylam değerlerini yazınız.",5,"Yaklaşık 41° K, 39,7° D.","Enlemi yaklaşık doğru","Boylamı yaklaşık doğru"),
 B("X'in Türkiye'nin kuzey–güney ve doğu–batı konumunu hangi bölgede olduğuyla ifade ediniz.",6,"Kuzeyde, kuzeydoğuda, Karadeniz kıyısında.","Yönleri doğru ifade eder","Bölge/kıyı bilgisini verir")]),
Q("9.2.2","Türkiye'nin konumu",`<p>Doğu uç Iğdır, batı uç Edirne yöresindedir; Türkiye tek yerel saat kullanır.</p>`,[
 B("Doğu ve batı uçları arasındaki yaklaşık boylam farkı 17,5° ise yerel saat farkını hesaplayınız (1° = 4 dk).",6,"17,5 × 4 = 70 dakika.","Boylam farkı","70 dk sonucu"),
 B("Güneşin hangi uçta daha önce doğduğunu ve bunun günlük hayata etkisini yorumlayınız.",5,"Doğu uçta (Iğdır) daha önce doğar; iş ve okul saatleri aynı olduğundan doğuda gün erken başlar.","Doğu ucu seçer","Etkiyi yorumlar")]),
Q("9.2.3","Mekânsal bilgi teknolojileri",`<p>Kâşif, yolu bulmak için telefonunda GPS'li bir harita uygulaması kullanıyor.</p>`,[
 B("GPS alıcısının uydulardan hangi bilgiyle konumu belirlediğini kısaca yazınız.",5,"Birden fazla uydudan gelen sinyalin süresi ölçülerek konum hesaplanır.","Uydu sinyali","Konum hesabı"),
 B("Bu uygulamanın veri, yazılım ve kullanıcı bileşenlerini örneklerle yazınız.",6,"Veri: yol haritaları; yazılım: harita uygulaması; kullanıcı: kâşif.","Veri","Yazılım","Kullanıcı")]),
Q("9.2.3","Mekânsal bilgi teknolojileri",`<p>Köylerin yol, su ve okul konumlarını gösteren üç ayrı katman bir CBS'de birleştirilmiştir.${Vlayers()}</p>`,[
 B("Katman mantığını açıklayınız.",5,"Her tür veri ayrı katmanda tutulur, üst üste bindirilerek birlikte incelenir.","Katman kavramı","Üst üste bindirme"),
 B("Bu CBS ile cevaplanabilecek bir soru yazınız ve hangi iki katmanın kullanılacağını belirtiniz.",6,"Okula 2 km'den uzak köyler: okul + yerleşim katmanı.","Anlamlı soru","İki katman ve gerekçe")]),
Q("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Kâşif Karadeniz'de bir sabah yoğun sis ile karşılaşıyor, görüş 100 m'ye düşüyor.</p>`,[
 B("Sisin ulaşım ve deniz seferlerine etkisini yazınız.",5,"Görüş azaldığı için kaza riski artar, seferler aksar.","Ulaşım etkisi","Deniz seferi etkisi"),
 B("Sis sonrasında hava açıldığında günün nasıl devam edebileceğini tahmin ediniz ve gerekçelendiriniz.",6,"Güneşle sis dağılır, sıcaklık artar; ancak nemli hava devam ediyorsa yağış olabilir.","Tahmin yapar","Gerekçe verir")]),
Q("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Haftalık tahmin:</p>${Vhava([{g:"Pzt",i:"gunes",t:21},{g:"Sal",i:"bulut",t:19},{g:"Çar",i:"yagmur",t:15},{g:"Per",i:"ruzgar",t:13}])}`,[
 B("Bu tahminden hareketle bir gezi/etkinlik planı yapınız. Hangi gün hangi etkinliği önerirsiniz?",5,"Pazartesi açık hava gezisi; Çarşamba kapalı alan.","Gün-etkinlik eşleşmesi","Gerekçe"),
 B("Perşembe günü rüzgâr için alınması gereken iki önlemi yazınız.",6,"Çadır ve eşyaları sabitlemek; deniz aktivitesi yapmamak.","Önlem 1","Önlem 2")]),
Q("9.3.2","İklim sistemi",`<p>Aynı enlemde bulunan Trabzon (deniz kıyısında) ve Erzurum (yüksek platoda) iklim farkı gösterir.</p>`,[
 B("İki şehir arasındaki sıcaklık farkında etkili iki iklim kontrol etkenini yazınız.",5,"Yükselti ve denizellik (deniz etkisi).","Etken 1","Etken 2"),
 B("Karadeniz kıyısında yağışın fazla olmasında yer şekli (litosfer) ve deniz (hidrosfer) bileşenlerinin rolünü açıklayınız.",6,"Nemli hava dağlara çarpıp yükselir; kıyıya paralel sıradağlar yamaç yağışını artırır.","Hidrosfer rolü","Litosfer rolü")]),
Q("9.3.2","İklim sistemi",`<p>Kâşif, “Bitkiler olmasa iklim de değişirdi.” der.</p>`,[
 B("Biyosferin iklime etkisini iki örnekle açıklayınız.",5,"Bitkiler CO₂'i fotosentezde kullanır; terleme nemi artırır.","Örnek 1","Örnek 2"),
 B("İnsan faaliyetlerinden birinin atmosfer bileşimini nasıl değiştirdiğini ve iklimi nasıl etkilediğini yazınız.",6,"Fosil yakıt kullanımı CO₂ artırır; sera etkisi güçlenir, sıcaklık yükselir.","Faaliyet ve atmosferdeki değişim","İklim sonucu")]),
Q("9.3.3","İklim verileriyle grafik",`<p>Trabzon iklim verileri:</p>${TB("Trabzon",...TRB)}`,[
 B("Yıllık ortalama sıcaklık (14,8 °C) ve toplam yağışı (805 mm) hesaplayınız.",6,"Ortalama ≈ 14,8 °C; toplam 805 mm.","Ortalama","Toplam"),
 B("En yağışlı ayı belirtiniz ve yağışın yıl içindeki dağılımını yorumlayınız.",6,"Ekim (105 mm). Yağış tüm yıla dağılmıştır; belirgin kurak mevsim yoktur.","En yağışlı ay","Dağılım yorumu")])
]);
})();
(function(){"use strict";const {A,Q,KL,TB,MAP,PUSH,B,D}=window.YZX;const T=window.YZH.BT;
/* ===== S6 ===== (9.2.1×1, 9.2.3×1, 9.3.1×3, 9.3.2×2) */
PUSH(6,"Haritacının Defteri","Ölçek, uzaktan algılama ve hava olayları","Bir haritacı, orman yangını mevsiminde hem harita hem de hava verileriyle çalışıyor.",[
Q("9.2.1","Harita uygulamaları",`<p>Bir harita 1/500 000 ölçeklidir.</p>${VolcekBar()}`,[
 B("Haritada 4 cm olan mesafenin gerçekte kaç km olduğunu hesaplayınız.",7,"4 × 500 000 = 2 000 000 cm = 20 km.","İşlem yolunu doğru kurar","Sonucu 20 km bulur"),
 B("Aynı bölgeyi 1/100 000 ölçekli haritada göstermenin ayrıntı düzeyine etkisini yazınız. Hangi ölçek daha büyüktür?",7,"1/100 000 daha büyük ölçeklidir; alan küçük, ayrıntı fazla gösterilir.","Büyük ölçeği doğru belirtir","Ayrıntı ilişkisini açıklar")]),
Q("9.2.3","Mekânsal bilgi teknolojileri",`<p>Orman yangınını izleyen ekip uydu görüntülerindeki sıcaklık anomalilerinden yangın başlangıcını tespit ediyor.${Vsat()}</p>`,[
 B("Bu izleme çalışmasında kullanılan teknolojiyi ve kullanım amacını açıklayınız.",7,"Uzaktan algılama: yangını erken tespit etmek için ısı ve duman görüntülenir.","Teknolojiyi adlandırır","Amacı açıklar"),
 B("Yangın bölgesine en yakın yerleşim ve yolları CBS'de nasıl kullanabileceklerini yazınız.",7,"Yangın alanı katmanı ile yerleşim ve yol katmanları üst üste bindirilir; tahliye ve müdahale rotası belirlenir.","Katmanları belirtir","Karar desteğini açıklar")]),
Q("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Yaz başında Ege'de 3 gün boyunca 40 °C üzeri sıcaklık, düşük nem ve kuvvetli rüzgâr tahmini vardır.</p>${Vhava([{g:"Gün 1",i:"gunes",t:41},{g:"Gün 2",i:"ruzgar",t:42},{g:"Gün 3",i:"gunes",t:40}])}`,[
 B("Bu hava koşullarında orman yangını riskinin neden arttığını açıklayınız.",7,"Yüksek sıcaklık ve düşük nem bitki örtüsünü kurutur, rüzgâr alevi hızla yayar.","Sıcaklık/nem ilişkisi","Rüzgâr etkisi"),
 B("Yerel yönetimin alabileceği iki önlemi yazınız.",7,"Ormana giriş yasağı, nöbet ve söndürme ekiplerinin hazır bekletilmesi.","Önlem 1","Önlem 2")]),
Q("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Bahar ayında Orta Anadolu'da bir gece sıcaklık −2 °C'ye düşerek zirai don meydana gelmiştir. Meyve ağaçları çiçek açmıştır.</p>`,[
 B("Zirai donun çiftçiye ve gıda fiyatlarına olası etkisini yazınız.",7,"Çiçekler zarar görür, rekolte düşer; arz azalınca fiyatlar yükselir.","Rekolte etkisi","Fiyat etkisi"),
 B("Çiftçi bu riski azaltmak için hava tahminlerinden nasıl yararlanabilir?",7,"Don uyarısı geldiğinde örtü, sisleme veya ısıtma yapar.","Tahminden yararlanma biçimi","Önlem")]),
Q("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Kışın Doğu Karadeniz'de sağanak sonrası dağ yamacında heyelan olmuştur.</p>`,[
 B("Yağış ile heyelan arasındaki ilişkiyi açıklayınız.",8,"Aşırı yağış toprağı doyurur, yamaçta ağırlık artar ve sürtünme azalır; heyelan olur.","Yağışın toprağa etkisini belirtir","Heyelanla bağlar"),
 B("Bu bölgede yerleşim planlanırken hangi iki önlem alınmalıdır?",6,"Eğimli yamaçlarda yapılaşma sınırlandırılır; drenaj ve istinat duvarı yapılır.","Önlem 1","Önlem 2")]),
Q("9.3.2","İklim sistemi",`<p>Aşağıdaki şekil sera etkisini göstermektedir.${Vsera()}</p>`,[
 B("Sera etkisinin dünyayı yaşanabilir kılmasındaki rolünü açıklayınız.",7,"Atmosferdeki gazlar ısıyı tutar; dünya ortalama sıcaklığı yaşama uygun düzeyde kalır.","Sera etkisini tanımlar","Yaşam için gerekliliği açıklar"),
 B("Fosil yakıt kullanımının artmasıyla bu dengenin nasıl bozulduğunu atmosfer ve biyosfer bileşenleriyle açıklayınız.",8,"CO₂ artar, ısı daha çok tutulur; buzullar eriyip bitki-hayvan dağılımı değişir.","Atmosferdeki değişim","Biyosfer etkisi")]),
Q("9.3.2","İklim sistemi",`<p>Bir istasyonda gün içinde sıcaklık, nem ve bulutluluk ölçülmüştür.</p>${T(["Saat","Sıcaklık (°C)","Bağıl nem (%)","Bulutluluk"],[["06.00","12","85","Az"],["14.00","27","35","Az"],["22.00","16","70","Çok"]])}`,[
 B("Sıcaklık ile bağıl nem arasındaki ilişkiyi tablodan yorumlayınız.",7,"Sıcaklık arttıkça bağıl nem azalıyor, sıcaklık düşünce artıyor.","İlişkiyi doğru belirtir","Veriyle destekler"),
 B("Gece bulutluluğun fazla olmasının sıcaklık düşüşüne etkisini açıklayınız.",8,"Bulutlar yer ısısını tutarak gece soğumasını yavaşlatır.","Bulut etkisini belirtir","Sıcaklıkla ilişki")])
]);
/* ===== S7 ===== (9.2.1×1, 9.2.2×1, 9.3.1×2, 9.3.2×2) */
PUSH(7,"Yolculuk Günlüğü","Ankara–İstanbul yolu ve hava durumu","Ankara'dan İstanbul'a yolculuğa çıkan bir öğrenci grubu harita ve hava durumu bilgilerinden yararlanıyor.",[
Q("9.2.1","Harita uygulamaları",`${MAP([{lon:32.86,lat:39.93,t:"Ankara",c:"#2E7A52"},{lon:28.97,lat:41.01,t:"İstanbul",c:"#2E7A52"}])}<p>Bir yol haritasında Ankara ile İstanbul arası 4,5 cm, ölçek 1/5 000 000'dur.</p>`,[
 B("İki şehir arasındaki kuş uçuşu uzaklığı hesaplayınız.",9,"4,5 × 5 000 000 = 22 500 000 cm = 225 km.","İşlemi kurar","Sonucu km'ye çevirir","Sonucu doğru bulur"),
 B("Ankara'dan İstanbul'a doğru yönü yazınız ve yön okunun haritadaki işlevini açıklayınız.",8,"Batı-kuzeybatı yönü; yön oku haritayı gerçek yönlerle ilişkilendirir.","Yönü doğru yazar","Yön okunun işlevini açıklar")]),
Q("9.2.2","Türkiye'nin konumu",`<p>İstanbul Boğazı; Karadeniz ile Marmara Denizi'ni birleştirir.</p>${MAP([{lon:28.97,lat:41.01,t:"İstanbul",c:"#C0506B"},{lon:26.4,lat:40.15,t:"Çanakkale",c:"#C0506B"}])}`,[
 B("Haritada gösterilen iki boğazın adlarını yazınız.",8,"İstanbul Boğazı ve Çanakkale Boğazı.","İstanbul Boğazı","Çanakkale Boğazı"),
 B("Bu boğazların Türkiye'nin konumu açısından önemini iki yönden açıklayınız.",9,"Deniz ticareti ve askerî/stratejik geçiş yolu; geminin Karadeniz'den Akdeniz'e geçişi.","Ticari önem","Stratejik önem")]),
Q("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Yolculuk günü tahmini:</p>${Vhava([{g:"Sabah",i:"bulut",t:9},{g:"Öğle",i:"yagmur",t:11},{g:"Akşam",i:"ruzgar",t:8}])}`,[
 B("Bu tahmine göre yolculuk planını nasıl değiştirirsiniz? Gerekçenizi yazınız.",9,"Öğle yağmuru yolu kayganlaştırır; yolculuk sabaha çekilir veya gece ertelenir.","Plan değişikliği","Gerekçe","Hava koşuluyla ilişki"),
 B("Rüzgâr nedeniyle Boğaz'da hangi aksaklık yaşanabilir?",8,"Vapur seferleri iptal olabilir, köprüde hız sınırı konabilir.","Doğru aksaklık","Nedenini açıklar")]),
Q("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Yolculukta Bolu Dağı'nda yoğun sis ve buzlanma uyarısı yapılmıştır.</p>`,[
 B("Bu uyarının sürücülere etkisini yazınız.",8,"Görüş azalır, yol kayganlaşır; kaza riski artar.","Görüş etkisi","Buzlanma etkisi"),
 B("Sürücülerin bu koşullarda alması gereken iki önlemi yazınız.",9,"Hızı azaltmak, takip mesafesini artırmak, kış lastiği/zincir kullanmak.","Önlem 1","Önlem 2")]),
Q("9.3.2","İklim sistemi",`<p>İstanbul kıyıda, Ankara iç kesimdedir. İstanbul'da kışlar daha ılık, Ankara'da yazlar daha kurak ve kışlar daha soğuktur.</p>`,[
 B("Bu farkın temel nedenini iklim kontrol etkeni olarak yazınız ve gerekçelendiriniz.",8,"Denizellik: deniz kıyısı sıcaklık farkını azaltır; Ankara'da kara etkisi fazladır.","Denizellik/karasallık","Gerekçe"),
 B("Ankara'nın yükseltisinin (≈ 900 m) sıcaklığa etkisini yazınız.",8,"Yükselti arttıkça sıcaklık düşer (her 100 m'de yaklaşık 0,5–0,6 °C).","Yükselti-sıcaklık ilişkisi","Sayısal bilgi")]),
Q("9.3.2","İklim sistemi",`<p>Bir öğrenci “Bugün hava çok sıcak, demek ki bu bölgenin iklimi sıcak.” demiştir.</p>`,[
 B("Hava durumu ile iklim arasındaki farkı açıklayınız.",8,"Hava durumu kısa süreli atmosfer olayıdır; iklim uzun yıllar ortalamasıdır.","Hava durumu","İklim"),
 B("Öğrencinin yargısının neden hatalı olduğunu bir veriyle gerekçelendiriniz.",8,"Bir günlük ölçüm iklimi belirlemez; en az birkaç on yıl ortalama gerekir.","Hatayı belirtir","Veri/gerekçe")])
]);
/* ===== S8 ===== (9.1.1×1, 9.2.1×1, 9.2.3×1, 9.3.1×3) */
PUSH(8,"Coğrafyacı Ne Yapar?","Coğrafyanın konusu, haritalar ve hava olayları","Bir meslek günü etkinliğinde coğrafyacıların çalışma alanları tanıtılıyor.",[
Q("9.1.1","Coğrafyanın konusu ve bölümleri",`${T(["Çalışma konusu","Bölüm"],[["Nehir yataklarının oluşumu","?"],["Şehirlerde nüfus yoğunluğu","?"],["Yağış ve sıcaklık dağılışı","?"],["Tarım ve sanayinin yer seçimi","?"]])}`,[
 B("Tablodaki konuların fiziki mi beşerî coğrafyanın alanına girdiğini yazınız.",9,"Nehir yatakları: fiziki; nüfus yoğunluğu: beşerî; yağış-sıcaklık: fiziki; tarım-sanayi yer seçimi: beşerî.","İlk iki konu doğru","Son iki konu doğru"),
 B("Coğrafyanın “insan–doğa ilişkisini” incelemesine bir örnek veriniz.",8,"Akarsu kıyısına kurulan yerleşmeler ve sulama; taşkın riskine karşı barajlar.","Örneği doğru verir","İlişkiyi açıklar")]),
Q("9.2.1","Harita uygulamaları",`<p>Bir öğrenci okul bahçesinin krokisini çizecektir.</p>${Vkroki()}`,[
 B("Krokide bulunması gereken üç bileşeni yazınız.",9,"Başlık, yön oku (kuzey), ölçek, lejant (işaretler).","Bileşen 1","Bileşen 2","Bileşen 3"),
 B("Kroki ile ölçekli harita arasındaki bir farkı yazınız.",8,"Kroki göz kararı ve ölçeksiz, ölçekli harita ise gerçek oranlara göre çizilir.","Kroki özelliği","Ölçekli harita özelliği")]),
Q("9.2.3","Mekânsal bilgi teknolojileri",`<p>Coğrafyacı, bir ilçedeki okulların yerini ve öğrenci sayılarını CBS'ye yüklemiştir.${Vlayers()}</p>`,[
 B("Bu veriler CBS'de nasıl katmanlar halinde tutulur?",8,"Okul konumları bir katman, öğrenci sayıları ona bağlı tablo olarak tutulur; yol katmanıyla birleştirilebilir.","Katman yapısı","Tablo bağlantısı"),
 B("Yeni okul yeri seçiminde CBS'in nasıl yardımcı olabileceğini yazınız.",9,"Nüfus ve yol katmanlarını birleştirerek okulsuz bölgeler bulunur.","Katman birleştirme","Karar çıktısı")]),
Q("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Bir bölgede gün boyunca bulutlar yoğunlaşıp öğleden sonra şiddetli dolu yağmıştır; araç camları kırılmıştır.</p>`,[
 B("Dolunun günlük hayata iki olumsuz etkisini yazınız.",8,"Araç ve çatılar zarar görür, tarım ürünleri telef olur.","Etki 1","Etki 2"),
 B("Dolu riskine karşı önlem olarak neler yapılabilir?",9,"Dolu uyarılarını izlemek, araçları kapalı alana almak, tarlada ağ kullanmak.","Önlem 1","Önlem 2")]),
Q("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Bir köyde 3 aydır yağış alınmamıştır.</p>${Vhava([{g:"1.hafta",i:"gunes",t:30},{g:"2.hafta",i:"gunes",t:32},{g:"3.hafta",i:"gunes",t:34}])}`,[
 B("Uzun süreli yağışsızlığın tarım ve içme suyu üzerindeki etkisini yazınız.",8,"Ürün verimi düşer, barajlar çekilir, su kısıtı gündeme gelir.","Tarım etkisi","İçme suyu etkisi"),
 B("Köylülerin ve yerel yönetimin alabileceği birer önlem yazınız.",8,"Damla sulama ile su tasarrufu; belediyenin su kesintisi planlaması.","Köylü önlemi","Yönetim önlemi")]),
Q("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Kuzeyden esen soğuk rüzgâr nedeniyle bir ilçeye gece boyunca yoğun kar yağmıştır; sabah köy yolları kapanmıştır.</p>`,[
 B("Kar yağışının okul, sağlık ve ulaşım hizmetlerine etkisini yazınız.",8,"Okullara ara verilebilir, ambulans zor ulaşır, yollar kapanır.","Okul","Sağlık/ulaşım"),
 B("Bu duruma karşı belediyenin kış hazırlığı olarak neler yapılmalıdır?",8,"Kar küreme araçlarını hazırlamak, tuz depolamak, yol önceliklerini belirlemek.","Hazırlık 1","Hazırlık 2")])
]);
})();
(function(){"use strict";const {A,Q,KL,TB,MAP,PUSH,B,D}=window.YZX;const T=window.YZH.BT;
const CAI=[[14,15.4,18,22.4,26.4,28.6,29.5,29.3,27.2,24,19.5,15.4],[5,4,3.5,1,0.5,0,0,0,0,1,3,5]];
const MAN=[[26.5,26.5,26.5,26.5,26.7,26.7,26.9,27.3,27.8,27.9,27.6,26.9],[280,300,330,310,260,110,90,60,80,120,180,250]];
const PER=[[24.1,24.5,22.9,19.7,16.6,14.4,13.4,13.9,15.2,17.2,20.1,22.4],[13,15,20,43,115,175,170,125,80,55,25,15]];
const KON=[[-0.5,1.3,5.2,10.5,15.2,19.7,23.2,22.7,18.2,12.1,5.8,1.7],[33,26,31,40,45,27,10,8,12,32,29,39]];
/* ===== S9 ===== (9.2.2×1, 9.3.1×2, 9.3.2×3, 9.3.3×2) */
PUSH(9,"Üç Kıtada İklim","Dünyadan iklim verileri","Bir coğrafya kulübü, Afrika, Güney Amerika ve Avustralya'dan alınan iklim verilerini Türkiye ile karşılaştırıyor.",[
Q("9.2.2","Türkiye'nin konumu",`<p>Türkiye 36°–42° kuzey enlemleri arasında, 26°–45° doğu boylamları arasındadır.</p>${MAP([{lon:32.5,lat:37.87,t:"Konya",c:"#4F8F7A"}])}`,[
 B("Türkiye'nin bulunduğu enlem kuşağını (orta kuşak) ve bu konumun iklime etkisini yazınız.",6,"Orta kuşakta; dört mevsim görülür, iklim çeşitlidir.","Kuşağı doğru yazar","Dört mevsim/çeşitliliği belirtir"),
 B("Türkiye'nin enlem ve boylam farkını hesaplayınız (kuzey–güney ve doğu–batı).",6,"42−36 = 6°; 45−26 = 19°.","Enlem farkı","Boylam farkı")]),
Q("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Kahire'de Nisan–Mayıs aylarında sıcak ve tozlu çöl rüzgârları (Hamsin) hava olayı gözlenir; görüş azalır, toz bulutu oluşur.</p>`,[
 B("Bu hava olayının günlük hayata iki etkisini yazınız.",6,"Solunum rahatsızlıkları artar, uçuşlar aksar.","Etki 1","Etki 2"),
 B("Toz bulutlarının güneş enerjisi santraline etkisini tahmin ediniz.",6,"Paneller kirlenir, verim düşer.","Tahmin","Gerekçe")]),
Q("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Avustralya'da yaz aylarında (Aralık–Şubat) sıcaklık 45 °C'ye çıkar, orman yangınları artar.</p>`,[
 B("Bu mevsimde Güney Yarım Küre'nin Türkiye'den farkını açıklayınız (hangi aylar yaz?).",6,"Mevsimler ters işler; Aralık–Şubat Güney Yarım Küre'de yazdır.","Mevsimlerin tersliğini belirtir","Aralık–Şubat yaz"),
 B("Yangın riski için hava tahmini takip edilirken hangi iki değişken izlenmelidir?",6,"Sıcaklık ve nem/rüzgâr.","Değişken 1","Değişken 2")]),
Q("9.3.2","İklim sistemi",`<p>Ekvator yakınında yer alan Manaus (Brezilya) bölgesinde tüm yıl sıcak ve yağışlıdır.</p>`,[
 B("Bu iklimin enlemle ilişkisini açıklayınız.",6,"Ekvatora yakın bölgeye güneş ışınları yıl boyu dik gelir; sıcaklık yüksek, buharlaşma fazla.","Enlem etkisini belirtir","Işınların dikliği/sıcaklık"),
 B("Buharlaşma ve bulut oluşumunun yağışa katkısını hidrosfer ile atmosfer bileşenleri üzerinden açıklayınız.",6,"Hidrosferden buharlaşan su atmosferde yoğunlaşarak bulut ve yağış oluşturur.","Hidrosfer rolü","Atmosfer rolü")]),
Q("9.3.2","İklim sistemi",`<p>Kahire (30° K) sıcak çöl iklimi; Moskova (55° K) soğuk kara iklimi gösterir.</p>`,[
 B("İki şehrin sıcaklık farkında enlemin rolünü açıklayınız.",6,"Moskova daha yüksek enlemde, ışınlar eğik gelir; sıcaklık düşük.","Enlem farkı","Işın geliş açısı"),
 B("Kahire'de yağışın çok az olmasında etkili olabilecek bir etken yazınız.",6,"Kurak hava kütlesi/yüksek basınç ve nemli rüzgârdan uzaklık.","Etken","Gerekçe")]),
Q("9.3.2","İklim sistemi",`<p>Dağların yüksek kesimlerinde sıcaklık düşük, kıyıda yüksektir.</p>`,[
 B("Yükselti ile sıcaklık arasındaki ilişkiyi yazınız.",6,"Yükselti arttıkça sıcaklık düşer.","İlişkiyi belirtir","Sayısal bilgi"),
 B("1 000 m yükseltisi olan bir kasabada deniz seviyesinde 20 °C iken sıcaklık yaklaşık kaç °C olur? (Her 100 m'de 0,6 °C düşer.)",6,"1 000 m için 6 °C düşer; yaklaşık 14 °C.","İşlem","Sonuç")]),
Q("9.3.3","İklim verileriyle grafik",`<p>Kahire ve Manaus verileri:</p>${TB("Kahire",...CAI)}${TB("Manaus",...MAN)}`,[
 B("Her iki şehir için yıllık toplam yağışı yazınız (Kahire 23 mm; Manaus ≈ 2 370 mm).",7,"Kahire 23 mm; Manaus yaklaşık 2 370 mm.","Kahire toplamı","Manaus toplamı"),
 B("İki şehirde sıcaklık yıl içinde nasıl değişiyor? Grafik üzerinde fark nasıl görünür?",7,"Kahire'de mevsimsel fark (14–29,5 °C) belirgin; Manaus'ta çizgi neredeyse yatay (≈26,5–28 °C).","Kahire değişimi","Manaus değişimi ve grafik farkı")]),
Q("9.3.3","İklim verileriyle grafik",`<p>Perth (Avustralya) verileri:</p>${TB("Perth",...PER)}`,[
 B("Perth'in en yağışlı ayını ve toplam yağışını bulunuz.",7,"Haziran (175 mm); toplam 851 mm.","En yağışlı ay","Toplam yağış"),
 B("Yağış dağılımının Türkiye'deki Akdeniz iklimi ile benzerliğini ve farkını yazınız.",7,"Benzerlik: yağış kışa denk gelir, yaz kurak. Fark: Güney Yarım Küre'de kış ayları Haziran–Ağustos'tur.","Benzerlik","Fark")])
]);
/* ===== S10 ===== (9.2.2×1, 9.2.3×1, 9.3.1×2, 9.3.2×2, 9.3.3×1) */
PUSH(10,"Meteoroloji İstasyonu","İstasyon verileri, CBS ve iklim","Okulun yanındaki meteoroloji istasyonuna gezi yapan öğrenciler, ölçümlerin nasıl kullanıldığını öğreniyor.",[
Q("9.2.2","Türkiye'nin konumu",`<p>Araklı (Trabzon) yaklaşık 40,9° K ve 40,0° D'dedir.</p>${MAP([{lon:40.0,lat:40.94,t:"Araklı",c:"#B5651D",r:8}])}`,[
 B("Araklı'nın Türkiye'nin hangi bölümünde yer aldığını (kuzey, güney vb.) yazınız ve Karadeniz kıyısındaki konumunu belirtiniz.",7,"Kuzeydoğuda, Karadeniz kıyısında.","Yönü doğru belirtir","Kıyı konumunu belirtir"),
 B("Bu konumda yaklaşık 40° K enleminin iklim türüne etkisini yorumlayınız.",7,"Orta kuşaktır; Karadeniz'in etkisiyle yazlar ılık, kışlar ılıman ve yağışlıdır.","Orta kuşak","Deniz etkisi")]),
Q("9.2.3","Mekânsal bilgi teknolojileri",`<p>İstasyon ölçümleri, ülke genelindeki istasyonlarla birlikte CBS'de haritalanır.${Vlayers()}</p>`,[
 B("İstasyon verilerinin CBS'de nasıl katman haline getirildiğini açıklayınız.",7,"Her istasyonun koordinatı ve ölçüm değerleri bir nokta katmanı olarak tutulur.","Koordinat kullanımı","Ölçüm değerleri"),
 B("Bu katmanın tarım planlamasında nasıl kullanılabileceğini bir örnekle yazınız.",7,"Yağış ve sıcaklık katmanıyla hangi bölgede hangi ürünün yetişebileceği belirlenir.","Katman bağı","Örnek")]),
Q("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>İstasyon, saatte 25 mm yağış ölçmüştür; derede su yükselmektedir.</p>${Vhava([{g:"09.00",i:"bulut",t:15},{g:"12.00",i:"yagmur",t:13},{g:"15.00",i:"yagmur",t:12}])}`,[
 B("Bu verinin dere kenarındaki yaşam için ne anlama geldiğini açıklayınız.",7,"Taşkın riski artar; tarlalar ve evler sular altında kalabilir.","Taşkın riski","Yaşama etkisi"),
 B("Meteoroloji istasyonundan gelen uyarıların halka nasıl ulaştırılması gerektiğini yazınız.",7,"SMS, TV, sosyal medya ve camilerden anons.","Yöntem 1","Yöntem 2")]),
Q("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Kış gecesi açık gökyüzü, durgun hava ve −3 °C ile kırağı oluşmuştur.</p>`,[
 B("Kırağının oluşum koşullarını yazınız.",7,"Gece yer yüzeyi soğur; su buharı donarak yüzeyde kırağı olur.","Soğuma","Su buharı"),
 B("Kırağının bahçe ve seracılığa etkisini ve alınabilecek önlemi yazınız.",7,"Körpe bitkiler zarar görür; üstü örtülerek korunur.","Etki","Önlem")]),
Q("9.3.2","İklim sistemi",`<p>İstasyon yıl boyunca sıcaklık, yağış, nem, rüzgâr ve basıncı ölçer.</p>`,[
 B("Bu değişkenlerin hangilerinin doğrudan ölçüldüğünü, hangisinin hava kütlesi hareketini gösterdiğini yazınız.",7,"Sıcaklık, yağış, nem, rüzgâr, basınç ölçülür; rüzgâr ve basınç hava hareketini gösterir.","Ölçülen değişkenler","Hava hareketi ilişkisi"),
 B("Basıncın düşmesi ile yağış olasılığı arasındaki ilişkiyi açıklayınız.",7,"Basınç düşünce hava yükselir, nem yoğuşur, bulut ve yağış olasılığı artar.","Yükselme","Yoğuşma-yağış")]),
Q("9.3.2","İklim sistemi",`<p>İstasyon yakınındaki ormanın yıllık sıcaklık ve nem dengesine etkisi araştırılıyor.</p>`,[
 B("Biyosferin iklim değişkenleri üzerindeki iki etkisini yazınız.",7,"Orman nemi artırır, sıcaklığı dengeler.","Etki 1","Etki 2"),
 B("Ormansızlaşmanın iklim sistemine etkisini bileşenler arası ilişkiyle açıklayınız.",8,"Bitki örtüsü azalınca buharlaşma ve nem azalır, toprak yüzeyi çok ısınır.","Bileşenleri doğru ilişkilendirir","Sonucu açıklar")]),
Q("9.3.3","İklim verileriyle grafik",`<p>Konya iklim verileri:</p>${TB("Konya",...KON)}`,[
 B("Yıllık ortalama sıcaklığı (≈11,3 °C) ve toplam yağışı (332 mm) hesaplayınız.",7,"Ortalama ≈ 11,3 °C; toplam 332 mm.","Ortalama","Toplam"),
 B("Klimogram hazırlayarak en kurak ayı ve yaz-kış sıcaklık farkını yorumlayınız.",8,"En kurak Ağustos (8 mm); fark 23,2−(−0,5) = 23,7 °C, karasal iklim.","En kurak ay","Fark ve yorum")])
]);
})();
