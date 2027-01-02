/* 9. sınıf Coğrafya — B grubu: her senaryonun aynı kazanımları ölçen, farklı sorulu ikinci sürümü */
(function(){"use strict";const {Q,TB,MAP}=window.YZX;
const RENK=["#2A7F9E","#C2603B","#2E7A52","#7A5BA8","#B8860B","#C0506B","#3F7CAC","#8A6D4B","#4F8F7A","#B5651D"];
const B=(s,p,o,...l)=>{const n=l.length,b=Math.floor(p/n);return{s,p,kr:l.map((t,i)=>[t,i<n-1?b:p-b*(n-1)]),o}};
const QQ=(k,b,c,a)=>Q(k,b,c,a);
const TBL=(h,r)=>`<table class="bzt" style="width:100%;border-collapse:collapse;font-size:12px"><tr>${h.map(x=>`<th style="border:1px solid #bbb;padding:3px">${x}</th>`).join("")}</tr>${r.map(a=>`<tr>${a.map(x=>`<td style="border:1px solid #bbb;padding:3px;text-align:center">${x}</td>`).join("")}</tr>`).join("")}</table>`;
const PB=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI",baslik,s);q.forEach(x=>x.a.forEach(y=>{const t=y.kr.reduce((u,v)=>u+v[1],0);if(t!==y.p)console.error("KRITER HATASI",baslik,x.k)}));window.YZ.push({id:"c"+(10+i),no:i+"B",baslik:baslik+" (B)",tema,renk:RENK[i-1],giris,q})};

/* 1B */
PB(1,"Belediye Harita Ofisinde Bir Hafta","Taşkın riski, CBS ve hava olayları","Belediye harita ofisi bu hafta yeni bir park yeri seçiyor ve sıcak hava dalgasına hazırlanıyor.",[
QQ("9.2.3","Mekânsal bilgi teknolojileri",`<p>Belediye, yeni bir çocuk parkı için en uygun yeri seçecektir. CBS'de şu katmanlar bulunmaktadır: eğim, arazi kullanımı, yol ağı, mahalle nüfusu.</p>`,[
 B("CBS'de “katman” kavramını açıklayınız.",6,"Aynı bölgeye ait farklı konu verileri (eğim, yol, nüfus) ayrı harita katmanları olarak tutulur ve üst üste bindirilerek birlikte incelenir.","Katmanı konu verisi olarak tanımlar","Üst üste bindirmeyi belirtir"),
 B("Park yeri seçiminde hangi katmanları, hangi ölçütle birlikte kullanırsınız? Gerekçesini yazınız.",6,"Düz–az eğimli, boş arazi, yol ağına yakın ve nüfusun yoğun olduğu yerler seçilir; böylece park ulaşılabilir ve çok kişiye hizmet eder.","En az iki katmanı doğru seçer","Ölçütü gerekçelendirir")]),
QQ("9.2.3","Mekânsal bilgi teknolojileri",`<p>Bir ekip, orman yangınında GPS alıcıları ve uydu görüntülerini birlikte kullanıyor.</p>`,[
 B("GPS ile uydu görüntüsü (uzaktan algılama) arasındaki temel farkı yazınız.",6,"GPS bir noktanın konumunu belirler; uzaktan algılama yeryüzünü uzaktan görüntüleyerek alan hakkında veri toplar.","GPS'in görevini belirtir","Uzaktan algılamanın görevini belirtir"),
 B("Yangın söndürme çalışmasında bu iki teknolojinin birlikte nasıl kullanılacağını açıklayınız.",7,"Uydu görüntüsü yangının yayıldığı alanı gösterir; ekipler GPS ile bu alanın içinde kendi konumlarını bilir, rotalarını belirler.","Uydu verisinin kullanımı","GPS'in kullanımı","İkisinin birlikteliği")]),
QQ("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Meteoroloji üç günlük sıcak hava uyarısı yayımlamıştır.</p>${Vhava([{g:"Cuma",i:"gunes",t:38},{g:"Cmt",i:"gunes",t:40},{g:"Paz",i:"ruzgar",t:36}])}`,[
 B("Bu sıcaklıkların sağlık, enerji ve su kullanımına etkisini yazınız.",6,"Sıcak çarpması riski artar, klima kullanımıyla elektrik tüketimi yükselir, su tüketimi artar.","Sağlık etkisi","Enerji etkisi","Su kullanımı etkisi"),
 B("Bir bireyin alabileceği iki önlemi yazınız.",4,"Öğle saatlerinde dışarı çıkmamak, bol su içmek, açık renkli giyinmek.","Önlem 1","Önlem 2")]),
QQ("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Şehirde 30 dakikada metrekareye 40 kg yağış düşmüş, alt geçitleri ve bodrum katları su basmıştır.</p>`,[
 B("Bu olayın ulaşım ve can–mal güvenliğine etkisini açıklayınız.",7,"Alt geçitler kapanır, trafik aksar; bodrumlarda mal kaybı ve can güvenliği riski oluşur.","Ulaşıma etkisi","Can–mal güvenliği"),
 B("Belediyenin bu tür olaylara hazırlık için iki önlemini yazınız.",6,"Yağmur suyu kanallarını temizleyip genişletmek, erken uyarı sistemi kurmak, dere yataklarına yapılaşmayı engellemek.","Önlem 1","Önlem 2")]),
QQ("9.3.2","İklim sistemi",`<p>Dağlardaki buzulların hızla eridiği gözlenmektedir.</p>`,[
 B("Bu olay iklim sisteminin hangi bileşenlerinin etkileşimini gösterir? Açıklayınız.",8,"Kriyosfer (buz) ile atmosfer (sıcaklık) etkileşimidir; atmosferdeki sıcaklık artışı buzulları eritir, eriyen su hidrosfere karışır.","Kriyosfer–atmosfer bileşenlerini belirtir","Ilıma–erime ilişkisini açıklar","Hidrosfere katkıyı belirtir"),
 B("Buzulların erimesinin deniz seviyesine etkisini yazınız.",5,"Eriyen buz suya karıştığı için deniz seviyesi yükselir; kıyı yerleşimleri risk altına girer.","Seviyenin yükselmesi","Kıyı etkisi")]),
QQ("9.3.2","İklim sistemi",`<p>Rize (yıllık yağış yaklaşık 2 300 mm, yükselti 10 m) ve Sivas (yaklaşık 450 mm, yükselti 1 285 m) şehirlerinin yağış miktarı çok farklıdır.</p>`,[
 B("Bu farkın oluşmasında etkili olan iki iklim kontrol etkenini yazınız ve gerekçelendiriniz.",7,"Yer şekilleri: Doğu Karadeniz dağları nemli havayı yükselterek yağış bırakır; denize yakınlık: Rize nem kaynağına yakındır, Sivas iç kesimde ve çevresi yüksek dağlarla çevrilidir.","Yer şekillerini belirtir","Denize uzaklığı belirtir","Gerekçelendirir"),
 B("İki şehirde doğal bitki örtüsünün farklı olmasının nedenini yazınız.",6,"Rize'de bol yağış nedeniyle gür ormanlar, Sivas'ta az yağış nedeniyle bozkır görülür.","Rize bitki örtüsü","Sivas bitki örtüsü")]),
QQ("9.3.3","İklim verileriyle grafik",`<p>Rize iklim verileri:</p>${TB("Rize",[7.0,7.1,8.9,12.5,16.7,20.8,23.4,23.7,20.4,16.7,12.2,9.0],[244,190,158,121,100,120,127,160,241,335,294,252])}`,[
 B("En sıcak ve en soğuk ayı belirleyiniz; yıllık sıcaklık farkını ve yıllık ortalama sıcaklığı (yaklaşık) bulunuz.",7,"En sıcak Ağustos (23,7), en soğuk Ocak (7,0); fark 16,7 °C. Aylık değerlerin toplamı 178,4; ortalama yaklaşık 14,9 °C.","En sıcak/en soğuk ay","Fark 16,7 °C","Ortalama yaklaşık 14,9 °C"),
 B("Yıllık toplam yağışı (yaklaşık) bulunuz ve yağış rejimini yorumlayınız.",6,"Toplam 2 342 mm; en yağışlı ay Ekim (335), en az yağışlı Mayıs (100). Yıl boyunca yağış vardır, kurak mevsim yoktur.","Toplam yağış 2 342 mm","Yağış rejimi yorumu")]),
QQ("9.3.3","İklim verileriyle grafik",`<p>Sivas iklim verileri:</p>${TB("Sivas",[-3.2,-1.7,3.6,9.8,14.2,17.8,21.3,21.2,16.9,10.9,4.6,-0.3],[42,40,46,59,58,35,12,11,17,40,43,47])}`,[
 B("Yıllık toplam yağışı hesaplayınız. Mevsimlik yağış toplamlarını sıralayınız.",7,"Toplam 450 mm. İlkbahar 163, kış 129, sonbahar 100, yaz 58; sıra: ilkbahar > kış > sonbahar > yaz.","Toplam 450 mm","Mevsim toplamları","Sıralama"),
 B("Kış aylarındaki düşük sıcaklık ve yağış verilerine göre yağışın şeklini ve tarımsal etkisini yorumlayınız.",6,"Kış sıcaklıkları 0 °C'nin altında olduğu için yağış kar şeklindedir; kar örtüsü toprağı korur ve ilkbaharda su kaynağı olur.","Yağışın kar olduğunu belirtir","Tarımsal etkisini açıklar")])
]);

