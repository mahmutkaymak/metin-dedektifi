"use strict";
/* FİZİK 10. SINIF · FİZ.10.x.y */
const XT=[["0","1","2","3","4","5"],[0,20,40,60,80,100]];
const VT=[["0","1","2","3","4","5"],[0,5,10,15,20,25]];
const OHM=[["0","1","2","3","4"],[0,2,4,6,8]];

REG(10,1,14,[
{id:"10.1.1",ad:"Sabit Hızlı Hareket",ac:"Sabit hızlı harekette gözlem yaparak hız ve yer değiştirme grafiklerini yorumlar.",b:"gra",
 k:[
 {b:"Sabit hız",m:["Eşit zaman aralıklarında <b>eşit yer değiştirme</b> yapan cisim sabit hızlıdır: <b>x = v·t</b>. <b>Konum-zaman grafiği doğrudur</b>; doğrunun <b>eğimi hızı</b> verir."],k:"x-t doğru → eğim = hız.",g:()=>Vline({t:"Konum-zaman (v = 20 m/s)",x:XT[0],s:[{n:"x (m)",v:XT[1],c:"var(--su)"}],min:0,max:110,u:""})},
 {b:"Hız-zaman grafiği",m:["Sabit hızda v-t grafiği <b>yatay doğrudur</b>. Grafiğin altında kalan <b>alan</b>, yer değiştirmeyi verir. 20 m/s hızla 5 s giden cisim 100 m yol alır."],k:"v-t alanı = yer değiştirme.",g:()=>Vline({t:"Hız-zaman (sabit hız)",x:XT[0],s:[{n:"v (m/s)",v:[20,20,20,20,20,20],c:"var(--isaret)"}],min:0,max:30,u:""})}],
 d:[{t:"mc",ad:"Grafik oku",g:"Grafiğe göre cevapla.",q:[{q:"Konum-zaman grafiğine göre cismin hızı kaç m/s'dir?",o:["20","100","5","0"],w:"Eğim: 100/5.",v:()=>Vline({t:"Konum-zaman",x:XT[0],s:[{n:"x (m)",v:XT[1],c:"var(--su)"}],min:0,max:110,u:""})},{q:"15 m/s sabit hızla 4 s giden cisim kaç m yer değiştirir?",o:["60","19","11","3,75"],w:"15·4."}]}],
 o:[{q:"Sabit hızlı hareketin konum-zaman grafiği nasıldır?",o:["Doğru","Parabol","Yatay","Dikey"],w:"Eğimi hızdır."},
    {q:"v-t grafiğinin altındaki alan neyi verir?",o:["Yer değiştirmeyi","İvmeyi","Kuvveti","Basıncı"],w:"Alan."}]},

{id:"10.1.2-3",ad:"İvmeli Hareket ve Grafikleri",ac:"İvme ile hız değişimi ilişkisini çıkarır; sabit ivmeli hareketin grafiklerini yorumlar.",b:"gra",
 k:[
 {b:"İvme",m:["<b>İvme</b>, birim zamandaki <b>hız değişimidir</b>: <b>a = Δv / Δt</b> (m/s²). Hız artıyorsa ivme hareket yönündedir; hız azalıyorsa zıt yöndedir (yavaşlama)."],k:"a = Δv/Δt.",g:()=>Vline({t:"Hız-zaman (a = 5 m/s²)",x:VT[0],s:[{n:"v (m/s)",v:VT[1],c:"var(--su)"}],min:0,max:30,u:""})},
 {b:"Grafikler",m:["Sabit ivmede <b>v-t grafiği eğik doğrudur</b>, eğimi ivmedir; altındaki alan yer değiştirmedir. <b>x-t grafiği parabol</b> olur. Üç grafik birbirine çevrilebilir."],k:"v-t eğimi = ivme.",g:()=>Vikili(["v-t: eğik doğru","eğim = ivme","alan = yer değiştirme"],["x-t: parabol","a-t: yatay doğru"],"v-t GRAFİĞİ","DİĞER GRAFİKLER")}],
 d:[{t:"mc",ad:"Hesap",g:"Cevapla.",q:[{q:"Grafikte cismin ivmesi kaç m/s²'dir?",o:["5","25","1","0"],w:"25/5.",v:()=>Vline({t:"Hız-zaman",x:VT[0],s:[{n:"v (m/s)",v:VT[1],c:"var(--su)"}],min:0,max:30,u:""})},{q:"Hızı 2 s'de 10 m/s'den 20 m/s'ye çıkan cismin ivmesi kaçtır?",o:["5","10","2","15"],w:"10/2."}]},
  {t:"sinif",ad:"Hareket türü",g:"Grafiğin görünümü hangi harekete ait?",kat:[{id:"s",ad:"Sabit hız",c:"var(--su)"},{id:"i",ad:"Sabit ivme",c:"var(--isaret)"}],oge:[{t:"v-t: yatay doğru",k:"s",w:"Hız sabit."},{t:"v-t: eğik doğru",k:"i",w:"Hız eşit artıyor."},{t:"x-t: eğik doğru",k:"s",w:"Eşit aralıkla yol."},{t:"x-t: parabol",k:"i",w:"İvmeli."}]}],
 o:[{q:"İvmenin birimi nedir?",o:["m/s²","m/s","N","J"],w:"m/s²."},
    {q:"v-t grafiğinin eğimi neyi verir?",o:["İvmeyi","Konumu","Kuvveti","Gücü"],w:"İvme."}]}
]);

