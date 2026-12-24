(function(){"use strict";
const {BT}=window.YZH;
const YZ=window.YZ=[];
window.YZCFG={ders:"TARİH",kisa:"Tarih",sinif:9,kod:"TAR.9",sure:40};
const sum=a=>a.reduce((x,y)=>x+y.p,0);
const A=(s,p,kr,o)=>({s,p,kr,o});
const KR=(p,...l)=>{const n=l.length,b=Math.floor(p/n);return l.map((t,i)=>[t,i<n-1?b:p-b*(n-1)])};
const B=(s,p,o,...l)=>A(s,p,KR(p,...l),o);
const Q=(k,b,c,a)=>({k:"TAR."+k,b,c,p:sum(a),a});
const RENK=["#8A6D4B","#C2603B","#2A7F9E","#7A5BA8","#2E7A52","#B8860B"];
const PUSH=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI",baslik,s);YZ.push({id:"t"+i,baslik,tema,renk:RENK[i-1],giris,q})};
const MZ=(pins,extra)=>`<div class="hrk">${Vmap(Object.assign({v:"mez",w:420,pins,al:"Eski Çağ haritası"},extra||{}))}</div>`;
const KY=(ad,t)=>`<div style="border-left:4px solid #8A6D4B;background:rgba(138,109,75,.09);padding:8px 10px;border-radius:6px;margin:6px 0"><b>${ad}</b><br>${t}</div>`;
window.YZX={A,B,Q,KR,PUSH,MZ,KY,BT};
})();
(function(){"use strict";const {A,B,Q,PUSH,MZ,KY,BT}=window.YZX;
/* ===== S1 ===== 9.1.1, 9.1.4, 9.2.1, 9.2.2, 9.2.3 (5×20) */
PUSH(1,"Bir Gün Müzede","Tarih bilgisi, dijital arşiv ve ilk medeniyetler","Bir lise sınıfı, arkeoloji müzesini ve müzenin dijital arşivini inceliyor.",[
Q("9.1.1","Tarih öğrenmenin faydaları",`<p>Müze rehberi şöyle der: “Tarihi öğrenen kişi, bugünün sorunlarına geçmişten ders çıkararak bakabilir; ayrıca kendi toplumunun nasıl oluştuğunu daha iyi anlar.”</p>`,[
 B("Tarih öğrenmenin bireye sağladığı iki faydayı yazınız.",10,"Geçmişten ders çıkarma ve eleştirel düşünme; kimliğini tanıma ve zamanı algılama.","Fayda 1 (gerekçeyle)","Fayda 2 (gerekçeyle)"),
 B("Tarih öğrenmenin topluma sağladığı iki faydayı örnekle açıklayınız.",10,"Toplumsal belleği ve ortak kültürü yaşatır; aynı hataların tekrarını azaltır; milletler arası anlayışı artırır.","Fayda 1","Fayda 2")]),
Q("9.1.4","Dijitalleşme ve tarih",`<p>Müzenin web sitesinde binlerce eser “3B tarama” ile dijital olarak sergilenmekte, çivi yazılı tabletlerin fotoğrafları arama yapılabilir bir veri tabanında tutulmaktadır.</p>`,[
 B("Bu uygulamaların tarih araştırmalarına iki katkısını yazınız.",10,"Uzaktaki araştırmacı esere erişir; arama ile hızlı inceleme yapılır; eser zarar görmeden korunur.","Katkı 1","Katkı 2"),
 B("Dijital kaynak kullanırken dikkat edilmesi gereken iki noktayı yazınız.",10,"Kaynağın güvenilirliği kontrol edilmeli; asıl belgeyle karşılaştırılmalı; atıf yapılmalıdır.","Dikkat edilecek nokta 1","Dikkat edilecek nokta 2")]),
Q("9.2.1","Tarım Devrimi",`${MZ([{lon:43.1,lat:36.3,t:"Bereketli Hilal",sd:"r",r:5,c:"#8A6D4B"},{lon:32.83,lat:37.67,t:"Çatalhöyük",sd:"r",r:5,c:"#C2603B"}],{fill:{IRQ:"#E9C46A",SYR:"#E9C46A",TUR:"#F4D58D"}})}<p>Haritada işaretli yerlerde yaklaşık MÖ 10 000'den itibaren tarım ve hayvan evcilleştirme görülmeye başlamıştır.</p>`,[
 B("Tarım Devrimi'nin insanların yaşam biçimini nasıl değiştirdiğini iki yönden açıklayınız.",10,"Avcı-toplayıcılıktan yerleşik hayata geçildi; üretim yapılmaya başlandı, köyler kuruldu.","Yerleşik yaşama geçiş","Üretici ekonomiye geçiş"),
 B("Yerleşik hayata geçilmesinin bir ekonomik ve bir toplumsal sonucunu yazınız.",10,"Ekonomik: artı ürün ve ticaret; toplumsal: özel mülkiyet ve iş bölümü.","Ekonomik sonuç","Toplumsal sonuç")]),
Q("9.2.2","Yönetim ve ordu",`${KY("Mısır","Firavun, hem devletin başı hem tanrı-kral sayılırdı. Ona bağlı vezir ve bölge valileri (nomarklar) ülkeyi yönetir, sulama ve vergi işlerini düzenlerdi. Firavunun emrinde piyade ve savaş arabalı birliklerden oluşan ordu bulunurdu.")}`,[
 B("Mısır'da yönetim anlayışını iki özellikle açıklayınız.",10,"Firavun hem siyasi hem dinî lider; merkezî yönetim ve görevliler.","Özellik 1","Özellik 2"),
 B("Ordunun yönetimle ilişkisini ve kullanım amacını yazınız.",10,"Ordu firavuna bağlıdır; sınırı korur, otoriteyi sağlar ve ticaret yollarını güvenceye alır.","Ordunun bağlılığı","Kullanım amacı")]),
Q("9.2.3","Eski Çağ'da hukuk",`${KY("Hammurabi Kanunları","“Bir kimse başkasının gözünü çıkarırsa onun da gözü çıkarılır.” Kanunlar stele üzerine yazılmış ve halka açık yerde sergilenmiştir.")}`,[
 B("Bu kanunun uyguladığı adalet anlayışını (ilkesini) adlandırınız ve açıklayınız.",10,"Kısasa kısas: suçun cezası, verilen zarara denk tutulur.","Adlandırma","Açıklama"),
 B("Kanunların taşa yazılıp halka açık yerde sergilenmesinin toplumsal düzeni sağlamaya katkısını yorumlayınız.",10,"Kurallar herkes tarafından bilinir, keyfî uygulama azalır; hükümdarın otoritesi güçlenir.","Kuralların bilinmesi","Düzen/adalet sonucu")])
]);
/* ===== S2 ===== 9.1.2, 9.1.4×2, 9.2.1×2, 9.2.2, 9.2.3 (7 soru) */
PUSH(2,"Kayıp Tablet","Kaynaklar, dijital tarih ve Mezopotamya","Kazı ekibi, Mezopotamya'da bir kentte bulunan kil tableti dijital ortamda inceliyor.",[
Q("9.1.2","Tarihin doğası ve kaynaklar",`${BT(["Kaynak","Özellik"],[["Çivi yazılı kil tablet","Dönemin insanı tarafından yazılmış"],["Tabletin çeviri kitabı","Tarihçinin sonradan yazdığı eser"],["Kazıda çıkan çömlek","Maddi kalıntı"]])}`,[
 B("Tablodaki kaynakları birincil ve ikincil kaynak olarak sınıflandırınız.",7,"Birincil: tablet, çömlek; ikincil: çeviri kitabı.","Tablet ve çömlek birincil","Kitap ikincil"),
 B("Yazılı ve maddi kaynak ayrımına göre bu kaynaklardan birer örnek veriniz ve bu kaynakların birbirini nasıl tamamladığını yazınız.",7,"Yazılı: tablet; maddi: çömlek. Çömlek günlük yaşamı, tablet olayları anlatır; ikisi birlikte daha güvenilir sonuç verir.","Yazılı ve maddi örnek","Tamamlayıcılık")]),
Q("9.1.4","Dijitalleşme ve tarih",`<p>Araştırma ekibi tabletin 3B taramasını internette yayımlamıştır. Farklı ülkelerden uzmanlar aynı anda çeviriye katkı vermektedir.</p>`,[
 B("Bu dijital çalışma biçiminin iş birliği ve erişim açısından avantajlarını yazınız.",7,"Uzmanlar uzaktan çalışır; kaynak geniş kitlelere ulaşır; zaman ve maliyet azalır.","Avantaj 1","Avantaj 2"),
 B("Dijital ortamda yayımlanan bir çevirinin güvenilirliğini test etmek için iki yöntem yazınız.",7,"Birden fazla uzmanla karşılaştırma; orijinal belgeyle kıyaslama; yayımlayan kurumu kontrol etme.","Yöntem 1","Yöntem 2")]),
Q("9.1.4","Dijitalleşme ve tarih",`<p>Bir öğrenci, tabletle ilgili bilgileri yapay zekâ sohbet aracına sorup cevabı ödevine kaynak göstermeden yazmıştır.</p>`,[
 B("Bu yaklaşımın tarih araştırması açısından iki sakıncasını yazınız.",7,"Doğruluğu kanıtlanmamış bilgi olabilir; kaynak gösterilmediği için bilimsel etik ihlali olur.","Sakınca 1","Sakınca 2"),
 B("Öğrenciye yapay zekâyı yardımcı araç olarak doğru kullanmak için iki öneri veriniz.",7,"Bilgiyi güvenilir kaynakla doğrulamak; kullanılan kaynakları belirtmek.","Öneri 1","Öneri 2")]),
Q("9.2.1","Tarım Devrimi",`${KY("Ekonomik faaliyetler","Yeterli yağış almayan Mezopotamya'da çiftçiler Dicle ve Fırat sularından kanallarla yararlanmış, hasat sonrası artan ürünün bir kısmını başka bölgelerden kereste ve taş getirerek takas etmişlerdir.")}`,[
 B("Tarım Devrimi'nin sulama ve üretim yöntemlerini nasıl geliştirdiğini açıklayınız.",7,"Düzenli üretim için kanallar açıldı, sulama teknikleri gelişti; verim arttı.","Sulamanın gelişmesi","Üretimin artması"),
 B("Artı ürünün ticarete etkisini iki yönden yazınız.",7,"Takas başladı, pazarlar kuruldu; kervan ticareti gelişti ve medeniyetler etkileşime girdi.","Ticaretin doğuşu","Etkileşim")]),
Q("9.2.1","Tarım Devrimi",`${MZ([{lon:32.83,lat:37.67,t:"Çatalhöyük",sd:"r",r:5,c:"#C2603B"}],{fill:{TUR:"#F4D58D"}})}<p>Çatalhöyük (Konya) yaklaşık MÖ 7100'de kurulmuştur. Evler birbirine bitişiktir, tahıl depoları ve hayvan kemikleri bulunmuştur.</p>`,[
 B("Bu bulguların hangi ekonomik faaliyetlere işaret ettiğini yazınız.",7,"Tahıl depoları tarıma; hayvan kemikleri hayvancılığa işaret eder.","Tarım","Hayvancılık"),
 B("Evlerin yan yana inşa edilmesinden toplumsal yaşama ilişkin ne çıkarırsınız?",7,"Topluluk hâlinde yaşam, iş birliği ve savunma gereksinimi vardır.","Topluluk yaşamı","Gerekçe")]),
Q("9.2.2","Yönetim ve ordu",`${KY("Sümerler","Ur, Uruk ve Lagaş gibi şehir devletleri ayrı krallar tarafından yönetilirdi.")}${KY("Akadlar","Sargon, şehirleri ordusuyla birleştirip başkenti Agade'den yönetti.")}`,[
 B("Sümerlerin siyasi örgütlenmesini ve ordu kullanımını açıklayınız.",7,"Bağımsız şehir devletleri; ordu kendi kentini korumak ve sınır anlaşmazlıklarını çözmek için kullanıldı.","Siyasi örgütlenme","Ordunun kullanımı"),
 B("Akad Devleti'nde merkezî yönetimin ordu kullanımına etkisini yazınız.",8,"Sargon sürekli ordu kurdu; seferlerle şehirleri bağladı, ham madde ve zenginlik elde etti.","Merkezî yönetim","Orduyla fetih/ganimet")]),
Q("9.2.3","Eski Çağ'da hukuk",`${KY("Ur-Nammu Kanunları (MÖ 2100 dolayları)","Bilinen en eski yazılı kanunlardan biridir. Bir kimse bir başkasının kemiğini kırarsa belirli miktar gümüş tazminat öder.")}`,[
 B("Bu kanunda uygulanan cezanın niteliğini yazınız (kısasa kısastan farkı).",7,"Bedensel ceza yerine para tazminatı uygulanır; zararı tazmin etmeye odaklanır.","Tazminat","Kısasla karşılaştırma"),
 B("Yazılı kanunların toplumsal düzene katkısını açıklayınız.",8,"Herkes aynı kurala tabi olur; keyfî karar azalır, güven ve huzur sağlanır.","Eşitlik/öngörülebilirlik","Düzen")])
]);
})();
(function(){"use strict";const {A,B,Q,PUSH,MZ,KY,BT}=window.YZX;
/* ===== S3 ===== 9.1.3, 9.1.4, 9.2.1×2, 9.2.2, 9.2.3×2 */
PUSH(3,"Bilgiyi Üretmek","Tarihsel bilginin üretimi ve Eski Çağ","Bir tarih kulübü, “Bir bilgi nasıl tarih bilgisine dönüşür?” sorusuna yanıt arıyor.",[
Q("9.1.3","Tarihsel bilginin üretimi",`<p>Bir araştırmacı şu adımları izlemiştir: (I) Araştırma sorusunu belirledi, (II) Kaynakları topladı, (III) Kaynakları inceleyip güvenilirliğini sınadı, (IV) Bulguları yorumlayarak bir sonuca vardı, (V) Çalışmasını kaynakçayla yayımladı.</p>`,[
 B("Bu adımları “tarihsel bilginin üretim süreci” sırasına göre adlandırınız (soru, kaynak toplama, eleştirel inceleme, yorum, sunum).",7,"I soru belirleme, II kaynak toplama, III eleştirel inceleme, IV yorumlama, V sunum/yayımlama.","I ve II doğru","III doğru","IV ve V doğru"),
 B("Kaynakların güvenilirliğinin sınanmasının neden gerekli olduğunu açıklayınız.",7,"Yanlış, tek yanlı veya sonradan değiştirilmiş kaynak sonuçları bozar; doğruluk için karşılaştırma yapılır.","Gerekçe","Sonuçla ilişkilendirme")]),
Q("9.1.4","Dijitalleşme ve tarih",`<p>Bir araştırmacı, 10 000 sikkenin bulunduğu yerleri bir coğrafi bilgi sistemiyle (CBS) haritalayarak ticaret yollarını belirlemiştir.</p>`,[
 B("Bu yöntemin geleneksel yönteme göre iki üstünlüğünü yazınız.",7,"Çok sayıda veri hızlı işlenir; görselleştirme ile bağlantılar kolay görülür.","Üstünlük 1","Üstünlük 2"),
 B("Dijital tarih yazıcılığının bu çalışmada nasıl kullanıldığını bir cümleyle özetleyiniz.",7,"Dijital veriyle büyük veri analizi ve haritalama yapıldı; yeni bir bilgi (ticaret yolları) ortaya konuldu.","Dijital araç","Elde edilen bilgi")]),
Q("9.2.1","Tarım Devrimi",`${MZ([{lon:38.92,lat:37.22,t:"Göbeklitepe",sd:"r",r:5,c:"#C2603B"},{lon:44.2,lat:36.6,t:"Cermo",sd:"r",r:4,c:"#8A6D4B"}],{fill:{TUR:"#F4D58D",IRQ:"#E9C46A"}})}<p>Yaklaşık MÖ 9500'de Göbeklitepe'de büyük dikili taşlardan oluşan yapılar yapılmıştır. Çevresinde yabani buğday izleri bulunmuştur.</p>`,[
 B("Bu bulgudan, toplulukların kalabalık biçimde bir araya gelip ortak yapılar kurmasının tarım ve yerleşmeyle ilişkisini yorumlayınız.",7,"Ortak çalışma ve beslenme güvencesi, yerleşik hayatın ve tarımın başlangıcına zemin hazırladı.","Kalabalık/ortak iş","Tarım ile ilişki"),
 B("Yabani buğdayın evcilleştirilmesinin insan topluluklarına iki yararını yazınız.",7,"Yiyecek üretimi kontrol altına alındı; yerleşme ve depolama başladı.","Yarar 1","Yarar 2")]),
Q("9.2.1","Tarım Devrimi",`<p>Tarım Devrimi sonrasında ilk köylerde “ekmek yapan, çömlek yapan, hayvan güden” gruplar ortaya çıkmıştır.</p>`,[
 B("Bu durumun toplumsal iş bölümüyle ilişkisini açıklayınız.",7,"Üretim arttıkça herkesin tarım yapması gerekmediği için uzmanlaşma gelişti.","Uzmanlaşma","İş bölümü"),
 B("İş bölümünün zanaat ve ticaretin gelişmesindeki rolünü yazınız.",7,"Zanaatkârlar ürün çeşitledi; ürünler pazarda satıldı ve takas edildi.","Zanaatın gelişmesi","Ticaretin gelişmesi")]),
Q("9.2.2","Yönetim ve ordu",`${KY("Hititler","Kral, hem başkomutan hem başrahipti. Üst düzey görevlilerden oluşan “pankuş” meclisi yönetimde söz sahibiydi. Ordu, demirden silah ve savaş arabalarıyla güçlüydü.")}`,[
 B("Hitit yönetiminde kralın yetkilerini ve pankuşun rolünü açıklayınız.",7,"Kral dinî, askerî ve siyasi başkandır; pankuş kralı denetler/danışmanlık yapar.","Kralın yetkileri","Pankuşun rolü"),
 B("Ordunun güçlü olmasının Hitit devleti için sonucunu yazınız.",7,"Komşu devletlere karşı üstünlük, topraklarını genişletme ve ticaret yollarını koruma.","Güvenlik","Genişleme")]),
Q("9.2.3","Eski Çağ'da hukuk",`${KY("Hitit hukuku","Hitit kanunları, suçlar için çoğu zaman tazminat ya da para cezası öngörür; ölüm cezası ise sınırlı durumlarda uygulanır.")}`,[
 B("Hitit hukukunun adalet anlayışını Hammurabi'nin kısasa kısas ilkesiyle karşılaştırınız.",8,"Hititlerde tazminat ağırlıklıdır; Hammurabi'de aynı zararı verme esastır.","Hitit anlayışı","Hammurabi anlayışı"),
 B("Hukuki düzenlemelerin ticaret ve toplumsal huzur üzerindeki etkisini yazınız.",7,"Mal güvenliği ve sözleşmeler korunur; çatışmalar mahkeme yoluyla çözülür.","Ticarete etki","Huzura etki")]),
Q("9.2.3","Eski Çağ'da hukuk",`${KY("Roma","MÖ 451–450'de halkın baskısıyla yazılan On İki Levha Kanunu, yasaların bilinmesini ve herkes için geçerli olmasını sağladı. Yasalar Roma Forumu'nda sergilendi.")}`,[
 B("Bu kanunun yazıya geçirilmesinin halk açısından önemini yazınız.",8,"Yasalar herkes tarafından öğrenilir; yönetici sınıfın keyfî yorumu sınırlanır.","Bilinirlik","Keyfîliğin azalması"),
 B("Hukukun toplumsal düzeni sağlamadaki rolünü Roma örneğiyle açıklayınız.",7,"Ortak kurallar çatışmaları azaltır, mülkiyet ve aile ilişkilerini düzenler, devlete güven sağlar.","Düzen sağlama","Roma örneğiyle destekleme")])
]);
/* ===== S4 ===== 9.1.1, 9.1.4×2, 9.2.1×2, 9.2.2×2, 9.2.3 */
PUSH(4,"Fırat Kıyısında","Nehir medeniyetleri ve tarih bilinci","Fırat kıyısındaki kazı alanını ziyaret eden öğrenciler, geçmişten bugüne bağlantı kuruyor.",[
Q("9.1.1","Tarih öğrenmenin faydaları",`<p>Bir öğrenci “Eski şehirlerin su kanalları bugünkü baraj ve sulama sistemlerine fikir verdi.” demiştir.</p>`,[
 B("Geçmiş deneyimlerin bugüne katkısını bu örnekle açıklayınız.",6,"Önceki toplumların teknik ve yönetim çözümleri bugünkü planlamada ders ve ilham olur.","Örnekle ilişkilendirme","Katkının açıklanması"),
 B("Tarih öğrenmenin “toplumsal hafıza”ya katkısını bir cümleyle yazınız.",6,"Ortak geçmiş bilinci toplumsal birlik ve kimlik oluşturur.","Toplumsal hafıza","Kimlik/birlik")]),
Q("9.1.4","Dijitalleşme ve tarih",`<p>Arkeologlar, havadan çekilen insansız hava aracı görüntüleriyle gömülü yapıların planını çıkarmıştır.</p>`,[
 B("Bu teknolojinin arkeolojik araştırmaya iki katkısını yazınız.",6,"Alanı zarar vermeden tarar; hızlı ve ayrıntılı plan üretir.","Katkı 1","Katkı 2"),
 B("Elde edilen görüntülerin tarihsel bilgiye dönüşebilmesi için yapılması gerekenleri yazınız.",6,"Kazı bulgularıyla karşılaştırma, uzman yorumu ve kaynak gösterme.","Doğrulama","Yorumlama")]),
Q("9.1.4","Dijitalleşme ve tarih",`<p>Bir sanal müze uygulaması, Mısır piramitlerinin içini sanal gerçeklikle gezdirmektedir.</p>`,[
 B("Sanal müzelerin tarih eğitimine iki katkısını yazınız.",6,"Uzak yerlere erişim; etkileşimli öğrenme.","Katkı 1","Katkı 2"),
 B("Sanal müzelerin gerçek müzenin yerini tam olarak tutamayacağını bir gerekçeyle açıklayınız.",6,"Eserin gerçek boyutu, dokusu ve atmosferi yaşanamaz.","Sınır","Gerekçe")]),
Q("9.2.1","Tarım Devrimi",`<p>Fırat kıyısında tahıl ekimi yapılan arazilerde çiftçiler su taşkınlarının zamanını tahmin etmeye çalışmıştır. Bu amaçla gök olaylarını gözlemlemişlerdir.</p>`,[
 B("Tarımın takvim, ölçü ve bilimsel gözlemlerin ortaya çıkmasındaki etkisini açıklayınız.",6,"Ekim-biçim zamanı için takvim geliştirildi; gök gözlemi ve matematik gelişti.","Takvim ihtiyacı","Bilimin doğuşu"),
 B("Bu gelişmelerin yazının ve kayıt tutmanın başlamasıyla ilişkisini yazınız.",6,"Ürün ve vergi kayıtları için yazı kullanıldı (MÖ 3200 dolayı çivi yazısı).","Kayıt ihtiyacı","Yazının doğuşu")]),
Q("9.2.1","Tarım Devrimi",`${BT(["Dönem","Beslenme","Yerleşme"],[["Paleolitik","Avcılık-toplayıcılık","Mevsimlik göçebe"],["Neolitik","Tarım ve hayvancılık","Köy, şehir"]])}`,[
 B("Tablodaki değişimin iki nedenini yazınız.",6,"Besin üretimi kontrol altına alındı; yerleşme tarım alanlarına bağlandı.","Neden 1","Neden 2"),
 B("Neolitik dönemde ortaya çıkan iki yeni toplumsal özellik yazınız.",6,"Özel mülkiyet ve sınıflaşma; yöneticilerin ortaya çıkması.","Özellik 1","Özellik 2")]),
Q("9.2.2","Yönetim ve ordu",`${KY("Pers","Pers İmparatorluğu eyaletlere (satraplık) bölünmüş, kral adına satraplar yönetmiş, Kral Yolu ile haberleşme sağlanmıştır.")}`,[
 B("Satraplık sisteminin geniş toprakları yönetmeyi nasıl kolaylaştırdığını yazınız.",6,"Her eyalette merkez adına bir yönetici bulunur; vergi toplanır, düzen sağlanır.","Eyalet yapısı","Merkezî denetim"),
 B("Kral Yolu'nun yönetim ve ordu açısından önemini yazınız.",6,"Haber ve ordu hızlı ulaşır; denetim ve ticaret kolaylaşır.","Haberleşme/yönetim","Ordu hareketi")]),
Q("9.2.2","Yönetim ve ordu",`${KY("Asya Hunları","Hükümdara “Tanhu” denirdi; devlet “il” olarak adlandırılırdı. Ordu onlu sisteme göre örgütlenmiş, Mete Han döneminde orduda sıkı düzen kurulmuştur.")}`,[
 B("Hun devletinde yönetimin dayandığı anlayışı (kut, il, kurultay) iki unsurla açıklayınız.",7,"Yönetme yetkisi Tanrı'dan gelir (kut); önemli kararlar kurultayda alınır.","Kut anlayışı","Kurultay/il"),
 B("Onlu sisteme dayalı ordunun avantajını yazınız.",7,"Komuta kolaylaşır, disiplin ve hızlı hareket sağlanır; göçebe yaşamla uyumludur.","Düzen/komuta","Hareket kabiliyeti")]),
Q("9.2.3","Eski Çağ'da hukuk",`${KY("Töre","Eski Türklerde yazısız kurallar bütününe töre denirdi. Hükümdar bile töreye uymak zorundaydı.")}`,[
 B("Törenin toplumsal düzeni sağlamadaki rolünü yazınız.",7,"Herkes kurallara uyar, olaylar töreyle çözülür; adalet ve düzen devam eder.","Düzen sağlama","Hükümdarın uyması"),
 B("Yazılı kanunlarla töre arasındaki bir benzerlik ve bir farkı yazınız.",7,"Benzerlik: toplumsal düzeni sağlarlar. Fark: töre sözlü gelenek, kanun yazılıdır.","Benzerlik","Fark")])
]);
})();
(function(){"use strict";const {A,B,Q,PUSH,MZ,KY,BT}=window.YZX;
/* ===== S5 ===== 9.1.2, 9.2.1, 9.2.2, 9.2.3×2 (5×20) */
PUSH(5,"Kervan Yolunda","Kaynaklar, ticaret ve hukuk","Bir ticaret kervanının izini süren öğrenciler, kaynakları ve dönemin kurallarını inceliyor.",[
Q("9.1.2","Tarihin doğası ve kaynaklar",`${BT(["Kaynak","Açıklama"],[["Kitabe","Taş üzerine yazılmış resmî metin"],["Sikke","Dönemin parası"],["Seyyah notları","Gezginin kendi gözlemleri"],["Ders kitabı","Sonradan yazılmış özet"]])}`,[
 B("Kaynakları yazılı ve maddi kaynak olarak sınıflandırınız.",10,"Yazılı: kitabe, seyyah notları, ders kitabı; maddi: sikke.","Yazılı kaynaklar","Maddi kaynak"),
 B("Seyyah notlarını kullanırken tarihçinin dikkat etmesi gereken iki noktayı yazınız.",10,"Yazarın görüşü öznel olabilir; başka kaynaklarla karşılaştırmak gerekir.","Öznellik","Karşılaştırma")]),
Q("9.2.1","Tarım Devrimi",`${MZ([{lon:44.4,lat:32.5,t:"Babil",sd:"r",r:5,c:"#2E7A52"},{lon:31.25,lat:29.85,t:"Memphis",sd:"r",r:5,c:"#2E7A52"},{lon:34.6,lat:40.0,t:"Hattuşa",sd:"r",r:5,c:"#2E7A52"}],{lines:[{p:[[44.4,32.5],[40,35],[36,36.5],[34.6,40]],c:"#C2603B",d:"6 4"},{p:[[44.4,32.5],[38,31],[31.25,29.85]],c:"#C2603B",d:"6 4"}]})}<p>Haritada ticaret yolları kesikli çizgiyle gösterilmiştir. Mezopotamya'dan Mısır ve Anadolu'ya tahıl, kumaş ve maden taşınmıştır.</p>`,[
 B("Tarım Devrimi'nin ticaret yollarının doğuşuna etkisini açıklayınız.",10,"Artı ürün pazarlanmak istendi, bölgeler arası takas başladı; ham madde ihtiyacı yolları oluşturdu.","Artı ürün","Bölgeler arası ticaret"),
 B("Ticaretin medeniyetlere iki katkısını yazınız.",10,"Kültürel etkileşim, yazı ve ölçü sistemlerinin yayılması, şehirlerin zenginleşmesi.","Katkı 1","Katkı 2")]),
Q("9.2.2","Yönetim ve ordu",`${KY("Sümer ve Akad","Sümer kentleri tarım arazisi ve su kaynakları yüzünden anlaşmazlığa düşer, ordularını savunma ve sınır koruma için kullanırdı. Akad hükümdarı Sargon ise ordusunu seferlerde ve ham madde elde etmek için kullandı.")}`,[
 B("Sümerler ve Akadların ordu kullanım amaçlarını karşılaştırınız.",10,"Sümer: savunma ve kentler arası çatışma; Akad: fetih, merkezî devlet, ham madde.","Sümer amaçları","Akad amaçları"),
 B("Bu farkın siyasi örgütlenmedeki nedenini yazınız.",10,"Sümer şehir devletleri bağımsızdı; Akad devleti merkezî ve geniş bir imparatorluktu.","Şehir devleti yapısı","Merkezî imparatorluk")]),
Q("9.2.3","Eski Çağ'da hukuk",`${KY("Hammurabi","“Bir tüccar yük kervanını koruyamazsa kaybı kendisi öder. Hırsızlık yapan, çaldığının birkaç katını öder.” (Kanun maddelerinin sadeleştirilmiş özeti)")}`,[
 B("Bu maddelerden ticaretin hukuk tarafından korunduğunu gösteren ifadeyi bulup yorumlayınız.",10,"Kayıp sorumluluğu ve hırsızlık cezası ticareti ve mülkiyeti güvence altına alır.","İfadeyi bulur","Yorumlar"),
 B("Bu kuralların adalet ve düzene katkısını yazınız.",10,"Sorumluluk belirlenir, mağdurun zararı karşılanır; güven ortamı oluşur.","Adalet","Düzen")]),
Q("9.2.3","Eski Çağ'da hukuk",`${KY("Mısır","Mısır'da adalet tanrıçası Maat doğruluğu ve düzeni simgelerdi. Vezir mahkemeleri yönetir, halk dilekçelerini sunardı.")}`,[
 B("Mısır'da hukukun dinî ve siyasi yönünü açıklayınız.",10,"Hukuk Maat anlayışıyla dinî temellidir; firavun ve vezir adaleti uygular.","Dinî yön","Siyasi yön"),
 B("Hukukun toplumsal düzeni sağlamadaki rolünü Mısır örneğiyle yorumlayınız.",10,"Halk dilekçeyle hakkını arar; kurallar toplumun huzurunu sağlar.","Başvuru yolu","Düzen")])
]);
/* ===== S6 ===== 9.1.3, 9.1.4×2, 9.2.1×3, 9.2.2×3, 9.2.3×2 (11 soru; 10×9 + 10) */
const S=(k,b,c,s,o,...l)=>Q(k,b,c,[B(s,9,o,...l)]);
PUSH(6,"Eski Çağ Laboratuvarı","Karma tarama: bilgi üretimi, dijital tarih, ilk medeniyetler","Bu senaryo, ünitenin tüm kazanımlarını tek bir laboratuvar çalışmasında bir araya getirir.",[
S("9.1.3","Tarihsel bilginin üretimi",`<p>Bir tarihçi, ilk yazının nasıl doğduğunu araştırırken kil tabletleri inceler, aynı dönemin başka tabletleriyle karşılaştırır ve sonucunu kaynakçayla yazar.</p>`,"Tarihsel bilginin üretim sürecindeki üç aşamayı bu örnekten yola çıkarak yazınız.","Soru/kaynak toplama, eleştirel inceleme (karşılaştırma), yorum ve kaynakçalı sunum.","Kaynak toplama","Karşılaştırma ve inceleme","Yorum/kaynakça"),
S("9.1.4","Dijitalleşme ve tarih",`<p>Dijital arşivde yüzbinlerce belge anahtar kelimeyle taranabilmektedir.</p>`,"Bu özelliğin tarih araştırmasına üç katkısını yazınız.","Hızlı arama, büyük veriyi çözümleme, kaynağa kolay erişim.","Katkı 1","Katkı 2","Katkı 3"),
S("9.1.4","Dijitalleşme ve tarih",`<p>Sosyal medyada paylaşılan bir “tarihî fotoğrafın” sahte olduğu anlaşılmıştır.</p>`,"Dijital ortamdaki tarihsel içeriğin doğruluğunu sınamak için üç yol yazınız.","Orijinal kaynağa ulaşmak, güvenilir kurumlarla kıyaslamak, tarih/yer bilgisini doğrulamak.","Yol 1","Yol 2","Yol 3"),
S("9.2.1","Tarım Devrimi",`<p>Tarım Devrimi sonrası yerleşik hayata geçen topluluklarda evler, depolar ve sulama kanalları yapılmıştır.</p>`,"Yerleşik hayata geçişin üç sonucunu yazınız.","Köy ve şehirler, mülkiyet, artı ürün, iş bölümü.","Sonuç 1","Sonuç 2","Sonuç 3"),
S("9.2.1","Tarım Devrimi",`<p>Bir öğrenci Neolitik köy canlandırması hazırlamaktadır; çiftçi, çömlekçi ve hayvan güdücü rolleri belirlemiştir.</p>`,"Bu rollerin hangi toplumsal ve ekonomik gelişmelerden doğduğunu açıklayınız (üç ifade).","Artı ürün, iş bölümü ve uzmanlaşma; ticaretin başlaması.","Artı ürün","İş bölümü","Ticaret/uzmanlaşma"),
S("9.2.1","Tarım Devrimi",`${MZ([{lon:44.0,lat:34.0,t:"Mezopotamya",sd:"r",r:5,c:"#B8860B"}],{fill:{IRQ:"#E9C46A",SYR:"#F4D58D"}})}<p>Dicle ve Fırat arasındaki alüvyonlu topraklarda tarım ilk kez yaygınlaşmıştır.</p>`,"Coğrafi koşulların (nehir, verimli toprak, iklim) tarımın başlamasına etkisini üç yönden yazınız.","Su kaynağı, verimli alüvyon, yabani buğday gibi bitkilerin bulunması.","Nehir/su","Toprak","Bitki/iklim"),
S("9.2.2","Yönetim ve ordu",`${KY("Mısır ve Sümer","Mısır'da firavun tek merkezden yönetirken Sümer'de her şehir kendi hükümdarı tarafından yönetiliyordu.")}`,"İki medeniyetin yönetim biçimindeki iki farkı ve bir benzerliği yazınız.","Fark: tek merkez / şehir devletleri; benzerlik: hükümdar hem dinî hem siyasi lider.","Fark 1","Fark 2","Benzerlik"),
S("9.2.2","Yönetim ve ordu",`${KY("Hititler","Kral başkomutandı; ordu piyade ve savaş arabalarından oluşurdu.")}`,"Orduyu yönetimle ilişkilendirerek ordunun üç işlevini yazınız.","Savunma, genişleme, düzeni koruma.","İşlev 1","İşlev 2","İşlev 3"),
S("9.2.2","Yönetim ve ordu",`${KY("Persler","Satrapların yönettiği eyaletlerde merkezden gönderilen müfettişler denetim yapar, Kral Yolu ile ordu hızlıca hareket ederdi.")}`,"Pers yönetiminin üç özelliğini yazınız.","Satraplık, müfettiş denetimi, Kral Yolu.","Özellik 1","Özellik 2","Özellik 3"),
S("9.2.3","Eski Çağ'da hukuk",`${KY("Hammurabi","Hammurabi Kanunları 282 maddeden oluşur; suçun cinsine göre cezalar belirlenmiş, sosyal sınıflara göre farklı cezalar uygulanmıştır.")}`,"Bu kanunun toplumsal düzene üç katkısını yazınız.","Suç-ceza belirlenir, mahkeme düzeni oluşur, keyfî uygulama azalır.","Katkı 1","Katkı 2","Katkı 3"),
Q("9.2.3","Eski Çağ'da hukuk",`<p>Eski Türklerde töre, Romalılarda On İki Levha, Mezopotamya'da Ur-Nammu ve Hammurabi hukuku görülür.</p>`,[
 B("Bu hukuk kaynaklarında ortak olan iki amacı yazınız.",5,"Toplumsal düzeni korumak, adaleti sağlamak.","Amaç 1","Amaç 2"),
 B("Yazılı ve yazısız hukuk arasındaki farkı bir örnekle açıklayınız.",5,"Yazılı: Hammurabi, On İki Levha; yazısız: töre.","Örnek","Fark")])
]);
})();
