(function(){"use strict";
const {BT}=window.YZH;
const YZ=window.YZ=[];
window.YZCFG={ders:"MATEMATİK",kisa:"Matematik",sinif:9,kod:"MAT.9",sure:40};
const sum=a=>a.reduce((x,y)=>x+y.p,0);
const A=(s,p,kr,o)=>({s,p,kr,o});
const KR=(p,...l)=>{const n=l.length,b=Math.floor(p/n);return l.map((t,i)=>[t,i<n-1?b:p-b*(n-1)])};
const B=(s,p,o,...l)=>A(s,p,KR(p,...l),o);
const Q=(k,b,c,a)=>({k:"MAT."+k,b,c,p:sum(a),a});
const RENK=["#2A7F9E","#7A5BA8","#2E7A52","#C2603B"];
const PUSH=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI",baslik,s);q.forEach(x=>x.a.forEach(y=>{const t=y.kr.reduce((u,v)=>u+v[1],0);if(t!==y.p)console.error("KRITER HATASI",baslik,x.k,y.s.slice(0,30),t,y.p)}));YZ.push({id:"m"+i,baslik,tema,renk:RENK[i-1],giris,q})};
const KY=(ad,t)=>`<div style="border-left:4px solid #2A7F9E;background:rgba(42,127,158,.09);padding:8px 10px;border-radius:6px;margin:6px 0"><b>${ad}</b><br>${t}</div>`;
const FG=(o)=>`<div class="hrk">${MG(o)}</div>`;
const GG=(o)=>`<div class="hrk">${Vgeo(o)}</div>`;
const SN=(o)=>`<div class="hrk">${Vsayi(o)}</div>`;
window.YZX={A,B,Q,KR,PUSH,KY,BT,FG,GG,SN};
})();
(function(){"use strict";const {A,B,Q,PUSH,KY,BT,FG,GG,SN}=window.YZX;
/* S1: 9.1.2, 9.1.3, 9.2.1x3, 9.2.2, 9.2.3x2, 9.4.1 */
PUSH(1,"Okul Bahçesi Projesi","Aralıklar, doğrusal fonksiyonlar, mutlak değer ve üçgen","Okulun bahçe düzenleme ekibi; sensör verilerini, su tarifelerini ve bahçe planını matematikle inceliyor.",[
Q("9.1.2","Aralıklar",`<p>Bahçedeki serada iki sensör çalışıyor. A sensörü sıcaklığı <b>A = [−3, 5)</b>, B sensörü <b>B = (1, 8]</b> aralığında doğru ölçmektedir (°C).</p>${SN({r:[-4,9],iv:[{a:-3,b:5,ac:1,bc:0,l:"A = [−3, 5)",c:"#2A7F9E"},{a:1,b:8,ac:0,bc:1,l:"B = (1, 8]",c:"#C2603B"}]})}`,[
 B("İki sensörün de doğru ölçtüğü sıcaklık aralığını (A ∩ B) yazınız.",4,"A ∩ B = (1, 5). 1 sayısı B'ye ait değil, 5 sayısı A'ya ait değil; iki uç da dışarıda.","Aralığın doğru bulunması (1 ile 5)","Uçların doğru gösterimi (açık-açık)"),
 B("Yalnızca A sensörünün doğru ölçtüğü aralığı (A − B) yazınız.",4,"A − B = [−3, 1]. 1 sayısı A'da var, B'de yok; bu yüzden uç kapalıdır.","Aralığın doğru bulunması","1 sayısının kapalı uçla gösterimi"),
 B("A ∩ B aralığındaki tam sayıları yazınız.",3,"2, 3 ve 4.","Tam sayıların belirlenmesi (2, 3, 4)","Uç değerlerin (1 ve 5) dışarıda bırakılması")]),
Q("9.1.3","Sayı kümeleri",`<p>Ece, “İki irrasyonel sayının çarpımı her zaman irrasyonel bir sayıdır.” görüşünü savunuyor.</p>`,[
 B("Ece'nin görüşünü √2 · √8 çarpımıyla değerlendiriniz. İşlem adımlarını gösteriniz.",6,"√2 · √8 = √16 = 4. √2 ve √8 irrasyoneldir, çarpımları 4 ise rasyoneldir. Görüş yanlıştır.","Çarpımın √16 olarak yazılması","4 sonucunun bulunması","4'ün rasyonel olduğu ve görüşün yanlış olduğu sonucu"),
 B("İki irrasyonel sayının toplamı için de benzer bir karşı örnek yazınız.",5,"(2 + √3) + (2 − √3) = 4 ya da √2 + (−√2) = 0. İki irrasyonel sayının toplamı rasyonel çıktı.","İki irrasyonel sayının doğru seçilmesi","Toplamın doğru hesaplanması","Sonucun rasyonel olduğunun belirtilmesi")]),
Q("9.2.1","Doğrusal fonksiyonlar",`<p>f(x) = x referans fonksiyonundan <b>g(x) = 2 · f(x − 3) + 1</b> fonksiyonu türetiliyor.</p>${FG({t:"y = x ve y = g(x)",xr:[-2,7],yr:[-4,8],sx:1,sy:2,f:[{fn:x=>x,c:BLU,l:"f(x)=x",lx:6,dy:14},{fn:x=>2*(x-3)+1,c:RED,l:"g(x)",lx:6,dx:-10,dy:-4,la:"end"}]})}`,[
 B("g(x) grafiğini f(x) = x grafiğinden elde etmek için yapılan dönüşümleri sırasıyla yazınız.",4,"Grafik 3 birim sağa ötelenir; dikey yönde 2 katına gerilir; 1 birim yukarı ötelenir.","3 birim sağa öteleme","2 ile dikey gerilme","1 birim yukarı öteleme"),
 B("g(x) fonksiyonunu ax + b biçiminde yazınız. Grafiğin eksenleri kestiği noktaları bulunuz.",4,"g(x) = 2(x − 3) + 1 = 2x − 5. y ekseni: (0, −5). x ekseni: 2x − 5 = 0 → x = 2,5 → (2,5 ; 0).","g(x) = 2x − 5 bulunması","y eksenini kestiği nokta","x eksenini kestiği nokta"),
 A("g fonksiyonunun artan mı azalan mı olduğunu belirterek grafiğinin f(x) = x grafiğine göre eğimini yorumlayınız.",3,[["Artan olduğunun gerekçeyle belirtilmesi (eğim 2 > 0)",2],["Eğimin f'ye göre 2 kat büyük olduğunun (daha dik) yorumu",1]],"Eğim 2 pozitif olduğu için g artandır; grafik f'ye göre iki kat daha diktir.")]),
Q("9.2.1","Doğrusal fonksiyonlar",`<p>Bahçedeki 200 L'lik su deposu bir musluktan boşaltılıyor. Boşalmanın <i>t</i>. dakikasında depoda kalan su <b>V(t) = 200 − 8t</b> litredir.</p>`,[
 B("V fonksiyonunu f(t) = t referans fonksiyonundan elde etmek için gereken dönüşümleri yazınız.",4,"f(t) = t grafiği t eksenine göre yansıtılır ve dikey yönde 8 katına gerilir (−8t); sonra 200 birim yukarı ötelenir.","−8 ile çarpma (yansıma ve gerilme)","200 birim yukarı öteleme"),
 B("Deponun tamamen boşaldığı anı bulunuz. V fonksiyonunun tanım ve görüntü kümesini yazınız.",4,"200 − 8t = 0 → t = 25 dakika. Tanım kümesi [0, 25], görüntü kümesi [0, 200].","t = 25 bulunması","Tanım kümesi [0, 25]","Görüntü kümesi [0, 200]"),
 B("Depodaki su miktarından geçen sürenin her zaman belirlenebileceğini gerekçelendiriniz.",3,"V azalan olduğundan bire birdir; her su miktarı yalnızca bir anda görülür. Süre t = (200 − V) : 8 ile bulunur.","V'nin azalan (bire bir) olduğunun belirtilmesi","Gerekçeyle sonucun bağlanması")]),
Q("9.2.1","Doğrusal fonksiyonlar",`<p>Bir doğrusal g fonksiyonunun grafiği <b>A(0, 3)</b> ve <b>B(4, −1)</b> noktalarından geçmektedir.</p>${FG({t:"g fonksiyonunun grafiği",xr:[-2,6],yr:[-3,5],f:[{fn:x=>3-x,c:RED,l:"g",lx:-1,dx:10,dy:-8}],pt:[{x:0,y:3,c:BLU,l:"A(0,3)",dx:6,dy:-6},{x:4,y:-1,c:BLU,l:"B(4,−1)",dx:6,dy:-6}]})}`,[
 B("g(x) fonksiyonunu bulunuz.",4,"Eğim = (−1 − 3) / (4 − 0) = −1. y kesimi 3 olduğundan g(x) = −x + 3.","Eğimin hesaplanması (−1)","g(x) = −x + 3 yazılması"),
 B("g(x) = −f(x − 3) olduğunu gösteriniz; bu eşitlikteki dönüşümleri adlandırınız.",3,"−f(x − 3) = −(x − 3) = −x + 3 = g(x). Grafik 3 birim sağa ötelenir, sonra x eksenine göre yansıtılır.","Eşitliğin cebirsel doğrulanması","Dönüşümlerin adlandırılması"),
 B("g(x) ≥ 0 eşitsizliğinin çözüm kümesini yazınız.",4,"−x + 3 ≥ 0 → x ≤ 3. Çözüm kümesi (−∞, 3].","Eşitsizliğin çözülmesi","Çözüm kümesinin aralık olarak yazılması (kapalı uç)")]),
Q("9.2.2","Mutlak değer fonksiyonu",`<p>Bir kemerli köprünün çizimi <b>m(x) = |x − 2| − 3</b> fonksiyonuyla modelleniyor.</p>${FG({t:"m(x) = |x − 2| − 3",xr:[-3,7],yr:[-4,4],f:[{fn:x=>Math.abs(x-2)-3,c:RED,l:"m",lx:6,dy:-6}],pt:[{x:2,y:-3,c:BLU,l:"(2,−3)",dx:6,dy:14}]})}`,[
 B("m fonksiyonunu f(x) = x doğrusal fonksiyonuna bağlı olarak adım adım oluşturunuz.",3,"h(x) = x − 2 (3 sağa öteleme), sonra |h(x)| = |x − 2|, sonra 3 birim aşağı öteleme.","x − 2 adımı","Mutlak değer adımı","3 birim aşağı öteleme"),
 B("m fonksiyonunun sıfırlarını bulunuz.",4,"|x − 2| = 3 → x − 2 = 3 veya x − 2 = −3 → x = 5 ve x = −1.","|x − 2| = 3 denkleminin kurulması","x = 5 bulunması","x = −1 bulunması"),
 B("m fonksiyonunun azalan ve artan olduğu aralıkları ile en küçük değerini yazınız.",4,"Azalan: (−∞, 2]; artan: [2, ∞); en küçük değer −3 (x = 2'de).","Azalan aralık","Artan aralık","En küçük değer −3")]),
Q("9.2.3","Denklem ve eşitsizlik problemi",`<p>Bahçe sulama için iki firma teklif vermiştir. <b>A firması:</b> 30 TL sabit ücret + dakika başı 2 TL. <b>B firması:</b> 10 TL sabit ücret + dakika başı 4 TL. Sulama süresi <i>x</i> dakikadır.</p>${FG({t:"Toplam ücret (TL)",xr:[0,20],yr:[0,100],sx:5,sy:20,f:[{fn:x=>30+2*x,c:BLU,l:"A",lx:17,dy:-6},{fn:x=>10+4*x,c:RED,l:"B",lx:17,dy:14}]})}`,[
 B("İki firmanın ücretlerinin eşit olduğu süreyi bulunuz.",4,"30 + 2x = 10 + 4x → 20 = 2x → x = 10 dakika.","Denklemin kurulması","x = 10 bulunması"),
 B("A firmasının B firmasından daha ucuz olduğu süre aralığını bulunuz.",4,"30 + 2x < 10 + 4x → 20 < 2x → x > 10. Süre 10 dakikadan uzun olmalıdır.","Eşitsizliğin kurulması","x > 10 sonucu"),
 B("Sulama 15 dakika sürerse iki firma arasındaki ücret farkı kaç TL olur?",3,"A: 30 + 30 = 60 TL, B: 10 + 60 = 70 TL. Fark 10 TL.","A ve B ücretlerinin hesaplanması","Farkın bulunması")]),
Q("9.2.3","Denklem ve eşitsizlik problemi",`<p>Okul gezisinde otobüs kirası 1200 TL, kişi başı yemek 40 TL'dir. Her öğrenciden 100 TL toplanacaktır. <i>x</i>, geziye katılan öğrenci sayısıdır. Gider en çok 2800 TL olabilir.</p>`,[
 B("Gider ve gelir fonksiyonlarını yazınız.",3,"Gider G(x) = 1200 + 40x, gelir Y(x) = 100x.","Gider fonksiyonu","Gelir fonksiyonu"),
 B("Bütçe sınırına göre katılabilecek en çok öğrenci sayısını bulunuz.",4,"1200 + 40x ≤ 2800 → 40x ≤ 1600 → x ≤ 40. En çok 40 öğrenci.","Eşitsizliğin kurulması","x ≤ 40 sonucu"),
 B("Gelirin giderden az olmaması koşuluyla birlikte x'in alabileceği tam sayı değerlerinin sayısını bulunuz.",4,"100x ≥ 1200 + 40x → x ≥ 20. 20 ≤ x ≤ 40 olduğundan 21 farklı tam sayı değeri vardır.","Gelir ≥ gider koşulunun çözülmesi (x ≥ 20)","İki koşulun birleştirilmesi","21 değerinin bulunması")]),
Q("9.4.1","Üçgende açı ve kenar",`<p>Bahçedeki üçgen çiçeklikte m(A) = 50°, m(B) = 60°'dir.</p>${GG({h:170,p:{A:[40,150],B:[250,150],C:[165,45]},poly:[[["A","B","C"],BLU,.15]],l:[["A","B"],["B","C"],["A","C"]],ang:[{v:"A",a:"B",b:"C",l:"50°",r:22},{v:"B",a:"C",b:"A",l:"60°",r:22,c:GRN}]})}`,[
 B("m(C) açısını bulunuz.",3,"50° + 60° + m(C) = 180° → m(C) = 70°.","İç açılar toplamının 180° olduğu","m(C) = 70°"),
 A("Üçgenin kenarlarını uzunluklarına göre büyükten küçüğe sıralayınız. Gerekçenizi yazınız.",5,[["Açı sıralaması: C > B > A (70° > 60° > 50°)",2],["Her açının karşısındaki kenarın eşlenmesi",2],["Sıralamanın doğru yazılması |AB| > |AC| > |BC|",1]],"En büyük açı C (70°); karşısı |AB|. Sonra B (60°); karşısı |AC|. En küçük açı A (50°); karşısı |BC|. Büyük açının karşısı büyük kenardır: |AB| > |AC| > |BC|."),
 B("Bir üçgenin iki kenarı 5 cm ve 8 cm ise üçüncü kenarın alabileceği tam sayı değerlerinin sayısını bulunuz.",4,"8 − 5 < x < 8 + 5 → 3 < x < 13. x = 4, 5, …, 12 → 9 değer.","Üçgen eşitsizliğinin yazılması","3 < x < 13 aralığı","9 değerinin bulunması")]),
]);
})();
(function(){"use strict";const {A,B,Q,PUSH,KY,BT,FG,GG,SN}=window.YZX;
/* S2: 9.1.1, 9.1.4, 9.2.1, 9.2.2x2, 9.2.3, 9.4.1x2 */
PUSH(2,"Bilim Fuarı Projeleri","Köklü ifadeler, özdeşlik, fonksiyonlar ve üçgen","Bilim fuarında öğrenciler kareli kâğıt, sıcaklık ölçümü ve köprü maketi projeleriyle matematik problemlerine yanıt arıyor.",[
Q("9.1.1","Üslü ve köklü ifadeler",`<p>Bir öğrenci, alanları <b>48 cm²</b> ve <b>12 cm²</b> olan iki kare biçiminde kartonu fuar standının süsü için kesmiştir.</p>${GG({h:150,p:{A:[40,120],B:[140,120],C:[140,20],D:[40,20],E:[175,120],F:[225,120],G:[225,70],H:[175,70]},l:[["A","B"],["B","C"],["C","D"],["D","A"],["E","F"],["F","G"],["G","H"],["H","E"]],txt:[[90,75,"48 cm²",12,"var(--murekkep)",800],[200,100,"12 cm²",10.5,"var(--murekkep)",800]],lb:{A:"",B:"",C:"",D:"",E:"",F:"",G:"",H:""}})}`,[
 B("İki karenin kenar uzunluklarını kök içinde bir sayıyı en sade biçimde yazarak bulunuz.",4,"√48 = √(16·3) = 4√3 cm; √12 = √(4·3) = 2√3 cm.","√48 = 4√3","√12 = 2√3"),
 B("İki karenin çevreleri toplamını bulunuz.",4,"4·4√3 + 4·2√3 = 16√3 + 8√3 = 24√3 cm.","Çevrelerin ayrı ayrı yazılması","Köklü terimlerin toplanması (24√3)"),
 B("Bu çevreler toplamının 41 ile 42 arasında olduğunu gösteriniz.",4,"(24√3)² = 576·3 = 1728. 41² = 1681 < 1728 < 1764 = 42² olduğundan 41 < 24√3 < 42.","Karesinin alınması (1728)","41² ve 42² değerlerinin hesaplanması","Sıralama ve sonuç")]),
Q("9.1.4","İşlem özellikleri",`<p>Merve, çarpma işleminin toplama ve çıkarma üzerine dağılma özelliğinden yararlanarak <b>(x − y)(x + y)</b> çarpımını inceliyor.</p>`,[
 B("(x − y)(x + y) çarpımını dağılma özelliğiyle açarak sadeleştiriniz.",4,"x² + xy − xy − y² = x² − y².","Dağılma özelliğinin doğru uygulanması","Benzer terimlerin yok edilmesi (x² − y²)"),
 B("Bu özdeşlikten yararlanarak 49 · 51 çarpımını işlem yaparak bulunuz.",4,"49 · 51 = (50 − 1)(50 + 1) = 50² − 1² = 2500 − 1 = 2499.","49 ve 51'in 50 ± 1 olarak yazılması","Özdeşliğin uygulanması","2499 sonucu"),
 B("Çıkarma işleminin değişme özelliğine sahip olmadığını bir örnekle gösteriniz.",4,"5 − 3 = 2 iken 3 − 5 = −2'dir; sonuçlar eşit değil. Çıkarma işleminde değişme özelliği yoktur.","Uygun iki sayının seçilmesi","İki sonucun hesaplanması","Sonucun yorumu")]),
Q("9.2.1","Doğrusal fonksiyonlar",`<p>Bir öğrenci <b>g(x) = −2 · f(x + 1) + 4</b> fonksiyonunu inceliyor (f(x) = x).</p>${FG({t:"y = x ve y = g(x)",xr:[-4,5],yr:[-6,8],sx:1,sy:2,f:[{fn:x=>x,c:BLU,l:"f",lx:4.2,dy:14},{fn:x=>-2*x+2,c:RED,l:"g",lx:-2,dx:12,dy:2}]})}`,[
 B("g(x) ifadesini ax + b biçiminde yazınız.",4,"g(x) = −2(x + 1) + 4 = −2x − 2 + 4 = −2x + 2.","Parantezin açılması","g(x) = −2x + 2"),
 B("f(x) = x grafiğinden g grafiğine dönüşümleri sırasıyla yazınız.",4,"1 birim sola ötelenir; x eksenine göre yansıtılıp dikey yönde 2 katına gerilir; 4 birim yukarı ötelenir.","1 birim sola öteleme","Yansıma ve 2 ile gerilme","4 birim yukarı öteleme"),
 B("g fonksiyonunun sıfırını, y eksenini kestiği noktayı ve g(x) > 0 koşulunu sağlayan x değerlerini bulunuz.",5,"−2x + 2 = 0 → x = 1. y ekseni: (0, 2). −2x + 2 > 0 → x < 1; (−∞, 1).","Sıfır x = 1","y kesimi (0, 2)","g(x) > 0 için x < 1")]),
Q("9.2.2","Mutlak değer fonksiyonu",`<p>Bir köprü maketinin kemeri <b>m(x) = −|x − 3| + 4</b> fonksiyonuyla modelleniyor (x ve m(x) dm cinsinden).</p>${FG({t:"m(x) = −|x − 3| + 4",xr:[-2,8],yr:[-2,5],f:[{fn:x=>-Math.abs(x-3)+4,c:RED,l:"m",lx:7,dy:-6}],pt:[{x:3,y:4,c:BLU,l:"(3,4)",dx:6,dy:-6}]})}`,[
 B("m fonksiyonunu f(x) = x'ten başlayarak adım adım oluşturunuz.",4,"x − 3 (3 birim sağa öteleme); |x − 3|; − ile çarpma (x eksenine göre yansıma); 4 birim yukarı öteleme.","x − 3 ve |x − 3| adımları","Yansıma","4 birim yukarı öteleme"),
 B("Kemerin en yüksek noktasını ve değerini yazınız.",4,"|x − 3| ≥ 0 olduğundan m(x) ≤ 4. En büyük değer 4, x = 3'te.","En büyük değerin 4 olması","Noktanın (3, 4) olarak belirlenmesi"),
 B("m(x) = 0 denkleminin çözümlerini bulunuz.",4,"−|x − 3| + 4 = 0 → |x − 3| = 4 → x = 7 veya x = −1.","|x − 3| = 4 yazılması","x = 7","x = −1")]),
Q("9.2.2","Mutlak değer fonksiyonu",`<p>Bir sıcaklık ölçer, hata payını <b>m(x) = |2x − 6|</b> ile veriyor.</p>`,[
 B("m fonksiyonunu parçalı fonksiyon olarak yazınız.",6,"x ≥ 3 için m(x) = 2x − 6; x < 3 için m(x) = −2x + 6.","x ≥ 3 için doğru kol","x < 3 için doğru kol","Kol sınırının (x = 3) doğru belirlenmesi"),
 B("m(x) = 4 denkleminin çözüm kümesini bulunuz.",3,"2x − 6 = 4 → x = 5 veya 2x − 6 = −4 → x = 1. Çözüm kümesi {1, 5}.","İki durumun yazılması","Çözüm kümesi {1, 5}"),
 B("m(x) ≤ 4 eşitsizliğinin çözüm kümesini yazınız.",3,"−4 ≤ 2x − 6 ≤ 4 → 2 ≤ 2x ≤ 10 → 1 ≤ x ≤ 5. Çözüm kümesi [1, 5].","Çift taraflı eşitsizlik yazımı","[1, 5] sonucu")]),
Q("9.2.3","Denklem ve eşitsizlik problemi",`<p>Fuar kantininde kitap 25 TL, defter 10 TL'dir. Bir öğrenci toplam 16 ürün almak istiyor. <i>x</i>, aldığı kitap sayısıdır.</p>`,[
 B("Toplam 250 TL ödediğine göre kaç kitap ve kaç defter aldığını bulunuz.",6,"25x + 10(16 − x) = 250 → 15x + 160 = 250 → x = 6. 6 kitap, 10 defter.","Denklemin kurulması","x = 6 bulunması","Defter sayısı 10"),
 B("En çok 280 TL harcayabilirse en çok kaç kitap alabilir?",4,"25x + 10(16 − x) ≤ 280 → 15x ≤ 120 → x ≤ 8. En çok 8 kitap.","Eşitsizliğin kurulması","x ≤ 8 sonucu"),
 B("En az 2 kitap almak koşuluyla öğrencinin kaç farklı alışveriş seçeneği vardır?",3,"2 ≤ x ≤ 8 → x = 2, 3, …, 8 → 7 seçenek.","Aralığın yazılması","7 seçenek")]),
Q("9.4.1","Üçgende açı ve kenar",`<p>Bir üçgen maketin A ve B köşelerindeki iç açıları 45° ve 65°'dir. BC kenarı D noktasına uzatılmıştır.</p>${GG({h:170,p:{A:[40,150],B:[190,150],C:[110,45],_D:[270,150]},poly:[[["A","B","C"],BLU,.15]],l:[["A","_D"],["B","C"],["A","C"]],ang:[{v:"A",a:"_D",b:"C",l:"45°",r:24},{v:"B",a:"C",b:"A",l:"65°",r:22,c:GRN}]})}`,[
 B("m(C) açısını bulunuz.",4,"45° + 65° + m(C) = 180° → m(C) = 70°.","İç açılar toplamının yazılması","m(C) = 70°"),
 B("C köşesindeki dış açının ölçüsünü hesaplayınız ve bu ölçünün uzak iki iç açıyla ilişkisini yazınız.",4,"Dış açı = 180° − 70° = 110°. 110° = 45° + 65°: dış açı, kendisine komşu olmayan iki iç açının toplamına eşittir.","110° bulunması","Dış açı-uzak iki iç açı ilişkisi"),
 A("Üçgenin kenarlarını uzunluklarına göre sıralayınız.",5,[["Açıların sıralanması (70° > 65° > 45°)",2],["Karşıdaki kenarların eşlenmesi",2],["Sıralamanın doğru yazılması |AB| > |AC| > |BC|",1]],"C = 70° karşısında |AB|; B = 65° karşısında |AC|; A = 45° karşısında |BC| vardır. |AB| > |AC| > |BC|.")]),
Q("9.4.1","Üçgende açı ve kenar",`<p>Bir çocuk elindeki çubuklarla üçgen yapmak istiyor.</p>`,[
 B("Uzunlukları 4 cm, 7 cm ve 12 cm olan çubuklarla üçgen yapılıp yapılamayacağını gerekçelendiriniz.",4,"4 + 7 = 11 < 12 olduğundan iki kenarın toplamı üçüncüden büyük değil; üçgen oluşmaz.","Üçgen eşitsizliğinin kullanılması","4 + 7 < 12 karşılaştırması ve sonuç"),
 B("İki kenarı 6 cm ve 10 cm olan üçgenin üçüncü kenarı x için x'in alabileceği tam sayı değerlerinin sayısını bulunuz.",5,"10 − 6 < x < 10 + 6 → 4 < x < 16 → x = 5, 6, …, 15 → 11 değer.","Aralığın yazılması (4 < x < 16)","Tam sayıların belirlenmesi","11 değeri"),
 B("Bu üçgenin çevresi en az ve en çok kaç cm olabilir (x tam sayı)?",4,"En az: x = 5 → 6 + 10 + 5 = 21 cm. En çok: x = 15 → 6 + 10 + 15 = 31 cm.","En küçük çevre 21","En büyük çevre 31")]),
]);
})();
(function(){"use strict";const {A,B,Q,PUSH,KY,BT,FG,GG,SN}=window.YZX;
/* S3: 9.1.2, 9.1.4, 9.2.1x2, 9.2.2, 9.2.3x2 */
PUSH(3,"Kent Parkı","Aralıklar, işlem özellikleri, doğrusal ve mutlak değer fonksiyonları","Belediye, yeni kent parkının ısıtma, bilet ve çit işlerini planlarken matematikten yararlanıyor.",[
Q("9.1.2","Aralıklar",`<p>Parktaki bir sensör için iki kural vardır: Sıcaklık en çok 4 °C olmalı, aynı zamanda en az −1 °C olmalıdır. <b>A = (−∞, 4]</b> ve <b>B = [−1, ∞)</b>.</p>${SN({r:[-3,6],iv:[{a:-Infinity,b:4,bc:1,l:"A = (−∞, 4]",c:"#2A7F9E"},{a:-1,b:Infinity,ac:1,l:"B = [−1, ∞)",c:"#C2603B"}]})}`,[
 B("A ∩ B aralığını yazınız.",4,"A ∩ B = [−1, 4].","Aralığın doğru bulunması","Kapalı uçların gösterimi"),
 B("A ∪ B kümesini yazınız.",3,"A ∪ B = (−∞, ∞) = ℝ.","Birleşimin ℝ olduğunun bulunması","Gerekçe: aralıklar ortak bölgeyle birleşiyor"),
 B("A ve B kümelerinin ℝ'ye göre tümleyenlerini yazınız; tümleyenlerin birleşimini bulunuz.",4,"A' = (4, ∞), B' = (−∞, −1). A' ∪ B' = (−∞, −1) ∪ (4, ∞).","A' doğru","B' doğru","Birleşimin doğru yazılması"),
 B("A ∩ B aralığındaki tam sayıların sayısını bulunuz.",3,"−1, 0, 1, 2, 3, 4 → 6 tam sayı.","Tam sayıların listelenmesi","6 sonucu")]),
Q("9.1.4","İşlem özellikleri",`<p>Bilet gişesinde Selim, hızlı hesap için çarpmanın toplama ve çıkarma üzerine dağılma özelliğinden yararlanıyor.</p>`,[
 B("7 · 98 çarpımını dağılma özelliğiyle (98 = 100 − 2) hesaplayınız.",4,"7(100 − 2) = 700 − 14 = 686.","98'in 100 − 2 olarak yazılması","686 sonucu"),
 B("Dağılma özelliğinin a, b, c gerçek sayıları için cebirsel gösterimini yazınız.",3,"a(b − c) = ab − ac ve a(b + c) = ab + ac.","Toplama üzerine dağılma","Çıkarma üzerine dağılma (kısmen kabul)"),
 B("(a + b)² = a² + 2ab + b² özdeşliğinden yararlanarak 103² değerini bulunuz.",4,"103² = (100 + 3)² = 10000 + 600 + 9 = 10609.","103'ün 100 + 3 yazılması","Özdeşliğin uygulanması","10609"),
 B("Aynı özdeşliği bir alan modeliyle gösteriniz (kenarı a + b olan kare).",3,"Kenarı a + b olan karenin alanı; kenarı a olan kare (a²), kenarı b olan kare (b²) ve iki dikdörtgen (2ab) alanlarının toplamıdır.","Dört parçanın tanımlanması","Alanların toplanarak özdeşliğe ulaşılması")]),
Q("9.2.1","Doğrusal fonksiyonlar",`<p>Parkın çay ocağındaki su ısıtıcısı 20 °C'de çalıştırılıyor. Sıcaklık <i>t</i>. dakikada <b>T(t) = 8t + 20</b> °C olmaktadır (kaynama noktasına kadar).</p>`,[
 B("T fonksiyonunu f(t) = t'den elde etmek için gereken dönüşümleri yazınız.",4,"f(t) = t grafiği dikey yönde 8 katına gerilir, sonra 20 birim yukarı ötelenir.","8 ile gerilme","20 birim yukarı öteleme"),
 B("Suyun 100 °C'ye ulaştığı anı bulunuz.",4,"8t + 20 = 100 → t = 10 dakika.","Denklemin kurulması","t = 10"),
 B("T fonksiyonunun tanım ve görüntü kümesini yazınız.",3,"Tanım kümesi [0, 10]; görüntü kümesi [20, 100].","Tanım kümesi","Görüntü kümesi"),
 B("T'nin artan olup olmadığını belirterek bire birliğini yorumlayınız.",3,"Eğim 8 > 0, T artandır; artan fonksiyon bire birdir. Her sıcaklık değeri yalnızca bir anda görülür.","Artan olduğu","Bire bir olduğu ve yorumu")]),
Q("9.2.1","Doğrusal fonksiyonlar",`<p>Parktaki iki yürüyüş yolu <b>g(x) = 2x − 1</b> ve <b>h(x) = 2x + 3</b> doğrusal fonksiyonlarının grafikleriyle gösterilmiştir.</p>${FG({t:"g ve h grafikleri",xr:[-4,4],yr:[-6,8],sx:1,sy:2,f:[{fn:x=>2*x-1,c:BLU,l:"g",lx:3,dx:-8,dy:14},{fn:x=>2*x+3,c:RED,l:"h",lx:2,dx:-8,dy:-6}]})}`,[
 B("h fonksiyonunun grafiğinin g grafiğinden iki farklı dönüşümle elde edilebileceğini gösteriniz.",6,"h(x) = g(x) + 4 (4 birim yukarı öteleme). Ayrıca g(x + 2) = 2(x + 2) − 1 = 2x + 3 = h(x) (2 birim sola öteleme).","4 birim yukarı öteleme ve doğrulama","2 birim sola öteleme","Cebirsel doğrulama (g(x+2) = h(x))"),
 B("İki doğrunun neden paralel olduğunu eğimlerle açıklayınız.",4,"Her ikisinin eğimi 2'dir; eğimleri eşit doğrular paraleldir, kesişmezler.","Eğimlerin 2 olarak bulunması","Eşit eğim ve paralellik sonucu"),
 B("Doğruların y eksenini kestiği noktaları yazınız.",4,"g: (0, −1); h: (0, 3).","g'nin y kesimi","h'nin y kesimi")]),
Q("9.2.2","Mutlak değer fonksiyonu",`<p>Parkın iki kanalının derinliği <b>m(x) = |x − 1| + 2</b> ve <b>n(x) = |x − 1| − 2</b> fonksiyonlarıyla modellenmiştir.</p>${FG({t:"m ve n",xr:[-4,6],yr:[-3,7],sx:1,sy:2,f:[{fn:x=>Math.abs(x-1)+2,c:BLU,l:"m",lx:5,dy:-6},{fn:x=>Math.abs(x-1)-2,c:RED,l:"n",lx:5,dy:14}]})}`,[
 B("m fonksiyonunun sıfırı olup olmadığını gerekçelendiriniz.",4,"|x − 1| ≥ 0 olduğundan m(x) ≥ 2 > 0. m'nin sıfırı yoktur.","|x − 1| ≥ 0 gerekçesi","m(x) ≥ 2 ve sonuç"),
 B("n fonksiyonunun sıfırlarını bulunuz.",4,"|x − 1| = 2 → x − 1 = 2 veya x − 1 = −2 → x = 3 ve x = −1.","|x − 1| = 2","x = 3","x = −1"),
 B("n fonksiyonunun görüntü kümesini yazınız.",3,"|x − 1| ≥ 0 olduğundan n(x) ≥ −2. Görüntü kümesi [−2, ∞).","|x − 1| ≥ 0 değerlendirmesi","[−2, ∞) yazılması"),
 B("n grafiğinin m grafiğinden nasıl elde edildiğini yazınız.",3,"n(x) = m(x) − 4; m grafiği 4 birim aşağı ötelenir.","n(x) = m(x) − 4","4 birim aşağı öteleme")]),
Q("9.2.3","Denklem ve eşitsizlik problemi",`<p>Park girişinde yetişkin bileti 12 TL, öğrenci bileti 7 TL'dir. Bir grupta toplam 20 kişi vardır. <i>x</i>, yetişkin sayısıdır. Grup 180 TL ödemiştir.</p>`,[
 B("Verilenleri denklemle ifade ediniz.",5,"12x + 7(20 − x) = 180.","Öğrenci sayısının 20 − x olarak yazılması","Denklemin kurulması"),
 B("Gruptaki yetişkin ve öğrenci sayılarını bulunuz.",5,"5x + 140 = 180 → x = 8. 8 yetişkin, 12 öğrenci.","Denklemin çözümü (x = 8)","Öğrenci sayısı 12"),
 B("20 kişilik bir grubun en az 200 TL ödemesi için gruptaki yetişkin sayısı en az kaç olmalıdır?",5,"12x + 7(20 − x) ≥ 200 → 5x ≥ 60 → x ≥ 12. En az 12 yetişkin.","Eşitsizliğin kurulması","x ≥ 12 bulunması")]),
Q("9.2.3","Denklem ve eşitsizlik problemi",`<p>Parkın çit alanı dikdörtgendir. Kısa kenar <i>x</i> m, uzun kenar (x + 10) m'dir. Çitin metresi 150 TL'dir.</p>`,[
 B("Çevre fonksiyonunu x türünden yazınız; çevre en çok 200 m olacaksa x'in alabileceği değerleri bulunuz.",5,"Ç(x) = 2(x + x + 10) = 4x + 20. 4x + 20 ≤ 200 → x ≤ 45.","Çevre ifadesi (4x + 20)","Eşitsizliğin kurulması","x ≤ 45 sonucu"),
 B("Çit bütçesi en çok 24 000 TL ise x en çok kaç metre olabilir?",5,"150(4x + 20) ≤ 24000 → 4x + 20 ≤ 160 → x ≤ 35.","Bütçe eşitsizliği","x ≤ 35"),
 B("Bu koşulda kısa kenarın alabileceği tam sayı değerlerinin sayısını bulunuz (x > 0).",5,"0 < x ≤ 35 → x = 1, 2, …, 35 → 35 değer.","Aralığın yazılması (0 < x ≤ 35)","Tam sayıların belirlenmesi","35 değeri")]),
]);
})();
(function(){"use strict";const {A,B,Q,PUSH,KY,BT,FG,GG,SN}=window.YZX;
/* S4: 9.1.1, 9.1.3, 9.2.1x2, 9.2.2, 9.2.3 */
PUSH(4,"Çarşıda Matematik","Köklü ifadeler, sayı kümeleri, fonksiyonlar ve problemler","Pazar yerinde yaşanan günlük durumlar; üslü sayılardan fonksiyonlara kadar matematiği gerektiriyor.",[
Q("9.1.1","Üslü ve köklü ifadeler",`<p>Güneş'ten çıkan ışık yaklaşık 3 · 10⁸ m/s hızla yayılır. Güneş ile Dünya arası yaklaşık 1,5 · 10¹¹ m'dir.</p>`,[
 B("Işığın Güneş'ten Dünya'ya ulaşma süresini saniye cinsinden bulunuz.",6,"(1,5 · 10¹¹) / (3 · 10⁸) = 0,5 · 10³ = 500 saniye.","Bölme işleminin kurulması","Üslü ifadelerin bölünmesi (10¹¹ / 10⁸ = 10³)","500 saniye"),
 B("Bulduğunuz süreyi dakika ve saniye olarak yazınız.",4,"500 s = 8 dakika 20 saniye (8 · 60 = 480).","Dakikaya çevirme","8 dk 20 s"),
 B("√72 / √2 ifadesinin değerini bulunuz.",3,"√72 / √2 = √(72/2) = √36 = 6.","Kök içinde bölme","6"),
 B("(√3 + 1)(√3 − 1) çarpımını hesaplayınız.",3,"(√3)² − 1² = 3 − 1 = 2.","Özdeşliğin kullanılması","2")]),
Q("9.1.3","Sayı kümeleri",`<p>Elif, “Ondalık gösterimi sonsuz sürüp giden her sayı irrasyoneldir.” diyor.</p>`,[
 B("x = 0,333… sayısının 1/3'e eşit olduğunu gösteriniz.",6,"x = 0,333… ise 10x = 3,333…; çıkarılırsa 9x = 3 → x = 1/3.","10x yazılması","Çıkarma işlemi (9x = 3)","x = 1/3"),
 B("Elif'in görüşünü bu sonuca göre değerlendiriniz.",5,"0,333… sonsuz ondalıklıdır ama 1/3 rasyoneldir. Görüş yanlıştır; tekrar eden sonsuz ondalıklar rasyoneldir.","0,333…'ün rasyonel olduğu","Görüşün yanlış olduğu sonucu"),
 B("√2 gibi bir irrasyonel sayının ondalık gösteriminin farkını açıklayınız.",5,"Irrasyonel sayıların ondalık gösterimi sonsuzdur ve hiçbir basamak grubu tekrar etmez (periyodik değildir).","Sonsuz olduğunun belirtilmesi","Tekrar etmediği (periyodik olmadığı)")]),
Q("9.2.1","Doğrusal fonksiyonlar",`<p>Bir tamirci, sabit 40 TL ve saat başı 30 TL alıyor. t saat çalışma için <b>U(t) = 30t + 40</b> (TL).</p>`,[
 B("U fonksiyonunu f(t) = t referans fonksiyonundan hangi dönüşümlerle elde ederiz?",5,"f(t) = t dikey yönde 30 katına gerilir; sonra 40 birim yukarı ötelenir.","30 ile gerilme","40 birim yukarı öteleme"),
 B("3,5 saatlik çalışmanın ücretini bulunuz.",4,"U(3,5) = 30 · 3,5 + 40 = 105 + 40 = 145 TL.","Değer yerine yazma","145 TL"),
 B("220 TL ödeyen müşterinin kaç saat çalışma istediğini bulunuz.",4,"30t + 40 = 220 → t = 6 saat.","Denklem","t = 6"),
 B("U'nun bire bir olup olmadığını gerekçelendiriniz.",4,"Eğim 30 > 0; U artandır, bire birdir. Farklı süreler farklı ücretlere karşılık gelir.","Artan olduğu","Bire bir sonucu")]),
Q("9.2.1","Doğrusal fonksiyonlar",`<p>g(x) = x + 2 ve h(x) = −x + 2 fonksiyonlarının grafikleri çizilmiştir.</p>${FG({t:"g ve h",xr:[-4,4],yr:[-3,6],sx:1,sy:1,f:[{fn:x=>x+2,c:BLU,l:"g",lx:3,dx:-8,dy:-6},{fn:x=>-x+2,c:RED,l:"h",lx:-3,dx:10,dy:-6}],pt:[{x:0,y:2,c:GRN,l:"(0,2)",dx:8,dy:-8}]})}`,[
 B("g ve h fonksiyonlarını f(x) = x'ten elde etmek için gereken dönüşümleri karşılaştırınız.",5,"g(x) = f(x) + 2: 2 birim yukarı öteleme. h(x) = −f(x) + 2: x eksenine göre yansıma, sonra 2 birim yukarı öteleme.","g için dönüşüm","h için yansıma","h için öteleme"),
 B("İki grafiğin kesişim noktasını bulunuz.",4,"x + 2 = −x + 2 → x = 0, y = 2. Kesişim noktası (0, 2).","Denklem","(0, 2)"),
 B("g(x) ≥ h(x) eşitsizliğinin çözüm kümesini bulunuz.",4,"x + 2 ≥ −x + 2 → 2x ≥ 0 → x ≥ 0. Çözüm kümesi [0, ∞).","Eşitsizliğin kurulması","[0, ∞)"),
 B("g'nin artan, h'nin azalan olduğunu eğimleriyle açıklayınız.",4,"g'nin eğimi 1 > 0, artan. h'nin eğimi −1 < 0, azalan.","g'nin artan olması","h'nin azalan olması")]),
Q("9.2.2","Mutlak değer fonksiyonu",`<p>Pazar tezgâhının gölgeliği <b>m(x) = |x + 2| − 1</b> fonksiyonuyla çiziliyor.</p>${FG({t:"m(x) = |x + 2| − 1",xr:[-6,3],yr:[-2,5],f:[{fn:x=>Math.abs(x+2)-1,c:RED,l:"m",lx:2,dy:-6}],pt:[{x:-2,y:-1,c:BLU,l:"(−2,−1)",dx:6,dy:14}]})}`,[
 B("m'yi f(x) = x'ten adım adım oluşturunuz.",5,"x + 2 (2 birim sola öteleme); |x + 2|; 1 birim aşağı öteleme.","x + 2","Mutlak değer","1 birim aşağı öteleme"),
 B("Köşe noktasını ve sıfırlarını bulunuz.",4,"Köşe (−2, −1). |x + 2| = 1 → x = −1 veya x = −3.","Köşe noktası","İki sıfır"),
 B("m(x) < 0 eşitsizliğinin çözüm kümesini bulunuz.",4,"|x + 2| < 1 → −1 < x + 2 < 1 → −3 < x < −1. Çözüm kümesi (−3, −1).","Eşitsizliğin kurulması","(−3, −1)"),
 B("m fonksiyonunun görüntü kümesini yazınız.",4,"|x + 2| ≥ 0 olduğundan m(x) ≥ −1. Görüntü kümesi [−1, ∞).","|x + 2| ≥ 0","[−1, ∞)")]),
Q("9.2.3","Denklem ve eşitsizlik problemi",`<p>Pazarda sayı oyunu oynanıyor.</p>`,[
 B("Ardışık üç çift sayının toplamı 78'dir. Bu sayıları bulunuz.",6,"x + (x + 2) + (x + 4) = 78 → 3x + 6 = 78 → x = 24. Sayılar 24, 26, 28.","Denklemin kurulması","x = 24","Üç sayı"),
 B("Bir sayının 3 katının 4 eksiği, o sayının 2 katının 9 fazlasından küçüktür. Bu sayının hangi aralıkta olduğunu bulunuz.",6,"3x − 4 < 2x + 9 → x < 13. Sayı 13'ten küçüktür: (−∞, 13).","Eşitsizliğin kurulması","x < 13 sonucu","Aralık gösterimi"),
 B("Bu sayı tam sayı ise en büyük değerini bulup koşulu bu değer için doğrulayınız.",5,"En büyük tam sayı 12. 3 · 12 − 4 = 32 < 2 · 12 + 9 = 33. Koşul sağlanır.","12 bulunması","Sayıların hesaplanması","32 < 33 sonucu")]),
]);
})();
