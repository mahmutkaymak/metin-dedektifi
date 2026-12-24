(function(){"use strict";
const {BT}=window.YZH;
const LST=[];const CFG={ders:"FELSEFE",kisa:"Felsefe",sinif:11,kod:"FEL.11",sure:40};
(window.YZSET=window.YZSET||[]).push({cfg:CFG,list:LST});
const sum=a=>a.reduce((x,y)=>x+y.p,0);
const KR=(p,...l)=>{const n=l.length,b=Math.floor(p/n);return l.map((t,i)=>[t,i<n-1?b:p-b*(n-1)])};
const dist=(t,n)=>Array.from({length:n},(_,i)=>Math.floor(t/n)+(i<t%n?1:0));const pts=n=>dist(100,n);
const RENK=["#2A7F9E","#7A5BA8","#2E7A52","#C2603B","#B8860B","#C0506B"];
const Q=(k,b,c,s)=>[k,b,c,s];
const PUSH=(i,baslik,tema,giris,qs)=>{const P=pts(qs.length);
 const q=qs.map((x,j)=>{const sp=dist(P[j],x[3].length);const a=x[3].map((t,m)=>({s:t[0],p:sp[m],kr:KR(sp[m],...t.slice(2)),o:t[1]}));return{k:"FEL."+x[0],b:x[1],c:x[2],p:P[j],a}});
 q.forEach(x=>{if(sum(x.a)!==x.p)console.error("PUAN HATASI 11",baslik,x.k)});
 LST.push({id:"f11_"+i,no:i,baslik,tema,renk:RENK[i-1],giris,q})};
const R=t=>`<div style="border-left:4px solid #7A5BA8;background:rgba(122,91,168,.09);padding:8px 10px;border-radius:6px;margin:6px 0">${t}</div>`;
window.YZF11={PUSH,Q,BT,R,F:{}};
})();
(function(){"use strict";const {Q,BT,R,F}=window.YZF11;
/* 11.1.2 MÖ 6.–MS 2. yy karakteristik özellikler (4) */
F.A12=[
Q("11.1.2","İlk filozofların arkhe arayışı",`${R("Thales “her şeyin ilk maddesi sudur”, Anaksimenes “hava”, Herakleitos “ateş” demiştir. Bu düşünürler doğadaki çeşitliliğin ardında tek bir temel öğe aramıştır.")}`,[
 ["Metindeki düşünürlerin ortak sorusunu ve bu sorunun felsefi önemini yazınız.","Ortak soru: evrenin ilk maddesi (arkhe) nedir? Önemi: doğa olaylarını mitlerle değil akla ve gözleme dayalı nedenlerle açıklama girişimidir.","Arkhe sorusunu belirtme","Mitolojik açıklamadan ayrılışını belirtme"],
 ["Bu yaklaşımın MÖ 6. yy–MS 2. yy felsefesinin karakteristik özelliklerinden hangisini yansıttığını gerekçesiyle yazınız.","Doğa felsefesi özelliğini yansıtır; evrene ve doğaya yönelik akılcı, sistemli açıklama arayışıdır.","Doğa felsefesini belirtme","Gerekçeyi metinle ilişkilendirme"]]),
Q("11.1.2","Sofistler ve Sokrates",`${BT(["Düşünür","Bilgi ve ahlak görüşü"],[["Protagoras (Sofist)","“İnsan her şeyin ölçüsüdür.” Doğru kişiye göre değişir."],["Sokrates","Doğru ve iyi herkes için geçerlidir; bilgi diyalogla bulunur."]])}`,[
 ["Doğa felsefesinden sonra felsefenin ilgi alanında meydana gelen değişimi yazınız.","Felsefenin odağı doğadan insana, ahlak ve toplum sorunlarına kaymıştır.","Odağın insana kaydığını belirtme","Ahlak/toplum konusuna değinme"],
 ["Sofistlerin görecelikçi, Sokrates’in evrenselci yaklaşımını bilgi bakımından karşılaştırınız.","Sofistlere göre bilgi kişiye göre değişir (görecelik); Sokrates’e göre evrensel, herkes için geçerli doğru bilgi vardır.","Sofistlerin görüşünü yazma","Sokrates’in görüşünü yazma"]]),
Q("11.1.2","Platon ve Aristoteles",`${BT(["Düşünür","Temel yaklaşım"],[["Platon","Gerçek bilgi değişmez idealar âlemine aittir; duyular aldatıcıdır."],["Aristoteles","Varlık madde ve formdan oluşur; bilgi deneyim ve gözlemle başlar."]])}`,[
 ["Platon ve Aristoteles’in bilginin kaynağına bakışını karşılaştırınız.","Platon bilginin kaynağını akıl ve idealar sayar; Aristoteles deneyim ve gözlemden başlayan bilgiye önem verir.","Platon’un görüşünü yazma","Aristoteles’in görüşünü yazma"],
 ["Her iki düşünürün felsefesini bir önceki dönemden ayıran ortak yönü yazınız.","Her ikisi de felsefeyi tutarlı ve sistemli bir bütün olarak kurmuş, varlık-bilgi-ahlak-siyaset gibi alanları kapsamlı işlemiştir.","Sistemli felsefe vurgusu","Alanların genişliğine değinme"]]),
Q("11.1.2","Helenistik ve Roma dönemi felsefesi",`${R("Epikuros’a göre mutluluk, acıdan ve ruhsal kaygılardan uzak bir yaşamla; Stoacılara göre ise doğaya ve akla uygun yaşayarak tutkulara kapılmamakla elde edilir.")}`,[
 ["Metindeki okulların felsefenin ilgi alanını nasıl değiştirdiğini yazınız.","Felsefe, birey merkezli ve uygulamalı bir yaşam sanatına dönüşmüş; mutluluk ve huzura ulaşma amaç olmuştur.","Bireye yönelişi belirtme","Mutluluk/huzur amacını belirtme"],
 ["Epikuros ve Stoacıların mutluluk anlayışlarının bir benzerliğini ve bir farkını yazınız.","Benzerlik: ikisi de ruhsal dinginliği amaçlar. Fark: Epikuros haz/acıdan kaçınmayı, Stoacılar akla ve doğaya uygun erdemli yaşamı öne çıkarır.","Benzerliği yazma","Farkı yazma"]])
];
/* 11.1.3 MÖ 6.–MS 2. yy metin analizi (6) */
F.A13=[
Q("11.1.3","Herakleitos ve değişim",`${R("“Aynı ırmakta iki kez yıkanılmaz; çünkü ırmağın suyu sürekli akar.” Herakleitos’a atfedilen bu sözle evrendeki her şeyin sürekli değiştiği anlatılır.")}`,[
 ["Metindeki temel felsefi problemi ve Herakleitos’un ana iddiasını yazınız.","Problem: evrende değişmeyen bir şey var mı? İddia: her şey sürekli değişir, değişim evrenin temel yasasıdır.","Problemi belirtme","İddiayı belirtme"],
 ["Bu düşüncenin Parmenides’in “varlık değişmez” görüşüyle ilişkisini yazınız.","Parmenides’e göre varlık değişmezdir, değişim duyuların yanılsamasıdır; Herakleitos’a göre değişim gerçektir. İki görüş birbirine karşıttır.","Parmenides’in görüşünü belirtme","Karşıtlığı belirtme"]]),
Q("11.1.3","Sokrates ve ahlak",`${R("Sokrates, Atinalılara “Kendini bil!” diyerek soru sorar, onların kesin sandığı bilgilerini tartışmaya açar. Ona göre kimse bilerek kötülük yapmaz; çünkü doğruyu bilen kişi doğru olanı yapar.")}`,[
 ["Sokrates’in yöntemini ve bu yöntemin amacını yazınız.","Soru-cevapla diyalog (ebelik yöntemi); karşısındakinin bilgisizliğini fark etmesini ve doğru bilgiye kendisinin ulaşmasını sağlamak.","Diyalog/ebelik yöntemini belirtme","Amacı belirtme"],
 ["“Bilen kötülük yapmaz” iddiasını gerekçesiyle açıklayınız.","Erdem bilgidir; doğruyu bilen kişi doğru olanı seçer, kötülük bilgisizlikten kaynaklanır.","İddiayı doğru yorumlama","Gerekçeyi bilgi-erdem ilişkisiyle sunma"]]),
Q("11.1.3","Platon’un mağara alegorisi",`${R("Mağarada zincirli yaşayan insanlar, arkalarındaki ateşin duvara düşürdüğü gölgeleri gerçek sanır. İçlerinden biri dışarı çıkıp güneşin aydınlattığı gerçek nesneleri görür ve geri dönüp arkadaşlarına anlatır.")}`,[
 ["Alegoride gölgelerin, dışarıdaki dünyanın ve güneşin neyi simgelediğini yazınız.","Gölgeler duyularla algılanan görünüşleri; dışarısı idealar âlemini (gerçek bilgiyi); güneş iyi ideasını simgeler.","Gölge ve dışarıyı doğru yorumlama","Güneşi doğru yorumlama"],
 ["Dışarı çıkıp dönen kişinin tepkiyle karşılaşabilmesini Platon’un bilgi anlayışıyla ilişkilendiriniz.","Alışılmış görünüşe bağlı kalanlar gerçek bilgiyi reddedebilir; Platon’a göre gerçek bilgi akılla kavranır ve eğitim gerektirir.","Tepki nedenini belirtme","Platon’un akıl/eğitim vurgusunu belirtme"]]),
Q("11.1.3","Aristoteles ve erdem",`${R("Aristoteles’e göre erdem, aşırılık ile eksiklik arasında bulunan orta yolu seçmektir. Cesaret, korkaklık ile pervasızlık arasındaki orta yoldur.")}`,[
 ["Metindeki erdem anlayışını bir örnekle açıklayınız.","Erdem aşırı ve eksik olandan kaçınıp orta yolu seçmektir; örneğin cömertlik, cimrilik ile savurganlık arasındaki orta yoldur.","Orta yol anlayışını belirtme","Doğru örnek verme"],
 ["Bu görüşün insanın mutluluğuyla ilişkisini yazınız.","Aristoteles’e göre mutluluk erdemli ve akla uygun yaşamla gerçekleşir; orta yolu bulmak alışkanlıkla kazanılan bir erdemdir.","Mutluluk-erdem ilişkisini belirtme","Akıl/alışkanlık vurgusu"]]),
Q("11.1.3","Epiktetos ve irade",`${R("Epiktetos şöyle der: Bazı şeyler bizim elimizdedir (düşüncelerimiz, isteklerimiz), bazıları değildir (bedenimiz, malımız, başkalarının davranışı). Mutlu olmak için yalnızca elimizde olanlara odaklanmalıyız.")}`,[
 ["Epiktetos’un ayırdığı iki alanı ve bu ayrımın yaşam anlayışındaki yerini yazınız.","Elimizde olanlar (düşünce, istek) ve olmayanlar (beden, mal, başkaları); mutluluk için yalnızca birincilere odaklanılmalıdır.","İki alanı doğru yazma","Yaşam anlayışıyla ilişkilendirme"],
 ["Bu görüşü günlük hayattan bir durumla örneklendiriniz.","Sınav sonucunu değil çalışma emeğini ve tutumunu kontrol edebileceğini düşünen bir öğrencinin sakin kalması gibi.","Uygun örnek verme","Elimizdeki/olmayan ayrımıyla bağlama"]]),
Q("11.1.3","Parmenides ve varlık",`${R("Parmenides’e göre “Varlık vardır, yokluk yoktur.” Varlık ne doğar ne ölür ne de değişir. Duyularımız bize değişim gösterir, ancak akıl bunun bir yanılsama olduğunu ortaya koyar.")}`,[
 ["Parmenides’in ana iddiasını ve duyuların bilgideki yerine bakışını yazınız.","Ana iddia: varlık değişmez ve tektir. Duyular aldatıcıdır, doğru bilgiye akılla ulaşılır.","İddiayı belirtme","Duyu-akıl ayrımını belirtme"],
 ["Bu görüşün Herakleitos’tan farkını bir cümleyle yazınız.","Herakleitos değişimi gerçek sayarken Parmenides değişimin yanılsama olduğunu savunur.","Herakleitos’un değişimi gerçek sayışı","Parmenides’le karşıtlık"]])
];
/* 11.2.1 MS 2–15 düşünce ortamı (2) */
F.A21=[
Q("11.2.1","Orta Çağ’ın başlangıcında düşünce ortamı",`${R("Roma İmparatorluğu zayıflarken Hristiyanlık yayılmış, Avrupa’da felsefe kilise okullarında ve manastırlarda sürdürülmüştür. Aynı dönemde Doğu’da İslam dünyasında Beytülhikme gibi merkezlerde Yunanca eserler Arapçaya çevrilmiştir.")}`,[
 ["Metindeki gelişmelerin MS 2.–15. yy felsefesini nasıl hazırladığını yazınız.","Dinî düşüncenin yaygınlaşması felsefeyi inanç-akıl ilişkisi etrafında şekillendirmiş; çeviri faaliyetleri antik felsefeyi yeni düşünce çevrelerine taşımıştır.","Dinin etkisini belirtme","Çeviri/aktarımı belirtme"],
 ["İslam dünyasındaki çeviri hareketinin felsefe tarihi için önemini yazınız.","Antik Yunan eserleri korunmuş, yorumlanmış ve sonraki dönemde Avrupa’ya aktarılmıştır.","Koruma ve aktarımı belirtme","Gelişime katkısını belirtme"]]),
Q("11.2.1","Doğu ve Batı’da kurumlar",`${BT(["Bölge","Düşünce merkezi","Özellik"],[["Batı Avrupa","Manastır ve katedral okulları","Dinî eğitim ve skolastik tartışma"],["İslam dünyası","Beytülhikme, medreseler","Çeviri, felsefe ve bilimsel çalışma"]])}`,[
 ["Tablodaki kurumların dönemin düşünce ortamına etkisini karşılaştırınız.","Batı’da düşünce dinî eğitimle sınırlı kurumlarda, İslam dünyasında ise çeviri ve bilimle birlikte yürümüştür.","Batı için etkiyi belirtme","İslam dünyası için etkiyi belirtme"],
 ["Bu kurumların felsefenin yayılmasına katkısını yazınız.","Bilginin korunması, öğretilmesi ve yeni kuşaklara aktarılması için örgütlü bir zemin oluşturmuşlardır.","Bilginin aktarımını belirtme","Eğitim/örgütlenme katkısı"]])
];
})();
(function(){"use strict";const {Q,BT,R,F}=window.YZF11;
/* 11.2.2 MS 2–15 karakteristik (8) */
F.A22=[
Q("11.2.2","İnanç ve akıl ilişkisi",`${BT(["Yaklaşım","Temel görüş"],[["Augustinus","İnanç, anlamanın başlangıcıdır; akıl inancı anlamaya hizmet eder."],["Thomas Aquinas","İnanç ve akıl uyum içindedir; akıl, vahyin doğruluğunu destekler."]])}`,[
 ["Tablodaki düşünürlerin inanç-akıl ilişkisine bakışının ortak yönünü yazınız.","İkisi de inancı öncelikli sayar ancak aklı dışlamaz; akıl, inanılanı anlamada ve açıklamada kullanılır.","İnanç önceliğini belirtme","Aklın dışlanmadığını belirtme"],
 ["Bu yaklaşımın Orta Çağ felsefesinin karakteristik özelliği olmasının nedenini yazınız.","Dönemin düşünce ortamında din belirleyici olduğu için felsefi sorunlar inanç-akıl uyumu etrafında tartışılmıştır.","Dinin belirleyiciliğini belirtme","Karakteristik özellikle ilişkilendirme"]]),
Q("11.2.2","Patristik ve Skolastik felsefe",`${BT(["Dönem","Özellik"],[["Patristik (MS 2.–8. yy)","Kilise babalarının Hristiyan inancını Platon felsefesiyle savunması"],["Skolastik (MS 9.–15. yy)","Okullarda inanç-akıl uyumunun Aristoteles’le sistemleştirilmesi"]])}`,[
 ["İki dönemin felsefeyi kullanış amacının ortak yönünü yazınız.","İkisinde de felsefe, dinî inancı savunmak ve açıklamak için araç olarak kullanılmıştır.","Ortak amacı belirtme","Aracılık işlevini belirtme"],
 ["Patristik ve Skolastik dönemleri etkilendikleri antik düşünür bakımından karşılaştırınız.","Patristik dönem daha çok Platon’dan, Skolastik dönem Aristoteles’ten yararlanmıştır.","Patristik için doğru düşünürü yazma","Skolastik için doğru düşünürü yazma"]]),
Q("11.2.2","İslam felsefesinin özellikleri",`${R("Farabi, İbn Sina ve İbn Rüşd, Yunan felsefesi eserlerini inceleyip yorumlamış; felsefe ile vahyin birbiriyle çelişmediğini savunmuşlardır.")}`,[
 ["Metindeki düşünürlerin ortak tutumunu yazınız.","Akıl ile vahyin uzlaştırılabileceğini; felsefenin din ile çelişmediğini savunmuşlardır.","Uzlaştırma çabasını belirtme","Felsefe-din ilişkisini belirtme"],
 ["Bu düşünürlerin felsefe tarihine katkısını yazınız.","Antik felsefeyi yorumlayıp koruyarak özgün sistemler kurmuş, sonraki Batı düşüncesini etkilemişlerdir.","Yorumlama/koruma katkısı","Etkisini belirtme"]]),
Q("11.2.2","Farabi’nin “ikinci öğretmen” oluşu",`${R("Farabi, Aristoteles’in mantık eserlerini şerh etmiş ve bu nedenle “İkinci Öğretmen” diye anılmıştır. Ona göre insan, aklını kullanarak mutluluğa ulaşır; devlet ise bu mutluluğu hedefleyen erdemli bir topluluktur.")}`,[
 ["Metinden hareketle Farabi’nin felsefedeki rolünü yazınız.","Aristoteles’in düşüncelerini şerh ederek (açıklayarak) aktarmış, mantık ve siyaset felsefesine katkı yapmıştır.","Şerh/aktarım rolünü belirtme","Katkı alanlarını belirtme"],
 ["Farabi’nin devlet anlayışının mutlulukla ilişkisini yazınız.","Erdemli devlet, bireylerin akıl ve erdemle mutluluğa ulaşmasını sağlayan topluluktur.","Erdemli toplum vurgusu","Mutlulukla ilişkilendirme"]]),
Q("11.2.2","Evrensel sorunu",`${BT(["Görüş","Evrensellerin varlığı"],[["Realizm","Evrenseller (insanlık gibi) bireylerden önce, gerçek varlıklardır."],["Nominalizm","Evrenseller yalnızca adlardır; gerçek olan tek tek bireylerdir."]])}`,[
 ["Tabloda tartışılan felsefi sorunu yazınız.","Evrensel kavramların gerçekten var olup olmadığı (evrensel sorunu).","Sorunu doğru belirtme","Kavramı örnekle ilişkilendirme"],
 ["Nominalizmin Orta Çağ düşüncesinde yarattığı değişimi yazınız.","Bireysel varlıkların ve deneyimin önem kazanmasına yol açarak, sonraki dönemde deneysel bilimin gelişmesine zemin hazırlamıştır.","Bireysel varlığa yönelişi belirtme","Sonraki gelişmeyle ilişkilendirme"]]),
Q("11.2.2","Gazali ve şüphe",`${R("Gazali, felsefecilerin bazı görüşlerini eleştirmiş; kesin bilgiye ulaşmak için duyuların ve aklın verilerinden de şüphe etmiş, sonunda hakikate manevi bir tecrübe ve imanla ulaşmıştır.")}`,[
 ["Gazali’nin bilgi yaklaşımındaki şüphenin amacını yazınız.","Şüphe, kesin ve güvenilir bilgiye ulaşmak için kullanılan bir yöntemdir.","Yöntem olarak şüpheyi belirtme","Kesin bilgi hedefini belirtme"],
 ["Gazali’nin felsefecilere yönelik eleştirisinin dönemin felsefesinde nasıl bir etki yarattığını yazınız.","İslam dünyasında felsefe-din tartışmasını yoğunlaştırmış, felsefenin sınırları ve dinle ilişkisi üzerine yeni değerlendirmeler doğurmuştur.","Tartışmanın yoğunlaşması","Felsefenin sınırlarına etkisi"]]),
Q("11.2.2","İbn Sina’nın ruh anlayışı",`${R("İbn Sina, “uçan adam” düşünce deneyinde, gözleri kapalı, duyularından yoksun ve havada asılı bir insanın kendi varlığını yine de bilebileceğini söyler. Bundan ruhun bedenden bağımsız bir töz olduğu sonucunu çıkarır.")}`,[
 ["Düşünce deneyinin amacını ve ulaştığı sonucu yazınız.","Amaç: benlik bilincinin bedene ve duyulara bağlı olup olmadığını sınamaktır. Sonuç: ruh bedenden bağımsız bir tözdür.","Amacı belirtme","Sonucu belirtme"],
 ["Bu görüşün İslam felsefesinin karakteristik özelliklerinden hangisine örnek olduğunu yazınız.","Antik felsefeyi (Aristoteles/Platon) yorumlayıp yeni, özgün sistem kurma özelliğine örnektir.","Özelliği doğru belirleme","Gerekçe verme"]]),
Q("11.2.2","İbn Rüşd ve felsefe-din uyumu",`${R("İbn Rüşd’e göre vahiy ve felsefe aynı hakikate farklı yollarla ulaşır. Dinin açık anlamı ile aklın bulguları arasında çelişki görülürse metin yorumlanmalıdır (te’vil).")}`,[
 ["Metindeki yaklaşımın felsefe-din ilişkisi bakımından ne anlama geldiğini yazınız.","Felsefe ve din aynı hakikate götürdüğünden çelişmez; görünür çelişki yoruma (te’vil) başvurularak giderilir.","Uyum iddiasını belirtme","Te’vili belirtme"],
 ["İbn Rüşd’ün düşüncelerinin Avrupa’daki skolastik düşünceye etkisini yazınız.","Aristoteles yorumları Latinceye çevrilerek Avrupa’da Aristotelesçiliğin yayılmasına ve inanç-akıl tartışmalarına katkı sağlamıştır.","Yorumların aktarımı","Skolastiğe etkisi"]]),
Q("11.2.2","Orta Çağ’da bilim ve felsefe",`${R("İslam dünyasında İbn Heysem optik alanında deneye dayalı çalışmalar yapmış, Avrupa’da Roger Bacon deney ve gözlemin önemini vurgulamıştır.")}`,[
 ["Metindeki yaklaşımın Orta Çağ felsefesinin yalnızca inanç-akıl tartışmasından ibaret olmadığını nasıl gösterdiğini yazınız.","Deney ve gözleme dayalı bilimsel çalışmalar da yapıldığını, felsefenin bilimle iç içe geliştiğini gösterir.","Bilimsel çalışmaya değinme","Felsefe-bilim ilişkisini belirtme"],
 ["Bu bilimsel yaklaşımın sonraki dönemlere etkisini yazınız.","Deneye dayalı yöntem, 15.–17. yy bilimsel devrimine zemin hazırlamıştır.","Sonraki döneme etkisini belirtme","Yöntem vurgusu"]])
];
/* 11.2.3 MS 2–15 metin analizi (8) */
F.A23=[
Q("11.2.3","Augustinus ve inanç",`${R("Augustinus’a göre insan aklı sınırlıdır ve kendi gücüyle değişmez hakikatlere ulaşamaz. İnanç, hakikati anlamaya hazırlar; fakat akıl, inanılanı araştırma ve anlamada araç olarak kullanılır.")}`,[
 ["Metinde ele alınan temel problemi, ana iddiayı ve iki gerekçeyi yazınız.","Problem: inanç ile akıl arasındaki ilişki. İddia: inanç anlamanın başlangıcıdır. Gerekçeler: aklın sınırlı olması; inancın insanı hakikate hazırlaması; aklın inanılanı anlamada araç olması.","Problemi belirtme","İddiayı belirtme","En az iki gerekçeyi yazma"],
 ["Bu görüşün akla verdiği rolü yazınız.","Akıl, inanılanı araştırma, anlama ve açıklama aracı olarak değer taşır.","Aklın araç rolünü belirtme","İnançla ilişkisini belirtme"]]),
Q("11.2.3","Aquinas ve Tanrı’nın varlığı",`${R("Thomas Aquinas’a göre evrendeki hareket eden her şey başka bir şey tarafından hareket ettirilmektedir. Bu zincir sonsuza kadar gidemez; bu nedenle ilk hareket ettirici olan bir Tanrı vardır.")}`,[
 ["Metindeki argümanın öncüllerini ve sonucunu yazınız.","Öncül: hareket eden her şey başka bir şeyle harekete geçer; sonsuz zincir olamaz. Sonuç: ilk hareket ettirici olan Tanrı vardır.","Öncülleri belirtme","Sonucu belirtme"],
 ["Bu argümanın akıl ile inanç arasındaki ilişkiye dair ne gösterdiğini yazınız.","Aquinas inanç konularından birinin (Tanrı’nın varlığı) akıl yoluyla da desteklenebileceğini savunur; akıl-inanç uyumunu gösterir.","Akılla destek vurgusu","Uyum iddiasını belirtme"]]),
Q("11.2.3","Anselmus’un ontolojik argümanı",`${R("Anselmus’a göre Tanrı, “kendisinden daha büyüğü düşünülemeyen varlık”tır. Böyle bir varlık yalnızca zihinde olsaydı, hem zihinde hem gerçekte var olan bir varlık ondan daha büyük olurdu. Bu yüzden Tanrı gerçekte de vardır.")}`,[
 ["Argümanın temel iddiasını ve dayandığı gerekçeyi yazınız.","İddia: Tanrı gerçekte vardır. Gerekçe: en büyük varlık yalnızca zihinde olsaydı, gerçekte de var olan ondan büyük olurdu.","İddiayı belirtme","Gerekçeyi belirtme"],
 ["Bu argümanın Aquinas’ın argümanından hareket noktası bakımından farkını yazınız.","Anselmus’un argümanı kavramdan (düşünceden), Aquinas’ınki evrendeki gözlemlerden (hareket, neden) başlar.","Anselmus’un hareket noktası","Aquinas’ın hareket noktası"]]),
Q("11.2.3","Farabi ve erdemli şehir",`${R("Farabi’ye göre vücut organları birbirine uyumlu çalışarak sağlığı sağlar. Erdemli şehir de yurttaşların iş birliğiyle mutluluğa ulaştığı şehirdir; şehri yöneten kişi bilgili ve erdemli olmalıdır.")}`,[
 ["Metindeki benzetmeyi ve bu benzetmenin anlatmak istediğini yazınız.","Benzetme: toplum bir vücut gibidir. Anlam: uyum ve iş birliği toplumun mutluluğu için gereklidir.","Benzetmeyi belirtme","Anlamını belirtme"],
 ["Farabi’ye göre yöneticide aranan nitelikleri ve nedenini yazınız.","Yönetici bilgili ve erdemli olmalıdır; çünkü toplumu mutluluğa götürmek için doğruyu bilmek ve doğru davranmak gerekir.","Nitelikleri belirtme","Gerekçeyi belirtme"]]),
Q("11.2.3","İbn Sina ve bilgi",`${R("İbn Sina’ya göre insan bilgiye önce duyular yoluyla başlar; sonra akıl, duyulardan gelen verileri soyutlayarak kavramlar oluşturur. En yüksek bilgi ise akıl ile ilâhî bilginin birleşmesine yakındır.")}`,[
 ["Metindeki bilgi sürecini aşamalarıyla yazınız.","Duyularla algı → akılla soyutlama ve kavram oluşturma → en yüksek aşamada akıl-ilâhî bilgi ilişkisi.","Duyu aşamasını belirtme","Akıl aşamasını belirtme"],
 ["Bu görüşte duyu ile aklın rolünü karşılaştırınız.","Duyular bilginin başlangıcını sağlar; akıl bu verileri işleyerek kavram ve genel bilgi üretir.","Duyunun rolü","Aklın rolü"]]),
Q("11.2.3","Gazali’nin şüphesi",`${R("Gazali, bir zamanlar kesin bilgi olarak benimsediği şeylerin duyular ve akıl tarafından aldatılabileceğini fark eder. Bu şüpheden onu kurtaran şey, Allah’ın kalbe attığı bir nur olur.")}`,[
 ["Metindeki temel felsefi problemi ve Gazali’nin çözümünü yazınız.","Problem: kesin bilgiye ulaşmak mümkün mü, duyu ve akıl güvenilir mi? Çözüm: kesinlik manevi bir tecrübe ve imanla (nur) sağlanır.","Problemi belirtme","Çözümü belirtme"],
 ["Gazali’nin yaklaşımının akla bakışını yazınız.","Aklı tamamen reddetmez ancak kesin bilgi için yeterli görmez; sınırlarını gösterir.","Aklın sınırlandırılması","Tam reddetmeme"]]),
Q("11.2.3","İbn Rüşd ve çifte hakikat",`${R("İbn Rüşd, Faslu’l-Makal adlı eserinde felsefe yapmanın dinen mümkün olduğunu savunur. Halk için ikna yolu hitabet, bilginler için ise burhandır (kesin akıl yürütme).")}`,[
 ["Metinde savunulan ana iddiayı ve gerekçesini yazınız.","İddia: felsefe yapmak dine aykırı değildir. Gerekçe: farklı kesimler için farklı ikna yolları vardır ve ikisi de hakikate yöneliktir.","İddiayı belirtme","Gerekçeyi belirtme"],
 ["“Burhan” kavramının felsefedeki yerini yazınız.","Zorunlu öncüllerden kesin sonuca varan akıl yürütmedir; bilginlere özgü bilimsel akıl yürütme yoludur.","Kavramı açıklama","Felsefedeki yerini belirtme"]]),
Q("11.2.3","Ockham’ın usturası",`${R("William of Ockham, bir olguyu açıklamak için gereğinden fazla varsayıma başvurmamak gerektiğini savunmuştur: “Açıklama için gerekli olmayan varlıklar çoğaltılmamalıdır.”")}`,[
 ["Metindeki ilkenin ne anlama geldiğini yazınız.","Bir olgunun en yalın açıklaması tercih edilmeli, gereksiz varsayımlardan kaçınılmalıdır (ekonomi ilkesi).","İlkenin anlamını belirtme","Yalınlık vurgusu"],
 ["Bu ilkenin bilimsel düşüncedeki önemini yazınız.","Kuramları sade tutmayı ve gereksiz varsayımları ayıklamayı sağlayarak bilimsel açıklamanın tutarlılığını artırır.","Önemini belirtme","Bilimle ilişkilendirme"]])
];
/* 11.2.4 değerlendirme (3) */
F.A24=[
Q("11.2.4","Ontolojik argümanın değerlendirilmesi",`${R("Anselmus’un “Tanrı kavramı zihnimizde varsa gerçekte de vardır” argümanına karşı Gaunilo şöyle der: “Bu mantıkla, zihnimde ‘en mükemmel ada’ düşünürsem, o ada da gerçekten var olmalıdır; ama bu saçmadır.”")}`,[
 ["Gaunilo’nun eleştirisinin temel itirazını yazınız.","Bir şeyin kavramının zihinde bulunması, gerçekte var olduğunu göstermez.","İtirazı belirtme","Örnekle ilişkilendirme"],
 ["Bu eleştiriyi gerekçeleriyle değerlendirerek kendi görüşünüzü yazınız.","Kendi görüşünü, kavramdan varlığa geçişin geçerli olup olmadığı üzerinden tutarlı gerekçelerle açıklar.","Görüşünü açıkça belirtme","Gerekçelendirme"]]),
Q("11.2.4","Aquinas’ın argümanının değerlendirilmesi",`${R("Aquinas’ın ilk hareket ettiricinin varlığına dair argümanına şöyle bir itiraz yöneltilir: “Evrenin başlangıcı olmayabilir; hareket zinciri sonsuz olabilir.”")}`,[
 ["İtirazın argümanın hangi öncülüne yöneldiğini yazınız.","“Nedensel/hareket zinciri sonsuza gidemez” öncülüne yönelir.","Öncülü doğru belirleme","İtirazla ilişkilendirme"],
 ["Bu itirazın argümanın sonucunu nasıl etkilediğini değerlendiriniz.","Zincirin sonsuz olabileceği kabul edilirse ilk hareket ettiricinin zorunluluğu ortadan kalkar; argüman sonucu kesinliğini yitirir.","Etkiyi belirtme","Değerlendirme yapma"]]),
Q("11.2.4","Felsefe-din tartışmasının değerlendirilmesi",`${R("Gazali felsefecilerin bazı görüşlerinin dinle çeliştiğini savunur; İbn Rüşd ise felsefe ile dinin çelişmediğini, çelişki görülen yerde yoruma gidilmesi gerektiğini söyler.")}`,[
 ["İki düşünürün felsefe-din ilişkisine bakışındaki temel ayrılığı yazınız.","Gazali felsefenin bazı iddialarını dinle çatışır bulur; İbn Rüşd felsefe ile dinin uyumlu olduğunu, çatışmanın yorumla giderilebileceğini söyler.","Gazali’nin görüşü","İbn Rüşd’ün görüşü"],
 ["Hangi görüşü daha tutarlı buluyorsunuz? Gerekçenizle yazınız.","Seçilen görüşü akıl yürütme, örnek ve karşı görüşe cevapla gerekçelendirir.","Görüşünü belirtme","Gerekçelendirme"]])
];
/* 11.3.1 15–17. yy düşünce ortamı (2) / 11.3.2 karakteristik (2) */
F.A31=[
Q("11.3.1","Rönesans ve Reform",`${R("15. yüzyılda matbaanın yaygınlaşması, coğrafi keşifler ve Rönesans’la birlikte insan ve doğa yeniden ilgi odağı olmuştur. Reform hareketi, kilisenin otoritesini tartışmaya açmıştır.")}`,[
 ["Metindeki gelişmelerin felsefeye etkisini yazınız.","Düşünce özgürleşmiş, insan ve doğaya ilgi artmış, dinî otorite sorgulanmış; bilgi ve yöntem arayışı güçlenmiştir.","Özgürleşmeyi belirtme","Otorite sorgulamasını belirtme"],
 ["Matbaanın bilginin yayılmasındaki rolünü yazınız.","Kitapların çoğalmasıyla bilgi daha geniş kitlelere ulaşmış, tartışma ortamı genişlemiştir.","Bilginin yayılımı","Etkisi"]]),
Q("11.3.1","Bilimsel devrim ortamı",`${BT(["Gelişme","Düşünceye etkisi"],[["Kopernik: Güneş merkezli sistem","Geleneksel evren anlayışı sarsıldı."],["Galileo: teleskopla gözlem","Gözlem ve deney önem kazandı."]])}`,[
 ["Tablodaki gelişmelerin felsefede nasıl bir bilgi anlayışını güçlendirdiğini yazınız.","Gözlem, deney ve matematiğe dayalı bilgi anlayışını güçlendirmiş, otoriteye değil kanıta dayanmayı öne çıkarmıştır.","Gözlem/deney vurgusunu belirtme","Otoriteden kanıta geçişi belirtme"],
 ["Bilimsel gelişmelerin “yöntem” arayışını neden artırdığını yazınız.","Yeni bilgilerin güvenilir olabilmesi için doğru bilgiye ulaşma yolları (akıl, deney) sistemli biçimde tartışılmıştır.","Yöntem arayışını belirtme","Nedenini belirtme"]])
];
F.A32=[
Q("11.3.2","Rönesans hümanizmi",`${R("Pico della Mirandola’ya göre insan, kendi doğasını kendisi belirleyebilen özgür bir varlıktır; Petrarca ise antik yazarlara dönerek insanın değerini vurgular.")}`,[
 ["Hümanizmin karakteristik özelliğini yazınız.","İnsanı merkeze alan, onun özgürlüğünü ve değerini vurgulayan anlayıştır.","İnsan merkezli bakışı belirtme","Özgürlüğü belirtme"],
 ["Bu anlayışın Orta Çağ’dan farkını yazınız.","Orta Çağ’da insan daha çok Tanrı ve inanç çerçevesinde değerlendirilirken, Rönesans’ta insanın aklı ve özgürlüğü ön plana çıkmıştır.","Orta Çağ’ı belirtme","Rönesans’la karşılaştırma"]]),
Q("11.3.2","Descartes ve yöntem",`${R("Descartes, kesin bilgiye ulaşmak için her şeyden şüphe etmeyi önerir. Her şeyden şüphe edilse bile şüphe eden bir “ben”in varlığından şüphe edilemez: “Düşünüyorum, öyleyse varım.”")}`,[
 ["Descartes’in şüphe yönteminin amacını yazınız.","Şüphe, kesin ve sarsılmaz bir temel bilgi bulmak için kullanılan bir yöntemdir.","Yöntem olarak şüpheyi belirtme","Kesinlik amacını belirtme"],
 ["15.–17. yy felsefesinin karakteristik özelliklerinden hangisini yansıttığını yazınız.","Aklı temel alan ve kesin bilgiye ulaşmak için yöntem arayan akılcı yaklaşımı yansıtır.","Özelliği doğru belirleme","Gerekçe verme"]]),
Q("11.3.2","Bacon ve deneycilik",`${R("Francis Bacon, bilginin gözlem ve deneyden elde edilmesi gerektiğini savunur. Zihnin yanlış alışkanlıklarını (idoller) bırakıp tek tek olaylardan genele giden tümevarım yöntemini önerir.")}`,[
 ["Bacon’un önerdiği yöntemi ve bilgi kaynağını yazınız.","Tümevarım yöntemi; bilgi kaynağı gözlem ve deneydir.","Tümevarımı belirtme","Gözlem/deney kaynağını belirtme"],
 ["Bu yaklaşımı Descartes’in yaklaşımıyla karşılaştırınız.","Bacon deneyi, Descartes aklı bilginin temeli sayar; biri tümevarım, diğeri tümdengelim yönteminin öncüsüdür.","Bacon’u belirtme","Descartes’le karşılaştırma"]]),
Q("11.3.2","Machiavelli ve siyaset",`${R("Machiavelli “Prens” adlı eserinde siyasetin din ve ahlaktan bağımsız bir alan olarak ele alınması gerektiğini, yöneticinin amacının devleti ayakta tutmak olduğunu savunur.")}`,[
 ["Machiavelli’nin siyasete bakışındaki yenilik nedir? Yazınız.","Siyaseti dinî ve ahlaki ölçülerden ayırıp gerçekçi ve çıkar/güç temelli bir inceleme alanı olarak ele almıştır.","Dinden/ahlaktan ayrışmayı belirtme","Gerçekçi yaklaşımı belirtme"],
 ["Bu yaklaşım 15.–17. yy felsefesinin hangi özelliğiyle ilişkilidir? Yazınız.","Dönemin dünyevileşme ve dinî otoriteyle bağın zayıflaması özelliğiyle ilişkilidir.","Özelliği belirtme","İlişkilendirme"]])
];
})();
(function(){"use strict";const {PUSH,F}=window.YZF11;
const P=(i,b,t,g,m)=>PUSH(i,b,t,g,m.map(([a,k])=>F[a][k]));
/* S1: 1.2,1.3,2.1,2.2x2,2.3x2,2.4 = 8 */
P(1,"Düşüncenin Yolculuğu: Antik Yunan’dan Orta Çağ’a","Antik felsefe, Orta Çağ düşünce ortamı ve filozofların görüşleri","Felsefe kulübü, Thales’ten Aquinas’a uzanan düşünce yolculuğunu metinlerle inceliyor.",[["A12",0],["A13",0],["A21",0],["A22",0],["A22",1],["A23",0],["A23",1],["A24",0]]);
/* S2: 1.2,1.3,2.1,2.2x2,2.3x2 = 7 */
P(2,"Filozoflar Konuşuyor","Sokrates, Platon, İslam felsefesi ve skolastik düşünce","Bir felsefe atölyesinde farklı çağların filozoflarının görüşleri karşılaştırılıyor.",[["A12",1],["A13",1],["A21",1],["A22",2],["A22",3],["A23",2],["A23",3]]);
/* S3: 1.3,2.2x2,2.3x2,2.4 = 6 */
P(3,"Akıl, İnanç ve Mutluluk","Mağara alegorisi, İslam felsefesi ve argüman değerlendirme","Okul felsefe dergisi, akıl-inanç ve mutluluk üzerine bir dosya hazırlıyor.",[["A13",2],["A22",4],["A22",5],["A23",4],["A23",5],["A24",1]]);
/* S4: 1.2,1.3,2.2,2.3,3.1,3.2 = 6 */
P(4,"Çağlar Arası Felsefe Köprüsü","Helenistik felsefe, Orta Çağ, Rönesans ve yeni yöntem arayışı","Bir söyleşi programı, Antik Çağ’dan Rönesans’a felsefenin dönüşümünü ele alıyor.",[["A12",2],["A13",3],["A22",6],["A23",6],["A31",0],["A32",0]]);
/* S5: 1.2,1.3,2.2,3.1,3.2 = 5 */
P(5,"Bilgi ve Yöntem Arayışı","Stoa, Parmenides, bilimsel devrim ve yöntem tartışmaları","Öğrenciler bilginin kaynağı ve yöntemi üzerine çağlar boyu süren tartışmayı inceliyor.",[["A12",3],["A13",4],["A22",7],["A31",1],["A32",1]]);
/* S6: 1.2/1.3, 2.2/2.3, 2.4 = 3 */
P(6,"Felsefenin Büyük Soruları","Varlık, bilgi ve felsefe-din tartışması","Üç kısa metin üzerinden felsefenin büyük sorularına bakılıyor.",[["A13",5],["A23",7],["A24",2]]);
})();
