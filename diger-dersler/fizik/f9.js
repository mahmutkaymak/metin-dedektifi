"use strict";
/* FİZİK 9. SINIF · FİZ.9.x.y */
const ISIT=[["0","1","2","3","4","5"],[-20,0,0,50,100,100]];
const HZ=[["0","1","2","3","4"],[0,10,20,30,40]];

REG(9,1,8,[
{id:"9.1.1-2",ad:"Fizik Nedir? Alt Dalları",ac:"Fiziğin diğer disiplinlerle ilişkisini çıkarır; alt dallarını sınıflandırır.",b:"kav",
 k:[
 {b:"Fizik nedir?",m:["<b>Fizik</b>, madde, enerji ve aralarındaki etkileşimi inceleyen temel bilimdir. Kimya, biyoloji, matematik, coğrafya ve mühendislikle iç içedir: tıpta görüntüleme, biyolojide mikroskop, mühendislikte köprü hesabı fiziğe dayanır."],k:"Fizik: madde, enerji, etkileşim.",g:()=>Vunit("9-1")},
 {b:"Alt dallar",m:["<b>Mekanik</b> (hareket, kuvvet), <b>termodinamik</b> (ısı), <b>elektromanyetizma</b>, <b>optik</b> (ışık), <b>dalgalar</b>, <b>atom ve modern fizik</b>. Her dal farklı olayları inceler."],k:"Her dalın incelediği olay farklı.",g:()=>Vtablo({t:"Alt dallar ve konuları",lw:92,h:["İncelediği"],r:[["Mekanik","Hareket, kuvvet"],["Termodinamik","Isı, sıcaklık"],["Optik","Işık, ayna, mercek"],["Elektromanyetizma","Yük, akım, alan"],["Modern fizik","Atom, çekirdek"]]})}],
 d:[{t:"esle",ad:"Olay–dal",g:"Olayı, incelendiği dalla eşleştir.",cift:[["Arabanın frenlemesi","Mekanik"],["Aynada görüntü","Optik"],["Buzun erimesi","Termodinamik"],["Lambanın yanması","Elektromanyetizma"]],w:"Her olay bir dalın konusudur."}],
 o:[{q:"Hareket ve kuvveti inceleyen dal hangisidir?",o:["Mekanik","Optik","Termodinamik","Akustik"],w:"Mekanik."},
    {q:"Işığın davranışını inceleyen dal hangisidir?",o:["Optik","Mekanik","Termodinamik","Elektrik"],w:"Optik."}]},

{id:"9.1.3-4",ad:"Bilim İnsanları ve Kariyer",ac:"Fiziğe katkı sağlayan bilim insanlarını ve fizikle ilgili meslekleri inceler.",b:"sor",
 k:[
 {b:"Bilim insanları",m:["<b>Galileo</b> deneyi bilimin merkezine koydu, <b>Newton</b> hareket ve kütle çekim yasalarını açıkladı, <b>Einstein</b> görelilik kuramını geliştirdi. Türk bilim insanlarından <b>Cahit Arf</b>, <b>Feza Gürsey</b> ve <b>Aziz Sancar</b> gibi isimler dünya bilimine katkı yaptı."],k:"Her çağ yeni bir adım ekler.",g:()=>Vseri({t:"Fizikte dönüm noktaları",ev:[["1600'ler","Galileo","var(--gun)"],["1687","Newton","var(--su)"],["1905","Einstein","var(--isaret)"]],h:130})},
 {b:"Kariyer",m:["Fizik bilgisi <b>mühendislik</b> (makine, elektrik, uzay), <b>tıbbi görüntüleme</b>, <b>enerji</b>, <b>yazılım ve veri bilimi</b>, <b>havacılık</b> ve <b>araştırma</b> alanlarında kullanılır. Üniversite, TÜBİTAK, TÜİK ve sanayi laboratuvarları fizikçi çalıştırır."],k:"Fizik çok kapılı bir meslek yoludur.",g:()=>Vgraph({t:"Fizik → meslekler",h:120,n:[{id:"f",x:150,y:60,w:60,t:"Fizik",f:"color-mix(in srgb,var(--su) 28%,var(--kart))"},{id:"a",x:50,y:20,w:70,t:"Mühendislik"},{id:"b",x:250,y:20,w:70,t:"Tıp teknolojisi"},{id:"c",x:50,y:100,w:70,t:"Enerji"},{id:"d",x:250,y:100,w:70,t:"Uzay, havacılık"}],e:[["f","a"],["f","b"],["f","c"],["f","d"]]})}],
 d:[{t:"esle",ad:"Bilim insanı–katkı",g:"Bilim insanını katkısıyla eşleştir.",cift:[["Galileo","Deneysel yöntem, gözlem"],["Newton","Hareket yasaları"],["Einstein","Görelilik kuramı"],["Aziz Sancar","DNA onarımı çalışmaları"]],w:"Bilim birikerek ilerler."}],
 o:[{q:"Hareket yasalarını formüle eden bilim insanı kimdir?",o:["Newton","Galileo","Einstein","Pasteur"],w:"Newton."},
    {q:"Hangisi fizik bilgisinin kullanıldığı alandır?",o:["Tıbbi görüntüleme","Yalnız şiir","Yalnız tarih","Hiçbiri"],w:"Röntgen, MR."}]}
]);

