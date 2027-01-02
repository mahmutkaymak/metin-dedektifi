/* 9. sınıf Tarih — B grubu: her senaryonun aynı kazanımları ölçen, farklı sorulu ikinci sürümü */
(function(){"use strict";const {B,Q,MZ,KY,BT}=window.YZX;
const RENK=["#8A6D4B","#C2603B","#2A7F9E","#7A5BA8","#2E7A52","#B8860B"];
const PB=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI",baslik,s);window.YZ.push({id:"t"+(6+i),no:i+"B",baslik:baslik+" (B)",tema,renk:RENK[i-1],giris,q})};
const S=(k,b,c,s,o,...l)=>Q(k,b,c,[B(s,9,o,...l)]);
PB(1,"Bir Gün Müzede","Tarih bilgisi, dijital arşiv ve ilk medeniyetler","Bir lise sınıfı bu kez bir tarih müzesini ve müzenin dijital sergisini geziyor.",[
Q("9.1.1","Tarih öğrenmenin faydaları",`<p>Rehber öğretmen şöyle der: “Geçmişte olanları öğrenmek, zamanın akışını anlamamızı ve bugün aldığımız kararları daha bilinçli almamızı sağlar.”</p>`,[
 B("Tarih öğrenmenin bireye iki katkısını gerekçeleriyle yazınız.",10,"Zaman ve değişim-süreklilik algısı kazandırır; eleştirel düşünme ve empati geliştirir; kişinin kendi kimliğini tanımasına yardım eder.","Katkı 1 (gerekçeyle)","Katkı 2 (gerekçeyle)"),
 B("Tarih öğrenmenin topluma iki katkısını yazınız.",10,"Ortak belleği ve kültürü yaşatır; geçmişin hatalarından ders çıkarılmasını sağlar; toplumsal birlik ve kimlik bilincini güçlendirir.","Katkı 1","Katkı 2")]),
Q("9.1.4","Dijitalleşme ve tarih",`<p>Müzenin sanal gezi bölümünde eserler 360° görüntülerle gösterilmekte, yapay zekâ destekli bir program eski yazıları okuyup çevirmektedir.</p>`,[
 B("Bu uygulamaların tarih araştırmalarına iki katkısını yazınız.",10,"Uzaktaki araştırmacı esere ulaşır; eser zarar görmeden incelenir; yazıların çevirisi ve taranması hızlanır.","Katkı 1","Katkı 2"),
 B("Dijital ortamdaki tarihî bir bilginin doğruluğunu sınamak için iki yol yazınız.",10,"Kaynağı ve yazarı araştırmak; güvenilir kurumların (müze, üniversite, arşiv) bilgisiyle karşılaştırmak; tarih-yer bilgisini kontrol etmek.","Yol 1","Yol 2")]),
Q("9.2.1","Tarım Devrimi",`${MZ([{lon:43.1,lat:36.3,t:"Bereketli Hilal",sd:"r",r:5,c:"#8A6D4B"},{lon:39.0,lat:37.2,t:"Göbeklitepe",sd:"r",r:5,c:"#C2603B"}],{fill:{IRQ:"#E9C46A",SYR:"#E9C46A",TUR:"#F4D58D"}})}<p>Haritadaki bölgede yaklaşık MÖ 10 000'den itibaren yabani tahılların yetiştirilmesi ve koyun-keçinin evcilleştirilmesi görülmüştür.</p>`,[
 B("Bu bölgede tarımın başlamasını kolaylaştıran iki coğrafi koşulu yazınız.",10,"Verimli toprak ve su kaynakları; yabani buğday-arpa gibi bitkilerin doğal olarak bulunması; elverişli iklim.","Koşul 1","Koşul 2"),
 B("Tarımın yaygınlaşmasının insanların yaşamında yaptığı iki değişikliği açıklayınız.",10,"Yerleşik hayat ve köylerin kurulması; artı ürün, depolama ve iş bölümü.","Değişiklik 1","Değişiklik 2")]),
Q("9.2.2","Yönetim ve ordu",`${KY("Asurlular","Asur kralı hem başkomutan hem en yüksek yönetici sayılırdı. Fethedilen topraklar eyaletlere ayrılır, merkezden gönderilen valiler vergi toplar ve düzeni sağlardı. Asur ordusu demir silahlar, süvari ve kuşatma araçları kullanırdı.")}`,[
 B("Asur yönetiminin iki özelliğini yazınız.",10,"Merkezî yönetim; eyalet sistemi; krala bağlı valiler; vergi toplama.","Özellik 1","Özellik 2"),
 B("Ordunun devletin genişlemesindeki rolünü iki yönden açıklayınız.",10,"Fetihle yeni topraklar, vergi ve ganimet kazandırır; düzenli ve güçlü ordu sınırları korur, otoriteyi sağlar.","Genişleme/fetih","Otoriteyi koruma")]),
Q("9.2.3","Eski Çağ'da hukuk",`${KY("On İki Levha","Roma'da yasalar uzun süre yazılı değildi ve yargıçlar (patrisyenler) bunları kendi yorumlarına göre uyguluyordu. Halkın (plebler) isteği üzerine yasalar MÖ 5. yüzyılda levhalara yazılıp herkesin görebileceği bir yerde sergilendi.")}`,[
 B("On İki Levha'nın hazırlanma nedenini yazınız.",7,"Yazısız hukukun keyfî uygulanması; plebler yasaların bilinmesini ve herkese eşit uygulanmasını istedi.","Keyfî uygulama","Eşitlik isteği"),
 B("Yasaların yazıya geçirilip sergilenmesinin toplumsal düzene katkısını yazınız.",7,"Herkes yasaları öğrenir; yargıç keyfîliği azalır; adalet ve güven duygusu artar.","Bilinirlik","Keyfîliğin azalması"),
 B("Yazılı hukuk ile yazısız hukuk arasındaki bir farkı örnekle yazınız.",6,"Yazılı hukukta kurallar kayda geçirilmiştir (On İki Levha, Hammurabi); yazısız hukuk gelenek ve sözlü aktarıma dayanır (töre).","Yazılı örnek","Yazısız örnek ve fark")])
]);
PB(2,"Kayıp Tablet","Kaynak, dijital arşiv, tarım, yönetim ve hukuk","Bir arkeoloji ekibi kazıda bir kil tablet bulmuş ve çalışmalarını belgeliyor.",[
Q("9.1.2","Tarihin doğası ve kaynaklar",`<p>Ekibin elindeki belgeler: <b>1.</b> Sümer dönemine ait kil tablet, <b>2.</b> kazıdan çıkan tarım aletleri, <b>3.</b> eski bir destanın sözlü anlatımı, <b>4.</b> bir gezginin yazdığı seyahat notları.</p>`,[
 B("Belgeleri yazılı, sözlü ve maddi (arkeolojik) kaynak olarak sınıflandırınız.",8,"1: yazılı; 2: maddi; 3: sözlü; 4: yazılı.","1","2","3","4"),
 B("Birincil kaynak ile ikincil kaynak arasındaki farkı birer örnekle açıklayınız.",6,"Birincil kaynak olayın yaşandığı dönemden kalan belgedir (kil tablet); ikincil kaynak sonradan yazılan çalışmadır (ders kitabı).","Birincil ve örnek","İkincil ve örnek")]),
Q("9.1.4","Dijitalleşme ve tarih",`<p>Ekip, tabletin fotoğrafını dijital arşive yüklemiş; program yazıyı tarayıp anahtar kelimeleri çıkarmaktadır.</p>`,[
 B("Bu uygulamanın araştırmaya iki katkısını yazınız.",7,"Hızlı tarama ve arama; farklı ülkelerdeki araştırmacıların erişimi; orijinal eserin zarar görmemesi.","Katkı 1","Katkı 2"),
 B("Dijital kopyanın orijinalin yerini tutamamasına iki örnek veriniz.",7,"Malzeme ve ağırlığı, yüzey izleri, dokusu anlaşılamayabilir; tarama hataları olabilir; boyut/renk değişebilir.","Örnek 1","Örnek 2")]),
Q("9.1.4","Dijitalleşme ve tarih",`<p>Sosyal medyada “tabletin büyülü bir hazineyi gösterdiği” yönünde bir haber dolaşıyor.</p>`,[
 B("Haberin doğruluğunu sınamak için izlenebilecek üç yolu yazınız.",14,"Haberin kaynağını ve yazarını araştırmak; kazı ekibinin/müzenin resmî açıklamasıyla karşılaştırmak; farklı güvenilir kaynaklardan teyit etmek; görselin/ifadenin tarih ve yerini doğrulamak.","Yol 1","Yol 2","Yol 3")]),
Q("9.2.1","Tarım Devrimi",`<p>Tabletin bulunduğu bölgede arpa, buğday ve koyun-keçi yetiştirilmektedir.</p>`,[
 B("Bu bölgenin tarıma elverişli olmasının iki nedenini yazınız.",7,"Nehirlerin getirdiği verimli alüvyon; düzenli su; uygun iklim; yabani bitkilerin varlığı.","Neden 1","Neden 2"),
 B("Tarımın nüfus ve yerleşim üzerindeki etkisini iki örnekle açıklayınız.",7,"Yiyecek artınca nüfus arttı; köyler ve şehirler kuruldu.","Nüfus artışı","Yerleşim değişikliği")]),
Q("9.2.1","Tarım Devrimi",`${BT(["Özellik","Avcı-toplayıcı","Çiftçi"],[["Yaşam biçimi","?","?"],["Gıda","Doğadan toplama","?"]])}`,[
 B("Tabloyu tamamlayarak iki toplumun yaşam biçimini karşılaştırınız.",7,"Avcı-toplayıcı göçebe; çiftçi yerleşik. Gıda: çiftçide üretim ve depolama.","Yaşam biçimi","Gıda"),
 B("Depolamanın toplumlara iki sonucunu yazınız.",7,"Artı ürün oluşur; iş bölümü ve ticaret başlar; kıtlığa karşı güvence sağlanır.","Sonuç 1","Sonuç 2")]),
Q("9.2.2","Yönetim ve ordu",`${KY("Hititler","Hitit devletinin başında “labarna/tabarna” unvanlı kral vardı. Kral başkomutan ve baş yargıç sayılırdı. Soylulardan oluşan “pankuş” meclisi kralı denetler, gerektiğinde kralın kararlarında etkili olurdu. Ordu piyade ve savaş arabası birliklerinden oluşurdu.")}`,[
 B("Kralın yetkilerini yazınız.",5,"Başkomutanlık, baş yargıçlık; devletin başı.","Askerî yetki","Yargı yetkisi"),
 B("Pankuş meclisinin işlevini yazınız.",5,"Soylulardan oluşur; kralı denetler, karar sürecine katılır.","Denetim","Karar sürecine katılım"),
 B("Ordunun bir özelliğini ve devlet için önemini yazınız.",5,"Piyade ve savaş arabası; sınırların korunması ve genişleme için gereklidir.","Özellik","Önemi")]),
Q("9.2.3","Eski Çağ'da hukuk",`${KY("Hitit Kanunları","Hitit kanunlarında ceza olarak çoğu zaman tazminat esas alınmış, ölüm cezası sınırlı tutulmuştur. Kanunlar, cezaları suçun niteliğine göre belirler.")}`,[
 B("Hitit hukukunun bir özelliğini yazınız.",5,"Tazminatın ağırlıklı olması; ölüm cezasının azlığı.","Özellik","Örnek"),
 B("Bu anlayışı “kısasa kısas” anlayışıyla karşılaştırınız.",5,"Kısasta ceza zarara eşittir; tazminatta zarar maddi olarak giderilir.","Kısas tanımı","Karşılaştırma"),
 B("Yazılı kanunların keyfî uygulamayı nasıl azalttığını açıklayınız.",5,"Suç ve cezalar önceden bellidir; yargıç kişisel isteğiyle karar veremez.","Önceden belirlilik","Keyfîliğin azalması")])
]);
PB(3,"Bilgiyi Üretmek","Tarihsel bilginin üretimi, dijital tarih, ilk medeniyetler","Bir tarih kulübü, bir kazıdan gelen verilerle kendi araştırma projesini yürütüyor.",[
Q("9.1.3","Tarihsel bilginin üretimi",`<p>Kulüp, Çatalhöyük evlerinden çıkan tahıl tohumları üzerine bir rapor hazırlıyor. Önce soru belirleniyor, kaynaklar toplanıyor, karşılaştırılıyor, yorumlanıyor ve kaynakça ile sunuluyor.</p>`,[
 B("Tarihsel bilgi üretiminin aşamalarını sırayla yazınız.",6,"Soru belirleme, kaynak toplama, kaynakları eleştirel inceleme, yorumlama, kaynakçalı sunum.","Soru ve kaynak","İnceleme","Yorum ve sunum"),
 B("Aynı kaynaktan farklı yorumlar çıkabilmesinin nedenini yazınız.",4,"Araştırmacıların bakış açısı, soruları ve elde edilen yeni verilerin farklı olması.","Bakış açısı","Yeni veri"),
 B("Kanıt ile yorum arasındaki farkı bir örnekle yazınız.",4,"Kanıt: bulunan tohumlar; yorum: bu tohumlara bakarak toplumun tarımla uğraştığı sonucu.","Kanıt örneği","Yorum örneği")]),
Q("9.1.4","Dijitalleşme ve tarih",`<p>Kulüp, belgeleri dijital arşivde tarıyor; ayrıca uydu görüntüleriyle kazı alanını inceliyor.</p>`,[
 B("Dijital araçların araştırmaya iki katkısını yazınız.",7,"Hızlı ve uzaktan erişim; büyük veriyi tarama; alanın zarar görmeden incelenmesi.","Katkı 1","Katkı 2"),
 B("Dijital kaynak kullanırken iki riski yazınız.",7,"Yanlış veya manipüle edilmiş içerik; kaynağın belirsizliği; telif/atıf sorunları.","Risk 1","Risk 2")]),
Q("9.2.1","Tarım Devrimi",`<p>Tarım Devrimi sonrası insanlar sulama kanalları kazmaya ve ortak depolar yapmaya başlamıştır.</p>`,[
 B("Bu çalışmaların toplumsal örgütlenmeye etkisini yazınız.",7,"Ortak iş ve planlama gerektirir; yönetici ve görevliler ortaya çıkar; iş birliği artar.","Ortak çalışma","Yönetim/örgütlenme"),
 B("Yerleşik hayatın köyden şehre dönüşümünü iki adımda açıklayınız.",7,"Nüfus ve artı ürün artar; iş kolları ve ticaret gelişir; yönetim merkezleri oluşur.","Nüfus/artı ürün","Şehirleşme")]),
Q("9.2.1","Tarım Devrimi",`<p>Koyun, keçi ve sığır evcilleştirilmiştir.</p>`,[
 B("Hayvanların evcilleştirilmesinin iki ekonomik katkısını yazınız.",7,"Et, süt, yün; tarımda çekme gücü; ticaret konusu olma.","Katkı 1","Katkı 2"),
 B("Mülkiyetin ortaya çıkışıyla toplumda görülen bir sonucu yazınız.",7,"Servet farkı, sınıfların doğuşu, miras ve hukuk ihtiyacı.","Sonuç","Açıklama")]),
Q("9.2.2","Yönetim ve ordu",`${KY("Eski Mısır","Firavun, tanrı-kral sayılırdı. Vezir, devletin işlerini yürütür; nomarklar (bölge valileri) vergi toplar ve sulamayı düzenlerdi. Tapınak rahipleri de siyasi etkiye sahipti.")}`,[
 B("Firavunun konumunu yazınız.",5,"Hem siyasi hem dinî lider; mutlak yetkili.","Siyasi yetki","Dinî konum"),
 B("Vezir ve nomarkların görevini yazınız.",5,"Vezir: merkezî yönetimin yürütülmesi; nomark: bölgede vergi ve sulama düzeni.","Vezir","Nomark"),
 B("Din adamlarının yönetimdeki etkisini açıklayınız.",4,"Tapınaklar zengindi ve firavunun meşruiyetini dinî açıdan güçlendirirdi.","Dinî meşruiyet","Siyasi etki")]),
Q("9.2.3","Eski Çağ'da hukuk",`${KY("Hammurabi Kanunları","Hammurabi, Babil Kralıdır. Kanunlar taş bir steline yazılarak herkesin görebileceği yere dikilmiştir. Bazı maddelerde cezalar sosyal sınıfa göre değişir.")}`,[
 B("Kanunların taşa yazılıp halka gösterilmesinin nedenini yazınız.",5,"Herkesin kuralları bilmesi ve uyması; kralın adaletini duyurması.","Bilinirlik","Otorite"),
 B("Cezaların sosyal sınıfa göre değişmesini eşitlik açısından değerlendiriniz.",5,"Kanun önünde tam eşitlik yoktur; yine de kurallar yazılı olduğu için keyfîlik azalmıştır.","Eşitsizlik","Olumlu yön"),
 B("Hammurabi Kanunları'nın toplumsal düzene iki katkısını yazınız.",5,"Suç ve cezaları belirler; ticaret ve aile ilişkilerini düzenler; adaleti sağlar.","Katkı 1","Katkı 2")]),
Q("9.2.3","Eski Çağ'da hukuk",`${KY("Eski Türklerde Töre","Eski Türklerde hukuk, töre adı verilen yazısız kurallara dayanırdı. Hükümdar törenin uygulayıcısıydı; önemli konularda kurultay toplanırdı.")}`,[
 B("Törenin özelliğini yazınız (yazılı mı, yazısız mı?).",5,"Yazısız; gelenek ve adet olarak kuşaktan kuşağa aktarılırdı.","Yazısız","Aktarım"),
 B("Kurultayın işlevini yazınız.",5,"Önemli devlet kararları (savaş, barış, yeni kağan seçimi) alınırdı.","Karar alma","Örnek"),
 B("Törenin yazılı hukuktan bir farkını yazınız.",5,"Yazılı hukuk değişmez metindir; töre toplumun yaşayışıyla gelişir ve yoruma açıktır.","Fark 1","Açıklama")])
]);
PB(4,"Fırat Kıyısında","Tarih bilgisi, dijital tarih, tarım, yönetim ve hukuk","Fırat kıyısındaki bir köyde yaşayan öğrenciler geçmişin izlerini arıyor.",[
Q("9.1.1","Tarih öğrenmenin faydaları",`<p>Bir köylü, torununa “Bu tepede çok eski bir yerleşim varmış; geçmişini öğrenirsen buranın neden önemli olduğunu anlarsın.” diyor.</p>`,[
 B("Tarih öğrenmenin bireye bir faydasını yazınız.",6,"Kendi çevresini ve kimliğini tanır; eleştirel düşünür.","Fayda","Gerekçe"),
 B("Tarih öğrenmenin topluma bir faydasını yazınız.",6,"Ortak belleği korur; geçmişten ders çıkarır.","Fayda","Gerekçe")]),
Q("9.1.4","Dijitalleşme ve tarih",`<p>Arkeologlar köydeki höyüğü uydu görüntüleriyle ve drone fotoğraflarıyla haritalamıştır.</p>`,[
 B("Bu yöntemin kazıya sağladığı iki yarar yazınız.",6,"Alan zarar görmeden incelenir; hızlı ve ayrıntılı harita çıkarılır.","Yarar 1","Yarar 2"),
 B("Uydu görüntüsünün tek başına yeterli olmayacağını açıklayınız.",6,"Gömülü yapılar ve eserler yerinde kazı ve incelemeyle doğrulanmalıdır.","Yetersizlik","Doğrulama yolu")]),
Q("9.1.4","Dijitalleşme ve tarih",`<p>Bir öğrenci, dijital arşivde “Fırat” anahtar kelimesiyle yüzlerce belgeye ulaşıyor.</p>`,[
 B("Anahtar kelimeyle arama yapmanın iki yararını yazınız.",6,"Hızlıdır; çok sayıda belge taranır.","Yarar 1","Yarar 2"),
 B("Bu yöntemin iki sınırlılığını yazınız.",6,"Bütün belgeler dijitalleştirilmemiştir; yanlış anahtar kelime önemli belgeyi kaçırtabilir; içerik doğrulanmalıdır.","Sınırlılık 1","Sınırlılık 2")]),
Q("9.2.1","Tarım Devrimi",`<p>Köylüler, Fırat'ın taşkın yıllarında bereketli topraklarda tarım yapmaktadır.</p>`,[
 B("Nehir kıyılarının ilk tarım topluluklarının yerleşmesi için uygun olmasının nedenini yazınız.",6,"Su ve verimli toprak; ulaşım ve sulama imkânı.","Su","Toprak"),
 B("Yerleşik hayatın getirdiği iki değişikliği yazınız.",6,"Kalıcı evler, köyler; depolama ve artı ürün; iş bölümü.","Değişiklik 1","Değişiklik 2")]),
Q("9.2.1","Tarım Devrimi",`<p>Tarımın yaygınlaşmasıyla bazı olumsuz sonuçlar da görülmüştür: kalabalık köylerde hastalıkların yayılması, toprak ve su için çatışmalar.</p>`,[
 B("Tarım Devrimi'nin olumsuz iki sonucunu yazınız.",6,"Salgın hastalıklar; toprak/su çatışmaları; gelir eşitsizliği; çevre üzerinde baskı.","Sonuç 1","Sonuç 2"),
 B("Bu sorunların yönetim ve hukuka duyulan ihtiyacı nasıl artırdığını açıklayınız.",7,"Mülkiyet ve çatışmaları çözecek kurallar, yönetici ve yargıç gerekti.","Kurallara ihtiyaç","Yönetim ihtiyacı")]),
Q("9.2.2","Yönetim ve ordu",`${KY("Babil","Babil'de kral başkomutan ve en yüksek yargıçtı. Yüksek memurlar eyaletleri yönetirdi; rahipler tapınakları ve bazı ekonomik işleri yürütürdü.")}`,[
 B("Krala bağlı görevlilerin işlevini yazınız.",6,"Eyalet yönetimi, vergi toplama, düzen.","İşlev 1","İşlev 2"),
 B("Rahiplerin devlet yönetimindeki rolünü yazınız.",7,"Dinî meşruiyeti sağlar; tapınak ekonomisini ve kayıtları yürütür.","Dinî rol","Ekonomik/idari rol")]),
Q("9.2.2","Yönetim ve ordu",`${KY("Eski Türk devletleri","Hükümdara “kağan” denir, kağanın yetkileri töre ve kurultayla sınırlıydı. Ordu-millet anlayışı vardı: her Türk erkeği asker sayılırdı.")}`,[
 B("Kağanın yetkisini sınırlayan iki unsuru yazınız.",6,"Töre ve kurultay.","Töre","Kurultay"),
 B("“Ordu-millet” anlayışının anlamını ve yararını yazınız.",7,"Toplumun büyük bölümü askerî eğitim alır; hızlı seferberlik ve güçlü savunma sağlar.","Anlamı","Yararı")]),
Q("9.2.3","Eski Çağ'da hukuk",`<p>Köylüler, arazi sınırı anlaşmazlıklarında eski kurallara başvurmaktadır.</p>`,[
 B("Toprak ve mülkiyetin hukuka duyulan ihtiyacı nasıl artırdığını yazınız.",6,"Sınır ve miras anlaşmazlıkları çıkar; çözüm için ortak kurallara gereksinim doğar.","Anlaşmazlık","Ortak kural"),
 B("Yazılı kanunların adalete bir katkısını örnekle açıklayınız.",7,"Hammurabi gibi kanunlar suç-ceza ilişkisini belirler; keyfî karar azalır.","Örnek","Katkı")])
]);
PB(5,"Kervan Yolunda","Kaynak, tarım, yönetim ve hukuk","Bir kervan güzergâhında ticaretle ilgili belgeler inceleniyor.",[
Q("9.1.2","Tarihin doğası ve kaynaklar",`<p>Kültepe'de bulunan Asur ticaret kolonilerine ait kil tabletlerde tüccarların mektupları, borç senetleri ve evlilik sözleşmeleri yer alır.</p>`,[
 B("Bu tabletlerin ne tür bir kaynak olduğunu yazınız.",7,"Yazılı ve birincil kaynak.","Yazılı","Birincil"),
 B("Tabletlerden tarihçinin elde edebileceği iki bilgiyi yazınız.",7,"Ticaret ve borç ilişkileri; aile ve hukuk; dönemin yazı ve dili.","Bilgi 1","Bilgi 2"),
 B("Kazıdan çıkan kap-kacakların bilgi değerini tabletlerle karşılaştırınız.",6,"Maddi kaynaklar yaşam tarzını gösterir; yazılı belgeler ise olayları ve ilişkileri ayrıntılı anlatır.","Maddi kaynak","Karşılaştırma")]),
Q("9.2.1","Tarım Devrimi",`<p>Artı ürünü olan köyler, ihtiyaç duydukları malları başka yerlerden almaya başlamıştır.</p>`,[
 B("Artı ürünün ticareti nasıl doğurduğunu açıklayınız.",7,"İhtiyaç fazlası ürün takas edilir; farklı bölgelerin mallarına ihtiyaç duyulur.","Artı ürün","Takas/ticaret"),
 B("Ticaretin yerleşim yerlerine iki etkisini yazınız.",7,"Kervan yollarında şehirler gelişir; zenginlik ve kültür etkileşimi artar.","Etki 1","Etki 2"),
 B("Ticaret ile tarımın birbirini nasıl etkilediğini yazınız.",6,"Tarım ürünü ticaretin konusu olur; ticaret tarımsal üretimi teşvik eder.","Tarımın katkısı","Ticaretin katkısı")]),
Q("9.2.2","Yönetim ve ordu",`${KY("Pers Kral Yolu","Persler imparatorluğu satraplıklara ayırmış, Sard'dan Susa'ya uzanan Kral Yolu ile posta teşkilatı kurmuş ve yolların güvenliğini orduyla sağlamıştır.")}`,[
 B("Satraplık sisteminin amacını yazınız.",7,"Geniş topraklarda yönetim ve vergi işlerini merkezle uyumlu yürütmek.","Yönetim","Vergi/denetim"),
 B("Kral Yolu'nun devlete iki yararını yazınız.",7,"Haberleşmeyi ve ordunun hızlı hareketini sağlar; ticareti geliştirir.","Yarar 1","Yarar 2"),
 B("Ordunun yolların güvenliğindeki rolünü yazınız.",6,"Yolları haydutlara karşı korur, ticareti güvenceye alır.","Koruma","Ticaretle ilişki")]),
Q("9.2.3","Eski Çağ'da hukuk",`<p>Hammurabi Kanunları'nda tüccarların borç ilişkileri, ortaklıkları ve sözleşmeleri düzenleyen maddeler vardır.</p>`,[
 B("Ticaretin gelişmesi için hukukun gerekliliğini açıklayınız.",20,"Güven ve düzen sağlar; anlaşmazlıklar çözülür; yazılı sözleşme tarafları korur.","Güven","Anlaşmazlık çözümü")]),
Q("9.2.3","Eski Çağ'da hukuk",`<p>Bir tüccar, borçlunun borcunu ödememesi üzerine yazılı kanunlara başvurmaktadır.</p>`,[
 B("Yazılı hukuk ile yazısız hukuk arasındaki iki farkı yazınız.",20,"Yazılı hukuk kayıtlıdır, daha kalıcı ve herkes için bellidir; yazısız hukuk gelenekle sürer, yorum farkı doğabilir.","Fark 1","Fark 2")])
]);
PB(6,"Eski Çağ Laboratuvarı","Karma tarama: bilgi üretimi, dijital tarih, ilk medeniyetler","Bu senaryo, ünitenin kazanımlarını laboratuvar çalışmasında yeniden bir araya getirir.",[
S("9.1.3","Tarihsel bilginin üretimi",`<p>Bir öğrenci, Hitit başkenti Hattuşa hakkında iki farklı kitapta farklı tarihler görmüştür.</p>`,"Farklı kaynaklardaki bilgi farkının nedenini ve çözüm yolunu yazınız.","Araştırma zamanı veya kullanılan kanıt farklıdır; kaynaklar karşılaştırılır ve en güvenilir kanıta dayalı sonuç seçilir.","Fark nedeni","Karşılaştırma","Sonuç"),
S("9.1.4","Dijitalleşme ve tarih",`<p>Bir müze, eski haritaları dijital ortama aktarmıştır.</p>`,"Bu çalışmanın üç yararını yazınız.","Korunma, erişim, karşılaştırma.","Yarar 1","Yarar 2","Yarar 3"),
S("9.1.4","Dijitalleşme ve tarih",`<p>Bir video “Pers kralının gerçek sesi” diyerek yayılmaktadır.</p>`,"İçeriğin güvenilirliğini sınamak için üç adım yazınız.","Kaynak araştırması, uzman/kurum teyidi, tarihsel bilgilerle çelişki kontrolü.","Adım 1","Adım 2","Adım 3"),
S("9.2.1","Tarım Devrimi",`<p>Bir köyde çiftçilik, çömlekçilik ve dokumacılık gelişmiştir.</p>`,"İş bölümü ve uzmanlaşmanın üç sonucunu yazınız.","Verimlilik artışı, ticaret, gelir farkı ve sınıflaşma.","Sonuç 1","Sonuç 2","Sonuç 3"),
S("9.2.1","Tarım Devrimi",`${MZ([{lon:44.0,lat:34.0,t:"Mezopotamya",sd:"r",r:5,c:"#B8860B"}],{fill:{IRQ:"#E9C46A",SYR:"#F4D58D"}})}<p>Bu bölgede kazılarda sulama kanalı kalıntıları bulunmuştur.</p>`,"Sulamanın tarım ve toplum için üç etkisini yazınız.","Verim artışı, ortak çalışma ve örgütlenme, yönetimin güçlenmesi.","Etki 1","Etki 2","Etki 3"),
S("9.2.2","Yönetim ve ordu",`${KY("Lidya","Lidyalılar Anadolu'da parayı kullanarak ticareti hızlandırmış; Sard başkent olmuştur.")}`,"Paranın yönetime ve ticarete üç etkisini yazınız.","Vergi toplama kolaylaşır, ticaret hızlanır, devletin geliri artar.","Etki 1","Etki 2","Etki 3"),
S("9.2.2","Yönetim ve ordu",`${KY("Roma","Roma'da cumhuriyet döneminde Senato ve magistralar yönetimde söz sahibiydi; ordu vatandaşlardan oluşuyordu.")}`,"Roma Cumhuriyeti'nin yönetim özelliklerini üç madde ile yazınız.","Senato, seçilmiş magistralar, vatandaş ordusu.","Özellik 1","Özellik 2","Özellik 3"),
S("9.2.2","Yönetim ve ordu",`${KY("Mısır ve Hitit","Mısır'da firavun mutlak yetkiliydi; Hititlerde pankuş meclisi kralı denetlerdi.")}`,"İki yönetimin iki farkını ve bir benzerliğini yazınız.","Firavun mutlak / Hitit kralı meclisle sınırlı; benzerlik: krallık, ordu ve vergi.","Fark 1","Fark 2","Benzerlik"),
S("9.2.3","Eski Çağ'da hukuk",`${KY("Ur-Nammu","Bilinen en eski yazılı kanunlardan olan Ur-Nammu Kanunları'nda cezalar gümüş tazminatı olarak belirlenmiştir.")}`,"Bu kanunların üç özelliğini yazınız.","Yazılıdır, tazminat esaslıdır, suç-ceza ilişkisi bellidir.","Özellik 1","Özellik 2","Özellik 3"),
S("9.2.3","Eski Çağ'da hukuk",`<p>Bir köy ihtiyarı, anlaşmazlıkları geleneklere göre çözmektedir.</p>`,"Yazısız hukukun üç özelliğini yazınız.","Gelenekseldir, sözlü aktarılır, yoruma açıktır.","Özellik 1","Özellik 2","Özellik 3"),
Q("9.2.3","Eski Çağ'da hukuk",`<p>Ur-Nammu, Hammurabi ve On İki Levha yazılı hukuk örnekleridir; töre yazısız hukuk örneğidir.</p>`,[
 B("Bu hukuk sistemlerinde ortak iki amacı yazınız.",5,"Toplumsal düzeni korumak; adaleti sağlamak.","Amaç 1","Amaç 2"),
 B("Yazılı hukukun kalıcılık açısından avantajını açıklayınız.",5,"Kurallar kayda geçtiği için değişmez ve bilinir; gelecek kuşaklara aktarılır.","Kalıcılık","Bilinirlik")])
]);
})();
