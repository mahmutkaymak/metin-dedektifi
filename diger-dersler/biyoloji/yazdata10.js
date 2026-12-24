(function(){"use strict";
const {BT,BL,BB,BTEM}=window.YZH;
const LST=[];const CFG={ders:"BİYOLOJİ",kisa:"Biyoloji",sinif:10,kod:"BİY.10",sure:40};
(window.YZSET=window.YZSET||[]).push({cfg:CFG,list:LST});
const sum=a=>a.reduce((x,y)=>x+y.p,0);
const KR=(p,...l)=>{const n=l.length,b=Math.floor(p/n);return l.map((t,i)=>[t,i<n-1?b:p-b*(n-1)])};
const A=(s,p,o,...l)=>({s,p,kr:KR(p,...l),o});
/* U(k,b,c,p,[[soru,örnek,ölçüt1,ölçüt2],...3 alt soru]) */
const U=(k,b,c,p,a)=>{const x=Math.round(p/3),y=Math.round(p/3),z=p-x-y,P=[x,y,z];const al=a.map((t,i)=>A(t[0],P[i],t[1],...t.slice(2)));return{k:"BİY."+k,b,c,p:sum(al),a:al}};
const RENK=["#2A7F9E","#7A5BA8","#2E7A52","#C2603B"];
const PUSH=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI 10",baslik,s);q.forEach(x=>x.a.forEach(y=>{const t=y.kr.reduce((u,v)=>u+v[1],0);if(t!==y.p)console.error("KRITER HATASI 10",baslik,x.k,y.s)}));LST.push({id:"y10_"+i,no:i,baslik,tema,renk:RENK[i-1],giris,q})};
const H=s=>`<div class="hrk">${s}</div>`;
window.YZB={U,PUSH,BT,BL,BB,H,BTEM};
})();
(function(){"use strict";const {U,PUSH,BT,BL,BB,H,BTEM}=window.YZB;
/* S1: 1.3, 1.4, 1.5, 1.6x2, 1.7x2, 1.8 */
PUSH(1,"Enerjinin Yolculuğu (1)","Fotosentez deneyi, kemosentez, sindirim ve hücresel solunum","Bir biyoloji kulübü, canlıların enerjiyi nasıl elde ettiğini deneyler, tablolar ve modellerle inceliyor.",[
U("10.1.3","Fotosentezde kullanılan ve üretilen maddeler",`<p>Su bitkisi (Elodea) bir tüpteki su içine konuyor ve tüp lambaya farklı uzaklıklarda tutuluyor. Her durumda 1 dakikada çıkan kabarcıklar sayılıyor.</p>${BT(["Lambaya uzaklık (cm)","10","20","40"],[["Kabarcık sayısı","30","15","5"]])}<p class="bzn">${BTEM}</p>`,12,[
 ["Deneyin bağımsız ve bağımlı değişkenini yazınız.","Bağımsız: ışığın uzaklığı (ışık şiddeti); bağımlı: dakikada çıkan kabarcık sayısı.","Bağımsız değişken","Bağımlı değişken"],
 ["Tablodaki veriye göre ışık şiddeti ile kabarcık sayısı arasındaki ilişkiyi yazınız.","Lamba yaklaştıkça (ışık şiddeti arttıkça) kabarcık sayısı artar; doğru orantılı bir ilişki vardır.","İlişkinin yönü","Veriyle desteklenmesi"],
 ["Çıkan kabarcıkların hangi gaz olduğunu ve nedenini yazınız.","Oksijen; fotosentezin ışığa bağlı evresinde suyun parçalanmasıyla O₂ açığa çıkar.","Gazın adı (O₂)","Fotosentezle ilişki"]]),
U("10.1.4","Kemosentez hakkında bilgi toplama",`<p>Okyanus tabanındaki sıcak su bacalarının çevresinde ışık ulaşmamasına rağmen zengin bir canlı topluluğu yaşar. Bu topluluğun temelinde H₂S'yi oksitleyen bakteriler bulunur.</p>`,12,[
 ["Bu bakteriler besin üretmek için enerjiyi nereden alır?","H₂S gibi inorganik maddelerin oksidasyonu sırasında açığa çıkan kimyasal enerjiden.","Enerji kaynağı (kimyasal)","İnorganik madde oksidasyonu"],
 ["Kemosentez ile fotosentezi enerji kaynağı açısından karşılaştırınız.","Fotosentezde ışık enerjisi, kemosentezde inorganik maddelerin oksidasyon enerjisi kullanılır; ikisinde de CO₂'den organik besin üretilir.","Enerji kaynağı farkı","Ortak yön (organik besin)"],
 ["Bu bakterilerin ekosistemdeki rolünü yazınız.","Üreticidir; besin zincirinin başlangıcını oluşturur ve diğer canlıların besin ve enerji kaynağıdır.","Üretici olması","Besin zinciri"]]),
U("10.1.5","Sindirim çeşitleri ve yapıları",`${BT(["Canlı","Sindirim yeri","Özellik"],[["Amip","Besin kofulu (hücre içi)","Besin fagositozla alınır"],["Sünger","Hücre içi","Besin hücrelerde sindirilir"],["İnsan","Sindirim kanalı (hücre dışı)","Besin kanalda sindirilir"]])}`,12,[
 ["Hücre içi ve hücre dışı sindirimi sınıflandırınız. Tablodaki canlıları gruplayınız.","Hücre içi: amip, sünger. Hücre dışı: insan.","Hücre içi grup","Hücre dışı grup"],
 ["Hücre içi sindirimde lizozomun görevini yazınız.","Lizozom, besin kofuluyla birleşir ve sindirim enzimleriyle besini parçalar.","Lizozom–besin kofulu","Enzimle sindirim"],
 ["Hücre dışı sindirimin hücre içi sindirime göre bir avantajını yazınız.","Büyük besinler sindirilebilir; sindirim kanalı bölümlere ayrıldığı için işbölümü ve verimli sindirim olur.","Avantajın belirtilmesi","Gerekçe"]]),
U("10.1.6","İnsanda sindirim, emilim ve taşıma (1)",`<p>Bir öğrenci peynirli ekmek yiyor. Ekmekteki nişasta, peynirdeki protein ve yağ sindirim kanalında farklı yerlerde sindiriliyor.</p>`,13,[
 ["Nişastanın sindirimine ağızda hangi enzim başlar? Ürünü nedir?","Tükürük amilazı; nişasta maltoza (disakkarit) parçalanır.","Enzim (amilaz)","Ürün (maltoz)"],
 ["Proteinin sindirimi nerede başlar? Bunu sağlayan iki madde yazınız.","Midede başlar; pepsin ve HCl (mide asidi).","Yer (mide)","Pepsin ve HCl"],
 ["Besinlerin parçalanıp emilmesinin canlı için neden gerekli olduğunu açıklayınız.","Büyük molekül hücre zarından geçemez; basit moleküllere (glikoz, amino asit, yağ asidi) parçalanınca kana geçip hücreye taşınır ve enerji eldesinde kullanılır.","Zarından geçememe","Hücreye taşınma/enerji"]]),
U("10.1.6","İnsanda sindirim, emilim ve taşıma (2)",`<p>İnce bağırsağın iç yüzeyinde parmak şeklinde villus denilen çıkıntılar bulunur. Her villusun içinde kılcal kan damarı ve lenf kılcalı vardır.</p>`,13,[
 ["Villusların varlığı emilimi nasıl artırır?","Yüzey alanını çok artırır; emilen madde miktarı ve hızı artar.","Yüzey alanı","Emilim verimi"],
 ["Glikoz ve amino asitler ile yağ asitleri-gliserol hangi damara geçer?","Glikoz ve amino asitler kılcal kan damarına; yağ asidi ve gliserol lenf kılcalına geçer.","Glikoz/amino asit","Yağ asidi/gliserol"],
 ["Safranın (safra sıvısının) sindirimdeki görevini yazınız.","Enzim içermez; yağları küçük damlacıklara ayırarak (emülsiyon) lipaz enziminin etkisini kolaylaştırır.","Enzim içermemesi","Yağı emülsiyonlaştırma"]]),
U("10.1.7","Hücresel solunum modeli (1)",`${BT(["Evre","Gerçekleştiği yer","Ürün"],[["Glikoliz","Sitoplazma","?"],["Krebs döngüsü","Mitokondri matriksi","?"],["Elektron taşıma sistemi","Mitokondri kristası","?"]])}`,13,[
 ["Tablodaki ürünleri yazınız (başlıca ürünler).","Glikoliz: piruvat, NADH, net 2 ATP. Krebs: CO₂, NADH, FADH₂, ATP. ETS: H₂O ve çok sayıda ATP.","Glikoliz ürünleri","Krebs ve ETS ürünleri"],
 ["Oksijenin ETS'deki görevini yazınız.","Son elektron alıcısıdır; hidrojenle birleşip H₂O oluşturur ve zincirin işlemesini sağlar.","Son elektron alıcısı","Su oluşumu"],
 ["Oksijensiz ortamda hangi evre devam edebilir? Nedeni nedir?","Yalnızca glikoliz devam eder; oksijen gerekmediği için ATP üretimi sınırlı sürer.","Glikoliz","Oksijen gerekmemesi"]]),
U("10.1.7","Hücresel solunum modeli (2)",`<p>Bir öğrenci hücresel solunumu şöyle modelliyor: Glikoz → (sitoplazmada) 2 piruvat → (mitokondride) CO₂ + H₂O + ATP.</p>`,13,[
 ["Modeldeki glikoz ve piruvat sayısını tepkime açısından değerlendiriniz.","1 glikoz parçalanınca 2 piruvat oluşur (glikoliz); model doğrudur.","Sayıların doğrulanması","Glikoliz bilgisi"],
 ["Modele hangi eksik kısmı eklemek gerekir? Yazınız.","Oksijenin kullanımı ve NADH/FADH₂ gibi taşıyıcılar ile Krebs döngüsü eklenmelidir.","Eksiğin belirlenmesi","Doğru ekleme"],
 ["Toplam solunum denklemini yazınız.","C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + enerji (ATP + ısı).","Girenler ve ürünler","Katsayılar ve enerji"]]),
U("10.1.8","Besin gruplarından enerji eldesi",`${BT(["Besin","Enerji (kcal/g)"],[["Karbonhidrat","4"],["Protein","4"],["Yağ","9"]])}`,12,[
 ["Tabloya göre aynı kütlede hangi besin daha çok enerji verir? Nedenini yazınız.","Yağ (9 kcal/g); yağ molekülünde C–H bağları fazla olduğundan oksidasyonda daha çok enerji açığa çıkar.","Doğru besin","Gerekçe"],
 ["Glikozun ve yağ asidinin hücresel solunuma katılma yolunu karşılaştırınız.","Glikoz glikolizle piruvata, yağ asitleri β-oksidasyonla asetil-CoA'ya dönüşüp Krebs'e girer.","Glikoz yolu","Yağ yolu"],
 ["Proteinler enerji için ne zaman kullanılır?","Karbonhidrat ve yağ yetersiz olduğunda amino asitler deaminasyonla enerji için kullanılır.","Ne zaman","Deaminasyon"]]),
]);})();
(function(){"use strict";const {U,PUSH,BT,BL,BB,H,BTEM}=window.YZB;
/* S2: 1.2, 1.4, 1.5x2, 1.6, 1.7x2, 1.8 */
PUSH(2,"Enerjinin Yolculuğu (2)","Fotosentez modeli, kemosentez, sindirim yapıları ve solunum","Bir bilim dergisi, bitkilerden insanlara enerji akışını anlatan bir dosya hazırlıyor.",[
U("10.1.2","Fotosentez modeli",`<p>Bir öğrenci fotosentezi şöyle özetliyor: kloroplastta ışık enerjisi kullanılarak CO₂ ve H₂O'dan glikoz ve O₂ oluşur.</p>`,12,[
 ["Fotosentezin denklemini yazınız.","6CO₂ + 6H₂O + ışık → C₆H₁₂O₆ + 6O₂","Girenler","Ürünler ve ışık"],
 ["Işığa bağlı evrede gerçekleşen iki olayı ve yerini yazınız.","Tilakoit zarında: suyun parçalanması ile O₂ çıkışı, ATP ve NADPH üretimi.","Yer (tilakoit)","İki olay"],
 ["Işıktan bağımsız evrede neler olur? Işığa bağlı evre ile ilişkisini belirtiniz.","Stromada Calvin döngüsüyle CO₂ glikoza dönüşür; ışığa bağlı evrenin ATP ve NADPH'ını kullanır.","Calvin döngüsü","ATP/NADPH ilişkisi"]]),
U("10.1.4","Kemosentez hakkında bilgi toplama",`<p>Topraktaki nitrifikasyon bakterileri amonyağı (NH₃) nitrite ve nitrata dönüştürür. Bu tepkimelerde açığa çıkan enerjiyi besin üretiminde kullanırlar.</p>`,12,[
 ["Bu bakteriler kemosentetik midir? Gerekçesini yazınız.","Evet; ışık yerine inorganik maddenin (NH₃) oksidasyon enerjisini kullanırlar.","Karar","Gerekçe"],
 ["Nitrifikasyonun bitkilere sağlayacağı yararı yazınız.","Bitkiler nitratı kök yoluyla alıp amino asit ve protein sentezinde kullanır.","Nitrat alınması","Protein sentezi"],
 ["Kemosentezin ekosistemdeki önemi nedir?","Işıksız ortamlarda da besin üretimi sağlar ve azot döngüsüne katkıda bulunur.","Işıksız ortamda üretim","Madde döngüsüne katkı"]]),
U("10.1.5","Sindirim çeşitleri ve yapıları (1)",`${BT(["Canlı","Dişler","Bağırsak"],[["Kurt","Keskin","Kısa"],["Kızıl geyik","Öğütücü","Uzun"],["Bozayı","Hem keskin hem öğütücü","Orta"]])}`,13,[
 ["Canlıları beslenme türlerine göre sınıflandırınız.","Kurt: etçil; kızıl geyik: otçul; bozayı: hepçil.","Etçil/otçul","Hepçil"],
 ["Otçullarda bağırsağın uzun olmasının nedenini yazınız.","Selüloz ve bitkisel besinlerin sindirimi uzun sürer; uzun bağırsak sindirim ve emilim için yüzey ve zaman sağlar.","Bitkisel besin/sindirim süresi","Yüzey ve emilim"],
 ["Kurdun dişi yapısı beslenmesine nasıl uygundur?","Keskin dişler eti parçalayıp koparmaya uygundur.","Diş yapısı","Beslenmeyle ilişki"]]),
U("10.1.5","Sindirim çeşitleri ve yapıları (2)",`<p>Bir sünger ile bir sindirim kanalı olan canlı karşılaştırılıyor.</p>`,13,[
 ["Hücre içi sindirim yapan canlıya bir örnek ve sindirimin yeri nedir?","Sünger; sindirim hücrelerin içindeki besin kofullarında olur.","Örnek","Yer"],
 ["Tam (iki delikli) sindirim sisteminin bir yararını yazınız.","Besin tek yönde ilerler; bölümlere ayrılmış kanalda aynı anda alma, sindirme ve atma yapılabilir.","Tek yönlü akış","İşbölümü"],
 ["Mekanik ve kimyasal sindirimi örneklerle ayırınız.","Mekanik: dişlerle çiğneme, mide hareketi. Kimyasal: enzimlerle parçalama (amilaz, pepsin).","Mekanik örneği","Kimyasal örneği"]]),
U("10.1.6","İnsanda sindirim, emilim ve taşıma",`<p>İnce bağırsakta sindirim tamamlanır; emilen besinler kana geçerek karaciğere gelir.</p>`,12,[
 ["Pankreasın sindirimdeki rolünü yazınız.","Pankreas suyu karbonhidrat, protein ve yağ sindiren enzimler ve bikarbonat içerir; ince bağırsağa dökülür.","Enzim içermesi","İnce bağırsakta etki"],
 ["Kalın bağırsakta hangi işlem yapılır?","Su ve bazı mineraller emilir; geri kalan atık dışkı olarak şekillenir.","Su emilimi","Dışkı oluşumu"],
 ["Karaciğerin emilen glikoz için görevini yazınız.","Fazla glikozu glikojen olarak depolar, gerektiğinde kana verir (kan şekerinin dengelenmesi).","Depolama","Kana verme"]]),
U("10.1.7","Hücresel solunum modeli (1)",`<p>Bir hücre glikozdan enerji elde ediyor.</p>${BT(["Evre","ATP kazancı (1 glikoz için)"],[["Glikoliz","Net 2"],["Krebs döngüsü","2"],["Elektron taşıma sistemi","Yaklaşık 28–32"]])}`,13,[
 ["Tabloya göre ATP'nin en çok hangi evrede üretildiğini yazınız ve nedenini açıklayınız.","ETS'de; NADH ve FADH₂ elektronlarının taşınmasıyla oluşan proton farkı ATP sentazı çalıştırır.","Evre (ETS)","Neden"],
 ["Glikolizin hücrede gerçekleştiği yeri ve oksijen gereksinimini yazınız.","Sitoplazma; oksijene gerek yoktur.","Yer","Oksijen durumu"],
 ["Krebs döngüsünde açığa çıkan CO₂'nin kaynağı nedir?","Asetil-CoA'nın karbonları; organik molekülün oksidasyonudur.","Kaynak","Oksidasyon"]]),
U("10.1.7","Hücresel solunum modeli (2)",`<p>Mitokondri zarlarının ve kristalarının sayısı kas hücrelerinde yağ hücrelerine göre daha fazladır.</p>`,13,[
 ["Kas hücresinde mitokondri ve krista sayısının fazla olmasını açıklayınız.","Kas hücresi çok enerji harcar; ETS zarlarda gerçekleştiğinden krista arttıkça ATP üretimi artar.","Enerji gereksinimi","Krista–ATP ilişkisi"],
 ["Modelde mitokondrinin hangi bölümünde hangi evre gerçekleşir? Eşleştiriniz.","Matriks: Krebs döngüsü. Krista: ETS. (Glikoliz sitoplazmada.)","Matriks–Krebs","Krista–ETS"],
 ["O₂ eksikliğinde ETS neden durur?","O₂ son elektron alıcısıdır; yokluğunda elektronlar boşaltılamaz ve zincir durur.","Son alıcı","Zincirin durması"]]),
U("10.1.8","Besin gruplarından enerji eldesi",`<p>Bir sporcu uzun süreli egzersizde önce glikojen sonra yağ depolarını kullanır.</p>`,12,[
 ["Egzersizin başında hangi depo kullanılır? Nedeni nedir?","Glikojen; hızlı glikoz sağlar ve doğrudan glikolizle ATP üretilebilir.","Depo","Neden"],
 ["Yağın daha uzun süreli enerji kaynağı olmasının nedenini yazınız.","Gramı başına daha çok enerji verir; depo miktarı fazladır.","Enerji miktarı","Depo büyüklüğü"],
 ["Besin gruplarının enerji eldesine giriş noktalarını belirtiniz.","Glikoz: glikoliz. Yağ asidi: asetil-CoA. Amino asit: deaminasyondan sonra piruvat/asetil-CoA veya Krebs ara ürünleri.","Glikoz/yağ yolu","Amino asit yolu"]]),
]);})();
(function(){"use strict";const {U,PUSH,BT,BL,BB,H,BTEM}=window.YZB;
/* S3: 1.4, 1.5x2, 1.6x2, 1.7x2, 1.8, 1.9 */
PUSH(3,"Enerjinin Yolculuğu (3)","Kemosentez, sindirim, hücresel solunum ve fermantasyon","Okul laboratuvarında ekmek mayası, yoğurt ve sindirim enzimleriyle yapılan çalışmalar enerji eldesini anlamamıza yardımcı oluyor.",[
U("10.1.4","Kemosentez hakkında bilgi toplama",`<p>Demir bakterileri Fe²⁺ iyonlarını Fe³⁺'e yükseltgeyerek enerji elde eder ve bu enerjiyle CO₂'den besin üretir.</p>`,11,[
 ["Bu olay neden kemosentezdir?","Besin üretimi için ışık yerine inorganik bir maddenin (Fe²⁺) oksidasyon enerjisi kullanılır.","Inorganik madde","Işıksız enerji"],
 ["Bu bakterilerin kullandığı karbon kaynağı nedir?","CO₂ (inorganik karbon); organik besin sentezlenir.","CO₂","Organik besin sentezi"],
 ["Kemosentez ve fotosentezin ortak bir özelliğini yazınız.","İkisi de ototrof beslenmedir; inorganik maddelerden organik besin sentezlerler.","Ototrof","Organik besin"]]),
U("10.1.5","Sindirim çeşitleri ve yapıları (1)",`<p>Hidra ve insan beslenme biçimleri açısından karşılaştırılıyor.</p>`,11,[
 ["Hidranın sindirim sistemini tanımlayınız.","Tek delikli (ağız-anüs ortak) sindirim boşluğu; hem hücre dışı hem hücre içi sindirim yapar.","Tek delik","Sindirim türü"],
 ["İnsanın sindirim kanalının tam olmasının bir yararı nedir?","Besin tek yönde ilerler, bölümler arasında işbölümü olur.","Tek yön","İşbölümü"],
 ["Enzimlerin sindirimdeki işlevini kısaca yazınız.","Besinleri kimyasal olarak küçük birimlere parçalayan biyolojik katalizörlerdir.","Parçalama","Katalizör"]]),
U("10.1.5","Sindirim çeşitleri ve yapıları (2)",`${BT(["Canlı","Mide","Bağırsak"],[["İnek","Dört bölmeli","Çok uzun"],["Aslan","Tek bölmeli","Kısa"],["İnsan","Tek bölmeli","Orta"]])}`,11,[
 ["Tabloya göre otçul canlıyı ve nedenini yazınız.","İnek; dört bölmeli mide ve uzun bağırsak selülozu sindirmeye uygundur.","Otçul olduğu","Yapı gerekçesi"],
 ["Aslanın sindirim yapısını beslenmesine bağlayınız.","Et kolay sindirildiği için bağırsak kısadır.","Et sindirimi","Kısa bağırsak"],
 ["İnsanı hepçil yapan özelliği yazınız.","Hem bitkisel hem hayvansal besini sindirebilen dişler ve orta uzunlukta bağırsak.","Hem bitkisel hem hayvansal","Yapı özelliği"]]),
U("10.1.6","İnsanda sindirim, emilim ve taşıma (1)",`<p>Bir öğrenci midesinde yeterli HCl bulunmayan bir hastalık hakkında araştırma yapıyor.</p>`,11,[
 ["Mide asidinin (HCl) iki görevini yazınız.","Pepsini aktifleştirir ve besindeki mikropları öldürür.","Pepsinin aktifleşmesi","Mikropları öldürme"],
 ["Midenin kendi kendini sindirmemesini sağlayan yapıyı yazınız.","Mukus (mide mukozasının salgıladığı koruyucu tabaka).","Mukus","Koruma"],
 ["Proteinin sindirimi eksik kalırsa vücutta ne olur?","Amino asit eksikliği oluşur; protein sentezi ve hücre onarımı etkilenir.","Amino asit eksikliği","Etkisi"]]),
U("10.1.6","İnsanda sindirim, emilim ve taşıma (2)",`<p>İnce bağırsak, sindirimin tamamlandığı ve emilimin gerçekleştiği yerdir.</p>`,11,[
 ["İnce bağırsakta sindirime katkı yapan iki salgıyı yazınız.","Pankreas suyu ve safra; ince bağırsak salgısı.","Birinci salgı","İkinci salgı"],
 ["Emilen amino asitler kanda nereye taşınır?","Karaciğer portal damarıyla önce karaciğere, oradan tüm hücrelere.","Karaciğer","Hücrelere"],
 ["Besin emiliminin yetersiz olduğu bir durumda hücrelerde neler gözlenir?","ATP üretimi azalır, büyüme ve onarım yavaşlar.","ATP azalması","Büyüme/onarım"]]),
U("10.1.7","Hücresel solunum modeli (1)",`<p>Glikozun parçalanması ve ATP üretimi şu aşamalarda gerçekleşir: Glikoliz → Krebs → ETS.</p>`,11,[
 ["Glikolizde 1 glikozdan kaç piruvat oluşur? Net ATP kaçtır?","2 piruvat; net 2 ATP.","Piruvat sayısı","Net ATP"],
 ["Piruvatın mitokondride asetil-CoA'ya dönüşümünde ne açığa çıkar?","CO₂ ve NADH.","CO₂","NADH"],
 ["Elektron taşıma sisteminde H⁺ gradyanı ATP üretimini nasıl sağlar?","H⁺ ATP sentaz kanalından geçerken ADP + P → ATP sentezi gerçekleşir.","H⁺ geçişi","ATP sentezi"]]),
U("10.1.7","Hücresel solunum modeli (2)",`${BT(["Giren","Çıkan"],[["Glikoz, O₂","CO₂, H₂O, ATP"]])}`,11,[
 ["Solunum sonunda glikozdaki enerji nerede depolanır?","ATP'de; bir kısmı ısı olarak yayılır.","ATP","Isı"],
 ["Solunumda CO₂'nin kaynağını yazınız.","Piruvatın dönüşümü ve Krebs döngüsü.","Piruvat","Krebs"],
 ["Bu model fotosentezle nasıl ilişkilidir?","Fotosentez ürünlerini (glikoz, O₂) kullanır; ürünleri (CO₂, H₂O) fotosentezin girdisidir.","Ürün–girdi ilişkisi","Döngü"]]),
U("10.1.8","Besin gruplarından enerji eldesi",`<p>Bir sporcu iki gün karbonhidratsız beslenmiştir.</p>`,11,[
 ["Vücut ilk olarak hangi depoyu kullanır?","Karaciğer ve kas glikojeni.","Glikojen","Neden"],
 ["Glikojen tükenince hangi besin grubu devreye girer?","Yağlar; yağ asidi oksidasyonu.","Yağ","Oksidasyon"],
 ["Proteinlerin enerji için kullanılması neden istenmez?","Protein yapım-onarım için gerekli; kas kaybı ve atık (üre) artışı olabilir.","Yapısal işlev","Zararı"]]),
U("10.1.9","Fermantasyon deneyi",`<p>Üç tüpe şu karışımlar konmuş ve ağızlarına balon bağlanmıştır: (1) mayalı şekerli su (ılık), (2) mayalı şekerli su (buzdolabı), (3) mayasız şekerli su.</p>${BT(["Tüp","Balon durumu (30 dk)"],[["1","Şişti"],["2","Az şişti"],["3","Değişmedi"]])}`,12,[
 ["Deneyin amacını ve balonu şişiren gazı yazınız.","Sıcaklık ve mayanın fermantasyona etkisini incelemek; CO₂ gazı.","Amaç","Gaz (CO₂)"],
 ["Tüp 1 ve 2'deki farkı yorumlayınız.","Sıcaklık arttıkça enzim aktivitesi ve fermantasyon hızı artar; soğukta yavaşlar.","Fark","Enzim/sıcaklık"],
 ["Tüp 3 deneyde neden kullanılmıştır?","Kontrol grubudur; maya olmadan gaz çıkmadığını gösterir.","Kontrol","Mayanın rolü"]]),
]);})();
(function(){"use strict";const {U,PUSH,BT,BL,BB,H,BTEM}=window.YZB;
/* S4: 1.2, 1.5x2, 1.6x2, 1.7x3, 1.8, 1.9 */
PUSH(4,"Enerjinin Yolculuğu (4)","Fotosentez modeli, sindirim, solunum, enerji kaynakları ve fermantasyon","Bu senaryoda ışık enerjisinin glikoza, glikozun ATP'ye dönüşüm yolunu ve oksijensiz solunumu bir arada inceleyeceksiniz.",[
U("10.1.2","Fotosentez modeli",`<p>Bir öğrenci fotosentezi iki aşamalı bir modelle gösteriyor: (1) Tilakoit zarında ışık, ATP ve NADPH üretir. (2) Stromada CO₂ glikoza dönüşür.</p>`,10,[
 ["Modelde ışığa bağlı evrenin ürünlerini yazınız.","O₂, ATP ve NADPH.","O₂","ATP/NADPH"],
 ["Bu ürünlerden hangileri ikinci evrede kullanılır?","ATP ve NADPH; CO₂'nin glikoza indirgenmesi için.","ATP/NADPH","Calvin döngüsü"],
 ["Işık kesilirse ikinci evre neden bir süre sonra durur?","ATP ve NADPH üretimi durur; Calvin döngüsü enerji ve indirgeyici güç bulamaz.","ATP/NADPH üretimi durur","Sonuç"]]),
U("10.1.5","Sindirim çeşitleri ve yapıları (1)",`${BT(["Canlı","Sindirim sistemi"],[["Planarya","Tek delikli, dallanmış"],["Solucan","İki delikli"],["Sünger","Sindirim kanalı yok"]])}`,10,[
 ["Canlıları tek delikli, iki delikli ve kanalı olmayan olarak sınıflandırınız.","Planarya: tek delikli; solucan: iki delikli; sünger: kanalsız (hücre içi).","Tek/iki delikli","Kanalsız"],
 ["İki delikli sistemin avantajını yazınız.","Tek yönlü akış ve işbölümü; sürekli beslenme mümkündür.","Tek yön","İşbölümü"],
 ["Süngerde sindirim nasıl gerçekleşir?","Yakalayıcı hücreler besini fagositozla alır, besin kofulunda hücre içinde sindirilir.","Fagositoz","Kofulda sindirim"]]),
U("10.1.5","Sindirim çeşitleri ve yapıları (2)",`<p>Geviş getiren hayvanlar yuttukları besini geri getirip yeniden çiğnerler.</p>`,10,[
 ["Gevişin amacını yazınız.","Selülozlu bitki besinini daha iyi öğütmek ve mikroorganizmalarla sindirimini artırmak.","Öğütme","Sindirimi artırma"],
 ["Mide bölmelerinin işlevini kısaca yazınız.","İlk bölmeler besini depolar/fermente eder; son bölme (şirden) asit ve enzimlerle gerçek sindirimi yapar.","Fermantasyon bölümleri","Şirden"],
 ["Selülozun sindirimi için gerekli canlıları yazınız.","Bağırsak/işkembedeki selülozu parçalayan mikroorganizmalar (bakteriler).","Mikroorganizma","Selüloz"]]),
U("10.1.6","İnsanda sindirim, emilim ve taşıma (1)",`<p>Bir öğrenci yağlı yemek yedikten sonra yağın sindirilme yolunu araştırıyor.</p>`,10,[
 ["Yağın sindirimine katkı yapan iki madde yazınız.","Safra (emülsiyon) ve lipaz enzimi.","Safra","Lipaz"],
 ["Sindirim ürünleri nasıl emilir?","Yağ asitleri ve gliserol villus içindeki lenf kılcalına geçer.","Ürünler","Lenf kılcalı"],
 ["Safra kesesi alınmış bir kişide hangi sorun yaşanır?","Yağ sindirimi zorlaşır; yağda çözünen vitaminlerin emilimi azalır.","Yağ sindirimi","Vitamin"]]),
U("10.1.6","İnsanda sindirim, emilim ve taşıma (2)",`<p>Sindirim sisteminde besinler farklı bölümlerde sindirilir.</p>`,10,[
 ["Midede protein sindirimini yapan enzimi ve çalışma ortamını yazınız.","Pepsin; asidik ortam (pH ≈ 2).","Enzim","Ortam"],
 ["İnce bağırsağın emilim için uyumlarını yazınız.","Uzunluk, villus ve mikrovilluslarla geniş yüzey, bol kılcal damar.","Yüzey","Kılcal damar"],
 ["Emilen glikozun hücreye girişi hangi sistemle kolaylaştırılır?","Kana geçer; hormon (insülin) hücrelerin glikozu almasını sağlar.","Kana geçiş","İnsülin"]]),
U("10.1.7","Hücresel solunum modeli (1)",`<p>Bir hücre glikozdan ATP üretiyor. Aşağıdaki şemada Glikoz → Piruvat → Asetil-CoA → CO₂ yolu gösterilmiştir.</p>`,10,[
 ["Şemadaki her adımın gerçekleştiği yeri yazınız.","Glikoz→piruvat: sitoplazma; piruvat→asetil-CoA ve CO₂: mitokondri.","Sitoplazma","Mitokondri"],
 ["Şemaya ETS evresini ekleyiniz. Girdi ve çıktılarını yazınız.","NADH, FADH₂, O₂ → H₂O + ATP.","Girdiler","Çıktılar"],
 ["Her evrede ATP'nin nasıl oluştuğunu karşılaştırınız.","Glikoliz ve Krebs'te substrat düzeyinde; ETS'de oksidatif fosforilasyonla.","Substrat düzeyi","Oksidatif fosforilasyon"]]),
U("10.1.7","Hücresel solunum modeli (2)",`${BT(["Evre","NADH","ATP (net)"],[["Glikoliz","2","2"],["Krebs (2 tur)","6","2"]])}`,10,[
 ["Tabloya göre iki evrede toplam kaç NADH oluşur?","8 NADH.","Toplama","Sonuç"],
 ["NADH'nin görevi nedir?","Elektronları ETS'ye taşır ve ATP sentezini sağlar.","Elektron taşıma","ETS"],
 ["Bir hücrede NADH yeniden yükseltgenemezse ne olur?","Glikoliz ve Krebs durur; ATP üretimi düşer.","Taşıyıcı yetersizliği","Sonuç"]]),
U("10.1.7","Hücresel solunum modeli (3)",`<p>Bir öğrenci glikozdan ATP sentezi için denklemi yazıyor.</p>`,10,[
 ["Solunum denklemini yazınız.","C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP + ısı.","Girenler","Ürünler"],
 ["Enerjinin kaç bölümü ısıya dönüşür? Bu ısının canlı için önemi nedir?","Önemli bir kısmı ısıya dönüşür; vücut sıcaklığını korumada kullanılır.","Isıya dönüşüm","Önemi"],
 ["Solunumun fotosentezle ilişkisini yazınız.","Fotosentez ürünleri solunumda kullanılır; solunum ürünleri fotosentezin ham maddesidir.","Karşılıklılık","Madde döngüsü"]]),
U("10.1.8","Besin gruplarından enerji eldesi",`<p>Aç kalan bir canlı enerji gereksinimini nasıl karşılar?</p>`,10,[
 ["Açlıkta ilk kullanılan enerji kaynağı hangisidir?","Glikojen.","Kaynak","Neden"],
 ["Uzun açlıkta yağ kullanımı nasıl gerçekleşir?","Yağ asitleri oksitlenip asetil-CoA oluşur ve Krebs'e girer.","Oksitlenme","Asetil-CoA"],
 ["Uzun süre açlıkta protein yıkımının sonuçlarını yazınız.","Kas kaybı ve doku zayıflaması; üre atığı artar.","Kas kaybı","Üre"]]),
U("10.1.9","Fermantasyon deneyi",`<p>Süt, yoğurt mayası ile ılık ortamda bekletilince yoğurda dönüşür. Aynı süt buzdolabında bırakılınca yoğurt oluşmaz.</p>`,10,[
 ["Yoğurt oluşumunda hangi fermantasyon gerçekleşir? Ürünü nedir?","Laktik asit fermantasyonu; laktik asit (süt asidi).","Fermantasyon türü","Ürün"],
 ["Buzdolabında yoğurt oluşmamasının nedenini yazınız.","Düşük sıcaklıkta enzim ve bakteri etkinliği düşer; fermantasyon yavaşlar.","Sıcaklık","Enzim/bakteri"],
 ["Alkol fermantasyonu ile laktik asit fermantasyonunun farkını yazınız.","Alkolde etil alkol ve CO₂ oluşur; laktikte yalnızca laktik asit oluşur ve CO₂ çıkmaz.","Alkol fermantasyonu","Laktik asit fermantasyonu"]]),
]);})();
