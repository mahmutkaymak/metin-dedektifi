"use strict";
/* LGS MATEMATİK · Ünite 1-4 */
const Q=(q,o,w,not,v)=>{const r={q,o,w};if(not)r.not=`<div class="par">${not}</div>`;if(v)r.v=v;return r};
const PS=t=>`<div class="par">${t}</div>`;

REG(8,1,0,[
{id:"8.1.1",ad:"Çarpanlar ve Asal Sayılar",ac:"M.8.1.1: Pozitif tam sayıların çarpanlarını ve asal çarpanlarını bulur.",b:"say",
 k:[
 {b:"Çarpan, asal ve bileşik sayı",m:["Bir sayıyı <b>kalansız bölen</b> sayılara o sayının <b>çarpanları</b> denir. 12’nin çarpanları: 1, 2, 3, 4, 6, 12.","<b>Asal sayı:</b> yalnız 1’e ve kendisine bölünen, 1’den büyük sayı (2, 3, 5, 7, 11…). 2, tek çift asal sayıdır. <b>1 asal değildir.</b> İkiden fazla çarpanı olana <b>bileşik sayı</b> denir."],k:"Asal sayının tam iki çarpanı vardır.",g:()=>Vtablo({t:"Çarpanlar",lw:60,h:["Çarpanları","Adet"],r:[["12","1, 2, 3, 4, 6, 12","6"],["13","1, 13","2 (asal)"],["16","1, 2, 4, 8, 16","5"]]})},
 {b:"Asal çarpanlara ayırma",m:["Bir sayıyı asal sayıların çarpımı olarak yazmaya <b>asal çarpanlara ayırma</b> denir. <b>Çarpan ağacı</b> ile yapılır: sayıyı iki çarpana böl, bileşik olanları asal bulana kadar bölmeye devam et.","60 = 2 · 2 · 3 · 5 = <b>2² · 3 · 5</b>"],k:"Sonuçta yalnız asal sayılar kalmalı.",g:()=>Vagac({t:"60’ın çarpan ağacı",root:{v:"60",c:[{v:"6",c:[{v:"2",p:1},{v:"3",p:1}]},{v:"10",c:[{v:"2",p:1},{v:"5",p:1}]}]}})},
 {b:"Kaç çarpanı var?",m:["Sayıyı asal çarpanlarına ayır: <b>2ᵃ · 3ᵇ</b>. Çarpan sayısı = <b>(a+1)·(b+1)</b>.","Örnek: 60 = 2² · 3¹ · 5¹ → (2+1)(1+1)(1+1) = <b>12 çarpan</b>."],k:"Üslere 1 ekle, çarp.",g:()=>Vzincir({t:"36 = 2² · 3²",a:[["Üsler: 2 ve 2","var(--su)"],["(2+1)(2+1)","var(--isaret)"],["9 çarpan","var(--dogru)"]]})}],
 d:[{t:"sinif",ad:"Asal mı, bileşik mi?",g:"Sayıyı doğru gruba ayır.",kat:[{id:"a",ad:"Asal",c:"var(--su)"},{id:"b",ad:"Bileşik",c:"var(--isaret)"},{id:"i",ad:"İkisi de değil",c:"var(--soluk)"}],oge:[
   {t:"<b>7</b>",k:"a",w:"Yalnız 1 ve 7’ye bölünür."},{t:"<b>9</b>",k:"b",w:"1, 3, 9."},{t:"<b>1</b>",k:"i",w:"1 asal da bileşik de değildir."},{t:"<b>11</b>",k:"a",w:"Yalnız 1 ve 11."},{t:"<b>15</b>",k:"b",w:"3 · 5."},{t:"<b>2</b>",k:"a",w:"Tek çift asal sayı."},{t:"<b>51</b>",k:"b",w:"3 · 17."}]},
  {t:"esle",ad:"Sayı – asal çarpanlar",g:"Sayıyı asal çarpanlarına ayrılmış haliyle eşleştir.",cift:[["12","2² · 3"],["18","2 · 3²"],["20","2² · 5"],["30","2 · 3 · 5"],["36","2² · 3²"]],w:"Çarpan ağacıyla doğrula."}],
 o:[
  Q("72 sayısının asal çarpanlarına ayrılmış hali aşağıdakilerden hangisidir?",["2³ · 3²","2² · 3³","2⁴ · 3","2 · 3⁴"],"72 = 8 · 9 = 2³ · 3²."),
  Q("36 sayısının kaç tane pozitif tam sayı çarpanı vardır?",["9","8","6","12"],"36 = 2² · 3² → (2+1)(2+1) = 9."),
  Q("Aşağıdakilerden hangisi asal sayıdır?",["53","51","57","91"],"51 = 3·17, 57 = 3·19, 91 = 7·13; 53 asaldır."),
  Q("48 elma, her kasada 1’den fazla ve 48’den az elma olacak, kasalardaki elma sayıları eşit olacak biçimde kasalara yerleştirilecektir. Bu iş kaç farklı biçimde yapılabilir?",["8","10","6","9"],"48 = 2⁴ · 3 → 5·2 = 10 çarpan; 1 ve 48 hariç 8.","Elmalar, kasalardaki sayılar eşit olacak biçimde yerleştirilecek."),
  Q("Tam olarak 3 tane çarpanı olan en küçük doğal sayı kaçtır?",["4","6","9","8"],"Çarpanı 3 olan sayılar asalın karesidir: 4 (1, 2, 4)."),
  Q("2ᵃ · 3 sayısının 8 tane çarpanı olduğuna göre a kaçtır?",["3","2","4","7"],"(a+1)·2 = 8 → a = 3.")]},
{id:"8.1.2",ad:"EBOB ve EKOK",ac:"M.8.1.2: İki doğal sayının EBOB ve EKOK’unu bulur, problemler çözer.",b:"say",
 k:[
 {b:"EBOB: ortak bölenlerin en büyüğü",m:["12’nin çarpanları: 1, 2, 3, 4, 6, 12. 18’in çarpanları: 1, 2, 3, 6, 9, 18. <b>Ortak çarpanlar:</b> 1, 2, 3, 6. En büyüğü <b>6</b> olduğundan EBOB(12, 18) = 6.","“<b>En büyük, en çok, eşit parçalara, artık kalmadan</b>” gibi ifadeler EBOB’u çağrıştırır."],k:"EBOB, ortak asal çarpanların en küçük kuvvetlerinin çarpımıdır.",g:()=>Vvenn({t:"12 ve 18’in çarpanları",an:"12",bn:"18",ao:["4","12"],both:["1","2","3","6"],bo:["9","18"]})},
 {b:"EKOK: ortak katların en küçüğü",m:["12’nin katları: 12, 24, <b>36</b>, 48… 18’in katları: 18, <b>36</b>, 54… İkisinin de katı olan en küçük sayı 36 → EKOK(12, 18) = 36.","“<b>Aynı anda, ilk kez birlikte, en küçük, tekrar karşılaşma</b>” ifadeleri EKOK’u çağrıştırır. Formül: <b>EBOB · EKOK = a · b</b>."],k:"EKOK, tüm asal çarpanların en büyük kuvvetlerinin çarpımıdır.",g:()=>Vtablo({t:"12 ve 18",lw:70,h:["12 = 2²·3","18 = 2·3²"],r:[["EBOB","2·3","= 6"],["EKOK","2²·3²","= 36"],["Çarpım","6 · 36","= 216"]]})},
 {b:"Problemde hangisi?",m:["Metni oku, anahtar sözcüğe bak: <b>bölme / paylaştırma / kare parçalara ayırma</b> → EBOB. <b>Birlikte karşılaşma / tekrar aynı anda / döngü</b> → EKOK."],k:"Parçaya ayırıyorsan EBOB; tekrar buluşuyorsan EKOK.",g:()=>Vparag({t:"Hangisi?",b:[["EBOB","Eşit parçalara böl, en büyük","var(--su)"],["EKOK","Aynı anda tekrar, en küçük","var(--isaret)"]],rh:44})}],
 d:[{t:"sinif",ad:"EBOB mu, EKOK mu?",g:"Problem hangisiyle çözülür?",kat:[{id:"b",ad:"EBOB",c:"var(--su)"},{id:"k",ad:"EKOK",c:"var(--isaret)"}],oge:[
   {t:"24 m ve 36 m’lik iki ip, artık kalmadan eşit uzunlukta en uzun parçalara bölünecek.",k:"b",w:"Eşit, en uzun parça → EBOB."},
   {t:"Biri 6, diğeri 8 günde bir gelen iki arkadaş bugün buluştu. Yeniden ne zaman buluşurlar?",k:"k",w:"Tekrar buluşma → EKOK."},
   {t:"40 kalem ve 60 silgi, hiçbiri artmadan en çok kaç öğrenciye eşit paylaştırılır?",k:"b",w:"Eşit paylaşım, en çok → EBOB."},
   {t:"İki otobüs 15 ve 20 dakikada bir kalkıyor. Aynı anda kalktıktan sonra tekrar aynı anda ne zaman kalkarlar?",k:"k",w:"Aynı anda tekrar → EKOK."},
   {t:"48 cm × 72 cm’lik dikdörtgen zemin, en büyük kare karolarla kaplanacak. Karonun kenarı kaç cm olmalı?",k:"b",w:"Kenar, hem 48’i hem 72’yi bölmeli → EBOB."},
   {t:"3 ve 4 günde bir nöbet tutan iki öğrenci bugün birlikte nöbetteydi. Bir sonraki ortak nöbet kaç gün sonra?",k:"k",w:"Birlikte tekrar → EKOK."}]},
  {t:"mc",ad:"Hesapla",g:"EBOB ve EKOK değerlerini bul.",q:[
   Q("EBOB(24, 36) kaçtır?",["12","6","24","72"],"24 = 2³·3, 36 = 2²·3² → 2²·3 = 12."),
   Q("EKOK(12, 18) kaçtır?",["36","6","72","216"],"2²·3² = 36."),
   Q("EBOB(12, 18) = 6 ve EKOK(12, 18) = 36 ise bu iki değerin çarpımı hangi sayıya eşittir?",["12 · 18 = 216","12 + 18 = 30","36 + 6 = 42","18 − 12 = 6"],"EBOB · EKOK = a · b.")]}],
 o:[
  Q("EBOB(48, 72) kaçtır?",["24","12","36","8"],"48 = 2⁴·3, 72 = 2³·3² → 2³·3 = 24."),
  Q("EKOK(15, 20) kaçtır?",["60","5","30","300"],"15 = 3·5, 20 = 2²·5 → 2²·3·5 = 60."),
  Q("Bir torbada 90 kırmızı, bir torbada 120 mavi balon var. Her gruba aynı sayıda kırmızı ve mavi balon düşecek ve hiç balon artmayacak biçimde en çok kaç grup oluşturulabilir?",["30","15","10","60"],"EBOB(90, 120) = 30.","Balonlar gruplara paylaştırılacak: her grupta eşit sayıda kırmızı ve eşit sayıda mavi balon olacak."),
  Q("Kenar uzunlukları 36 m ve 60 m olan dikdörtgen bahçe, hepsi aynı boyutta kare yeşil alanlara bölünecektir. Karelerin kenarı en büyük olacağına göre kaç kare yapılır?",["15","30","5","60"],"EBOB(36, 60) = 12; (36/12)·(60/12) = 3·5 = 15."),
  Q("EBOB’u 4 ve EKOK’u 48 olan iki sayıdan biri 12 ise diğeri kaçtır?",["16","24","8","32"],"12 · x = 4 · 48 = 192 → x = 16."),
  Q("İki tabela, 8 ve 12 saniyede bir yanıyor. Birlikte yandıktan sonra 2 dakika içinde (ilk an hariç) kaç kez birlikte yanarlar?",["5","4","6","10"],"EKOK(8, 12) = 24 sn; 120 / 24 = 5.")]}
]);

