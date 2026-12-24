(function(){"use strict";
const {BT}=window.YZH;
const LST=[];const CFG={ders:"FELSEFE",kisa:"Felsefe",sinif:10,kod:"FEL.10",sure:40};
(window.YZSET=window.YZSET||[]).push({cfg:CFG,list:LST});
const sum=a=>a.reduce((x,y)=>x+y.p,0);
const KR=(p,...l)=>{const n=l.length,b=Math.floor(p/n);return l.map((t,i)=>[t,i<n-1?b:p-b*(n-1)])};
const A=(s,p,o,...l)=>({s,p,kr:KR(p,...l),o});
const U=(k,b,c,p,a)=>{const x=Math.round(p/3),y=Math.round(p/3),z=p-x-y,P=[x,y,z];const al=a.map((t,i)=>A(t[0],P[i],t[1],...t.slice(2)));return{k:"FEL."+k,b,c,p:sum(al),a:al}};
const RENK=["#2A7F9E","#7A5BA8","#2E7A52","#C2603B","#B8860B","#C0506B"];
const PUSH=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI 10",baslik,s);q.forEach(x=>x.a.forEach(y=>{const t=y.kr.reduce((u,v)=>u+v[1],0);if(t!==y.p)console.error("KRITER HATASI 10",baslik,x.k,y.s)}));LST.push({id:"f10_"+i,no:i,baslik,tema,renk:RENK[i-1],giris,q})};
const R=t=>`<div style="border-left:4px solid #7A5BA8;background:rgba(122,91,168,.09);padding:8px 10px;border-radius:6px;margin:6px 0">${t}</div>`;
window.YZF={U,PUSH,BT,R};
})();
(function(){"use strict";const {U,BT,R}=window.YZF;const F=window.YZF;
F.A11=[ /* 1.1 */
p=>U("10.1.1","Felsefenin doğuşu",`${R("Milet'te yaşayan Thales (M.Ö. 6. yy), doğa olaylarını tanrıların istekleriyle değil, doğada aranan bir ilk neden (arkhe) ile açıklamaya çalışmış ve \"her şeyin ilk maddesi sudur\" demiştir.")}`,p,[
 ["Thales'in açıklamasını mitolojik açıklamadan ayıran özelliği yazınız.","Doğa olaylarını tanrısal iradeye değil, akıl yürütmeyle doğada aranan nedenlere bağlaması.","Mitolojik açıklama","Akla dayalı açıklama"],
 ["Felsefenin Antik Yunan'da doğmasına katkıda bulunan iki koşulu yazınız.","Ticaret ve kültürel etkileşim, özgür yurttaşların tartışma ortamı, boş zaman.","Birinci koşul","İkinci koşul"],
 ["\"Arkhe\" kavramının felsefi sorgulamadaki yerini yazınız.","Varlığın temel kaynağını arama sorusudur; ilk felsefi sorulardandır.","Kavramın anlamı","Sorgulamadaki yeri"]]),
p=>U("10.1.1","Felsefenin tarihsel gelişimi",`${BT(["Dönem","Öne çıkan sorun"],[["Antik Çağ","Varlığın ilk nedeni"],["Orta Çağ","İnanç–akıl ilişkisi"],["Aydınlanma","Aklın ve bilginin sınırları"]])}`,p,[
 ["Her dönemde felsefenin farklı konulara yönelmesinin temel nedenini yazınız.","Toplumsal, kültürel ve bilimsel koşulların değişmesiyle insanın karşılaştığı sorunların değişmesi.","Neden","Dönemle ilişkilendirme"],
 ["Orta Çağ'da inanç–akıl tartışmasının ortaya çıkma nedenini yazınız.","Dinî kurumların yaşamın her alanında belirleyici olması.","Neden","Tartışmanın konusu"],
 ["Aydınlanma Dönemi'nde bilginin ön plana çıkmasına yol açan iki gelişmeyi yazınız.","Matbaanın yaygınlaşması, deneysel buluşlar, geleneksel otoritenin sorgulanması.","İki gelişme","Etkisi"]]),
p=>U("10.1.1","Felsefe sözcüğü ve anlamı",`${R("Pythagoras, kendisine \"bilge\" denmesine karşılık \"ben ancak bilgeliği sevenim\" demiştir. Bu söz felsefenin adının kaynağıdır.")}`,p,[
 ["Felsefe sözcüğünün (philosophia) anlamını yazınız.","Bilgeliği (bilgiyi) sevme, arama.","Sözcüğün anlamı","Yorum"],
 ["Felsefenin bilgeliği \"sahip olmak\" değil \"aramak\" olarak görmesinin sonucunu yazınız.","Felsefe sürekli sorgulayan, sonuçları kesin kabul etmeyen bir etkinliktir.","Arama","Sorgulayıcı tutum"],
 ["Felsefi tutumları (merak, sorgulama, gerekçelendirme) örneklerle açıklayınız.","Merak: 'Evren neden var?'; sorgulama: kabulleri sınama; gerekçelendirme: düşünceyi nedenlerle savunma.","Üç tutumdan ikisi","Örnek"]])
];
F.A12=[ /* 1.2 */
p=>U("10.1.2","Felsefi sorunun özellikleri",`${BT(["Soru","Sorun türü"],[["Güzellik nedir?","?"],["Suyun kaynama noktası kaçtır?","?"],["Doğru olan nasıl bilinir?","?"]])}`,p,[
 ["Tablodaki soruların hangilerinin felsefi, hangilerinin bilimsel olduğunu yazınız.","Güzellik nedir?, Doğru nasıl bilinir?: felsefi. Kaynama noktası: bilimsel.","Felsefi sorular","Bilimsel soru"],
 ["Felsefi sorunun üç temel özelliğini yazınız.","Evrensel, eleştirel ve sorgulayıcı, kesin tek cevabı olmayan/akılcı.","İki özellik","Üçüncü özellik"],
 ["Felsefi soruların neden kesin ve tek bir cevabının olmadığını açıklayınız.","Farklı bakış açıları ve gerekçeler olabilir; felsefe cevaplardan çok sorgulamayı önemser.","Birden çok bakış","Sorgulama"]]),
p=>U("10.1.2","Felsefe ve bilim",`${R("Bilim gözlem ve deneyle olguları açıklar. Felsefe ise bilimin varsayımlarını, yöntemini ve sınırlarını da sorgular.")}`,p,[
 ["Felsefe ile bilimin yöntem farkını yazınız.","Bilim gözlem/deney yapar; felsefe akıl yürütme ve sorgulama ile çalışır.","Bilim","Felsefe"],
 ["Felsefenin bilimle ilişkisine bir örnek veriniz.","Bilimin 'doğa yasası' kavramını ve nedensellik varsayımını felsefe sorgular.","Örnek","İlişki"],
 ["Bilimin gelişmesinde felsefenin katkısını yazınız.","Yeni sorular ve eleştirel bakış sağlar, kavramları açıklığa kavuşturur.","Katkı","Gerekçe"]]),
p=>U("10.1.2","Felsefenin işlevleri",`${R("Bir sınıf, 'Her yeni teknoloji yararlı mıdır?' sorusunu tartışmaktadır. Öğrenciler görüşlerini gerekçeleriyle savunmakta ve karşı görüşleri dinlemektedir.")}`,p,[
 ["Bu tartışmanın bireye kazandıracağı iki felsefi beceriyi yazınız.","Eleştirel düşünme ve gerekçelendirme; karşı görüşü anlama.","Birinci","İkinci"],
 ["Felsefenin toplum için işlevini yazınız.","Önyargıları sorgulayarak hoşgörü ve çoğulculuğu geliştirir, ortak sorunlara akılcı çözüm arar.","İşlev","Örnek/gerekçe"],
 ["Tartışmada kullanılan 'gerekçelendirme'nin neden önemli olduğunu yazınız.","Görüşü keyfî olmaktan çıkarır ve başkalarıyla akılcı iletişimi sağlar.","Önem","Gerekçe"]]),
p=>U("10.1.2","Felsefe ve diğer alanlar",`${BT(["Alan","Yöntem","Örnek konu"],[["Sanat","Duyguyu ifade","Güzellik"],["Din","İnanç ve vahiy","Tanrı'nın varlığı"],["Felsefe","Akıl yürütme","Güzellik, varlık"]])}`,p,[
 ["Felsefenin sanat ve dinden ayrılan yönünü yazınız.","Felsefe her şeyi akılla sorgular; sanat duyguyu ifade eder, din inanç ve vahye dayanır.","Sanatla fark","Dinle fark"],
 ["Felsefe ile sanatın ortak bir konusunu yazınız.","Güzellik; ikisi de güzel, anlam ve insan üzerine düşünür.","Ortak konu","Farklı yaklaşım"],
 ["Felsefenin diğer alanlarla ilişkisini neden önemli buluyorsunuz?","Alanlar birbirini besler; felsefe alanların kavram ve varsayımlarını sorgular.","İlişki","Önem"]]),
p=>U("10.1.2","Felsefi düşüncenin özellikleri",`${R("Sokrates, Atina'da insanlara sorular sorarak bildiklerini sandıkları şeyleri sorgulatırdı. \"Bildiğim tek şey hiçbir şey bilmediğimdir\" sözü ona atfedilir.")}`,p,[
 ["Sokrates'in yönteminde görülen felsefi tutumu yazınız.","Sorgulama ve bilgisizliğin farkında olma; eleştirel diyalog.","Sorgulama","Eleştirel diyalog"],
 ["Bu tutum bireye ne kazandırır?","Önyargıdan kurtulma ve düşüncelerini sınama alışkanlığı.","Kazanım","Gerekçe"],
 ["Felsefenin 'kuşkucu' olmasının anlamını yazınız.","Hazır kabulleri sorgular; kanıt ve gerekçe arar.","Anlam","Örnek"]])
];
})();
(function(){"use strict";const {U,BT,R}=window.YZF;const F=window.YZF;
F.A21=[
p=>U("10.2.1","Argüman: öncül ve sonuç",`${R("P1: Bütün canlılar ölümlüdür.<br>P2: Kedi bir canlıdır.<br>S: Kedi ölümlüdür.")}`,p,[
 ["Argümanın öncüllerini ve sonucunu göstererek argüman kavramını tanımlayınız.","Argüman, öncüllerden bir sonuca ulaşan akıl yürütmedir; P1 ve P2 öncül, S sonuçtur.","Öncül–sonuç ayrımı","Tanım"],
 ["Bu argümanın tümdengelimli olduğunu gerekçesiyle belirtiniz.","Genelden özele gider; öncüller doğruysa sonuç zorunlu olarak doğrudur.","Tür","Gerekçe"],
 ["Argümanı kendi cümlelerinizle farklı bir örnekle yeniden yazınız.","Öncül, öncül, sonuç yapısında mantıklı bir örnek.","Yapı","Tutarlılık"]]),
p=>U("10.2.1","Önerme ve doğruluk",`${BT(["Cümle","Önerme mi?"],[["Yarın hava güzel olacak.","?"],["Kapıyı kapatır mısın?","?"],["İstanbul Türkiye'dedir.","?"]])}`,p,[
 ["Tablodaki cümlelerden hangilerinin önerme olduğunu yazınız.","1. ve 3. cümle önerme; soru ve istek cümlesi değildir.","Doğru ayırma","Gerekçe"],
 ["Önermenin doğru ya da yanlış olabilen ifade olduğunu örnekle açıklayınız.","Doğruluk değeri taşır; örnek: 'İstanbul Türkiye'dedir.' doğrudur.","Tanım","Örnek"],
 ["Önerme olmayan bir cümleyi önermeye dönüştürünüz.","Örn: 'Kapı kapalıdır.'","Dönüşüm","Doğruluk değeri"]]),
p=>U("10.2.1","Geçerlilik ve doğruluk",`${R("P1: Bütün kuşlar uçar.<br>P2: Penguen bir kuştur.<br>S: Penguen uçar.")}`,p,[
 ["Argümanın geçerli olup olmadığını belirtiniz.","Biçim olarak geçerlidir; sonuç öncüllerden zorunlu çıkar.","Geçerlilik","Gerekçe"],
 ["Argümanın neden sağlam olmadığını yazınız.","P1 yanlıştır; geçerli ama öncüllerden biri yanlış olduğu için sağlam değildir.","Yanlış öncül","Sağlamlık kavramı"],
 ["Geçerlilik ile doğruluk arasındaki farkı açıklayınız.","Geçerlilik biçimle ilgilidir; doğruluk içerikle ilgilidir.","Geçerlilik","Doğruluk"]]),
p=>U("10.2.1","Mantık hataları",`${R("\"Bu ilacı doktor reklamda öneriyor, o hâlde en iyisi budur.\"")}`,p,[
 ["Bu ifadedeki akıl yürütme hatasını adlandırınız.","Otoriteye başvurma (yanlış otorite).","Hata adı","Gerekçe"],
 ["Bu tür argümanın neden ikna edici göründüğünü yazınız.","Uzman kişiye duyulan güven; kanıt yerine kişi öne çıkar.","Neden","Açıklama"],
 ["Aynı iddiayı doğru gerekçelendirmek için ne gerekir?","Bilimsel kanıt, karşılaştırma ve deney sonuçları.","Kanıt","Gerekçe"]]),
p=>U("10.2.1","Düşünme ve dil ilişkisi",`${R("Yabancı bir ülkede bir kavramı anlatacak sözcüğü bulamayan kişi, düşüncesini de açık ifade edemez.")}`,p,[
 ["Düşünme ile dil arasındaki ilişkiyi yazınız.","Düşünce dille ifade edilir ve dille biçimlenir; birbirini besler.","İlişki","Gerekçe"],
 ["Düşüncenin açık anlatılmasında kavramların önemini yazınız.","Kavramlar düşünceyi belirgin ve paylaşılabilir hâle getirir.","Önem","Örnek"],
 ["Kavram ile terim arasındaki farkı örnekle yazınız.","Kavram genel zihinsel tasarım; terim bilimsel/özel alandaki karşılığıdır.","Fark","Örnek"]]),
p=>U("10.2.1","İkna ve gerekçelendirme",`${R("İki öğrenci okulda telefon yasağını tartışıyor: Ali \"Yasak olmalı\", Zeynep \"Serbest olmalı\" diyor. İkisi de gerekçesini söylemiyor.")}`,p,[
 ["Tartışmanın neden verimsiz olduğunu argüman kavramıyla açıklayınız.","Gerekçe (öncül) yok; yalnız sonuç/iddia var.","Eksiklik","Kavram"],
 ["Ali için bir argüman yazınız.","Öncül–öncül–sonuç düzeninde, yasağı destekleyen gerekçeli argüman.","Öncüller","Sonuç"],
 ["Zeynep'in iddiasına karşı bir karşı argüman yazınız.","Dikkat dağıtma, sınıf düzeni vb. gerekçesiyle karşı görüş.","Karşı gerekçe","Tutarlılık"]])
];
F.A31=[
p=>U("10.3.1","Varlık felsefesinin konusu",`${R("\"Var olmak ne demektir? Gerçekten var olan nedir?\" Varlık felsefesi bu sorular üzerine düşünür.")}`,p,[
 ["Varlık felsefesinin (ontoloji) konusunu yazınız.","Varlığın ne olduğu, nasıl var olduğu ve varlığın temel yapısı.","Konu","Örnek soru"],
 ["Metindeki soruların felsefi sayılma nedenini yazınız.","Bilimsel deneyle kesin çözülemez, akıl yürütmeyle sorgulanır.","Neden","Gerekçe"],
 ["Varlık felsefesinin diğer felsefe alanlarından farkını yazınız.","Bilgi, değer değil; 'var olan nedir' sorusuna odaklanır.","Fark","Örnek"]]),
p=>U("10.3.1","Gerçeklik ve görünüş",`${R("Düz bir çubuk suya sokulunca kırık görünür. Ama elle çıkarınca düz olduğu görülür.")}`,p,[
 ["Metindeki durumun 'görünüş–gerçeklik' ayrımıyla ilişkisini yazınız.","Görünen (kırık) ile gerçekte olan (düz) farklı olabilir.","Ayrım","İlişki"],
 ["Duyularla algıladıklarımızın her zaman gerçeği yansıtıp yansıtmadığını tartışınız.","Duyular yanıltabilir; bu yüzden gerçekliği ölçmek için akıl ve gözlem gerekir.","Görüş","Gerekçe"],
 ["Platon'un mağara benzetmesinin bu ayrımla ilişkisini yazınız.","Mağaradaki gölgeler görünüş, dışarıdaki dünya gerçekliktir.","Benzetme","İlişki"]]),
p=>U("10.3.1","İdealizm ve materyalizm",`${BT(["Görüş","Temel iddia"],[["İdealizm","?"],["Materyalizm","?"]])}`,p,[
 ["Tablodaki boşlukları doldurarak iki görüşün temel iddiasını yazınız.","İdealizm: gerçeklik ruh/fikirdir; materyalizm: gerçeklik maddedir.","İdealizm","Materyalizm"],
 ["Bu iki görüşü 'zihin-madde' ilişkisi bakımından karşılaştırınız.","Biri zihni/fikri öncelerken diğeri maddeyi öncelendirir.","Karşılaştırma","Gerekçe"],
 ["Kendi gündelik hayatınızdan bir örnekle bir görüşü açıklayınız.","Örn: bir sanat eserinde fikrin mi malzemenin mi öncelikli olduğu tartışması.","Örnek","Açıklama"]]),
p=>U("10.3.1","Varlığın değişmesi",`${R("Herakleitos \"Aynı nehirde iki kez yıkanılmaz\" der. Parmenides ise değişimin bir yanılsama olduğunu savunur.")}`,p,[
 ["Herakleitos'un varlık anlayışını yazınız.","Her şey sürekli değişir; varlık oluş hâlindedir.","Görüş","Gerekçe"],
 ["Parmenides'in varlık anlayışını yazınız.","Varlık değişmez ve tektir; değişim duyuların yanılsamasıdır.","Görüş","Gerekçe"],
 ["Bu iki görüş arasında sorunun ne olduğunu yazınız.","Varlığın değişim mi, değişmezlik mi olduğu sorusu.","Sorun","Çelişki"]]),
p=>U("10.3.1","Varlığın niteliği",`${R("Bir kişi 'Her şey tek bir ilkeden oluşur' diyor; diğeri 'Evren çok sayıda farklı varlıktan oluşur' diyor.")}`,p,[
 ["Monizm ve plüralizmi kısaca tanımlayınız.","Monizm: tek ilke; plüralizm: çok sayıda ilke/varlık.","Monizm","Plüralizm"],
 ["Konuşmalardan hangisinin hangi görüşü yansıttığını yazınız.","1. kişi monizm, 2. kişi plüralizm.","Eşleştirme","Gerekçe"],
 ["Dualizmi bu görüşlerden ayıran özelliği yazınız.","İki temel ilke (örneğin ruh ve madde) kabul eder.","Dualizm","Fark"]]),
p=>U("10.3.1","Nedensellik ve belirlenimcilik",`${R("Bir cam, düşünce yere çarpınca kırılır. Her olayın bir nedeni olduğu düşünülür.")}`,p,[
 ["Nedensellik ilkesini örnekten yararlanarak açıklayınız.","Her olayın bir nedeni vardır; cam kırılma nedeni çarpmadır.","İlke","Örnek"],
 ["Belirlenimcilik (determinizm) anlayışını yazınız.","Her şey önceki nedenlerle zorunlu olarak belirlenir.","Anlayış","Gerekçe"],
 ["İnsan özgürlüğüyle ilişkilendiriniz.","Determinizm özgürlüğü sınırlar; özgür irade savunucuları buna karşı çıkar.","İlişki","Karşı görüş"]]),
p=>U("10.3.1","Zihin ve beden",`${R("Bir kişi üzüldüğünde midesi ağrıyor. Beden duygudan, duygu bedenden etkileniyor gibidir.")}`,p,[
 ["Metindeki durumun zihin–beden ilişkisine işaret ettiğini açıklayınız.","Zihinsel durum bedeni, beden de zihni etkiler.","İşaret","Açıklama"],
 ["Descartes'in dualizmini yazınız.","Zihin ve beden iki ayrı tözdür.","Görüş","Gerekçe"],
 ["Bu görüşe getirilebilecek bir eleştiri yazınız.","İki ayrı töz birbirini nasıl etkiler sorusu cevapsız kalır.","Eleştiri","Gerekçe"]]),
p=>U("10.3.1","Yapay zekâ ve varlık",`${R("Bir sohbet robotu insanlarla düşünüyormuş gibi konuşuyor. Bazıları onu 'bilinç sahibi' sayıyor.")}`,p,[
 ["Bilinç kavramının varlık felsefesindeki yerini yazınız.","Bilinçli varlığın ne olduğu varlık felsefesinin sorusudur.","Kavram","Yer"],
 ["Robotun 'var olma biçimi'nin insandan farkını tartışınız.","Biyolojik beden/deneyim yokluğu; programlanmış işlem.","Fark","Gerekçe"],
 ["Bu soruyu felsefi yapan unsuru yazınız.","Kesin deneysel cevabı olmayan, kavramsal tartışma gerektirmesi.","Unsur","Gerekçe"]])
];
F.A41=[
p=>U("10.4.1","Bilginin imkânı",`${R("Kuşkucu bir kişi \"Hiçbir şeyi kesin olarak bilemeyiz\" der.")}`,p,[
 ["Bu görüşün adını ve temel iddiasını yazınız.","Şüphecilik; kesin bilginin mümkün olmadığı iddiası.","Ad","İddia"],
 ["Bu görüşe karşı bir argüman yazınız.","Matematiksel ve bilimsel bilgiler kesinliğe yaklaşır; şüphe de bir bilgidir.","Argüman","Gerekçe"],
 ["Bilginin imkânı sorusunun önemini yazınız.","Bilgiye güvenip güvenemeyeceğimizi belirler.","Önem","Gerekçe"]]),
p=>U("10.4.1","Bilginin kaynağı",`${BT(["Görüş","Bilgi kaynağı"],[["Rasyonalizm","?"],["Empirizm","?"]])}`,p,[
 ["Tablodaki boşlukları doldurunuz.","Rasyonalizm: akıl; empirizm: deney/duyular.","Rasyonalizm","Empirizm"],
 ["Rasyonalist bir filozofun bir iddiasını yazınız.","Doğuştan fikirler ve aklın kesin bilgi sağlaması (Descartes).","İddia","Filozof"],
 ["Her iki görüşün birleştirilmesine bir örnek veriniz.","Bilimsel yöntem: gözlem ve akıl yürütme birlikte kullanılır.","Örnek","Gerekçe"]]),
p=>U("10.4.1","Doğru bilgi ve ölçütler",`${R("Bir iddiaya kanıt bulunamıyor ama herkes ona inanıyor.")}`,p,[
 ["Bu durumda iddianın doğruluğunun neden garanti olmadığını yazınız.","Çoğunluğun inancı kanıt yerine geçmez.","Neden","Gerekçe"],
 ["Bir bilginin doğruluğu için ölçüt örneği veriniz.","Tutarlılık, kanıt/uygunluk, işe yararlık.","Ölçüt","Örnek"],
 ["Bilgi ile inanç arasındaki farkı yazınız.","Bilgi gerekçelendirilmiş doğru inançtır; inanç kanıt gerektirmeyebilir.","Fark","Gerekçe"]]),
p=>U("10.4.1","Bilginin sınırları",`${R("Bilim insanları evrenin tamamını gözlemleyemez; varsayımlara başvurur.")}`,p,[
 ["Bilgimizin sınırlı olmasının bir nedenini yazınız.","Duyuların/araçların sınırlılığı ve zihinsel çerçeve.","Neden","Açıklama"],
 ["Bilimin varsayımlara dayanmasının sonucunu yazınız.","Bilimsel bilgi değişebilir ve test edilebilir.","Sonuç","Gerekçe"],
 ["Bilgi felsefesinin bu konuyla ilgili sorusunu yazınız.","Bilginin sınırı nerede başlar ve biter?","Soru","Gerekçe"]])
];
})();
(function(){"use strict";const {U,R}=window.YZF;const F=window.YZF;
const X=(kod,ad,metin,subs)=>p=>U(kod,ad,R(metin),p,subs);
F.A21.push(
X("10.2.1","Tümevarım","Ali, gördüğü beş kuşun da kanatlı olduğunu fark etmiş ve \"bütün kuşlar kanatlıdır\" sonucuna varmıştır.",[
 ["Ali'nin akıl yürütmesinin türünü yazınız.","Tümevarım; tek tek gözlemlerden genel sonuca gider.","Tür","Gerekçe"],
 ["Bu akıl yürütmenin sonucunun neden kesin olmadığını yazınız.","Gözlemlenmeyen bir karşıt örnek çıkabilir.","Neden","Açıklama"],
 ["Tümevarımın bilimde nasıl kullanıldığını yazınız.","Gözlem ve deneylerden genel yasa ve hipotezler çıkarılır.","Kullanım","Örnek"]]),
X("10.2.1","Kıyas","P1: Bütün filozoflar düşünürdür. P2: Sokrates bir filozoftur. S: Sokrates düşünürdür.",[
 ["Bu argümanın geçerli olduğunu gerekçesiyle yazınız.","Öncüller doğruysa sonuç zorunlu olarak doğrudur; çıkarım biçimi tutarlıdır.","Geçerlilik","Gerekçe"],
 ["Geçerli bir argümanın her zaman doğru sonuç vermeyeceği durumu yazınız.","Öncüllerden biri yanlışsa sonuç yanlış olabilir.","Durum","Gerekçe"],
 ["Mantıkta tutarlılığın önemini yazınız.","Düşüncelerin birbiriyle çelişmemesini sağlar ve ikna gücünü artırır.","Önem","Gerekçe"]]),
X("10.2.1","Çelişkisizlik ve özdeşlik","\"Bu masa hem yuvarlaktır hem yuvarlak değildir.\" cümlesi, aynı anda ve aynı bakımdan düşünüldüğünde kabul edilemez.",[
 ["Bu cümlenin hangi mantık ilkesiyle çeliştiğini yazınız.","Çelişmezlik ilkesiyle.","İlke","Gerekçe"],
 ["Özdeşlik ilkesini kısaca açıklayınız.","Bir şey kendisine eşittir; A, A'dır.","İlke","Açıklama"],
 ["Üçüncü halin imkânsızlığı ilkesini yazınız.","Bir önerme ya doğrudur ya yanlıştır; üçüncü bir durum yoktur.","İlke","Açıklama"]]));
F.A31.push(
X("10.3.1","Varlık: Sokrates öncesi","Herakleitos \"Aynı ırmakta iki kez yıkanılmaz\" derken, Parmenides değişimin yanılsama olduğunu savunmuştur.",[
 ["İki filozofun varlık anlayışındaki farkı yazınız.","Herakleitos değişimi, Parmenides değişmezliği savunur.","Herakleitos","Parmenides"],
 ["Herakleitos'un sözünün anlamını yazınız.","Her şey sürekli akış hâlindedir; ırmak ve insan sürekli değişir.","Anlam","Gerekçe"],
 ["Varlığın değişip değişmediği sorusunun felsefedeki yerini yazınız.","Varlık felsefesinin (ontolojinin) temel sorunlarındandır.","Soru","Alan"]]),
X("10.3.1","Töz ve araz","Bir elmanın rengi, tadı ve biçimi değişse de \"elma\" olmaya devam eder.",[
 ["Değişen özellikler ile değişmeyen taşıyıcıyı ayırarak yazınız.","Renk ve tat değişir (araz); elmayı taşıyan öz (töz) değişmez.","Araz","Töz"],
 ["Varlığın özü ile görünüşünün ayrımını yazınız.","Öz kalıcı olandır; görünüş duyularımıza yansıyandır.","Öz","Görünüş"],
 ["Bu ayrımın bilgi felsefesine bir yansımasını yazınız.","Duyularla görünüşe ulaşırız; özü bilmek ise tartışmalıdır.","Yansıma","Gerekçe"]]),
X("10.3.1","Varlık: Tek madde, çok madde","Thales su, Anaksimenes hava, Empedokles dört kök (toprak, su, hava, ateş) ilkesini ileri sürmüştür.",[
 ["Monizm ve plüralizm kavramlarını bu örneklerle eşleştiriniz.","Thales ve Anaksimenes tek ilkeyi (monizm), Empedokles çok ilkeyi (plüralizm) savunur.","Monizm","Plüralizm"],
 ["Arkhe araştırmasının amacını yazınız.","Varlığın temel kaynağını bulmak.","Amaç","Açıklama"],
 ["Bu görüşlerin ortak yönünü yazınız.","Hepsi doğayı mitolojiden bağımsız, akılla açıklamaya çalışır.","Ortak yön","Gerekçe"]]),
X("10.3.1","Özgürlük ve belirlenimcilik","Bir öğrenci sınava hazırlanmayı seçmiş, ancak çevresinin ve geçmişinin bu seçimi etkilediğini fark etmiştir.",[
 ["Belirlenimci görüşün bu duruma bakışını yazınız.","Olaylar nedenlere bağlıdır; seçimler de önceki koşullarca belirlenir.","Görüş","Gerekçe"],
 ["Özgür iradeci görüşün bu duruma bakışını yazınız.","İnsan koşullara rağmen seçim yapabilir ve sorumludur.","Görüş","Gerekçe"],
 ["Sorumluluk kavramının hangi görüşte daha çok vurgulandığını yazınız.","Özgür iradeci görüşte; seçimin kişiye ait olması sorumluluğu doğurur.","Görüş","Gerekçe"]]),
X("10.3.1","Maddeci ve ruhçu görüş","Bazı filozoflar her şeyin maddeden, bazıları ise ruh ve düşünceden oluştuğunu savunur.",[
 ["Materyalizm ile idealizmi karşılaştırınız.","Materyalizm maddeyi, idealizm ruhu/fikri temel alır.","Materyalizm","İdealizm"],
 ["Zihin olaylarının bu iki görüşte nasıl açıklandığını yazınız.","Materyalizmde beyin faaliyeti; idealizmde bağımsız ruhsal öz olarak.","Materyalizm","İdealizm"],
 ["Bu tartışmanın felsefedeki yerini yazınız.","Varlığın doğası sorusuna verilen temel cevaplardandır.","Yer","Gerekçe"]]),
X("10.3.1","Sanal gerçeklik ve varlık","Sanal gerçeklik gözlüğüyle gerçekmiş gibi görünen bir ortamda gezinen kişi, gördüklerinin gerçek olmadığını bilmektedir.",[
 ["Gerçeklik ile görünüş ayrımını bu örnekle açıklayınız.","Görünen ortam gerçek değildir; algı gerçekliği yansıtmayabilir.","Gerçeklik","Görünüş"],
 ["Bu durumun varlık sorusuyla ilgisini yazınız.","Neyin gerçekten var olduğunu ölçütle belirleme sorununu doğurur.","İlgi","Gerekçe"],
 ["Duyularla edinilen bilginin sınırını yazınız.","Duyular yanıltabilir; bu yüzden bilgi sorgulanmalıdır.","Sınır","Gerekçe"]]));
})();
(function(){"use strict";const F=window.YZF;
const pts=n=>{const b=Math.floor(100/n),r=100-b*n;return Array.from({length:n},(_,i)=>b+(i>=n-r?1:0))};
// senaryo: [ders çıktısı sayıları] bankadan sırayla
const S=[
 {b:"Felsefenin Doğası, Mantık ve Varlık",t:"1.1×1, 1.2×2, 2.1×2, 3.1×3",l:[["A11",0],["A12",0],["A12",1],["A21",0],["A21",1],["A31",0],["A31",1],["A31",2]]},
 {b:"Felsefe, Mantık, Varlık ve Bilgi",t:"1.1, 1.2, 2.1, 3.1×3, 4.1",l:[["A11",1],["A12",2],["A21",2],["A31",3],["A31",4],["A31",5],["A41",0]]},
 {b:"Felsefenin İşlevi, Mantık, Varlık ve Bilgi",t:"1.2, 2.1, 3.1×3, 4.1",l:[["A12",3],["A21",3],["A31",6],["A31",7],["A31",0],["A41",1]]},
 {b:"Felsefenin Anlamı, Mantık, Varlık ve Bilgi",t:"1.1, 2.1×2, 3.1×2, 4.1",l:[["A11",2],["A21",4],["A21",5],["A31",1],["A31",2],["A41",2]]},
 {b:"Felsefenin Özellikleri, Mantık ve Varlık",t:"1.2, 2.1×2, 3.1×2",l:[["A12",4],["A21",1],["A21",0],["A31",4],["A31",5]]},
 {b:"Mantık, Varlık ve Bilgi",t:"2.1, 3.1, 4.1",l:[["A21",2],["A31",6],["A41",3]]}
];
const USED={};
S.forEach((s,i)=>{const P=pts(s.l.length);const q=s.l.map(([bk,k],j)=>{const u=(USED[bk]=USED[bk]||0);USED[bk]=u+1;if(u>=F[bk].length)console.error('VARYANT YETMIYOR',bk);return F[bk][u%F[bk].length](P[j])});q.forEach((x,j)=>x.n=j+1);
 F.PUSH(i+1,"Senaryo "+(i+1),s.b,"10. sınıf Felsefe · "+s.l.length+" soru · Ders çıktıları: "+s.t+".",q)});
})();