/* 2B */
PB(2,"Türkiye'nin Yeri ve Havası","Konum ve hava olayları","Başka bir ders projesi: konumun, boğazların ve hava olaylarının günlük hayata etkisi inceleniyor.",[
QQ("9.2.2","Türkiye'nin konumu",`<p>Haritada A (Kırklareli), B (Kars), C (Samsun) ve D (Mersin) işaretlenmiştir.</p>${MAP([{lon:27.22,lat:41.73,t:"A",c:"#C2603B"},{lon:43.09,lat:40.6,t:"B",c:"#C2603B"},{lon:36.33,lat:41.29,t:"C",c:"#C2603B"},{lon:34.63,lat:36.8,t:"D",c:"#C2603B"}])}`,[
 B("C ile D arasındaki enlem farkını yaklaşık yazınız; hangisi daha güneydedir?",5,"Samsun ≈ 41,3° K, Mersin ≈ 36,8° K; fark ≈ 4,5°; D daha güneydedir.","Enlem farkı ≈ 4–5°","Güneydeki nokta D"),
 B("A ile B arasındaki boylam farkını yaklaşık hesaplayınız. A'da saat 12.00 iken B'de yerel saat kaçtır? (1° = 4 dakika)",8,"Boylam farkı ≈ 16° → ≈ 64 dakika; B doğuda olduğundan saat ileridir: yaklaşık 13.04.","Boylam farkı ≈ 16°","Süre farkı ≈ 64 dk","B doğuda: ≈ 13.04")]),
QQ("9.2.2","Türkiye'nin konumu",`<p>Türkiye'yi kuzeyde Karadeniz, batıda Ege, güneyde Akdeniz çevreler; Marmara Denizi, İstanbul ve Çanakkale Boğazları ile Karadeniz'i Akdeniz'e bağlar.</p>${MAP([{lon:28.97,lat:41.01,t:"İstanbul Boğazı",c:"#2A7F9E"},{lon:26.41,lat:40.15,t:"Çanakkale Boğazı",c:"#2A7F9E"}])}`,[
 B("Türkiye'yi çevreleyen üç denizi ve iki boğazı yazınız.",6,"Karadeniz, Ege, Akdeniz; İstanbul ve Çanakkale Boğazları.","Üç denizi doğru yazar","İki boğazı doğru yazar"),
 B("Boğazların Türkiye ve komşu ülkeler için önemini ekonomik açıdan açıklayınız.",8,"Karadeniz'e kıyısı olan ülkelerin Akdeniz'e ve dünya ticaretine çıkışını sağlar; petrol, tahıl gibi yüklerin deniz taşımacılığı buradan yapılır; Türkiye'ye geçiş ve limanlar yoluyla gelir sağlar.","Ticaret yolu olmasını belirtir","Taşınan yük/limanlar örneği","Türkiye'ye ekonomik katkı")]),
QQ("9.2.3","Mekânsal bilgi teknolojileri",`<p>Bir ilçe belediyesi, yeni bir ilkokul için yer seçerken nüfus, yol, mevcut okullar ve deprem riski katmanlarını CBS'de birleştirmektedir.</p>`,[
 B("Katmanların birlikte incelenmesinin yer seçimine katkısını açıklayınız.",7,"Nüfusu fazla, okulu az, yola erişimi kolay ve deprem riski düşük alan belirlenir; tek katman yetersiz kalır.","En az iki katmanla açıklar","Birlikte analizin yararını yazar"),
 B("Seçilen alanın sahada doğrulanmasında GPS'in rolünü yazınız.",7,"GPS ile alanın tam koordinatı ve sınırı belirlenir, haritadaki konum sahayla karşılaştırılır.","GPS'in konum belirlemesi","Sahada doğrulama")]),
QQ("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Doğu Karadeniz'de üç gün boyunca sağanak beklenmektedir.</p>${Vhava([{g:"Pzt",i:"yagmur",t:15},{g:"Salı",i:"yagmur",t:14},{g:"Çarşamba",i:"yagmur",t:13}])}`,[
 B("Bu yağışların tarım (çay, fındık) ve ulaşıma etkisini yazınız.",7,"Toprak fazla suyla doygun hâle gelir, çay toplama ve kurutma aksar; yamaçlarda heyelan ve yol kapanması olabilir.","Tarıma etkisi","Ulaşıma/heyelana etkisi"),
 B("Yerel yönetimin alabileceği iki önlemi yazınız.",7,"Dere yataklarını temizlemek, heyelan riskli yamaçlarda uyarı ve tahliye planı yapmak.","Önlem 1","Önlem 2")]),
QQ("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>İç Anadolu'da sıcak bir öğleden sonra bulutlar hızla yükselmiş, kısa sürede şiddetli sağanak ve dolu başlamıştır.</p>`,[
 B("Dolunun tarım ve araçlar üzerindeki etkisini yazınız.",7,"Bitkiler ve meyveler zarar görür, verim düşer; araç camları ve çatılar hasar görür.","Tarıma etkisi","Araç/yapı etkisi"),
 B("Sürücülerin ve çiftçilerin alması gereken birer önlemi yazınız.",7,"Sürücü: kapalı otopark veya sığınak; çiftçi: dolu önleyici ağ veya sigorta.","Sürücü önlemi","Çiftçi önlemi")]),
QQ("9.3.2","İklim sistemi",`<p>İki şehir: A: Trabzon (deniz kıyısında, yükselti 30 m), B: Sivas (iç kesim, yükselti 1 285 m).</p>`,[
 B("İki şehrin yıllık ortalama sıcaklığının farklı olmasında etkili olan iklim kontrol etkenini yazınız ve gerekçelendiriniz.",7,"Yükselti: Sivas çok daha yüksektir; yükseldikçe sıcaklık 100 m'de yaklaşık 0,5–0,6 °C düşer.","Yükseltiyi belirtir","Sıcaklık düşüş oranını yazar"),
 B("Trabzon'da yağışın yıl boyu fazla olmasını, Karadeniz ve kıyıya paralel dağların etkisiyle açıklayınız.",9,"Denizden gelen nemli hava kıyıya paralel dağlara çarpıp yükselir, soğur ve yağış bırakır (yamaç yağışı). Bu nedenle Trabzon'da yağış yıl boyunca fazladır.","Denizin nem kaynağı olması","Dağlarda yükselme ve yağış","Sonuç: yıl boyu yağış")]),
QQ("9.3.2","İklim sistemi",`<p>Bir öğrenci, “Denizler iklimi etkilemez; yalnızca Güneş belirleyicidir.” demiştir.</p>`,[
 B("Hidrosferin iklim üzerindeki iki etkisini yazınız.",8,"Su geç ısınıp geç soğuduğu için sıcaklık farklarını dengeler; denizlerden buharlaşma atmosfere nem sağlar.","Isı dengelemesi","Nem kaynağı olması"),
 B("Karadeniz kıyıları ile iç bölgelerin yıllık sıcaklık farkı açısından bir karşılaştırma yazınız.",7,"Kıyıda denizin etkisiyle yazlar serin, kışlar ılıktır; iç bölgede yaz–kış sıcaklık farkı fazladır.","Kıyı özelliği","İç bölge özelliği")])
]);

