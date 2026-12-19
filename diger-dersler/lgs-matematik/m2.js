"use strict";
/* LGS MATEMATİK · Ünite 5-8 */
function Vozd(){const W=300,H=210;let s=TX(W/2,14,"(a + b)² alan modeli",12.5,800);const a=90,b=50,x0=70,y0=48;
 s+=`<rect x="${x0}" y="${y0}" width="${a}" height="${a}" fill="#e4eef6" stroke="var(--su)" stroke-width="2"/><rect x="${x0+a}" y="${y0}" width="${b}" height="${a}" fill="#fdeede" stroke="var(--isaret)" stroke-width="2"/><rect x="${x0}" y="${y0+a}" width="${a}" height="${b}" fill="#fdeede" stroke="var(--isaret)" stroke-width="2"/><rect x="${x0+a}" y="${y0+a}" width="${b}" height="${b}" fill="#dfeede" stroke="var(--yes)" stroke-width="2"/>`;
 s+=TX(x0+a/2,y0+a/2+5,"a²",18,800,"middle","var(--su)")+TX(x0+a+b/2,y0+a/2+5,"ab",15,800,"middle","var(--isaret)")+TX(x0+a/2,y0+a+b/2+5,"ab",15,800,"middle","var(--isaret)")+TX(x0+a+b/2,y0+a+b/2+5,"b²",15,800,"middle","var(--yes)")+TX(x0+a/2,y0-4,"a",12,800)+TX(x0+a+b/2,y0-4,"b",12,800)+TX(x0-8,y0+a/2+4,"a",12,800,"end")+TX(x0-8,y0+a+b/2+4,"b",12,800,"end");
 return`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Özdeşlik alan modeli">${s}</svg>`}
function Vcark(o){const W=300,H=180,cx=100,cy=94,r=70;let a0=-Math.PI/2,s=TX(W/2,14,esc(o.t||"Çark"),12.5,800);const tot=o.d.reduce((x,y)=>x+y[1],0),C=["var(--yanlis)","var(--su)","var(--gun)","var(--yes)","var(--isaret)"];
 o.d.forEach((x,i)=>{const a1=a0+x[1]/tot*2*Math.PI,l=a1-a0>Math.PI?1:0,p=(ang)=>[cx+Math.cos(ang)*r,cy+Math.sin(ang)*r];const A=p(a0),B=p(a1);s+=`<path d="M${cx} ${cy}L${A}A${r} ${r} 0 ${l} 1 ${B}Z" fill="${x[2]||C[i%5]}" fill-opacity=".8" stroke="#fff" stroke-width="2"/>`;const m=(a0+a1)/2;s+=TX(cx+Math.cos(m)*r*.6,cy+Math.sin(m)*r*.6+4,x[1],13,800,"middle","#fff");a0=a1});
 o.d.forEach((x,i)=>{s+=`<rect x="190" y="${48+i*22}" width="12" height="12" rx="3" fill="${x[2]||C[i%5]}"/>`+TX(208,58+i*22,esc(x[0])+" ("+x[1]+")",11,600,"start")});
 return`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${esc(o.t||"Çark")}">${s}</svg>`}

