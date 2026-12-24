(function(){"use strict";
const {BT}=window.YZH;
const LST=[];const CFG={ders:"COĞRAFYA",kisa:"Coğrafya",sinif:10,kod:"COĞ.10",sure:40};
(window.YZSET=window.YZSET||[]).push({cfg:CFG,list:LST});
const sum=a=>a.reduce((x,y)=>x+y.p,0);
const KR=(p,...l)=>{const n=l.length,b=Math.floor(p/n);return l.map((t,i)=>[t,i<n-1?b:p-b*(n-1)])};
const A=(s,p,o,...l)=>({s,p,kr:KR(p,...l),o});
const U=(k,b,c,p,a)=>{const x=Math.round(p/3),y=Math.round(p/3),z=p-x-y,P=[x,y,z];const al=a.map((t,i)=>A(t[0],P[i],t[1],...t.slice(2)));return{k:"COĞ."+k,b,c,p:sum(al),a:al}};
const RENK=["#2A7F9E","#C2603B","#2E7A52","#7A5BA8","#B8860B","#C0506B","#3F7CAC","#8A6D4B","#4F8F7A","#B5651D"];
const PUSH=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI 10",baslik,s);q.forEach(x=>x.a.forEach(y=>{const t=y.kr.reduce((u,v)=>u+v[1],0);if(t!==y.p)console.error("KRITER HATASI 10",baslik,x.k,y.s)}));LST.push({id:"g10_"+i,no:i,baslik,tema,renk:RENK[i-1],giris,q})};
const H=s=>`<div class="hrk">${s}</div>`;
const MAP=o=>H(Vmap(Object.assign({v:"tr",w:420,grid:true,cb:true,al:"Türkiye haritası"},o||{})));
const PIN=(lon,lat,t,c,sd)=>({lon,lat,t,c:c||"#C2603B",sd});
const NOT=`<p class="bzn">Harita ve sayısal değerler öğretim amaçlıdır.</p>`;
window.YZG={U,PUSH,BT,H,MAP,PIN,NOT,V:{}};
})();
(function(){"use strict";const G=window.YZG,{U,BT,H,MAP,PIN,NOT}=G;
/* Her varyant: p puanıyla çağrılır → soru */
G.M={ /* 10.2.2 */
a:p=>U("10.2.2","Mekânsal verilerin altlık haritaya aktarılması",`<p>Bir belediye, taşkın riski için CBS'de katmanlar oluşturuyor.</p>${H(Vlayers())}`,p,[
 ["Katmanların (arazi kullanımı, akarsu, yol, bina) üst üste bindirilmesinin yararını yazınız.","Farklı verilerin aynı harita üzerinde ilişkisi görülür; örneğin taşkın alanındaki yollar ve binalar belirlenir.","Katman mantığı","Analiz yararı"],
 ["Akarsu, yol ve orman için hangi gösterim türlerini (nokta, çizgi, alan) kullanırsınız?","Akarsu ve yol çizgi; orman alan; kuyu ya da okul nokta ile gösterilir.","Çizgi/alan eşleşmesi","Nokta örneği"],
 ["Altlık haritaya veri eklerken doğru konum için neye dikkat edilir?","Koordinat sisteminin aynı olması, ölçeğin uyumu ve verinin güncelliği.","Koordinat/ölçek","Güncellik"]]),
b:p=>U("10.2.2","Mekânsal verilerin altlık haritaya aktarılması",`<p>Haritada okul (A), hastane (B) ve itfaiye (C) konumları işaretlenmiştir. Bir öğrenci bu verileri altlık haritada göstermek istiyor.</p>${MAP({pins:[PIN(32.86,39.93,"A"),PIN(29.0,41.0,"B"),PIN(27.14,38.42,"C")]})}`,p,[
 ["A, B ve C noktalarının coğrafi koordinatlarını haritadan yaklaşık okuyunuz.","Ankara ≈ 39,9°K 32,9°D; İstanbul ≈ 41°K 29°D; İzmir ≈ 38,4°K 27,1°D.","İki koordinatı da okuma","Enlem/boylam doğru"],
 ["Bu üç noktayı hangi veri türüyle (nokta/çizgi/alan) gösterirsiniz? Neden?","Nokta; çünkü her biri ölçekte küçük, tek bir konumdur.","Nokta","Gerekçe"],
 ["Üç noktaya en kısa karayolu bağlantısını göstermek için hangi veri türünü kullanırsınız?","Çizgi; yol bir uzunluktur.","Çizgi","Gerekçe"]])
};
G.T=[ /* 10.3.1 */
p=>U("10.3.1","Yaklaşan levha sınırları",`<p>Şekilde okyanus levhasının kıta levhasının altına daldığı bir sınır gösterilmiştir.</p>${H(Vkesit("yak"))}`,p,[
 ["Bu levha sınırının türünü ve levhaların hareketini yazınız.","Yaklaşan (yakınsayan) sınır; okyanus levhası kıta levhasının altına dalar.","Sınır türü","Hareket"],
 ["Bu sınır boyunca hangi yeryüzü şekilleri ve olaylar görülür?","Dağ sıraları, volkanlar, derin deniz çukurları ve depremler.","Şekiller","Olaylar"],
 ["Bu tür sınırlarda depremlerin sık görülmesinin nedenini yazınız.","Levhalar sıkışır, sürtünme ile enerji birikir ve ani kırılma depremi doğurur.","Sıkışma","Enerjinin boşalması"]]),
p=>U("10.3.1","Uzaklaşan levha sınırları",`${H(Vkesit("uza"))}<p>Şekilde okyanus ortasında magmanın yükseldiği ve levhaların birbirinden ayrıldığı bir sınır gösterilmiştir.</p>`,p,[
 ["Sınırın türünü adlandırınız.","Uzaklaşan (ıraksayan) sınır.","Tür","Hareket"],
 ["Burada oluşan yeryüzü şeklini yazınız.","Okyanus ortası sırtı (rift vadisi); yeni yer kabuğu oluşur.","Şekil","Yeni kabuk"],
 ["Türkiye'de bu sınıra benzer bir bölgeyi yazınız ve gerekçesini belirtiniz.","Ege'de graben (çöküntü) alanları; kabuğun gerilmesiyle oluşur.","Bölge örneği","Gerilme gerekçesi"]]),
p=>U("10.3.1","Yanal atımlı levha sınırları",`${H(Vkesit("yanal"))}<p>İki levha birbirine göre zıt yönlerde kaymaktadır.</p>`,p,[
 ["Bu sınırın türünü ve adını yazınız.","Yanal atımlı (doğrultu atımlı) levha sınırı; fay.","Tür","Fay"],
 ["Türkiye'de bu türden bir fay örneği veriniz.","Kuzey Anadolu Fayı (KAF) ve Doğu Anadolu Fayı (DAF).","Birinci örnek","İkinci örnek"],
 ["Bu fayın yakınında yaşayan insanların alması gereken iki önlemi yazınız.","Depreme dayanıklı yapı ve zemin etüdü; acil durum planı ve toplanma alanları.","Yapı/zemin","Hazırlık planı"]]),
p=>U("10.3.1","Türkiye'nin fay hatları",`<p>Haritada Türkiye'nin iki büyük fay hattı gösterilmiştir.</p>${MAP({fay:true,city:["Ankara","İstanbul","İzmir","Erzurum"]})}`,p,[
 ["Haritadaki fay hatlarının adlarını yazınız.","Kuzey Anadolu Fayı ve Doğu Anadolu Fayı.","KAF","DAF"],
 ["Bu faylardan birinin geçtiği iki bölgeyi yazınız.","KAF: Marmara, Karadeniz'e yakın Orta Anadolu. DAF: Malatya, Kahramanmaraş, Hatay.","Birinci bölge","İkinci bölge"],
 ["Türkiye'de depremlerin sık görülmesinin nedenini yazınız.","Anadolu levhası Avrasya, Arap ve Afrika levhaları arasında sıkışıp batıya kaçar; fay hatları bunun sonucudur.","Levha hareketi","Fay hatları"]]),
p=>U("10.3.1","Depremler ve levhalar",`${BT(["Deprem","Fay","Büyüklük (Mw)"],[["1939 Erzincan","KAF","7,8"],["1999 İzmit","KAF","7,6"],["2023 Kahramanmaraş","DAF","7,7"]])}${NOT}`,p,[
 ["Üç depremin hangi levha hareketine bağlı olduğunu yazınız.","Anadolu levhasının sıkışması ve yanal hareketi; yanal atımlı fay sistemleri.","Levha hareketi","Fay türü"],
 ["Veriye göre depremler arasındaki ortak noktayı yazınız.","Üçü de büyük büyüklüktedir ve yanal atımlı ana fay hatları üzerinde oluşmuştur.","Büyüklük","Fay"],
 ["Büyük depremlerin hasarını azaltmak için hangi çalışmalar yapılır?","Zemin etüdü, dayanıklı yapı, imar planında fay hattından uzaklaşma ve afet eğitimi.","Yapı güvenliği","Planlama/eğitim"]]),
p=>U("10.3.1","Ege'de graben ve horst",`<p>Ege Bölgesi'nde Gediz ve Büyük Menderes gibi ovalar doğu-batı doğrultusunda uzanır; kenarlarında yüksek dağlar vardır.</p>${MAP({rivers:["Gediz"],city:["İzmir"],dag:true})}`,p,[
 ["Bu ovaların oluşumunu levha hareketleriyle açıklayınız.","Kabuğun gerilmesi (kuzey-güney yönlü) ile faylanma; çöken kesim graben, yükselen kesim horst olur.","Gerilme","Graben/horst"],
 ["Ovalar boyunca yerleşmelerin ve tarımın yoğun olmasının nedeni nedir?","Akarsu çökeltileriyle verimli düz ovalar, su ve iklim uygunluğu.","Verimli toprak","Düz arazi/su"],
 ["Bu bölgede deprem riskinin yüksek olmasını açıklayınız.","Gerilme faylarının aktif olması ve kabuğun ince olması.","Aktif faylar","Kabuk hareketi"]]),
p=>U("10.3.1","Fay türleri",`<p>Şekilde farklı fay türleri kesitte gösterilmiştir.</p>${H(Vfay())}`,p,[
 ["Şekildeki fay türlerini adlandırınız.","Normal fay, ters fay ve doğrultu atımlı (yanal) fay.","İki türü","Üçüncü türü"],
 ["Gerilme kuvvetlerinde hangi fay türü oluşur?","Normal fay; blok aşağı kayar.","Tür","Neden"],
 ["Sıkışma kuvvetinde hangi fay türü oluşur?","Ters fay; blok yukarı çıkar.","Tür","Neden"]]),
p=>U("10.3.1","Volkanik dağlar ve levhalar",`<p>Erciyes, Hasandağı ve Ağrı gibi dağlar Türkiye'de volkanik kökenlidir.</p>${MAP({dag:"ad",city:["Ankara","Erzurum","Konya"]})}`,p,[
 ["Bu dağların kökenini yazınız.","Magmanın yeryüzüne çıkıp birikmesiyle oluşmuş volkanik dağlardır.","Kökeni","Magma"],
 ["Volkanizmanın levha sınırlarıyla ilişkisini açıklayınız.","Levha sınırlarında kabuk zayıf olduğu için magma yüzeye kolay çıkar.","Zayıf kabuk","Magma çıkışı"],
 ["Volkanik arazilerin insanlara bir yararını ve bir riskini yazınız.","Yarar: verimli toprak/turizm. Risk: patlama ve kül.","Yarar","Risk"]])
];
})();
(function(){"use strict";const G=window.YZG,{U,BT,H,MAP,PIN,NOT}=G;
G.S=[ /* 10.3.2 aşınma-çözünme, iklim-kayaç */
p=>U("10.3.2","Karstik şekiller",`<p>Toros Dağları'nda kalkerli arazide yağmur suyu kayaçları çözerek mağaralar, dolin ve polyeler oluşturur.</p>${MAP({dag:true,city:["Konya","Adana"]})}`,p,[
 ["Kalkerli arazide çözünmenin nasıl gerçekleştiğini yazınız.","Yağmur suyu havadaki ve topraktaki CO₂'yi çözer, asitli su kalker kayacını (CaCO₃) eritir.","Asitli su","Kalkerin erimesi"],
 ["Dolin, uvala ve polye şekillerini küçükten büyüğe sıralayınız.","Dolin < uvala < polye.","Doğru sıra","Tanımların bilinmesi"],
 ["Karstik arazide yüzey suyunun az olmasının nedenini yazınız.","Su çatlaklardan yer altına süzülür; yüzeyde akarsu az olur.","Süzülme","Yer altı drenajı"]]),
p=>U("10.3.2","Fiziksel ve kimyasal ayrışma",`${BT(["Bölge","İklim","Ağırlıklı ayrışma"],[["A","Soğuk ve nemli","?"],["B","Sıcak ve nemli","?"],["C","Çöl","?"]])}`,p,[
 ["Her bölgede ağırlıklı ayrışmayı yazınız.","A: don olayıyla fiziksel; B: kimyasal; C: sıcaklık farkıyla fiziksel.","A bölgesi","B ve C bölgesi"],
 ["Sıcaklık ve nemin kimyasal ayrışmaya etkisini açıklayınız.","Sıcaklık ve nem arttıkça tepkimeler hızlanır; kayaç daha hızlı çürür.","Sıcaklık","Nem"],
 ["Don olayının kayaçları parçalama mekanizmasını yazınız.","Çatlaklardaki su donarak genleşir, kayaçlar çatlar ve parçalanır.","Donma/genleşme","Parçalanma"]]),
p=>U("10.3.2","İklim ve kayaç ilişkisi",`<p>İki bölgede aynı yağış alan fakat farklı kayaç yapısı vardır: A bölgesinde kalker, B bölgesinde granit.</p>`,p,[
 ["Hangi bölgede çözünme şekilleri daha çok görülür? Nedenini yazınız.","A bölgesinde; kalker suda çözünür, granit çözünmeye dayanıklıdır.","Doğru bölge","Kayaç gerekçesi"],
 ["Kurak iklimde çözünme neden azdır?","Yağış az olduğu için çözücü su azdır.","Yağış","Çözücü su"],
 ["Bir bölgenin yeryüzü şekilleri kayaç ve iklimin birlikte etkisini nasıl yansıtır?","Aynı iklimde farklı kayaç farklı şekil; aynı kayaçta farklı iklim farklı süreç doğurur.","Kayaç etkisi","İklim etkisi"]]),
p=>U("10.3.2","Peribacaları",`<p>Kapadokya'da yumuşak tüf tabakası üzerinde sert bazalt başlıklar yer alır; zamanla yağmur ve rüzgâr aşındırmasıyla peribacaları oluşmuştur.</p>${MAP({pins:[PIN(34.83,38.65,"Kapadokya","#C2603B")],city:["Ankara","Konya"]})}`,p,[
 ["Peribacalarının oluşumunda sert ve yumuşak tabakanın rolünü yazınız.","Yumuşak tüf daha hızlı aşınır; üstteki sert bazalt başlık altındaki tüfü korur ve sütun oluşur.","Yumuşak tüf","Sert başlık"],
 ["Bu şekillerin oluşumunda etkili iki dış kuvveti yazınız.","Yağmur suyu ve rüzgâr.","Birinci","İkinci"],
 ["Peribacalarının zamanla yok olabilmesinin nedenini yazınız.","Aşınma sürer; başlık düşerse sütun hızla aşınır.","Aşınmanın sürmesi","Başlığın kaybı"]]),
p=>U("10.3.2","Mağaralar ve sarkıtlar",`<p>Bir mağarada tavandan sarkan ve zeminden yükselen kireç taşı oluşumları görülür.</p>`,p,[
 ["Sarkıt ve dikitlerin oluşum sürecini açıklayınız.","Kalkerli suyun damlaması sırasında suyun buharlaşıp CO₂ kaybetmesiyle kalsit çöker; sarkıt tavanda, dikit zeminde oluşur.","Damlayan su","Kalsit çökelmesi"],
 ["Sarkıtlar ile dikitler birleşirse ne oluşur?","Sütun.","Sütun","Kısa açıklama"],
 ["Mağara turizminin doğaya riskini ve önlemini yazınız.","Risk: ışık, solunum ve dokunma ile bozulma. Önlem: ziyaretçi sınırı ve korunan yürüyüş yolları.","Risk","Önlem"]]),
p=>U("10.3.2","Kayaç türüne göre aşınma",`${BT(["Kayaç","Dayanıklılık","Aşınmaya tepki"],[["Granit","Yüksek","Zor aşınır"],["Kil","Düşük","Çabuk aşınır"],["Kalker","Orta","Çözünür"]])}`,p,[
 ["Tabloya göre akarsu vadisi hangi kayaçta daha hızlı derinleşir? Gerekçesini yazınız.","Kilde; kolay aşınır.","Kayaç","Gerekçe"],
 ["Aynı iklimde farklı kayaçların farklı şekiller oluşturmasını açıklayınız.","Dayanım ve çözünürlük farkı nedeniyle sert kayaç yüksekte kalır, yumuşak kayaç çukur oluşturur.","Dayanım farkı","Şekil sonucu"],
 ["Çözünebilen kayaçlara örnek veriniz.","Kalker, jips, kayatuzu.","İki örnek","Çözünme gerekçesi"]]),
p=>U("10.3.2","Kuru bölgelerde aşınma",`<p>Çöl bölgelerinde gece-gündüz sıcaklık farkı çok büyüktür ve bitki örtüsü azdır.</p>`,p,[
 ["Kayaçların parçalanma biçimini açıklayınız.","Gündüz ısınıp genleşen, gece soğuyup büzülen kayaç çatlar ve soyulur.","Genleşme-büzülme","Çatlama"],
 ["Bitki örtüsü azlığının aşınmaya etkisini yazınız.","Toprak korunmaz; rüzgâr ve sel aşındırması artar.","Koruma yokluğu","Aşınma artışı"],
 ["Bu süreçte ortaya çıkan bir yeryüzü şekli yazınız.","Mantar kaya, yardang ya da kum denizi.","Şekil","Süreç"]]),
p=>U("10.3.2","Yağış rejimi ve çözünme",`${BT(["Bölge","Yıllık yağış (mm)","Kayaç"],[["Antalya","1000","Kalker"],["Ankara","400","Kalker"]])}${NOT}`,p,[
 ["Hangi bölgede çözünme şekilleri daha gelişkindir? Neden?","Antalya; yağış fazla olduğu için çözünme güçlüdür.","Bölge","Yağış gerekçesi"],
 ["Çözünme ile fiziksel ayrışmayı karşılaştırınız.","Çözünme kimyasal; kayaç su ile erir. Fiziksel ayrışmada kayaç kimyasal değişmeden parçalanır.","Çözünme","Fiziksel ayrışma"],
 ["Karstik bölgelerde tarımın zorlukları nelerdir?","Toprak ince, su yer altına süzülür; polyelerde verimli ama sınırlı alan.","Su sorunu","Toprak sorunu"]])
];
G.V=[ /* 10.3.3 aşınım-birikim */
p=>U("10.3.3","Akarsu aşındırması ve birikimi",`<p>Büyük Menderes Ovası'nda akarsu aşağı çığırında kıvrım yapar ve ağzında delta oluşturur.</p>${MAP({rivers:true,city:["İzmir"]})}`,p,[
 ["Menderes (mendereslerin) oluşumunu açıklayınız.","Eğim azalınca akarsu yan aşındırma yapar; dış kıyıyı aşındırır, iç kıyıda biriktirir ve kıvrım gelişir.","Yan aşındırma","İç/dış kıyı"],
 ["Deltanın oluşumunu yazınız.","Akarsu denize girerken hızı kesilir, taşıdığı materyali ağzında biriktirir.","Hız azalması","Birikim"],
 ["Akarsu kıyısındaki yerleşimlerin taşkın riskini azaltmak için iki önlem yazınız.","Baraj ve taşkın seti; yapılaşmayı taşkın yatağından uzak tutma.","Mühendislik önlemi","Planlama önlemi"]]),
p=>U("10.3.3","Akarsu vadileri",`${BT(["Vadi","Kesit","Bölge"],[["A","V biçimli","Yukarı çığır"],["B","Geniş tabanlı","Aşağı çığır"]])}`,p,[
 ["V biçimli vadinin oluşum nedenini yazınız.","Eğim fazla, akarsu hızlı olduğunda derine aşındırma yapar.","Eğim","Derine aşındırma"],
 ["Aşağı çığırda vadinin geniş tabanlı olmasını açıklayınız.","Eğim azalır; yan aşındırma ve birikim artar, taşkın ovası oluşur.","Eğim azalması","Taşkın ovası"],
 ["Taşkın ovasının tarıma uygunluğunu açıklayınız.","Taşkınlarla gelen alüvyon verimli, düz arazidir.","Alüvyon","Düz arazi"]]),
p=>U("10.3.3","Rüzgâr aşındırması ve birikimi",`<p>Konya Ovası çevresinde kurak dönemlerde rüzgâr ince materyali taşır, bazı yerlerde kum tepeleri oluşur.</p>${MAP({city:["Konya","Ankara"]})}`,p,[
 ["Rüzgâr aşındırmasının hangi iklimlerde etkili olduğunu yazınız.","Bitki örtüsünün az olduğu kurak ve yarı kurak iklimlerde.","İklim","Bitki örtüsü"],
 ["Kum tepelerinin (kumul) oluşumunu açıklayınız.","Rüzgâr hızı düşünce taşıdığı kum birikir.","Hız azalması","Birikim"],
 ["Rüzgâr erozyonuna karşı bir önlem yazınız.","Rüzgâr perdesi ağaçlandırma, nadas düzenleme.","Önlem","Gerekçe"]]),
p=>U("10.3.3","Buzul şekilleri",`<p>Kaçkar Dağları'nda ve Uludağ'da eski buzulların bıraktığı sirk (buzul) gölleri görülür.</p>${MAP({dag:"ad",city:["Trabzon","Erzurum"]})}`,p,[
 ["Sirkin oluşumunu açıklayınız.","Dağ yamacında buzulun oyup geriye çekilmesiyle yarım amfi biçimli çukur oluşur.","Buzul aşındırması","Çukur biçimi"],
 ["U biçimli vadinin V biçimli vadiden farkını yazınız.","U vadisi buzulla, taban geniş ve yamaçlar dik; V vadisi akarsuyla, dar tabanlı.","U vadisi","V vadisi"],
 ["Morenlerin ne olduğunu yazınız.","Buzulların taşıdığı ve biriktirdiği kırıntı yığınlarıdır.","Tanım","Oluşum"]]),
p=>U("10.3.3","Kıyı şekilleri",`<p>Dalga ve akıntılar kıyılarda aşındırma ve biriktirme yapar. Karadeniz ve Akdeniz kıyılarında falezler ve kumsallar görülür.</p>${MAP({city:["Antalya","Trabzon","İstanbul"]})}`,p,[
 ["Falezin oluşumunu açıklayınız.","Dalgalar kıyıdaki kayaç tabanını oyar, üst kısım çöker ve dik yamaç (falez) oluşur.","Dalga aşındırması","Dik yamaç"],
 ["Kumsal ve kıyı kumulunun oluşumunu yazınız.","Dalga ve akıntıların taşıdığı kum kıyıda birikir.","Birikim","Dalga/akıntı"],
 ["Kıyı erozyonunu azaltmak için ne yapılabilir?","Dalgakıran, kıyı koruma setleri ve kıyıda yapılaşmayı sınırlama.","Mühendislik önlemi","Planlama"]]),
p=>U("10.3.3","Birikinti konisi ve yelpazesi",`<p>Dağ eteğinde akarsu eğimin azaldığı yerde materyalini yelpaze gibi yayarak biriktirir.</p>`,p,[
 ["Bu şeklin adını ve oluşum nedenini yazınız.","Birikinti konisi/yelpazesi; eğim azalınca akarsu hızı düşer, materyal birikir.","Ad","Neden"],
 ["Konideki materyalin tane boyutu nasıl değişir?","Tepeden uca doğru iri taştan ince kuma/çamura doğru küçülür.","Tane boyu eğilimi","Gerekçe"],
 ["Birikinti konilerinde yerleşme ve tarımın uygunluğunu yazınız.","Düz, su kaynağına yakın ve verimli; ancak sel riski vardır.","Uygunluk","Risk"]]),
p=>U("10.3.3","Karstik ovalar ve ova oluşumu",`<p>Akarsuların getirdiği alüvyonlar çöküntü alanlarında birikerek ovaları oluşturur.</p>${MAP({city:["Adana","Samsun","İzmir"],rivers:true})}`,p,[
 ["Çukurova, Bafra ve Çarşamba ovalarının ortak oluşum sürecini yazınız.","Akarsuların taşıdığı alüvyonun deniz kıyısında birikmesiyle delta ovaları oluşmuştur.","Alüvyon","Delta"],
 ["Bu ovaların tarımsal önemi nedir?","Verimli toprak ve düz arazi nedeniyle tarım yoğundur.","Toprak","Düzlük"],
 ["Delta ovalarında deniz seviyesi yükselmesinin riski nedir?","Kıyı alçakta olduğundan tuzlanma ve su baskını artar.","Su baskını","Tuzlanma"]]),
p=>U("10.3.3","Heyelan ve kütle hareketleri",`<p>Karadeniz Bölgesi'nde yağışlı dönemlerde yamaçlarda heyelanlar sık görülür.</p>${MAP({city:["Trabzon","Samsun"]})}`,p,[
 ["Heyelanı tetikleyen üç faktör yazınız.","Fazla yağış, eğim ve gevşek zemin; bitki örtüsünün tahribi.","İki faktör","Üçüncü faktör"],
 ["Heyelanın aşınım-birikim açısından açıklamasını yapınız.","Yamaçtaki materyal kayarak aşağıya taşınır ve eteklerde birikir.","Aşınım","Birikim"],
 ["Heyelan riskini azaltmak için iki çalışma yazınız.","Ağaçlandırma, drenaj, yapılaşmayı sınırlama.","Birinci","İkinci"]])
];
})();
(function(){"use strict";const G=window.YZG,{U,BT,H,MAP,PIN,NOT}=G;
G.F=[ /* 10.3.4 saha / sanal saha */
p=>U("10.3.4","Saha çalışması planı",`<p>Okulunuzun yakınındaki bir akarsu vadisinde yeryüzü şekillerini incelemek için saha çalışması yapılacaktır.</p>`,p,[
 ["Çalışmanın amacını ve araştırma sorusunu yazınız.","Amaç: vadi oluşumunda akarsuyun etkisini incelemek. Soru: Vadi kesiti ve yamaç eğimi akarsu aşındırmasını nasıl gösterir?","Amaç","Araştırma sorusu"],
 ["Sahada toplayacağınız üç veriyi yazınız.","Eğim, vadi genişliği, kayaç türü ve tane boyu fotoğrafı gibi.","İki veri","Üçüncü veri"],
 ["Sahada güvenlik için iki kural yazınız.","Grup halinde hareket, uygun ayakkabı/kask, kenara yaklaşmama ve izin alma.","Birinci","İkinci"]]),
p=>U("10.3.4","Sanal saha çalışması",`<p>Bir öğrenci uydu görüntüsünde Çukurova deltasını inceliyor.</p>${H(Vsat())}`,p,[
 ["Uydu görüntüsünden hangi bilgileri elde edebilirsiniz?","Arazi kullanımı, akarsu yatağı, kıyı çizgisi ve yerleşme dağılımı.","İki bilgi","Yorum"],
 ["Sanal saha çalışmasının sahaya göre iki avantajını yazınız.","Zaman/maliyet tasarrufu ve ulaşılması zor yerleri görebilme.","Birinci","İkinci"],
 ["Sanal saha verilerinin eksikliğini nasıl giderirsiniz?","Gerçek saha gözlemiyle doğrulama ve güncel görüntü kullanma.","Doğrulama","Güncel veri"]]),
p=>U("10.3.4","Gözlem formu ve veri",`${BT(["Gözlem noktası","Eğim (°)","Tane boyu"],[["1 (yukarı)","25","Çakıl"],["2 (orta)","12","Kum"],["3 (aşağı)","3","Silt"]])}${NOT}`,p,[
 ["Veriye göre vadi boyunca eğim ve tane boyu nasıl değişir?","Eğim azalır; tane boyu çakıldan silte küçülür.","Eğim","Tane boyu"],
 ["Bu değişimi akarsu enerjisiyle açıklayınız.","Eğim azaldıkça hız ve enerji azalır; iri materyal erken, ince materyal sonra çöker.","Hız/enerji","Çökelme sırası"],
 ["Saha raporunda sonucunuzu nasıl ifade edersiniz?","Veri tablosu, gözlem fotoğrafı ve kısa yorum; sonuç araştırma sorusuna yanıt verir.","Veri sunumu","Sonuç"]]),
p=>U("10.3.4","Harita üzerinde saha gözlemi",`<p>Öğrenciler Ege'de bir graben ovasını inceleyecektir.</p>${MAP({rivers:["Gediz"],city:["İzmir"],dag:true})}`,p,[
 ["Haritadan gözlem rotanızı nasıl seçersiniz?","Ova kesitini kesen, yol ve vadi geçen bir hat; ova, yamaç ve yüksek kesimi içermeli.","Rota","Gerekçe"],
 ["Rota boyunca gözlemlenecek iki yeryüzü şekli yazınız.","Graben ovası ve horst dağ (fay yamacı) ya da akarsu terası.","İki şekil","Yer"],
 ["Elde edilen veriyi haritada nasıl gösterirsiniz?","Nokta, çizgi ve alan sembolleriyle; lejant ile.","Semboller","Lejant"]])
];
G.B=[ /* 10.3.5 yeryüzü şekilleri ve beşerî faaliyetler */
p=>U("10.3.5","Ovalar ve tarım",`<p>Çukurova ve Gediz ovalarında pamuk, narenciye ve sebze üretimi yaygındır.</p>${MAP({city:["Adana","İzmir"],rivers:true})}`,p,[
 ["Yeryüzü şeklinin tarıma etkisini yazınız.","Düz, verimli, sulanabilir ova tarımı kolaylaştırır.","Düzlük","Toprak/su"],
 ["Tarımın doğaya olumsuz etkilerinden iki tanesini yazınız.","Aşırı sulama, toprak tuzlanması, gübre-ilaç kirliliği.","Birinci","İkinci"],
 ["Sürdürülebilir tarım için iki öneri yazınız.","Damla sulama, ürün rotasyonu, bilinçli gübreleme.","Birinci","İkinci"]]),
p=>U("10.3.5","Dağlık alanlarda yaşam",`<p>Doğu Karadeniz yamaçlarında teraslama ile çay ve fındık tarımı yapılır.</p>${MAP({dag:true,city:["Trabzon"]})}`,p,[
 ["Eğimli arazide teraslamanın amacını yazınız.","Toprak kaybını önler ve tarım alanı kazandırır.","Erozyon","Alan kazanımı"],
 ["Eğimin ulaşım ve yerleşmeye etkisini yazınız.","Ulaşım zor ve pahalı, yerleşme dağınıktır.","Ulaşım","Yerleşme"],
 ["Heyelan riski için ne yapılabilir?","Ağaçlandırma, drenaj ve yapılaşma sınırı.","Birinci","İkinci"]]),
p=>U("10.3.5","Kıyılar ve turizm",`<p>Antalya kıyısında plajlar ve falezler turizmi geliştirmiştir.</p>${MAP({city:["Antalya"]})}`,p,[
 ["Kıyı şekillerinin turizme katkısını yazınız.","Plaj, koy ve falez manzarası turistik çekicilik sağlar.","Şekiller","Turizm"],
 ["Turizmin kıyıya olumsuz iki etkisi nedir?","Yapılaşma, kirlilik ve kumsal tahribi.","Birinci","İkinci"],
 ["Kıyı turizminde sürdürülebilirlik için iki öneri veriniz.","Kıyı kenar çizgisi, ziyaretçi kapasitesi, atık yönetimi.","Birinci","İkinci"]]),
p=>U("10.3.5","Madencilik ve yeryüzü şekilleri",`<p>Zonguldak çevresinde taşkömürü yeraltı madenciliği yapılır.</p>${MAP({city:["İstanbul","Samsun"],pins:[PIN(31.8,41.45,"Zonguldak")]})}`,p,[
 ["Madenciliğin yeryüzü şekillerine etkisini yazınız.","Açık ocaklar, tüneller ve atık yığınları ile arazi şekli değişir.","Şekil değişimi","Atık"],
 ["Madencilik sonrası çevre için iki önlem yazınız.","Rehabilitasyon, ağaçlandırma ve atık depolama.","Birinci","İkinci"],
 ["Madenciliğin yöre ekonomisindeki rolünü yazınız.","İstihdam ve sanayi hammaddesi sağlar.","İstihdam","Hammadde"]]),
p=>U("10.3.5","Boğazlar ve geçitler",`<p>İstanbul ve Çanakkale boğazları ulaşımda önemli geçitlerdir.</p>${MAP({city:["İstanbul"],pins:[PIN(26.4,40.2,"Çanakkale","#2A7F9E","l")]})}`,p,[
 ["Boğazların oluşumunu yazınız.","Eski akarsu vadilerinin deniz suyuyla dolması (ria) ve tektonik hareketler.","Vadi","Deniz yükselmesi"],
 ["Boğazların ulaşıma etkisini yazınız.","Deniz ulaşımı ve köprü/tünel gerektirir; stratejik geçittir.","Deniz ulaşımı","Stratejik önem"],
 ["Boğazlardaki yoğun gemi trafiğinin riskini yazınız.","Kaza, kirlilik ve hava kirliliği.","Risk","Önlem"]])
];
G.Y=[ /* 10.4.1 yerleşme yeri seçimi */
p=>U("10.4.1","Yerleşme yeri seçiminde su",`<p>Haritada Konya, Ankara ve Diyarbakır işaretlidir. Dicle ve Fırat çevresi eski çağlardan beri yerleşim görmüştür.</p>${MAP({rivers:true,city:["Ankara","Konya","Diyarbakır"]})}`,p,[
 ["Akarsu kıyılarında yerleşmenin nedenlerini yazınız.","İçme ve sulama suyu, verimli tarım, ulaşım ve savunma.","İki neden","Gerekçe"],
 ["Su kaynağının az olduğu yerlerde yerleşme nasıl olur?","Kaynak, kuyu ve vaha çevresinde toplu yerleşme.","Dağılış","Neden"],
 ["Taşkın riskini göz önünde bulundurarak yerleşme yeri nasıl seçilir?","Taşkın yatağından yüksek, eğimi uygun zeminli yerler.","Yer seçimi","Gerekçe"]]),
p=>U("10.4.1","Topografya ve iklim",`${BT(["Yerleşme","Yükselti (m)","İklim"],[["Erzurum","1850","Karasal, soğuk"],["Antalya","30","Akdeniz"],["Trabzon","30","Nemli ılıman"]])}`,p,[
 ["Tabloya göre iklim ve yükseltinin yerleşme sıklığına etkisini yazınız.","Düşük yükseltideki ılıman bölgelerde nüfus ve yerleşme yoğunluğu daha yüksektir.","Yükselti","İklim"],
 ["Yüksek yerlerde yerleşme biçimi nasıldır?","Dağınık ve seyrek; kış zordur.","Biçim","Neden"],
 ["Erzurum'da konutlar nasıl uyum sağlamıştır?","Isı yalıtımı, kışlık yakıt depolama ve ısıtma sistemleri.","Uyum","Örnek"]]),
p=>U("10.4.1","Ulaşım ve yerleşme",`<p>Haritada Ankara ve İstanbul gibi büyük kentler ulaşım yollarının kavşağında yer alır.</p>${MAP({city:["Ankara","İstanbul","İzmir","Adana"]})}`,p,[
 ["Ulaşım ağının yerleşme gelişimine etkisini yazınız.","Kavşak noktaları ticareti, nüfusu ve hizmetleri toplar.","Ticaret","Nüfus"],
 ["Büyük kentlerin ulaşım kavşaklarında kurulması nasıl bir avantaj sağlar?","Mal ve insan akışı, pazar ve hizmet alanını genişletir.","Akış","Pazar"],
 ["Kentlerin plansız büyümesinin bir sorununu yazınız.","Trafik, çarpık yapılaşma, yeşil alan kaybı.","Sorun","Çözüm"]]),
p=>U("10.4.1","Tarihsel gelişim",`<p>Birçok eski kent savunmaya uygun tepeler ya da liman koylarında kurulmuştur.</p>${MAP({city:["İstanbul","İzmir","Trabzon"]})}`,p,[
 ["Savunma ve liman koyunun yerleşme seçimindeki rolünü yazınız.","Doğal koruma ve güvenli demirleme alanı.","Savunma","Liman"],
 ["Teknolojinin gelişimi yerleşme yeri seçimini nasıl değiştirmiştir?","Su ve ulaşım taşınabildiği için yerleşme ovalarda ve kıyılarda genişleyebilir.","Teknoloji","Etki"],
 ["Gelişmiş yerleşmelerin dayandığı üç temel faktörü yazınız.","Su, topografya/iklim ve ulaşım ya da ekonomik faaliyet.","İki faktör","Üçüncü"]]),
p=>U("10.4.1","Afet riski ve yerleşme",`<p>Fay hattı ve heyelan alanlarında yerleşme riski artar.</p>${MAP({fay:true,city:["İstanbul","Erzurum"]})}`,p,[
 ["Fay hattı üzerinde yerleşmenin riskini yazınız.","Deprem anında yapı hasarı, can kaybı olasılığı artar.","Risk","Gerekçe"],
 ["Yerleşme planında alınacak önlemler nelerdir?","Zemin etüdü, yapı denetimi ve afet toplanma alanları.","Zemin","Yapı"],
 ["Afet risk haritası yerleşme planına nasıl katkı sağlar?","Riskli alanlar belirlenir, yapılaşma sınırlanır.","Harita","Sınırlama"]])
];
G.K=[ /* 10.4.2 yerleşme fonksiyonları */
p=>U("10.4.2","Yerleşmelerin fonksiyonları (1)",`${BT(["Yerleşme","Öne çıkan faaliyet"],[["Antalya","Turizm"],["Zonguldak","Madencilik"],["Bursa","Sanayi"],["Trabzon","Liman/ticaret"]])}${MAP({city:["Antalya","Bursa","Trabzon"],pins:[PIN(31.8,41.45,"Zonguldak")]})}`,p,[
 ["Tablodaki yerleşmeleri fonksiyonlarına göre gruplayınız.","Turizm: Antalya; madencilik: Zonguldak; sanayi: Bursa; ticaret/liman: Trabzon.","İki doğru","Diğer iki"],
 ["Bir yerleşmenin birden fazla fonksiyonu olabilir mi? Örnek veriniz.","Evet; İstanbul hem sanayi hem ticaret hem turizm merkezidir.","Karar","Örnek"],
 ["Fonksiyonun yerleşmenin gelişimine etkisini yazınız.","Fonksiyon nüfus, iş imkânı ve hizmetleri belirler.","Nüfus/iş","Hizmet"]]),
p=>U("10.4.2","Yerleşmelerin fonksiyonları (2)",`<p>Kırsal yerleşmeler tarım, hayvancılık ya da ormancılıkla ilişkilidir; kentler sanayi, ticaret ve hizmet merkezleridir.</p>`,p,[
 ["Kırsal ve kentsel yerleşmeyi iki ölçütle karşılaştırınız.","Kırsal: nüfus az, birincil faaliyet; kentsel: nüfus çok, ikincil/üçüncül faaliyet.","Nüfus","Faaliyet"],
 ["Kentsel fonksiyonlara üç örnek yazınız.","Sanayi, ticaret, ulaşım, eğitim, sağlık, turizm.","İki","Üçüncü"],
 ["Kırdan kente göçün iki sonucu nedir?","Kentte nüfus baskısı ve kırda nüfus kaybı.","Kent","Kır"]]),
p=>U("10.4.2","Yerleşmelerin fonksiyonları (3)",`${MAP({city:["Ankara","İstanbul","İzmir"]})}<p>Ankara yönetim, İstanbul ticaret ve finans, İzmir limanı ile öne çıkar.</p>`,p,[
 ["Ankara'nın fonksiyonunu yazınız ve nedenini belirtiniz.","Yönetim (başkent); devlet kurumları buradadır.","Fonksiyon","Neden"],
 ["İstanbul ve İzmir'in liman fonksiyonunun ekonomik katkısını yazınız.","Dış ticaret, taşımacılık ve istihdam sağlar.","Dış ticaret","İstihdam"],
 ["Başkent olmanın kent büyümesine etkisini yazınız.","Kurumlar, nüfus ve hizmetler artar.","Nüfus","Hizmet"]]),
p=>U("10.4.2","Yerleşmelerin fonksiyonları (4)",`<p>Bir köy, balıkçılık ve turizmle geçinmektedir. Köyde otel ve restoran sayısı artmaktadır.</p>`,p,[
 ["Köyün fonksiyonundaki değişimi yazınız.","Tarım/balıkçılıktan turizme kayış; hizmet fonksiyonu artmıştır.","Önceki","Yeni"],
 ["Bu değişimin köye bir faydasını ve bir zararını yazınız.","Fayda: gelir ve iş; zarar: yapılaşma ve çevre baskısı.","Fayda","Zarar"],
 ["Köyün fonksiyonunu belirlemede kullanılacak üç veri nedir?","Meslek dağılımı, işyeri türleri ve gelir kaynakları.","İki veri","Üçüncü"]])
];
})();
(function(){"use strict";const G=window.YZG;
const X=(kod,ad,metin,subs,ek)=>p=>G.U(kod,ad,`<p>${metin}</p>${ek||""}${G.NOT}`,p,subs);
const BT=window.YZH.BT;
/* T: 10.3.1 */
G.T.push(
X("10.3.1","Kuzey Anadolu Fay Hattı","Kuzey Anadolu Fayı, Karlıova'dan Marmara Denizi'ne uzanan ve sağ yönde yanal atım gösteren etkin bir fay hattıdır. 1999'da İzmit (Kocaeli) ve Düzce depremleri bu hat üzerinde olmuştur.",[
 ["Bu fayın atım türünü yazınız.","Sağ yanal atımlı (doğrultu atımlı) faydır.","Atım yönü","Tür"],
 ["Fay hattının geçtiği iki bölge veya ili yazınız.","Erzincan, Bolu, Sakarya, Kocaeli gibi.","Birinci","İkinci"],
 ["Bu hat üzerinde deprem riskinin yüksek olmasının nedenini yazınız.","Anadolu levhası ile Avrasya levhası arasındaki sürekli hareket enerji biriktirir ve kırılmalara yol açar.","Levha hareketi","Enerji birikimi"]]),
X("10.3.1","Doğu Anadolu Fay Hattı","Doğu Anadolu Fayı, Karlıova'dan Hatay yönüne uzanan sol yanal atımlı bir faydır. 6 Şubat 2023'te Kahramanmaraş merkezli depremler bu bölgede yaşanmıştır.",[
 ["Fayın atım türünü yazınız.","Sol yanal atımlı faydır.","Atım yönü","Tür"],
 ["Bu fay hangi levhaların hareketiyle ilgilidir?","Anadolu levhası ile Arap levhasının hareketiyle.","Birinci levha","İkinci levha"],
 ["Fay hattındaki yerleşmeler için iki önlem yazınız.","Depreme dayanıklı yapı, zemin etüdü ve afet eğitimi.","Yapı önlemi","Hazırlık önlemi"]]),
X("10.3.1","Depreme hazırlık","Bir okul, deprem öncesi alınacak önlemler için bir plan hazırlıyor. Plan; yapı güvenliği, toplanma alanı ve afet eğitimi başlıklarını içeriyor.",[
 ["Deprem öncesinde yapılabilecek iki önlem yazınız.","Yapıları yönetmeliğe uygun yapmak, eşyaları sabitlemek, tatbikat yapmak.","Önlem 1","Önlem 2"],
 ["Toplanma alanının neden önemli olduğunu yazınız.","Deprem sonrası güvenli, açık ve ulaşılabilir bir yer sağlar; kaybı azaltır.","Güvenlik","Düzen"],
 ["Okulun yerleşim yeri seçiminde fay hattına uzaklık neden dikkate alınmalıdır?","Fay yakınında yer hareketi ve hasar riski daha yüksektir.","Risk","Gerekçe"]]),
X("10.3.1","Kıvrım dağları","Alp–Himalaya kuşağında yer alan Toroslar, levhaların sıkışması sonucu oluşmuş kıvrım dağlarıdır.",[
 ["Kıvrım dağlarının oluşumunu yazınız.","Levhaların yaklaşması ile tortul tabakalar sıkışıp kıvrılarak yükselir.","Sıkışma","Kıvrılma"],
 ["Bu tür dağlarda sık görülen bir olayı yazınız.","Depremler (ve bazı alanlarda volkanizma).","Olay","Neden"],
 ["Toros Dağları'nın iklim üzerindeki bir etkisini yazınız.","Akdeniz'den gelen nemi tutarak yağış farkı oluşturur; iç kesimlerde yağış azalır.","Etki","Gerekçe"]]),
X("10.3.1","Okyanus ortası sırtlar","Atlas Okyanusu'nun ortasında kuzey–güney doğrultusunda uzanan sırt boyunca levhalar birbirinden uzaklaşır; İzlanda bu sırt üzerinde yer alır.",[
 ["Bu sınırın türünü yazınız.","Uzaklaşan (ıraksayan) levha sınırı.","Tür","Hareket"],
 ["Bu sınırda yeni okyanus tabanının nasıl oluştuğunu yazınız.","Levhalar açılırken magma yükselir, soğuyup katılaşarak yeni kabuk oluşturur.","Magma","Katılaşma"],
 ["İzlanda'da volkanik olayların sık görülme nedenini yazınız.","Ada, uzaklaşan sınır üzerindedir; magma yüzeye yakın çıkar.","Konum","Magma"]]),
X("10.3.1","Pasifik Ateş Çemberi","Pasifik Okyanusu çevresinde volkanların ve depremlerin yoğun olduğu kuşağa Pasifik Ateş Çemberi denir.",[
 ["Bu kuşakta yoğun depremlerin nedenini yazınız.","Burada levhalar yaklaşır ve dalma-batma gerçekleşir; sürtünme depremlere neden olur.","Levha hareketi","Deprem"],
 ["Bu kuşakta oluşan iki yeryüzü şekli yazınız.","Volkanik dağlar ve derin okyanus çukurları.","Birinci","İkinci"],
 ["Japonya'nın bu kuşakta bulunmasının yaşamına etkisini yazınız.","Deprem ve tsunami riski yüksektir; yapılar depreme dayanıklı yapılır.","Risk","Önlem"]]),
X("10.3.1","Volkanik şekiller","Erciyes ve Hasandağı sönmüş volkanik dağlardır; Nemrut ise krater gölü bulunan bir volkandır.",[
 ["Volkan ve krater kavramlarını kısaca tanımlayınız.","Volkan, magmanın yeryüzüne çıktığı yerde oluşan şekildir; krater ağız çukurudur.","Volkan","Krater"],
 ["Volkanik arazilerin tarıma etkisini yazınız.","Lav ve kül ayrışınca verimli toprak oluşur.","Olumlu etki","Gerekçe"],
 ["Volkanik dağların turizme katkısını yazınız.","Kayak, doğa yürüyüşü ve göl turizmi gibi faaliyetlere olanak verir.","Faaliyet","Katkı"]]));
/* S: 10.3.2 */
G.S.push(
X("10.3.2","Don olayı","Yüksek dağlarda gündüz kaya çatlaklarına giren su geceleri donarak genleşir.",[
 ["Don olayının kayaçları parçalama biçimini yazınız.","Donan su hacmi artırarak çatlakları genişletir; kaya parçalanır.","Genleşme","Parçalanma"],
 ["Bu olayın hangi iklim bölgelerinde etkili olduğunu yazınız.","Soğuk ve yüksek dağlık alanlarda; gece-gündüz sıcaklığı sıfır dolayında değişen yerlerde.","İklim","Gerekçe"],
 ["Oluşan parçalanmış materyale ne ad verilir?","Mekanik ayrışma ürünü; kaya parçaları (moloz/ yamaç molozu).","Ad","Açıklama"]]),
X("10.3.2","Soyulma","Çöllerde gündüz kayalar çok ısınır, gece hızla soğur.",[
 ["Bu sıcaklık değişiminin kaya üzerindeki etkisini yazınız.","Isınma ve soğuma ile genleşip büzülen kaya kabuk kabuk soyulur.","Genleşme","Soyulma"],
 ["Bu olayın etkili olduğu iklimi yazınız.","Kurak ve yarı kurak, günlük sıcaklık farkı yüksek iklimler.","İklim","Gerekçe"],
 ["Nemli bölgelerde bu olay neden daha az etkilidir?","Nem sıcaklık farkını azaltır; kimyasal ayrışma öne çıkar.","Nem","Sonuç"]]),
X("10.3.2","Granitin ayrışması","Nemli ve sıcak bölgelerde granit kimyasal ayrışmaya uğrar ve yüzeyi ufalanır.",[
 ["Kimyasal ayrışmada suyun rolünü yazınız.","Su, mineralleri çözer ve tepkimeleri hızlandırır.","Çözme","Tepkime"],
 ["Sıcaklığın etkisini yazınız.","Sıcaklık arttıkça kimyasal tepkimeler hızlanır.","Hız","Gerekçe"],
 ["Bu süreçte oluşan ürünün toprak oluşumuna katkısını yazınız.","Ayrışmış materyal ana maddeyi oluşturur; organik maddeyle toprağa dönüşür.","Ana madde","Toprak"]]),
X("10.3.2","Toprak oluşumu","Bir yamaçta ana kaya zamanla ayrışarak üstte ince bir toprak tabakasına dönüşmüştür.",[
 ["Toprak oluşumunda etkili iki faktörü yazınız.","İklim, ana kaya, bitki örtüsü ve zaman.","Birinci","İkinci"],
 ["Bitki örtüsünün toprak oluşumuna katkısını yazınız.","Organik madde (humus) sağlar; kökler kayayı çatlatır ve toprağı tutar.","Humus","Kök"],
 ["Dik yamaçlarda toprak neden ince kalır?","Yağmur ve yerçekimi ile taşınma fazladır; birikim az olur.","Taşınma","Eğim"]]),
X("10.3.2","Obruklar","Konya Ovası'nda yeraltı sularının kalkerli ve evaporitli tabakaları çözmesiyle çöken çukurlara obruk denir.",[
 ["Obruğun oluşum sürecini yazınız.","Yeraltı suyu kayacı çözer, altta boşluk oluşur ve tavan çöker.","Çözünme","Çökme"],
 ["Bu şekil hangi kayaç alanlarında oluşur?","Kalker, jips gibi çözünebilen kayaçlarda.","Kayaç","Gerekçe"],
 ["Obruk oluşumunu hızlandıran insan etkisini yazınız.","Aşırı su çekimi ve yeraltı suyu seviyesinin düşmesi.","Etken","Sonuç"]]),
X("10.3.2","Kayaçların su geçirimliliği","Kalker çatlaklıdır ve suyu geçirir; kil ise suyu geçirmez.",[
 ["Kalkerli arazilerde yüzey suyunun az olmasının nedenini yazınız.","Su, çatlaklardan yeraltına sızar.","Sızma","Çatlak"],
 ["Geçirimsiz arazide göl ve bataklıkların oluşmasını açıklayınız.","Su yeraltına inemez, yüzeyde birikir.","Birikim","Gerekçe"],
 ["Bu özelliklerin tarım üzerindeki etkisini yazınız.","Geçirimli arazide sulama gerekir; geçirimsiz arazide su birikmesi tarımı zorlaştırabilir.","Etki 1","Etki 2"]]),
X("10.3.2","Kaya türü ve aşınma direnci","Bir yamaçta sert bazalt tabakası, altındaki yumuşak tüf tabakasından daha geç aşınmıştır.",[
 ["Bu durumun nedenini yazınız.","Sert kayaçlar aşınmaya dayanıklıdır; yumuşaklar hızla aşınır.","Dayanıklılık","Aşınma"],
 ["Sonuçta ortaya çıkan yeryüzü şeklini yazınız.","Sert tabakanın korunduğu çıkıntılar ve basamaklı şekiller (ör. mesa/peribacası).","Şekil","Gerekçe"],
 ["Bu şekillerin turizme katkısını yazınız.","Doğal güzellik oluşturur; gezi ve fotoğraf turizmini artırır.","Katkı","Örnek"]]));
})();
(function(){"use strict";const G=window.YZG;
const X=(kod,ad,metin,subs)=>p=>G.U(kod,ad,`<p>${metin}</p>${G.NOT}`,p,subs);
/* V: 10.3.3 */
G.V.push(
X("10.3.3","Kıyı kumulları","Rüzgârın kıyıda kuru kumları taşıyıp biriktirmesiyle kum tepecikleri (kumul) oluşur.",[
 ["Kumulların oluşumunu açıklayınız.","Rüzgâr kumu taşır, engel veya hız kesilen yerde biriktirir.","Taşıma","Birikim"],
 ["Kumulların kıyıda koruyucu bir görevini yazınız.","Dalga ve fırtınaya karşı doğal set görevi görür.","Görev","Gerekçe"],
 ["Kumulların korunması için bir önlem yazınız.","Üzerinde yapılaşmayı sınırlamak ve bitkilendirme.","Önlem","Gerekçe"]]),
X("10.3.3","Dalga aşındırması","Falez, kıyıda dalgaların kayalık yamacı aşındırması sonucu oluşan dik basamaktır.",[
 ["Falezin oluşumunu yazınız.","Dalgalar yamacın dibini oyar; üst kısım çöker ve dik yamaç oluşur.","Aşındırma","Çökme"],
 ["Falezli kıyıların yerleşmeye etkisini yazınız.","Dik yamaç yapılaşmayı ve limancılığı zorlaştırır.","Etki","Gerekçe"],
 ["Falez gerilemesini yavaşlatmak için bir önlem yazınız.","Dalgakıran, yamaç ağaçlandırma ve yapılaşmayı geriye çekme.","Önlem","Gerekçe"]]),
X("10.3.3","Delta ovaları","Çukurova, Bafra ve Çarşamba gibi ovalar akarsuların denize taşıdığı materyalle oluşmuştur.",[
 ["Delta ovalarının oluşumunu yazınız.","Akarsu ağızda hızını kaybeder, getirdiği alüvyonu biriktirir.","Hız","Birikim"],
 ["Bu ovaların tarıma elverişli olma nedenini yazınız.","Alüvyonlu, verimli ve düz arazidir; su kolay sağlanır.","Toprak","Eğim"],
 ["Deltaların taşkın riski taşımasının nedenini yazınız.","Düz, alçak ve akarsu ağzında olduğu için su kolay taşar.","Eğim","Konum"]]),
X("10.3.3","Buzul vadileri","Yüksek dağlarda kar sınırı üstünde buzullar oluşur; Kaçkarlar ve Erciyes'te geçmiş buzul izleri vardır.",[
 ["Buzul aşındırmasıyla oluşan bir şeklin adını ve özelliğini yazınız.","Sirk veya U biçimli vadi; buzulun tabanı ve yanları oymasıyla oluşur.","Ad","Özellik"],
 ["Buzulların taşıdığı materyalin biriktiği şekli yazınız.","Moren (buzul çökeli) yığınları.","Şekil","Gerekçe"],
 ["Buzul göllerinin turizme katkısını yazınız.","Doğa yürüyüşü ve yayla turizmini çeker.","Katkı","Örnek"]]),
X("10.3.3","Heyelanlar","Yağışlı mevsimde eğimli ve gevşek materyalli bir yamaçta toprak kayması yaşanmıştır.",[
 ["Heyelanı hazırlayan iki doğal etken yazınız.","Eğim, bol yağış, gevşek zemin ve bitki örtüsünün azlığı.","Etken 1","Etken 2"],
 ["İnsanın heyelanı artıran bir faaliyetini yazınız.","Ormanı yok etme, yamacı kazma, yoğun yapılaşma.","Faaliyet","Etki"],
 ["Heyelanı azaltmak için iki önlem yazınız.","Ağaçlandırma, istinat duvarı ve drenaj.","Önlem 1","Önlem 2"]]),
X("10.3.3","Taşkın ovaları","Akarsuyun taşma döneminde yatağın çevresine getirdiği alüvyonla düz taşkın ovaları oluşur.",[
 ["Taşkın ovasının oluşumunu yazınız.","Taşan su materyali bırakır ve ova zamanla yükselir.","Taşma","Birikim"],
 ["Taşkın ovalarında tarım avantajını yazınız.","Alüvyonlu verimli toprak ve su bulunur.","Toprak","Su"],
 ["Taşkın ovasında yerleşimin riskini yazınız.","Taşkın baskınları ve ürün-mal kaybı.","Risk","Önlem"]]),
X("10.3.3","Rüzgâr aşındırması","Kurak bölgelerde rüzgâr, kum taneleriyle kayaları aşındırır.",[
 ["Rüzgâr aşındırmasında rol oynayan iki süreci yazınız.","Savurma (deflasyon) ve kum taneleriyle sürtünme (aşındırma).","Savurma","Sürtünme"],
 ["Bu aşındırmanın en etkili olduğu alanları yazınız.","Bitki örtüsünün az olduğu çöller ve kurak bölgeler.","Alan","Gerekçe"],
 ["Bitki örtüsünün rüzgâr aşınmasına etkisini yazınız.","Kökler toprağı tutar ve rüzgâr hızını keser; aşınmayı azaltır.","Kök","Hız"]]),
X("10.3.3","Karstik ovalar","Kalkerli arazide çözünmeyle oluşan büyük çukurlara polye denir; tabanı verimli ve düzdür.",[
 ["Polyenin oluşumunu yazınız.","Kalker çözünür, çukur genişler ve düz tabanlı ova oluşur.","Çözünme","Genişleme"],
 ["Polye tabanında tarımın yapılabilmesinin nedenini yazınız.","Toprak birikir, taban düzdür ve su bulunur.","Toprak","Eğim"],
 ["Polyede kış taşkınlarının nedenini yazınız.","Yağış fazlasını ponorlar çabuk boşaltamaz.","Yağış","Ponor"]]));
/* F: 10.3.4 */
G.F.push(
X("10.3.4","Saha gözlem planı: akarsu","Bir grup, yakındaki akarsuyun debisini, vadi biçimini ve taşıdığı materyali incelemek için saha çalışması yapacaktır.",[
 ["Saha çalışması öncesi yapılacak iki hazırlığı yazınız.","Amaç belirleme, harita ve araç gereç hazırlama, izin alma.","Hazırlık 1","Hazırlık 2"],
 ["Gözlem sırasında toplanacak iki veri türünü yazınız.","Fotoğraf, ölçüm, not ve örnek alma.","Veri 1","Veri 2"],
 ["Verilerin raporlanmasında kullanılabilecek iki araç yazınız.","Tablo, grafik, harita ve fotoğraf.","Araç 1","Araç 2"]]),
X("10.3.4","Saha çalışmasında güvenlik","Öğrenciler eğimli ve kayalık bir alanda saha çalışması yapacaktır.",[
 ["Alınması gereken iki güvenlik önlemini yazınız.","Uygun kıyafet ve ayakkabı, grupla hareket, hava durumu kontrolü.","Önlem 1","Önlem 2"],
 ["Çevreye zarar vermemek için yapılacak bir davranışı yazınız.","Çöp bırakmamak, bitki ve kayaçlara zarar vermemek.","Davranış","Gerekçe"],
 ["Saha çalışması neden planlı olmalıdır?","Zaman, güvenlik ve veri doğruluğunu sağlar.","Zaman","Doğruluk"]]),
X("10.3.4","Sanal saha: volkanik arazi","Bir sınıf, çevrim içi harita ve uydu görüntüleriyle Nemrut Krater Gölü bölgesini inceleyecektir.",[
 ["Sanal saha çalışmasının bir avantajını yazınız.","Zaman ve maliyet tasarrufu; ulaşılması zor alanlar görülebilir.","Avantaj","Gerekçe"],
 ["Sanal sahada bir sınırlılığı yazınız.","Yerinde ölçüm ve doğrudan gözlem yapılamaz.","Sınırlılık","Gerekçe"],
 ["Uydu görüntüsünden hangi veriler okunabilir?","Yer şekli, göl, bitki örtüsü ve yerleşme dağılışı.","Veri 1","Veri 2"]]));
/* B: 10.3.5 */
G.B.push(
X("10.3.5","Yaylacılık","Doğu Karadeniz'de yaz aylarında insanlar ve hayvanlar yüksek düzlüklere (yaylalara) çıkar.",[
 ["Yaylacılığın yer şekilleriyle ilişkisini yazınız.","Yüksek, düz ve otlak alanlar hayvancılığa elverişlidir.","Yer şekli","Otlak"],
 ["Yaylacılığın bir ekonomik ve bir kültürel yönünü yazınız.","Ekonomik: hayvancılık; kültürel: şenlik ve gelenekler.","Ekonomik","Kültürel"],
 ["Yayla turizminin olası bir çevre etkisini yazınız.","Yapılaşma ve kalabalık otlak ve doğayı bozar.","Etki","Önlem"]]),
X("10.3.5","Sulama ve ova tarımı","Düz ve alüvyonlu ovalarda pamuk, mısır ve sebze yetiştirilir; sulama yaygındır.",[
 ["Düz arazinin tarıma sağladığı iki kolaylığı yazınız.","Makine kullanımı ve sulama kolaylığı.","Kolaylık 1","Kolaylık 2"],
 ["Aşırı sulamanın bir olumsuz etkisini yazınız.","Tuzlanma ve yeraltı suyunun azalması.","Etki","Gerekçe"],
 ["Verimli ovalarda yapılaşmanın tarıma etkisini yazınız.","Tarım alanı daralır; gıda üretimi azalır.","Etki","Gerekçe"]]),
X("10.3.5","Dağ geçitleri ve ulaşım","Toros ve Kuzey Anadolu dağları arasındaki geçitlerden karayolu ve demiryolu geçer.",[
 ["Dağ geçitlerinin ulaşım için önemini yazınız.","Dağları aşmayı kolaylaştırır; ticareti ve yerleşmeyi destekler.","Önem","Gerekçe"],
 ["Dağlık arazide ulaşım zorluğunun iki nedenini yazınız.","Eğim, kış koşulları, heyelan ve yapım maliyeti.","Neden 1","Neden 2"],
 ["Tünel ve viyadüklerin sağladığı faydayı yazınız.","Mesafe ve süreyi kısaltır, güvenliği artırır.","Mesafe","Güvenlik"]]),
X("10.3.5","Kıyı ovaları ve limanlar","Akdeniz kıyısındaki alçak ve korunaklı koylar liman kenti gelişimini destekler.",[
 ["Limanlar için elverişli iki kıyı özelliğini yazınız.","Korunaklı koy ve yeterli deniz derinliği.","Özellik 1","Özellik 2"],
 ["Liman kentinin ekonomiye bir katkısını yazınız.","Ticaret ve ulaşım merkezi olur; iş imkânı sağlar.","Katkı","Gerekçe"],
 ["Kıyı turizminin çevreye bir olumsuz etkisini yazınız.","Kıyı kirliliği ve doğal alanların yapılaşması.","Etki","Önlem"]]));
/* Y: 10.4.1 */
G.Y.push(
X("10.4.1","Kuruluş yeri: kıyı","Bir kıyı kenti hem liman hem ticaret için uygundur.",[
 ["Kıyı yerleşmesinin iki avantajını yazınız.","Ulaşım ve ticaret, balıkçılık ve ılıman iklim.","Avantaj 1","Avantaj 2"],
 ["Kıyı yerleşmesinin bir riskini yazınız.","Deniz seviyesi artışı, tsunami ve fırtına.","Risk","Gerekçe"],
 ["Bu kentin gelişiminde liman neden etkilidir?","Ticareti ve göçü artırır; kent büyür.","Ticaret","Nüfus"]]),
X("10.4.1","Kuruluş yeri: yamaç","Eğimli bir yamaçta kurulan köyün evleri güney yönünde sıralanmıştır.",[
 ["Evlerin güneye bakmasının nedenini yazınız.","Güneş ışığı fazla alır; kışın ısınma kolaylaşır.","Işık","Isınma"],
 ["Yamaç yerleşmesinin bir zorluğunu yazınız.","Ulaşım ve yapılaşma maliyeti, heyelan riski.","Zorluk","Gerekçe"],
 ["Köy için bir tarım alanı yönetimi önerisi yazınız.","Basamaklandırma ile tarım yapma.","Öneri","Gerekçe"]]),
X("10.4.1","Kuruluş yeri: dağ yamacı ve su","Kaynak suyunun yakınında kurulan eski bir köy günümüzde yol kenarına doğru büyümüştür.",[
 ["Köyün kaynak yakınında kurulmasının nedenini yazınız.","Su ihtiyacının karşılanması.","Su","Gerekçe"],
 ["Köyün yol kenarına doğru büyümesinin nedenini yazınız.","Ulaşım ve ticaret kolaylığı.","Ulaşım","Ticaret"],
 ["Büyüme sırasında dikkat edilmesi gereken iki doğal etken yazınız.","Taşkın ve heyelan riski.","Etken 1","Etken 2"]]));

})();
(function(){"use strict";const G=window.YZG,{PUSH}=G;
const PT={6:[17,17,17,17,16,16],7:[15,15,14,14,14,14,14],8:[13,13,13,13,12,12,12,12],9:[12,12,11,11,11,11,11,11,10]};
/* senaryo tanımları: [kod, varyant indeksi] */
const DEF=[
[1,"Haritacının Günlüğü","Harita, levhalar, aşınma, birikim, saha ve insan faaliyetleri",[["M",0],["T",0],["S",0],["V",0],["F",0],["B",0]]],
[2,"Kentin Yeri, Yerin Kenti","Mekânsal veri, tektonik, aşınma, birikim ve yerleşme",[["M",1],["T",3],["S",1],["S",3],["V",1],["V",4],["B",1],["Y",0],["K",0]]],
[3,"Depremden Ovaya","Tektonik, aşınma, birikim, saha ve yerleşme",[["T",1],["T",4],["S",2],["V",2],["F",1],["B",2],["B",3],["Y",1]]],
[4,"Kaya, Su ve Kent","Tektonik, aşınma, birikim ve yerleşme",[["T",2],["S",4],["S",5],["V",3],["V",5],["Y",2],["Y",3],["K",1]]],
[5,"Toros'tan Delta'ya","Tektonik, karstik, akarsu ve yerleşme",[["T",5],["T",6],["S",6],["S",7],["V",6],["V",0],["Y",4],["Y",0],["K",2]]],
[6,"Fay Hattından Kıyıya","Tektonik, aşınma, birikim, saha ve insan",[["T",3],["S",0],["V",4],["F",2],["B",4],["B",0]]],
[7,"Dağ, Akarsu, Şehir","Tektonik, aşınma, birikim, saha ve yerleşme",[["T",0],["T",6],["S",3],["S",5],["V",1],["V",2],["F",3],["Y",1],["K",3]]],
[8,"Yerin Hikâyesi","Tektonik, aşınma, birikim, saha, insan ve yerleşme",[["T",4],["S",1],["V",5],["F",0],["B",1],["Y",2]]],
[9,"Gözlemci Coğrafyacılar","Tektonik, aşınma, birikim, saha ve insan",[["T",2],["S",6],["V",6],["V",3],["F",1],["B",3],["B",4]]],
[10,"Yer Şekillerinin İzinde","Tektonik, aşınma, birikim ve saha",[["T",1],["T",5],["S",7],["S",4],["V",0],["V",1],["F",2]]]
];
const USED={};
DEF.forEach(([i,ad,tema,L])=>{const pts=PT[L.length];if(!pts){console.error("PT yok",i,L.length);return}
 const q=L.map(([k,v],j)=>{const arr=G[k];let f;if(Array.isArray(arr)){const u=(USED[k]=USED[k]||0);USED[k]=u+1;if(u>=arr.length)console.error('VARYANT YETMIYOR',k,u);f=arr[u%arr.length]}else f=(v===0?arr.a:arr.b);return f(pts[j])});
 PUSH(i,ad,tema,"Bu senaryoda yeryüzünün yapısını, şekillerini ve insanla ilişkisini haritalar ve verilerle yorumlayacaksınız.",q)});
})();
