"use strict";
/* BİYOLOJİ 10. SINIF · BİY.10.x.y */
const FOTO=[["Kırmızı","Yeşil","Mavi"],[85,10,80]];
const FERM=[["0","10","20","30","40"],[0,6,15,30,22]];

REG(10,1,34,[
{id:"10.1.1",ad:"Enerji Neden Gerekli?",ac:"Canlıların yaşamsal faaliyetleri için enerjinin gerekliliğini açıklar.",b:"kav",
 k:[
 {b:"Enerji ve ATP",m:["Büyüme, hareket, taşıma, üreme: hepsi <b>enerji</b> ister. Hücrenin doğrudan kullandığı enerji molekülü <b>ATP</b>'dir. Besinlerdeki enerji önce ATP'ye aktarılır, sonra iş yapılırken harcanır."],k:"Besin → ATP → iş.",g:()=>Vgraph({t:"Enerjinin yolu",h:100,n:[{id:"a",x:50,y:50,w:70,t:"Besin"},{id:"b",x:150,y:50,w:70,t:"ATP",f:"color-mix(in srgb,var(--gun) 32%,var(--kart))"},{id:"c",x:250,y:50,w:70,t:"Hücresel iş"}],e:[["a","b"],["b","c"]]})},
 {b:"Üretici ve tüketici",m:["<b>Ototroflar</b> enerjiyi ışık (fotosentez) veya kimyasal tepkimelerle (kemosentez) kullanarak kendi besinini yapar. <b>Heterotroflar</b> hazır besin tüketir. Yeryüzündeki enerjinin ana kaynağı <b>Güneş</b>'tir."],k:"Ototrof üretir, heterotrof tüketir.",g:()=>Vikili(["bitki","alg","fotosentetik bakteri","kemosentetik bakteri"],["hayvan","mantar","insan"],"OTOTROF","HETEROTROF")}],
 d:[{t:"sinif",ad:"Ototrof mu heterotrof mu?",g:"Canlı <b>ototrof</b> mu <b>heterotrof</b> mu?",kat:[{id:"o",ad:"Ototrof",c:"var(--yes)"},{id:"h",ad:"Heterotrof",c:"var(--isaret)"}],oge:[{t:"Ayçiçeği",k:"o",w:"Fotosentez yapar."},{t:"Aslan",k:"h",w:"Hazır besin."},{t:"Mantar",k:"h",w:"Ayrıştırıcı heterotrof."},{t:"Mavi-yeşil bakteri",k:"o",w:"Fotosentetik."}]},
  {t:"sirala",ad:"Enerji akışı",g:"Enerjinin akışını sırala.",adim:["Güneş ışığı","Fotosentez","Organik madde","Hücresel solunum","ATP"],w:"Işıktan ATP'ye."}],
 o:[{q:"Hücrenin doğrudan kullandığı enerji molekülü hangisidir?",o:["ATP","Glikoz","DNA","Nişasta"],w:"ATP."},
    {q:"Hangisi ototroftur?",o:["Alg","Mantar","Aslan","İnsan"],w:"Fotosentez yapar."}]},

{id:"10.1.2-3",ad:"Fotosentez ve Deneyi",ac:"Fotosentez modelini oluşturur, deneyi yorumlar.",b:"har",
 k:[
 {b:"Fotosentez modeli",m:["Fotosentez, <b>kloroplastta</b> ışık enerjisinin kimyasal enerjiye çevrilmesidir. <b>Girenler:</b> CO₂, H₂O, ışık. <b>Çıkanlar:</b> glikoz ve O₂. Klorofil ışığı soğurur. Oksijen, suyun parçalanmasından gelir."],k:"CO₂ + H₂O + ışık → glikoz + O₂.",g:()=>Vfoto()},
 {b:"İki aşama",m:["<b>Işığa bağımlı tepkimeler</b> (tilakoit zar): ışıkla su parçalanır, O₂ çıkar, ATP ve NADPH oluşur. <b>Calvin döngüsü</b> (stroma): ATP ve NADPH kullanılarak CO₂'den glikoz yapılır."],k:"Işık evresi → ATP; Calvin → glikoz.",g:()=>Vgraph({t:"Fotosentez evreleri",h:120,n:[{id:"a",x:60,y:30,w:90,t:"Işık + su"},{id:"b",x:60,y:94,w:90,t:"Tilakoit zar"},{id:"c",x:240,y:30,w:90,t:"CO₂"},{id:"d",x:240,y:94,w:90,t:"Calvin (stroma)"}],e:[["a","b"],["b","d"],["c","d"]]})},
 {b:"Hızı etkileyenler",m:["Fotosentez hızı <b>ışık şiddeti</b>, <b>CO₂ derişimi</b>, <b>sıcaklık</b> ve <b>su</b> ile değişir. Bir noktadan sonra ışık artsa da hız artmaz (doygunluk). Işık dalga boyuna göre klorofil en çok <b>kırmızı</b> ve <b>mavi</b> ışığı kullanır, yeşili yansıtır. Grafik örnek değerlerdir."],k:"Kırmızı ve mavi verimli, yeşil yansır.",g:()=>Vbar({t:"Işığın etkisi (örnek %)",d:[["Kırmızı",85,"var(--isaret)"],["Yeşil",10,"var(--yes)"],["Mavi",80,"var(--su)"]],max:100})}],
 d:[{t:"mc",ad:"Deney: yeşil ışık",g:"Deneyi yorumla. "+DENEME_NOT,q:[{q:"Grafiğe göre fotosentez hangi ışıkta en az gerçekleşir?",o:["Yeşil","Kırmızı","Mavi","Fark yok"],w:"Yeşil ışık yansıtılır.",v:()=>Vbar({t:"Işığın etkisi (örnek %)",d:[["Kırmızı",85,"var(--isaret)"],["Yeşil",10,"var(--yes)"],["Mavi",80,"var(--su)"]],max:100})},{q:"Su bitkisinde kabarcıkların oksijen olduğu nasıl gösterilir?",o:["Közlü çöpün alev alması","Su ısınması","Kâğıdın ıslanması","Renk değişimi"],w:"Oksijen yanmayı hızlandırır."}]},
  {t:"sec",ad:"Girenler",g:"Fotosentezde <b>girenleri</b> seç.",oge:[{t:"Karbondioksit",ok:1},{t:"Su",ok:1},{t:"Oksijen",ok:0,w:"Oksijen üründür."},{t:"Işık enerjisi",ok:1},{t:"Glikoz",ok:0,w:"Glikoz üründür."}]}],
 o:[{q:"Fotosentezin yapıldığı organel hangisidir?",o:["Kloroplast","Mitokondri","Golgi","Ribozom"],w:"Kloroplast."},
    {q:"Fotosentezde açığa çıkan O₂ nereden gelir?",o:["Sudan","CO₂'den","Glikozdan","ATP'den"],w:"Su parçalanır."}]},

{id:"10.1.4",ad:"Kemosentez",ac:"Kemosentezin canlılar ve ekosistem için önemini açıklar.",b:"kav",
 k:[
 {b:"Işık yoksa?",m:["<b>Kemosentez</b> yapan bakteriler, <b>inorganik maddelerin</b> (H₂S, NH₃, Fe²⁺) <b>oksidasyonundan</b> elde ettiği enerjiyle organik madde üretir. Işık gerekmez. Derin deniz bacalarında besin zincirinin başında kemosentetik bakteriler bulunur."],k:"Enerji kaynağı: kimyasal tepkime.",g:()=>Vikili(["ışık enerjisi","klorofil","O₂ açığa çıkar"],["kimyasal enerji","inorganik madde","ışık gerekmez"],"FOTOSENTEZ","KEMOSENTEZ")},
 {b:"Ekolojik önemi",m:["Nitrifikasyon bakterileri amonyağı nitrata çevirerek <b>azot döngüsüne</b> katkı yapar; bitkiler nitratı kullanır. Böylece kemosentez hem derin deniz ekosistemini hem toprak verimini destekler."],k:"Kemosentez: azot döngüsü, derin deniz.",g:()=>Vgraph({t:"Azot yolu",h:100,n:[{id:"a",x:50,y:50,w:66,t:"Amonyak"},{id:"b",x:150,y:50,w:80,t:"Nitrifikasyon"},{id:"c",x:250,y:50,w:66,t:"Nitrat"}],e:[["a","b"],["b","c"]]})}],
 d:[{t:"sinif",ad:"Fotosentez mi kemosentez mi?",g:"Özellik hangisine ait?",kat:[{id:"f",ad:"Fotosentez",c:"var(--gun)"},{id:"k",ad:"Kemosentez",c:"var(--su)"}],oge:[{t:"Işık enerjisi kullanır",k:"f",w:"Fotosentez."},{t:"Derin deniz bacalarında önemlidir",k:"k",w:"Işık ulaşmaz."},{t:"Klorofil gerektirir",k:"f",w:"Fotosentez."},{t:"Nitrifikasyon bakterileri yapar",k:"k",w:"Kemosentez."}]}],
 o:[{q:"Kemosentezde enerji kaynağı nedir?",o:["İnorganik maddelerin oksidasyonu","Güneş ışığı","Glikoz","Yağ"],w:"Kimyasal enerji."},
    {q:"Kemosentetik bakteriler hangi döngüye katkı yapar?",o:["Azot","Su","Karbon monoksit","Fosfor"],w:"Nitrifikasyon."}]},

{id:"10.1.5",ad:"Sindirim Çeşitleri",ac:"Canlılarda sindirim çeşitlerini ve yapılarını karşılaştırır.",b:"gra",
 k:[
 {b:"Hücre içi ve dışı sindirim",m:["Amip gibi canlılarda sindirim <b>hücre içindedir</b>: besin koful içinde lizozom enzimleriyle parçalanır. Hidra'da hem hücre içi hem hücre dışı, insanda ise <b>hücre dışı</b> sindirim vardır."],k:"Hücre içi → vakuol. Hücre dışı → sindirim boşluğu.",g:()=>Vgraph({t:"Sindirim türleri",h:110,n:[{id:"a",x:60,y:30,w:96,t:"Amip: hücre içi"},{id:"b",x:60,y:84,w:96,t:"Hidra: karışık"},{id:"c",x:240,y:56,w:104,t:"İnsan: hücre dışı"}],e:[]})},
 {b:"Boşluklu ve borulu sistem",m:["Hidra'da besin ve atık <b>aynı ağızdan</b> girer-çıkar (tek açıklık). İnsan ve çoğu hayvanda ağızdan anüse uzanan <b>borulu</b> sistem vardır; bölümler özelleşmiştir ve besin tek yönde ilerler."],k:"Tek açıklık → iki açıklık.",g:()=>Vikili(["ağız = anüs","hidra, plarya"],["ağız ve anüs ayrı","tek yönlü akış","özelleşmiş bölgeler"],"BOŞLUKLU","BORULU")}],
 d:[{t:"esle",ad:"Canlı–sindirim",g:"Canlıyı, sindirim türüyle eşleştir.",cift:[["Amip","Hücre içi sindirim"],["İnsan","Borulu, hücre dışı"],["Hidra","Tek açıklıklı boşluk"],["Solucan","Borulu sindirim sistemi"]],w:"Yapı karmaşıklaştıkça özelleşir."}],
 o:[{q:"Hücre içi sindirim hangi canlıda görülür?",o:["Amip","İnsan","Kuş","Köpek"],w:"Besin koful içinde sindirilir."},
    {q:"Borulu sindirim sisteminin üstünlüğü nedir?",o:["Besin tek yönde ilerler ve özelleşme olur","Tek açıklık vardır","Sindirim olmaz","Enzim gerekmez"],w:"Verimlidir."}]},

{id:"10.1.6",ad:"İnsanda Sindirim",ac:"İnsanda sindirim, emilim ve taşınmayı açıklar.",b:"har",
 k:[
 {b:"Yol haritası",m:["Besin <b>ağız</b> → <b>yutak</b> → <b>yemek borusu</b> → <b>mide</b> → <b>ince bağırsak</b> → <b>kalın bağırsak</b> → <b>anüs</b> yolunu izler. Karaciğer (safra) ve pankreas (enzim) yardımcı organlardır."],k:"Ağızdan anüse tek yol.",g:()=>Vsindirim()},
 {b:"Enzimler ve emilim",m:["Ağızda <b>amilaz</b> nişastayı, midede <b>pepsin</b> proteini, ince bağırsakta pankreas enzimleri ve safra yağları sindirir. Emilim <b>ince bağırsaktaki villuslardan</b> olur: glikoz ve amino asit kana, yağ asitleri lenf damarına geçer. Kalın bağırsakta su ve mineraller emilir."],k:"Emilim: ince bağırsak villusları.",g:()=>Vtablo({t:"Enzim–besin",lw:78,h:["Yer","Sindirdiği"],r:[["Amilaz","Ağız","Nişasta"],["Pepsin","Mide","Protein"],["Lipaz","İnce bağ.","Yağ"],["Safra","Karaciğer","Yağı parçalar"]]})}],
 d:[{t:"sirala",ad:"Besin yolu",g:"Besinin geçtiği organları sırala.",adim:["Ağız","Yemek borusu","Mide","İnce bağırsak","Kalın bağırsak"],w:"Emilim ince bağırsakta."},
  {t:"esle",ad:"Organ–görev",g:"Organı görevi ile eşleştir.",cift:[["Mide","Proteinin sindirimi başlar"],["İnce bağırsak","Besinlerin emilimi"],["Kalın bağırsak","Su emilimi"],["Karaciğer","Safra üretimi"]],w:"Her organın işi farklı."}],
 o:[{q:"Besinlerin çoğu nerede emilir?",o:["İnce bağırsak","Mide","Yemek borusu","Anüs"],w:"Villuslar yüzeyi artırır."},
    {q:"Ağızda başlayan sindirim hangisidir?",o:["Nişasta","Protein","Yağ","Vitamin"],w:"Amilaz."}]},

{id:"10.1.7",ad:"Hücresel Solunum",ac:"Hücresel solunum modelini oluşturur.",b:"har",
 k:[
 {b:"Glikozdan ATP'ye",m:["Hücresel solunum, besindeki enerjiyi <b>ATP</b>'ye aktarır. Oksijenli solunumda: glikoz + O₂ → CO₂ + H₂O + <b>ATP</b>. Aşamalar: <b>glikoliz</b> (sitoplazma), <b>Krebs döngüsü</b> ve <b>elektron taşıma</b> (mitokondri)."],k:"Glikoliz → Krebs → ETS.",g:()=>Vgraph({t:"Solunum aşamaları",h:110,n:[{id:"a",x:50,y:56,w:70,t:"Glikoliz"},{id:"b",x:150,y:56,w:70,t:"Krebs"},{id:"c",x:250,y:56,w:70,t:"ETS"}],e:[["a","b"],["b","c"]]})},
 {b:"ATP verimi",m:["Oksijenli solunum 1 glikozdan yaklaşık <b>30–32 ATP</b>, oksijensiz süreç yalnızca <b>2 ATP</b> verir. Bu yüzden oksijen enerji verimini büyük ölçüde artırır."],k:"Oksijenli verim çok yüksek.",g:()=>Vbar({t:"1 glikozdan ATP (yaklaşık)",d:[["Fermantasyon",2,"var(--gun)"],["Oksijenli solunum",30,"var(--yes)"]],max:35})},
 {b:"Fotosentez ile ilişki",m:["Fotosentezin ürünleri (glikoz, O₂) solunumun girenleridir; solunumun ürünleri (CO₂, H₂O) fotosentezin girenleridir. Maddeler dönüşür; enerji ise Güneş'ten gelip canlılarda <b>ısıya</b> dönüşür."],k:"Maddeler döner, enerji akar.",g:()=>Vcycle({t:"Fotosentez ↔ Solunum",i:["Glikoz + O₂","Solunum","CO₂ + H₂O","Fotosentez"],c:"var(--yes)"})}],
 d:[{t:"sec",ad:"Solunum girenleri",g:"Oksijenli solunumun <b>girenlerini</b> seç.",oge:[{t:"Glikoz",ok:1},{t:"Oksijen",ok:1},{t:"CO₂",ok:0,w:"Ürünüdür."},{t:"ATP",ok:0,w:"Üründür."}]},
  {t:"sinif",ad:"Nerede olur?",g:"Evre <b>sitoplazmada</b> mı <b>mitokondride</b> mi?",kat:[{id:"s",ad:"Sitoplazma",c:"var(--gun)"},{id:"m",ad:"Mitokondri",c:"var(--su)"}],oge:[{t:"Glikoliz",k:"s",w:"Sitoplazmada."},{t:"Krebs döngüsü",k:"m",w:"Matriks."},{t:"Elektron taşıma",k:"m",w:"İç zar."}]}],
 o:[{q:"Oksijenli solunumun ürünleri hangisidir?",o:["CO₂, H₂O, ATP","Glikoz, O₂","Etil alkol","Süt asidi"],w:"Ürünler."},
    {q:"Glikoliz nerede gerçekleşir?",o:["Sitoplazma","Mitokondri","Çekirdek","Golgi"],w:"Sitoplazma."}]},

{id:"10.1.8-10",ad:"Fermantasyon Deneyi",ac:"Fermantasyonu inceler, besin gruplarından enerji elde etmeyi ve metabolizmaya katkısını açıklar.",b:"mek",
 k:[
 {b:"Oksijensiz yol",m:["Oksijen yoksa glikoz <b>fermantasyonla</b> kısmen parçalanır. <b>Alkol fermantasyonunda</b> (maya) etil alkol ve CO₂, <b>laktik asit fermantasyonunda</b> (kas, yoğurt bakterisi) laktik asit oluşur. Verim düşüktür (2 ATP)."],k:"Fermantasyon: oksijensiz, az ATP.",g:()=>Vikili(["maya","etil alkol + CO₂","ekmek, hamur kabarması"],["laktik asit bakterisi","yoğurt, turşu","ağır egzersizde kas"],"ALKOL","LAKTİK ASİT")},
 {b:"Maya deneyi",m:["Maya + şekerli su balona bağlanırsa CO₂ ile balon şişer. Ilık ortamda süreç hızlanır; çok sıcakta enzimler bozulur. Örnek grafik: 30 °C civarında en çok gaz oluşur. Veriler örnek değerlerdir."],k:"Gaz = CO₂ = fermantasyon.",g:()=>Vline({t:"Maya: gaz miktarı ve sıcaklık (örnek)",x:FERM[0],s:[{n:"Gaz",v:FERM[1],c:"var(--isaret)"}],min:0,max:35,u:""})},
 {b:"Enerji ve besin grupları",m:["Karbonhidrat ve yağ başlıca enerji verir; yağ gram başına en çok enerjiyi sağlar. Proteinler önce yapım-onarım içindir, gerektiğinde enerji için de kullanılır. Alınan enerji, harcanandan fazlaysa yağ olarak depolanır."],k:"Yağ en yüksek enerji, protein yapım-onarım.",g:()=>Vbar({t:"Gram başına enerji (kcal, yaklaşık)",d:[["Karbonhidrat",4,"var(--gun)"],["Protein",4,"var(--su)"],["Yağ",9,"var(--isaret)"]],max:10})}],
 d:[{t:"mc",ad:"Deney sonucu",g:"Grafiği yorumla. "+DENEME_NOT,q:[{q:"Grafiğe göre maya en çok hangi sıcaklıkta gaz üretir?",o:["30 °C","0 °C","10 °C","40 °C"],w:"Tepe noktası 30 °C.",v:()=>Vline({t:"Maya: gaz miktarı ve sıcaklık (örnek)",x:FERM[0],s:[{n:"Gaz",v:FERM[1],c:"var(--isaret)"}],min:0,max:35,u:""})},{q:"Hamurun kabarmasını sağlayan gaz hangisidir?",o:["CO₂","O₂","N₂","H₂"],w:"Alkol fermantasyonunun ürünü."}]},
  {t:"esle",ad:"Ürün–fermantasyon",g:"Ürünü, ilgili fermantasyonla eşleştir.",cift:[["Etil alkol","Alkol fermantasyonu"],["Laktik asit","Laktik asit fermantasyonu"],["Yoğurt","Laktik asit bakterileri"],["Ekmek kabarması","Maya CO₂'si"]],w:"Her fermantasyonun ürünü farklı."}],
 o:[{q:"Fermantasyonda 1 glikozdan kaç ATP kazanılır?",o:["2","30","0","100"],w:"Düşük verim."},
    {q:"Gram başına en çok enerjiyi hangi besin verir?",o:["Yağ","Karbonhidrat","Protein","Vitamin"],w:"Yaklaşık 9 kcal."}]}
]);