REG(8,5,0,[
{id:"8.5.1",ad:"Basit Olayların Olma Olasılığı",ac:"M.8.5.1: Basit olayların olasılığını hesaplar, yorumlar.",b:"ver",
 k:[
 {b:"Olasılık nedir?",m:["<b>Olasılık = istenen durum sayısı / tüm durum sayısı</b>. Değeri 0 ile 1 arasındadır. 0 = <b>imkânsız</b>, 1 = <b>kesin</b>.","Zar atınca asal sayı gelme olasılığı: asallar {2, 3, 5} → 3/6 = 1/2."],k:"Olasılık bir kesirdir: istenen / tümü.",g:()=>Vsayi({t:"Olasılık ölçeği",min:0,max:1,step:.5,pts:[[0,"imkânsız","var(--yanlis)"],[.5,"eşit","var(--su)"],[1,"kesin","var(--dogru)"]],h:92})},
 {b:"Çarklar, torbalar, madeni para",m:["Eşit dilimli çarkta olasılık dilim sayısına bağlıdır. Torbada 3 kırmızı, 5 mavi, 2 yeşil top varsa tüm durum 10’dur; mavi gelme olasılığı 5/10 = 1/2.","<b>Tümleyen olay:</b> P(olmaması) = 1 − P(olması). Yağmur yağma olasılığı 0,35 ise yağmamaması 0,65’tir."],k:"“Olmama” = 1 − “olma”.",g:()=>Vcark({t:"8 eşit dilimli çark",d:[["Kırmızı",3],["Mavi",2],["Sarı",3]]})},
 {b:"Bağımsız olaylar",m:["Bir para ve bir zar birlikte atılırsa iki olayın olasılıkları <b>çarpılır</b>: Yazı gelme (1/2) ve çift sayı gelme (3/6 = 1/2) → 1/2 · 1/2 = <b>1/4</b>."],k:"“Ve” → çarp.",g:()=>Vzincir({t:"Yazı ve çift sayı",a:[["P(yazı) = 1/2","var(--su)"],["P(çift) = 1/2","var(--isaret)"],["1/4","var(--dogru)"]]})}],
 d:[{t:"sinif",ad:"Olasılık yorumu",g:"Olay hangi gruba girer?",kat:[{id:"i",ad:"İmkânsız (0)",c:"var(--yanlis)"},{id:"k",ad:"Kesin (1)",c:"var(--dogru)"},{id:"o",ad:"0 ile 1 arası",c:"var(--su)"}],oge:[{t:"Bir zar atınca 7 gelmesi",k:"i",w:"Zarda 7 yok."},{t:"Bir zar atınca 6’dan küçük veya eşit sayı gelmesi",k:"k",w:"Hepsi ≤ 6."},{t:"Bir para atınca yazı gelmesi",k:"o",w:"1/2."},{t:"İçinde yalnız kırmızı top olan torbadan mavi top çekmek",k:"i",w:"Mavi yok."},{t:"1’den 10’a kadar numaralı kartlardan çift sayı çekmek",k:"o",w:"5/10."}]},
  {t:"mc",ad:"Hesapla",g:"Olasılığı bul.",q:[Q("Torbada 3 kırmızı, 5 mavi, 2 yeşil top var. Rastgele çekilen topun mavi olma olasılığı kaçtır?",["1/2","1/5","3/10","5/7"],"5/10 = 1/2."),Q("Bir zar atılıyor. Asal sayı gelme olasılığı kaçtır?",["1/2","1/3","2/3","1/6"],"{2,3,5} → 3/6.")]}],
 o:[
  Q("Torbada 3 kırmızı, 5 mavi, 2 yeşil top var. Rastgele çekilen topun mavi olma olasılığı kaçtır?",["1/2","1/5","3/10","5/7"],"5/10 = 1/2."),
  Q("Bir zar atılıyor. Üst yüze gelen sayının asal olma olasılığı kaçtır?",["1/2","1/3","2/3","1/6"],"{2, 3, 5} → 3/6 = 1/2."),
  Q("Bir madeni para ve bir zar birlikte atılıyor. Paranın yazı, zarın çift sayı gelme olasılığı kaçtır?",["1/4","1/2","1/3","1/6"],"1/2 · 1/2 = 1/4."),
  Q("Meteoroloji, yarın yağmur yağma olasılığını %35 olarak açıklamıştır. Yarın yağmur yağmama olasılığı yüzde kaçtır?",["65","35","55","75"],"100 − 35 = 65.","Yarın yağmur yağma olasılığı %35’tir."),
  Q("Bir torbada 20 top vardır. Rastgele çekilen topun mavi olma olasılığı 2/5 olduğuna göre torbada kaç mavi top vardır?",["8","5","10","12"],"20 · 2/5 = 8."),
  Q("Eşit dilimli, 8 bölmeli bir çarkta 3 dilim kırmızı, 2 dilim mavi, 3 dilim sarıdır. Çark çevrildiğinde okun kırmızı veya mavi gelme olasılığı kaçtır?",["5/8","3/8","1/4","1/2"],"(3 + 2)/8 = 5/8.","Çarkın 3 dilimi kırmızı, 2 dilimi mavi, 3 dilimi sarıdır.",()=>Vcark({t:"8 eşit dilimli çark",d:[["Kırmızı",3],["Mavi",2],["Sarı",3]]}))]}
]);