REG(10,2,16,[
{id:"10.2.1-2",ad:"İş, Güç, Enerji",ac:"Kuvvet, yol ve iş ilişkisini modeller; iş, enerji ve güç hakkında hipotez kurup sınar.",b:"har",
 k:[
 {b:"İş",m:["Kuvvet cismi kendi doğrultusunda yer değiştirirse <b>iş</b> yapılır: <b>W = F·x</b> (joule). Kuvvet-yol grafiğinde <b>alan</b> işi verir. Yer değiştirme yoksa iş de yoktur: duvarı itmek fiziksel iş değildir."],k:"W = F·x.",g:()=>Vline({t:"Kuvvet-yol (F = 10 N)",x:["0","1","2","3","4"],s:[{n:"F (N)",v:[10,10,10,10,10],c:"var(--isaret)"}],min:0,max:14,u:""})},
 {b:"Güç ve enerji",m:["<b>Güç</b>, birim zamanda yapılan iştir: <b>P = W/t</b> (watt). <b>Enerji</b>, iş yapabilme kapasitesidir (joule). Yapılan iş kadar enerji aktarılır."],k:"P = W/t.",g:()=>Vgraph({t:"İş-enerji-güç",h:100,n:[{id:"w",x:50,y:50,w:60,t:"İş (J)"},{id:"e",x:150,y:50,w:70,t:"Enerji (J)"},{id:"p",x:250,y:50,w:70,t:"Güç (W)"}],e:[["w","e"],["w","p"]]})}],
 d:[{t:"mc",ad:"Hesap",g:"İşlem yap.",q:[{q:"20 N kuvvet cismi kuvvet doğrultusunda 5 m götürürse iş kaç J'dür?",o:["100","25","15","4"],w:"20·5."},{q:"10 s'de 500 J iş yapan makinenin gücü kaç W'dır?",o:["50","5000","510","0,02"],w:"500/10."}]},
  {t:"sinif",ad:"İş yapılıyor mu?",g:"Fizikte <b>iş yapılıyor</b> mu?",kat:[{id:"v",ad:"İş yapılır",c:"var(--dogru)"},{id:"y",ad:"İş yapılmaz",c:"var(--isaret)"}],oge:[{t:"Kutuyu 3 m ileri itmek",k:"v",w:"Yer değiştirme var."},{t:"Duvarı itip kıpırdatamamak",k:"y",w:"Yer değiştirme yok."},{t:"Sırtında çanta ile yatay yürümek (taşıma kuvveti dik)",k:"y",w:"Kuvvet ile yol dik."},{t:"Yükü yukarı kaldırmak",k:"v",w:"Kuvvet ve yol aynı doğrultuda."}]}],
 o:[{q:"Güç hangi bağıntıyla bulunur?",o:["P = W/t","P = F·x","P = m·a","P = F/A"],w:"İş/zaman."},
    {q:"İşin birimi nedir?",o:["Joule","Watt","Newton","Pascal"],w:"Joule."}]},

{id:"10.2.3-4",ad:"Enerji Türleri ve Mekanik Enerji",ac:"Enerji türlerini karşılaştırır; mekanik enerjinin bileşenlerini ve aralarındaki ilişkiyi belirler.",b:"kav",
 k:[
 {b:"Enerji türleri",m:["<b>Kinetik</b> (hareket), <b>potansiyel</b> (konum, esneklik), <b>ısı</b>, <b>ışık</b>, <b>elektrik</b>, <b>kimyasal</b>, <b>nükleer</b> enerji. Enerji yoktan var olmaz, yok olmaz; biçim değiştirir (korunum)."],k:"Enerji dönüşür, korunur.",g:()=>Vunit("10-2")},
 {b:"Mekanik enerji",m:["<b>Kinetik enerji Ek = ½·m·v²</b>, <b>yer çekimi potansiyel enerjisi Ep = m·g·h</b>. Sürtünme yoksa toplamları (<b>mekanik enerji</b>) sabittir: yukarı çıkarken Ek azalır Ep artar; aşağı inerken tersi."],k:"Ek + Ep = sabit (sürtünmesiz).",g:()=>Vline({t:"Düşen cisim: Ek ve Ep (örnek)",x:["Tepe","1/4","2/4","3/4","Yer"],s:[{n:"Ep",v:[100,75,50,25,0],c:"var(--su)"},{n:"Ek",v:[0,25,50,75,100],c:"var(--isaret)"}],min:0,max:110,u:""})}],
 d:[{t:"mc",ad:"Hesap",g:"Cevapla.",q:[{q:"2 kg'lık cisim 10 m/s hızla gidiyorsa kinetik enerjisi kaç J'dür?",o:["100","20","40","10"],w:"½·2·100."},{q:"1 kg cisim 5 m yükseklikte (g=10) potansiyel enerjisi kaç J'dür?",o:["50","5","10","15"],w:"1·10·5."}]},
  {t:"esle",ad:"Dönüşüm",g:"Araç ile enerji dönüşümünü eşleştir.",cift:[["Elektrik süpürgesi","Elektrik → hareket"],["Güneş paneli","Işık → elektrik"],["Ampul","Elektrik → ışık ve ısı"],["Pil","Kimyasal → elektrik"]],w:"Enerji biçim değiştirir."}],
 o:[{q:"Sürtünmesiz ortamda mekanik enerji nasıl değişir?",o:["Sabit kalır","Artar","Azalır","Sıfırlanır"],w:"Korunur."},
    {q:"Kinetik enerji hangi büyüklüklere bağlıdır?",o:["Kütle ve hız","Yalnız yükseklik","Yalnız sıcaklık","Basınç"],w:"½mv²."}]},

{id:"10.2.5",ad:"Yenilenebilir ve Yenilenemez Enerji",ac:"Enerji kaynaklarını özelliklerine, avantaj ve dezavantajlarına göre karşılaştırır.",b:"sor",
 k:[
 {b:"İki grup",m:["<b>Yenilenebilir:</b> güneş, rüzgâr, hidroelektrik, jeotermal, biyokütle; tükenmez, çevreye daha az zararlı. <b>Yenilenemez:</b> kömür, petrol, doğal gaz, uranyum; sınırlı rezerv, sera gazı ve atık sorunu."],k:"Yenilenebilir tükenmez.",g:()=>Vikili(["güneş","rüzgâr","hidroelektrik","jeotermal"],["kömür","petrol","doğal gaz","nükleer yakıt"],"YENİLENEBİLİR","YENİLENEMEZ")},
 {b:"Avantaj ve dezavantaj",m:["Güneş ve rüzgâr hava koşuluna bağlıdır; depolama gerekir. Hidroelektrik baraj ekosistemi etkiler. Fosil yakıt güvenilir ve ucuzdur ama iklim değişikliğini artırır. Seçimde <b>maliyet, çevre ve süreklilik</b> birlikte düşünülür."],k:"Her kaynağın artısı ve eksisi var.",g:()=>Vtablo({t:"Kaynakların değerlendirilmesi",lw:84,h:["Artı","Eksi"],r:[["Güneş","Temiz","Hava şartı"],["Rüzgâr","Temiz","Kesintili"],["Kömür","Ucuz","Kirletici"],["Hidro","Sürekli","Doğayı etkiler"]]})}],
 d:[{t:"sinif",ad:"Hangi kaynak?",g:"Kaynak <b>yenilenebilir</b> mi <b>yenilenemez</b> mi?",kat:[{id:"y",ad:"Yenilenebilir",c:"var(--yes)"},{id:"n",ad:"Yenilenemez",c:"var(--isaret)"}],oge:[{t:"Rüzgâr",k:"y",w:"Tükenmez."},{t:"Petrol",k:"n",w:"Sınırlı."},{t:"Jeotermal",k:"y",w:"Yer ısısı."},{t:"Kömür",k:"n",w:"Fosil."},{t:"Güneş",k:"y",w:"Tükenmez."}]}],
 o:[{q:"Hangisi yenilenebilir enerji kaynağıdır?",o:["Rüzgâr","Kömür","Petrol","Doğal gaz"],w:"Rüzgâr."},
    {q:"Fosil yakıtların başlıca çevresel sorunu nedir?",o:["Sera gazı salımı","Ses","Işık","Titreşim"],w:"CO₂."}]}
]);

