(function(){"use strict";
const {BT,BL,BB,BTEM}=window.YZH;const {U}=window.YZB;
const LST=[];const CFG={ders:"BİYOLOJİ",kisa:"Biyoloji",sinif:11,kod:"BİY.11",sure:40};
(window.YZSET=window.YZSET||[]).push({cfg:CFG,list:LST});
const RENK=["#2E7A52","#2A7F9E","#C2603B","#7A5BA8","#B8892A"];
const PUSH=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI 11",baslik,s);q.forEach(x=>x.a.forEach(y=>{const t=y.kr.reduce((u,v)=>u+v[1],0);if(t!==y.p)console.error("KRİTER HATASI 11",baslik,x.k,y.s)}));LST.push({id:"y11_"+i,no:i,baslik,tema,renk:RENK[i-1],giris,q})};

PUSH(1,"Bitkilerin Sessiz Dili","Bitkilerde tepki, hormonlar, tropizma ve nasti","Bir okul serasında öğrenciler, bitkilerin ışığa, dokunmaya ve yerçekimine nasıl tepki verdiğini gözlemliyor.",[
U("11.1.1","Tepki mekanizmaları: örüntü ve genelleme",`${BT(["Canlı","Uyaran","Tepki"],[["Ayçiçeği","Işık","Başını güneşe çevirir"],["Mimoza","Dokunma","Yaprakları kapanır"],["Ahtapot","Tehlike","Mürekkep salar ve kaçar"],["Kertenkele","Düşük sıcaklık","Güneşte ısınmaya çıkar"]])}`,17,[
 ["Tablodaki tüm örneklerde ortak olan örüntüyü yazınız.","Her canlı bir uyarana karşı çevresine uygun bir tepki verir; tepki canlının hayatta kalmasına yarar.","Uyaran–tepki ilişkisi","Hayatta kalma yönü"],
 ["Bitki ve hayvan örneklerini tepkinin hızı bakımından karşılaştırarak bir genelleme yapınız.","Hayvanlarda tepki genellikle sinir sistemiyle hızlıdır; bitkilerde çoğunlukla büyüme ve hormonlarla yavaştır (mimoza gibi istisnalar vardır).","Hızı karşılaştırır","Genelleme yapar"],
 ["Uyaran olmasa canlı için ne değişirdi? Bir cümleyle açıklayınız.","Canlı çevresindeki değişimleri algılayamaz, uyum sağlayamaz ve yaşamını sürdüremez.","Algılama","Uyum/yaşamı sürdürme"]]),
U("11.1.2","Bitki hormonlarının etkileri (oksin)",`<p>Fide ucu kesilen bir bitkide boy uzaması durmuş, kesik uca oksin içeren jel sürüldüğünde yeniden başlamıştır.</p>${BB("Boy uzaması (mm / 3 gün, temsilî)",["Kesilmemiş","Ucu kesilmiş","Kesik + oksin"],[12,2,11],"mm")}<p class="bzn">${BTEM}</p>`,17,[
 ["Deneyin kontrol ve deney gruplarını belirtiniz.","Kontrol: kesilmemiş fide; deney: ucu kesilmiş ve kesik+oksin fideleri.","Kontrol","Deney grupları"],
 ["Verilere göre oksinin bitki gelişimindeki etkisini yazınız.","Oksin ucun salgıladığı hormondur ve boy uzamasını sağlar; kesilince uzama azalır, oksin verilince geri döner.","Veriyle ilişki","Etkisi"],
 ["Aynı hormonun ışığa yönelmedeki rolünü yazınız.","Oksin gölgeli taraftan daha fazla birikir, o taraftaki hücreler uzar ve gövde ışığa doğru eğilir.","Dağılım farkı","Eğilme"]]),
U("11.1.2","Meyve olgunlaşması ve absisik asit",`<p>Bir market, yeşil muzları etilen gazı verilen odada bekletiyor. Bir çiftçi ise kış öncesi sürgünlerde absisik asit düzeyinin arttığını ve tomurcukların uykuya geçtiğini gözlemliyor.</p>`,17,[
 ["Etilenin muz olgunlaşmasındaki etkisini yazınız.","Etilen meyve olgunlaşmasını hızlandırır; renk, tat ve yumuşaklık değişir.","Olgunlaşmayı hızlandırma","Örnek/değişim"],
 ["Absisik asidin bitki gelişimindeki etkisini yazınız.","Tomurcuk ve tohumda dinlenme/büyümenin durması, stres ve kuraklıkta stoma kapanması.","Büyümeyi baskılama","Örnek"],
 ["Etilen ve absisik asidin etkileri arasındaki bir benzerliği kıyaslayarak yazınız.","İkisi de gelişimin evresini değiştiren (olgunlaşma/dinlenme) ve yaprak–meyve dökülmesini etkileyen hormonlardır.","Benzerlik","Gerekçe"]]),
U("11.1.3","Tepkileri sınıflandırma (tropizma-nasti)",`${BT(["Olay","Hareket yönü uyaranla ilişkili mi?"],[["Kök yerçekimine doğru uzar","Evet"],["Gövde ışığa doğru eğilir","Evet"],["Mimoza yaprağı dokununca kapanır","Hayır"],["Lale çiçeği sıcaklıkla açılır","Hayır"],["Asma filizi desteğe sarılır","Evet"]])}`,17,[
 ["Hareketleri yöne bağımlı ve yönden bağımsız olarak iki gruba ayırınız.","Yöne bağımlı: kök, gövde, asma; yönden bağımsız: mimoza, lale.","Yöne bağımlı grup","Yönden bağımsız grup"],
 ["Yöne bağımlı hareketlerin bilimsel adını yazınız ve üç örneği adlandırınız (yerçekimi, ışık, dokunma).","Tropizma: geotropizma (kök), fototropizma (gövde), tigmotropizma (asma).","Tropizma","Üç türün adı"],
 ["Yönden bağımsız hareketlerin bilimsel adını ve iki örneğin adını yazınız.","Nasti: sismonasti (mimoza), termonasti (lale).","Nasti","İki türün adı"]]),
U("11.1.3","Tropizma ve nasti karşılaştırması",`<p>Bir öğrenci, “Mimoza ışığa döndüğü için yön hareketi yapar” demiştir.</p>`,16,[
 ["Öğrencinin ifadesindeki hatayı belirtiniz.","Mimozanın yaprak kapanması yönden bağımsız bir hareket (sismonasti) olup uyaranın yönüne bağlı değildir.","Hatayı bulur","Gerekçe"],
 ["Tropizma ile nasti arasındaki iki farkı yazınız.","Tropizmada hareket uyaran yönüne bağlıdır ve büyümeyle gerçekleşir; nastide yön uyaranla ilgisizdir, çoğunlukla turgor değişimiyle olur.","Birinci fark","İkinci fark"],
 ["Pozitif ve negatif tropizmaya birer örnek veriniz.","Pozitif: gövdenin ışığa yönelmesi; negatif: kökün ışıktan uzaklaşması.","Pozitif örnek","Negatif örnek"]]),
U("11.1.4","Yönelim hareketi deneyi",`<p>Bir öğrenci, bir fasulye fidesinin ışığa yönelmesini incelemek için aynı boyda üç saksıyı tek yönden ışık alan, her yönden ışık alan ve karanlık kutuda bırakıyor. 5 gün sonra eğim açıları ölçülüyor.</p>${BT(["Saksı","Eğim açısı (°)"],[["Tek yönden ışık","35"],["Her yönden ışık","2"],["Karanlık","0"]])}`,16,[
 ["Deneyin bağımsız ve bağımlı değişkenlerini yazınız.","Bağımsız: ışığın yönü; bağımlı: gövdenin eğim açısı.","Bağımsız değişken","Bağımlı değişken"],
 ["Sonuçlara göre fototropizmayı açıklayınız.","Yalnızca tek yönden gelen ışıkta belirgin eğilme oldu; ışık eşit dağılınca eğilme olmadı, yani eğilme ışığın yönüne bağlıdır.","Veriyi kullanır","Yönelim sonucu"],
 ["Deneyin güvenilirliğini artırmak için iki öneri yazınız.","Her grupta birden fazla fide kullanma; sıcaklık, su, toprak ve süreyi sabit tutma.","Tekrar/örnek sayısı","Sabit değişkenler"]])]);

PUSH(2,"Duyular ve Sinirler Laboratuvarı","Reseptörler, sinir sistemleri ve refleks","Bir sağlık kulübü, duyu organlarını ve sinir sistemini deneyler ve modellerle tanıtıyor.",[
U("11.1.5","Reseptörleri sınıflandırma",`${BT(["Reseptör","Uyaran","Bulunduğu yer"],[["Çubuk-koni","Işık","Göz (retina)"],["Koku reseptörü","Kimyasal madde (gaz)","Burun"],["Tat tomurcuğu","Kimyasal madde (çözünmüş)","Dil"],["Basınç reseptörü","Mekanik etki","Deri"],["Kıl hücresi","Ses titreşimi/denge","İç kulak"]])}`,17,[
 ["Reseptörleri uyaran türüne göre iki ölçütle gruplandırınız (fotoreseptör, kemoreseptör, mekanoreseptör).","Fotoreseptör: çubuk-koni; kemoreseptör: koku ve tat; mekanoreseptör: basınç ve kıl hücresi.","Üç grubu doğru adlandırır","Doğru yerleştirir"],
 ["Koku ve tat duyularının ortak özelliğini yazınız.","Her ikisi de kimyasal uyaranları algılayan kemoreseptörlerdir.","Ortak özellik","Gerekçe"],
 ["Termoreseptörler hangi uyaranı algılar ve nerede bulunur?","Sıcaklık değişimini algılar; derideki reseptörlerdir.","Uyaran","Yer"]]),
U("11.1.5","Duyu organı: göz",`<p>Bir öğrenci karanlık odadan güneşli dışarı çıkınca gözlerini kısmış ve gözbebeğinin küçüldüğünü fark etmiştir.</p>`,17,[
 ["Gözbebeğinin küçülmesinin amacını yazınız.","Retinaya ulaşan ışık miktarını azaltarak gözü korur ve net görmeyi sağlar.","Işığı azaltma","Koruma/net görme"],
 ["Işığın göze girişinden sinir iletisine dönüşünceye kadar geçtiği yapıları sırayla yazınız.","Kornea → göz bebeği → mercek → retina (çubuk-koni) → görme siniri.","Sıra","Yapıların doğruluğu"],
 ["Gece görmesi için hangi hücreler daha önemlidir? Nedenini yazınız.","Çubuk hücreler; loş ışığa duyarlıdır ama renk ayırt etmez.","Çubuk hücre","Gerekçe"]]),
U("11.1.6","Hayvanlarda sinir sistemleri",`${BT(["Canlı","Sinir sistemi"],[["Hidra","Ağsı (yaygın) sinir sistemi"],["Planarya","Merdiven tipi, basit beyin"],["Balık","Beyin ve omurilik (merkezî)"],["Böcek","Ganglion zinciri ve karın sinir kordonu"]])}`,16,[
 ["Tablodaki canlıları sinir sistemi karmaşıklığına göre basitten karmaşığa sıralayınız.","Hidra → planarya → böcek → balık.","Sıra","Gerekçe"],
 ["Merkezî sinir sistemi gelişimi ile tepkinin hızı arasındaki ilişkiyi çıkarım yaparak yazınız.","Sinir sistemi merkezileştikçe uyaranlar daha hızlı işlenir ve tepki daha hızlı ve koordineli olur.","İlişki","Çıkarım"],
 ["Hidranın ağsı sinir sisteminde bir uyaranın etkisinin yayılışını açıklayınız.","Uyarı tüm vücuda her yönde yayılır; belli bir merkez yoktur, tepki daha yavaş ve yaygındır.","Yayılma","Merkez eksikliği"]]),
U("11.1.7","İnsan sinir sistemi yapısı",`<p>Bir kaza sonrası bir kişinin omuriliğinin boyun bölgesi zedelenmiş ve kollarını ve bacaklarını kontrol edememiştir; ancak soluk alıp vermeyi sürdürmüştür.</p>`,17,[
 ["Merkezî ve çevresel sinir sistemini oluşturan yapıları yazınız.","Merkezî: beyin ve omurilik; çevresel: kafa ve omurilik sinirleri.","Merkezî","Çevresel"],
 ["Omurilik hasarında hareketin kaybolmasını sinir yollarıyla ilişkilendirerek açıklayınız.","Beyinden gelen motor emirler omurilik yoluyla kaslara ulaşamaz; iletim kesilir.","Motor yol","İletim kesilmesi"],
 ["Soluk alıp vermenin sürmesini beynin hangi bölümüyle ilişkilendirirsiniz?","Soluk alıp vermeyi merkez olarak omurilik soğanı (beyin sapı) yönetir; hasar bu bölgeye ulaşmamıştır.","Omurilik soğanı","Gerekçe"]]),
U("11.1.8","Refleks mekanizması",`<p>Bir öğrenci sıcak çaydanlığa dokununca elini hemen çekmiş ve ancak sonra “yandım” diye bağırmıştır.</p>`,16,[
 ["Refleks yayını oluşturan yapıları sırayla yazınız.","Reseptör → duyu nöronu → omurilik (ara nöron) → motor nöron → efektör (kas).","Sıra","Yapılar"],
 ["Elin çekilmesi ile acıyı fark etmek arasındaki zaman farkının nedenini açıklayınız.","Refleks omurilikte işlenir ve hızlıdır; acı bilgisi ayrıca beyne ulaşınca fark edilir.","Omurilik","Beyin"],
 ["Bu refleksin canlıya sağladığı yararı yazınız.","Hızlı koruma sağlayarak dokunun zarar görmesini azaltır.","Yarar","Hız/koruma"]]),
U("11.1.5","Duyu organı: kulak",`${BT(["Yapı","Görevi"],[["Kulak zarı","Ses titreşimini orta kulağa iletir"],["Kemikçikler","Titreşimi güçlendirir"],["Salyangoz (koklea)","Titreşimi sinir uyarısına çevirir"],["Yarım daire kanalları","Dengeyi algılar"]])}`,17,[
 ["Sesin dış kulaktan görme-işitme sinirine kadar izlediği yolu sırayla yazınız.","Kulak zarı → kemikçikler → salyangoz (koklea) → işitme siniri.","Sıra","Yapılar"],
 ["Dönme hareketi sonrası baş dönmesinin nedenini yazınız.","Yarım daire kanalları içindeki sıvı hareketi devam eder, denge reseptörleri yanıltıcı uyarı gönderir.","Yarım daire kanalları","Sıvı hareketi"],
 ["Uçakta kulak tıkanıklığının giderilmesinde östaki borusunun rolünü yazınız.","Östaki borusu orta kulak basıncını dış ortamla eşitler.","Östaki borusu","Basınç dengesi"]])]);

PUSH(3,"Hareketin Sırrı","İskelet, kas, kasılma modeli ve refleks","Bir spor kulübü, hareketin kemik, kas ve eklemlerin birlikte çalışmasıyla nasıl oluştuğunu inceliyor.",[
U("11.1.9","Kemik, kas ve eklemin işbirliği",`<p>Bir sporcu dirseğini bükerken pazı kası kasılır, arka kol kası gevşer. Bir başka sporcunun dizindeki bağ yırtılmış ve ayağını kontrol edemez hâle gelmiştir.</p>`,17,[
 ["Dirsek bükülürken pazı ve arka kol kaslarının durumunu bu çiftin adıyla belirtiniz.","Antagonist (zıt çalışan) kaslar: biri kasılırken diğeri gevşer.","Antagonist","Durum"],
 ["Kemik, kas ve eklemin hareketteki görevlerini yazınız.","Kemik destek ve kaldıraç, kas çekme gücü, eklem hareket noktasıdır.","Üçü de belirtir","Doğru ilişki"],
 ["Bağ yırtılmasının harekete etkisini açıklayınız.","Bağ kemikleri birbirine tutturur; yırtılınca eklem kararsızlaşır, hareket ve denge bozulur.","Bağın görevi","Etkisi"]]),
U("11.1.9","Hareket ve enerji ilişkisi",`${BT(["Kas hücresi","Mitokondri (göreli)"],[["İskelet kası (sporcu)","Çok"],["İskelet kası (hareketsiz)","Az"]])}`,17,[
 ["Sporcunun kasında mitokondrinin çok olmasını açıklayınız.","Kasılma ATP gerektirir; mitokondri hücresel solunumla ATP üretir.","ATP","Mitokondri"],
 ["Hareket için kemik, kas ve sinir sisteminin birlikte çalışmasını bir örnekle açıklayınız.","Beyinden gelen sinir uyarısı kasın kasılmasını başlatır; kas kemiği çeker ve eklemde hareket oluşur.","Sinir uyarısı","Kas–kemik"],
 ["Yeterince hareket etmemenin kemik ve kasa etkisini yazınız.","Kas kütlesi ve kemik yoğunluğu azalır, zayıflar.","Kas","Kemik"]]),
U("11.1.10","Kas kasılma modeli",`<p>Bir öğretmen, aktin ve miyozin iplikçiklerinin birbiri üzerinde kaydığı bir model gösteriyor. Kasılma sırasında Z çizgileri birbirine yaklaşıyor.</p>`,17,[
 ["Kasılmada sarkomerin boyuna ne olur? Aktin ve miyozin iplikçiklerinin boyu değişir mi?","Sarkomer kısalır; iplikçiklerin boyu değişmez, birbiri üzerinde kayar.","Sarkomer kısalır","İplikçik boyu sabit"],
 ["Kasılma için gerekli enerji ve iyonu yazınız.","ATP ve kalsiyum iyonu.","ATP","Ca²⁺"],
 ["Kasın gevşemesini modelle açıklayınız.","Kalsiyum geri alınır, aktin-miyozin bağlanması sona erer, iplikçikler eski konumuna kayar.","Bağın çözülmesi","Eski hâline dönmesi"]]),
U("11.1.10","Kas yorgunluğu verisi",`${BL("Kas kasılma gücü (temsilî)",["0","1","2","3","4","5"],[],"Dakika","Güç",[{y:[100,92,80,62,48,40],c:"#D8452B"}])}<p class="bzn">${BTEM}</p>`,16,[
 ["Grafiği yorumlayınız.","Kasılma gücü sürekli kasılma süresince azalır.","Eğilim","Veri kullanımı"],
 ["Gücün düşmesini enerji ve oksijen açısından açıklayınız.","ATP tükenir, oksijen yetersizliğinde laktik asit birikir; kas yorulur.","ATP/oksijen","Laktik asit"],
 ["Kasın yeniden toparlanması için ne yapılmalıdır?","Dinlenme ve oksijenli ortam; laktik asit uzaklaşır, ATP yenilenir.","Dinlenme","Gerekçe"]]),
U("11.1.8","Refleks örneği: diz kapağı",`<p>Doktor, diz kapağının altına hafifçe vurduğunda bacak ileri doğru sıçrar.</p>`,17,[
 ["Bu olay için reseptör ve efektörü yazınız.","Reseptör: kas gerilme reseptörü; efektör: uyluk (ön) kası.","Reseptör","Efektör"],
 ["Sinir yolunu sırasıyla yazınız.","Reseptör → duyu nöronu → omurilik → motor nöron → kas.","Sıra","Omurilik"],
 ["Refleksin istemsiz olmasının faydasını yazınız.","Beyni beklemeden hızlı koruyucu tepki verir.","İstemsiz","Fayda"]]),
U("11.1.7","Sinir sistemi ve hareket",`<p>Bir kişi beyninin hareketten sorumlu bölgesinde hasar görmüştür.</p>`,16,[
 ["İstemli hareketi yöneten beyin bölümünü yazınız.","Beyin (büyük beyin korteksi) — motor alan.","Bölüm","Görev"],
 ["Dengeyi sağlayan beyin bölümünü yazınız.","Beyincik.","Beyincik","Görev"],
 ["Hasarın hareketi nasıl etkileyeceğini yazınız.","Karşı tarafta istemli hareket kaybı veya zayıflığı oluşabilir.","Etki","Gerekçe"]])]);

PUSH(4,"Savunma Hattı","Bağışıklık, aşı-serum ve alerji","Bir sağlık merkezinde çalışan gönüllü öğrenciler, vücudun savunma mekanizmalarını ve aşı kampanyasını anlatıyor.",[
U("11.1.11","Bağışıklığı sınıflandırma",`${BT(["Durum","Bağışıklık türü?"],[["Deri ve mide asidi","?"],["Grip aşısı olma","?"],["Anne sütüyle antikor alma","?"],["Hastalığı geçirip antikor oluşturma","?"],["Tetanoz serumu yaptırma","?"]])}`,17,[
 ["Doğal (doğuştan) ve kazanılmış bağışıklığı ayıran ölçütü yazınız ve tabloda hangisinin doğuştan olduğunu belirtiniz.","Doğuştan bağışıklık hazır, genel bariyer ve hücrelerdir (deri, mide asidi); kazanılmış bağışıklık sonradan gelişir.","Ölçüt","Doğuştan olan"],
 ["Aktif ve pasif bağışıklık ölçütünü yazınız ve tabloyu bu ölçütle gruplayınız.","Aktif: bağışıklık kendi sistemince oluşur (aşı, hastalığı geçirme); pasif: hazır antikor alınır (anne sütü, serum).","Ölçüt","Gruplama"],
 ["Kazanılmış bağışıklığın özelliğini bir cümleyle yazınız.","Belirli bir antijene özgüdür ve bellek hücreleriyle uzun süre sürebilir.","Özgüllük","Bellek"]]),
U("11.1.11","Aşı ve serum",`<p>Bir çocuğa kızamık aşısı yapılıyor. Başka bir yaralıya ise tetanoz serumu veriliyor.</p>`,17,[
 ["Aşı ve serumun içeriğini ayırt ediniz.","Aşı: zayıflatılmış/ölü mikrop veya antijen; serum: hazır antikor.","Aşı","Serum"],
 ["Aşıdan sonra vücutta oluşan değişimi yazınız.","Antikor ve bellek hücreleri oluşur; ikinci karşılaşmada hızlı ve güçlü yanıt verilir.","Antikor","Bellek hücresi"],
 ["Acil durumda serumun neden tercih edildiğini yazınız.","Hazır antikor hemen etki eder; aşının etki etmesi için zaman gerekir.","Hızlı etki","Gerekçe"]]),
U("11.1.11","Bağışıklık yanıtı grafiği",`${BL("Antikor miktarı (temsilî)",["0","7","14","21","28","35"],[],"Gün","Antikor",[{y:[0,10,30,15,100,120],c:"#2A7F9E"}])}<p class="bzn">1. enjeksiyon 0. gün, 2. enjeksiyon 21. gün. ${BTEM}</p>`,16,[
 ["Birinci ve ikinci enjeksiyondan sonraki antikor yanıtını karşılaştırınız.","İkinci yanıt daha hızlı ve daha güçlü (30'dan 120'ye).","Hız","Miktar"],
 ["Bu farkı sağlayan hücreleri yazınız.","Bellek hücreleri (B bellek).","Hücre","Görev"],
 ["Bu bulgunun aşı takvimleri açısından anlamını yazınız.","Tekrarlayan dozlar bağışıklığı güçlendirir.","Çıkarım","Gerekçe"]]),
U("11.1.12","Alerji oluşumu",`<p>Fıstığı ilk yediğinde bir şey yaşamayan bir öğrenci, ikinci yemede kaşıntı, kızarıklık ve nefes darlığı yaşamıştır.</p>`,17,[
 ["Alerjinin tanımını yazınız.","Zararsız bir maddeye (alerjene) bağışıklık sisteminin aşırı tepki vermesi.","Tanım","Alerjen"],
 ["İlk karşılaşmada belirti olmamasının nedenini yazınız.","İlk temasta bağışıklık duyarlı hâle gelir ve antikor üretir; belirtiler sonraki temasta ortaya çıkar.","Duyarlanma","Belirti zamanı"],
 ["Alerjik tepki sırasında salgılanan maddeyi ve etkisini yazınız.","Histamin; damarları genişletir, kaşıntı ve şişlik yapar.","Histamin","Etki"]]),
U("11.1.12","Alerjide korunma",`<p>Bir okul kantininde yiyeceklerde alerjen uyarı etiketi uygulaması başlatılmıştır.</p>`,16,[
 ["Alerjik tepkiyi azaltmak için alınabilecek iki önlemi yazınız.","Alerjenden uzak durma, etiket okuma, doktor kontrolünde ilaç ya da acil müdahale planı.","Birinci önlem","İkinci önlem"],
 ["Alerji ile bağışıklık yetersizliğini ayırt ediniz.","Alerji aşırı tepkidir; yetersizlikte tepki zayıf veya yoktur.","Alerji","Yetersizlik"],
 ["Alerjik şoka karşı doğru davranışı yazınız.","Hemen acil yardım çağırılır, kişi sakin tutulur, doktorun verdiği adrenalin kalemi varsa kullanılır.","Acil yardım","Doğru müdahale"]]),
U("11.1.1","Savunma tepkilerinde örüntü",`${BT(["Canlı","Tehdit","Savunma tepkisi"],[["İnsan","Bakteri","Fagositoz ve antikor"],["Bitki","Böcek saldırısı","Zehirli/acı madde salgılar"],["Böcek","Kuş","Gizlenme/kaçma"]])}`,17,[
 ["Tablodaki ortak örüntüyü yazınız.","Her canlı tehdide karşı kendine özgü bir savunma tepkisi verir.","Örüntü","Örneklerle ilişki"],
 ["İnsandaki savunmanın bitkilerinkinden farkını yazınız.","İnsanda özel hücreler ve antikorlar; bitkide çoğunlukla kimyasal savunma.","Birinci fark","İkinci fark"],
 ["Bir genelleme yapınız.","Savunma tepkileri canlının hayatta kalmasını sağlar.","Genelleme","Gerekçe"]])]);

PUSH(5,"Vücudun Dengesi","Homeostazi, geri bildirim, hormonlar, solunum, boşaltım","Bir spor kampındaki öğrenciler, vücudun çalışma ve dinlenme sırasında dengesini nasıl koruduğunu inceliyor.",[
U("11.2.1","Homeostazinin önemi",`${BT(["Durum","Değişen","Dengeyi sağlayan tepki"],[["Sıcak havada koşu","Vücut sıcaklığı","Terleme"],["Uzun süre yemek yememe","Kan şekeri","Glukagonla glikojen yıkımı"],["Fazla tuz tüketimi","Kan osmolaritesi","Çok su içme/idrar"]])}`,17,[
 ["Homeostazi nedir? Tablodaki örneklerden birini kullanarak yazınız.","İç ortamın sabit sınırlar içinde tutulması; örn. terlemeyle sıcaklığın dengelenmesi.","Tanım","Örnek"],
 ["Homeostazinin bozulmasının canlıya etkisini yazınız.","Enzimler ve hücre işlevleri bozulur, sağlık sorunları ve ölüm görülebilir.","Etki","Gerekçe"],
 ["Aynı canlıda dengenin korunmasında rol alan iki sistemi yazınız.","Sinir ve endokrin sistem (ayrıca dolaşım, boşaltım, solunum).","Birinci sistem","İkinci sistem"]]),
U("11.2.3","Pozitif ve negatif geri bildirim",`${BT(["Olay","Geri bildirim türü?"],[["Vücut ısısı yükselince terleme ve ısı kaybı","?"],["Doğumda oksitosin artışı kasılmayı artırır, kasılma oksitosini artırır","?"],["Kan şekeri artınca insülin salgılanır","?"]])}`,17,[
 ["Her olay için geri bildirim türünü yazınız.","Negatif, pozitif, negatif.","İki negatif örnek","Pozitif örnek"],
 ["Negatif geri bildirim neden vücudun genel çalışma modelidir?","Değişimi azaltarak dengeyi korur.","Dengeyi korur","Değişimi azaltır"],
 ["İki geri bildirim türü arasında bir benzerlik yazınız.","Her ikisi de çıktının girdi sistemine geri dönmesiyle çalışır.","Benzerlik","Gerekçe"]]),
U("11.2.5","Endokrin sistem ve kan şekeri",`${BL("Kan şekeri ve insülin (temsilî)",["0","1","2","3","4"],[],"Saat","Düzey",[{y:[90,160,110,92,90],c:"#2A7F9E"},{y:[5,50,35,10,5],c:"#D8452B"}])}<p class="bzn">Mavi çizgi: kan şekeri · Kırmızı çizgi: insülin. ${BTEM}</p>`,17,[
 ["Yemekten sonra kan şekerindeki ve insülindeki değişimi yazınız.","Kan şekeri yükselir, insülin de artar; sonra kan şekeri düşer.","Kan şekeri","İnsülin"],
 ["İnsülinin kan şekerini düşürme mekanizmasını yazınız.","Glikozun hücrelere alınmasını ve karaciğerde glikojene dönüşümünü sağlar.","Hücreye alım","Glikojen"],
 ["Kan şekeri çok düşerse hangi hormon devreye girer? Etkisini yazınız.","Glukagon; glikojenin yıkılıp glikoz salınımını sağlar.","Glukagon","Etki"]]),
U("11.2.7","Solunum sistemi ve homeostazi",`${BT(["Koşu durumu","Dakika solunum sayısı","Kan CO₂ düzeyi"],[["Dinlenme","14","Normal"],["Koşu","30","Yükselir"]])}`,17,[
 ["Koşuda solunum sayısının artmasının nedenini yazınız.","Hücresel solunum artar, CO₂ yükselir; solunum merkezi hızı artırır.","CO₂ artışı","Merkez"],
 ["Solunum sisteminin kan pH'ını dengelemedeki rolünü yazınız.","CO₂ atılımı kandaki asidi azaltarak pH'ı korur.","CO₂ atılımı","pH"],
 ["Bu olayda sinir sisteminin rolünü yazınız.","Omurilik soğanındaki solunum merkezi CO₂ düzeyine göre solunum hızını ayarlar.","Merkez","Ayarlama"]]),
U("11.2.8","Boşaltım sistemi ve nefron",`<p>Bir sporcu bol terlediği gün çok az, koyu renkli idrar yapmıştır; bol su içtiği gün ise çok, açık renkli idrar yapmıştır.</p>`,16,[
 ["Nefronun süzülme ve geri emilim görevlerini yazınız.","Süzülmede kandan Bowman kapsülüne su ve küçük moleküller geçer; geri emilimde yararlı maddeler ve su kana döner.","Süzülme","Geri emilim"],
 ["Terleyen sporcuda idrar miktarının azalmasını açıklayınız.","Vücut su kaybettiği için ADH artar, geri emilim artar, idrar azalır ve koyulaşır.","ADH","Geri emilim"],
 ["Böbreğin homeostazideki iki görevini yazınız.","Su/tuz dengesini ve kan pH'ını ayarlar, azotlu atıkları uzaklaştırır.","Birinci görev","İkinci görev"]]),
U("11.2.10","Dengenin bozulması: diyabet",`<p>Bir hastada sürekli susama, sık idrara çıkma ve yüksek açlık kan şekeri saptanmıştır.</p>`,16,[
 ["Araştırma sorusu ve bir hipotez yazınız.","Soru: İnsülin eksikliği kan şekerini yükseltir mi? Hipotez: İnsülin düşükse kan şekeri artar.","Soru","Hipotez"],
 ["Bu hastada neden-sonuç ilişkisini yazınız.","İnsülin yetersiz → glikoz hücreye giremez → kan şekeri artar → idrarla su kaybı ve susama.","Neden","Sonuç"],
 ["Bağımlı ve bağımsız değişkenleri yazınız.","Bağımsız: insülin düzeyi; bağımlı: kan şekeri.","Bağımsız","Bağımlı"]])]);
})();