REG(8,6,0,[
{id:"8.6.1",ad:"Cebirsel İfadelerin Çarpımı ve Özdeşlikler",ac:"M.8.6.1: Cebirsel ifadeleri çarpar, özdeşlikleri kullanır.",b:"ceb",
 k:[
 {b:"Dağılma ile çarpma",m:["Her terimi her terimle çarp: (x + 3)(x + 2) = x·x + x·2 + 3·x + 3·2 = <b>x² + 5x + 6</b>. Benzer terimleri topla."],k:"Her terim her terimle çarpılır.",g:()=>Vtablo({t:"(x+3)(x+2)",lw:60,h:["x","+3"],r:[["x","x²","3x"],["+2","2x","6"]]})},
 {b:"Üç özdeşlik",m:["<b>(a + b)² = a² + 2ab + b²</b>. <b>(a − b)² = a² − 2ab + b²</b>. <b>a² − b² = (a − b)(a + b)</b>.","Ortadaki terim (2ab) unutulursa hata yapılır: (x+5)² ≠ x² + 25."],k:"Karesi: ilk² ± 2·ilk·son + son².",g:Vozd},
 {b:"Hesabı kolaylaştır",m:["101² = (100 + 1)² = 10 000 + 200 + 1 = <b>10 201</b>. 99 · 101 = (100 − 1)(100 + 1) = 100² − 1 = <b>9 999</b>. Özdeşlikler sayısal işlemleri hızlandırır."],k:"Sayıyı yuvarlak sayı ± küçük sayı olarak yaz.",g:()=>Vzincir({t:"101²",a:[["(100 + 1)²","var(--su)"],["10000 + 200 + 1","var(--isaret)"],["10201","var(--dogru)"]]})}],
 d:[{t:"esle",ad:"Özdeşlik eşleştirme",g:"İfadeyi açılımıyla eşleştir.",cift:[["(x + 4)²","x² + 8x + 16"],["(x − 4)²","x² − 8x + 16"],["(x − 4)(x + 4)","x² − 16"],["(x + 4)(x + 1)","x² + 5x + 4"]],w:"Özdeşliklerin açılımı."},
  {t:"sinif",ad:"Doğru mu?",g:"Açılım doğru mu?",kat:[{id:"d",ad:"Doğru",c:"var(--dogru)"},{id:"y",ad:"Yanlış",c:"var(--yanlis)"}],oge:[{t:"(x + 5)² = x² + 25",k:"y",w:"Eksik: + 10x."},{t:"(x − 2)² = x² − 4x + 4",k:"d",w:"2·x·2 = 4x."},{t:"(x − 3)(x + 3) = x² − 9",k:"d",w:"İki kare farkı."},{t:"(2x + 1)² = 4x² + 1",k:"y",w:"Ortadaki terim 4x."}]}],
 o:[
  Q("(x + 4)(x + 3) çarpımının sonucu aşağıdakilerden hangisidir?",["x² + 7x + 12","x² + 12","x² + 7x + 7","x² + 12x + 7"],"x² + 3x + 4x + 12."),
  Q("(x + 5)² ifadesinin açılımı aşağıdakilerden hangisidir?",["x² + 10x + 25","x² + 25","x² + 5x + 25","x² + 10x + 10"],"x² + 2·5·x + 25."),
  Q("(2a − 3)² ifadesinin açılımı aşağıdakilerden hangisidir?",["4a² − 12a + 9","4a² − 9","4a² − 6a + 9","2a² − 12a + 9"],"(2a)² − 2·2a·3 + 9."),
  Q("(x − 6)(x + 6) çarpımının sonucu aşağıdakilerden hangisidir?",["x² − 36","x² + 36","x² − 12","x² − 12x + 36"],"İki kare farkı."),
  Q("101² işleminin sonucu kaçtır?",["10 201","10 101","10 001","10 202"],"(100 + 1)² = 10 000 + 200 + 1."),
  Q("Alanı x² + 6x + 9 olan karenin çevresi aşağıdakilerden hangisidir?",["4x + 12","4x + 9","2x + 6","x + 3"],"x² + 6x + 9 = (x + 3)²; kenar x + 3, çevre 4(x + 3).","Karenin alanı x² + 6x + 9 br²’dir.")]},
{id:"8.6.2",ad:"Çarpanlara Ayırma",ac:"M.8.6.2: Cebirsel ifadeleri çarpanlarına ayırır.",b:"ceb",
 k:[
 {b:"Ortak çarpan paranteze alma",m:["Tüm terimlerde ortak olan çarpanı paranteze al: <b>3x² + 6x = 3x(x + 2)</b>. Kontrol için çarpmayı geri aç."],k:"Önce ortak çarpan ara.",g:()=>Vzincir({t:"3x² + 6x",a:[["Ortak: 3x","var(--su)"],["3x · (x + 2)","var(--isaret)"],["Aç ve kontrol et","var(--dogru)"]]})},
 {b:"Özdeşlikle ayırma",m:["<b>x² − 49 = (x − 7)(x + 7)</b>. <b>x² + 8x + 16 = (x + 4)²</b>: ilk ve son terim kare, ortadaki 2·x·4 = 8x.","<b>x² − 5x + 6 = (x − 2)(x − 3)</b>: çarpımı 6, toplamı −5 olan iki sayı −2 ve −3."],k:"Karelerin farkı ya da tam kare mi?",g:()=>Vtablo({t:"Ayırma kalıpları",lw:100,h:["Çarpanlar"],r:[["a² − b²","(a−b)(a+b)"],["a² + 2ab + b²","(a+b)²"],["x² + bx + c","(x+m)(x+n)"]]})},
 {b:"Sayısal işlemlerde",m:["99² − 1 = (99 − 1)(99 + 1) = 98 · 100 = <b>9 800</b>. Karelerin farkı büyük sayılarda hesabı kolaylaştırır."],k:"Büyük kareyi iki çarpana böl.",g:()=>Vparag({t:"99² − 1",b:[["İki kare farkı","99² − 1²","var(--su)"],["Çarpanlar","98 · 100","var(--isaret)"],["Sonuç","9 800","var(--dogru)"]],rh:42})}],
 d:[{t:"esle",ad:"Ayırma",g:"İfadeyi çarpanlarına ayrılmış haliyle eşleştir.",cift:[["x² − 25","(x − 5)(x + 5)"],["x² + 6x + 9","(x + 3)²"],["2x² + 4x","2x(x + 2)"],["x² − 7x + 12","(x − 3)(x − 4)"]],w:"Çarpma ile kontrol et."},
  {t:"sinif",ad:"Hangi kalıp?",g:"İfade hangi yöntemle ayrılır?",kat:[{id:"o",ad:"Ortak çarpan",c:"var(--su)"},{id:"k",ad:"İki kare farkı",c:"var(--isaret)"},{id:"t",ad:"Tam kare",c:"var(--yes)"}],oge:[{t:"5x² + 10x",k:"o",w:"Ortak çarpan 5x."},{t:"x² − 81",k:"k",w:"x² − 9²."},{t:"x² + 10x + 25",k:"t",w:"(x + 5)²."},{t:"y² − 4",k:"k",w:"y² − 2²."},{t:"4x + 8",k:"o",w:"4(x + 2)."}]}],
 o:[
  Q("x² − 49 ifadesi aşağıdakilerden hangisi gibi çarpanlarına ayrılır?",["(x − 7)(x + 7)","(x − 7)²","(x + 7)²","(x − 49)(x + 1)"],"İki kare farkı."),
  Q("x² + 8x + 16 ifadesi aşağıdakilerden hangisine eşittir?",["(x + 4)²","(x + 8)(x + 2)","(x + 16)(x + 1)","(x − 4)²"],"x² + 2·4·x + 16."),
  Q("3x² + 6x ifadesinin çarpanlarına ayrılmış hali aşağıdakilerden hangisidir?",["3x(x + 2)","3x(x + 6)","x(3x + 2)","3(x + 2)"],"Ortak çarpan 3x."),
  Q("99² − 1 işleminin sonucu kaçtır?",["9 800","9 900","9 700","9 600"],"(99 − 1)(99 + 1) = 98 · 100."),
  Q("x² − 5x + 6 ifadesi aşağıdakilerden hangisi gibi çarpanlarına ayrılır?",["(x − 2)(x − 3)","(x + 2)(x + 3)","(x − 1)(x − 6)","(x + 2)(x − 3)"],"Çarpımı 6, toplamı −5 olan sayılar: −2 ve −3."),
  Q("Alanı x² − 16 olan dikdörtgenin bir kenarı x + 4 ise diğer kenarı aşağıdakilerden hangisidir?",["x − 4","x + 4","x − 8","4 − x"],"x² − 16 = (x − 4)(x + 4).","Dikdörtgenin alanı x² − 16 br²’dir.")]}
]);