/* 3B */
PB(3,"Antalya'da Kırmızı Kod","Şiddetli hava olayları ve iklim verileri","Bu kez İzmir ve Adana'da şiddetli hava olayları ve iklim verileri inceleniyor.",[
QQ("9.2.3","Mekânsal bilgi teknolojileri",`<p>Meteoroloji, hava radarı ve yer istasyonlarından gelen verileri CBS'de birleştirerek yağış haritaları hazırlamaktadır.</p>`,[
 B("Bu çalışmada kullanılan veri kaynaklarını ve bunların görevini yazınız.",7,"Hava radarı (uzaktan algılama) yağış bulutlarını izler; yer istasyonları sıcaklık, yağış ve rüzgârı yerinde ölçer.","Radarın görevi","Yer istasyonlarının görevi"),
 B("CBS'nin bu verilerden yararlı bir harita üretmesini açıklayınız.",7,"Veriler konumlarıyla birleştirilir, katmanlar hâlinde haritalanır ve yağışın hangi bölgelerde yoğunlaştığı görülür.","Verilerin konumla birleşmesi","Harita çıktısı ve kullanımı")]),
QQ("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>İzmir için sarı kod uyarısı verilmiştir: 24 saatte 60 mm yağış ve saatte 70 km rüzgâr bekleniyor.</p>${Vhava([{g:"Pzt",i:"ruzgar",t:18},{g:"Salı",i:"yagmur",t:14},{g:"Çarşamba",i:"bulut",t:13}])}`,[
 B("Bireylerin alması gereken iki önlemi yazınız.",7,"Balkon eşyalarını sabitlemek, gerekmedikçe dışarı çıkmamak, dere yatağı ve sahillerden uzak durmak.","Önlem 1","Önlem 2"),
 B("Belediye ve afet kurumlarının alması gereken iki önlemi yazınız.",7,"Yağmur kanallarını açık tutmak, ekipleri hazır bekletmek, halkı erken uyarmak.","Önlem 1","Önlem 2")]),
QQ("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Yaz başında İzmir'de sıcaklık 42 °C'ye çıkmış, nem %20'ye inmiştir; rüzgâr kuvvetlidir.</p>`,[
 B("Bu koşulların orman yangını riskini nasıl artırdığını açıklayınız.",7,"Yüksek sıcaklık ve düşük nem bitkileri kurutur, kuvvetli rüzgâr yangını hızla yayar.","Sıcaklık–nem etkisi","Rüzgâr etkisi"),
 B("Bu risk dönemlerinde orman çevresinde alınacak iki önlemi yazınız.",7,"Ateş yakmamak, izleme kuleleri ve uydu izlemesi kullanmak, kamuyu bilgilendirmek.","Önlem 1","Önlem 2")]),
QQ("9.3.2","İklim sistemi",`<p>İzmir'de kışlar ılık ve yağışlı, yazlar sıcak ve kuraktır.</p>`,[
 B("Yazların kurak geçmesini atmosferdeki basınç sistemleri açısından açıklayınız.",7,"Yazın Akdeniz çevresinde alçalıcı hava hareketi ve yüksek basınç hâkimdir; bulut oluşmaz, yağış azalır.","Yüksek basıncı belirtir","Yağış azlığıyla ilişkilendirir"),
 B("Ege Denizi'nin (hidrosfer) kıyıdaki sıcaklığa etkisini yazınız.",7,"Deniz geç ısınıp geç soğuduğu için kıyıda kışlar ılık, yazlar denizin etkisiyle daha az bunaltıcıdır.","Isı dengeleyici etkisi","Kıyı–iç kesim farkı")]),
QQ("9.3.2","İklim sistemi",`<p>İzmir kıyısında yazın gündüzleri denizden karaya, geceleri karadan denize hafif rüzgâr eser.</p>`,[
 B("Gündüz rüzgârın denizden karaya esmesinin nedenini açıklayınız.",7,"Gündüz kara deniz yüzeyinden daha hızlı ısınır; karada alçak, denizde yüksek basınç oluşur, hava denizden karaya akar.","Karanın hızlı ısınması","Basınç farkı ve yön"),
 B("Gece rüzgârın yönünün neden tersine döndüğünü açıklayınız.",7,"Gece kara hızlı soğur, deniz sıcaklığını korur; basınç dağılımı tersine döner ve rüzgâr karadan denize eser.","Karanın hızlı soğuması","Yönün tersine dönmesi")]),
QQ("9.3.3","İklim verileriyle grafik",`<p>İzmir iklim verileri:</p>${TB("İzmir",[9.3,9.9,12.1,16.0,21.0,25.7,28.3,28.0,23.8,19.0,14.0,10.6],[129,99,77,49,31,9,3,3,15,46,83,135])}`,[
 B("En sıcak ve en soğuk ayı belirleyip yıllık sıcaklık farkını hesaplayınız. Yıllık toplam yağışı bulunuz.",7,"En sıcak Temmuz (28,3), en soğuk Ocak (9,3); fark 19,0 °C. Toplam yağış 679 mm.","En sıcak/en soğuk ay","Fark 19 °C","Toplam 679 mm"),
 B("Mevsimlik yağış toplamlarını sıralayınız ve sonucu yorumlayınız.",8,"Kış 363, ilkbahar 157, sonbahar 144, yaz 15 mm; yağışın büyük bölümü kışın, yaz ise kuraktır.","Mevsim toplamları","Sıralama","Yaz kuraklığı yorumu")]),
QQ("9.3.3","İklim verileriyle grafik",`<p>Adana iklim verileri:</p>${TB("Adana",[9.7,10.9,14.0,18.0,22.5,26.5,29.0,29.2,26.3,21.5,15.0,11.0],[113,93,70,58,45,22,10,13,21,50,69,110])}`,[
 B("Yıllık ortalama sıcaklığı (yaklaşık) ve toplam yağışı hesaplayınız.",7,"Sıcaklıkların toplamı 233,6 → ortalama ≈ 19,5 °C. Yağış toplamı 674 mm.","Ortalama ≈ 19,5 °C","Toplam yağış 674 mm"),
 B("Adana ile İzmir'in sıcaklık ve yağış rejimlerini karşılaştırınız.",8,"İkisi de Akdeniz tipi yağış rejimine sahiptir: kışın yağışlı, yazın kurak. Adana'da yıllık ortalama sıcaklık daha yüksektir (yazları daha sıcak, kışları daha ılıktır).","Ortak özelliği belirtir","Farkı veriyle gösterir","Yorumu doğru yapar")])
]);

/* 4B */
PB(4,"Kutup Soğuğu ve Muson","Enlem, basınç ve mevsimlik rüzgârlar","Bu kez Türkiye'nin konumu, mevsimlik rüzgârlar ve üç farklı şehrin iklim verileri inceleniyor.",[
QQ("9.2.2","Türkiye'nin konumu",`<p>Kars (A) Türkiye'nin kuzeydoğusunda, Muğla (B) güneybatısındadır.</p>${MAP([{lon:43.09,lat:40.6,t:"A",c:"#C2603B"},{lon:28.36,lat:37.21,t:"B",c:"#C2603B"}])}`,[
 B("A'nın B'ye göre hangi yönde olduğunu yazınız.",6,"A, B'nin kuzeydoğusundadır.","Kuzey bileşeni","Doğu bileşeni"),
 B("İki şehir arasındaki enlem farkını yaklaşık yazınız. Bu fark iklim farkını nasıl etkiler?",6,"Fark ≈ 3,4°. Enlem arttıkça Güneş ışınları daha eğik gelir ve sıcaklık düşer; ancak yükselti ve denize uzaklık da etkilidir.","Enlem farkı ≈ 3–4°","Enlem–sıcaklık ilişkisi")]),
QQ("9.2.3","Mekânsal bilgi teknolojileri",`<p>Meteoroloji, otomatik istasyonlardan gelen sıcaklık ve yağış değerlerini CBS'de haritalamaktadır.</p>`,[
 B("Bu çalışmada verilerin toplanma ve haritalanma aşamalarını sırayla yazınız.",6,"İstasyonlar veriyi ölçer, merkeze gönderir, CBS veriyi konumla ilişkilendirip katman ve harita hâline getirir.","Toplama aşaması","Haritalama aşaması"),
 B("Üretilen haritaların karar vericilere iki yararını yazınız.",6,"Erken uyarı (don, taşkın) verilmesi, tarım ve ulaşım planlaması yapılması.","Yarar 1","Yarar 2")]),
QQ("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Karadeniz'de kuvvetli fırtına nedeniyle dalga yüksekliği 4 metreye çıkmış, deniz ulaşımı durmuştur.</p>`,[
 B("Bu olayın balıkçılık ve yük taşımacılığına etkisini yazınız.",6,"Balıkçılar denize çıkamaz; gemi seferleri ertelenir, ürün ve yük taşıma gecikir.","Balıkçılığa etkisi","Yük taşımacılığına etkisi"),
 B("Kıyıdaki yerleşimlerin alabileceği iki önlemi yazınız.",6,"Limanlardaki tekneleri bağlamak, hava uyarılarını takip etmek, sahil yolunu kapatmak.","Önlem 1","Önlem 2")]),
QQ("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Hindistan'da Temmuz–Eylül döneminde muson yağışları görülür. Bu yağışlar çiftçiler için çok önemlidir ancak bazı yıllarda şiddetli taşkınlara yol açar.</p>`,[
 B("Muson yağışlarının tarıma bir olumlu etkisini yazınız.",6,"Pirinç gibi sulu tarım ürünleri için gerekli suyu sağlar, yıllık yağışın büyük bölümünü getirir.","Olumlu etki","Gerekçe"),
 B("Muson yağışlarının şehirler için bir olumsuz etkisini ve bir önlemi yazınız.",6,"Sel ve taşkınlarla ulaşım aksar, evler zarar görür. Önlem: drenaj sistemleri, erken uyarı.","Olumsuz etki","Önlem")]),