REG(9,2,24,[
{id:"9.2.1",ad:"Büyüklükler ve Birimler",ac:"SI birim sisteminde temel ve türetilmiş büyüklükleri sınıflandırır.",b:"kav",
 k:[
 {b:"Temel büyüklükler",m:["<b>SI</b> uluslararası birim sistemidir. Temel büyüklükler: <b>uzunluk (m)</b>, <b>kütle (kg)</b>, <b>zaman (s)</b>, <b>sıcaklık (K)</b>, <b>elektrik akımı (A)</b>, <b>madde miktarı (mol)</b>, <b>ışık şiddeti (cd)</b>."],k:"7 temel büyüklük.",g:()=>Vtablo({t:"Temel büyüklükler",lw:92,h:["Birim"],r:[["Uzunluk","metre (m)"],["Kütle","kilogram (kg)"],["Zaman","saniye (s)"],["Sıcaklık","kelvin (K)"],["Akım","amper (A)"]]})},
 {b:"Türetilmiş büyüklükler",m:["Temel büyüklüklerden türetilir: <b>hız</b> (m/s), <b>kuvvet</b> (N = kg·m/s²), <b>enerji</b> (J), <b>basınç</b> (Pa), <b>alan</b> (m²), <b>hacim</b> (m³), <b>yoğunluk</b> (kg/m³)."],k:"Türetilmiş = temel büyüklüklerin birleşimi.",g:()=>Vikili(["uzunluk","kütle","zaman","sıcaklık"],["hız","kuvvet","enerji","basınç"],"TEMEL","TÜRETİLMİŞ")}],
 d:[{t:"sinif",ad:"Temel mi türetilmiş mi?",g:"Büyüklük <b>temel</b> mi <b>türetilmiş</b> mi?",kat:[{id:"t",ad:"Temel",c:"var(--su)"},{id:"d",ad:"Türetilmiş",c:"var(--gun)"}],oge:[{t:"Kütle",k:"t",w:"Temel."},{t:"Hız",k:"d",w:"Uzunluk/zaman."},{t:"Zaman",k:"t",w:"Temel."},{t:"Kuvvet",k:"d",w:"kg·m/s²."},{t:"Hacim",k:"d",w:"Uzunluğun küpü."}]}],
 o:[{q:"Kütlenin SI birimi nedir?",o:["kg","g","N","m"],w:"Kilogram."},
    {q:"Hangisi türetilmiş büyüklüktür?",o:["Hız","Kütle","Zaman","Uzunluk"],w:"Hız."}]},

{id:"9.2.2-3",ad:"Skaler ve Vektörel Büyüklükler",ac:"Skaler ve vektörel büyüklükleri karşılaştırır; aynı doğrultudaki vektörlerin yön ve büyüklüğünü çıkarır.",b:"kav",
 k:[
 {b:"Skaler ve vektör",m:["<b>Skaler</b> büyüklükte yalnızca <b>sayı ve birim</b> yeter: kütle, zaman, sıcaklık, hız büyüklüğü (sürat). <b>Vektörel</b> büyüklükte <b>yön de</b> gerekir: kuvvet, yer değiştirme, hız, ivme. Vektör ok ile gösterilir; okun uzunluğu büyüklüğü verir."],k:"Yön gerekiyorsa vektör.",g:()=>Vikili(["kütle","zaman","sıcaklık","yol","sürat"],["kuvvet","yer değiştirme","hız","ivme"],"SKALER","VEKTÖREL")},
 {b:"Aynı doğrultuda",m:["Aynı yönlü vektörler <b>toplanır</b>, zıt yönlüler <b>çıkarılır</b>. Sağa 5 N ve sağa 3 N → bileşke 8 N sağa. Sağa 5 N ve sola 3 N → bileşke 2 N sağa (büyük olan yönünde)."],k:"Aynı yön: topla. Zıt yön: çıkar.",g:()=>Vscd({t:"Zıt yönlü iki kuvvet",f:[{y:"sağ",t:"5 N",c:"var(--su)",l:1.1},{y:"sol",t:"3 N",c:"var(--isaret)",l:.7}]})}],
 d:[{t:"sinif",ad:"Skaler mi vektör mü?",g:"Büyüklük <b>skaler</b> mi <b>vektörel</b> mi?",kat:[{id:"s",ad:"Skaler",c:"var(--su)"},{id:"v",ad:"Vektörel",c:"var(--isaret)"}],oge:[{t:"Kütle",k:"s",w:"Yönü yok."},{t:"Kuvvet",k:"v",w:"Yönü var."},{t:"Sıcaklık",k:"s",w:"Yönü yok."},{t:"Yer değiştirme",k:"v",w:"Başlangıçtan sona yönlü."},{t:"İvme",k:"v",w:"Yönlüdür."}]},
  {t:"mc",ad:"Bileşke kuvvet",g:"Hesapla.",q:[{q:"Bir cisme sağa 8 N ve sola 5 N kuvvet uygulanırsa bileşke nedir?",o:["3 N sağa","13 N sağa","3 N sola","0 N"],w:"8−5=3, büyük olan yönde."},{q:"Aynı yöndeki 4 N ve 6 N kuvvetin bileşkesi kaçtır?",o:["10 N","2 N","24 N","5 N"],w:"Toplanır."}]}],
 o:[{q:"Hangisi vektörel büyüklüktür?",o:["Kuvvet","Kütle","Zaman","Sıcaklık"],w:"Yönü vardır."},
    {q:"Zıt yönlü 7 N ve 2 N kuvvetin bileşkesi kaç N'dur?",o:["5","9","14","0"],w:"7−2."}]},

{id:"9.2.4",ad:"Vektör Toplama ve Bileşenler",ac:"Vektörlerin uç uca ve paralelkenar yöntemiyle toplanmasını ve bileşenlerine ayrılmasını çıkarır.",b:"har",
 k:[
 {b:"Uç uca ekleme",m:["Vektörü kaymadan taşıyabiliriz. <b>Uç uca</b> yönteminde birincinin ucuna ikincinin başı konur; <b>bileşke</b> ilkin başından sonuncunun ucuna çizilen vektördür."],k:"Başlangıçtan son uca: bileşke.",g:()=>Vvektor({t:"Uç uca ekleme",v:[[3,1,"var(--su)","A"],[1,2,"var(--gun)","B"]],r:"R"})},
 {b:"Paralelkenar",m:["Vektörlerin başlangıçları <b>aynı noktaya</b> getirilir; paralelkenar tamamlanır; <b>köşegen</b> bileşkedir. Sonuç aynıdır."],k:"Paralelkenarın köşegeni bileşkedir.",g:()=>Vvektor({t:"Paralelkenar yöntemi",mod:"par",v:[[3,1,"var(--su)","A"],[1,2,"var(--gun)","B"]],r:"R"})},
 {b:"Bileşenlere ayırma",m:["Bir vektör, birbirine dik <b>x</b> ve <b>y</b> bileşenlerine ayrılabilir. Açı θ ise: <b>Fₓ = F·cosθ</b>, <b>F_y = F·sinθ</b>. Eğik atış ve eğik düzlemde bu ayırma çok işe yarar."],k:"cos yatay, sin düşey.",g:()=>Vvektor({t:"Bileşenlere ayırma",v:[[3,0,"var(--su)","Fx"],[0,2,"var(--gun)","F_y"]],r:"F"})}],
 d:[{t:"sirala",ad:"Paralelkenar yöntemi",g:"Adımları sırala.",adim:["Vektörlerin başlangıcını aynı noktaya getir","Paralelkenarı tamamla","Köşegeni çiz","Köşegen bileşkedir"],w:"Köşegen bileşke."},
  {t:"mc",ad:"Bileşen",g:"Bileşenleri bul.",q:[{q:"10 N'luk kuvvet yatayla 30° yapıyor. Düşey bileşeni kaç N'dur? (sin30° = 0,5)",o:["5","10","8,7","0"],w:"10·0,5 = 5."},{q:"Dik iki vektör 3 N ve 4 N ise bileşke kaç N'dur?",o:["5","7","1","12"],w:"3-4-5 üçgeni."}]}],
 o:[{q:"Uç uca yöntemde bileşke vektör nereden nereye çizilir?",o:["İlkin başından sonun ucuna","Sonun başından ilkin ucuna","Yalnız ilkin ucuna","Rastgele"],w:"Başlangıçtan son uca."},
    {q:"F vektörünün yatay bileşeni nasıl bulunur?",o:["F·cosθ","F·sinθ","F+θ","F/θ"],w:"Yatay: cos."}]},

{id:"9.2.5",ad:"Doğanın Temel Kuvvetleri",ac:"Doğadaki temel kuvvetleri karşılaştırır.",b:"kav",
 k:[
 {b:"Dört temel kuvvet",m:["<b>Kütle çekim:</b> kütleli cisimler arasında, uzun menzilli, çok zayıf; gezegenleri ve yağmuru yönetir. <b>Elektromanyetik:</b> yüklü cisimler arasında; atom, ışık, elektrik. <b>Güçlü nükleer:</b> çekirdeği bir arada tutar, çok güçlü, kısa menzilli. <b>Zayıf nükleer:</b> radyoaktif bozunmada etkili, kısa menzilli."],k:"Dört kuvvetle her şey açıklanır.",g:()=>Vtablo({t:"Temel kuvvetler",lw:84,h:["Etki","Menzil"],r:[["Kütle çekim","Kütleler","Uzun"],["Elektromanyetik","Yükler","Uzun"],["Güçlü nükleer","Çekirdek","Çok kısa"],["Zayıf nükleer","Bozunma","Çok kısa"]]})}],
 d:[{t:"esle",ad:"Kuvvet–etki",g:"Kuvveti etki alanıyla eşleştir.",cift:[["Kütle çekim","Gezegenlerin yörüngesi"],["Elektromanyetik","Atomdaki elektron-çekirdek bağı"],["Güçlü nükleer","Çekirdekte protonları bir arada tutma"],["Zayıf nükleer","Radyoaktif bozunma"]],w:"Her kuvvetin alanı farklı."}],
 o:[{q:"Çekirdekteki protonları bir arada tutan kuvvet hangisidir?",o:["Güçlü nükleer","Kütle çekim","Elektromanyetik","Sürtünme"],w:"Güçlü nükleer."},
    {q:"Gezegenlerin Güneş etrafında dolanmasını sağlayan kuvvet hangisidir?",o:["Kütle çekim","Zayıf nükleer","Güçlü nükleer","Manyetik"],w:"Kütle çekim."}]},

{id:"9.2.6-7",ad:"Hareket Kavramları ve Türleri",ac:"Temel hareket kavramlarının tanımlarını çıkarır; hareketleri özelliklerine göre sınıflandırır.",b:"gra",
 k:[
 {b:"Yol, yer değiştirme, hız",m:["<b>Yol</b> hareketlinin aldığı toplam uzunluktur (skaler). <b>Yer değiştirme</b> başlangıç ile son nokta arasındaki yönlü uzaklıktır (vektör). <b>Sürat</b> = yol/süre, <b>hız</b> = yer değiştirme/süre. 4 km gidip aynı yoldan dönersen yol 8 km, yer değiştirme 0."],k:"Yol skaler, yer değiştirme vektör.",g:()=>Vgraph({t:"Gidiş-dönüş",h:100,n:[{id:"a",x:40,y:50,w:56,t:"Ev"},{id:"b",x:150,y:50,w:80,t:"Okul (4 km)"},{id:"c",x:260,y:50,w:56,t:"Ev"}],e:[["a","b"],["b","c"]]})},
 {b:"Hareket türleri",m:["<b>Sabit hızlı</b> (düzgün doğrusal), <b>ivmeli</b> (hızı değişen), <b>dairesel</b> (çembersel yörünge), <b>eğik atış</b> gibi hareketler yörüngeye ve hıza göre sınıflanır. Hızı sabit olan cismin ivmesi sıfırdır."],k:"Hız değişiyorsa ivme vardır.",g:()=>Vline({t:"Konum-zaman (sabit hız, örnek)",x:HZ[0],s:[{n:"x (m)",v:HZ[1],c:"var(--su)"}],min:0,max:45,u:""})}],
 d:[{t:"mc",ad:"Grafik oku",g:"Grafiğe göre cevapla.",q:[{q:"Grafikte cismin sabit hızı kaç m/s'dir?",o:["10","40","4","0"],w:"Her saniyede 10 m: sabit hız.",v:()=>Vline({t:"Konum-zaman (sabit hız, örnek)",x:HZ[0],s:[{n:"x (m)",v:HZ[1],c:"var(--su)"}],min:0,max:45,u:""})},{q:"10 m kuzeye, sonra 10 m güneye giden bir kişinin yer değiştirmesi kaçtır?",o:["0 m","20 m","10 m","5 m"],w:"Başlangıca döndü."}]},
  {t:"sinif",ad:"Hareket türü",g:"Hareketi sınıflandır.",kat:[{id:"s",ad:"Sabit hızlı",c:"var(--su)"},{id:"i",ad:"İvmeli",c:"var(--isaret)"}],oge:[{t:"Düz yolda sabit 20 m/s giden araç",k:"s",w:"Hız değişmiyor."},{t:"Kalkışta hızlanan uçak",k:"i",w:"Hız artıyor."},{t:"Frenleyen otomobil",k:"i",w:"Hız azalıyor."},{t:"Yürüyen merdiven",k:"s",w:"Sabit hız."}]}],
 o:[{q:"Yer değiştirme için hangisi doğrudur?",o:["Başlangıç-son nokta arasındaki yönlü uzaklık","Toplam yol","Sürat","Süre"],w:"Vektördür."},
    {q:"Sabit hızlı harekette ivme kaçtır?",o:["0","Hıza eşit","Sonsuz","Değişken"],w:"Hız değişmiyor."}]}
]);