REG(8,2,0,[
{id:"8.2.1",ad:"Üslü İfadeler ve İşlemler",ac:"M.8.2.1: Tam sayı kuvvetleriyle ilgili işlemleri yapar.",b:"say",
 k:[
 {b:"Üs nedir? Negatif ve sıfır üs",m:["aⁿ, a sayısının n kez kendisiyle çarpımıdır: 2³ = 2·2·2 = 8. <b>Negatif üs:</b> a⁻ⁿ = 1/aⁿ; 2⁻³ = 1/8. <b>Sıfırıncı kuvvet:</b> a⁰ = 1 (a ≠ 0).","Parantez farkı: <b>(−3)² = 9</b> ama <b>−3² = −9</b>. Negatif tabanın tek kuvveti negatif, çift kuvveti pozitiftir."],k:"Negatif üs, tabanı paydaya geçirir.",g:()=>Vtablo({t:"Değerler",lw:70,h:["Değer"],r:[["2⁰","1"],["2⁻²","1/4"],["(−3)²","9"],["−3²","−9"],["(−2)³","−8"]]})},
 {b:"Çarpma, bölme, üssün üssü",m:["<b>aᵐ · aⁿ = aᵐ⁺ⁿ</b> (üsler toplanır). <b>aᵐ / aⁿ = aᵐ⁻ⁿ</b> (üsler çıkarılır). <b>(aᵐ)ⁿ = aᵐ·ⁿ</b> (üsler çarpılır).","Taban aynı değilse önce tabanları eşitlemeye çalış: 4³ = (2²)³ = 2⁶."],k:"Aynı tabanda üsler işlem görür.",g:()=>Vtablo({t:"Kurallar",lw:90,h:["Örnek"],r:[["aᵐ · aⁿ","2³·2² = 2⁵"],["aᵐ / aⁿ","3⁵/3² = 3³"],["(aᵐ)ⁿ","(5²)³ = 5⁶"]]})},
 {b:"Tabanı eşitle",m:["8 = 2³, 16 = 2⁴, 9 = 3², 25 = 5². <b>2⁵ · 8 = 2⁵ · 2³ = 2⁸ = 256</b>. Toplama ve çıkarmada tabanlar aynı olsa bile üsler toplanmaz: 2³ + 2³ = 2·2³ = 2⁴."],k:"Çarpmada üs toplanır, toplamada ortak çarpan.",g:()=>Vzincir({t:"4³ · 2",a:[["4³ = (2²)³","var(--su)"],["= 2⁶ · 2¹","var(--isaret)"],["= 2⁷ = 128","var(--dogru)"]]})}],
 d:[{t:"esle",ad:"İfade – değer",g:"İfadeyi değeriyle eşleştir.",cift:[["2⁵","32"],["3⁻²","1/9"],["5⁰","1"],["(−2)³","−8"],["10⁻²","1/100"]],w:"Negatif üs, paydaya geçer."},
  {t:"sinif",ad:"Doğru mu, yanlış mı?",g:"Eşitlik doğru mu?",kat:[{id:"d",ad:"Doğru",c:"var(--dogru)"},{id:"y",ad:"Yanlış",c:"var(--yanlis)"}],oge:[
   {t:"2³ · 2⁴ = 2⁷",k:"d",w:"Üsler toplanır."},{t:"(3²)³ = 3⁵",k:"y",w:"Üsler çarpılır: 3⁶."},{t:"5⁰ = 0",k:"y",w:"5⁰ = 1."},{t:"2⁻² = −4",k:"y",w:"2⁻² = 1/4."},{t:"4⁵ / 4² = 4³",k:"d",w:"Üsler çıkarılır."},{t:"(−1)⁹⁹ = −1",k:"d",w:"Tek üs, negatif sonuç."}]}],
 o:[
  Q("2⁵ · 2⁻² işleminin sonucu kaçtır?",["8","32","4","128"],"2⁵⁻² = 2³ = 8."),
  Q("(3²)³ / 3⁴ işleminin sonucu kaçtır?",["9","27","3","81"],"3⁶ / 3⁴ = 3² = 9."),
  Q("4³ · 2⁻⁴ işleminin sonucu kaçtır?",["4","2","8","16"],"4³ = 2⁶; 2⁶ · 2⁻⁴ = 2² = 4."),
  Q("2⁻³ + 2⁻³ işleminin sonucu kaçtır?",["1/4","1/8","1/16","1/64"],"1/8 + 1/8 = 1/4."),
  Q("Bir bakteri kültüründe bakteri sayısı her saat iki katına çıkmaktadır. Başlangıçta 5 bakteri varsa 4 saat sonra kaç bakteri olur?",["80","40","160","20"],"5 · 2⁴ = 80.","Bir bakteri kültüründe bakteri sayısı her saat iki katına çıkmaktadır."),
  Q("(−2)⁴ + (−2)³ işleminin sonucu kaçtır?",["8","24","0","−24"],"16 + (−8) = 8.")]},
{id:"8.2.2",ad:"Bilimsel Gösterim",ac:"M.8.2.2: Çok büyük ve çok küçük sayıları bilimsel gösterimle ifade eder.",b:"say",
 k:[
 {b:"a × 10ⁿ biçimi",m:["Bilimsel gösterim: <b>a × 10ⁿ</b>, burada <b>1 ≤ a &lt; 10</b> ve n bir tam sayıdır. 45 000 = <b>4,5 × 10⁴</b>. 0,00032 = <b>3,2 × 10⁻⁴</b>.","Büyük sayılarda üs <b>pozitif</b>, küçük sayılarda <b>negatif</b> olur."],k:"a sayısı 1 ile 10 arasında olmalı.",g:()=>Vtablo({t:"Gösterim",lw:90,h:["Bilimsel"],r:[["45 000","4,5 × 10⁴"],["3 200 000","3,2 × 10⁶"],["0,0007","7 × 10⁻⁴"]]})},
 {b:"Virgül kaç basamak kayıyor?",m:["Virgülü, ilk sıfırdan farklı rakamın hemen sağına koy. Kaç basamak kaydırdığın <b>üs</b> olur. Sola kayarsa (büyük sayı) üs pozitif; sağa kayarsa (küçük sayı) üs negatif."],k:"Sola kaydır: +; sağa kaydır: −.",g:()=>Vzincir({t:"0,00056",a:[["Virgül 4 basamak sağa","var(--su)"],["5,6","var(--isaret)"],["5,6 × 10⁻⁴","var(--dogru)"]]})},
 {b:"İşlemler",m:["Çarpmada katsayılar çarpılır, üsler toplanır: (2×10³)(4×10⁻⁵) = 8×10⁻². Bölmede katsayılar bölünür, üsler çıkarılır. Sonuç a ≥ 10 çıkarsa 10’un üssünü ayarla."],k:"Katsayı ve 10’un kuvveti ayrı işlenir.",g:()=>Vparag({t:"Çarpma",b:[["Katsayılar","2 · 4 = 8","var(--su)"],["Üsler","3 + (−5) = −2","var(--isaret)"],["Sonuç","8 × 10⁻²","var(--dogru)"]],rh:42})}],
 d:[{t:"sirala",ad:"Dönüştürme adımları",g:"Büyük bir sayıyı bilimsel gösterime çevirme adımlarını sırala.",adim:["Virgülü ilk sıfırdan farklı rakamın sağına yerleştir","Virgülün kaç basamak kaydığını say","Büyük sayıdaysa üsse pozitif işaret koy","a sayısının 1 ile 10 arasında olduğunu kontrol et"],w:"Önce virgül, sonra üs, sonra kontrol."},
  {t:"esle",ad:"Sayı – bilimsel gösterim",g:"Eşleştir.",cift:[["6 000 000","6 × 10⁶"],["0,0007","7 × 10⁻⁴"],["250","2,5 × 10²"],["0,045","4,5 × 10⁻²"]],w:"Virgülün kaydığı basamak sayısı üssü verir."}],
 o:[
  Q("3 200 000 sayısının bilimsel gösterimi aşağıdakilerden hangisidir?",["3,2 × 10⁶","32 × 10⁵","3,2 × 10⁵","3,2 × 10⁷"],"Virgül 6 basamak sola kayar."),
  Q("0,00056 sayısının bilimsel gösterimi aşağıdakilerden hangisidir?",["5,6 × 10⁻⁴","5,6 × 10⁻³","56 × 10⁻⁵","5,6 × 10⁴"],"Virgül 4 basamak sağa kayar."),
  Q("Işık, boşlukta saniyede yaklaşık 3 × 10⁵ km yol alır. Işık 5 × 10² saniyede kaç km yol alır?",["1,5 × 10⁸","1,5 × 10⁷","1,5 × 10⁹","1,5 × 10⁶"],"3·5 = 15; 15 × 10⁷ = 1,5 × 10⁸.","Işık, boşlukta saniyede yaklaşık 3 × 10⁵ km yol alır."),
  Q("(2 × 10³) · (4 × 10⁻⁵) işleminin sonucu kaçtır?",["8 × 10⁻²","8 × 10⁻⁸","8 × 10²","6 × 10⁻²"],"2·4 = 8; 3 + (−5) = −2."),
  Q("(6 × 10⁵) / (3 × 10²) işleminin sonucu kaçtır?",["2 × 10³","2 × 10⁷","2 × 10⁻³","3 × 10³"],"6/3 = 2; 5 − 2 = 3."),
  Q("Aşağıdaki sayılardan hangisi en büyüktür?",["5 × 10⁻²","8 × 10⁻³","9 × 10⁻⁴","0,0007"],"Sırasıyla 0,05; 0,008; 0,0009; 0,0007.")]}
]);

