"use strict";
/* LGS MATEMATİK · Ünite 9-12 */
REG(8,9,0,[
{id:"8.9.1",ad:"Üçgenin Açıları ve Pisagor",ac:"M.8.9.1: Üçgenlerde iç ve dış açı özelliklerini ve Pisagor bağıntısını kullanır.",b:"geo",
 k:[
 {b:"İç ve dış açılar",m:["Üçgenin <b>iç açılarının toplamı 180°</b>’dir. Bir <b>dış açı</b>, kendisine komşu olmayan iki iç açının toplamına eşittir.","Örnek: iki iç açı 50° ve 60° ise üçüncü açı 180 − 110 = 70°."],k:"İç açılar: 180°; dış açı = komşu olmayan iki iç açının toplamı.",g:()=>Vtri({t:"A + B + C = 180°",a:["50°","60°","70°"]})},
 {b:"Pisagor bağıntısı",m:["Dik üçgende <b>dik kenarların kareleri toplamı hipotenüsün karesine eşittir</b>: a² + b² = c². Hipotenüs, dik açının karşısındaki en uzun kenardır.","3-4-5, 5-12-13, 8-15-17 sık kullanılan üçlülerdir."],k:"a² + b² = c² (c hipotenüs).",g:()=>Vtri({t:"3 – 4 – 5",p:[[50,140],[230,140],[50,50]],n:["B","C","A"],s:["","","3"],dik:0,fill:"#e4eef6"})},
 {b:"Pisagor ile uzunluk bulma",m:["Merdiven duvara 6 m yükseklikte dayanıyor, tabanı duvardan 8 m uzakta: boy = √(6² + 8²) = √100 = <b>10 m</b>. Dik üçgen görünmüyorsa çizerek bul."],k:"Önce dik üçgeni bul.",g:()=>Vzincir({t:"Merdiven",a:[["6² + 8² = 36 + 64","var(--su)"],["= 100","var(--isaret)"],["Boy = 10 m","var(--dogru)"]]})}],
 d:[{t:"esle",ad:"Pisagor üçlüleri",g:"Dik kenarlar ile hipotenüsü eşleştir.",cift:[["3 ve 4","5"],["5 ve 12","13"],["6 ve 8","10"],["8 ve 15","17"]],w:"a² + b² = c²."},
  {t:"sinif",ad:"Dik üçgen mi?",g:"Kenarları verilen üçgen dik üçgen mi?",kat:[{id:"e",ad:"Dik üçgen",c:"var(--dogru)"},{id:"h",ad:"Dik üçgen değil",c:"var(--yanlis)"}],oge:[{t:"6, 8, 10",k:"e",w:"36 + 64 = 100."},{t:"4, 5, 6",k:"h",w:"16 + 25 = 41 ≠ 36."},{t:"5, 12, 13",k:"e",w:"25 + 144 = 169."},{t:"7, 8, 9",k:"h",w:"49 + 64 = 113 ≠ 81."}]}],
 o:[
  Q("Bir üçgenin iki iç açısı 50° ve 65° ise üçüncü iç açısı kaç derecedir?",["65","55","75","115"],"180 − 115 = 65."),
  Q("Dik kenar uzunlukları 6 cm ve 8 cm olan dik üçgenin hipotenüsü kaç cm’dir?",["10","14","12","√14"],"√(36 + 64) = 10."),
  Q("Bir merdiven, duvarın 12 m yüksekliğindeki bir noktasına dayanmıştır. Merdivenin tabanı duvardan 5 m uzaktadır. Merdivenin boyu kaç m’dir?",["13","17","12,5","11"],"√(144 + 25) = 13.","Merdiven duvara 12 m yükseklikte dayanıyor; taban duvardan 5 m uzakta."),
  Q("Hipotenüsü 17 cm, bir dik kenarı 8 cm olan dik üçgenin diğer dik kenarı kaç cm’dir?",["15","9","12","√353"],"289 − 64 = 225; √225 = 15."),
  Q("Bir üçgenin bir dış açısı 120°, bu açıya komşu olmayan iç açılardan biri 50° ise diğeri kaç derecedir?",["70","60","130","80"],"120 = 50 + x → x = 70."),
  Q("Kenar uzunlukları 9 cm, 12 cm ve 15 cm olan üçgenin alanı kaç cm²’dir?",["54","90","108","67,5"],"9² + 12² = 15² → dik üçgen; alan 9·12/2 = 54.")]},
{id:"8.9.2",ad:"Üçgen Eşitsizliği ve Kenar-Açı",ac:"M.8.9.2: Üçgenin kenar uzunlukları ile açıları arasındaki ilişkiyi kullanır.",b:"geo",
 k:[
 {b:"Üçgen eşitsizliği",m:["Bir üçgenin herhangi iki kenarının uzunlukları toplamı üçüncü kenardan <b>büyük</b>, farkı ise üçüncü kenardan <b>küçüktür</b>: |a − b| &lt; c &lt; a + b.","Kenarları 4 ve 9 olan üçgenin üçüncü kenarı 5 &lt; c &lt; 13."],k:"Kenar, diğer ikisinin farkı ile toplamı arasında.",g:()=>Vsayi({t:"4 ve 9 → 5 < c < 13",min:3,max:15,pts:[[5,"5","var(--su)"],[13,"13","var(--isaret)"]],ok:[5,13],h:92})},
 {b:"Büyük açının karşısı büyük kenar",m:["Üçgende <b>büyük açının karşısındaki kenar büyüktür</b>. Eşit açıların karşısındaki kenarlar eşittir (ikizkenar üçgen)."],k:"Büyük açı ↔ büyük kenar.",g:()=>Vtri({t:"A > B > C ⇒ a > b > c",p:[[40,150],[250,150],[120,50]],n:["B","C","A"],a:["40°","60°","80°"]})},
 {b:"Çevre problemi",m:["Üçgen oluşturulabilir mi? 3, 4, 8: 3 + 4 = 7 &lt; 8 → <b>oluşamaz</b>. Çevresi en uzun üçgen için üçüncü kenar, ikisinin toplamından 1 az olan tam sayı alınır."],k:"En uzun kenar, diğer ikisinin toplamından küçük olmalı.",g:()=>Vparag({t:"3, 4, 8",b:[["3 + 4 = 7","8’den küçük","var(--yanlis)"],["Sonuç","Üçgen oluşmaz","var(--yanlis)"]],rh:44})}],
 d:[{t:"sinif",ad:"Üçgen çizilir mi?",g:"Verilen kenarlarla üçgen oluşturulabilir mi?",kat:[{id:"e",ad:"Oluşur",c:"var(--dogru)"},{id:"h",ad:"Oluşmaz",c:"var(--yanlis)"}],oge:[{t:"3, 4, 5",k:"e",w:"3 + 4 > 5."},{t:"2, 3, 6",k:"h",w:"2 + 3 < 6."},{t:"5, 5, 9",k:"e",w:"5 + 5 > 9."},{t:"4, 4, 8",k:"h",w:"4 + 4 = 8, üçgen olmaz."}]}],
 o:[
  Q("Kenar uzunlukları 4 cm ve 9 cm olan üçgenin üçüncü kenarı en çok kaç cm olabilir (tam sayı)?",["12","13","5","8"],"5 < c < 13 → en çok 12."),
  Q("Aşağıdaki kenar uzunluklarından hangisiyle bir üçgen çizilebilir?",["5, 7, 11","3, 4, 8","2, 3, 6","4, 4, 8"],"5 + 7 = 12 > 11."),
  Q("Bir üçgenin iki kenarı 7 cm ve 10 cm’dir. Üçüncü kenarın uzunluğu tam sayı olduğuna göre bu üçgenin çevresi en çok kaç cm olabilir?",["33","34","20","30"],"3 < c < 17 → c = 16; çevre 7 + 10 + 16 = 33."),
  Q("ABC üçgeninde m(A) = 80°, m(B) = 60°, m(C) = 40° olduğuna göre kenarların sıralaması hangisidir?",["|BC| > |AC| > |AB|","|AB| > |AC| > |BC|","|AC| > |AB| > |BC|","|BC| = |AC| = |AB|"],"Büyük açının karşısı büyük kenar: A karşısı BC, B karşısı AC, C karşısı AB."),
  Q("İkizkenar bir üçgenin tepe açısı 40° ise taban açılarından biri kaç derecedir?",["70","40","50","80"],"(180 − 40)/2 = 70."),
  Q("Bir üçgenin kenar uzunlukları 3, x ve 8’dir. x tam sayı olduğuna göre x’in alabileceği kaç farklı değer vardır?",["5","4","6","3"],"5 < x < 11 → 6, 7, 8, 9, 10 → 5 değer.")]}
]);