QQ("9.3.2","İklim sistemi",`<p>Akdeniz kıyılarında yazlar kurak, kışlar yağışlıdır.</p>`,[
 B("Yaz kuraklığının basınç sistemleriyle ilişkisini yazınız.",6,"Yazın yüksek basınç (Azor) hâkimdir; alçalan hava bulut oluşumunu engeller.","Yüksek basınç","Bulut/yağış ilişkisi"),
 B("Kışın yağış alınmasının nedenini yazınız.",6,"Kışın cephe ve alçak basınç sistemleri Akdeniz'den nem taşıyarak yağış getirir.","Alçak basınç/cephe","Nem kaynağı")]),
QQ("9.3.2","İklim sistemi",`<p>Kara ve deniz yüzeyleri Güneş ışınlarıyla farklı hızlarda ısınır.</p>`,[
 B("Gündüz kara ve deniz yüzeyinin ısınması ve buna bağlı basınç farkını açıklayınız.",7,"Kara hızlı ısındığı için gündüz karada alçak basınç, denizde yüksek basınç oluşur.","Isınma farkı","Basınç farkı"),
 B("Bu durumun kıyıda yerel bir rüzgâr oluşturmasını ve günlük yaşama etkisini yazınız.",7,"Gündüz denizden karaya esen meltem serinlik sağlar; balıkçılık ve yelken gibi faaliyetleri etkiler.","Rüzgâr yönü","Günlük yaşama etkisi")]),
QQ("9.3.3","İklim verileriyle grafik",`<p>Tokyo iklim verileri:</p>${TB("Tokyo",[5.4,6.1,9.4,14.3,18.7,21.8,25.4,26.9,23.4,18.2,12.5,7.7],[52,56,118,125,138,168,154,168,210,198,93,51])}`,[
 B("En sıcak ve en soğuk ayı belirleyip yıllık sıcaklık farkını hesaplayınız.",6,"En sıcak Ağustos (26,9), en soğuk Ocak (5,4); fark 21,5 °C.","En sıcak/en soğuk ay","Fark 21,5 °C"),
 B("Yıllık toplam yağışı bulunuz; en yağışlı ayı ve yağışın yaz–kış dağılışını yorumlayınız.",6,"Toplam 1 531 mm; en yağışlı Eylül (210). Yaz ve sonbaharda yağış fazla, kışın azdır.","Toplam 1 531 mm","En yağışlı ay","Dağılış yorumu")]),
QQ("9.3.3","İklim verileriyle grafik",`<p>Sydney (Avustralya, Güney Yarım Küre) iklim verileri:</p>${TB("Sydney",[23.0,23.0,21.7,19.0,15.9,13.4,12.6,13.8,16.0,18.6,20.5,22.0],[103,118,131,127,123,131,97,82,69,77,91,78])}`,[
 B("En sıcak ve en soğuk ayı belirleyip yıllık sıcaklık farkını hesaplayınız.",7,"En sıcak Ocak–Şubat (23,0), en soğuk Temmuz (12,6); fark 10,4 °C.","En sıcak/en soğuk ay","Fark 10,4 °C"),
 B("Sydney'de mevsimlerin Türkiye'dekinden farkını Yarım Küre'ye göre açıklayınız.",7,"Güney Yarım Küre'de mevsimler Kuzey'in tersidir: Aralık–Şubat yaz, Haziran–Ağustos kıştır.","Mevsimlerin ters olduğunu belirtir","Yarım Küre gerekçesini yazar")])
]);

/* 5B */
PB(5,"Haritada Kayıp Kâşif","Konum bulma, teknoloji ve iklim","Bu kez kâşif Doğu Anadolu'da Van Gölü çevresinde yolunu arıyor.",[
QQ("9.2.2","Türkiye'nin konumu",`<p>Haritada X noktası (Van) işaretlenmiştir.</p>${MAP([{lon:43.38,lat:38.49,t:"X",c:"#C2603B"}])}`,[
 B("X'in yaklaşık enlem ve boylamını yazınız (Kuzey/Doğu belirtiniz).",5,"Yaklaşık 38,5° Kuzey, 43,4° Doğu.","Enlem (≈ 38–39° K)","Boylam (≈ 43–44° D)"),
 B("İstanbul'un boylamı yaklaşık 29° D'dir. İstanbul'da saat 12.00 iken X'te yerel saat kaçtır? (1° = 4 dakika)",6,"Boylam farkı ≈ 14,4° → ≈ 58 dk; X doğuda olduğundan saat yaklaşık 12.58.","Boylam farkı ≈ 14°","Süre farkı ≈ 58 dk","Doğru yerel saat")]),
QQ("9.2.2","Türkiye'nin konumu",`<p>Türkiye tek yerel saat kullanır; ancak Güneş doğuda batıdan daha erken doğar.</p>`,[
 B("Güneşin doğuda daha erken doğmasının nedenini açıklayınız.",5,"Dünya batıdan doğuya döndüğü için doğudaki yerler Güneş ışığını daha önce alır.","Dönüş yönünü belirtir","Doğu–batı ilişkisini yazar"),
 B("Tek yerel saat uygulamasının günlük yaşama bir yararını ve bir sakıncasını yazınız.",6,"Yarar: ulaşım, haberleşme ve resmî işlerde birlik sağlar. Sakınca: doğuda Güneş erken doğup batar, gün ışığı doğu–batı arasında farklı saatlere denk gelir.","Yarar","Sakınca")]),
QQ("9.2.3","Mekânsal bilgi teknolojileri",`<p>Kâşif, yürüyüş boyunca telefonundaki GPS'li uygulamayla konumunu kaydediyor.</p>`,[
 B("GPS'in konumu nasıl belirlediğini kısaca yazınız.",5,"Dünya çevresindeki uydulardan gelen sinyaller kullanılır; en az dört uydudan gelen verilerle konum hesaplanır.","Uydu sinyallerini belirtir","Konum hesabını belirtir"),
 B("Kaydedilen rotanın bilgisayarda haritaya yüklenmesinin bir yararını açıklayınız.",6,"Rota harita üzerinde görülür, mesafe ve süre hesaplanır, başkalarıyla paylaşılır.","Rotanın haritada gösterimi","Yarar ve açıklaması")]),
QQ("9.2.3","Mekânsal bilgi teknolojileri",`<p>Belediye, afet toplanma alanı seçmek için şu katmanları CBS'de birleştirmiştir: boş arazi, yol ağı, yerleşim yoğunluğu, fay hattı.</p>`,[
 B("CBS'de katman kavramını kısaca açıklayınız.",5,"Aynı bölgenin farklı konulardaki verileri ayrı katmanlar hâlinde tutulur ve birlikte değerlendirilir.","Katmanı tanımlar","Birlikte değerlendirmeyi belirtir"),
 B("Toplanma alanı seçerken hangi katmanları, nasıl birleştirirsiniz? Gerekçesini yazınız.",6,"Boş arazi, yola yakın ve yerleşim yoğunluğu fazla, fay hattından uzak alanlar seçilir; ulaşım kolay ve güvenli olur.","Katmanları doğru seçer","Ölçütü gerekçelendirir")]),
QQ("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Kâşif, yüksek kesimlerde yoğun kar ve tipiye yakalanmıştır.</p>`,[
 B("Tipinin yürüyüş ve ulaşıma etkisini yazınız.",5,"Görüş azalır, yollar kapanır, yönünü bulmak güçleşir.","Görüş/yol etkisi","Yön bulma etkisi"),
 B("Kâşifin alması gereken iki önlemi yazınız.",6,"Hava tahminini takip etmek, sıcak giyinmek, ilk yardım ve yedek enerji taşımak, haber vermek.","Önlem 1","Önlem 2")]),
QQ("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Haftalık tahmin:</p>${Vhava([{g:"Pzt",i:"gunes",t:20},{g:"Salı",i:"ruzgar",t:16},{g:"Çarşamba",i:"yagmur",t:12}])}`,[
 B("İlk iki gün için yürüyüş planında nelere dikkat edilmelidir?",5,"Pazartesi hava uygundur; Salı rüzgâr nedeniyle açık alanlarda ve yüksek kesimlerde dikkatli olunmalıdır.","Pazartesi değerlendirmesi","Salı değerlendirmesi"),
 B("Çarşamba günü için alınacak iki önlemi yazınız.",6,"Yağmurluk ve su geçirmez ekipman almak, dere yatağı ve yamaçlardan uzak durmak.","Önlem 1","Önlem 2")]),
