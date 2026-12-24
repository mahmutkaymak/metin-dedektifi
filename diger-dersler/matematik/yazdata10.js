(function(){"use strict";
const {BT}=window.YZH;
const LST=[];const CFG={ders:"MATEMATİK",kisa:"Matematik",sinif:10,kod:"MAT.10",sure:40};
(window.YZSET=window.YZSET||[]).push({cfg:CFG,list:LST});
const sum=a=>a.reduce((x,y)=>x+y.p,0);
const KR=(p,...l)=>{const n=l.length,b=Math.floor(p/n);return l.map((t,i)=>[t,i<n-1?b:p-b*(n-1)])};
const RENK=["#2A7F9E","#7A5BA8","#2E7A52","#C2603B","#B8860B","#C0506B"];
const U=(k,b,c,p,a)=>{const x=Math.round(p/2),P=[x,p-x];const al=a.map((t,i)=>({s:t[0],p:P[i],kr:KR(P[i],...t.slice(2)),o:t[1]}));return{k:"MAT."+k,b,c,p:sum(al),a:al}};
const PUSH=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI 10",baslik,s);q.forEach(x=>x.a.forEach(y=>{const t=y.kr.reduce((u,v)=>u+v[1],0);if(t!==y.p)console.error("KRITER HATASI 10",baslik,x.k,y.s.slice(0,30),t,y.p)}));LST.push({id:"t10_"+i,no:i,baslik,tema,renk:RENK[i-1],giris,q})};
const BLU="#2A7F9E",RED="#C2603B",GRN="#2E7A52";
const FG=o=>`<div class="hrk">${MG(o)}</div>`;
const GG=o=>`<div class="hrk">${Vgeo(o)}</div>`;
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const fmt=x=>String(x).replace(".",",");
const pc=(a,b)=>fmt((Math.round(1000*a/b)/10).toFixed(1));
const F={};window.YZM10={U,PUSH,BT,FG,GG,gcd,lcm,fmt,pc,F,BLU,RED,GRN};
})();
(function(){"use strict";const {U,BT,pc,F}=window.YZM10;
/* iki kategorik değişken: satır = grup, sütun = durum */
const CAT=(ctx,tbl,r,c,d,kind)=>p=>{const [a,b]=[d[0][0],d[0][1]],[e,f]=[d[1][0],d[1][1]],t1=a+b,t2=e+f,T=t1+t2;
 const r11=Math.round(1000*a/t1)/10,r21=Math.round(1000*e/t2)/10,diff=Math.abs(r11-r21);
 const tab=BT([tbl,c[0],c[1],"Toplam"],[[r[0],a,b,t1],[r[1],e,f,t2],["Toplam",a+e,b+f,T]]);
 const yan=BT([tbl,c[0]+" (%)",c[1]+" (%)"],[[r[0],"?","?"],[r[1],"?","?"]]);
 const ilis=diff>=10;
 const A1=[`Her satır için ${c[0]} ve ${c[1]} koşullu göreli sıklıklarını yüzde olarak (onda birler basamağına yuvarlayarak) hesaplayıp yandaki tabloya yazınız.`,
  `${r[0]}: ${c[0]} ${pc(a,t1)}%, ${c[1]} ${pc(b,t1)}%; ${r[1]}: ${c[0]} ${pc(e,t2)}%, ${c[1]} ${pc(f,t2)}%.`,"Satır toplamlarına göre oran (payda doğru)","Dört yüzdenin doğru hesabı"];
 let A2;
 if(kind==="neden")A2=[`Bu gözlem sonuçlarına dayanarak "${r[0]}" grubunda olmanın "${c[0]}" durumuna neden olduğu söylenebilir mi? Gerekçelendiriniz.`,`Hayır. Gözlemsel veride ilişki neden-sonuç kanıtlamaz; başka etkenler (gizli değişkenler) olabilir.`,"İlişki ≠ neden-sonuç yargısı","Gizli değişken/gözlemsel veri gerekçesi"];
 else A2=[`Hesapladığınız yüzdelerden yararlanarak iki değişken arasında bir ilişki olup olmadığını açıklayınız.`,ilis?`İki grupta ${c[0]} oranları belirgin biçimde farklıdır (${pc(a,t1)}% ve ${pc(e,t2)}%, fark ≈ ${(Math.round(diff*10)/10).toString().replace(".",",")} puan); bu yüzden değişkenler arasında ilişki vardır.`:`İki grupta ${c[0]} oranları birbirine çok yakındır (${pc(a,t1)}% ve ${pc(e,t2)}%); değişkenler arasında belirgin bir ilişki görülmemektedir.`,"Oranların karşılaştırılması","Doğru sonuç ve gerekçe"];
 return U("10.6.1",ctx[0],`<p>${ctx[1]}</p>${tab}${yan}`,p,[A1,A2])};
const D=[
 [["Müzik ve alışveriş süresi","Bir okul projesinde öğrenciler marketlerde çalan müzik türü ile müşterilerin markette kalma süresi arasındaki ilişkiyi araştırıyor."],"Müzik türü",["Klasik","Pop"],["15 dk veya kısa","15 dk'dan uzun"],[[30,75],[87,48]],"ilis"],
 [["Spor yapma ve uyku","Bir lisede öğrencilere düzenli spor yapıp yapmadıkları ve gece en az 8 saat uyuyup uyumadıkları sorulmuştur."],"Spor durumu",["Düzenli spor yapan","Yapmayan"],["8 saat veya fazla","8 saatten az"],[[96,64],[54,86]],"ilis"],
 [["Kitap okuma ve ders başarısı","Bir okulda öğrencilerin haftalık kitap okuma alışkanlığı ve dönem sonu not ortalamasının 70'in üzerinde olması incelenmiştir."],"Okuma alışkanlığı",["Haftada 3+ saat okuyan","Daha az okuyan"],["Ortalama ≥ 70","Ortalama < 70"],[[110,40],[75,75]],"neden"],
 [["Ulaşım türü ve okula varış","Okula yürüyerek ya da servisle gelen öğrencilerin geç kalıp kalmadığı bir ay boyunca kaydedilmiştir."],"Ulaşım",["Yürüyerek","Servisle"],["Geç kaldı","Zamanında"],[[18,162],[20,180]],"ilis"],
 [["Telefon kullanımı ve odaklanma","Öğrencilerin ders sırasında telefonlarını yanında bulundurup bulundurmaması ile ders sonu mini testten en az 7 doğru yapıp yapmadığı kaydedilmiştir."],"Telefon",["Yanında","Çantada/kapalı"],["≥ 7 doğru","< 7 doğru"],[[44,96],[90,50]],"neden"],
 [["Kantin tercihi","Bir okulda 9. ve 10. sınıf öğrencilerinin kantinde sebze tabağı tercih edip etmediği sorulmuştur."],"Sınıf",["9. sınıf","10. sınıf"],["Sebze tabağı","Başka"],[[42,78],[56,84]],"ilis"],
 [["Kütüphane üyeliği","Bir mahallede kütüphane üyeliği olan ve olmayan kişilerin yıl içinde en az 5 kitap ödünç alıp almadığı incelenmiştir."],"Üyelik",["Üye","Üye değil"],["≥ 5 kitap","< 5 kitap"],[[135,45],[24,96]],"ilis"],
 [["Bisiklet kullanımı","Bir ilçede bisiklet yolu olan ve olmayan mahallelerde yaşayanların haftada en az bir kez bisiklet kullanıp kullanmadığı sorulmuştur."],"Mahalle",["Bisiklet yolu olan","Olmayan"],["Kullanıyor","Kullanmıyor"],[[84,116],[36,164]],"neden"],
 [["Kahvaltı ve derse katılım","Bir okulda kahvaltı yapan ve yapmayan öğrencilerin ilk ders aktif katılım durumu gözlenmiştir."],"Kahvaltı",["Yapan","Yapmayan"],["Aktif katıldı","Katılmadı"],[[120,30],[45,75]],"ilis"],
 [["Çevrim içi ders ve sınav","Çevrim içi destek dersine katılan ve katılmayan öğrencilerin matematik sınavından geçip geçmediği kaydedilmiştir."],"Destek dersi",["Katılan","Katılmayan"],["Geçti","Kaldı"],[[88,22],[132,33]],"ilis"],
 [["Gönüllülük ve okul memnuniyeti","Gönüllülük kulübüne üye olan ve olmayan öğrencilere okuldan memnun olup olmadıkları sorulmuştur."],"Kulüp",["Üye","Üye değil"],["Memnun","Memnun değil"],[[70,30],[130,120]],"ilis"],
 [["Tatil tercihi","Bir turizm ofisi, 18–30 yaş ve 31+ yaş müşterilerin deniz ya da kültür turu tercih ettiğini kaydetmiştir."],"Yaş grubu",["18–30","31+"],["Deniz turu","Kültür turu"],[[90,60],[75,75]],"ilis"],
 [["Sağlıklı beslenme ve enerji","Öğrencilerin sebze-meyve tüketimi ile gün içi kendilerini enerjik hissetme durumu sorulmuştur."],"Tüketim",["Her gün","Haftada 2 veya az"],["Enerjik","Enerjik değil"],[[102,48],[54,96]],"neden"]
];
F.C61=D.map(d=>CAT(d[0],d[1],d[2],d[3],d[4],d[5]));
})();
(function(){"use strict";const {U,BT,gcd,lcm,fmt,pc,F}=window.YZM10;
/* 6.2 başkalarının yorumlarını değerlendirme */
F.E62=[
p=>U("10.6.2","Reklam iddiası",`<p>Bir gazete haberi: "Spor salonuna giden 200 kişiden 150'si formda olduğunu söylüyor; demek ki spor formda olmak için çok etkili." Haberde şu tablo verilmiştir.</p>${BT(["","Formda","Formda değil","Toplam"],[["Spor yapan","150","50","200"],["Spor yapmayan","0","0","0"]])}`,p,[
 ["Haberdeki yorumun veri açısından neden yetersiz olduğunu açıklayınız.","Karşılaştırma grubu (spor yapmayanlar) yoktur; koşullu göreli sıklıklar karşılaştırılamaz.","Karşılaştırma grubunun eksikliği","Koşullu sıklık kavramı"],
 ["Yorumun geçerli olması için hangi veriye ihtiyaç vardır? Örnek tablo kurarak açıklayınız.","Spor yapmayan kişilerden de form durumu verisi; iki grubun oranı karşılaştırılmalı.","Gerekli veri","Örnek tablo/karşılaştırma"]]),
p=>U("10.6.2","Anket sonucu yorumu",`<p>Bir öğrenci, 100 kişilik ankette kızların %60'ının, erkeklerin %40'ının "okumayı severim" dediğini görüp şu sonucu yazmıştır: "Kızlar erkeklerden daha çok okur." Ankete yalnızca okul kütüphanesine gelen öğrenciler katılmıştır.</p>${BT(["","Okumayı sever","Sevmez","Toplam"],[["Kız","30","20","50"],["Erkek","20","30","50"]])}`,p,[
 ["Tablodan öğrencinin yüzdelerinin doğru olup olmadığını kontrol ediniz.","Kız: 30/50 = %60; erkek: 20/50 = %40; doğrudur.","Kız oranı","Erkek oranı"],
 ["Örneklem biçiminin sonucu genellemeyi nasıl etkiler? Açıklayınız.","Yalnız kütüphaneye gelenler seçildiği için örneklem yanlıdır; sonuç tüm kızlara/erkeklere genellenemez.","Yanlı örneklem","Genelleme sınırı"]]),
p=>U("10.6.2","Toplam ve koşullu oran karışıklığı",`<p>Bir belediye şu açıklamayı yapmıştır: "Bisiklet kullanan 120 kişinin 90'ı bu yıl yeni başlamıştır; yani yeni başlayanlar hep bisiklete yöneliyor." Veri aşağıdadır.</p>${BT(["","Bisiklet kullanıyor","Kullanmıyor","Toplam"],[["Yeni başlayan","90","210","300"],["Eskiden beri","30","170","200"]])}`,p,[
 ["Her satır için bisiklet kullanma oranını hesaplayınız.","Yeni başlayan: 90/300 = %30; eskiden beri: 30/200 = %15.","Yeni başlayan","Eskiden beri"],
 ["Belediyenin cümlesindeki hatayı koşullu oran kavramıyla açıklayınız.","Cümle 120 kişi içindeki payı (%75) söylüyor; asıl soru yeni başlayanların kaçının bisiklet kullandığıdır (%30). Payda yanlış seçilmiş.","Payda hatası","Doğru yorum"]]),
p=>U("10.6.2","Tabloyu yorumlama: tatlı ve mutluluk",`<p>Bir blog yazısında "Tatlı yiyenlerin %80'i kendini mutlu hissediyor; tatlı mutluluk getirir" deniyor. Tablo yazıdan alınmıştır.</p>${BT(["","Mutlu","Mutlu değil","Toplam"],[["Tatlı yiyen","160","40","200"],["Yemeyen","160","40","200"]])}`,p,[
 ["İki grupta mutlu olanların oranını hesaplayıp karşılaştırınız.","Her ikisinde de 160/200 = %80; oranlar eşit.","Oran hesabı","Karşılaştırma"],
 ["Blog yazarının sonucu hakkındaki görüşünüzü yazınız.","Veri tatlı yemekle mutluluk arasında ilişki göstermiyor; oranlar eşit olduğundan iddia desteklenmez.","İlişki yok sonucu","Gerekçe"]]),
p=>U("10.6.2","Grup büyüklüğü ve yorum",`<p>İki sınıfta kütüphane kartı alanlar: 9/A'da 18 kişiden 12'si, 9/B'de 30 kişiden 15'i kart almıştır. Bir öğrenci "9/B'de daha çok kişi kart aldı (15 > 12); 9/B daha ilgilidir." diyor.</p>`,p,[
 ["Her sınıf için kart alanların oranını hesaplayınız.","9/A: 12/18 ≈ %66,7; 9/B: 15/30 = %50.","9/A oranı","9/B oranı"],
 ["Öğrencinin sonucunu değerlendiriniz.","Sayılar farklı grup büyüklüklerinde karşılaştırılamaz; oranlara göre 9/A daha ilgilidir.","Mutlak sayı–oran ayrımı","Doğru sonuç"]])
];
/* 1.1 asal çarpanlar ve bölenler */
F.N11=[
p=>U("10.1.1","Bahçe tasarımı",`<p>Alanı 180 m² olan dikdörtgen biçiminde bir bahçe yapılacaktır. Kenar uzunlukları metre cinsinden tam sayıdır. Kenar uzunluklarının yer değiştirmesi farklı tasarım sayılmayacaktır.</p>`,p,[
 ["180 sayısını asal çarpanlarına ayırarak pozitif bölen sayısını bulunuz.","180 = 2²·3²·5; (2+1)(2+1)(1+1) = 18 bölen.","Asal çarpanlara ayırma","Bölen sayısı formülü"],
 ["Kaç farklı bahçe tasarımı yapılabileceğini ve çevresi en küçük olan bahçenin kenarlarını yazınız.","18/2 = 9 farklı tasarım; en küçük çevre: 12 ve 15 (çevre 54 m).","Tasarım sayısı","En küçük çevre"]]),
p=>U("10.1.1","Tam kare olma koşulu",`<p>Bir sayı üretim makinesi, 72 sayısı ile çarpıldığında sonucu tam kare yapan en küçük doğal sayıyı arıyor.</p>`,p,[
 ["72 sayısını asal çarpanlarına ayırınız.","72 = 2³·3².","Çarpanlara ayırma","Üslerin doğru yazılması"],
 ["72 ile çarpıldığında tam kare yapan en küçük doğal sayıyı bulunuz ve gerekçelendiriniz.","Tam karede asal çarpanların üsleri çifttir; 2'nin üssü 3 tek olduğundan 2 ile çarpılır: 72·2 = 144 = 12².","Tek üssün belirlenmesi","En küçük sayı"]]),
p=>U("10.1.1","Çift bölenler",`<p>Bir spor kulübü 360 üyeyi eşit gruplara ayırmak istiyor. Grup sayısı olarak kullanılabilecek sayılar 360'ın bölenleridir.</p>`,p,[
 ["360 sayısının asal çarpanlarına ayrılmış biçimini ve pozitif bölen sayısını bulunuz.","360 = 2³·3²·5; (3+1)(2+1)(1+1) = 24 bölen.","Çarpanlara ayırma","Bölen sayısı"],
 ["Bölenlerden kaç tanesinin çift olduğunu bulunuz.","Çift bölende 2'nin üssü en az 1 olmalı: 3·3·2 = 18 çift bölen.","2'nin üssü seçimi","Çarpım ilkesi"]]),
p=>U("10.1.1","Bölen sayısı belli sayı",`<p>2^a · 3^b biçimindeki bir sayının tam 12 pozitif böleni vardır ve a > b ≥ 1'dir.</p>`,p,[
 ["Bölen sayısı için (a+1)(b+1) = 12 koşulunu yazıp a ve b için mümkün olan çiftleri bulunuz.","(a+1)(b+1) = 12: a+1 = 6, b+1 = 2 → a = 5, b = 1; a+1 = 4, b+1 = 3 → a = 3, b = 2. (a+1 = 12 ise b = 0 uygun değil.)","Bölen sayısı denklemi","Uygun çiftler"],
 ["Bu çiftlere karşılık gelen sayıları hesaplayınız.","2⁵·3 = 96 ve 2³·3² = 72.","Birinci sayı","İkinci sayı"]]),
p=>U("10.1.1","Asal çarpan ve bölünebilme",`<p>Bir okul 126 öğrenciyi, her sıraya eşit sayıda öğrenci oturacak ve sıra sayısı 1'den büyük olacak biçimde dizmek istiyor.</p>`,p,[
 ["126'nın asal çarpanlarını bulup pozitif bölenlerini listeleyiniz.","126 = 2·3²·7; bölenler: 1, 2, 3, 6, 7, 9, 14, 18, 21, 42, 63, 126.","Asal çarpanlar","Bölenlerin listesi"],
 ["Sıra sayısı 1'den büyük ve her sırada en az 5 öğrenci olacak şekilde kaç farklı dizilim olduğunu bulunuz.","Sıra sayısı s>1 ve 126/s ≥ 5 → s ∈ {2,3,6,7,9,14,18,21}: 8 dizilim.","Koşulların uygulanması","Dizilim sayısı"]]),
p=>U("10.1.1","Ortak çarpan problemi",`<p>Bir sayı hem 2⁴·3 hem 2²·3²·5 sayılarının böleni olmak zorundadır.</p>`,p,[
 ["Verilen iki sayıyı hesaplayıp ortak bölenlerin üslerle nasıl bulunduğunu açıklayınız.","48 ve 180; ortak bölenlerde her asalın üssü iki üssün küçüğünü geçmez: 2²·3.","Sayıların hesabı","Ortak bölen kuralı"],
 ["Bu iki sayının ortak bölen sayısını bulunuz.","EBOB = 2²·3 = 12; (2+1)(1+1) = 6 ortak bölen.","EBOB","Bölen sayısı"]])
];
})();
(function(){"use strict";const {U,BT,gcd,lcm,F}=window.YZM10;
const hm=m=>{const h=Math.floor(m/60),mm=m%60;return String(h).padStart(2,"0")+":"+String(mm).padStart(2,"0")};
F.N12=[
p=>{const L=lcm(18,24);const cnt=Math.floor((18*60-8*60)/L)+1;return U("10.1.2","Otobüs seferleri",`<p>Terminalden A hattı 08:00'dan başlayarak 18 dakikada bir, B hattı 08:00'dan başlayarak 24 dakikada bir saat 18:00'a kadar (18:00 dâhil) hareket etmektedir.</p>`,p,[
 ["İki hattın otobüsleri 08:00'dan sonra ilk kez kaçta aynı anda hareket eder?",`EKOK(18, 24) = ${L} dakika; ${hm(8*60+L)}.`,"EKOK'un bulunması","Saatin yazılması"],
 ["08:00 ile 18:00 arasında (08:00 ve 18:00 dâhil) iki hattın kaç kez aynı anda hareket ettiğini bulunuz.",`600 dakika / ${L} = ${Math.floor(600/L)} tam; 08:00 dâhil toplam ${cnt} kez.`,"Aralığın hesabı","08:00'ın sayılması"]])},
p=>U("10.1.2","Paket hazırlama",`<p>Bir yardım çalışmasında 90 defter, 150 kalem ve 120 silgi, öğrencilere eşit paketler hâlinde dağıtılacaktır. Her paketteki defter, kalem ve silgi sayıları kendi içinde eşit olacak ve malzeme artmayacaktır.</p>`,p,[
 ["En fazla kaç paket hazırlanabilir? Gerekçelendiriniz.",`EBOB(90, 150, 120) = ${gcd(gcd(90,150),120)}; en fazla 30 paket.`,"EBOB'un belirlenmesi","Gerekçe (malzeme artmaz)"],
 ["Bu durumda her pakette kaç defter, kalem ve silgi olur?","90/30 = 3 defter, 150/30 = 5 kalem, 120/30 = 4 silgi.","Üç değerin hesabı","Paket sayısıyla ilişki"]]),
p=>U("10.1.2","Kare fayans",`<p>Boyutları 360 cm × 240 cm olan dikdörtgen biçimli bir zemin, kenarları zeminin kenarlarına paralel, birbirinin aynı kare fayanslarla boşluk kalmayacak ve fayans kesilmeyecek biçimde kaplanacaktır.</p>`,p,[
 ["Kullanılabilecek en büyük kare fayansın kenar uzunluğunu bulunuz.","EBOB(360, 240) = 120 cm.","EBOB","Gerekçe"],
 ["Bu fayanstan kaç tane gerekir? Kenarı 60 cm olan fayans seçilseydi kaç tane gerekirdi?","(3·2) = 6 tane; 60 cm ile 6·4 = 24 tane.","120 cm için adet","60 cm için adet"]]),
p=>U("10.1.2","Üç sayının EKOK'u",`<p>Bir ışıklı tabelada üç lamba var: kırmızı her 12 saniyede, yeşil her 15 saniyede, mavi her 20 saniyede bir yanıyor. Üçü saat 20:00:00'da aynı anda yanmıştır.</p>`,p,[
 ["Üç lambanın tekrar aynı anda yanacağı ilk anı bulunuz.","EKOK(12, 15, 20) = 60 sn; 20:01:00.","EKOK","Saat"],
 ["20:00:00 ile 20:10:00 arasında (başlangıç dâhil) üç lambanın kaç kez aynı anda yandığını bulunuz.","600/60 = 10; başlangıç dâhil 11 kez.","Aralığın hesabı","Başlangıcın sayılması"]]),
p=>U("10.1.2","EBOB–EKOK ilişkisi",`<p>İki doğal sayının EBOB'u 6, EKOK'u 180'dir. Sayılardan biri 30'dur.</p>`,p,[
 ["İki sayının çarpımının EBOB·EKOK'a eşit olduğunu kullanarak diğer sayıyı bulunuz.","30·b = 6·180 = 1080 → b = 36.","Bağıntının kullanımı","Sonuç"],
 ["Bulduğunuz sayıların EBOB'unu ve EKOK'unu doğrulayınız.","EBOB(30, 36) = 6, EKOK(30, 36) = 180.","EBOB kontrolü","EKOK kontrolü"]]),
p=>U("10.1.2","İki sayının EBOB'u ve EKOK'u",`<p>48 ve 72 sayıları için asal çarpanlara ayırma yöntemiyle EBOB ve EKOK bulunacaktır.</p>`,p,[
 ["48 ve 72'nin asal çarpanlarını yazıp EBOB ve EKOK'unu bulunuz.","48 = 2⁴·3, 72 = 2³·3²; EBOB = 2³·3 = 24, EKOK = 2⁴·3² = 144.","Çarpanlara ayırma","EBOB ve EKOK"],
 ["48·72 = EBOB·EKOK eşitliğini doğrulayınız ve bu eşitliğin neden doğru olduğunu açıklayınız.","3456 = 24·144 = 3456; her asal çarpanın üsleri EBOB'da küçük, EKOK'ta büyük alındığı için toplamları iki sayıdaki üslerin toplamına eşittir.","Sayısal doğrulama","Açıklama"]]),
p=>U("10.1.2","Ortak toplantı günleri",`<p>Üç öğretmen sırasıyla her 4, 6 ve 10 günde bir nöbet tutuyor. Üçü de bugün birlikte nöbet tutmuştur.</p>`,p,[
 ["Üçünün tekrar aynı gün nöbet tutacağı ilk günü (bugünden kaç gün sonra) bulunuz.","EKOK(4, 6, 10) = 60 gün sonra.","EKOK","Sonuç"],
 ["Bugünden başlayarak 300 gün içinde (bugün dâhil) üçü kaç kez birlikte nöbet tutar?","300/60 = 5 kez; bugün dâhil 6 kez.","Hesap","Başlangıcın sayılması"]])
];
const crt=(m1,r1,m2,r2)=>{for(let x=1;x<=m1*m2;x++)if(x%m1===r1&&x%m2===r2)return x};
F.N13=[
p=>{const x=crt(4,2,5,3);return U("10.1.3","Kalan koşulları",`<p>Bir pozitif tam sayı 4'e bölündüğünde 2, 5'e bölündüğünde 3 kalanını vermektedir.</p>`,p,[
 ["Bu koşulu sağlayan en küçük pozitif tam sayıyı bulunuz.",`${x}: ${x} = 4·${Math.floor(x/4)} + 2 ve ${x} = 5·${Math.floor(x/5)} + 3.`,"Deneme/akıl yürütme","Doğrulama"],
 ["Koşulu sağlayan bütün sayıların 20'ye bölümünden kalanını bulunuz ve gerekçelendiriniz.",`Sayılar ${x} + 20k biçimindedir (EKOK(4,5) = 20); 20'ye bölümünden kalan ${x}.`,"Genel biçim","Kalan"]])},
p=>U("10.1.3","Takvim problemi",`<p>Bugün pazartesidir ve bir okul, bugünden başlayarak 100 gün sonra sergi açacaktır.</p>`,p,[
 ["100 sayısının 7'ye bölümünden kalanı bulunuz.","100 = 7·14 + 2; kalan 2.","Bölme işlemi","Kalan"],
 ["Sergi hangi gün açılır? Gerekçelendiriniz.","Haftalar 7 günde tekrar eder; 2 gün sonrası: çarşamba.","Gün hesabı","Gerekçe"]]),
p=>U("10.1.3","Saat problemi",`<p>Saat 09:00'dayken bir zamanlayıcı 1000 saat sonra çalacak biçimde ayarlanmıştır.</p>`,p,[
 ["1000 sayısının 24'e bölümünden kalanı bulunuz.","1000 = 24·41 + 16; kalan 16.","Bölme","Kalan"],
 ["Zamanlayıcı günün hangi saatinde çalar? Gerekçelendiriniz.","09:00 + 16 saat = 25:00 → 01:00.","Saat hesabı","Gerekçe"]]),
p=>U("10.1.3","Kalanlarla işlem",`<p>a sayısı 7'ye bölündüğünde 3, b sayısı 7'ye bölündüğünde 5 kalanını veriyor.</p>`,p,[
 ["a + b toplamının 7'ye bölümünden kalanı bulunuz.","a = 7m+3, b = 7n+5; a+b = 7(m+n)+8 = 7(m+n+1)+1; kalan 1.","Cebirsel gösterim","Kalan"],
 ["a·b çarpımının 7'ye bölümünden kalanı bulunuz.","(7m+3)(7n+5) = 7(...)+15 = 7(...)+1; kalan 1.","Çarpımın açılımı","Kalan"]]),
p=>U("10.1.3","Kutulama problemi",`<p>Bir atölyede 8'e bölündüğünde 3 kalan bir sayıda ürün üretildi. Her kutuya 8 ürün konunca 3 ürün artıyor.</p>`,p,[
 ["Ürün sayısını n = 8k + 3 biçiminde yazarak 2n + 1 sayısının 8'e bölümünden kalanı bulunuz.","2n+1 = 16k+7 = 8(2k)+7; kalan 7.","Cebirsel yazım","Kalan"],
 ["Ürün sayısının 16'ya bölümünden kalanlar neler olabilir? Gerekçelendiriniz.","k çiftse 3, tekse 11 kalır (n = 8k+3 = 16(k/2)+3 veya 16(k−1)/2+11).","Durumların ayrılması","Kalanlar"]]),
p=>U("10.1.3","İki kalan koşulu",`<p>Bir sayı 6'ya bölündüğünde 5, 9'a bölündüğünde 8 kalanını vermektedir.</p>`,p,[
 ["Bu sayıya 1 eklenirse elde edilen sayının 6'ya ve 9'a bölünebilirliği hakkında ne söylenebilir? Gerekçelendiriniz.","x = 6a + 5 → x + 1 = 6(a+1); x = 9b + 8 → x + 1 = 9(b+1); x + 1 hem 6'nın hem 9'un katıdır.","6 için gösterim","9 için gösterim"],
 ["Koşulu sağlayan iki basamaklı en küçük sayıyı bulunuz.","x + 1, EKOK(6, 9) = 18'in katıdır; x = 18k − 1; iki basamaklı en küçük: 17.","EKOK kullanımı","En küçük sayı"]]),
p=>U("10.1.3","Sayının son durumu",`<p>2025 sayısının 9'a ve 4'e bölümünden kalanlarla ilgili bir öğrenci şöyle düşünüyor: "Rakamları toplamı 9 olduğundan 9'a tam bölünür; son iki basamak 25 olduğundan 4'e bölümünden kalan 1'dir."</p>`,p,[
 ["Öğrencinin 9'a bölünebilme ve 4'e bölümünden kalan konusundaki düşüncesinin doğruluğunu hesaplayarak gösteriniz.","2025 = 9·225; 2025 = 4·506 + 1; her ikisi de doğru.","9 ile bölünme","4'e bölümden kalan"],
 ["2025 sayısının 36'ya bölümünden kalanı bulunuz.","36 = 4·9; 2025 = 36·56 + 9; kalan 9.","Bölme işlemi","Kalan"]]),
p=>U("10.1.3","Kargo etiketi",`<p>Bir kargo firmasında koli numaraları 1'den başlıyor. Her 5. koli kırmızı, her 3. koli mavi etiket alıyor; her iki koşulu sağlayan koli yeşil alıyor.</p>`,p,[
 ["Yeşil etiket alan kolilerin numara koşulunu bölünebilme dilinde yazınız.","Numara hem 3'e hem 5'e bölünür; yani 15'in katıdır.","3 ve 5'e bölünebilme","15'in katı"],
 ["1'den 100'e kadar kaç koli yeşil, kaç koli yalnızca mavi etiket alır?","Yeşil: 6 (15,30,...,90); mavi 33 koli, yalnız mavi: 33 − 6 = 27.","Yeşil sayısı","Yalnız mavi sayısı"]]),
p=>U("10.1.3","Çocuk oyunu",`<p>12 çocuk bir sırada ardışık numaralanmıştır; oyunda her seferinde 5 çocuk ileri sayılıp başa dönülüyor ve numaralar mod 12 olarak ilerliyor.</p>`,p,[
 ["1. çocuktan başlayıp 5 adım atıldığında hangi çocukta durulur? 37 adım sonra?","5 adım: 6. çocuk; 37 adım: 1 + 37 = 38 → 38 mod 12 = 2. çocuk.","5 adım","37 adım"],
 ["Bölümden kalan kavramıyla 100 adım sonra hangi çocukta duracağınızı gösteriniz.","1 + 100 = 101; 101 = 12·8 + 5; 5. çocuk.","Kalanın hesabı","Sonuç"]]),
p=>U("10.1.3","Üç basamaklı sayı",`<p>Üç basamaklı bir sayı hem 7'ye hem 11'e bölündüğünde 2 kalanını vermektedir.</p>`,p,[
 ["Sayı için n = 77k + 2 biçiminin neden uygun olduğunu açıklayınız.","n−2 hem 7'nin hem 11'in katı olmalı; EKOK(7,11) = 77; n − 2 = 77k.","Koşulun yorumu","Genel biçim"],
 ["Bu koşulu sağlayan üç basamaklı en küçük ve en büyük sayıyı bulunuz.","77k+2 ≥ 100 → k = 2: 156; en büyük: k = 12 → 926.","En küçük","En büyük"]])
];
})();
(function(){"use strict";const {U,BT,FG,GG,BLU,RED,GRN,F}=window.YZM10;
F.T41=[
p=>U("10.4.1","Merdiven ve duvar",`<p>5 m uzunluğundaki bir merdiven, yatay zemin ile dik duvar arasına yerleştirilmiştir. Merdivenin alt ucu duvardan 3 m uzaktadır.</p>${GG({t:"Merdiven (ölçeksiz)",p:{A:[80,28],B:[80,160],C:[200,160]},l:[["A","B",{t:"duvar"}],["B","C",{t:"3 m",o:[0,16]}],["A","C",{t:"5 m",c:RED}]],ang:[{v:"B",a:"A",b:"C",sq:1},{v:"C",a:"B",b:"A",l:"α"}],lb:{A:"A",B:"B",C:"C"},h:190})}`,p,[
 ["Merdivenin duvarla temas ettiği noktanın yerden yüksekliğini hesaplayınız.","Pisagor: h² = 5² − 3² = 16 → h = 4 m.","Pisagor kullanımı","Sonuç"],
 ["α açısı için sin α, cos α ve tan α değerlerini yazınız.","sin α = 4/5; cos α = 3/5; tan α = 4/3.","sin ve cos","tan"]]),
p=>U("10.4.1","Trigonometrik özdeşlik",`<p>Dar açılı bir θ için sin θ = 5/13 olarak verilmiştir. Bir öğrenci cos θ = 12/13 bulup tan θ = 12/5 yazmıştır.</p>`,p,[
 ["cos θ ve tan θ değerlerini sin²θ + cos²θ = 1 özdeşliğinden yararlanarak hesaplayınız.","cos²θ = 1 − 25/169 = 144/169 → cos θ = 12/13; tan θ = sin θ / cos θ = 5/12.","cos θ'nın bulunması","tan θ'nın bulunması"],
 ["Öğrencinin tan θ değerini değerlendirip hatasını açıklayınız.","tan θ = 5/12'dir; öğrenci karşı/komşu yerine komşu/karşı oranını (kotanjant) yazmıştır.","Hatanın belirlenmesi","Doğru değer"]]),
p=>U("10.4.1","Gölge problemi",`<p>Güneş ışınları yere paralel olarak gelirken bir direğin gölgesi 12 m ölçülmüştür. Işınların yerle yaptığı açının tanjantı tan α = 3/4'tür.</p>${GG({t:"Direk ve gölgesi (ölçeksiz)",p:{A:[80,28],B:[80,160],C:[230,160]},l:[["A","B",{t:"h",o:[-12,0]}],["B","C",{t:"12 m",o:[0,16]}],["A","C",{c:RED,d:1}]],ang:[{v:"B",a:"A",b:"C",sq:1},{v:"C",a:"B",b:"A",l:"α"}],h:190})}`,p,[
 ["Direğin yüksekliğini hesaplayınız.","tan α = h/12 = 3/4 → h = 9 m.","Oranın kurulması","Sonuç"],
 ["Güneş ışınının direğin tepesinden gölgenin ucuna kadar olan uzunluğunu bulup cos α değerini yazınız.","Işın = √(9²+12²) = 15 m; cos α = 12/15 = 4/5.","Hipotenüs","cos α"]])
];
F.T42=[
p=>U("10.4.2","İkizkenar üçgen ve yardımcı elemanlar",`<p>ABC üçgeninde |AB| = |AC| = 10 m ve |BC| = 12 m'dir. Bir park, bu üçgen biçimindeki alanın içine yapılacaktır; [AH] , BC'ye dik inen yüksekliktir.</p>${GG({t:"ABC üçgeni (ölçeksiz)",p:{A:[150,24],B:[60,150],C:[240,150],H:[150,150]},l:[["A","B",{t:"10",o:[-14,0]}],["A","C",{t:"10",o:[14,0]}],["B","C",{t:"12",o:[0,16]}],["A","H",{c:RED,d:1,t:"h",tc:RED,o:[10,0]}]],ang:[{v:"H",a:"A",b:"C",sq:1}],h:185})}`,p,[
 ["[AH] yüksekliğinin uzunluğunu ve üçgenin alanını bulunuz.","|BH| = 6 (ikizkenarda yükseklik tabanı ortalar); h² = 100 − 36 = 64 → 8 m; alan = 12·8/2 = 48 m².","Yüksekliğin bulunması","Alan"],
 ["Üçgenin içine çizilebilen en büyük çemberin yarıçapını (iç teğet çember) hesaplayınız.","r = Alan / u; u = 16; r = 48/16 = 3 m.","Yarıçap bağıntısı","Sonuç"]]),
p=>U("10.4.2","Ağırlık merkezi",`<p>ABC üçgeninde [AD] kenarortaydır (D, BC'nin orta noktası) ve |AD| = 9 cm'dir. G noktası üçgenin ağırlık merkezidir.</p>${GG({t:"Kenarortay ve ağırlık merkezi",p:{A:[150,24],B:[50,150],C:[250,150],D:[150,150],G:[150,108]},l:[["A","B"],["A","C"],["B","C"],["A","D",{c:RED}]],lb:{G:"G"},h:185})}`,p,[
 ["|AG| ve |GD| uzunluklarını bulunuz.","Ağırlık merkezi kenarortayı köşeden 2:1 böler; |AG| = 6 cm, |GD| = 3 cm.","|AG|","|GD|"],
 ["Üçgenin alanı 54 cm² ise [AGB] üçgeninin alanını bulunuz ve gerekçelendiriniz.","Üç kenarortay üçgeni eşit alanlı 6 parçaya böler; [AGB] iki parça = 18 cm² (veya alanın 1/3'ü).","Alan oranı","Sonuç"]])
];
F.T43=[
p=>U("10.4.3","Taban ve yüksekliğe bağlı alan",`<p>Tabanı 8 cm olarak sabit tutulan bir üçgenin yüksekliği h cm değiştirilerek alanı A(h) incelenmektedir.</p>${FG({t:"A(h) = 4h",xr:[0,8],yr:[0,32],sx:1,sy:8,xn:"h",yn:"A",f:[{fn:x=>4*x,c:RED,l:"A",lx:7,dx:-8,dy:-6}],pt:[{x:2,y:8,c:BLU,l:"(2, 8)",dx:6,dy:10},{x:5,y:20,c:BLU,l:"(5, 20)",dx:6,dy:10}]})}`,p,[
 ["Alanın yüksekliğe bağlı ifadesini yazıp grafikten h = 6 cm için alanı bulunuz.","A = (8·h)/2 = 4h; h = 6 için A = 24 cm².","Formül","Değer"],
 ["Yükseklik iki katına çıkarılırsa alan nasıl değişir? Taban 8 cm yerine 4 cm yapılıp alan 24 cm² tutulmak istenirse yükseklik kaç cm olmalıdır?","Alan iki katına çıkar (doğru orantı); 4·h/2 = 24 → h = 12 cm.","Orantı yorumu","Yeni yükseklik"]])
];
F.T44=[
p=>U("10.4.4","Kosinüs teoremi doğrulama",`<p>ABC üçgeninde |BC| = a = 5, |AC| = b = 6, |AB| = c = 7 birimdir.</p>${GG({t:"ABC üçgeni (ölçeksiz)",p:{A:[60,150],B:[250,150],C:[120,30]},l:[["A","B",{t:"c = 7",o:[0,16]}],["A","C",{t:"b = 6",o:[-14,0]}],["B","C",{t:"a = 5",o:[14,0]}]],h:185})}`,p,[
 ["Kosinüs teoremini kullanarak cos C değerini bulunuz.","c² = a² + b² − 2ab·cos C → 49 = 25 + 36 − 60 cos C → cos C = 12/60 = 1/5.","Teoremin yazılması","cos C"],
 ["Aynı teoremle cos A değerini bulup |BC|² = |AB|² + |AC|² − 2·|AB|·|AC|·cos A eşitliğinin sağlandığını doğrulayınız.","cos A = (36 + 49 − 25)/84 = 5/7; 25 = 49 + 36 − 84·5/7 = 85 − 60 = 25 ✓.","cos A","Doğrulama"]]),
p=>U("10.4.4","Sinüs teoremi doğrulama",`<p>ABC üçgeninde m(A) = 30°, m(B) = 45° ve |BC| = a = 10 birimdir. (sin 30° = 1/2, sin 45° = √2/2)</p>`,p,[
 ["Sinüs teoremini kullanarak |AC| = b uzunluğunu bulunuz.","a/sin A = b/sin B → 10/(1/2) = b/(√2/2) → b = 10√2.","Teoremin yazılması","b'nin değeri"],
 ["a/sin A = b/sin B eşitliğinin her iki tarafını hesaplayarak doğrulayınız ve çevrel çemberin yarıçapı R'yi bulunuz.","İki oran da 20; a/sin A = 2R → R = 10.","Eşitliğin doğrulanması","R"]])
];
F.F21=[
p=>U("10.2.1","Fonksiyon olma koşulu: ilişki kümesi",`<p>A = {1, 2, 3} ve B = {4, 5, 6, 7} kümeleri verilmiştir. Bir öğrenci A'dan B'ye üç ilişki yazmıştır: R₁ = {(1,4), (2,5), (3,5)}, R₂ = {(1,4), (1,5), (2,6), (3,7)}, R₃ = {(1,4), (2,5)}.</p>`,p,[
 ["Hangi ilişkilerin A'dan B'ye fonksiyon olduğunu belirtiniz; diğerlerinin neden fonksiyon olmadığını yazınız.","R₁ fonksiyondur. R₂ değildir: 1'in iki görüntüsü var. R₃ değildir: 3'ün görüntüsü yok.","R₁ seçimi","R₂ ve R₃ gerekçeleri"],
 ["Fonksiyon olan ilişki için bire birlik ve örtenlik özelliklerini inceleyiniz.","R₁: 2 ve 3'ün görüntüsü 5 → bire bir değil; 6 ve 7 görüntü değil → örten değil.","Bire birlik","Örtenlik"]]),
p=>U("10.2.1","Grafik ile fonksiyon testi",`<p>Aşağıda iki ilişkinin grafiği verilmiştir. Öğrenci, "Grafiği çizilen her ilişki bir fonksiyondur." demiştir.</p>${FG({t:"y = x²",xr:[-4,4],yr:[-1,9],sx:1,sy:2,f:[{fn:x=>x*x,c:BLU,l:"y = x²",lx:-3,dx:-4,dy:-6}]})}${FG({t:"x = y²",xr:[-1,9],yr:[-4,4],sx:2,sy:1,f:[{fn:x=>Math.sqrt(x),dom:[0,9],c:RED},{fn:x=>-Math.sqrt(x),dom:[0,9],c:RED,l:"x = y²",lx:7,dy:12}]})}`,p,[
 ["Düşey doğru testini kullanarak iki grafikten hangisinin fonksiyon grafiği olduğunu belirtiniz.","y = x² fonksiyondur (her düşey doğru en çok 1 noktada keser); x = y² değildir (x = 4'te iki nokta).","Düşey doğru testi","Sonuç"],
 ["Öğrencinin ifadesine bir karşı örnek veriniz.","x = y² ilişkisi: x = 4 için y = 2 ve y = −2 vardır; bu nedenle fonksiyon değildir.","Karşı örnek","Gerekçe"]]),
p=>U("10.2.1","Tanım ve görüntü kümesi",`<p>f(x) = √(x − 2) fonksiyonu gerçek sayılarda en geniş kümede tanımlanmıştır.</p>${FG({t:"f(x) = √(x − 2)",xr:[0,10],yr:[-1,4],sx:2,sy:1,f:[{fn:x=>x>=2?Math.sqrt(x-2):NaN,dom:[2,10],c:BLU,l:"f",lx:9,dy:-8}],pt:[{x:2,y:0,c:RED,l:"(2,0)",dx:6,dy:-8}]})}`,p,[
 ["f'nin en geniş tanım kümesini yazınız ve gerekçelendiriniz.","x − 2 ≥ 0 → x ≥ 2; [2, ∞).","Koşulun yazılması","Tanım kümesi"],
 ["Görüntü kümesini grafikten yazınız; f'nin bire bir olup olmadığını belirtiniz.","Görüntü [0, ∞); farklı x değerleri farklı görüntü verdiğinden bire bir.","Görüntü kümesi","Bire birlik gerekçesi"]]),
p=>U("10.2.1","Parçalı taksi ücreti",`<p>Bir taksi ücreti x km için f(x) TL'dir: ilk 10 km için km başına 5 TL, 10 km'den sonrası için km başına 3 TL (ilk 10 km ücreti ayrıca alınır).</p>${FG({t:"f(x) = 5x (x ≤ 10);  50 + 3(x − 10) (x > 10)",xr:[0,20],yr:[0,100],sx:5,sy:20,xn:"km",yn:"TL",f:[{fn:x=>5*x,dom:[0,10],c:BLU},{fn:x=>50+3*(x-10),dom:[10,20],c:RED,l:"f",lx:19,dy:-8}],pt:[{x:10,y:50,c:BLU,l:"(10, 50)",dx:6,dy:12}]})}`,p,[
 ["f(8) ve f(14) değerlerini hesaplayınız.","f(8) = 5·8 = 40 TL; f(14) = 50 + 3·4 = 62 TL.","f(8)","f(14)"],
 ["Fonksiyonun artan olup olmadığını ve bire bir olup olmadığını gerekçelendiriniz.","İki parça da pozitif eğimli; fonksiyon artandır ve bire birdir (farklı km → farklı ücret).","Artanlık","Bire birlik"]]),
p=>U("10.2.1","Bire bir ve örten",`<p>f: ℝ → ℝ, f(x) = 2x + 1 ve g: ℝ → ℝ, g(x) = x² fonksiyonları veriliyor.</p>${FG({t:"f(x) = 2x + 1 ve g(x) = x²",xr:[-4,4],yr:[-3,9],sx:1,sy:2,f:[{fn:x=>2*x+1,c:BLU,l:"f",lx:3,dx:8,dy:2},{fn:x=>x*x,c:RED,l:"g",lx:-3,dx:-6,dy:-4}]})}`,p,[
 ["f fonksiyonunun bire bir ve örten olup olmadığını belirleyiniz.","Doğru eşitliği: f(a) = f(b) → a = b: bire bir; her y için x = (y−1)/2 var: örten.","Bire birlik","Örtenlik"],
 ["g fonksiyonunun bire bir ve örten olmadığını birer örnekle gösteriniz.","g(2) = g(−2) = 4 → bire bir değil; −1 değeri alınmaz → örten değil.","Bire bir olmama örneği","Örten olmama örneği"]]),
p=>U("10.2.1","Tanımsız nokta",`<p>f(x) = 1/(x − 3) fonksiyonu gerçek sayılarda tanımlı olabildiği en geniş kümede inceleniyor.</p>${FG({t:"f(x) = 1/(x − 3)",xr:[-1,7],yr:[-4,4],sx:1,sy:1,v:[{x:3,l:"x = 3"}],f:[{fn:x=>1/(x-3),dom:[-1,2.8],c:BLU},{fn:x=>1/(x-3),dom:[3.2,7],c:BLU,l:"f",lx:6.5,dy:-8}]})}`,p,[
 ["En geniş tanım kümesini yazınız ve neden x = 3'ün dışlandığını açıklayınız.","ℝ − {3}; x = 3 için payda sıfır olur, ifade tanımsızdır.","Tanım kümesi","Gerekçe"],
 ["f'nin görüntü kümesini grafikten yazınız ve bire bir olup olmadığını belirtiniz.","ℝ − {0}; bire birdir (her y için tek x).","Görüntü kümesi","Bire birlik"]])
];
})();
(function(){"use strict";const {PUSH,F}=window.YZM10;
const pts=n=>{const b=Math.floor(100/n),r=100-b*n;return Array.from({length:n},(_,i)=>b+(i>=n-r?1:0))};
const S=[
 {b:"Atölye ve Veri",g:"Bir okulun matematik atölyesinde üçgen, sayı ve veri soruları çözülüyor.",l:[["T43",0],["C61",0],["E62",0],["N11",0],["N12",0],["N13",0],["F21",0]]},
 {b:"Pazar Yeri ve Hesaplar",g:"Bir pazarda sayı ilişkileri, fonksiyonlar ve veriler inceleniyor.",l:[["T44",0],["C61",1],["C61",2],["N11",1],["N12",1],["N13",1],["N13",2],["F21",1]]},
 {b:"Tasarım Haftası",g:"Okul tasarım haftasında trigonometri, yardımcı elemanlar, veri ve sayı problemleri yer alıyor.",l:[["T41",0],["T42",0],["C61",3],["C61",4],["C61",5],["E62",1],["N11",2],["N12",2],["N12",3],["N13",3],["N13",4]]},
 {b:"Kamp Alanı",g:"Bir kamp alanının planı ve ankete dayalı veriler inceleniyor.",l:[["T42",1],["C61",6],["C61",7],["C61",8],["C61",9],["E62",2],["N11",3],["N12",4]]},
 {b:"Ulaşım Planı",g:"Şehir ulaşımı ve verilerle ilgili sorular yer alıyor.",l:[["T41",1],["T44",1],["C61",10],["E62",3],["N12",5],["N13",5],["N13",6],["F21",2],["F21",3]]},
 {b:"Sayılar ve Anketler",g:"Bir anket ve sayı etkinlikleri için hazırlanan sorular.",l:[["T41",2],["C61",11],["C61",12],["E62",4],["N11",4],["N11",5],["N12",6],["N13",7],["N13",8],["F21",4],["F21",5]]}
];
S.forEach((s,i)=>{const P=pts(s.l.length);PUSH(i+1,s.b,"Sayılar, geometri, fonksiyon ve veri",s.g+" "+s.l.length+" soru.",s.l.map(([bk,k],j)=>F[bk][k](P[j])))});
})();