REG(8,10,0,[
{id:"8.10.1",ad:"Eşlik ve Benzerlik",ac:"M.8.10.1: Eş ve benzer şekillerin özelliklerini ve oranlarını kullanır.",b:"geo",
 k:[
 {b:"Eşlik",m:["Şekil ve büyüklükleri aynı olan şekillere <b>eş</b> denir. Eş şekillerin karşılıklı kenar ve açıları eşittir. Üçgenlerde eşlik: <b>K-K-K, K-A-K, A-K-A</b>."],k:"Eş: aynı şekil, aynı büyüklük.",g:()=>Vtablo({t:"Eşlik kuralları",lw:60,h:["Ne eşit?"],r:[["KKK","3 kenar"],["KAK","2 kenar, arası açı"],["AKA","2 açı, arası kenar"]]})},
 {b:"Benzerlik ve oran",m:["Şekilleri aynı, büyüklükleri farklı olabilir. <b>Benzerlik oranı</b> karşılıklı kenarların oranıdır. Benzer şekillerin açıları eşit, kenarları orantılıdır.","Oran k ise <b>çevreler oranı k</b>, <b>alanlar oranı k²</b>’dir."],k:"Kenar oranı k → alan oranı k².",g:()=>Vkesr({t:"Benzerlik oranı 1/2",k:.5,s1:["10","","8"],s2:["5","","4"]})},
 {b:"Gölge ve ölçek problemi",m:["Boyu 1,5 m olan kişinin gölgesi 2 m iken ağacın gölgesi 8 m ise ağaç boyu: 1,5/2 = h/8 → <b>h = 6 m</b>. Haritalardaki ölçek de benzerliktir."],k:"Aynı anda gölge-boy oranı eşittir.",g:()=>Vzincir({t:"Gölge problemi",a:[["1,5 / 2 = h / 8","var(--su)"],["h = 1,5 · 4","var(--isaret)"],["h = 6 m","var(--dogru)"]]})}],
 d:[{t:"esle",ad:"Oran – sonuç",g:"Benzerlik oranını sonuçla eşleştir.",cift:[["Oran 1/2: çevre","1/2"],["Oran 1/2: alan","1/4"],["Oran 1/3: alan","1/9"],["Oran 2: alan","4"]],w:"Alan oranı = oranın karesi."},
  {t:"sinif",ad:"Eş mi, benzer mi?",g:"İki şekil nasıl?",kat:[{id:"e",ad:"Eş",c:"var(--su)"},{id:"b",ad:"Benzer (eş değil)",c:"var(--isaret)"}],oge:[{t:"Kenarları 3-4-5 olan iki üçgen",k:"e",w:"Aynı ölçüler."},{t:"Kenarları 3-4-5 ve 6-8-10 olan üçgenler",k:"b",w:"Oran 2."},{t:"Aynı yarıçaplı iki daire",k:"e",w:"Aynı büyüklük."},{t:"Yarıçapları 2 ve 5 olan iki daire",k:"b",w:"Bütün daireler benzer."}]}],
 o:[
  Q("Benzerlik oranı 1/2 olan iki üçgenden küçüğünün çevresi 12 cm ise büyüğünün çevresi kaç cm’dir?",["24","6","48","36"],"Çevreler oranı 1/2 → büyük 24."),
  Q("Benzerlik oranı 1/3 olan iki benzer şekilden küçüğünün alanı 5 cm² ise büyüğünün alanı kaç cm²’dir?",["45","15","25","10"],"Alan oranı 1/9 → 45."),
  Q("Boyu 1,5 m olan bir kişinin gölgesi 2 m iken yan taraftaki bir direğin gölgesi 8 m ölçülmüştür. Direğin boyu kaç m’dir?",["6","4","5","10,5"],"1,5/2 = h/8 → h = 6.","Aynı anda ölçülen boy ve gölge uzunlukları orantılıdır."),
  Q("1/250 000 ölçekli haritada iki şehir arası 6 cm olarak ölçülmüştür. Şehirler arası gerçek uzaklık kaç km’dir?",["15","1,5","150","25"],"6 · 250 000 = 1 500 000 cm = 15 km.","Haritanın ölçeği 1/250 000’dir."),
  Q("İki benzer dikdörtgenin kısa kenarları 4 cm ve 6 cm’dir. Küçüğünün uzun kenarı 10 cm ise büyüğünün uzun kenarı kaç cm’dir?",["15","12","20","16"],"Oran 6/4 = 3/2 → 10 · 3/2 = 15."),
  Q("Benzerlik oranı k olan iki benzer üçgenin alanları oranı 16 ise k kaçtır?",["4","16","8","2"],"k² = 16.")]}
]);