REG(8,3,0,[
{id:"8.3.1",ad:"Tam Kare Sayılar ve Karekök",ac:"M.8.3.1: Tam kare sayıların karekökünü bulur, kareköklü sayıları tahmin eder.",b:"say",
 k:[
 {b:"Karekök nedir?",m:["Bir sayının karesi alınınca a sayısı çıkıyorsa, <b>√a</b> o sayıdır: √49 = 7 çünkü 7² = 49. Kare sayılar: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.","√(a²) = a (a pozitif). Negatif sayının karekökü gerçek sayı değildir."],k:"Karekök, karenin tersidir.",g:()=>Vtablo({t:"Kare sayılar",lw:60,h:["n²"],r:[["7","49"],["8","64"],["12","144"],["15","225"]]})},
 {b:"Tam kare olmayan kökler: tahmin",m:["√20, hangi iki tam sayı arasındadır? 4² = 16 ve 5² = 25 olduğundan <b>4 &lt; √20 &lt; 5</b>. 20, 16’ya 25’ten daha yakın olduğu için √20 sayısı 4’e daha yakındır (≈ 4,47)."],k:"Komşu tam kareleri bul.",g:()=>Vsayi({t:"√20 ≈ 4,47",min:3,max:6,pts:[[4,"√16","var(--su)"],[4.47,"√20","var(--isaret)"],[5,"√25","var(--su)"]],h:90})},
 {b:"Alan ve kenar ilişkisi",m:["Alanı A olan karenin kenarı <b>√A</b>’dır. Alanı 81 cm² olan karenin kenarı 9 cm, çevresi 36 cm’dir. Kenarı √45 olan karenin alanı (√45)² = 45."],k:"Kare alan ↔ kenar: karekök.",g:()=>Vzincir({t:"Alan 81 cm²",a:[["Kenar = √81 = 9","var(--su)"],["Çevre = 4 · 9","var(--isaret)"],["= 36 cm","var(--dogru)"]]})}],
 d:[{t:"esle",ad:"Karekök – değer",g:"Eşleştir.",cift:[["√64","8"],["√121","11"],["√0,25","0,5"],["√(5²)","5"],["√1","1"]],w:"Kare sayıları ezberle."},
  {t:"sinif",ad:"Hangi iki sayı arasında?",g:"√ sayısı hangi iki ardışık tam sayı arasında?",kat:[{id:"a",ad:"2 ile 3",c:"var(--su)"},{id:"b",ad:"3 ile 4",c:"var(--isaret)"},{id:"c",ad:"5 ile 6",c:"var(--yes)"}],oge:[{t:"√5",k:"a",w:"4 < 5 < 9."},{t:"√10",k:"b",w:"9 < 10 < 16."},{t:"√30",k:"c",w:"25 < 30 < 36."},{t:"√7",k:"a",w:"4 < 7 < 9."},{t:"√14",k:"b",w:"9 < 14 < 16."},{t:"√33",k:"c",w:"25 < 33 < 36."}]}],
 o:[
  Q("√144 + √25 işleminin sonucu kaçtır?",["17","13","7","37"],"12 + 5 = 17."),
  Q("√50 sayısı aşağıdaki hangi iki ardışık tam sayı arasındadır?",["7 ile 8","6 ile 7","8 ile 9","5 ile 6"],"49 < 50 < 64."),
  Q("Alanı 81 cm² olan kare biçimindeki bir bahçenin çevresi kaç cm’dir?",["36","18","81","72"],"Kenar 9; çevre 4·9 = 36."),
  Q("√30 sayısına en yakın tam sayı kaçtır?",["5","6","4","7"],"√30 ≈ 5,48; 5’e daha yakındır (30, 25’e 36’dan daha yakın)."),
  Q("Bir kenarı √45 m olan karenin alanı kaç m²’dir?",["45","90","6,7","22,5"],"(√45)² = 45."),
  Q("√(3x − 2) = 5 olduğuna göre x kaçtır?",["9","7","27","8"],"3x − 2 = 25 → x = 9.")]},
{id:"8.3.2",ad:"Kareköklü İşlemler",ac:"M.8.3.2: Kareköklü ifadelerle işlem yapar, a√b biçiminde yazar.",b:"say",
 k:[
 {b:"Köklerde çarpma ve bölme",m:["<b>√a · √b = √(ab)</b>, <b>√a / √b = √(a/b)</b> (b ≠ 0). Örnek: √6 · √24 = √144 = 12. √72 / √2 = √36 = 6.","Dikkat: √a + √b ≠ √(a+b)!"],k:"Çarpma ve bölmede kök içleri işlem görür.",g:()=>Vtablo({t:"Kök işlemleri",lw:90,h:["Sonuç"],r:[["√6 · √24","√144 = 12"],["√72 / √2","√36 = 6"],["√9 + √16","3 + 4 = 7"]]})},
 {b:"a√b biçimi",m:["Kök içinden tam kare çarpanı dışarı al: √12 = √(4·3) = <b>2√3</b>. Tersi: 3√2 = √(9·2) = √18.","Toplama/çıkarmada kök içleri aynı olmalı: 3√2 + 5√2 = <b>8√2</b>."],k:"Aynı kök, benzer terim: katsayılar toplanır.",g:()=>Vzincir({t:"√12",a:[["12 = 4 · 3","var(--su)"],["√4 = 2 dışarı","var(--isaret)"],["2√3","var(--dogru)"]]})},
 {b:"Karşılaştırma",m:["Katsayıyı kök içine al, sonra kök içlerini karşılaştır: 2√5 = √20, 3√2 = √18 → 2√5 &gt; 3√2."],k:"Hepsini aynı biçime getir.",g:()=>Vsayi({t:"3√2 ve 2√5",min:4,max:5,step:.5,pts:[[4.24,"3√2","var(--su)"],[4.47,"2√5","var(--isaret)"]],h:90})}],
 d:[{t:"esle",ad:"Sadeleştir",g:"Kareköklü ifadeyi sadeleşmiş haliyle eşleştir.",cift:[["√12","2√3"],["√18","3√2"],["√50","5√2"],["√20","2√5"],["√27","3√3"]],w:"Kök içinden tam kareyi çıkar."},
  {t:"sec",ad:"Doğru işlemler",g:"Doğru eşitlikleri seç.",oge:[{t:"√6 · √24 = 12",ok:true,w:"√144 = 12."},{t:"√9 + √16 = √25",ok:false,w:"3 + 4 = 7 ama √25 = 5; toplamada kök içleri toplanmaz."},{t:"3√2 + 5√2 = 8√2",ok:true,w:"Katsayılar toplanır."},{t:"√4 + √9 = √13",ok:false,w:"2 + 3 = 5, √13 ≠ 5."}]}],
 o:[
  Q("√12 sayısının a√b biçiminde yazılışı aşağıdakilerden hangisidir?",["2√3","3√2","4√3","6"],"√(4·3) = 2√3."),
  Q("3√2 + 5√2 işleminin sonucu kaçtır?",["8√2","15√2","16","8"],"Katsayılar toplanır: 8√2."),
  Q("√6 · √24 işleminin sonucu kaçtır?",["12","144","30","24"],"√144 = 12."),
  Q("√72 / √2 işleminin sonucu kaçtır?",["6","36","12","3"],"√36 = 6."),
  Q("Aşağıdakilerden hangisi doğrudur?",["2√5 > 3√2","2√5 < 3√2","2√5 = 3√2","Karşılaştırılamaz"],"2√5 = √20, 3√2 = √18; √20 > √18."),
  Q("Kenar uzunlukları √8 cm ve √18 cm olan dikdörtgenin alanı kaç cm²’dir?",["12","26","144","5√2"],"√8·√18 = √144 = 12.")]}
]);