QQ("9.3.2","İklim sistemi",`<p>Aynı enlemde yer alan Antalya (yükselti 30 m) ile Konya (yükselti 1 020 m) farklı iklim özellikleri gösterir.</p>`,[
 B("İki şehrin sıcaklık farkında etkili iklim kontrol etkenini yazınız.",5,"Yükselti; Konya daha yüksek olduğu için daha serindir.","Yükseltiyi belirtir","Sıcaklıkla ilişkilendirir"),
 B("Konya'nın yağış bakımından Antalya'dan daha az yağış almasını yer şekilleri açısından açıklayınız.",6,"Konya çevresi yüksek dağlarla çevrili bir iç plato olduğu için nemli hava kolay ulaşamaz ve yağış azdır; Antalya ise denize açıktır.","İç plato/dağların engeli","Nem girişinin sınırlı olması")]),
QQ("9.3.2","İklim sistemi",`<p>Büyük bir yanardağ püskürmesinde atmosfere yüksek miktarda kül ve gaz yayılmıştır; sonraki aylarda küresel sıcaklıklar bir miktar düşmüştür.</p>`,[
 B("Bu olayda hangi iklim sistemi bileşenleri etkileşmiştir?",5,"Litosfer (yanardağ) ile atmosfer.","Litosfer","Atmosfer"),
 B("Sıcaklığın düşmesini açıklayınız.",6,"Atmosferdeki kül ve gaz Güneş ışınlarının bir kısmını yansıtarak yeryüzüne ulaşmasını azaltır, sıcaklık düşer.","Işığın engellenmesi","Sıcaklık düşüşü")]),
QQ("9.3.3","İklim verileriyle grafik",`<p>Van iklim verileri:</p>${TB("Van",[-3.0,-2.3,2.4,8.1,13.0,17.7,22.1,21.9,17.2,10.7,4.5,-0.6],[38,40,50,62,40,17,9,7,11,37,52,40])}`,[
 B("Yıllık ortalama sıcaklığı (yaklaşık) ve yıllık toplam yağışı bulunuz.",6,"Sıcaklık toplamı 111,7 → ortalama ≈ 9,3 °C. Yağış toplamı 403 mm.","Ortalama ≈ 9,3 °C","Toplam yağış 403 mm"),
 B("Mevsimlik yağış toplamlarını sıralayınız ve sonucu yorumlayınız.",6,"İlkbahar 152, kış 118, sonbahar 100, yaz 33 mm. Yaz kurak; kış sıcaklıkları düşük olduğu için yağış çoğunlukla kar şeklindedir.","Mevsim toplamları ve sıralama","Yaz kuraklığı/kar yorumu")])
]);

/* 6B */
PB(6,"Haritacının Defteri","Ölçek, uzaktan algılama ve hava olayları","Haritacının defterinde bu kez ölçek hesapları, tarımda uydu kullanımı ve farklı hava olayları var.",[
QQ("9.2.1","Harita uygulamaları",`<p>Bir harita 1/250 000 ölçeklidir.</p>${VolcekBar()}`,[
 B("Haritada 6 cm olan mesafenin gerçekte kaç km olduğunu hesaplayınız.",7,"6 × 250 000 = 1 500 000 cm = 15 km.","İşlemi doğru kurar","15 km sonucu"),
 B("Gerçekte 30 km olan mesafe 1/1 000 000 ölçekli haritada kaç cm olur? Hangi ölçek daha büyüktür?",7,"30 km = 3 000 000 cm; 3 000 000 / 1 000 000 = 3 cm. 1/250 000 daha büyük ölçeklidir.","3 cm sonucu","Büyük ölçeği belirtir")]),
QQ("9.2.3","Mekânsal bilgi teknolojileri",`<p>Bir çiftçi kooperatifi, tarla sağlığını uydu görüntüleriyle izliyor.${Vsat()}</p>`,[
 B("Uzaktan algılamanın tarım alanlarında nasıl kullanıldığını açıklayınız.",7,"Uydu görüntüleriyle bitki örtüsünün sağlığı, su stresi ve hastalık belirtileri geniş alanlarda izlenir.","Teknolojiyi belirtir","Kullanım amacını açıklar"),
 B("CBS ile birleştirildiğinde sulama ve gübrelemeye nasıl katkı sağlar?",7,"Tarla parselleri katmanlara işlenir; kurak veya besin eksik parseller saptanıp sulama ve gübre yalnızca gereken yerlere uygulanır.","Katmanlama/analiz","Kaynak tasarrufu")]),
QQ("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Marmara'da yoğun sis nedeniyle görüş 50 metreye düşmüş, İstanbul Boğazı'nda gemi geçişleri durdurulmuştur.</p>`,[
 B("Bu olayın ticaret ve ulaşıma etkisini yazınız.",7,"Gemiler bekler, yük taşımacılığı gecikir, ekonomik kayıp oluşur; feribot seferleri de aksar.","Ticarete etkisi","Ulaşıma etkisi"),
 B("Boğaz geçişlerinde sis döneminde alınabilecek iki önlemi yazınız.",7,"Radar ve uydu takibini artırmak, geçişleri durdurmak, kılavuz kaptan kullanmak.","Önlem 1","Önlem 2")]),
QQ("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Konya'da kış gecesi sıcaklık −15 °C'ye düşmüş, bazı evlerde su boruları patlamış ve doğal gaz kullanımı artmıştır.</p>`,[
 B("Bu olayın enerji ve yapılar üzerindeki etkisini açıklayınız.",7,"Isınma talebi artar, enerji tüketimi yükselir; donan su boruları patlayarak hasar verir.","Enerji etkisi","Yapı/boru etkisi"),
 B("Hanelerin ve belediyenin alabileceği birer önlemi yazınız.",7,"Haneler: boruları yalıtmak, musluğu damlatmak. Belediye: yol tuzlama ve acil onarım ekibi.","Hane önlemi","Belediye önlemi")]),
QQ("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Güneydoğu Anadolu'da üç gün boyunca sıcaklık 45 °C'nin üzerinde seyretmiştir.</p>`,[
 B("Bu sıcak havanın insan sağlığı, tarım ve enerji kullanımına etkisini yazınız.",7,"Sıcak çarpması ve susuzluk görülür, ürünler zarar görür, klima kullanımıyla elektrik tüketimi artar.","Sağlığa etkisi","Tarıma etkisi","Enerjiye etkisi"),
 B("Bu dönemde alınabilecek iki önlemi yazınız.",7,"Öğle saatlerinde dışarı çıkmamak, bol sıvı almak, tarlaları gölgelemek veya sabah sulamak.","Önlem 1","Önlem 2")]),
QQ("9.3.2","İklim sistemi",`<p>Atmosferde karbondioksit ve metan gibi sera gazlarının miktarı son yüzyılda belirgin biçimde artmıştır.</p>`,[
 B("Doğal sera etkisinin Dünya için neden gerekli olduğunu yazınız.",7,"Doğal sera etkisi Dünya'nın ortalama sıcaklığını yaşam için uygun düzeyde (≈ 15 °C) tutar; olmasaydı yüzey çok soğuk olurdu.","Isıyı tutma işlevi","Yaşam için gerekliliği"),
 B("İnsan kaynaklı sera gazı artışının iklim sistemine iki etkisini yazınız.",8,"Küresel ortalama sıcaklık artar; buzullar erir, deniz seviyesi yükselir, yağış rejimi ve aşırı hava olayları değişir.","Etki 1 (sıcaklık artışı)","Etki 2 (buzul/deniz/yağış)")]),