REG(10,3,22,[
{id:"10.3.1-2",ad:"Elektrik Akımı: Pil ve Su Benzetimi",ac:"Basit devreyle su sistemi arasında benzetim yaparak potansiyel farkı, akım ve direnci tanımlar; iletkende akımı oluşturan değişkenleri inceler.",b:"har",
 k:[
 {b:"Devrenin elemanları",m:["Basit devrede <b>üreteç</b> (pil), <b>iletken tel</b>, <b>direnç/lamba</b> ve istenirse <b>anahtar</b> bulunur. Devre <b>kapalı</b> olunca akım geçer. Akım, <b>+ uçtan − uca</b> (konvansiyonel) yönde kabul edilir."],k:"Kapalı devre = akım.",g:()=>Vdevre({tur:"basit"})},
 {b:"Su benzetimi",m:["Pil → <b>pompa</b>, tel → <b>boru</b>, direnç → <b>daralma</b>, akım → <b>akan su miktarı</b>, potansiyel farkı (gerilim) → <b>basınç farkı</b>. Gerilim <b>volt (V)</b>, akım <b>amper (A)</b>, direnç <b>ohm (Ω)</b> ile ölçülür."],k:"Gerilim iter, direnç engeller, akım akar.",g:()=>Vtablo({t:"Devre ↔ su sistemi",lw:80,h:["Su sistemi"],r:[["Pil","Pompa"],["Tel","Boru"],["Direnç","Daralma"],["Gerilim","Basınç farkı"],["Akım","Su akışı"]]})}],
 d:[{t:"esle",ad:"Büyüklük–birim",g:"Büyüklüğü birimiyle eşleştir.",cift:[["Gerilim","Volt (V)"],["Akım","Amper (A)"],["Direnç","Ohm (Ω)"],["Güç","Watt (W)"]],w:"Birimleri bil."},
  {t:"sinif",ad:"Devre mi su mu?",g:"Elemanı, su sistemindeki karşılığıyla ayır.",kat:[{id:"p",ad:"Pompa",c:"var(--su)"},{id:"d",ad:"Daralma",c:"var(--isaret)"},{id:"b",ad:"Boru",c:"var(--gun)"}],oge:[{t:"Pil",k:"p",w:"Akıma iten."},{t:"Direnç",k:"d",w:"Engel."},{t:"İletken tel",k:"b",w:"Yol."}]}],
 o:[{q:"Akımın birimi nedir?",o:["Amper","Volt","Ohm","Watt"],w:"Amper."},
    {q:"Su benzetiminde pil neye karşılık gelir?",o:["Pompa","Boru","Musluk","Su"],w:"Pompa."}]},

{id:"10.3.3",ad:"Ohm Yasası",ac:"Ohm Yasası'nı deneyle keşfeder ve modelini genelleştirir.",b:"mek",
 k:[
 {b:"V = I·R",m:["Direnç sabitken <b>gerilim akımla doğru orantılıdır</b>: <b>V = I·R</b>. V-I grafiği başlangıçtan geçen <b>doğrudur</b>; eğimi direnci verir. Direnç tel boyuyla artar, kesit alanıyla azalır; maddenin cinsine ve sıcaklığına bağlıdır."],k:"V ∝ I, eğim = R.",g:()=>Vline({t:"V-I grafiği (R = 2 Ω)",x:OHM[0],s:[{n:"V (volt)",v:OHM[1],c:"var(--isaret)"}],min:0,max:9,u:""})},
 {b:"Deney",m:["Ayarlı güç kaynağıyla farklı gerilimler uygulayıp akımı ölçersen V/I oranının sabit çıktığını görürsün. Bu oran direnç değeridir. Ölçümleri tabloya yazıp grafik çizmek keşfin yoludur."],k:"V/I sabitse Ohm yasası geçerli.",g:()=>Vtablo({t:"Örnek ölçüm",lw:50,h:["V (volt)","I (amper)","V/I"],r:[["1","2","1","2"],["2","4","2","2"],["3","6","3","2"]].map(a=>[a[0],a[1],a[2],a[3]])})}],
 d:[{t:"mc",ad:"Hesap",g:"Cevapla.",q:[{q:"12 V'luk pile bağlı 4 Ω direncin akımı kaç A'dir?",o:["3","48","8","0,33"],w:"12/4."},{q:"Direnç sabit tutulup gerilim iki katına çıkarılırsa akım ne olur?",o:["İki katına çıkar","Yarıya iner","Aynı kalır","Sıfır olur"],w:"V ∝ I."}]}],
 o:[{q:"Ohm yasasının bağıntısı hangisidir?",o:["V = I·R","V = I/R","V = R/I","V = I+R"],w:"V = I·R."},
    {q:"V-I grafiğinin eğimi neyi gösterir?",o:["Direnci","Gücü","İşi","Kütleyi"],w:"R."}]},

{id:"10.3.4",ad:"Seri ve Paralel Direnç",ac:"Seri, paralel ve karışık bağlı dirençlerde eşdeğer direnci bulur.",b:"gra",
 k:[
 {b:"Seri bağlama",m:["Seride <b>akım her dirençten aynı</b> geçer, <b>gerilimler toplanır</b>. <b>Reş = R₁ + R₂ + …</b>. Bir lamba sönerse devre kesilir (eski seri ışık dizileri)."],k:"Seri: dirençler toplanır.",g:()=>Vdevre({tur:"seri",a:"R₁",b:"R₂"})},
 {b:"Paralel bağlama",m:["Paralelde <b>gerilim her koldan aynı</b>, <b>akımlar toplanır</b>. <b>1/Reş = 1/R₁ + 1/R₂</b>. Eşdeğer direnç en küçük dirençten bile küçüktür. Evdeki prizler paraleldir."],k:"Paralel: eşdeğer küçülür.",g:()=>Vdevre({tur:"paralel",a:"R₁",b:"R₂"})}],
 d:[{t:"mc",ad:"Hesap",g:"Eşdeğer direnci bul.",q:[{q:"3 Ω ile 6 Ω seri bağlıysa eşdeğer direnç kaç Ω'dur?",o:["9","2","18","3"],w:"Toplanır."},{q:"6 Ω ile 6 Ω paralel bağlıysa eşdeğer direnç kaç Ω'dur?",o:["3","12","6","36"],w:"6·6/(6+6)."}]},
  {t:"sinif",ad:"Seri mi paralel mi?",g:"Özellik <b>seri</b> mi <b>paralel</b> mi?",kat:[{id:"s",ad:"Seri",c:"var(--su)"},{id:"p",ad:"Paralel",c:"var(--gun)"}],oge:[{t:"Akım her dirençte aynı",k:"s",w:"Tek yol."},{t:"Gerilim her kolda aynı",k:"p",w:"Aynı iki düğüm."},{t:"Eşdeğer direnç toplanır",k:"s",w:"R₁+R₂."},{t:"Bir kol bozulunca diğerleri çalışır",k:"p",w:"Bağımsız kollar."}]}],
 o:[{q:"Seri bağlı iki dirençten geçen akım için hangisi doğrudur?",o:["Aynıdır","Toplanır","Farklıdır","Sıfırdır"],w:"Aynı."},
    {q:"Paralel bağlı dirençlerde eşdeğer direnç nasıldır?",o:["En küçükten de küçüktür","Toplamdır","En büyüğe eşittir","Sıfırdır"],w:"Küçülür."}]},

{id:"10.3.5",ad:"Pillerin Bağlanması",ac:"Pil bağlama biçiminin potansiyel fark, akım ve pil ömrüne etkisini yorumlar.",b:"deg",
 k:[
 {b:"Seri ve paralel pil",m:["<b>Seri</b> bağlı pillerde gerilimler <b>toplanır</b> (2 × 1,5 V = 3 V), akım artar, ancak pil ömrü aynı kalır. <b>Paralel</b> bağlı özdeş pillerde gerilim <b>aynı</b> (1,5 V) kalır, fakat pillerin ömrü <b>uzar</b> çünkü yük paylaşılır."],k:"Seri: gerilim artar. Paralel: ömür uzar.",g:()=>Vikili(["gerilim toplanır","daha parlak lamba","ömür aynı"],["gerilim aynı","pil ömrü uzar","yük paylaşılır"],"SERİ PİL","PARALEL PİL")}],
 d:[{t:"sinif",ad:"Hangi bağlama?",g:"Hedef için <b>seri</b> mi <b>paralel</b> mi?",kat:[{id:"s",ad:"Seri",c:"var(--su)"},{id:"p",ad:"Paralel",c:"var(--gun)"}],oge:[{t:"Gerilimi artırmak",k:"s",w:"Toplanır."},{t:"Aynı gerilimde daha uzun süre çalışmak",k:"p",w:"Yük paylaşılır."},{t:"Radyonun 6 V ihtiyacı için 1,5 V'luk 4 pil",k:"s",w:"4·1,5."}]}],
 o:[{q:"1,5 V'luk 3 pil seri bağlanırsa toplam gerilim kaç V olur?",o:["4,5","1,5","0,5","3"],w:"3·1,5."},
    {q:"Özdeş piller paralel bağlanırsa gerilim nasıl olur?",o:["Bir pille aynı","Toplanır","Sıfır","Yarıya iner"],w:"Aynı."}]},

{id:"10.3.6-7",ad:"Elektrik Güvenliği ve Topraklama",ac:"Elektrik akımının tehlikelerine karşı alınacak önlemleri; topraklamanın önemini sorgular.",b:"sor",
 k:[
 {b:"Tehlikeler ve önlemler",m:["Akım <b>vücuttan geçince</b> yanık, kalp ritmi bozukluğu ve ölüm riski doğurur. <b>Önlemler:</b> ıslak elle prize dokunma, kablo yalıtımını kontrol et, çoklu prizleri aşırı yükleme, onaylı ve sigortalı malzeme kullan, arıza varsa elektrik ustası çağır."],k:"Su ve elektrik bir arada tehlikelidir.",g:()=>Vtablo({t:"Güvenli mi tehlikeli mi?",lw:130,h:["Güvenli"],r:[["Islak elle fiş çekmek",0],["Yalıtımı sağlam kablo",1],["Çoklu prize çok cihaz",0],["Sigortalı pano",1]]})},
 {b:"Topraklama",m:["<b>Topraklama</b>, cihaz gövdesine kaçan akıma <b>düşük dirençli yol</b> sağlayarak akımın insana değil toprağa geçmesini sağlar. Sigorta/kaçak akım rölesi devreyi keser. Topraklı fiş ve prizler bu yüzden üç uçludur."],k:"Kaçak akım toprağa gider.",g:()=>Vgraph({t:"Topraklamanın işlevi",h:100,n:[{id:"a",x:50,y:50,w:70,t:"Gövdeye kaçak"},{id:"b",x:150,y:50,w:70,t:"Toprak hattı"},{id:"c",x:250,y:50,w:70,t:"Akım toprağa"}],e:[["a","b"],["b","c"]]})}],
 d:[{t:"sec",ad:"Güvenlik",g:"<b>Güvenli</b> davranışları seç.",oge:[{t:"Fişi çekerken kablodan değil fişten tutmak",ok:1},{t:"Islak elle prize dokunmak",ok:0,w:"Tehlikelidir."},{t:"Hasarlı kabloyu bantlayıp kullanmak",ok:0,w:"Değiştirilmeli."},{t:"Topraklı priz kullanmak",ok:1}]}],
 o:[{q:"Topraklamanın amacı nedir?",o:["Kaçak akımı toprağa iletmek","Akımı artırmak","Gerilimi artırmak","Direnci artırmak"],w:"Kaçak akım yolu."},
    {q:"Islak elle prize dokunmak neden tehlikelidir?",o:["Direnç azalır, akım vücuttan geçebilir","Gerilim artar","Akım azalır","Lamba yanar"],w:"Su iletkendir."}]}
]);

