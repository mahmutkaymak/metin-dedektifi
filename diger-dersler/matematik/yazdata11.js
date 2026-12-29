(function(){"use strict";
const {BT}=window.YZH;
const LST=[];const CFG={ders:"MATEMATİK",kisa:"Matematik",sinif:11,kod:"MAT.11",sure:40};
(window.YZSET=window.YZSET||[]).push({cfg:CFG,list:LST});
const sum=a=>a.reduce((x,y)=>x+y.p,0);
const KR=(p,...l)=>{const n=l.length,b=Math.floor(p/n);return l.map((t,i)=>[t,i<n-1?b:p-b*(n-1)])};
const dist=(p,n)=>{const b=Math.floor(p/n),r=p-b*n;return Array.from({length:n},(_,i)=>b+(i<r?1:0))};
const U=(k,b,c,p,a)=>{const P=dist(p,a.length);const al=a.map((t,i)=>({s:t[0],p:P[i],kr:KR(P[i],...t.slice(2)),o:t[1]}));return{k:"MAT."+k,b,c,p:sum(al),a:al}};
const RENK=["#2A7F9E","#7A5BA8","#2E7A52","#C2603B","#B8860B"];
const PUSH=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI 11",baslik,s);q.forEach(x=>x.a.forEach(y=>{const t=y.kr.reduce((u,v)=>u+v[1],0);if(t!==y.p)console.error("KRITER HATASI 11",baslik,x.k,y.s.slice(0,30),t,y.p)}));LST.push({id:"t11_"+i,no:i,baslik,tema,renk:RENK[(i-1)%RENK.length],giris,q})};
const PP=[17,17,17,17,16,16];
const S=(i,b,t,g,f)=>PUSH(i,b,t,g,f.map((x,j)=>U(x[0],x[1],x[2],PP[j],x[3])));
const NT=`<p class="bzn">Şekiller ölçekli değildir; sayısal değerler temsilîdir.</p>`;
/* serpme diyagramı */
const SC=(t,pts,xl,yl,xr,yr,line)=>{const W=300,H=190,L=40,R=12,T=26,Bm=34,sx=x=>L+(x-xr[0])/(xr[1]-xr[0])*(W-L-R),sy=y=>T+(1-(y-yr[0])/(yr[1]-yr[0]))*(H-T-Bm);
 let s=`<text x="${W/2}" y="15" text-anchor="middle" font-size="12" font-weight="800" fill="#10303B">${t}</text>`;
 for(let x=xr[0];x<=xr[1];x+=xr[2]){s+=`<line x1="${sx(x)}" x2="${sx(x)}" y1="${T}" y2="${H-Bm}" stroke="#C3D4D2" stroke-width=".8"/><text x="${sx(x)}" y="${H-Bm+12}" text-anchor="middle" font-size="9" fill="#4C6970">${x}</text>`}
 for(let y=yr[0];y<=yr[1];y+=yr[2]){s+=`<line x1="${L}" x2="${W-R}" y1="${sy(y)}" y2="${sy(y)}" stroke="#C3D4D2" stroke-width=".8"/><text x="${L-4}" y="${sy(y)+3}" text-anchor="end" font-size="9" fill="#4C6970">${y}</text>`}
 s+=`<path d="M${L} ${T}V${H-Bm}H${W-R}" fill="none" stroke="#10303B" stroke-width="1.4"/><text x="${W-R}" y="${H-6}" text-anchor="end" font-size="10" font-weight="700" fill="#10303B">${xl}</text><text x="4" y="${T-6}" font-size="10" font-weight="700" fill="#10303B">${yl}</text>`;
 if(line)s+=`<line x1="${sx(line[0])}" y1="${sy(line[1])}" x2="${sx(line[2])}" y2="${sy(line[3])}" stroke="#C2603B" stroke-width="2" stroke-dasharray="5 3"/>`;
 pts.forEach(p=>{s+=`<circle cx="${sx(p[0])}" cy="${sy(p[1])}" r="4" fill="${p[2]||"#2A7F9E"}" stroke="#fff" stroke-width="1"/>`});
 return `<div class="hrk"><svg viewBox="0 0 ${W} ${H}" class="bzg" role="img" aria-label="${t}">${s}</svg></div>`};
/* basit çokgen/dörtgen çizimi: etiketli köşeler */
const POLY=(t,v,lab,fill)=>{const W=260,H=170;let s=`<polygon points="${v.map(p=>p.join(",")).join(" ")}" fill="${fill||"#E6F1EF"}" stroke="#10303B" stroke-width="2.2" stroke-linejoin="round"/>`;
 v.forEach((p,i)=>{const cx=v.reduce((a,b)=>a+b[0],0)/v.length,cy=v.reduce((a,b)=>a+b[1],0)/v.length,dx=p[0]-cx,dy=p[1]-cy,d=Math.hypot(dx,dy)||1;s+=`<text x="${p[0]+dx/d*11}" y="${p[1]+dy/d*11+4}" text-anchor="middle" font-size="12" font-weight="800" fill="#C2603B">${lab[i]}</text>`});
 return `<div class="hrk"><svg viewBox="0 0 ${W} ${H}" class="bzg" role="img" aria-label="${t}">${s}</svg></div>`};
const REG=(n,r,cx,cy,rot)=>Array.from({length:n},(_,i)=>{const a=rot+i*2*Math.PI/n;return[+(cx+r*Math.cos(a)).toFixed(1),+(cy+r*Math.sin(a)).toFixed(1)]});

S(1,"Veriler Ne Söylüyor?","Serpme diyagramı, ilişki ve yorum","Okul kulübü, çeşitli değişkenler arasındaki ilişkiyi araştırıyor ve başkalarının sonuçlarını sorguluyor.",[
["11.1.1","Çalışma süresi ve sınav notu",`<p>Altı öğrencinin haftalık çalışma süresi (saat) ve sınav notu serpme diyagramında gösterilmiştir. Kırmızı kesikli çizgi, verilere uydurulan eğilim doğrusudur: y = 7x + 33.</p>${SC("Çalışma süresi – not",[[1,40],[2,48],[3,55],[4,62],[5,70],[6,78]],"saat","not",[0,7,1],[30,90,10],[0,33,7,82])}`,[
 ["Değişkenler arasındaki ilişkinin yönünü ve kuvvetini yorumlayınız.","Çalışma süresi arttıkça not artar: pozitif yönlü ve güçlü (noktalar doğruya çok yakın).","Yön","Kuvvet"],
 ["Eğilim doğrusuna göre 5 saat çalışan bir öğrencinin notunu tahmin ediniz. 12 saat için tahmin yapmak neden güvenilir olmaz?","y = 7·5+33 = 68; 12 saat veri aralığının dışında (dışdeğerleme), ilişki orada geçerli olmayabilir; not 100'ü de aşar.","Tahmin","Veri aralığı dışı uyarısı"]]],
["11.1.1","Araç yaşı ve fiyatı",`<p>Aynı marka ikinci el araçların yaşı (yıl) ve fiyatı (bin TL) verilmiştir.</p>${BT(["Yaş","1","3","5","7","9"],[["Fiyat","900","760","640","480","390"]])}`,[
 ["Verilerden serpme diyagramının genel eğilimini tarif ediniz.","Yaş arttıkça fiyat azalır; negatif yönlü, güçlü ilişki.","Yön","Kuvvet"],
 ["Bir araç alıcısı bu ilişkiyi kullanarak 4 yaşındaki bir araç için nasıl bir karar verebilir?","Fiyatın 760 ile 640 arasında (≈700) olmasını bekler; bu aralıktan çok yüksek fiyatı pahalı bulabilir.","Veriye dayalı tahmin","Karar gerekçesi"]]],
["11.1.1","İlişkisiz değişkenler",`<p>Bir sınıftaki öğrencilerin ayakkabı numarası ile matematik notları serpme diyagramında gösterildiğinde noktalar rastgele dağılıyor.</p>`,[
 ["Bu değişkenler arasındaki ilişki hakkında ne söylersiniz?","Belirgin bir ilişki yok; noktalar doğrusal bir eğilim göstermez.","İlişkisizlik","Gerekçe"],
 ["Okul müdürü bu veriye dayanarak ayakkabı numarasına göre sınıf ataması yapsa isabetli olur mu?","Hayır; değişkenler ilişkisiz olduğundan ayakkabı numarası notu hakkında bilgi vermez.","Karar","Veri gerekçesi"]]],
["11.1.2","Korelasyon nedensellik midir?",`<p>Bir gazete: “Yaz aylarında dondurma satışı arttıkça boğulma olayları da artıyor. Demek ki dondurma boğulmaya yol açıyor.” diyor. İki değişken arasında güçlü pozitif ilişki vardır.</p>`,[
 ["Gazetenin çıkarımını değerlendiriniz.","Yanlıştır; ilişki, nedensellik göstermez.","Çıkarım yanlış","Nedensellik ayrımı"],
 ["Bu ilişkiyi açıklayabilecek ortak bir değişken belirtiniz.","Hava sıcaklığı: sıcak havada hem dondurma satışı hem denize girme (dolayısıyla boğulma riski) artar.","Ortak değişken","Gerekçe"]]],
["11.1.2","Haber başlığını sorgulama",`<p>Bir haberde: “Kahve içenler daha uzun yaşıyor; kahve içmek ömrü uzatır!” deniyor. Araştırma 50 kişilik bir grup üzerinde yapılmış.</p>`,[
 ["Bu sonuca karşı yöneltebileceğiniz iki eleştiri yazınız.","Örneklem küçük ve temsil gücü belirsiz; ilişki nedensellik değildir, yaşam tarzı/gelir gibi karıştırıcı değişkenler olabilir.","Örneklem eleştirisi","Nedensellik eleştirisi"],
 ["Sonucun daha güvenilir olması için nasıl bir veri toplanmalıdır?","Büyük ve rastgele seçilmiş örneklem, yaş-sağlık gibi değişkenler kontrol edilerek.","Örneklem","Kontrol değişkenleri"]]],
["11.1.2","Yanıltıcı grafik",`<p>İki şirketin aylık satışları sütun grafiğiyle verilmiş; dikey eksen 95'ten başlayıp 100'e gidiyor. A şirketi 97, B şirketi 99 satış yapmış ama grafikte B'nin sütunu A'nın üç katı uzunlukta görünüyor.</p>`,[
 ["Grafiğin neden yanıltıcı olduğunu açıklayınız.","Eksen 0'dan başlamadığı için küçük fark büyük görünür; gerçekte oran yalnızca 99/97 ≈ 1,02'dir.","Eksen sorunu","Gerçek oran"],
 ["Grafiği daha dürüst hâle getirmek için ne yaparsınız?","Dikey ekseni 0'dan başlatır veya değerleri etiketler, ölçeği açıkça belirtirim.","Düzeltme","Gerekçe"]]]]);

S(2,"Dörtgenlerin Dünyası","Üçgenlerden dörtgenlere: açı, kenar, köşegen, alan","Mimarlık stüdyosu, paralelkenar ve yamuk biçimli parçaları üçgen bilgisiyle çözümlüyor.",[
["11.2.1","Paralelkenarın köşegenleri",`<p>ABCD paralelkenarında |AB| = 8, |AD| = 6 ve m(A) = 60°'dir.</p>${POLY("Paralelkenar",[[70,130],[200,130],[240,40],[110,40]],["A","B","C","D"])}${NT}`,[
 ["Kosinüs teoremiyle |BD| köşegenini bulunuz.","BD² = 8²+6²−2·8·6·cos60° = 100−48 = 52; BD = 2√13","Teorem","Sonuç"],
 ["Paralelkenarın alanını iki üçgenin alanından yararlanarak bulunuz.","Alan = 2·(½·8·6·sin60°) = 24√3","Üçgen alanı","Sonuç"]]],
["11.2.1","Yamuğun alanı ve orta tabanı",`<p>ABCD yamuğunda AB // DC, |AB| = 12, |DC| = 4 ve yükseklik 5'tir. Köşegenler E noktasında kesişiyor.</p>${POLY("Yamuk",[[40,130],[220,130],[160,40],[100,40]],["A","B","C","D"])}${NT}`,[
 ["Yamuğun alanını ve orta taban uzunluğunu bulunuz.","Alan = (12+4)/2·5 = 40; orta taban = (12+4)/2 = 8","Alan","Orta taban"],
 ["AEB ve CED üçgenlerinin benzerliğinden |AE| : |EC| oranını ve |AC| = 20 ise |AE|'yi bulunuz.","Benzerlik oranı AB/DC = 3; AE:EC = 3:1 → AE = 15","Benzerlik","Sonuç"]]],
["11.2.1","Eşkenar dörtgen",`<p>Köşegen uzunlukları 10 ve 24 olan bir eşkenar dörtgen veriliyor.</p>`,[
 ["Eşkenar dörtgenin köşegenlerinin birbirine göre durumunu belirtip kenar uzunluğunu bulunuz.","Köşegenler birbirini dik ortalar; kenar = √(5²+12²) = 13","Dik kesme","Kenar"],
 ["Alanını iki farklı yoldan bulunuz.","Köşegenlerle: 10·24/2 = 120; kenar·yükseklik: dört dik üçgenin alanı toplamı 4·(½·5·12) = 120","Birinci yol","İkinci yol"]]],
["11.2.2","Özel dörtgenler arasındaki ilişkiler",`<p>Aşağıdaki önermelerin doğru/yanlış olduğunu gerekçelendiriniz: (I) Her kare bir eşkenar dörtgendir. (II) Her dikdörtgen bir karedir. (III) Her paralelkenarın köşegenleri diktir.</p>`,[
 ["(I) ve (II) önermelerinin doğruluğunu belirtiniz.","(I) doğru: kare dört kenarı eşit paralelkenardır. (II) yanlış: kenarları farklı dikdörtgen kare değildir.","(I)","(II)"],
 ["(III) için bir karşıt örnek veriniz.","Kenarları farklı bir paralelkenarda köşegenler birbirini ortalar ama dik kesmez; dik kesme yalnızca eşkenar dörtgende (ve karede) olur.","Yanlışlama","Karşıt örnek"]]],
["11.2.2","İkizkenar yamuk",`<p>ABCD ikizkenar yamuğunda AB // DC, |AB| = 10, |DC| = 4 ve bacak uzunlukları 5'tir.</p>`,[
 ["İkizkenar yamuğun köşegenleri ve taban açıları hakkında ne söylenebilir?","Köşegenler eşit uzunluktadır; alt taban açıları eşit, üst taban açıları eşittir.","Köşegenler","Taban açıları"],
 ["Yüksekliği ve alanı bulunuz.","Taban farkının yarısı (10−4)/2 = 3; h = √(25−9) = 4; alan = (10+4)/2·4 = 28","Yükseklik","Alan"]]],
["11.2.2","Deltoid ve simetri",`<p>Köşegen uzunlukları 12 ve 8 olan bir deltoid ile eşkenar dörtgen, dikdörtgen ve kare ele alınıyor.</p>`,[
 ["Deltoidin alanını bulunuz.","Alan = 12·8/2 = 48","Formül","Sonuç"],
 ["Deltoid, eşkenar dörtgen, dikdörtgen ve karenin simetri eksenlerinin sayısını yazınız.","Deltoid 1 (genel), eşkenar dörtgen 2, dikdörtgen 2, kare 4","Deltoid ve eşkenar dörtgen","Dikdörtgen ve kare"]]]]);

S(3,"Çokgenlerin Sırrı","Dışbükey/içbükey çokgenler, iç ve dış açılar, köşegenler","Mozaik atölyesinde farklı çokgenler sınıflandırılıyor ve özellikleri inceleniyor.",[
["11.2.3","İçbükey mi dışbükey mi?",`<p>Bir çokgenin iç açılarından biri 220°'dir. Ayrıca bir başka çokgenin tüm köşegenleri çokgenin iç bölgesinde kalıyor.</p>${POLY("İçbükey çokgen",[[40,140],[130,30],[220,140],[130,100]],["A","B","C","D"],"#FBE9E0")}${NT}`,[
 ["İki çokgeni dışbükey/içbükey olarak sınıflandırınız ve gerekçesini yazınız.","İlki içbükey (180°'den büyük iç açı var); ikincisi dışbükey (tüm köşegenler içeride).","Sınıflandırma","Ölçüt"],
 ["Şekildeki ABCD çokgeninin hangi köşesi içbükeyliği gösterir ve neden?","D köşesi: iç açı 180°'den büyüktür, köşegen AC çokgenin dışına çıkar.","Köşe","Gerekçe"]]],
["11.2.3","Çokgen sınıflandırma örnekleri",`<p>Ali, “Bütün dörtgenler dışbükeydir” diyor.</p>`,[
 ["Ali'nin iddiasını bir karşıt örnekle çürütünüz.","Bir iç açısı 180°'den büyük okbaşı biçimli dörtgen (deltoid biçimi, içbükey) dışbükey değildir.","Karşıt örnek","Gerekçe"],
 ["Üçgenler için aynı iddia doğru mudur? Neden?","Evet; bir üçgenin iç açılarının toplamı 180° olduğu için hiçbir açı 180°'yi aşamaz, üçgen her zaman dışbükeydir.","Sonuç","Gerekçe"]]],
["11.2.4","Düzgün onikigen",`<p>Düzgün onikigen (12 kenarlı) veriliyor.</p>`,[
 ["Bir iç açısını ve bir dış açısını bulunuz.","İç açılar toplamı (12−2)·180 = 1800°; bir iç açı 150°; dış açı 30°","İç açı","Dış açı"],
 ["Köşegen sayısını bulunuz.","n(n−3)/2 = 12·9/2 = 54","Formül","Sonuç"]]],
["11.2.4","İç açılar toplamı",`<p>Dışbükey bir çokgenin iç açılarının toplamı 1620°'dir.</p>`,[
 ["Çokgenin kenar sayısını bulunuz.","(n−2)·180 = 1620 → n−2 = 9 → n = 11","Denklem","Sonuç"],
 ["Bu çokgenin bir köşesinden çizilen köşegen sayısı ve toplam köşegen sayısını bulunuz.","Bir köşeden 11−3 = 8; toplam 11·8/2 = 44","Bir köşeden","Toplam"]]],
["11.2.5","Düzgün altıgen problemi",`<p>Kenar uzunluğu 4 olan düzgün altıgen ABCDEF veriliyor.</p>${POLY("Düzgün altıgen",REG(6,70,130,85,0),["A","B","C","D","E","F"])}`,[
 ["Altıgenin alanını eşkenar üçgenlerden yararlanarak bulunuz.","6 eşkenar üçgen: 6·(√3/4)·16 = 24√3","Parçalama","Sonuç"],
 ["En uzun köşegenin uzunluğunu bulunuz.","Merkezden geçen köşegen 2·4 = 8","Yöntem","Sonuç"]]],
["11.2.5","Bilinmeyen n problemi",`<p>Bir düzgün çokgenin her iç açısı 140°'dir.</p>`,[
 ["Kenar sayısını bulunuz.","Dış açı 40°; n = 360/40 = 9","Dış açı","Sonuç"],
 ["Köşegen sayısını bulunuz ve bir köşeden çizilen köşegenlerin çokgeni kaç üçgene ayırdığını yazınız.","9·6/2 = 27; bir köşeden 6 köşegen, çokgen 7 üçgene bölünür.","Köşegen sayısı","Üçgen sayısı"]]]]);

S(4,"Dalga Dalga Fonksiyonlar","Trigonometrik fonksiyonların nitel özellikleri","Gel-git, ses dalgası ve sarkaç gibi periyodik olaylar trigonometrik fonksiyonlarla modelleniyor.",[
["11.3.1","Sinüs fonksiyonu",`<p>f(x) = 3sin x − 1 fonksiyonu veriliyor.</p>`,[
 ["Fonksiyonun periyodunu ve görüntü kümesini bulunuz.","Periyot 2π; görüntü kümesi [−4, 2]","Periyot","Görüntü kümesi"],
 ["f(0) ve f(π/2) değerlerini hesaplayınız.","f(0) = −1; f(π/2) = 3−1 = 2","Birinci değer","İkinci değer"]]],
["11.3.1","Kosinüs fonksiyonu",`<p>g(x) = cos 2x fonksiyonu veriliyor.</p>`,[
 ["Periyodunu ve [0, 2π] aralığında kaç tam dalga yaptığını belirtiniz.","Periyot 2π/2 = π; [0, 2π] aralığında 2 tam dalga","Periyot","Dalga sayısı"],
 ["g(0), g(π/2) ve g(π) değerlerini bulunuz.","g(0) = 1; g(π/2) = cos π = −1; g(π) = cos 2π = 1","İlk iki değer","Üçüncü değer"]]],
["11.3.1","Tanjant fonksiyonu",`<p>h(x) = tan x fonksiyonu için nitel özellikler inceleniyor.</p>`,[
 ["Tanım kümesini ve periyodunu yazınız.","R − {π/2 + kπ}, k ∈ Z; periyot π","Tanım kümesi","Periyot"],
 ["Görüntü kümesini ve köklerini belirtiniz.","Görüntü kümesi R; kökler x = kπ","Görüntü","Kökler"]]],
["11.3.1","Kotanjant fonksiyonu",`<p>k(x) = cot x fonksiyonu veriliyor.</p>`,[
 ["Fonksiyonun tanımsız olduğu noktaları ve periyodunu yazınız.","x = kπ noktalarında tanımsız; periyot π","Tanımsız noktalar","Periyot"],
 ["cot(π/4), cot(π/2) ve cot(3π/4) değerlerini bulunuz.","1; 0; −1","İlk iki","Üçüncü"]]],
["11.3.1","Grafik yorumlama",`<p>y = sin x fonksiyonunun bazı değerleri tabloda verilmiştir.</p>${BT(["x","0","π/6","π/2","5π/6","π"],[["sin x","0","1/2","1","1/2","0"]])}`,[
 ["[0, π] aralığında fonksiyonun artan ve azalan olduğu aralıkları yazınız.","[0, π/2] aralığında artan; [π/2, π] aralığında azalan.","Artan aralık","Azalan aralık"],
 ["Grafiğin x = π/2 doğrusuna göre simetrisini tablodan gerekçelendiriniz.","sin(π/6) = sin(5π/6) = 1/2; π/2'den eşit uzaklıktaki noktalarda değerler eşittir.","Veri karşılaştırma","Simetri sonucu"]]],
["11.3.1","Gel-git modeli",`<p>Bir limandaki su yüksekliği h(t) = 3 + 2cos(πt/6) metre olarak modelleniyor (t saat).</p>`,[
 ["Modelin periyodunu bulunuz ve anlamını yorumlayınız.","Periyot 2π/(π/6) = 12 saat; gel-git her 12 saatte bir tekrar eder.","Periyot","Yorum"],
 ["Su yüksekliğinin en büyük ve en küçük değerlerini bulunuz.","En büyük 3+2 = 5 m; en küçük 3−2 = 1 m","Maksimum","Minimum"]]]]);

S(5,"Karma Geometri ve Veri","İstatistik, dörtgen, çokgen ve trigonometrik fonksiyon","2. yazılıya hazırlık: bütün konulardan karma sorular.",[
["11.1.1","Ders çalışma verisi",`<p>Bir öğretmen, ekran süresi (saat/gün) ile okuma süresi (dk/gün) arasındaki ilişkiyi inceliyor. Noktalar sol üstten sağ alta doğru dağılıyor.</p>${SC("Ekran – okuma",[[1,60],[2,50],[3,42],[4,30],[5,22],[6,12]],"ekran (saat)","okuma (dk)",[0,7,1],[0,70,10])}`,[
 ["İlişkinin yönünü ve kuvvetini yorumlayınız.","Ekran süresi arttıkça okuma süresi azalır; negatif yönlü, güçlü ilişki.","Yön","Kuvvet"],
 ["“Ekran süresini azaltırsak okuma süresi kesin artar” çıkarımını değerlendiriniz.","Kesin değildir; ilişki nedensellik göstermez, başka etkenler olabilir.","Değerlendirme","Gerekçe"]]],
["11.2.1","Dikdörtgenin köşegeni",`<p>Bir dikdörtgenin köşegeni 10, bir kenarı 6'dır.</p>`,[
 ["Diğer kenarı ve alanını bulunuz.","Diğer kenar √(100−36) = 8; alan 48","Kenar","Alan"],
 ["Köşegenlerin birbirine göre durumunu belirtip köşegenler arasındaki dar açıyı hesaplamak için hangi üçgeni kullanırsınız?","Köşegenler eşit uzunlukta ve birbirini ortalar; köşegenlerin yarım uzunlukları 5,5,6 kenarlı ikizkenar üçgen oluşturur, açı kosinüs teoremiyle bulunur.","Köşegen özelliği","Üçgen seçimi"]]],
["11.2.2","Dörtgen sınıflandırma",`<p>Köşegenleri birbirini dik kesen, ancak kenar uzunlukları eşit olmayan bir dörtgen aranıyor.</p>`,[
 ["Böyle bir dörtgen paralelkenar olabilir mi? Neden?","Hayır; köşegenleri dik kesen paralelkenar eşkenar dörtgendir, kenarları eşit olur.","Sonuç","Gerekçe"],
 ["Bu özelliği sağlayan bir dörtgen örneği veriniz.","Deltoid: köşegenleri dik kesişir, biri diğerini ortalar; kenarları iki çift hâlinde eşittir.","Örnek","Özellik kontrolü"]]],
["11.2.4","İç ve dış açılar",`<p>Düzgün bir çokgenin bir dış açısı 24°'dir.</p>`,[
 ["Kenar sayısını ve bir iç açısını bulunuz.","n = 360/24 = 15; iç açı 156°","Kenar sayısı","İç açı"],
 ["Köşegen sayısını bulunuz.","15·12/2 = 90","Formül","Sonuç"]]],
["11.2.5","Düzgün sekizgen problemi",`<p>Düzgün sekizgenin (8 kenarlı) bir kenarı 2 birimdir.</p>`,[
 ["Bir iç açısını ve iç açılar toplamını bulunuz.","(8−2)·180 = 1080°; bir iç açı 135°","Toplam","Bir açı"],
 ["Bir köşeden çizilebilecek köşegen sayısını ve toplam köşegen sayısını bulunuz.","Bir köşeden 5; toplam 8·5/2 = 20","Bir köşeden","Toplam"]]],
["11.3.1","Periyodik olay",`<p>Bir sarkacın dengeden uzaklığı d(t) = 4sin(πt) cm olarak modelleniyor (t saniye).</p>`,[
 ["Periyodu ve genliği bulunuz.","Periyot 2π/π = 2 s; genlik 4 cm","Periyot","Genlik"],
 ["Sarkacın 0,5 s'deki konumunu ve 1 s'deki konumunu bulunuz.","d(0,5) = 4sin(π/2) = 4 cm; d(1) = 4sin π = 0 (denge noktası)","İlk değer","İkinci değer"]]]]);
})();