REG(9,3,18,[
{id:"9.3.1-2",ad:"Basınç ve Sıvı Basıncı",ac:"Basınç ve durgun sıvılarda basınç hakkında bilimsel çıkarım yapar.",b:"deg",
 k:[
 {b:"Basınç",m:["<b>Basınç</b>, birim yüzeye dik etki eden kuvvettir: <b>P = F / A</b>. Birimi pascal (Pa). Aynı kuvvet küçük yüzeye uygulanırsa basınç büyür; bu yüzden bıçak keskin, kar ayakkabısı geniştir."],k:"Yüzey küçüldükçe basınç artar.",g:()=>Vbar({t:"Aynı kuvvet, farklı yüzey (örnek)",d:[["Geniş yüzey",2,"var(--su)"],["Orta yüzey",5,"var(--gun)"],["Sivri uç",20,"var(--isaret)"]],max:22})},
 {b:"Sıvı basıncı",m:["Durgun sıvıda basınç <b>derinlikle</b> artar: <b>P = h·d·g</b> (h derinlik, d yoğunluk). Aynı derinlikte her yöne eşittir. Kabın şekline ve sıvı miktarına bağlı değildir."],k:"Derine indikçe basınç artar.",g:()=>Vsivi({})}],
 d:[{t:"mc",ad:"Hesap ve yorum",g:"Cevapla.",q:[{q:"20 N'luk kuvvet 2 m² yüzeye dik etki ederse basınç kaç Pa'dır?",o:["10","40","22","0,1"],w:"20/2."},{q:"Baraj duvarı neden alta doğru kalınlaşır?",o:["Derinlikte basınç artar","Su akar","Sıcaklık artar","Hava azalır"],w:"Derinde basınç büyük."}]},
  {t:"sinif",ad:"Basıncı artıran mı azaltan mı?",g:"Yüzeyi değiştirmek basıncı nasıl etkiler?",kat:[{id:"a",ad:"Basıncı artırır",c:"var(--isaret)"},{id:"z",ad:"Basıncı azaltır",c:"var(--su)"}],oge:[{t:"Bıçağı bileyerek yüzeyi küçültmek",k:"a",w:"Alan küçülür."},{t:"Kar ayakkabısı giymek",k:"z",w:"Alan büyür."},{t:"Çivi ucunu sivri yapmak",k:"a",w:"Alan küçülür."},{t:"Tankın paletlerini genişletmek",k:"z",w:"Alan büyür."}]}],
 o:[{q:"Basıncın formülü hangisidir?",o:["P = F/A","P = F·A","P = A/F","P = m·g"],w:"Kuvvet / yüzey."},
    {q:"Sıvı basıncı neye bağlı değildir?",o:["Kabın şekli","Derinlik","Sıvının yoğunluğu","Yerçekimi"],w:"Şekle bağlı değildir."}]},

{id:"9.3.3-4",ad:"Günlük Hayatta Basınç ve Açık Hava Basıncı",ac:"Sıvı basıncının günlük kullanımlarını araştırır; açık hava basıncı hakkında çıkarım yapar.",b:"sor",
 k:[
 {b:"Sıvı basıncı uygulamaları",m:["<b>Su kuleleri</b> yüksekte durur; musluğa basınç yükseklik farkıyla gelir. <b>Hidrolik fren ve kriko</b> sıvının basıncı her yöne ilettiği ilkesini (Pascal) kullanır. Dalgıç elbisesi derinde artan basınca dayanmak için tasarlanır."],k:"Pascal: basınç sıvıda her yöne iletilir.",g:()=>Vgraph({t:"Hidrolik sistem",h:100,n:[{id:"a",x:50,y:50,w:70,t:"Küçük piston"},{id:"b",x:150,y:50,w:70,t:"Sıvı (basınç eşit)"},{id:"c",x:250,y:50,w:70,t:"Büyük piston"}],e:[["a","b"],["b","c"]]})},
 {b:"Açık hava basıncı",m:["Atmosfer, ağırlığıyla yeryüzüne basınç uygular. Deniz seviyesinde yaklaşık <b>1 atm ≈ 76 cmHg ≈ 100 000 Pa</b>'dır. <b>Yükseldikçe azalır</b>; bu yüzden dağda kulak tıkanır, su daha düşük sıcaklıkta kaynar. <b>Torricelli</b> deneyi bunu cıva ile gösterdi."],k:"Yükseklik arttıkça basınç azalır.",g:()=>Vline({t:"Yükseklik ve basınç (yaklaşık)",x:["0","1","2","3","4","5"],s:[{n:"kPa",v:[101,90,80,70,62,54],c:"var(--su)"}],min:40,max:110,u:""})}],
 d:[{t:"mc",ad:"Grafik yorumu",g:"Grafiğe göre cevapla. "+DENEME_NOT,q:[{q:"Grafiğe göre yükseklik arttıkça açık hava basıncı nasıl değişir?",o:["Azalır","Artar","Sabit kalır","Önce artar sonra azalır"],w:"Seyrelen hava az basınç yapar.",v:()=>Vline({t:"Yükseklik ve basınç (yaklaşık)",x:["0","1","2","3","4","5"],s:[{n:"kPa",v:[101,90,80,70,62,54],c:"var(--su)"}],min:40,max:110,u:""})}]},
  {t:"esle",ad:"Uygulama–ilke",g:"Uygulamayı ilkesiyle eşleştir.",cift:[["Hidrolik kriko","Pascal ilkesi"],["Barometre","Açık hava basıncı"],["Su kulesi","Yükseklik farkı, sıvı basıncı"],["Vantuz","Dışarıdaki hava basıncı"]],w:"Basınç birçok araçta kullanılır."}],
 o:[{q:"Deniz seviyesinde açık hava basıncı yaklaşık kaç cmHg'dir?",o:["76","10","100","760"],w:"76 cmHg."},
    {q:"Torricelli deneyinde hangi sıvı kullanılmıştır?",o:["Cıva","Su","Zeytinyağı","Alkol"],w:"Cıva."}]},

{id:"9.3.5-6",ad:"Kaldırma Kuvveti",ac:"Kaldırma kuvvetini etkileyen değişkenleri inceler; kaldırma kuvveti ile taşan sıvının ağırlığı arasındaki ilişkiyi çıkarır.",b:"mek",
 k:[
 {b:"Kaldırma nedir?",m:["Sıvıya batan cisme sıvı, <b>yukarı yönlü</b> bir kuvvet uygular: <b>kaldırma kuvveti</b>. Alt yüzeye gelen basınç üst yüzeyden büyük olduğundan oluşur."],k:"Alt yüzde basınç daha büyük.",g:()=>Vkaldirma()},
 {b:"Arşimet ilkesi",m:["Kaldırma kuvveti, cismin <b>taşırdığı sıvının ağırlığına</b> eşittir: <b>F = ρ·g·V</b>. ρ sıvının yoğunluğu, V <b>batan hacimdir</b>. Cismin yoğunluğu sıvıdan küçükse yüzer, büyükse batar."],k:"Taşan sıvının ağırlığı kadar kaldırma.",g:()=>Vbar({t:"Sıvı yoğunluğu ve kaldırma (örnek, N)",d:[["Zeytinyağı",8,"var(--gun)"],["Su",10,"var(--su)"],["Tuzlu su",12,"var(--yes)"]],max:14})}],
 d:[{t:"mc",ad:"Deney tasarla",g:"Deneyi yorumla.",q:[{q:"Kaldırma kuvvetinin sıvı yoğunluğuna bağlı olduğunu göstermek için hangi değişken sabit tutulmalıdır?",o:["Batan hacim","Sıvı rengi","Kabın şekli","Oda sıcaklığı"],w:"Yalnız yoğunluk değişmeli."},{q:"Yoğunluğu suyun yoğunluğundan küçük cisim suda ne yapar?",o:["Yüzer","Batar","Çözünür","Erir"],w:"Daha az yoğun."}]},
  {t:"sinif",ad:"Yüzer mi batar mı?",g:"Cisim suda <b>yüzer</b> mi <b>batar</b> mı?",kat:[{id:"y",ad:"Yüzer",c:"var(--su)"},{id:"b",ad:"Batar",c:"var(--isaret)"}],oge:[{t:"Tahta",k:"y",w:"Suyun yoğunluğundan az."},{t:"Demir çivi",k:"b",w:"Çok yoğun."},{t:"Buz",k:"y",w:"Yaklaşık 0,92 g/cm³."},{t:"Taş",k:"b",w:"Çok yoğun."}]}],
 o:[{q:"Arşimet ilkesine göre kaldırma kuvveti neye eşittir?",o:["Taşan sıvının ağırlığına","Cismin kütlesine","Cismin hacmine","Sıvının sıcaklığına"],w:"Taşan sıvının ağırlığı."},
    {q:"Kaldırma kuvveti hangi yöndedir?",o:["Yukarı","Aşağı","Yana","Yok"],w:"Yukarı."}]},

{id:"9.3.7",ad:"Akışkanlarda Hız ve Basınç (Bernoulli)",ac:"Akışkanın hızı, boru kesiti ve basınç ilişkisini çıkarır.",b:"deg",
 k:[
 {b:"Hız arttıkça basınç azalır",m:["Borunun kesiti daralınca akışkan <b>hızlanır</b> (süreklilik); hızlandığı yerde <b>basınç azalır</b>. Bu <b>Bernoulli ilkesidir</b>."],k:"Hızlı akış, düşük basınç.",g:()=>Vbernoulli()},
 {b:"Günlük hayat",m:["Uçak kanadı üstten hızlı hava geçirir; alt yüzde basınç daha yüksek olur, kanat yukarı itilir. Püskürtgeç, bacadaki çekiş ve yan yana giden iki geminin birbirine çekilmesi de aynı ilkeyle açıklanır."],k:"Kanat, bacalar, püskürtgeç.",g:()=>Vtoon({a:"İki kâğıdın arasına üflersem neden yaklaşıyorlar?",b:"Arada hava hızlanır, basınç düşer; dışarıdaki basınç kâğıtları iter.",al:"Bernoulli"})}],
 d:[{t:"sinif",ad:"Hız ve basınç",g:"Bölgede <b>hız büyük</b> mü <b>basınç büyük</b> mü?",kat:[{id:"h",ad:"Hız büyük",c:"var(--su)"},{id:"b",ad:"Basınç büyük",c:"var(--isaret)"}],oge:[{t:"Borunun dar bölümü",k:"h",w:"Süreklilik."},{t:"Borunun geniş bölümü",k:"b",w:"Yavaş akış."},{t:"Uçak kanadının üst yüzeyi",k:"h",w:"Hava hızlanır."},{t:"Uçak kanadının alt yüzeyi",k:"b",w:"Daha yavaş hava."}]}],
 o:[{q:"Bernoulli ilkesine göre akışkanın hızı arttığı yerde basınç nasıl değişir?",o:["Azalır","Artar","Değişmez","Sıfırlanır"],w:"Ters ilişki."},
    {q:"Boru daralınca akışkanın hızı ne olur?",o:["Artar","Azalır","Değişmez","Durur"],w:"Debi sabit."}]}
]);