QQ("9.3.2","İklim sistemi",`<p>Bir istasyonda gün içinde ölçümler:</p>${TBL(["Saat","Sıcaklık (°C)","Nem (%)","Bulutluluk"],[["06.00","12","85","Az"],["14.00","27","40","Az"],["22.00","16","70","Çok"]])}`,[
 B("Sıcaklık ile nem arasındaki ilişkiyi tablodan yazınız.",7,"Sıcaklık yükseldikçe bağıl nem azalır: 27 °C'de %40, 12 °C'de %85.","Ters ilişki","Veriyle destek"),
 B("Gece 22.00'deki bulutluluğun sıcaklık düşüşüne etkisini yorumlayınız.",8,"Bulutlar yerden yayılan ısının bir kısmını tutar; bu nedenle bulutlu gecelerde sıcaklık açık gecelere göre daha az düşer.","Bulutların ısıyı tutması","Sıcaklık düşüşünün azalması")])
]);

/* 7B */
PB(7,"Yolculuk Günlüğü","Trabzon–Erzurum yolu ve hava durumu","Yolculuk günlüğünün ikinci sayfası: Karadeniz'den Doğu Anadolu'ya giden yol.",[
QQ("9.2.1","Harita uygulamaları",`<p>Bir yol haritasında Trabzon ile Erzurum arası 7,2 cm, ölçek 1/2 500 000'dir.</p>`,[
 B("İki şehir arasındaki gerçek karayolu mesafesini (kuş uçuşu) hesaplayınız.",9,"7,2 × 2 500 000 = 18 000 000 cm = 180 km.","İşlemi doğru kurar","180 km sonucu","Birim dönüşümünü doğru yapar"),
 B("Aynı mesafe 1/1 000 000 ölçekli haritada kaç cm olur? Hangi harita daha ayrıntılı gösterim sağlar?",8,"180 km = 18 000 000 cm; 18 000 000 / 1 000 000 = 18 cm. 1/1 000 000 daha büyük ölçeklidir ve daha ayrıntılıdır.","18 cm sonucu","Ayrıntı ilişkisi")]),
QQ("9.2.2","Türkiye'nin konumu",`<p>Türkiye iki boğaz ve üç kıtanın birleştiği noktadadır.</p>${MAP([{lon:26.41,lat:40.15,t:"Çanakkale",c:"#2A7F9E"},{lon:28.97,lat:41.01,t:"İstanbul",c:"#2A7F9E"}])}`,[
 B("Çanakkale Boğazı hangi iki denizi birbirine bağlar? Boğazların iki önemini yazınız.",8,"Ege Denizi ile Marmara Denizi'ni bağlar. Deniz ticareti için geçiş yoludur; stratejik ve ekonomik önem taşır.","Denizleri doğru yazar","İki önem"),
 B("Türkiye'nin konumunun ulaşım ve ticaret açısından sağladığı üç fırsatı yazınız.",9,"Kıtalar arası kara ve demir yolu bağlantısı; boğazlarla deniz ticareti; havayolu aktarma merkezi olma.","Fırsat 1","Fırsat 2","Fırsat 3")]),
QQ("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Erzurum yolunda hafta sonu kar ve buzlanma bekleniyor.</p>${Vhava([{g:"Cuma",i:"kar",t:-5},{g:"Cmt",i:"kar",t:-9},{g:"Paz",i:"bulut",t:-3}])}`,[
 B("Sürücülerin alması gereken üç önlemi yazınız.",9,"Kış lastiği ve zincir kullanmak, hızı düşürüp takip mesafesini artırmak, yolu ve hava raporunu önceden kontrol etmek.","Önlem 1","Önlem 2","Önlem 3"),
 B("Karayollarının alması gereken iki önlemi yazınız.",8,"Tuzlama, kar küreme ekibi ve araç hazır bulundurmak, uyarı levhalarıyla sürücüleri bilgilendirmek.","Önlem 1","Önlem 2")]),
QQ("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Antalya–Ankara yolunda öğleden sonra şiddetli yağmur başlamış, yolda su birikmiş ve kayma riski artmıştır.</p>`,[
 B("Sürücülerin alması gereken iki önlemi yazınız.",8,"Hızı düşürmek, ani fren yapmamak, farları yakmak, su birikintilerinden kaçınmak.","Önlem 1","Önlem 2"),
 B("Yol mühendisliği açısından yolda su birikmesini azaltacak iki düzenlemeyi yazınız.",9,"Yeterli enine eğim ve drenaj kanalları yapmak, rögar ve su toplama ağızlarını temiz tutmak.","Düzenleme 1","Düzenleme 2")]),
QQ("9.3.2","İklim sistemi",`<p>Trabzon kıyıda, Erzurum iç kesimde ve yüksek platodadır. Trabzon'da kışlar ılık ve yağışlı, Erzurum'da çok soğuk ve karlıdır.</p>`,[
 B("Denize yakınlığın (hidrosfer) sıcaklığa etkisini yazınız.",8,"Deniz sıcaklık farklarını dengeler; kıyıda kışlar ılık, yazlar serindir.","Dengeleyici etkiyi belirtir","Kıyı iklim özelliği"),
 B("Yüksekliğin (litosfer) Erzurum iklimine etkisini yazınız.",8,"Yükselti arttıkça sıcaklık düşer; yüksek plato nedeniyle kışlar çok soğuk geçer, kar uzun süre kalır.","Yükselti–sıcaklık ilişkisi","Erzurum'daki sonucu")]),
QQ("9.3.2","İklim sistemi",`<p>Bir öğrenci, “Bu kış hava çok soğuk geçti, demek ki iklim soğuyor.” demiştir.</p>`,[
 B("Hava olayı ile iklim arasındaki farkı açıklayınız.",8,"Hava olayı kısa süreli ve belli bir yerdeki atmosfer durumudur; iklim uzun yıllar boyunca gözlenen ortalama hava koşullarıdır.","Hava olayı tanımı","İklim tanımı"),
 B("Bir bölgenin iklimi hakkında sonuç çıkarmak için hangi tür veri gerekir? Nedenini yazınız.",8,"En az 30 yıllık sıcaklık, yağış, rüzgâr gibi ölçümler gerekir; tek bir mevsim geçici dalgalanma olabilir.","Uzun süreli veri","Gerekçesini yazar")])
]);