REG(8,4,0,[
{id:"8.4.1",ad:"Ortalama, Ortanca, Tepe Değer ve Grafikler",ac:"M.8.4.1: Veri gruplarının merkezi eğilim ölçülerini hesaplar, grafik yorumlar.",b:"ver",
 k:[
 {b:"Ortalama, ortanca, tepe değer",m:["<b>Aritmetik ortalama:</b> verilerin toplamı / veri sayısı. <b>Ortanca (medyan):</b> veriler sıralandığında ortadaki değer (çift sayıdaysa ortadaki ikisinin ortalaması). <b>Tepe değer (mod):</b> en çok tekrar eden değer.","Veri: 3, 5, 5, 6, 9 → ortalama 28/5 = 5,6; ortanca 5; tepe değer 5."],k:"Ortalama toplar, ortanca ortadadır, mod en sıktır.",g:()=>Vbar({t:"3, 5, 5, 6, 9",d:[["3",3],["5",5],["5",5],["6",6],["9",9]],u:"",max:10})},
 {b:"Hangi grafik?",m:["<b>Sütun grafiği:</b> kategorileri karşılaştırır. <b>Çizgi grafiği:</b> zamanla değişimi gösterir. <b>Daire grafiği:</b> bütünün parçalarını gösterir (yüzde). Daire dilimi merkez açısı: yüzde × 3,6° (360°’nin yüzdesi)."],k:"Karşılaştırma: sütun; değişim: çizgi; bütün-parça: daire.",g:()=>Vtablo({t:"Grafik seçimi",lw:90,h:["Ne zaman?"],r:[["Sütun","kıyaslama"],["Çizgi","zamanla değişim"],["Daire","bütünün payları"]]})},
 {b:"Daire grafiğinde açı",m:["Bir dilimin merkez açısı = (dilimin payı / toplam) × 360°. %20’lik dilim 72°, %25’lik dilim 90°’dir."],k:"Yüzde × 3,6 = derece.",g:()=>Vpie({t:"Derslerin payı (%)",d:[["Matematik",30],["Fen",25],["Türkçe",20],["Diğer",25]]})}],
 d:[{t:"esle",ad:"Veri – ölçü",g:"Veriyi ölçüyle eşleştir.",cift:[["En çok tekrar eden","Tepe değer"],["Sıralıyken ortadaki","Ortanca"],["Toplam / adet","Ortalama"],["Zamanla değişim","Çizgi grafiği"],["Bütünün payları","Daire grafiği"]],w:"Her ölçünün tanımı farklı."},
  {t:"mc",ad:"Hesapla",g:"Veri grupları üzerinde işlem yap.",q:[
   Q("4, 6, 6, 8, 11 verilerinin aritmetik ortalaması kaçtır?",["7","6","8","5"],"35/5 = 7."),
   Q("3, 7, 5, 9, 6, 5, 8 verilerinin ortancası kaçtır?",["6","5","7","8"],"Sıralı: 3,5,5,6,7,8,9 → ortadaki 6."),
   Q("2, 2, 3, 3, 3, 8 verilerinin tepe değeri kaçtır?",["3","2","8","5"],"3 üç kez tekrar ediyor.")]}],
 o:[
  Q("4, 6, 6, 8, 11 verilerinin aritmetik ortalaması kaçtır?",["7","6","8","5"],"(4+6+6+8+11)/5 = 35/5 = 7."),
  Q("3, 7, 5, 9, 6, 5, 8 verilerinin ortancası (medyanı) kaçtır?",["6","5","7","8"],"Sıralı: 3, 5, 5, 6, 7, 8, 9."),
  Q("5 öğrencinin boy ortalaması 160 cm’dir. Altıncı bir öğrenci katılınca ortalama 162 cm oluyor. Altıncı öğrencinin boyu kaç cm’dir?",["172","166","170","180"],"Toplam: 5·160 = 800; yeni toplam 6·162 = 972; fark 172."),
  Q("Bir daire grafiğinde Türkçe dersinin payı %20’dir. Bu dilimin merkez açısı kaç derecedir?",["72","90","108","60"],"0,20 · 360° = 72°."),
  Q("Bir şehrin son 10 yıldaki nüfus değişimini göstermek için en uygun grafik hangisidir?",["Çizgi grafiği","Daire grafiği","Yüzde tablosu","Çetele tablosu"],"Zamanla değişim çizgi grafiğiyle gösterilir."),
  Q("2, 2, 3, x, 10 veri grubunun aritmetik ortalaması 5 olduğuna göre x kaçtır?",["8","7","6","9"],"Toplam 25; 2+2+3+10 = 17; x = 8.")]}
]);