REG(10,4,16,[
{id:"10.4.1-2",ad:"Periyodik Hareket ve Dalga Kavramları",ac:"Periyodik hareketle ilgili deneyimleri yorumlar; temel dalga kavramlarını işlemsel tanımlar.",b:"kav",
 k:[
 {b:"Periyodik hareket",m:["Aynı hareketin eşit zamanlarda tekrarlandığı harekete <b>periyodik</b> denir (sarkaç, yay, kalp atışı). <b>Periyot T</b> bir tam salınım süresi (s), <b>frekans f</b> bir saniyedeki salınım sayısıdır (Hz). <b>f = 1/T</b>."],k:"f = 1/T.",g:()=>Vunit("10-4")},
 {b:"Dalga büyüklükleri",m:["<b>Dalga boyu λ</b>: ardışık iki tepe arası uzaklık. <b>Genlik</b>: denge konumundan en büyük uzaklık (enerji ile ilgili). <b>Hız: v = λ·f</b>. Dalga <b>enerjiyi</b> taşır, maddeyi değil."],k:"v = λ·f.",g:()=>Vdalga({})}],
 d:[{t:"mc",ad:"Hesap",g:"Cevapla.",q:[{q:"Periyodu 0,5 s olan salınımın frekansı kaç Hz'dir?",o:["2","0,5","5","1"],w:"1/0,5."},{q:"λ = 2 m, f = 5 Hz ise dalga hızı kaç m/s'dir?",o:["10","2,5","7","0,4"],w:"2·5."}]},
  {t:"esle",ad:"Kavram–birim",g:"Kavramı birimiyle eşleştir.",cift:[["Periyot","saniye (s)"],["Frekans","hertz (Hz)"],["Dalga boyu","metre (m)"],["Dalga hızı","m/s"]],w:"Birimler."}],
 o:[{q:"Dalga hızı hangi bağıntıyla bulunur?",o:["v = λ·f","v = λ/f","v = f/λ","v = T·f"],w:"v = λ·f."},
    {q:"Frekansın birimi nedir?",o:["Hz","s","m","N"],w:"Hertz."}]},

{id:"10.4.3",ad:"Dalga Çeşitleri",ac:"Dalgaları titreşim yönüne ve taşıdığı enerjiye göre sınıflandırır.",b:"kav",
 k:[
 {b:"Enine ve boyuna",m:["<b>Enine dalgada</b> titreşim yayılma yönüne <b>diktir</b> (su, ip, ışık). <b>Boyuna dalgada</b> titreşim yayılma yönüne <b>paraleldir</b> (ses, yay)."],k:"Enine: dik. Boyuna: paralel.",g:()=>Vdalga({})},
 {b:"Boyuna dalga",m:["Ses boyuna bir dalgadır: ortamda <b>sıkışma ve genişleme</b> bölgeleri ilerler. Hava, su ve katıda yayılır, <b>boşlukta yayılamaz</b>. Bu yüzden ses mekanik dalgadır."],k:"Ses boşlukta iletilmez.",g:()=>Vdalga({tur:"boyuna"})},
 {b:"Mekanik ve elektromanyetik",m:["<b>Mekanik dalga</b> yayılmak için madde ister (ses, deprem, su). <b>Elektromanyetik dalga</b> boşlukta da yayılır (ışık, radyo, X ışını); hızı boşlukta yaklaşık <b>3·10⁸ m/s</b>'dir."],k:"EM dalga boşlukta da gider.",g:()=>Vikili(["ses","su dalgası","deprem dalgası"],["ışık","radyo dalgası","X ışınları"],"MEKANİK","ELEKTROMANYETİK")}],
 d:[{t:"sinif",ad:"Dalga türü",g:"Dalga hangi gruba girer?",kat:[{id:"m",ad:"Mekanik",c:"var(--gun)"},{id:"e",ad:"Elektromanyetik",c:"var(--su)"}],oge:[{t:"Ses",k:"m",w:"Ortam ister."},{t:"Işık",k:"e",w:"Boşlukta yayılır."},{t:"Radyo dalgası",k:"e",w:"Elektromanyetik."},{t:"Deprem dalgası",k:"m",w:"Yer içinde."}]},
  {t:"mc",ad:"Yorumla",g:"Cevapla.",q:[{q:"Uzayda patlama sesi duyulmaz. Neden?",o:["Ses boşlukta yayılamaz","Işık yavaştır","Ses çok hızlıdır","Dalga boyu küçüktür"],w:"Mekanik dalga ortam ister."}]}],
 o:[{q:"Sesin türü nedir?",o:["Boyuna mekanik dalga","Enine EM dalga","Enine mekanik dalga","Boyuna EM dalga"],w:"Boyuna ve mekanik."},
    {q:"Işık hangi tür dalgadır?",o:["Elektromanyetik","Mekanik","Boyuna mekanik","Ses"],w:"EM."}]},

{id:"10.4.4-5",ad:"Dalga Hızı, Yansıma ve Kırılma",ac:"Dalga hızını etkileyen etkenleri tahmin eder; su dalgalarında yansıma ve kırılmayı ve açı ilişkilerini çıkarır.",b:"mek",
 k:[
 {b:"Hız neye bağlı?",m:["Mekanik dalganın hızı <b>ortamın özelliğine</b> bağlıdır; kaynağın frekansı değiştirse dalga boyu değişir ama hız değişmez. İpte gerginlik artarsa dalga hızlanır. Seste sıcaklık arttıkça hız artar. EM dalgalar ortam değişince hız değiştirir."],k:"Hızı ortam belirler.",g:()=>Vbar({t:"Sesin hızı (m/s, yaklaşık)",d:[["Hava",340,"var(--su)"],["Su",1500,"var(--gun)"],["Çelik",5000,"var(--isaret)"]],max:5500})},
 {b:"Yansıma ve kırılma",m:["Dalga engele çarpınca <b>yansır</b>; <b>gelme açısı = yansıma açısı</b>. Derinliği değişen bölgeye girince <b>kırılır</b>: sığda yavaşlar ve dalga boyu kısalır; frekans değişmez."],k:"Gelme açısı = yansıma açısı.",g:()=>Vkirilma({t:"Dalganın ortam değiştirmesi",a:50,b:32})}],
 d:[{t:"mc",ad:"Yorumla",g:"Cevapla.",q:[{q:"Dalga sığ bölgeye girince hızı ve dalga boyu nasıl değişir?",o:["İkisi de azalır","İkisi de artar","Hız artar boyu azalır","Değişmez"],w:"Frekans sabit, v = λ·f."},{q:"Gelme açısı 40° ise yansıma açısı kaçtır?",o:["40°","50°","80°","0°"],w:"Yansıma kuralı."}]}],
 o:[{q:"Ortam değiştirince dalganın hangi büyüklüğü değişmez?",o:["Frekans","Hız","Dalga boyu","Yön"],w:"Frekans."},
    {q:"Sesin hızı hangi ortamda en büyüktür?",o:["Çelik","Su","Hava","Boşluk"],w:"Katıda."}]},

{id:"10.4.6-7",ad:"Rezonans ve Deprem",ac:"Depremi rezonans kavramıyla sorgular; depremle ilgili bilimsel model önerir.",b:"sor",
 k:[
 {b:"Rezonans",m:["Bir cisim, kendi doğal frekansına eşit frekanslı bir etkiyle zorlanırsa <b>genliği büyür</b>: <b>rezonans</b>. Salıncağı doğru zamanda itmek bunun örneğidir. Köprü ve binalar için tehlikelidir: deprem dalgasının frekansı binanınkine yaklaşırsa hasar artar."],k:"Doğal frekans eşleşince genlik artar.",g:()=>Vline({t:"Genlik–frekans (örnek)",x:["1","2","3","4","5","6","7"],s:[{n:"Genlik",v:[2,3,5,12,5,3,2],c:"var(--isaret)"}],min:0,max:14,u:""})},
 {b:"Türkiye ve deprem",m:["Türkiye'de <b>Kuzey Anadolu</b> ve <b>Doğu Anadolu</b> fay hatları depremsel olarak aktiftir. Son yılların büyük depremleri (1999 Gölcük, 2020 Elazığ, 2023 Kahramanmaraş) can ve mal kaybına yol açtı. <b>Depreme dayanıklı yapı</b>, zemin etüdü ve eğitim kayıpları azaltır. Haritadaki noktalar yaklaşık konumdur."],k:"Dayanıklı yapı hayat kurtarır.",g:()=>Vmap({v:"tr",il:true,pins:[{lon:29.9,lat:40.7,t:"1999 Gölcük",sd:"l",r:5,c:"var(--isaret)"},{lon:39.1,lat:38.4,t:"2020 Elazığ",sd:"r",r:5,c:"var(--gun)"},{lon:37.0,lat:37.2,t:"2023 K.Maraş",sd:"r",r:5,c:"var(--isaret)"}],cb:true,al:"Büyük depremlerin yaklaşık merkezleri"})},
 {b:"Deprem modeli",m:["Basit bir deprem modeli: <b>yay-kütle sistemi</b> veya <b>kaya bloklarını fay gibi kaydıran</b> düzenek. Model; gerilmenin birikmesi, aniden boşalması ve dalgaların yayılmasını gösterir. Modelin sınırı: gerçek yer kabuğundan basittir."],k:"Model basitleştirir; sınırlarını bil.",g:()=>Vgraph({t:"Deprem olayı",h:100,n:[{id:"a",x:40,y:50,w:56,t:"Gerilme"},{id:"b",x:110,y:50,w:56,t:"Kırılma"},{id:"c",x:180,y:50,w:56,t:"Dalgalar"},{id:"d",x:255,y:50,w:70,t:"Sarsıntı"}],e:[["a","b"],["b","c"],["c","d"]]})}],
 d:[{t:"harita",ad:"Depremi bul",g:"Haritada ilgili ile dokun.",o:{v:"tr",il:true,cb:true,al:"Türkiye"},hedef:[{id:"Kocaeli",ad:"1999 Gölcük depreminin yakınındaki il",w:"Kocaeli (Gölcük)."},{id:"Elâzığ",ad:"2020 Sivrice depreminin olduğu il",w:"Elâzığ."},{id:"Kahramanmaraş",ad:"2023 depreminin merkezi sayılan il",w:"Kahramanmaraş."}]},
  {t:"sinif",ad:"Önlem mi risk mi?",g:"Davranış <b>önlem</b> mi <b>risk</b> mi?",kat:[{id:"o",ad:"Önlem",c:"var(--dogru)"},{id:"r",ad:"Risk",c:"var(--isaret)"}],oge:[{t:"Eşyaları duvara sabitlemek",k:"o",w:"Devrilmeyi önler."},{t:"Kolonu kesip oda genişletmek",k:"r",w:"Yapı zayıflar."},{t:"Deprem çantası hazırlamak",k:"o",w:"Hazırlık."},{t:"Zemin etüdü yaptırmadan yapı yapmak",k:"r",w:"Zemin riski."}]}],
 o:[{q:"Rezonansta ne olur?",o:["Genlik büyür","Genlik küçülür","Dalga boyu sıfırlanır","Ses yok olur"],w:"Doğal frekans eşleşir."},
    {q:"Depremin yıkıcılığını azaltan en önemli etken hangisidir?",o:["Depreme dayanıklı yapı","Yapının rengi","Bina yaşı","Yağış"],w:"Dayanıklı yapı."}]}
]);