REG(8,11,0,[
{id:"8.11.1",ad:"Dönüşüm Geometrisi",ac:"M.8.11.1: Öteleme, yansıma ve dönme ile şekilleri dönüştürür.",b:"geo",
 k:[
 {b:"Öteleme",m:["Şekli yön ve uzaklık değiştirmeden <b>kaydırmaktır</b>. A(2, 3) noktası 4 birim sağa, 1 birim aşağı ötelenirse A′(6, 2) olur. Şeklin boyu ve yönü değişmez."],k:"Öteleme: kaydır, şekil aynı kalır.",g:()=>Vkoord({t:"Öteleme: (+4, −1)",x:[-1,8],y:[-1,6],poly:[{p:[[1,3],[2,5],[3,3]],c:"var(--su)"},{p:[[5,2],[6,4],[7,2]],c:"var(--isaret)"}],pts:[[1,3,"A"],[5,2,"A′"]]})},
 {b:"Yansıma",m:["Bir şeklin aynadaki görüntüsüdür. <b>x eksenine göre yansımada</b> y işareti değişir: (3, 2) → (3, −2). <b>y eksenine göre yansımada</b> x işareti değişir: (3, 2) → (−3, 2). Yansıma şekli ters çevirir ama ölçüleri korur."],k:"x eksenine göre: y → −y. y eksenine göre: x → −x.",g:()=>Vkoord({t:"x eksenine göre yansıma",x:[-1,6],y:[-4,4],poly:[{p:[[1,1],[3,1],[2,3]],c:"var(--su)"},{p:[[1,-1],[3,-1],[2,-3]],c:"var(--isaret)"}]})},
 {b:"Dönme ve simetri",m:["Orijin etrafında 90° saat yönünün tersine dönmede (x, y) → (−y, x). 180° dönmede (x, y) → (−x, −y). Dönme, şeklin boyutunu korur.","<b>Simetri doğrusu</b>: şekli iki eş parçaya ayıran doğru. Karenin 4, eşkenar üçgenin 3 simetri doğrusu vardır."],k:"180°: iki koordinatın da işareti değişir.",g:()=>Vkoord({t:"180° dönme (orijin)",x:[-5,5],y:[-4,4],poly:[{p:[[1,1],[3,1],[2,3]],c:"var(--su)"},{p:[[-1,-1],[-3,-1],[-2,-3]],c:"var(--isaret)"}]})}],
 d:[{t:"esle",ad:"Dönüşüm – sonuç",g:"(3, 2) noktasının görüntüsünü eşleştir.",cift:[["x eksenine göre yansıma","(3, −2)"],["y eksenine göre yansıma","(−3, 2)"],["Orijine göre 180° dönme","(−3, −2)"],["2 sağa, 1 yukarı öteleme","(5, 3)"]],w:"Hangi koordinatın işareti değişiyor?"},
  {t:"sinif",ad:"Hangi dönüşüm?",g:"Şekil nasıl dönüştürülmüş?",kat:[{id:"o",ad:"Öteleme",c:"var(--su)"},{id:"y",ad:"Yansıma",c:"var(--isaret)"},{id:"d",ad:"Dönme",c:"var(--yes)"}],oge:[{t:"Şekil yönü değişmeden 5 birim sağa kayıyor.",k:"o",w:"Kaydırma."},{t:"Şekil ayna görüntüsü gibi ters dönüyor.",k:"y",w:"Aynadaki görüntü."},{t:"Şekil bir noktanın etrafında 90° çevriliyor.",k:"d",w:"Dönme."}]}],
 o:[
  Q("A(2, 3) noktası 4 birim sağa, 1 birim aşağı ötelenirse hangi nokta elde edilir?",["(6, 2)","(−2, 4)","(6, 4)","(2, 7)"],"x + 4, y − 1."),
  Q("B(3, −2) noktasının x eksenine göre yansıması aşağıdakilerden hangisidir?",["(3, 2)","(−3, −2)","(−3, 2)","(2, 3)"],"y işareti değişir."),
  Q("C(−4, 1) noktasının y eksenine göre yansıması aşağıdakilerden hangisidir?",["(4, 1)","(−4, −1)","(4, −1)","(1, −4)"],"x işareti değişir."),
  Q("Koordinat düzleminde köşeleri (1, 1), (3, 1), (2, 3) olan üçgen, orijine göre 180° döndürüldüğünde (2, 3) köşesinin görüntüsü aşağıdakilerden hangisi olur?",["(−2, −3)","(2, −3)","(−2, 3)","(3, 2)"],"(x, y) → (−x, −y)."),
  Q("Aşağıdaki şekillerden hangisinin tam 4 simetri doğrusu vardır?",["Kare","Dikdörtgen","Eşkenar üçgen","Eşkenar dörtgen"],"Karenin 4, dikdörtgenin ve eşkenar dörtgenin 2, eşkenar üçgenin 3 simetri doğrusu vardır."),
  Q("A(1, 2) noktası önce x eksenine göre yansıtılıyor, ardından 3 birim sola öteleniyor. Son nokta aşağıdakilerden hangisidir?",["(−2, −2)","(4, −2)","(−2, 2)","(1, −5)"],"x eksenine göre (1, −2); 3 sola (−2, −2).")]}
]);