REG(9,4,18,[
{id:"9.4.1",ad:"İç Enerji, Isı, Sıcaklık",ac:"İç enerji, ısı ve sıcaklık arasındaki ilişkiyi çıkarır.",b:"kav",
 k:[
 {b:"Üç kavram",m:["<b>Sıcaklık</b>, taneciklerin <b>ortalama kinetik enerjisinin</b> ölçüsüdür. <b>İç enerji</b>, tüm taneciklerin enerjileri toplamıdır; madde miktarına da bağlıdır. <b>Isı</b>, sıcaklık farkı nedeniyle aktarılan enerjidir; sıcaktan soğuğa akar."],k:"Isı akar; sıcaklık ölçülür.",g:()=>Vikili(["ortalama kinetik enerji","K, °C","termometre"],["aktarılan enerji","J, kalori","sıcaktan soğuğa"],"SICAKLIK","ISI")},
 {b:"Karşılaştır",m:["Kocaman bir kaza 90 °C'de, küçük bir bardak da 90 °C'de olsa <b>sıcaklıkları aynıdır</b>, ama kazanın <b>iç enerjisi ve verebileceği ısı</b> çok büyüktür."],k:"Aynı sıcaklık ≠ aynı ısı.",g:()=>Vbar({t:"Aynı sıcaklıkta iç enerji (örnek)",d:[["Bardak",1,"var(--su)"],["Kazan",40,"var(--isaret)"]],max:44})}],
 d:[{t:"sinif",ad:"Isı mı sıcaklık mı?",g:"İfade <b>ısı</b> mı <b>sıcaklık</b> mı anlatıyor?",kat:[{id:"i",ad:"Isı",c:"var(--isaret)"},{id:"s",ad:"Sıcaklık",c:"var(--su)"}],oge:[{t:"Sıcak çaydan soğuk bardağa geçen enerji",k:"i",w:"Aktarılan enerji."},{t:"Termometrenin gösterdiği 37 °C",k:"s",w:"Ölçülen değer."},{t:"Joule cinsinden verilen enerji",k:"i",w:"Isı enerji birimidir."},{t:"Taneciklerin ortalama hızı",k:"s",w:"Kinetik enerji ölçüsü."}]}],
 o:[{q:"Isı hangi yönde akar?",o:["Sıcaktan soğuğa","Soğuktan sıcağa","Her iki yönde sabit","Akmaz"],w:"Sıcak → soğuk."},
    {q:"Sıcaklık neyin ölçüsüdür?",o:["Ortalama kinetik enerji","Kütle","Hacim","Basınç"],w:"Tanecik hareketi."}]},

{id:"9.4.2",ad:"Isı, Özısı, Isı Sığası",ac:"Isı, özısı, ısı sığası ve sıcaklık farkı arasındaki matematiksel modeli çıkarır.",b:"gra",
 k:[
 {b:"Q = m·c·ΔT",m:["Bir maddenin sıcaklığını değiştirmek için gereken ısı: <b>Q = m · c · ΔT</b>. <b>Özısı (c)</b>, 1 kg maddenin sıcaklığını 1 °C artırmak için gereken ısıdır. Suyun özısısı büyüktür (4200 J/kg·°C); bu yüzden geç ısınır, geç soğur."],k:"Özısı büyükse geç ısınır.",g:()=>Vtablo({t:"Özısı (yaklaşık, J/kg·°C)",lw:78,h:["c"],r:[["Su","4200"],["Buz","2100"],["Alüminyum","900"],["Demir","450"],["Bakır","390"]]})},
 {b:"Isı sığası",m:["<b>Isı sığası C = m·c</b>: tüm cismin sıcaklığını 1 °C artırmak için gereken ısıdır. Kütle büyükse sığa da büyüktür. <b>Q = C · ΔT</b>."],k:"Sığa: tüm cisim, özısı: 1 kg.",g:()=>Vgraph({t:"Bağıntılar",h:100,n:[{id:"c",x:60,y:50,w:70,t:"C = m·c"},{id:"q",x:220,y:50,w:140,t:"Q = C·ΔT = m·c·ΔT"}],e:[["c","q"]]})}],
 d:[{t:"mc",ad:"Hesap",g:"İşlem yap.",q:[{q:"2 kg suyun sıcaklığı 10 °C artırılırsa gereken ısı kaç J'dür? (c = 4200)",o:["84 000","8 400","420","42 000"],w:"2·4200·10."},{q:"Aynı ısı verilen eşit kütleli su ve demirden hangisi daha çok ısınır?",o:["Demir","Su","İkisi eşit","Hiçbiri"],w:"Özısısı küçük olan."}]},
  {t:"sirala",ad:"Isınma",g:"Hangisi daha hızlı ısınır? <b>En hızlıdan yavaşa</b> sırala (özısı küçük olan hızlı ısınır).",adim:["Bakır","Demir","Alüminyum","Su"],w:"Özısı küçüldükçe hızlı ısınır."}],
 o:[{q:"Q = m·c·ΔT bağıntısında c neyi gösterir?",o:["Özısı","Hız","Basınç","Yoğunluk"],w:"Özısı."},
    {q:"Özısısı en büyük olan madde hangisidir?",o:["Su","Demir","Bakır","Alüminyum"],w:"Su."}]},

{id:"9.4.3",ad:"Hâl Değişimi",ac:"Saf bir maddenin hâl değişimi için gereken ısıyı etkileyen değişkenler hakkında çıkarım yapar.",b:"gra",
 k:[
 {b:"Isınma grafiği",m:["Buz ısıtılınca önce sıcaklığı artar, <b>erirken sıcaklık sabit kalır</b> (düz kısım), sonra su ısınır, <b>kaynarken yine sabit kalır</b>. Bu sırada verilen ısı sıcaklığı değil <b>hâli değiştirir</b>. Grafik örnek değerlerdir."],k:"Hâl değişirken sıcaklık sabit.",g:()=>Vline({t:"Buzun ısıtılması (örnek)",x:ISIT[0],s:[{n:"°C",v:ISIT[1],c:"var(--isaret)"}],min:-30,max:110,u:""})},
 {b:"Gizli ısı",m:["Erime ve buharlaşma için gereken ısı <b>Q = m·L</b>. L maddeye özgü <b>gizli ısıdır</b>. Kütle arttıkça gereken ısı artar. Suyun erime ısısı yaklaşık 334 kJ/kg, buharlaşma ısısı yaklaşık 2260 kJ/kg."],k:"Q = m·L.",g:()=>Vbar({t:"Gizli ısı (kJ/kg, yaklaşık)",d:[["Erime",334,"var(--su)"],["Buharlaşma",2260,"var(--isaret)"]],max:2500})}],
 d:[{t:"mc",ad:"Grafik yorumu",g:"Grafiğe göre cevapla. "+DENEME_NOT,q:[{q:"Grafikte sıcaklığın 0 °C'de sabit kaldığı aralıkta ne olur?",o:["Buz erir","Su kaynar","Su donar sonra buharlaşır","Hiçbir şey"],w:"Erime.",v:()=>Vline({t:"Buzun ısıtılması (örnek)",x:ISIT[0],s:[{n:"°C",v:ISIT[1],c:"var(--isaret)"}],min:-30,max:110,u:""})},{q:"Kaynama sırasında ısı enerjisi nereye harcanır?",o:["Hâl değişimine","Sıcaklık artışına","Kaybolur","Basınca"],w:"Gizli ısı."}]}],
 o:[{q:"Saf maddenin hâl değişimi sırasında sıcaklık nasıl değişir?",o:["Sabit kalır","Artar","Azalır","Dalgalanır"],w:"Sabit."},
    {q:"Hâl değişimi için gereken ısı hangi bağıntıyla bulunur?",o:["Q = m·L","Q = m·c·ΔT","P = F/A","V = I·R"],w:"Gizli ısı."}]},

{id:"9.4.4-6",ad:"Isıl Denge ve Isı Aktarımı",ac:"Isıl dengeyi gözlemler; ısı aktarım yollarını sınıflandırır; katılarda iletim hızını etkileyen etkenleri yorumlar.",b:"mek",
 k:[
 {b:"Isıl denge",m:["Sıcaklıkları farklı iki madde temas ederse ısı <b>sıcaktan soğuğa</b> akar. Sıcaklıklar eşitlenince <b>ısıl denge</b> kurulur ve net ısı akışı durur. Karışımın denge sıcaklığı iki maddenin özısı ve kütlesine bağlıdır."],k:"Denge: sıcaklıklar eşit.",g:()=>Vline({t:"Denge sıcaklığı (örnek)",x:["0","1","2","3","4"],s:[{n:"Sıcak",v:[80,65,55,50,50],c:"var(--isaret)"},{n:"Soğuk",v:[20,35,45,50,50],c:"var(--su)"}],min:10,max:90,u:""})},
 {b:"Isı aktarım yolları",m:["<b>İletim:</b> katılarda tanecik teması (kaşığın ısınması). <b>Konveksiyon (taşınım):</b> sıvı ve gazlarda akımla (kaloriferli oda). <b>Işıma:</b> boşlukta da olur (Güneş'in ısıtması). Metaller iyi iletir, yalıtkanlar (tahta, strafor) kötü iletir."],k:"İletim, konveksiyon, ışıma.",g:()=>Visitrans()},
 {b:"İletim hızı",m:["Katıda iletim hızı <b>kesit alanı</b> ve <b>sıcaklık farkı</b> arttıkça artar, <b>uzunluk</b> arttıkça azalır; maddenin cinsi de önemlidir. Bu yüzden mutfak kapları metal, tutacakları plastiktir."],k:"Kalın, kısa ve metal iyi iletir.",g:()=>Vbar({t:"Isıl iletkenlik (yaklaşık, W/m·K)",d:[["Bakır",400,"var(--isaret)"],["Alüminyum",240,"var(--gun)"],["Demir",80,"var(--su)"],["Tahta",0.2,"var(--yes)"]],max:450})}],
 d:[{t:"sinif",ad:"Aktarım yolu",g:"Olay hangi yolla ısı aktarımıdır?",kat:[{id:"i",ad:"İletim",c:"var(--isaret)"},{id:"k",ad:"Konveksiyon",c:"var(--su)"},{id:"s",ad:"Işıma",c:"var(--gun)"}],oge:[{t:"Çaydanlık kulpunun ısınması",k:"i",w:"Katıda."},{t:"Kalorifer üstündeki sıcak havanın yükselmesi",k:"k",w:"Akışkan hareketi."},{t:"Güneşin Dünya'yı ısıtması",k:"s",w:"Boşluktan."},{t:"Su kaynarken kabarcık akımları",k:"k",w:"Akışkanda."}]},
  {t:"mc",ad:"Yorumla",g:"Cevapla.",q:[{q:"Termos neden sıcaklığı uzun süre korur?",o:["Isı aktarımını azaltır","Isı üretir","Kütle azaltır","Işığı soğurur"],w:"Boşluk, yansıtıcı yüzey."}]}],
 o:[{q:"Isıl dengede iki cismin hangi büyüklüğü eşittir?",o:["Sıcaklık","Kütle","Isı","Özısı"],w:"Sıcaklık."},
    {q:"Boşlukta ısı aktarımı hangi yolla olur?",o:["Işıma","İletim","Konveksiyon","Hiçbiri"],w:"Işıma."}]}
]);