/* 8B */
PB(8,"Coğrafyacı Ne Yapar?","Coğrafyanın konusu, haritalar ve hava olayları","Bir coğrafyacının bu kez kroki, harita bileşenleri ve CBS analizleriyle geçen bir günü.",[
QQ("9.1.1","Coğrafyanın konusu ve bölümleri",`${TBL(["Çalışma konusu","Bölüm"],[["Ovaların oluşumu","?"],["Göç ve kentleşme","?"],["Bitki örtüsünün dağılışı","?"],["Ulaşım ağlarının gelişimi","?"]])}`,[
 B("Tablodaki konuların fiziki mi, beşerî coğrafyanın alanına mı girdiğini yazınız.",9,"Ovaların oluşumu: fiziki; göç ve kentleşme: beşerî; bitki örtüsü: fiziki; ulaşım ağları: beşerî.","İlk iki konu doğru","Son iki konu doğru"),
 B("Bir ilçedeki taşkın riskini incelemek için hem fiziki hem beşerî coğrafya bilgisinin neden gerektiğini yazınız.",8,"Fiziki: akarsu, yağış, eğim; beşerî: yerleşimin dere yatağına yakınlığı ve nüfus yoğunluğu. Risk ikisinin etkileşimiyle anlaşılır.","Fiziki unsur örneği","Beşerî unsur örneği")]),
QQ("9.2.1","Harita uygulamaları",`<p>Bir haritada renkler ve işaretler bir açıklama kutusuyla (lejant) verilir. Bir öğrenci okulun çevresini krokiyle, başka bir öğrenci ise aynı bölgeyi ölçekli bir haritayla göstermiştir.</p>${Vkroki()}`,[
 B("Bir haritada bulunması gereken dört bileşeni yazınız.",9,"Başlık, ölçek, yön oku, lejant (işaretler).","Bileşen 1–2","Bileşen 3–4"),
 B("Kroki ile harita arasındaki iki farkı yazınız.",8,"Kroki ölçeksiz/yaklaşık ve hızlı çizilir; harita ölçeklidir, gerçek oranlara uygundur ve daha kesindir.","Fark 1","Fark 2")]),
QQ("9.2.3","Mekânsal bilgi teknolojileri",`<p>Coğrafyacı, bir ilçedeki sağlık kuruluşlarının yerlerini CBS'ye yükleyip her biri çevresinde 5 km'lik bir tampon bölge çizmiştir. Tampon bölge dışında kalan mahalleler belirlenmiştir.</p>`,[
 B("Bu analizin amacını yazınız.",8,"Sağlık hizmetine kolay erişemeyen mahalleleri belirlemek.","Amacı belirtir","Tampon bölgenin anlamını açıklar"),
 B("Analiz sonucuna göre nasıl bir karar alınabileceğini yazınız.",9,"Tampon bölge dışında kalan ve nüfusu yüksek mahallelere yeni sağlık ocağı kurulabilir; mobil sağlık hizmeti planlanabilir.","Karar örneği","Gerekçe")]),
QQ("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Bir havalimanında yoğun sis nedeniyle görüş 100 metreye düşmüş, uçuşlar iptal edilmiştir.</p>`,[
 B("Bu olayın yolcular ve ekonomi üzerindeki etkisini yazınız.",8,"Yolcular mağdur olur, kargo ve ticaret gecikir, havayolu şirketlerinde maddi kayıp oluşur.","Yolculara etkisi","Ekonomik etkisi"),
 B("Havalimanı ve yolcular için alınabilecek iki önlemi yazınız.",9,"Modern iniş sistemleri kullanmak, yolcuları erken bilgilendirmek, alternatif sefer veya ulaşım planlamak.","Havalimanı önlemi","Yolcu önlemi")]),
QQ("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Bir köyde iki saatte 60 mm yağış düşmüş; köyün içinden geçen dere taşmıştır.</p>`,[
 B("Bu taşkının köy yaşamına etkisini yazınız.",8,"Evler ve tarlalar su altında kalır, yol ve köprüler zarar görür, hayvan ve mal kaybı olabilir.","Yerleşime etkisi","Tarım/ulaşım etkisi"),
 B("Köylülerin bilgilendirilmesi ve korunması için iki önlemi yazınız.",8,"Erken uyarı (anons, mesaj), dere yatağını temiz tutmak ve yatağa yapı yapmamak.","Önlem 1","Önlem 2")]),
QQ("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Kış sonunda sıcaklığın birdenbire yükselmesiyle dağ yamaçlarındaki kar hızla erimiş ve çığ tehlikesi oluşmuştur.</p>`,[
 B("Bu olayın yerleşim ve ulaşıma etkisini yazınız.",8,"Yamaç altındaki yerleşimler ve yollar çığ riskine girer; yollar kapanabilir.","Yerleşime etkisi","Ulaşıma etkisi"),
 B("Yetkililerin alması gereken iki önlemi yazınız.",8,"Riskli alanları uyarı ve izleme ile takip etmek, yolları kapatmak veya tahliye planı yapmak.","Önlem 1","Önlem 2")])
]);

/* 9B */
PB(9,"Üç Kıtada İklim","Dünyadan iklim verileri","Bu kez Singapur, Reykjavik ve başka bölgelerden iklim verileri inceleniyor.",[
QQ("9.2.2","Türkiye'nin konumu",`<p>Türkiye 36°–42° Kuzey enlemleri ile 26°–45° Doğu boylamları arasında yer alır.</p>${MAP([{lon:26.41,lat:40.15,t:"Batı",c:"#C2603B"},{lon:44.8,lat:39.9,t:"Doğu",c:"#C2603B"}])}`,[
 B("Türkiye'nin enlem konumunun mevsim özelliklerine etkisini yazınız.",6,"Orta kuşakta yer aldığı için dört mevsim belirgin yaşanır; Güneş ışınları yıl boyu mevsime göre değişen açıyla gelir.","Orta kuşağı belirtir","Dört mevsim sonucu"),
 B("Doğu ve batı uç noktaları arasındaki boylam farkını ve yaklaşık zaman farkını hesaplayınız (1° = 4 dk).",6,"45° − 26° = 19°; 19 × 4 = 76 dakika.","Boylam farkı 19°","76 dakika")]),
QQ("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Kanada'nın bazı bölgelerinde kış aylarında yoğun kar fırtınaları (blizzard) yaşanır; görüş sıfıra iner ve yollar kapanır.</p>`,[
 B("Bu hava olayının ulaşım ve elektrik sistemlerine etkisini yazınız.",6,"Yollar ve havalimanları kapanır, kar ve buz nedeniyle elektrik hatları zarar görür.","Ulaşıma etkisi","Elektriğe etkisi"),
 B("Bu bölgelerde halkın ve yerel yönetimlerin alabileceği birer önlemi yazınız.",6,"Halk: yiyecek ve ısınma stoku yapmak. Yönetim: kar küreme ve acil barınma hazırlığı.","Halk önlemi","Yönetim önlemi")]),
QQ("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Peru kıyılarında bazı yıllarda deniz yüzey sıcaklığı yükselir (El Niño); aşırı yağış ve sel görülür, balıkçılık zarar görür.</p>`,[
 B("Bu olayın tarım ve balıkçılığa etkisini yazınız.",6,"Sel tarım alanlarını bozar; sıcak su balık stoklarını azaltır ve balıkçılık zarar görür.","Tarıma etkisi","Balıkçılığa etkisi"),
 B("Toplumun bu tür olaylara hazırlanması için iki önlemi yazınız.",6,"Erken uyarı ve izleme sistemleri, sele dayanıklı yapılaşma ve tahliye planları.","Önlem 1","Önlem 2")]),
QQ("9.3.2","İklim sistemi",`<p>Singapur ekvatora çok yakındır ve tüm yıl sıcak ve yağışlıdır.</p>`,[
 B("Ekvatora yakın bölgelerde sıcaklığın yüksek olmasını Güneş ışınlarının geliş açısıyla açıklayınız.",6,"Güneş ışınları yıl boyu dike yakın açıyla gelir; birim alana düşen ısı fazladır.","Dik/dike yakın açı","Isı miktarı ilişkisi"),
 B("Yıllık sıcaklık farkının küçük olmasının nedenini yazınız.",6,"Güneş ışınlarının geliş açısı yıl boyunca az değişir ve bölge deniz etkisi altındadır; bu yüzden mevsimler arasında belirgin sıcaklık farkı oluşmaz.","Açının az değişmesi","Deniz etkisi")]),
QQ("9.3.2","İklim sistemi",`<p>Kutuplara yakın bölgelerde sıcaklık düşüktür ve kışın uzun süre Güneş görülmez (kutup gecesi).</p>`,[
 B("Yüksek enlemlerde sıcaklığın düşük olmasını açıklayınız.",6,"Güneş ışınları eğik açıyla gelir ve daha geniş bir alana yayılır; ısınma azdır.","Eğik gelme","Geniş alana yayılma"),
 B("Kutup gecesinin yaşam ve ekonomiye iki etkisini yazınız.",6,"Gün ışığı olmadığından yaşam ve çalışma düzeni değişir; tarım ve turizm sınırlanır, enerji kullanımı artar.","Etki 1","Etki 2")]),
QQ("9.3.2","İklim sistemi",`<p>Güney Amerika'da And Dağları'nın batı yamacı yağış alırken doğu (rüzgâraltı) yamacı kurak kalabilir.</p>`,[
 B("Rüzgârüstü yamaçta yağışın oluşma nedenini yazınız.",6,"Nemli hava dağa çarpıp yükselir, soğuyarak yoğunlaşır ve yağış bırakır.","Havanın yükselmesi","Yoğunlaşma ve yağış"),
 B("Rüzgâraltı yamacın neden kurak kaldığını yazınız.",6,"Hava yamaçtan inerken ısınır ve nem taşıma kapasitesi artar; bulutlar dağılır, yağış azalır.","Alçalan hava","Kuraklık sonucu")]),