REG(10,2,34,[
{id:"10.2.1",ad:"Ekosistem Ögeleri",ac:"Ekosistemde abiyotik-biyotik ögeler arasındaki ilişkileri inceler.",b:"kav",
 k:[
 {b:"Ekosistem",m:["<b>Ekosistem</b>, canlıların (biyotik) ve cansız çevrenin (abiyotik) birlikte oluşturduğu sistemdir. Abiyotik: <b>ışık, sıcaklık, su, toprak, pH</b>. Biyotik: bitki, hayvan, mantar, mikroorganizma."],k:"Biyotik + abiyotik = ekosistem.",g:()=>Vunit("10-2")},
 {b:"Seviyeler",m:["Düzen küçükten büyüğe: <b>birey → popülasyon → komünite → ekosistem → biyosfer</b>. Popülasyon aynı türün bireyleri, komünite aynı alandaki tüm popülasyonlardır."],k:"Birey → popülasyon → komünite → ekosistem.",g:()=>Vpiramit({t:"Ekolojik düzenler (alttan küçük)",d:[["Birey","","#7fbf6f"],["Popülasyon","","#9fcf7a"],["Komünite","","#e8d27a"],["Ekosistem","","#f0b45a"],["Biyosfer","","#e07a5a"]]})}],
 d:[{t:"sinif",ad:"Biyotik mi abiyotik mi?",g:"Öğe <b>biyotik</b> mi <b>abiyotik</b> mi?",kat:[{id:"b",ad:"Biyotik",c:"var(--yes)"},{id:"a",ad:"Abiyotik",c:"var(--su)"}],oge:[{t:"Bakteri",k:"b",w:"Canlıdır."},{t:"Sıcaklık",k:"a",w:"Cansız etken."},{t:"Mantar",k:"b",w:"Canlı."},{t:"Işık",k:"a",w:"Cansız etken."},{t:"Toprak pH'ı",k:"a",w:"Kimyasal etken."}]},
  {t:"sirala",ad:"Düzenler",g:"Küçükten büyüğe sırala.",adim:["Birey","Popülasyon","Komünite","Ekosistem","Biyosfer"],w:"Kapsam büyür."}],
 o:[{q:"Aynı türün aynı alandaki bireylerine ne denir?",o:["Popülasyon","Komünite","Ekosistem","Biyosfer"],w:"Popülasyon."},
    {q:"Hangisi abiyotik etkendir?",o:["Sıcaklık","Kurt","Ot","Mantar"],w:"Cansız."}]},

{id:"10.2.2",ad:"Canlılar Arası İlişkiler",ac:"Popülasyon ve komünite etkileşimlerini inceler.",b:"deg",
 k:[
 {b:"Türler arası ilişkiler",m:["<b>Av-avcı:</b> biri yarar, diğeri zarar. <b>Rekabet:</b> iki tür de zarar görebilir. <b>Mutualizm:</b> ikisi de yarar (çiçek-arı). <b>Kommensalizm:</b> biri yarar, diğeri etkilenmez. <b>Parazitlik:</b> parazit yarar, konak zarar görür."],k:"Artı-eksi-sıfır ilişkileri.",g:()=>Vtablo({t:"İlişkiler (A / B)",lw:84,h:["A","B"],r:[["Mutualizm","+","+"],["Kommensalizm","+","0"],["Parazitlik","+","−"],["Rekabet","−","−"],["Av-avcı","+","−"]]})},
 {b:"Popülasyon büyümesi",m:["Sınırsız kaynakta popülasyon üstel artar. Gerçekte <b>taşıma kapasitesi</b> (besin, alan) artışı sınırlar. Av ve avcı sayıları birbirini döngüsel etkiler."],k:"Taşıma kapasitesi büyümeyi sınırlar.",g:()=>Vline({t:"Popülasyon büyümesi (örnek)",x:["1","2","3","4","5","6","7"],s:[{n:"Birey",v:[10,25,60,110,150,165,170],c:"var(--yes)"}],min:0,max:190,u:""})}],
 d:[{t:"sinif",ad:"İlişki türü",g:"İlişkiyi doğru gruba ayır.",kat:[{id:"m",ad:"Mutualizm",c:"var(--yes)"},{id:"p",ad:"Parazitlik",c:"var(--isaret)"},{id:"r",ad:"Rekabet",c:"var(--gun)"}],oge:[{t:"Arı ve çiçek",k:"m",w:"İkisi de yararlanır."},{t:"Bit ve insan",k:"p",w:"Konak zarar görür."},{t:"İki bitkinin ışık için yarışması",k:"r",w:"Kaynak paylaşımı."},{t:"Baklagil ve azot bakterisi",k:"m",w:"Ortak yarar."}]}],
 o:[{q:"Her iki canlının da yarar gördüğü ilişki hangisidir?",o:["Mutualizm","Parazitlik","Rekabet","Av-avcı"],w:"Mutualizm."},
    {q:"Popülasyon artışını sınırlayan kavram hangisidir?",o:["Taşıma kapasitesi","Fotosentez","Mutasyon","Difüzyon"],w:"Kaynaklar sınırlıdır."}]},

{id:"10.2.3",ad:"Enerji Akışı",ac:"Ekosistemde enerji akışını yorumlar.",b:"gra",
 k:[
 {b:"Besin zinciri ve ağı",m:["Enerji <b>üretici → birincil tüketici → ikincil tüketici</b> yönünde akar. Ayrıştırıcılar her basamaktaki ölü maddeyi geri kazandırır. Çok sayıda zincir <b>besin ağını</b> oluşturur."],k:"Üretici → tüketici → ayrıştırıcı.",g:()=>Vgraph({t:"Besin zinciri",h:100,n:[{id:"a",x:40,y:50,w:56,t:"Ot"},{id:"b",x:110,y:50,w:56,t:"Çekirge"},{id:"c",x:180,y:50,w:56,t:"Kurbağa"},{id:"d",x:250,y:50,w:56,t:"Yılan"}],e:[["a","b"],["b","c"],["c","d"]]})},
 {b:"%10 kuralı",m:["Bir basamaktan diğerine enerjinin yaklaşık <b>%10</b>'u geçer; geri kalanı solunumla ısı olarak harcanır. Bu yüzden zincirler kısa kalır ve üst basamaklarda birey sayısı azdır."],k:"Basamak başına ~%10.",g:()=>Vpiramit({t:"Enerji piramidi",d:[["Üretici","10000","#7fbf6f"],["1. tüketici","1000","#f0b45a"],["2. tüketici","100","#e86a6a"],["3. tüketici","10","#a04a7a"]]})}],
 d:[{t:"mc",ad:"Piramidi yorumla",g:"Piramide göre cevapla.",q:[{q:"Üreticide 10000 birim enerji varsa ikincil tüketiciye yaklaşık kaç birim geçer?",o:["100","1000","10","5000"],w:"Her basamakta %10.",v:()=>Vpiramit({t:"Enerji piramidi",d:[["Üretici","10000","#7fbf6f"],["1. tüketici","1000","#f0b45a"],["2. tüketici","100","#e86a6a"]]})}]},
  {t:"sirala",ad:"Zincir",g:"Enerji akış yönünü sırala.",adim:["Ot","Çekirge","Kurbağa","Yılan"],w:"Ot üreticidir."}],
 o:[{q:"Enerjinin basamaklar arasında geçiş oranı yaklaşık nedir?",o:["%10","%90","%50","%100"],w:"Çoğu ısı olur."},
    {q:"Ayrıştırıcıların görevi nedir?",o:["Ölü maddeyi parçalayıp geri kazandırmak","Fotosentez","Avlanmak","Enerji üretmek"],w:"Mantar, bakteri."}]},

{id:"10.2.4",ad:"Madde Döngüleri",ac:"Madde döngülerini modelleyerek ekosistemdeki rolünü açıklar.",b:"har",
 k:[
 {b:"Karbon döngüsü",m:["CO₂, bitkilerce <b>fotosentezle</b> alınır; canlılarda organik maddeye dönüşür; <b>solunum</b>, ayrışma ve yanma ile atmosfere döner. Fosil yakıt yakılması CO₂'yi artırır."],k:"CO₂ ↔ organik madde.",g:()=>Vcycle({t:"Karbon döngüsü",i:["Atmosferde CO₂","Bitki (fotosentez)","Hayvan (besin)","Solunum / ayrışma"],c:"var(--yes)"})},
 {b:"Azot ve su döngüsü",m:["Azotun çoğu atmosferdedir; bitkiler doğrudan kullanamaz. Azot bağlayan bakteriler ve nitrifikasyon onu <b>nitrata</b> çevirir. Su ise <b>buharlaşma → yoğuşma → yağış</b> ile döner."],k:"Azot: bakteri. Su: buharlaşma-yağış.",g:()=>Vcycle({t:"Su döngüsü",i:["Buharlaşma","Yoğuşma","Yağış","Akış / sızma"],c:"var(--su)"})}],
 d:[{t:"sirala",ad:"Su döngüsü",g:"Su döngüsü adımlarını sırala.",adim:["Buharlaşma","Yoğuşma","Yağış","Akış"],w:"Döngü sürer."},
  {t:"esle",ad:"Döngü–süreç",g:"Süreci ilgili döngüyle eşleştir.",cift:[["Fotosentez","Karbon döngüsü"],["Nitrifikasyon","Azot döngüsü"],["Yağış","Su döngüsü"],["Fosil yakıt yanması","Atmosfere CO₂ ekler"]],w:"Süreçler ilişkilidir."}],
 o:[{q:"Atmosferdeki CO₂ canlıya hangi süreçle geçer?",o:["Fotosentez","Solunum","Ayrışma","Terleme"],w:"Fotosentez."},
    {q:"Bitkilerin azotu hangi biçimde alması beklenir?",o:["Nitrat","Serbest N₂","Karbondioksit","Glikoz"],w:"Bakteriler dönüştürür."}]},

{id:"10.2.5-6",ad:"Sürdürülebilirlik ve Tehditler",ac:"Ekolojik sürdürülebilirlik ve tehditleri irdeler.",b:"sor",
 k:[
 {b:"Sürdürülebilirlik",m:["<b>Sürdürülebilirlik</b>, bugünün ihtiyaçlarını gelecek nesillerin kaynaklarını tüketmeden karşılamaktır. Üç ayağı: <b>çevre, toplum, ekonomi</b>."],k:"Bugün kullan, yarını boşa harcama.",g:()=>Vgraph({t:"Sürdürülebilirlik",h:110,n:[{id:"s",x:150,y:56,w:80,t:"Sürdürülebilirlik",f:"color-mix(in srgb,var(--yes) 28%,var(--kart))"},{id:"a",x:50,y:22,w:70,t:"Çevre"},{id:"b",x:250,y:22,w:70,t:"Toplum"},{id:"c",x:150,y:98,w:70,t:"Ekonomi"}],e:[["s","a"],["s","b"],["s","c"]]})},
 {b:"Tehditler",m:["Başlıca tehditler: <b>hava, su, toprak kirliliği</b>, <b>ormansızlaşma</b>, <b>iklim değişikliği</b>, <b>aşırı avlanma</b>, <b>çölleşme</b>. Çoğu insan etkinliğinden kaynaklanır."],k:"İnsan etkisi büyük.",g:()=>Vtablo({t:"Tehdit ve etki",lw:90,h:["Etki"],r:[["Kirlilik","Zehirli birikim"],["Ormansızlaşma","Habitat kaybı"],["İklim değişimi","Isınma"],["Çölleşme","Verim kaybı"]]})}],
 d:[{t:"sinif",ad:"Tehdit mi çözüm mü?",g:"Davranış <b>tehdit</b> mi <b>çözüm</b> mü?",kat:[{id:"t",ad:"Tehdit",c:"var(--isaret)"},{id:"c",ad:"Çözüm",c:"var(--dogru)"}],oge:[{t:"Plansız ormansızlaşma",k:"t",w:"Habitat kaybı."},{t:"Geri dönüşüm",k:"c",w:"Kaynak tasarrufu."},{t:"Aşırı avlanma",k:"t",w:"Tür azalır."},{t:"Yenilenebilir enerji kullanımı",k:"c",w:"Karbon salımını azaltır."}]}],
 o:[{q:"Sürdürülebilirliğin üç ayağı nedir?",o:["Çevre, toplum, ekonomi","Hava, su, toprak","Işık, sıcaklık, nem","Üretici, tüketici, ayrıştırıcı"],w:"Üçü birlikte."},
    {q:"Hangisi çevre tehdididir?",o:["Çölleşme","Geri dönüşüm","Ağaçlandırma","Koruma alanı"],w:"Çölleşme."}]},

{id:"10.2.7",ad:"Ekolojik Ayak İzi",ac:"Ekolojik ayak izini hesaplayarak etkisini yorumlar.",b:"gra",
 k:[
 {b:"Ayak izi nedir?",m:["<b>Ekolojik ayak izi</b>, bir kişinin veya toplumun tükettiği kaynakları sağlamak ve atıklarını yok etmek için gereken doğal alan miktarıdır. Beslenme, ulaşım, enerji ve konut ayak izini belirler."],k:"Tüketim → gereken alan.",g:()=>Vbar({t:"Ayak izi etkenleri (örnek ağırlık %)",d:[["Beslenme",30,"var(--yes)"],["Ulaşım",25,"var(--su)"],["Enerji",30,"var(--gun)"],["Konut",15,"var(--isaret)"]],max:40})},
 {b:"Azaltma yolları",m:["Ayak izini azaltmak için: yerel ve mevsimlik beslenme, toplu taşıma, enerji tasarrufu, <b>azalt-yeniden kullan-geri dönüştür</b> ilkesi. Tüketim alışkanlığı en önemli etkendir."],k:"Daha az tüket, daha çok koru.",g:()=>Vikili(["otomobil","israf","tek kullanımlık"],["toplu taşıma","tasarruf","yeniden kullanım"],"İZİ ARTIRIR","İZİ AZALTIR")}],
 d:[{t:"sinif",ad:"Artırır mı azaltır mı?",g:"Davranış ayak izini <b>artırır</b> mı <b>azaltır</b> mı?",kat:[{id:"a",ad:"Artırır",c:"var(--isaret)"},{id:"z",ad:"Azaltır",c:"var(--dogru)"}],oge:[{t:"Kısa yolculukta bile otomobil kullanmak",k:"a",w:"Karbon salımı."},{t:"Bisiklet ve toplu taşıma",k:"z",w:"Daha az salım."},{t:"Gıdayı israf etmek",k:"a",w:"Kaynak boşa gider."},{t:"Mevsiminde, yerel gıda",k:"z",w:"Taşıma azalır."}]}],
 o:[{q:"Ekolojik ayak izi neyi gösterir?",o:["Tüketim için gereken doğal alanı","Ayak boyutunu","Nüfusu","Yağış miktarını"],w:"Alan ölçüsüdür."},
    {q:"Ayak izini azaltan davranış hangisidir?",o:["Toplu taşıma","İsraf","Tek kullanımlık ürün","Gereksiz tüketim"],w:"Toplu taşıma."}]},

{id:"10.2.8-9",ad:"Doğayı Koru, Atığı Yönet",ac:"Doğal kaynak ve biyoçeşitliliği korumaya yönelik çözümler sunar; atık yönetimini açıklar.",b:"deg",
 k:[
 {b:"Koruma yolları",m:["<b>Yerinde koruma</b> (milli park, doğal sit) ve <b>yer dışı koruma</b> (gen bankası, botanik bahçe, hayvanat bahçesi) birlikte kullanılır. Yasalar, bilinçli tüketim ve çevre eğitimi de önemlidir."],k:"Yerinde ve yer dışı koruma.",g:()=>Vikili(["milli park","doğal sit","koruma alanı"],["gen bankası","botanik bahçesi","tohum bankası"],"YERİNDE","YER DIŞI")},
 {b:"Atık yönetimi",m:["Atık yönetiminin sırası: <b>önleme → azaltma → yeniden kullanma → geri dönüşüm → bertaraf</b>. Organik atıktan <b>kompost</b> yapılabilir. Plastik ve cam ayrı toplanarak geri dönüştürülür. En iyi atık, hiç oluşmayandır."],k:"Önce önle, sonra dönüştür.",g:()=>Vpiramit({t:"Atık hiyerarşisi (üst en iyi)",d:[["Bertaraf","son çare","#c8523a"],["Geri dönüşüm","","#f0b45a"],["Yeniden kullanım","","#bfd97a"],["Önleme","en iyisi","#7fbf6f"]]})}],
 d:[{t:"sirala",ad:"Atık önceliği",g:"Atık yönetiminde adımları <b>en iyiden en sona</b> sırala.",adim:["Önleme","Azaltma","Yeniden kullanma","Geri dönüşüm","Bertaraf"],w:"Önce önleme."},
  {t:"sinif",ad:"Hangi atık nereye?",g:"Atığı uygun gruba ayır.",kat:[{id:"o",ad:"Kompost",c:"var(--yes)"},{id:"g",ad:"Geri dönüşüm",c:"var(--su)"}],oge:[{t:"Meyve kabuğu",k:"o",w:"Organik."},{t:"Cam şişe",k:"g",w:"Dönüşür."},{t:"Çay posası",k:"o",w:"Organik."},{t:"Kâğıt",k:"g",w:"Dönüşür."}]}],
 o:[{q:"Gen bankası hangi koruma türüdür?",o:["Yer dışı koruma","Yerinde koruma","Atık yönetimi","Biyosfer"],w:"Yer dışı."},
    {q:"Atık hiyerarşisinde en öncelikli adım hangisidir?",o:["Önleme","Bertaraf","Geri dönüşüm","Depolama"],w:"Atık oluşmasını önlemek."}]}
]);