REG(8,7,0,[
{id:"8.7.1",ad:"Eğim ve Doğrunun Denklemi",ac:"M.8.7.1: Doğrusal ilişkinin eğimini bulur, denklemini yazar.",b:"ceb",
 k:[
 {b:"Eğim nedir?",m:["Eğim = <b>dikey değişim / yatay değişim</b> = Δy / Δx. A(1, 2) ve B(4, 8) noktaları için eğim = (8−2)/(4−1) = <b>2</b>. Eğim pozitifse doğru yukarı, negatifse aşağı iner.","Yatay doğrunun eğimi 0’dır."],k:"Eğim: yukarı kaç, sağa kaç.",g:()=>Vkoord({t:"y = 2x (eğim 2)",x:[-3,5],y:[-2,8],lines:[{a:[0,0],b:[3,6]}],pts:[[1,2,"A(1,2)"],[4,8,"B(4,8)"]],ar:[[[1,2],[4,2],"var(--su)"],[[4,2],[4,8],"var(--su)"]]})},
 {b:"y = mx + n",m:["<b>y = mx + n</b>: m eğimdir, n doğrunun y eksenini kestiği noktanın ordinatıdır (0, n). y = 3x − 5 → eğim 3, y eksenini (0, −5)’te keser.","Paralel doğruların eğimleri eşittir."],k:"m eğim, n başlangıç değeri.",g:()=>Vkoord({t:"y = −x + 3",x:[-2,5],y:[-2,5],lines:[{a:[0,3],b:[3,0],c:"var(--su)"}],pts:[[0,3,"(0,3)"],[3,0,"(3,0)"]]})},
 {b:"Günlük hayat",m:["Taksi açılışı 5 TL, her km için 3 TL ise ücret: <b>y = 3x + 5</b>. Eğim (3) birim fiyatı, sabit (5) açılış ücretidir."],k:"Eğim değişim hızı; sabit başlangıç.",g:()=>Vparag({t:"Taksi ücreti",b:[["m = 3","km başına 3 TL","var(--su)"],["n = 5","açılış 5 TL","var(--isaret)"],["y = 3x + 5","12 km → 41 TL","var(--dogru)"]],rh:42})}],
 d:[{t:"esle",ad:"Denklem – bilgi",g:"Denklemi eğimiyle eşleştir.",cift:[["y = 3x − 5","Eğim 3"],["y = −2x + 4","Eğim −2"],["y = x/2 + 1","Eğim 1/2"],["y = 7","Eğim 0"]],w:"x’in katsayısı eğimdir."},
  {t:"mc",ad:"Hesapla",g:"Eğimi veya denklemi bul.",q:[Q("A(1, 2) ve B(4, 8) noktalarından geçen doğrunun eğimi kaçtır?",["2","3","1/2","6"],"(8−2)/(4−1) = 2."),Q("y = 3x − 5 doğrusunun y eksenini kestiği nokta hangisidir?",["(0, −5)","(−5, 0)","(0, 3)","(5/3, 0)"],"x = 0 → y = −5.")]}],
 o:[
  Q("A(1, 2) ve B(4, 8) noktalarından geçen doğrunun eğimi kaçtır?",["2","3","1/2","6"],"(8 − 2)/(4 − 1) = 2."),
  Q("y = 3x − 5 doğrusunun y eksenini kestiği nokta aşağıdakilerden hangisidir?",["(0, −5)","(−5, 0)","(0, 3)","(5/3, 0)"],"x = 0 için y = −5."),
  Q("Eğimi −2 olan ve (0, 4) noktasından geçen doğrunun denklemi aşağıdakilerden hangisidir?",["y = −2x + 4","y = 2x + 4","y = −2x − 4","y = 4x − 2"],"m = −2, n = 4."),
  Q("Grafiği verilen doğrunun denklemi aşağıdakilerden hangisidir?",["y = 2x + 1","y = 2x − 1","y = x + 2","y = x/2 + 1"],"Doğru (0, 1) ve (2, 5) noktalarından geçer: eğim 2, n = 1.",null,()=>Vkoord({t:"Doğru",x:[-2,4],y:[-2,6],lines:[{a:[0,1],b:[2,5],c:"var(--su)"}],pts:[[0,1,"(0,1)"],[2,5,"(2,5)"]]})),
  Q("Bir taksi, açılışta 5 TL ve her kilometre için 3 TL almaktadır. 12 km’lik yolculuğun ücreti kaç TL’dir?",["41","36","39","17"],"y = 3·12 + 5 = 41.","Taksi açılış ücreti 5 TL, her kilometre için 3 TL’dir."),
  Q("x − 2y = 6 doğrusunun eğimi kaçtır?",["1/2","2","−2","−1/2"],"y = x/2 − 3 → m = 1/2.")]},
{id:"8.7.2",ad:"Doğrusal İlişkiler ve Grafik Yorumlama",ac:"M.8.7.2: Tablo, grafik ve denklem arasında geçiş yapar.",b:"ceb",
 k:[
 {b:"Tablodan denkleme",m:["x her 1 artarken y sabit miktarda artıyorsa ilişki doğrusaldır. x: 1, 2, 3, 4 ve y: 7, 10, 13, 16 ise artış 3 → y = 3x + n. x = 1 için 7 = 3 + n → n = 4. <b>y = 3x + 4</b>."],k:"Önce artışa bak, sonra sabiti bul.",g:()=>Vtablo({t:"x ve y",lw:50,h:["1","2","3","4"],r:[["x","1","2","3","4"],["y","7","10","13","16"]]})},
 {b:"Paralel doğrular",m:["Eğimleri eşit olan doğrular paraleldir. y = 3x + 1 ile y = (m − 2)x − 5 paralelse m − 2 = 3 → m = 5."],k:"Paralel: eğim eşit.",g:()=>Vkoord({t:"Paralel doğrular",x:[-3,3],y:[-4,6],lines:[{a:[0,1],b:[1,4],c:"var(--su)"},{a:[0,-2],b:[1,1],c:"var(--isaret)"}]})},
 {b:"Eksenleri kesen nokta",m:["x eksenini kestiği nokta için y = 0, y eksenini kestiği nokta için x = 0 yaz. y = −x + 3 doğrusu (3, 0) ve (0, 3) noktalarında eksenleri keser."],k:"Eksen kesişimi: öbür değişken 0.",g:()=>Vkoord({t:"y = −x + 3",x:[-2,5],y:[-2,5],lines:[{a:[0,3],b:[3,0],c:"var(--su)"}],pts:[[0,3,"(0,3)"],[3,0,"(3,0)"]]})}],
 d:[{t:"sinif",ad:"Paralel mi, kesişen mi?",g:"İki doğru nasıl?",kat:[{id:"p",ad:"Paralel",c:"var(--su)"},{id:"k",ad:"Kesişir",c:"var(--isaret)"}],oge:[{t:"y = 2x + 1 ve y = 2x − 4",k:"p",w:"Eğimler eşit."},{t:"y = 3x ve y = −3x + 2",k:"k",w:"Eğimler farklı."},{t:"y = x − 1 ve y = x + 5",k:"p",w:"Eğimler eşit."},{t:"y = 4x ve y = 2x + 1",k:"k",w:"Eğimler farklı."}]},
  {t:"esle",ad:"Tablo – denklem",g:"Tabloyu denklemle eşleştir.",cift:[["(1,5) (2,8) (3,11)","y = 3x + 2"],["(1,3) (2,5) (3,7)","y = 2x + 1"],["(1,0) (2,1) (3,2)","y = x − 1"],["(1,9) (2,8) (3,7)","y = −x + 10"]],w:"Artışı ve ilk değeri kontrol et."}],
 o:[
  Q("Tabloda verilen doğrusal ilişkinin denklemi aşağıdakilerden hangisidir?",["y = 3x + 4","y = 3x + 7","y = 4x + 3","y = x + 6"],"Artış 3; x = 1’de 7 → n = 4.",null,()=>Vtablo({t:"x – y tablosu",lw:50,h:["1","2","3","4"],r:[["x","1","2","3","4"],["y","7","10","13","16"]]})),
  Q("A(2, 3) ve B(4, 7) noktalarından geçen doğrunun denklemi aşağıdakilerden hangisidir?",["y = 2x − 1","y = 2x + 1","y = 2x − 3","y = 3x − 3"],"Eğim (7−3)/(4−2) = 2; 3 = 4 + n → n = −1."),
  Q("Grafiği verilen doğrunun eğimi kaçtır?",["−1","1","3","−3"],"(0, 3) ve (3, 0): (0−3)/(3−0) = −1.",null,()=>Vkoord({t:"Doğru",x:[-2,5],y:[-2,5],lines:[{a:[0,3],b:[3,0],c:"var(--su)"}],pts:[[0,3,"(0,3)"],[3,0,"(3,0)"]]})),
  Q("60 litrelik dolu bir depo, dakikada 4 litre boşalmaktadır. Deponun tamamen boşalması kaç dakika sürer?",["15","12","20","10"],"y = 60 − 4x = 0 → x = 15.","Depodaki su miktarı y = 60 − 4x ile verilmektedir."),
  Q("y = 2x + k doğrusu (3, 10) noktasından geçtiğine göre k kaçtır?",["4","2","16","−4"],"10 = 6 + k."),
  Q("y = 3x + 1 ile y = (m − 2)x − 5 doğruları paralel ise m kaçtır?",["5","3","1","−1"],"m − 2 = 3.")]}
]);