QQ("9.3.3","İklim verileriyle grafik",`<p>Singapur iklim verileri:</p>${TB("Singapur",[26.9,27.5,28.1,28.4,28.5,28.3,28.0,27.9,27.9,27.8,27.2,26.8],[243,160,172,171,171,135,146,146,149,171,252,331])}`,[
 B("En sıcak ve en soğuk ayı belirleyip yıllık sıcaklık farkını hesaplayınız.",7,"En sıcak Mayıs (28,5), en soğuk Aralık (26,8); fark 1,7 °C.","En sıcak/en soğuk ay","Fark 1,7 °C"),
 B("Yıllık toplam yağışı bulunuz ve yağış rejimini yorumlayınız.",7,"Toplam 2 247 mm; her ay 130 mm'nin üzerindedir, kurak mevsim yoktur.","Toplam 2 247 mm","Rejim yorumu")]),
QQ("9.3.3","İklim verileriyle grafik",`<p>Reykjavik (İzlanda) iklim verileri:</p>${TB("Reykjavik",[-0.4,0.1,0.5,2.8,6.3,9.3,11.2,10.4,7.4,4.4,1.2,0.1],[76,72,82,58,44,50,52,62,67,86,73,79])}`,[
 B("En sıcak ve en soğuk ayı belirleyip yıllık sıcaklık farkını hesaplayınız. Yıllık toplam yağışı bulunuz.",7,"En sıcak Temmuz (11,2), en soğuk Ocak (−0,4); fark 11,6 °C. Yağış toplamı 801 mm.","En sıcak/en soğuk ay","Fark 11,6 °C","Toplam 801 mm"),
 B("Reykjavik'in yüksek enlemine rağmen kışlarının çok soğuk olmamasını ve yıllık sıcaklık farkının küçük olmasını açıklayınız.",7,"Okyanusun ve sıcak okyanus akıntılarının (Kuzey Atlantik Akıntısı) dengeleyici etkisi vardır; denizel iklim nedeniyle kışlar ılık, yazlar serindir.","Okyanusun dengeleyici etkisi","Sıcak akıntı/denizel iklim")])
]);

/* 10B */
PB(10,"Meteoroloji İstasyonu","İstasyon verileri, CBS ve iklim","İstasyon bu kez Doğu Anadolu ve Trakya'dan gelen verilerle çalışıyor.",[
QQ("9.2.2","Türkiye'nin konumu",`<p>Bir meteoroloji istasyonu Kars'ta (yaklaşık 40,6° K, 43,1° D) bulunmaktadır.</p>${MAP([{lon:43.09,lat:40.6,t:"Kars",c:"#C2603B"},{lon:28.97,lat:41.01,t:"İstanbul",c:"#2A7F9E"}])}`,[
 B("Kars'ın konumunu Yarım Küre ve başlangıç meridyenine göre belirtiniz.",7,"Kuzey Yarım Küre'de, Doğu Yarım Küre'de yer alır.","Kuzey Yarım Küre","Doğu Yarım Küre"),
 B("İstanbul'un boylamı yaklaşık 29° D'dir. İstanbul'da güneş yerel güneş zamanına göre 07.30'da doğuyorsa Kars'ta yaklaşık kaçta doğar? (1° = 4 dakika)",7,"Boylam farkı ≈ 14° → ≈ 56 dakika; Kars doğuda olduğu için güneş daha erken doğar: yaklaşık 06.34.","Boylam farkı ≈ 14°","Süre farkı ≈ 56 dk","Doğru saat ≈ 06.34")]),
QQ("9.2.3","Mekânsal bilgi teknolojileri",`<p>İstasyondaki otomatik cihazlar ölçümleri merkeze gönderir; merkez bu verileri ülke genelinde harita olarak yayımlar ve cep telefonu uygulamasından izlenebilir.</p>`,[
 B("Verinin ölçülmesinden haritalanmasına kadar olan süreci sırayla yazınız.",7,"İstasyon ölçer, veri merkeze iletilir, CBS veriyi konumla birleştirir, harita ve uygulama yoluyla kullanıcıya sunulur.","Ölçme ve iletme","CBS ile haritalama ve sunum"),
 B("Bu haritaların tarım ve ulaşım için yararını yazınız.",7,"Çiftçi don ve yağış uyarısına göre işini planlar; sürücüler buzlanma ve sis uyarılarına göre yolculuğunu ayarlar.","Tarım için yarar","Ulaşım için yarar")]),
QQ("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Dün gece istasyon 90 km/saat hızında fırtına kaydetmiştir; bazı çatılar uçmuş, ağaçlar devrilmiştir.</p>`,[
 B("Bu olayın can ve mal güvenliğine etkisini yazınız.",7,"Çatılar ve ağaçlar yaralanma ve hasar yaratır; elektrik hatları kopabilir.","Can güvenliği","Mal/altyapı hasarı"),
 B("Önceden bilgilendirme ile alınabilecek iki önlemi yazınız.",7,"Hafif eşyaları sabitlemek, açık alanlardan ve ağaç altından uzak durmak, yetkililerin uyarılarını izlemek.","Önlem 1","Önlem 2")]),
QQ("9.3.1","Hava olaylarının günlük hayata etkisi",`<p>Eylül ayında yoğun yağış sonrası pamuk tarlaları su altında kalmıştır.</p>`,[
 B("Bu olayın çiftçiye ve ürün fiyatlarına etkisini yazınız.",7,"Ürün zarar görür, hasat gecikir; arz azalınca fiyatlar yükselebilir.","Çiftçiye etkisi","Fiyata etkisi"),
 B("Çiftçilerin ve devletin alabileceği birer önlemi yazınız.",7,"Çiftçi: drenaj kanalları açmak, sigorta yaptırmak. Devlet: erken uyarı ve destek ödemesi.","Çiftçi önlemi","Devlet önlemi")]),
QQ("9.3.2","İklim sistemi",`<p>Bir meteoroloji istasyonu yıl boyunca sıcaklık, yağış, nem, rüzgâr ve basıncı ölçer.</p>`,[
 B("Bu beş değişkenin iklim elemanları olduğunu belirterek iki tanesinin ölçümünde kullanılan aleti yazınız.",7,"Sıcaklık: termometre; yağış: yağış ölçer; basınç: barometre; rüzgâr: anemometre; nem: higrometre.","İklim elemanı olduğunu belirtir","İki ölçüm aletini doğru yazar"),
 B("İklim elemanları tek başına mı, birlikte mi incelenmelidir? Bir örnekle açıklayınız.",7,"Birlikte incelenmelidir; örneğin sıcaklık düşerken nem artarsa sis veya kırağı oluşabilir.","Birlikte inceleme gerekçesi","Örnek")]),
QQ("9.3.2","İklim sistemi",`<p>Bir şehrin merkezinde ölçülen sıcaklık, çevredeki köylere göre yazın 3–4 °C daha yüksek çıkmaktadır (kent ısı adası).</p>`,[
 B("Bu farkın nedenlerini iki maddeyle açıklayınız.",7,"Beton, asfalt ve binalar ısıyı tutar; yeşil alan azdır, klima ve araç ısısı eklenir.","Neden 1","Neden 2"),
 B("Bu etkiyi azaltmak için biyosfer ve yapılaşma açısından iki öneri yazınız.",8,"Parklar ve ağaçlandırma artırılmalı, açık renkli çatılar ve yeşil çatılar kullanılmalıdır.","Öneri 1","Öneri 2")]),
QQ("9.3.3","İklim verileriyle grafik",`<p>Edirne iklim verileri:</p>${TB("Edirne",[1.9,3.5,7.1,12.7,18.1,22.6,25.0,24.7,19.9,14.0,8.4,3.6],[50,42,45,46,53,50,30,22,30,48,60,65])}`,[
 B("Yıllık sıcaklık farkını, yıllık ortalama sıcaklığı (yaklaşık) ve yıllık toplam yağışı hesaplayınız.",7,"En sıcak Temmuz (25,0), en soğuk Ocak (1,9); fark 23,1 °C. Sıcaklık toplamı 161,5 → ortalama ≈ 13,5 °C. Yağış toplamı 541 mm.","Fark 23,1 °C","Ortalama ≈ 13,5 °C","Toplam 541 mm"),
 B("Mevsimlik yağış toplamlarını sıralayınız ve yaz yağışını yorumlayınız.",8,"Kış 157, ilkbahar 144, sonbahar 138, yaz 102 mm. Yağış yıla nispeten dengeli dağılmıştır; yaz yağışı en azdır ama kurak bir mevsim belirgin değildir.","Mevsim toplamları","Sıralama","Yorum")])
]);
})();