REG(8,12,0,[
{id:"8.12.1",ad:"Prizma, Silindir ve Koni",ac:"M.8.12.1: Prizma, silindir ve koninin hacmini ve yüzey alanını hesaplar.",b:"cis",
 k:[
 {b:"Prizma ve silindir",m:["<b>Hacim = taban alanı × yükseklik</b>. Dikdörtgenler prizmasında V = a·b·h. Silindirde taban daire: <b>V = πr²h</b>. Yüzey alanı silindirde 2πr² + 2πrh.","Birimler: uzunluk cm ise hacim cm³’tür. 1 litre = 1000 cm³."],k:"V = taban alanı × yükseklik.",g:()=>Vcisim({t:"Silindir",k:"silindir",l:{r:"r",h:"h"}})},
 {b:"Koni ve piramit",m:["Koni ve piramidin hacmi, aynı tabanlı ve aynı yükseklikli prizma/silindirin <b>üçte biridir</b>: V = (taban alanı × h)/3. Koni için V = πr²h/3.","Koni: 3 cm yarıçap, 4 cm yükseklik → V = π·9·4/3 = 12π cm³."],k:"Koni = silindirin 1/3’ü.",g:()=>Vcisim({t:"Koni",k:"koni",l:{r:"r",h:"h",g:"l"}})},
 {b:"Birim dönüşümü",m:["1 cm³ = 1 mL, 1 dm³ = 1 L. Kenarları 20 cm, 30 cm, 50 cm olan dikdörtgen kaba 30 000 cm³ = <b>30 litre</b> su sığar. Su yüksekliği = hacim / taban alanı."],k:"cm³ → mL; 1000 cm³ → 1 litre.",g:()=>Vcisim({t:"Dikdörtgenler prizması",k:"prizma",l:{a:"30 cm",b:"20 cm",h:"50 cm"}})}],
 d:[{t:"esle",ad:"Cisim – formül",g:"Cismin hacim formülünü eşleştir.",cift:[["Silindir","πr²h"],["Koni","πr²h / 3"],["Dikdörtgenler prizması","a · b · h"],["Piramit","Taban alanı · h / 3"]],w:"Üçgen hatları: koni ve piramit 1/3."},
  {t:"sinif",ad:"Hacim mi, yüzey alanı mı?",g:"Hangi büyüklük hesaplanır?",kat:[{id:"h",ad:"Hacim",c:"var(--su)"},{id:"a",ad:"Yüzey alanı",c:"var(--isaret)"}],oge:[{t:"Bir kaba kaç litre su sığar?",k:"h",w:"İç boşluk = hacim."},{t:"Bir kutuyu kaplayacak kâğıt miktarı",k:"a",w:"Dış yüzey = alan."},{t:"Bir silindirik depodaki yakıt miktarı",k:"h",w:"Hacim."},{t:"Bir konserve kutusunun etiketi için gereken kâğıt",k:"a",w:"Yan yüzey alanı."}]}],
 o:[
  Q("Taban kenarları 4 cm ve 5 cm, yüksekliği 6 cm olan dikdörtgenler prizmasının hacmi kaç cm³’tür?",["120","60","240","30"],"4 · 5 · 6."),
  Q("Yarıçapı 3 cm, yüksekliği 10 cm olan silindirin hacmi kaç cm³’tür? (π = 3 alınız)",["270","90","180","810"],"3 · 9 · 10 = 270."),
  Q("Yarıçapı 3 cm, yüksekliği 4 cm olan koninin hacmi kaç π cm³’tür?",["12","36","9","18"],"π · 9 · 4 / 3 = 12π."),
  Q("Kenarları 20 cm, 30 cm ve 50 cm olan dikdörtgen biçimli boş bir akvaryuma kaç litre su sığar?",["30","300","3","60"],"30 000 cm³ = 30 L.","1 litre = 1000 cm³."),
  Q("Taban alanı 12 cm², yüksekliği 9 cm olan bir piramidin hacmi kaç cm³’tür?",["36","108","54","27"],"12 · 9 / 3 = 36."),
  Q("Yarıçapı 5 cm olan silindirik bir bardaktaki su yüksekliği 12 cm’dir. Bu su, tabanı kare olan 10 cm kenarlı bir kaba boşaltılırsa su yüksekliği kaç cm olur? (π = 3 alınız)",["9","12","3","6"],"Hacim 3·25·12 = 900; 900 / 100 = 9.","Silindirdeki su, kare tabanlı kaba boşaltılacaktır.")]}
]);
