/* 9. sınıf Matematik — B grubu: her senaryonun aynı kazanımları ölçen, farklı sorulu ikinci sürümü */
(function(){"use strict";const {B,Q,BT,SN}=window.YZX;
const RENK=["#2A7F9E","#7A5BA8","#2E7A52","#C2603B"];
const PB=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI",baslik,s);q.forEach(x=>x.a.forEach(y=>{const t=y.kr.reduce((u,v)=>u+v[1],0);if(t!==y.p)console.error("KRITER HATASI",baslik,x.k,y.s.slice(0,30),t,y.p)}));window.YZ.push({id:"m"+(4+i),no:i+"B",baslik:baslik+" (B)",tema,renk:RENK[i-1],giris,q})};
PB(1,"Okul Bahçesi Projesi","Aralıklar, doğrusal fonksiyonlar, mutlak değer ve üçgen","Bahçe düzenleme ekibi bu kez fidan dikimi, su tarifesi ve kenar çitlerini matematikle inceliyor.",[
Q("9.1.2","Aralıklar",`<p>Bahçedeki iki nem sensörü: A sensörü <b>A = (−2, 6]</b>, B sensörü <b>B = [3, 9)</b> aralığında doğru ölçüm yapıyor.</p>`,[
 B("A ∩ B aralığını yazınız.",4,"A ∩ B = [3, 6]; 3 B'ye, 6 A'ya ait olduğundan iki uç da kapalıdır.","Aralığın bulunması (3 ile 6)","Uçların kapalı gösterimi"),
 B("A ∪ B aralığını yazınız.",4,"A ∪ B = (−2, 9).","Aralığın bulunması","Uçların açık gösterimi"),
 B("A − B aralığını yazınız.",3,"A − B = (−2, 3); 3 sayısı B'de olduğu için dışarıda kalır.","Aralık","3'ün açık uçla gösterimi")]),
Q("9.1.3","Sayı kümeleri",`<p>Ayşe, “İki irrasyonel sayının çarpımı her zaman irrasyoneldir.” diyor; √12 ve √27 sayılarını örnek gösteriyor.</p>`,[
 B("√12 · √27 çarpımını hesaplayarak Ayşe'nin görüşünü değerlendiriniz.",6,"√12 · √27 = √324 = 18; 18 rasyoneldir. Görüş yanlıştır.","Çarpımın √324 olarak yazılması","18'in bulunması","Görüşün yanlış olduğu sonucu"),
 B("İki irrasyonel sayının toplamının rasyonel olduğu bir örnek yazınız.",5,"(1 + √2) + (1 − √2) = 2 ya da √5 + (−√5) = 0.","İki irrasyonel sayı","Toplamın hesabı","Sonucun rasyonel olduğunun belirtilmesi")]),
Q("9.2.1","Doğrusal fonksiyonlar",`<p>Bir su taksi hizmetinde ücret, açılış bedeli 10 TL ve kilometre başına 4 TL olarak alınmaktadır. x, yapılan yolu (km) göstermek üzere ücret f(x) ile gösteriliyor.</p>`,[
 B("f(x) fonksiyonunu yazınız.",4,"f(x) = 4x + 10.","Eğimin (4) belirlenmesi","Sabit terim (10)"),
 B("6 km için ücreti ve 58 TL ödeyen yolcunun gittiği yolu bulunuz.",4,"f(6) = 34 TL; 4x + 10 = 58 → x = 12 km.","f(6) = 34","x = 12"),
 B("Fonksiyonun eğiminin bu problemdeki anlamını yazınız.",3,"Her ek kilometre için ücretin 4 TL arttığını gösterir.","Eğimin 4 olması","Birim artışla ilişki")]),
Q("9.2.1","Doğrusal fonksiyonlar",`<p>g(x) = −2x + 6 fonksiyonu veriliyor.</p>`,[
 B("g(x) grafiğinin eksenleri kestiği noktaları bulunuz.",4,"x = 0 → (0, 6); g(x) = 0 → x = 3 → (3, 0).","y eksenini kestiği nokta","x eksenini kestiği nokta"),
 B("g fonksiyonunun artan mı azalan mı olduğunu gerekçesiyle yazınız.",4,"Azalandır; eğim (−2) negatiftir.","Azalan","Eğim gerekçesi"),
 B("g(−1) değerini bulunuz.",3,"g(−1) = −2(−1) + 6 = 8.","Yerine koyma","8")]),
Q("9.2.1","Doğrusal fonksiyonlar",`<p>Bir doğrusal fonksiyonun grafiği A(1, 3) ve B(4, 9) noktalarından geçmektedir.</p>`,[
 B("Doğrunun eğimini bulunuz.",4,"m = (9 − 3)/(4 − 1) = 2.","Bağıntı","2"),
 B("Fonksiyonu f(x) = ax + b biçiminde yazınız.",4,"3 = 2·1 + b → b = 1; f(x) = 2x + 1.","b'nin bulunması","f(x) = 2x + 1"),
 B("Bu doğruya paralel ve (0, 5) noktasından geçen doğrusal fonksiyonu yazınız.",3,"Paralel doğruların eğimi eşittir; h(x) = 2x + 5.","Eğimin 2 alınması","h(x) = 2x + 5")]),
Q("9.2.2","Mutlak değer fonksiyonu",`<p>h(x) = |x − 4| fonksiyonu tanımlanıyor.</p>`,[
 B("h(1) ve h(9) değerlerini bulunuz.",3,"h(1) = |−3| = 3; h(9) = |5| = 5.","h(1) = 3","h(9) = 5"),
 B("h(x) = 6 denklemini çözünüz.",4,"x − 4 = 6 → x = 10 veya x − 4 = −6 → x = −2.","İki durumun yazılması","Çözüm kümesi {−2, 10}"),
 B("h(x) fonksiyonunun alabileceği en küçük değeri ve bu değerin alındığı x'i yazınız.",4,"En küçük değer 0'dır; x = 4 iken alınır.","En küçük değer: 0","x = 4")]),
Q("9.2.3","Denklem ve eşitsizlik problemi",`<p>Bahçeye dikilecek her fidan 15 TL'dir. Sabit işçilik ücreti 120 TL'dir ve toplam harcama 500 TL'yi aşmayacaktır. Dikilecek fidan sayısı x'tir.</p>`,[
 B("Problemi eşitsizlikle ifade ediniz.",4,"15x + 120 ≤ 500.","15x terimi","Sabit ve sınır (120, 500)"),
 B("Eşitsizliği çözünüz.",4,"15x ≤ 380 → x ≤ 25,33…","İşlem adımları","Çözüm"),
 B("En fazla kaç fidan dikilebilir? Gerekçesini yazınız.",3,"x tam sayı olmalı; en fazla 25 fidan.","25","Tam sayı koşulu")]),
Q("9.2.3","Denklem ve eşitsizlik problemi",`<p>Bir sayının 3 katının 2 fazlası 20'den küçüktür.</p>`,[
 B("Bu durumu eşitsizlik olarak yazınız.",3,"3x + 2 < 20.","3x + 2","< 20"),
 B("Eşitsizliği çözünüz.",4,"3x < 18 → x < 6.","İşlem","x < 6"),
 B("Bu koşulu sağlayan en büyük tam sayıyı ve çözüm aralığını yazınız.",4,"En büyük tam sayı 5; çözüm aralığı (−∞, 6).","5","(−∞, 6) aralığı")]),
Q("9.4.1","Üçgende açı ve kenar",`<p>Bir üçgenin iki kenarı 5 cm ve 8 cm, üçüncü kenarı x cm'dir. Ayrıca ABC üçgeninde m(A) = 70°, m(B) = 50°, m(C) = 60°'dir.</p>`,[
 B("x'in alabileceği değerlerin aralığını yazınız.",4,"|8 − 5| < x < 8 + 5 → 3 < x < 13.","Fark ve toplam sınırları","Aralık"),
 B("x tam sayı ise kaç farklı değer alabilir?",4,"4, 5, …, 12 → 9 değer.","Tam sayıların belirlenmesi","9"),
 B("ABC üçgeninde en uzun kenarı ve gerekçesini yazınız.",4,"En büyük açı A (70°); karşısındaki kenar a = BC en uzun kenardır.","a = BC","Büyük açı–uzun kenar ilişkisi")])
]);
PB(2,"Bilim Fuarı Projeleri","Üslü ve köklü ifadeler, işlem özellikleri, fonksiyonlar ve üçgen","Bilim fuarında farklı projeler matematiksel modellerle sunuluyor.",[
Q("9.1.1","Üslü ve köklü ifadeler",`<p>Bir proje panosunda şu ifadeler yer alıyor.</p>`,[
 B("(2³ · 2⁴) / 2⁵ ifadesini hesaplayınız.",4,"2^(3+4−5) = 2² = 4.","Üslerin toplanması/çıkarılması","4"),
 B("√50 + √18 − √8 ifadesini sadeleştiriniz.",4,"5√2 + 3√2 − 2√2 = 6√2.","Kök dışına çıkarma","6√2"),
 B("1/√3 ifadesinin paydasını rasyonel yapınız.",4,"(1/√3)·(√3/√3) = √3/3.","Eşleniğe/uygun sayıyla genişletme","√3/3")]),
Q("9.1.4","İşlem özellikleri",`<p>Reel sayılarda x ∗ y = x + y + 2 işlemi tanımlanmıştır.</p>`,[
 B("3 ∗ 4 işleminin sonucunu bulunuz.",4,"3 + 4 + 2 = 9.","Yerine koyma","9"),
 B("İşlemin değişme özelliğinin olup olmadığını gösteriniz.",4,"x ∗ y = x + y + 2 = y + x + 2 = y ∗ x; değişme özelliği vardır.","İki sırayı yazma","Eşitlik sonucu"),
 B("Birim eleman e'yi bulunuz.",4,"x ∗ e = x → x + e + 2 = x → e = −2.","Denklemin kurulması","e = −2")]),
Q("9.2.1","Doğrusal fonksiyonlar",`<p>Bir deneyde sıcaklık, °C cinsinden C ve °F cinsinden F ile gösterilmiş ve F = 1,8C + 32 bağıntısı kullanılmıştır.</p>`,[
 B("25 °C kaç °F'dir?",4,"F = 1,8·25 + 32 = 77.","Yerine koyma","77 °F"),
 B("50 °F kaç °C'dir?",4,"50 = 1,8C + 32 → C = 10.","Denklem","10 °C"),
 B("Sıcaklık 10 °C artarsa Fahrenheit cinsinden ne kadar artar? Bağıntıyla açıklayınız.",4,"ΔF = 1,8·10 = 18 °F; eğim 1,8'dir.","ΔF hesabı","Eğimle ilişki")]),
Q("9.2.2","Mutlak değer fonksiyonu",`<p>Bir ölçüm düzeneği, 40 cm'lik uzunluğu en fazla 0,5 cm hatayla ölçmelidir. Ölçülen değer x cm'dir.</p>`,[
 B("Kabul edilen ölçümleri mutlak değerli bir eşitsizlikle yazınız.",4,"|x − 40| ≤ 0,5.","Fark ifadesi","Sınır (0,5)"),
 B("Eşitsizliği çözünüz.",4,"−0,5 ≤ x − 40 ≤ 0,5 → 39,5 ≤ x ≤ 40,5.","İki yönlü yazım","Aralık"),
 B("40,7 cm'lik bir ölçüm kabul edilir mi? Gerekçesini yazınız.",4,"Edilmez; 40,7 > 40,5, aralığın dışındadır (|40,7 − 40| = 0,7 > 0,5).","Karar","Hesap/gerekçe")]),
Q("9.2.2","Mutlak değer fonksiyonu",`<p>f(x) = |2x − 6| fonksiyonu veriliyor.</p>`,[
 B("f(0) değerini bulunuz.",4,"f(0) = |−6| = 6.","Yerine koyma","6"),
 B("f(x) = 0 olan x değerini bulunuz.",4,"2x − 6 = 0 → x = 3.","Denklem","x = 3"),
 B("f(x) = 8 denklemini çözünüz.",5,"2x − 6 = 8 → x = 7; 2x − 6 = −8 → x = −1.","İki durum","x = 7","x = −1")]),
Q("9.2.3","Denklem ve eşitsizlik problemi",`<p>Bir fuar standında bilet fiyatı x TL'dir. 40 bilet satılmış ve stand masrafı 100 TL'dir.</p>`,[
 B("Kâr 300 TL olduğuna göre denklemi kurunuz.",5,"40x − 100 = 300.","Gelir (40x)","Masraf ve kâr"),
 B("Denklemi çözünüz.",4,"40x = 400 → x = 10 TL.","İşlem","x = 10"),
 B("Bilet fiyatı 12 TL olsaydı kâr ne olurdu?",4,"40·12 − 100 = 380 TL.","Yerine koyma","380")]),
Q("9.4.1","Üçgende açı ve kenar",`<p>Bir üçgenin iç açıları x, 2x ve 3x derecedir.</p>`,[
 B("x değerini bulunuz.",4,"x + 2x + 3x = 180 → x = 30.","İç açı toplamı","x = 30"),
 B("Üçgenin açılarını ve türünü yazınız.",4,"30°, 60°, 90°; dik üçgen.","Açılar","Tür"),
 B("En kısa ve en uzun kenarın hangi açıların karşısında olduğunu yazınız.",5,"En kısa kenar 30°'nin, en uzun kenar (hipotenüs) 90°'nin karşısındadır.","En kısa kenar","En uzun kenar","Büyük açı–uzun kenar ilişkisi")]),
Q("9.4.1","Üçgende açı ve kenar",`<p>Bir üçgenin kenar uzunlukları 7 cm, 10 cm ve x cm'dir.</p>`,[
 B("x'in alabileceği değerlerin aralığını yazınız.",5,"3 < x < 17.","Fark ve toplam","Aralık"),
 B("x tam sayı ise en küçük ve en büyük değerlerini yazınız.",4,"En küçük 4, en büyük 16.","4","16"),
 B("x = 12 iken en büyük açının hangi kenarın karşısında olduğunu yazınız.",4,"12 cm'lik kenarın karşısındadır; en uzun kenar en büyük açının karşısındadır.","12 cm'lik kenar","Gerekçe")])
]);
PB(3,"Kent Parkı","Aralıklar, işlem özellikleri, doğrusal fonksiyonlar, mutlak değer ve problemler","Belediye kent parkının su sistemini, bank sayısını ve ölçümlerini matematikle planlıyor.",[
Q("9.1.2","Aralıklar",`<p>Parktaki üç ölçüm cihazının doğru çalıştığı aralıklar: <b>A = [−5, 1)</b>, <b>B = (−1, 4]</b>, <b>C = (0, 7)</b>.</p>${SN({r:[-6,8],iv:[{a:-5,b:1,ac:1,bc:0,l:"A = [−5, 1)",c:"#2A7F9E"},{a:-1,b:4,ac:0,bc:1,l:"B = (−1, 4]",c:"#C2603B"},{a:0,b:7,ac:0,bc:0,l:"C = (0, 7)",c:"#2E7A52"}]})}`,[
 B("A ∩ B aralığını yazınız.",5,"A ∩ B = (−1, 1).","Aralığın bulunması","Uçların gösterimi"),
 B("B ∪ C aralığını yazınız.",5,"B ∪ C = (−1, 7).","Aralığın bulunması","Uçların gösterimi"),
 B("C − B aralığını yazınız.",4,"C − B = (4, 7).","Aralık","4'ün açık uçla gösterimi")]),
Q("9.1.4","İşlem özellikleri",`<p>Reel sayılarda a ⊙ b = a · b + a + b işlemi tanımlanmıştır.</p>`,[
 B("2 ⊙ 3 işleminin sonucunu bulunuz.",5,"2·3 + 2 + 3 = 11.","Yerine koyma","11"),
 B("Birim eleman e'yi bulunuz.",5,"a ⊙ e = a → ae + a + e = a → e(a + 1) = 0 → e = 0.","Denklem","e = 0"),
 B("İşlemin değişme özelliğinin olup olmadığını yazınız ve gerekçelendiriniz.",4,"Vardır; a·b + a + b = b·a + b + a.","Karar","Gerekçe")]),
Q("9.2.1","Doğrusal fonksiyonlar",`<p>Parktaki su deposunda başlangıçta 200 L su vardır ve depo dakikada 15 L azalmaktadır. t dakika sonraki su miktarı f(t) ile gösteriliyor.</p>`,[
 B("f(t) fonksiyonunu yazınız.",5,"f(t) = 200 − 15t.","Başlangıç değeri","Eğim (−15)"),
 B("8 dakika sonra depodaki su miktarını bulunuz.",5,"f(8) = 200 − 120 = 80 L.","Yerine koyma","80 L"),
 B("Depo yaklaşık kaç dakikada boşalır? Eğimin anlamını yazınız.",4,"200 − 15t = 0 → t ≈ 13,3 dk. Eğim (−15): dakikada 15 L azalma.","Boşalma süresi","Eğimin anlamı")]),
Q("9.2.1","Doğrusal fonksiyonlar",`<p>f(x) = 2x + 1 ve g(x) = −x + 7 fonksiyonları veriliyor.</p>`,[
 B("İki grafiğin kesişim noktasını bulunuz.",5,"2x + 1 = −x + 7 → x = 2; y = 5 → (2, 5).","Denklem","Koordinatlar"),
 B("Hangi fonksiyon artan, hangisi azalandır? Gerekçesini yazınız.",5,"f artan (eğim 2 > 0); g azalan (eğim −1 < 0).","İki karar","Eğim gerekçesi"),
 B("Grafiklerin y eksenini kestiği noktaları yazınız.",4,"f: (0, 1); g: (0, 7).","f için","g için")]),
Q("9.2.2","Mutlak değer fonksiyonu",`<p>Bir ölçüm problemi inceleniyor.</p>`,[
 B("|x − 3| + 2 = 7 denklemini çözünüz.",5,"|x − 3| = 5 → x = 8 veya x = −2.","Yalın hâle getirme","İki çözüm"),
 B("|x + 1| < 4 eşitsizliğini çözünüz.",5,"−4 < x + 1 < 4 → −5 < x < 3.","İki yönlü yazım","Aralık"),
 B("Bu eşitsizliği sağlayan tam sayıları yazınız.",4,"−4, −3, −2, −1, 0, 1, 2 (7 tam sayı).","Tam sayılar","7 değer")]),
Q("9.2.3","Denklem ve eşitsizlik problemi",`<p>Parkta bir banka 3 kişi oturabiliyor ve ayrıca 2 kişi ayakta bekliyor. Toplam 17 kişi vardır; bank sayısı x'tir.</p>`,[
 B("Problemi denklemle ifade ediniz.",5,"3x + 2 = 17.","3x","Denklemin tamamı"),
 B("Denklemi çözünüz.",5,"3x = 15 → x = 5.","İşlem","x = 5"),
 B("Sonucu problemin koşullarına göre doğrulayınız.",5,"5 bank · 3 kişi = 15; 15 + 2 = 17 ✓.","Doğrulama işlemi","Sonuç")]),
Q("9.2.3","Denklem ve eşitsizlik problemi",`<p>İki ardışık tek sayının toplamı 48'dir.</p>`,[
 B("Problemi denklemle ifade ediniz.",5,"x + (x + 2) = 48.","Ardışık tek sayıların gösterimi","Denklem"),
 B("Sayıları bulunuz.",5,"2x + 2 = 48 → x = 23; sayılar 23 ve 25.","İşlem","23 ve 25"),
 B("Sonucu doğrulayınız.",5,"23 + 25 = 48 ✓; ikisi de tek sayı.","Toplam","Tek sayı koşulu")])
]);
PB(4,"Çarşıda Matematik","Üslü ifadeler, sayı kümeleri, doğrusal fonksiyonlar, mutlak değer ve problemler","Çarşıdaki alışverişlerde karşılaşılan durumlar matematikle inceleniyor.",[
Q("9.1.1","Üslü ve köklü ifadeler",`<p>Bir esnaf defterinde şu ifadeler yer alıyor.</p>`,[
 B("3⁻² değerini bulunuz.",4,"1/9.","Negatif üs kuralı","1/9"),
 B("(2⁴ · 2⁻²) ifadesini hesaplayınız.",4,"2^(4−2) = 2² = 4.","Üs toplama","4"),
 B("√75 ifadesini a√b biçiminde yazınız.",4,"√(25·3) = 5√3.","Çarpanlara ayırma","5√3"),
 B("2/√5 ifadesinin paydasını rasyonel yapınız.",5,"(2/√5)·(√5/√5) = 2√5/5.","Genişletme","2√5/5")]),
Q("9.1.3","Sayı kümeleri",`<p>Bir tabloda şu sayılar yer alıyor: −3, 0, 2/5, √9, π, 0,25, √7.</p>`,[
 B("Bu sayılardan doğal sayıları yazınız.",5,"0 ve √9 = 3.","0","√9 = 3"),
 B("Bu sayılardan rasyonel sayıları yazınız.",6,"−3, 0, 2/5, √9, 0,25.","−3 ve 0","2/5 ve 0,25","√9 = 3"),
 B("İrrasyonel sayıları yazınız ve nedenini açıklayınız.",6,"π ve √7; iki tam sayının oranı olarak yazılamazlar (ondalık açılımları sonsuz ve devirsiz).","π","√7","Gerekçe")]),
Q("9.2.1","Doğrusal fonksiyonlar",`<p>Bir pazarda domatesin kilosu 25 TL'dir. Poşet ücreti 2 TL'dir. x kg domates için toplam ücret f(x) ile gösteriliyor.</p>`,[
 B("f(x) fonksiyonunu yazınız.",5,"f(x) = 25x + 2.","25x","Sabit terim"),
 B("3 kg domates için ücreti bulunuz.",6,"f(3) = 77 TL.","Yerine koyma","77"),
 B("127 TL ile en fazla kaç kg domates alınabilir? Eğimin anlamını yazınız.",6,"25x + 2 = 127 → x = 5 kg. Eğim 25: kilogram başına ücret artışı.","x = 5","Eğimin anlamı")]),
Q("9.2.1","Doğrusal fonksiyonlar",`<p>f(x) = −3x + 9 fonksiyonu veriliyor.</p>`,[
 B("Grafiğin eksenleri kestiği noktaları bulunuz.",5,"(0, 9) ve (3, 0).","y ekseni","x ekseni"),
 B("f fonksiyonu artan mı azalan mı? Gerekçesini yazınız. f(2) değerini bulunuz.",6,"Azalan (eğim −3 < 0); f(2) = 3.","Karar ve gerekçe","f(2) = 3"),
 B("f'ye paralel ve (1, 1) noktasından geçen doğrusal fonksiyonu yazınız.",6,"Eğim −3; 1 = −3 + b → b = 4; g(x) = −3x + 4.","Eğim","b","g(x)")]),
Q("9.2.2","Mutlak değer fonksiyonu",`<p>Bir terazi ayarı inceleniyor.</p>`,[
 B("|3x − 6| = 9 denklemini çözünüz.",6,"3x − 6 = 9 → x = 5; 3x − 6 = −9 → x = −1.","İki durum","İki çözüm"),
 B("|x − 2| ≤ 3 eşitsizliğini çözünüz.",6,"−3 ≤ x − 2 ≤ 3 → −1 ≤ x ≤ 5.","İki yönlü yazım","Aralık"),
 B("Birinci denklemin çözümlerinin bu aralıkta olup olmadığını yazınız.",4,"x = −1 ve x = 5 aralığın uç noktalarıdır; aralığa aittir.","−1 kontrolü","5 kontrolü")]),
Q("9.2.3","Denklem ve eşitsizlik problemi",`<p>Bir manavda kilosu x TL olan elmadan 2 kg ve kilosu (x + 6) TL olan armuttan 3 kg alınınca toplam 68 TL ödeniyor.</p>`,[
 B("Problemi denklemle ifade ediniz.",6,"2x + 3(x + 6) = 68.","Elma bedeli","Armut bedeli"),
 B("Elmanın ve armudun kilo fiyatlarını bulunuz.",5,"5x + 18 = 68 → x = 10; armut 16 TL.","Denklemin çözümü","Armut fiyatı"),
 B("Sonucu doğrulayınız.",5,"2·10 + 3·16 = 20 + 48 = 68 ✓.","Yerine koyma","Sonuç")])
]);
})();