REG(8,8,0,[
{id:"8.8.1",ad:"Eşitsizlikler",ac:"M.8.8.1: Bir bilinmeyenli birinci dereceden eşitsizlikleri çözer.",b:"ceb",
 k:[
 {b:"Eşitsizlik ve sayı doğrusu",m:["<b>x &lt; 3</b>: 3’ten küçük tüm sayılar (3 dahil değil → boş yuvarlak). <b>x ≥ 1</b>: 1 ve 1’den büyük sayılar (1 dahil → dolu yuvarlak).","Eşitsizlik çözerken denklem gibi işlem yapılır; fakat…"],k:"Yön: &lt; küçük, &gt; büyük; “=” dahil demektir.",g:()=>Vsayi({t:"x ≥ 1 ve x < 4",min:0,max:5,pts:[[1,"1 dahil","var(--su)"],[4,"4 hariç","var(--isaret)"]],ok:[1,4],h:92})},
 {b:"Negatifle çarpma/bölme",m:["Eşitsizliğin iki yanı <b>negatif bir sayıyla çarpılır ya da bölünürse yön değişir</b>. −3x ≥ 12 → x ≤ −4.","Toplama/çıkarmada yön değişmez: 2x − 3 &lt; 7 → 2x &lt; 10 → x &lt; 5."],k:"Negatife böl: işareti ters çevir.",g:()=>Vterazi({t:"2x − 3 < 7",l:"2x − 3",r:"7",tilt:-8})},
 {b:"Günlük hayat",m:["80 TL’nin 4 defter (4·12 = 48 TL) sonrası kalan 32 TL ile kalemler (5 TL) alınacak: 5x ≤ 32 → x ≤ 6,4. En çok <b>6 kalem</b> alınır."],k:"Sonucu tam sayıya yorumla.",g:()=>Vzincir({t:"Bütçe",a:[["80 − 48 = 32 TL","var(--su)"],["5x ≤ 32","var(--isaret)"],["x ≤ 6,4 → 6 kalem","var(--dogru)"]]})}],
 d:[{t:"esle",ad:"Eşitsizlik – çözüm",g:"Eşitsizliği çözümüyle eşleştir.",cift:[["2x − 3 < 7","x < 5"],["−3x ≥ 12","x ≤ −4"],["x + 4 > 9","x > 5"],["5 − 2x > 1","x < 2"]],w:"Negatifle çarpıp bölerken yön değiştir."},
  {t:"sinif",ad:"Doğru mu?",g:"Çözüm doğru mu?",kat:[{id:"d",ad:"Doğru",c:"var(--dogru)"},{id:"y",ad:"Yanlış",c:"var(--yanlis)"}],oge:[{t:"−2x < 8 ⇒ x < −4",k:"y",w:"Yön değişir: x > −4."},{t:"3x > 12 ⇒ x > 4",k:"d",w:"Pozitife bölünür."},{t:"−x ≤ 5 ⇒ x ≥ −5",k:"d",w:"−1 ile çarpınca yön döner."},{t:"x − 7 ≥ 1 ⇒ x ≥ 6",k:"y",w:"x ≥ 8."}]}],
 o:[
  Q("2x − 3 < 7 eşitsizliğinin çözümü aşağıdakilerden hangisidir?",["x < 5","x > 5","x < 2","x < 10"],"2x < 10 → x < 5."),
  Q("−3x ≥ 12 eşitsizliğinin çözümü aşağıdakilerden hangisidir?",["x ≤ −4","x ≥ −4","x ≤ 4","x ≥ 4"],"−3’e bölünürken yön değişir."),
  Q("3x + 1 > 10 eşitsizliğini sağlayan en küçük tam sayı kaçtır?",["4","3","2","10"],"x > 3 → en küçük tam sayı 4."),
  Q("Ali’nin 80 TL’si vardır. 12 TL’lik 4 defter aldıktan sonra kalan parayla tanesi 5 TL olan kalemlerden en çok kaç tane alabilir?",["6","7","5","8"],"80 − 48 = 32; 32/5 = 6,4 → 6.","Defterlerin fiyatı 12 TL, kalemlerin fiyatı 5 TL’dir."),
  Q("−2 < x ≤ 3 koşulunu sağlayan kaç tane tam sayı vardır?",["5","4","6","3"],"−1, 0, 1, 2, 3."),
  Q("5 − 2x > 1 eşitsizliğinin çözümü aşağıdakilerden hangisidir?",["x < 2","x > 2","x < −2","x > −2"],"−2x > −4 → x < 2.")]}
]);
