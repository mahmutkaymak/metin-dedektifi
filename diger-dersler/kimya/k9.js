"use strict";
/* KİMYA 9. SINIF · KİM.9.x.y */
const YARI=[["Na","Mg","Al","Si","P","S","Cl"],[186,160,143,118,110,103,99]];
const IE=[["Li","Be","B","C","N","O","F","Ne"],[520,900,800,1086,1402,1314,1681,2081]];
const HID=[["H₂O","H₂S","H₂Se","H₂Te"],[100,-60,-41,-2]];
const BP=[["Eter",35],["Etanol",78],["Su",100]];

REG(9,1,22,[
{id:"9.1.1-2",ad:"Kimya Hayatımızda ve Güvenlik",ac:"Kimyanın günlük hayata katkısını yorumlar; farklı ortamlarda kimyasal kullanımından doğan sorunları güvenlik açısından çözer.",b:"sor",
 k:[
 {b:"Her yerde kimya",m:["Sabun, deterjan, ilaç, gübre, plastik, boya, besin katkıları ve piller kimyanın ürünüdür. Kimya <b>maddenin yapısını, özelliklerini ve değişimlerini</b> inceler. Evdeki temizlik ürünlerinin etiketlerinde içerik ve uyarılar bulunur."],k:"Etiket oku, içeriği bil.",g:()=>Vunit("9-1")},
 {b:"Güvenli kullanım",m:["Kimyasalları <b>etiketine uygun</b> kullan, <b>orijinal kabında</b> sakla, çocuklardan uzak tut. Temizlik ürünlerini <b>birbirine karıştırma</b>: özellikle çamaşır suyu ile asitli veya amonyaklı ürünler zehirli gaz çıkarabilir. İyi havalandır, eldiven ve gözlük kullan."],k:"Karıştırma, havalandır, etiket oku.",g:()=>Vtablo({t:"Güvenli mi tehlikeli mi?",lw:140,h:["Güvenli"],r:[["Etiketi okuyup kullanmak",1],["Çamaşır suyu + asit karıştırmak",0],["Orijinal kapta saklamak",1],["Meşrubat şişesine kimyasal koymak",0]]})}],
 d:[{t:"sec",ad:"Güvenli davranışlar",g:"<b>Güvenli</b> davranışları seç.",oge:[{t:"Kimyasalı kapalı, etiketli kapta saklamak",ok:1},{t:"Temizlik ürünlerini birlikte karıştırmak",ok:0,w:"Zehirli gaz çıkabilir."},{t:"Eldiven takıp pencereyi açmak",ok:1},{t:"Kimyasalı içecek şişesine koymak",ok:0,w:"Yanlışlıkla içilebilir."}]}],
 o:[{q:"Kimya neyi inceler?",o:["Maddenin yapısını, özelliklerini ve değişimlerini","Yalnız canlıları","Yalnız yıldızları","Yalnız kuvveti"],w:"Madde."},
    {q:"Temizlik ürünleri için hangisi doğrudur?",o:["Birbirine karıştırılmamalıdır","Karıştırılırsa daha iyi temizler","Etiket okunmaz","Çocuk erişebilir"],w:"Tehlikeli gaz çıkabilir."}]},

{id:"9.1.3",ad:"Atom Modelleri Değişti",ac:"Atom kuramlarının varsayımlarıyla bilimsel bilginin değişebileceğini çıkarır.",b:"sor",
 k:[
 {b:"Zaman çizelgesi",m:["<b>Dalton</b> (1803): atom bölünmez küredir. <b>Thomson</b> (1897): elektronu buldu, \"üzümlü kek\" modeli. <b>Rutherford</b> (1911): atomun merkezinde küçük, yüklü <b>çekirdek</b> var. <b>Bohr</b> (1913): elektronlar belirli enerjili yörüngelerde. <b>Modern model</b> (1920'ler): elektronlar <b>orbitallerde</b> bulunma olasılığıyla anlatılır."],k:"Yeni kanıt → yeni model.",g:()=>Vseri({t:"Atom modelleri",ev:[["1803","Dalton","var(--gun)"],["1897","Thomson","var(--su)"],["1911","Rutherford","var(--isaret)"],["1913","Bohr","var(--yes)"]],h:140})},
 {b:"Bilim değişir",m:["Her model, o günkü deney verilerini açıkladı; yeni deneyler eski modelin eksiğini gösterince model <b>geliştirildi</b>. Bilimsel bilgi <b>kesin ve değişmez değil</b>, kanıtla sınanabilir ve gelişebilir."],k:"Model kanıtla gelişir.",g:()=>Vatom({z:3,not:"Bohr modeli"})}],
 d:[{t:"esle",ad:"Bilim insanı–katkı",g:"Bilim insanını katkısıyla eşleştir.",cift:[["Dalton","Atom bölünmez küre"],["Thomson","Elektronun keşfi"],["Rutherford","Atom çekirdeği"],["Bohr","Enerji düzeyli yörüngeler"]],w:"Her model bir adım."},
  {t:"sirala",ad:"Zaman",g:"Modelleri <b>eskiden yeniye</b> sırala.",adim:["Dalton","Thomson","Rutherford","Bohr"],w:"1803 → 1913."}],
 o:[{q:"Atomun merkezinde çekirdek bulunduğunu ileri süren bilim insanı kimdir?",o:["Rutherford","Dalton","Thomson","Bohr"],w:"Rutherford."},
    {q:"Atom modellerinin değişmesi neyi gösterir?",o:["Bilimsel bilginin gelişebileceğini","Bilimin yanlış olduğunu","Deneyin gereksizliğini","Modellerin sabit olduğunu"],w:"Kanıtla değişir."}]},

{id:"9.1.4-5",ad:"Orbitaller ve Elektron Dizilimi",ac:"Atom orbitallerinin enerjilerini tahmin eder; elektronların orbitalleri doldurma kuralını çıkarır.",b:"har",
 k:[
 {b:"Enerji sırası",m:["Elektronlar <b>en düşük enerjili orbitalden</b> başlayarak dolar: <b>1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p</b>. 4s, 3d'den önce dolar. s orbitali en çok <b>2</b>, p <b>6</b>, d <b>10</b> elektron alır."],k:"Aufbau: düşük enerjiden yükseğe.",g:()=>Vdoldur({e:11,t:"11Na: 1s² 2s² 2p⁶ 3s¹"})},
 {b:"Kurallar",m:["<b>Pauli:</b> bir orbitalde en çok 2 elektron bulunur ve ters spinlidir (↑↓). <b>Hund:</b> aynı enerjili orbitallerde (örn. 2p'nin üçü) önce her orbitale <b>birer</b> elektron girer, sonra eşleşir. Örnek: ₇N: 1s² 2s² 2p³ (üç 2p'de birer elektron)."],k:"Önce tek tek, sonra çift.",g:()=>Vdoldur({e:7,t:"7N: 1s² 2s² 2p³ (Hund)"})}],
 d:[{t:"mc",ad:"Dizilim yaz",g:"Cevapla.",q:[{q:"₁₁Na elementinin elektron dizilimi hangisidir?",o:["1s² 2s² 2p⁶ 3s¹","1s² 2s² 2p⁶ 3s²","1s² 2s² 2p⁵ 3s²","1s² 2s¹ 2p⁶ 3s²"],w:"11 elektron.",v:()=>Vdoldur({e:11,t:"11Na"})},{q:"3p orbitalleri toplam kaç elektron alabilir?",o:["6","2","10","3"],w:"3 orbital × 2."}]},
  {t:"sirala",ad:"Doldurma sırası",g:"Orbitalleri <b>doldurma sırasına</b> göre diz.",adim:["1s","2s","2p","3s","3p","4s"],w:"4s, 3d'den önce."}],
 o:[{q:"Bir orbitalde en çok kaç elektron bulunur?",o:["2","1","6","8"],w:"Pauli."},
    {q:"Hund kuralına göre hangisi doğrudur?",o:["Eş enerjili orbitallere önce birer elektron girer","Önce eşleşme olur","Elektronlar rastgele dolar","s orbitali p'den sonra dolar"],w:"Tek tek."}]},

{id:"9.1.6-7",ad:"Periyodik Tablo ve İyonlar",ac:"Elektron dizilimini elementin periyodik tablodaki yeriyle ilişkilendirir; elektron dizilimlerinden iyon oluşumunu çıkarır.",b:"har",
 k:[
 {b:"Tablodaki yer",m:["<b>Periyot numarası</b> = elektron bulunan en dış enerji düzeyi. <b>A grubu numarası</b> = <b>değerlik elektron sayısı</b>. ₁₁Na: 2·8·1 → <b>3. periyot, 1A</b>. ₁₇Cl: 2·8·7 → <b>3. periyot, 7A</b>."],k:"Periyot: kabuk sayısı. Grup: değerlik e⁻.",g:()=>Vperiyodik({t:"Na ve Cl'nin yeri",hl:{Na:"#ffd966",Cl:"#ffd966"}})},
 {b:"İyon oluşumu",m:["Atomlar <b>soy gaz dizilimine</b> ulaşmak ister. Na bir elektron verip <b>Na⁺</b>, Cl bir elektron alıp <b>Cl⁻</b> olur. Metaller genelde <b>elektron verip katyon</b>, ametaller <b>elektron alıp anyon</b> oluşturur."],k:"Verir: +. Alır: −.",g:()=>Vbag({tur:"iyonik"})}],
 d:[{t:"mc",ad:"Yer ve iyon",g:"Cevapla.",q:[{q:"Elektron dizilimi 2·8·6 olan element tabloda nerededir?",o:["3. periyot, 6A","2. periyot, 6A","3. periyot, 8A","6. periyot, 3A"],w:"3 kabuk, 6 değerlik."},{q:"₁₂Mg atomu iyon oluştururken ne yapar?",o:["2 elektron verir (Mg²⁺)","2 elektron alır","1 elektron verir","Değişmez"],w:"2 değerlik e⁻."}]},
  {t:"sinif",ad:"Katyon mu anyon mu?",g:"Atom iyon oluştururken <b>katyon</b> mu <b>anyon</b> mu verir?",kat:[{id:"k",ad:"Katyon (+)",c:"var(--isaret)"},{id:"a",ad:"Anyon (−)",c:"var(--su)"}],oge:[{t:"Na",k:"k",w:"1 e⁻ verir."},{t:"Cl",k:"a",w:"1 e⁻ alır."},{t:"Ca",k:"k",w:"2 e⁻ verir."},{t:"O",k:"a",w:"2 e⁻ alır."}]}],
 o:[{q:"A grubu numarası neyi gösterir?",o:["Değerlik elektron sayısını","Proton sayısını","Nötron sayısını","Periyodu"],w:"Değerlik e⁻."},
    {q:"Cl atomu iyon olurken nasıl bir yük kazanır?",o:["−1","+1","+2","0"],w:"1 e⁻ alır."}]},

{id:"9.1.8",ad:"Periyodik Özellikler",ac:"Periyodik özelliklerin tabloda nasıl değiştiğini analiz eder.",b:"gra",
 k:[
 {b:"Atom yarıçapı",m:["Aynı <b>periyotta soldan sağa</b> çekirdek yükü artar, elektronlar daha çok çekilir; <b>yarıçap küçülür</b>. Aynı <b>grupta yukarıdan aşağıya</b> enerji düzeyi sayısı artar; <b>yarıçap büyür</b>. Değerler yaklaşıktır (pm)."],k:"Periyotta küçülür, grupta büyür.",g:()=>Vline({t:"3. periyotta atom yarıçapı (pm, yaklaşık)",x:YARI[0],s:[{n:"yarıçap",v:YARI[1],c:"var(--su)"}],min:80,max:200,u:""})},
 {b:"İyonlaşma enerjisi",m:["<b>İyonlaşma enerjisi</b>, gaz hâlindeki atomdan bir elektron koparmak için gereken enerjidir. Periyotta genelde <b>artar</b> (küçük atom elektronu sıkı tutar), grupta aşağı inildikçe <b>azalır</b>. Küçük sapmalar (Be→B, N→O) vardır. <b>Elektronegatiflik</b> de periyotta artar, grupta azalır; en yüksek F'dir."],k:"Sağ üst köşeye doğru artar.",g:()=>Vline({t:"2. periyot 1. iyonlaşma enerjisi (kJ/mol, yaklaşık)",x:IE[0],s:[{n:"İE₁",v:IE[1],c:"var(--isaret)"}],min:0,max:2200,u:""})},
 {b:"Tabloda eğilim",m:["Soy gazların iyonlaşma enerjisi en yüksektir. Alkali metaller elektron vermeye en yatkın olanlardır; bu yüzden en tepkimeye yatkın metallerdir."],k:"Alkali: en kolay verir. Halojen: en kolay alır.",g:()=>Vperiyodik({t:"Eğilim yönü",ok:"period",oka:"iyonlaşma enerjisi ve elektronegatiflik artar"})}],
 d:[{t:"mc",ad:"Grafik yorumu",g:"Grafiğe göre cevapla. "+DENEME_NOT,q:[{q:"Grafiğe göre 3. periyotta soldan sağa atom yarıçapı nasıl değişir?",o:["Azalır","Artar","Değişmez","Önce azalır sonra artar"],w:"Çekirdek yükü artar.",v:()=>Vline({t:"3. periyotta atom yarıçapı (pm, yaklaşık)",x:YARI[0],s:[{n:"yarıçap",v:YARI[1],c:"var(--su)"}],min:80,max:200,u:""})},{q:"Hangisinin atom yarıçapı daha büyüktür?",o:["K","Na","Li","H"],w:"Grupta aşağı büyür."}]},
  {t:"sirala",ad:"Büyüklük",g:"Atom yarıçapını <b>büyükten küçüğe</b> sırala.",adim:["Na","Mg","Al","Cl"],w:"Periyotta soldan sağa küçülür."}],
 o:[{q:"Periyotta soldan sağa elektronegatiflik nasıl değişir?",o:["Artar","Azalır","Değişmez","Sıfırlanır"],w:"Artar."},
    {q:"En yüksek elektronegatifliğe sahip element hangisidir?",o:["F","Cs","Na","He"],w:"Flor."}]}
]);

REG(9,2,38,[
{id:"9.2.1",ad:"Metalik Bağ",ac:"Metalik bağın oluşumuna ilişkin gözlemlerden çıkarım yapar.",b:"kav",
 k:[
 {b:"Elektron denizi",m:["Metal atomları değerlik elektronlarını serbest bırakır; geride <b>pozitif yüklü iyonlar</b> kalır. Elektronlar bu iyonlar arasında <b>serbestçe dolaşır</b> (elektron denizi). Bu çekim <b>metalik bağdır</b>."],k:"Katyonlar + serbest elektronlar.",g:()=>Vbag({tur:"metalik"})},
 {b:"Özellikleri",m:["Elektronlar serbest olduğu için metaller <b>elektriği ve ısıyı iyi iletir</b>. Katyon katmanları kayabildiğinden <b>tel çekilir, levha dövülür</b>. Parlaklık da serbest elektronlarla ilgilidir. Cıva dışındaki metaller oda sıcaklığında katıdır."],k:"İletken, dövülebilir, işlenebilir.",g:()=>Vikili(["elektriği iletir","ısıyı iletir","tel ve levha olur","parlaktır"],["bağ: metalik","elektron denizi"],"ÖZELLİK","NEDEN")}],
 d:[{t:"sec",ad:"Metaller",g:"Metallerin <b>doğru</b> özelliklerini seç.",oge:[{t:"Elektriği iletir.",ok:1},{t:"Serbest elektron içerir.",ok:1},{t:"Kırılgandır.",ok:0,w:"Dövülebilirdir."},{t:"Telcik hâline getirilebilir.",ok:1}]}],
 o:[{q:"Metalik bağda elektronlar nasıldır?",o:["Serbestçe dolaşır","Tek atoma bağlı","Paylaşılmaz","Çekirdekten kopmaz"],w:"Elektron denizi."},
    {q:"Metallerin elektriği iletmesinin nedeni nedir?",o:["Serbest elektronlar","Düşük yoğunluk","Kırılganlık","Bağsız olması"],w:"Serbest elektron."}]},

{id:"9.2.2",ad:"İyonik Bağ",ac:"Gözlemlerden iyonik bağ oluşumunu tahmin eder.",b:"kav",
 k:[
 {b:"Elektron aktarımı",m:["<b>Metal</b> elektron verir, <b>ametal</b> alır. Oluşan zıt yüklü <b>iyonlar elektriksel çekimle</b> bağlanır. Na + Cl → Na⁺ + Cl⁻ → NaCl. Bileşiğin toplam yükü 0'dır."],k:"Metal + ametal → iyonik bileşik.",g:()=>Vbag({tur:"iyonik"})},
 {b:"Özellikleri",m:["İyonik bileşikler oda sıcaklığında <b>katıdır</b>, erime-kaynama noktaları <b>yüksektir</b>, <b>kırılgandır</b>. Katıyken iletmez; <b>erimiş veya çözelti hâlinde</b> iyonlar hareket ettiği için iletir. Sofra tuzu (NaCl) tipik örnektir."],k:"Katıda yalıtkan, çözeltide iletken.",g:()=>Vtablo({t:"İyonik bileşik özellikleri",lw:100,h:["Katı","Çözelti"],r:[["Elektrik iletimi","✗","✓"],["Erime noktası","yüksek","—"],["Mekanik","kırılgan","—"]].map(r=>[r[0],r[1]==="✗"?0:r[1],r[2]==="✓"?1:r[2]])})}],
 d:[{t:"sinif",ad:"İyonik mi?",g:"Bileşik iyonik mi, değil mi?",kat:[{id:"i",ad:"İyonik",c:"var(--gun)"},{id:"d",ad:"İyonik değil",c:"var(--su)"}],oge:[{t:"NaCl",k:"i",w:"Metal + ametal."},{t:"H₂O",k:"d",w:"İki ametal."},{t:"MgO",k:"i",w:"Metal + ametal."},{t:"CO₂",k:"d",w:"İki ametal."}]}],
 o:[{q:"İyonik bileşik hangi hâlde elektriği iletir?",o:["Çözelti veya eriyik","Katı","Her hâlde iletmez","Yalnız gaz"],w:"İyonlar hareket eder."},
    {q:"Hangisi iyonik bağlı bir bileşiktir?",o:["NaCl","H₂","CH₄","O₂"],w:"Metal + ametal."}]},

{id:"9.2.3-4",ad:"Kovalent Bağ ve Lewis Yapısı",ac:"Gözlemlerden kovalent bağ oluşumunu tahmin eder; moleküllerin Lewis nokta yapılarını çıkarır.",b:"har",
 k:[
 {b:"Ortak çift",m:["<b>Ametal atomları</b> elektronlarını <b>paylaşarak</b> soy gaz dizilimine ulaşır. Paylaşılan çift <b>kovalent bağdır</b>. Tek bağ (H–H), çift bağ (O=O, CO₂'de C=O) ve üçlü bağ (N≡N) vardır."],k:"Ametal + ametal: paylaşım.",g:()=>Vbag({tur:"kovalent"})},
 {b:"Lewis yapısı",m:["Lewis yapısında <b>değerlik elektronları nokta</b>, bağlar <b>çizgi</b> olarak gösterilir. Bağ yapmayan elektron çiftleri <b>ortaklanmamış çifttir</b>. Örnek: H₂O'da 2 bağ, O üzerinde 2 ortaklanmamış çift; NH₃'te 3 bağ, N üzerinde 1 çift."],k:"Bağ çizgi, ortaklanmamış çift nokta.",g:()=>Vlewis({tur:"su"})},
 {b:"Diğer örnekler",m:["<b>CO₂:</b> C iki çift bağ yapar. <b>CH₄:</b> C dört tek bağ yapar. Her atom (H hariç) <b>sekiz elektronla</b> (oktet) duraylı olur; H iki elektronla (dublet)."],k:"Oktet: 8 elektron.",g:()=>Vlewis({tur:"co2"})}],
 d:[{t:"mc",ad:"Lewis yorumu",g:"Cevapla.",q:[{q:"NH₃ molekülünde azot üzerinde kaç ortaklanmamış elektron çifti vardır?",o:["1","0","2","3"],w:"5 değerlik e⁻: 3 bağ + 1 çift.",v:()=>Vlewis({tur:"nh3"})},{q:"CO₂ molekülünde C ile O arasında nasıl bağ vardır?",o:["Çift bağ","Tek bağ","Üçlü bağ","İyonik bağ"],w:"C=O."}]},
  {t:"sinif",ad:"Bağ türü",g:"Bağ <b>kovalent</b> mı <b>iyonik</b> mi?",kat:[{id:"k",ad:"Kovalent",c:"var(--su)"},{id:"i",ad:"İyonik",c:"var(--gun)"}],oge:[{t:"H₂O",k:"k",w:"Ametal-ametal."},{t:"NaCl",k:"i",w:"Metal-ametal."},{t:"CH₄",k:"k",w:"Ametal-ametal."},{t:"CaO",k:"i",w:"Metal-ametal."}]}],
 o:[{q:"Kovalent bağ nasıl oluşur?",o:["Elektron paylaşımıyla","Elektron aktarımıyla","Çekirdek birleşmesiyle","Proton alışverişiyle"],w:"Ortak çift."},
    {q:"Su molekülünde oksijen üzerinde kaç ortaklanmamış çift bulunur?",o:["2","1","0","3"],w:"6 değerlik e⁻."}]},

{id:"9.2.5",ad:"Polar ve Apolar Moleküller",ac:"Molekülleri polar ve apolar olarak sınıflandırır.",b:"kav",
 k:[
 {b:"Elektronegatiflik farkı",m:["Bağdaki atomlar farklı elektronegatifse elektronlar daha elektronegatif atoma kayar: <b>kısmi yükler (δ+, δ−)</b>. Her bağın bir <b>dipolü</b> vardır. Molekülün <b>geometrisi</b> bu dipolleri toplar."],k:"Bağ polar olabilir, molekül apolar olabilir.",g:()=>Vmolekul2({tur:"su"})},
 {b:"Geometri belirler",m:["<b>CO₂</b> doğrusaldır; zıt dipoller birbirini götürür, molekül <b>apolardır</b>. <b>H₂O</b> kıvrıktır; dipoller toplanır, <b>polardır</b>. <b>CH₄</b> simetriktir (apolar), <b>NH₃</b> piramittir (polar). Aynı atomlu moleküller (O₂, N₂) apolardır."],k:"Simetrik → apolar. Simetrisiz → polar.",g:()=>Vmolekul2({tur:"co2"})}],
 d:[{t:"sinif",ad:"Polar mı apolar mı?",g:"Molekül <b>polar</b> mı <b>apolar</b> mı?",kat:[{id:"p",ad:"Polar",c:"var(--isaret)"},{id:"a",ad:"Apolar",c:"var(--su)"}],oge:[{t:"H₂O",k:"p",w:"Kıvrık."},{t:"CO₂",k:"a",w:"Doğrusal, simetrik."},{t:"CH₄",k:"a",w:"Simetrik."},{t:"NH₃",k:"p",w:"Piramit."},{t:"O₂",k:"a",w:"Aynı atom."}]}],
 o:[{q:"Hangisi apolar moleküldür?",o:["CO₂","H₂O","NH₃","HCl"],w:"Dipoller götürülür."},
    {q:"Polarlığı belirleyen iki etken hangisidir?",o:["Bağ polarlığı ve geometri","Renk ve koku","Kütle ve hacim","Yoğunluk ve sıcaklık"],w:"İkisi birlikte."}]},

{id:"9.2.6",ad:"Bileşik Adlandırma",ac:"Bileşiklerin adlandırma kurallarını uygular.",b:"kav",
 k:[
 {b:"İyonik bileşik",m:["Önce <b>katyonun adı</b>, sonra <b>anyonun adı</b> söylenir; ametalin sonuna <b>-ür</b> eklenir. NaCl <b>sodyum klorür</b>, CaF₂ <b>kalsiyum florür</b>, MgO <b>magnezyum oksit</b>, K₂S <b>potasyum sülfür</b>."],k:"Metal adı + ametal adı + ür.",g:()=>Vtablo({t:"İyonik bileşik adları",lw:78,h:["Ad"],r:[["NaCl","sodyum klorür"],["CaF₂","kalsiyum florür"],["MgO","magnezyum oksit"],["K₂S","potasyum sülfür"]]})},
 {b:"Kovalent bileşik",m:["Atom sayıları <b>Yunanca önekle</b> belirtilir: mono-, di-, tri-, tetra-, penta-. CO <b>karbon monoksit</b>, CO₂ <b>karbon dioksit</b>, SO₃ <b>kükürt trioksit</b>, N₂O₅ <b>diazot pentaoksit</b>. Başta \"mono\" genelde söylenmez."],k:"Sayı = Yunanca önek.",g:()=>Vtablo({t:"Kovalent bileşik adları",lw:78,h:["Ad"],r:[["CO","karbon monoksit"],["CO₂","karbon dioksit"],["SO₃","kükürt trioksit"],["N₂O₅","diazot pentaoksit"]]})}],
 d:[{t:"esle",ad:"Formül–ad",g:"Formülü adıyla eşleştir.",cift:[["NaCl","Sodyum klorür"],["CO₂","Karbon dioksit"],["MgO","Magnezyum oksit"],["N₂O₅","Diazot pentaoksit"]],w:"Kurallara dikkat."}],
 o:[{q:"CaF₂ bileşiğinin adı nedir?",o:["Kalsiyum florür","Kalsiyum diflorür","Kalsiyum oksit","Kalsiyum klorür"],w:"İyonik bileşik."},
    {q:"SO₃ bileşiğinin adı nedir?",o:["Kükürt trioksit","Sülfür oksit","Kükürt dioksit","Kükürt monoksit"],w:"3 oksijen."}]},

{id:"9.2.7-8",ad:"Molekül Arası Etkileşimler",ac:"Molekül arası etkileşimleri sınıflandırır; etkileşimlerin katıların özelliklerine etkisini çıkarır.",b:"kav",
 k:[
 {b:"Üç tür etkileşim",m:["<b>London (apolar–apolar):</b> geçici, zayıf; her molekülde vardır, büyük moleküllerde güçlenir. <b>Dipol–dipol (polar–polar):</b> orta. <b>Hidrojen bağı:</b> H atomu F, O veya N'ye bağlıysa; molekül arası en güçlü çekim (H₂O, NH₃, HF)."],k:"London < dipol-dipol < H bağı.",g:()=>Vmolekul2({tur:"hbag"})},
 {b:"Hidrürlerin kaynama noktası",m:["Grup 16 hidrürlerinde (H₂S, H₂Se, H₂Te) kaynama noktası molekül büyüdükçe artar; ama <b>H₂O</b> hidrojen bağı nedeniyle <b>çok yüksek</b> kaynar. Değerler yaklaşıktır (°C)."],k:"H bağı kaynama noktasını yükseltir.",g:()=>Vline({t:"Grup 16 hidrürlerinin kaynama noktası (°C, yaklaşık)",x:HID[0],s:[{n:"Kaynama",v:HID[1],c:"var(--isaret)"}],min:-80,max:120,u:""})},
 {b:"Katılarda",m:["Katıların türü bağ ve etkileşimlere göre değişir: <b>iyonik katılar</b> (NaCl) sert, yüksek erime noktalı; <b>kovalent ağ katıları</b> (elmas, kuvars) çok sert; <b>molekül katılar</b> (buz, iyot) düşük erime noktalı; <b>metalik katılar</b> iletken ve dövülebilir."],k:"Bağ gücü → erime noktası.",g:()=>Vtablo({t:"Katı türleri",lw:92,h:["Erime nk."],r:[["İyonik (NaCl)","yüksek"],["Kovalent ağ (elmas)","çok yüksek"],["Molekül (buz)","düşük"],["Metalik (Fe)","yüksek"]]})}],
 d:[{t:"mc",ad:"Grafik yorumu",g:"Grafiğe göre cevapla. "+DENEME_NOT,q:[{q:"Grafikte H₂O'nun kaynama noktasının yüksek olmasının nedeni nedir?",o:["Hidrojen bağı","London kuvvetleri","İyonik bağ","Metalik bağ"],w:"O–H···O.",v:()=>Vline({t:"Grup 16 hidrürlerinin kaynama noktası (°C, yaklaşık)",x:HID[0],s:[{n:"Kaynama",v:HID[1],c:"var(--isaret)"}],min:-80,max:120,u:""})}]},
  {t:"sinif",ad:"Etkileşim türü",g:"Maddede başlıca hangi etkileşim vardır?",kat:[{id:"l",ad:"London",c:"var(--su)"},{id:"d",ad:"Dipol-dipol",c:"var(--gun)"},{id:"h",ad:"Hidrojen bağı",c:"var(--isaret)"}],oge:[{t:"CH₄",k:"l",w:"Apolar."},{t:"HCl",k:"d",w:"Polar."},{t:"H₂O",k:"h",w:"O–H."},{t:"NH₃",k:"h",w:"N–H."},{t:"O₂",k:"l",w:"Apolar."}]}],
 o:[{q:"Hidrojen bağı için H atomu hangi atoma bağlı olmalıdır?",o:["F, O veya N","C","Cl","Na"],w:"F, O, N."},
    {q:"Hangi madde türü elektriği katıyken de iletir?",o:["Metalik katı","İyonik katı","Molekül katı","Elmas"],w:"Serbest elektron."}]},

{id:"9.2.9-10",ad:"Buhar Basıncı ve Kaynama",ac:"Sıvıların buhar basıncını ve kaynama noktasını etkileyen faktörler hakkında hipotez kurar, kanıtla açıklar.",b:"deg",
 k:[
 {b:"Buhar basıncı",m:["Kapalı kapta sıvı yüzeyinden buharlaşanlar ve yoğuşanlar dengeye gelir; buharın yaptığı basınç <b>buhar basıncıdır</b>. <b>Sıcaklık artınca artar</b>. Molekül arası çekim <b>zayıfsa</b> sıvı kolay buharlaşır, buhar basıncı yüksektir (eter > etanol > su)."],k:"Zayıf çekim → yüksek buhar basıncı.",g:()=>Vbar({t:"20 °C buhar basıncı (kPa, yaklaşık)",d:[["Eter",58,"var(--isaret)"],["Etanol",6,"var(--gun)"],["Su",2.3,"var(--su)"]],max:65})},
 {b:"Kaynama noktası",m:["Sıvının buhar basıncı <b>dış basınca eşit</b> olunca sıvı kaynar. Dış basınç düşerse (yüksek dağ) kaynama noktası <b>düşer</b>. Molekül arası çekim güçlüyse kaynama noktası <b>yüksektir</b>."],k:"Buhar basıncı = dış basınç → kaynar.",g:()=>Vbar({t:"Kaynama noktası (°C, 1 atm)",d:[["Eter",35,"var(--isaret)"],["Etanol",78,"var(--gun)"],["Su",100,"var(--su)"]],max:110})}],
 d:[{t:"mc",ad:"Yorumla",g:"Cevapla.",q:[{q:"Eter, etanol ve sudan hangisinin buhar basıncı en yüksektir?",o:["Eter","Etanol","Su","Hepsi eşit"],w:"Çekim en zayıf.",v:()=>Vbar({t:"20 °C buhar basıncı (kPa, yaklaşık)",d:[["Eter",58,"var(--isaret)"],["Etanol",6,"var(--gun)"],["Su",2.3,"var(--su)"]],max:65})},{q:"Yüksek dağda su neden daha düşük sıcaklıkta kaynar?",o:["Dış basınç düşüktür","Su azalır","Işık fazladır","Rüzgâr vardır"],w:"Buhar basıncı daha erken eşitlenir."}]},
  {t:"sirala",ad:"Kaynama noktası",g:"Kaynama noktasını <b>düşükten yükseğe</b> sırala.",adim:["Eter","Etanol","Su"],w:"35 < 78 < 100 °C."}],
 o:[{q:"Sıcaklık artınca sıvının buhar basıncı nasıl değişir?",o:["Artar","Azalır","Değişmez","Sıfırlanır"],w:"Artar."},
    {q:"Sıvı ne zaman kaynar?",o:["Buhar basıncı dış basınca eşit olunca","Isı verilince","Renk değişince","Hacim artınca"],w:"Eşitlenince."}]},

{id:"9.2.11-13",ad:"Viskozite, Yüzey Gerilimi, Adezyon-Kohezyon",ac:"Sıvıların viskozitesini, yüzey gerilimini ve adezyon-kohezyon kuvvetlerini inceler.",b:"mek",
 k:[
 {b:"Viskozite",m:["<b>Viskozite</b> sıvının akmaya karşı direncidir (akışkanlık tersidir). Molekül arası çekim <b>güçlüyse</b> viskozite <b>yüksektir</b> (bal, zeytinyağı). <b>Sıcaklık artınca</b> viskozite <b>azalır</b>: sıcak bal daha rahat akar."],k:"Sıcak → daha akışkan.",g:()=>Vtablo({t:"Viskozite (kıyas)",lw:92,h:["Akış"],r:[["Su","çabuk"],["Zeytinyağı","yavaş"],["Bal","çok yavaş"],["Sıcak bal","daha hızlı"]]})},
 {b:"Yüzey gerilimi",m:["Sıvı yüzeyindeki moleküller yalnız aşağıya ve yanlara çekilir; yüzey gergin bir zar gibi davranır: <b>yüzey gerilimi</b>. Su damlası küre olur, su sürüngeni suda yürür, iğne yüzer. <b>Sabun</b> ve <b>sıcaklık artışı</b> yüzey gerilimini azaltır."],k:"Sabun yüzey gerilimini düşürür.",g:()=>Vtoon({a:"Su sürüngeni suya nasıl batmıyor?",b:"Su yüzeyi gergin bir zar gibi: yüzey gerilimi. Sabun damlatırsan batar.",al:"Yüzey gerilimi"})},
 {b:"Adezyon ve kohezyon",m:["<b>Kohezyon</b> aynı cins moleküllerin birbirini çekmesi, <b>adezyon</b> farklı cins moleküllerin (su–cam) çekmesidir. Su cama yapışır, kenarlardan yükselir (çukur menisküs); cıva kendi içinde çekilir (tümsek menisküs). İnce borularda sıvı yükselmesi (<b>kapilarite</b>) bitkilerde suyun taşınmasına yardım eder."],k:"Adezyon > kohezyon → su yükselir.",g:()=>Vikili(["su-cam: adezyon güçlü","çukur menisküs","kılcal borada yükselir"],["cıva: kohezyon güçlü","tümsek menisküs","kılcal borada alçalır"],"SU","CIVA")}],
 d:[{t:"sinif",ad:"Hangi özellik?",g:"Olay hangi özelliğe aittir?",kat:[{id:"v",ad:"Viskozite",c:"var(--gun)"},{id:"y",ad:"Yüzey gerilimi",c:"var(--su)"},{id:"k",ad:"Adezyon-kohezyon",c:"var(--yes)"}],oge:[{t:"Balın yavaş akması",k:"v",w:"Akma direnci."},{t:"İğnenin suda yüzmesi",k:"y",w:"Yüzey zarı."},{t:"Suyun kılcal boruda yükselmesi",k:"k",w:"Adezyon."},{t:"Yağın soğukta koyulaşması",k:"v",w:"Sıcaklıkla azalır."}]},
  {t:"mc",ad:"Deney yorumla",g:"Cevapla.",q:[{q:"Sıcaklık artırılırsa bir sıvının viskozitesi nasıl değişir?",o:["Azalır","Artar","Değişmez","Önce artar"],w:"Moleküller daha serbest."}]}],
 o:[{q:"Sabun suyun yüzey gerilimini nasıl etkiler?",o:["Azaltır","Artırır","Değiştirmez","Sıfırlar"],w:"Yüzey aktif madde."},
    {q:"Viskozite neyi ifade eder?",o:["Akmaya karşı direnci","Yoğunluğu","Kaynama noktasını","Renk koyuluğunu"],w:"Akışa direnç."}]}
]);

REG(9,3,8,[
{id:"9.3.1-2",ad:"Nanoparçacıklar ve Çevre",ac:"Evsel atıklardan metal nanoparçacık elde etme deneyini planlar; metal, alaşım ve nanoparçacıkların ekosistem etkilerine yönelik sorunları çözer.",b:"sor",
 k:[
 {b:"Nano nedir?",m:["<b>Nanoparçacık</b>, boyutu yaklaşık 1–100 nanometre olan parçacıktır (1 nm = metrenin milyarda biri). Aynı maddenin nano boyutta özellikleri değişir: gümüş nanoparçacıklar mikropları öldürür. Bazı yöntemlerle <b>gümüş ve bakır nanoparçacıklar</b> atık maddelerden de üretilebilir; deney planlarken yöntem, kaynak ve güvenlik düşünülür."],k:"Nano: milyarda bir metre.",g:()=>Vunit("9-3")},
 {b:"Ekosistem etkisi",m:["Atık sularda biriken <b>ağır metaller</b> (kurşun, cıva, kadmiyum) besin zincirinde birikir. <b>Nanoparçacıklar</b> sudan süzülmesi zor olabilir. Çözüm önerileri: kaynakta azaltma, arıtma, geri kazanım, güvenli kullanım ve mevzuat. Öneriler kanıtla ve etkisiyle birlikte değerlendirilir."],k:"Kaynakta azalt, arıt, geri kazan.",g:()=>Vgraph({t:"Birikim zinciri",h:100,n:[{id:"a",x:40,y:50,w:52,t:"Su"},{id:"b",x:110,y:50,w:52,t:"Plankton"},{id:"c",x:180,y:50,w:52,t:"Balık"},{id:"d",x:255,y:50,w:70,t:"İnsan"}],e:[["a","b"],["b","c"],["c","d"]]})}],
 d:[{t:"sinif",ad:"Sorun mu çözüm mü?",g:"İfade <b>sorun</b> mu <b>çözüm</b> mü?",kat:[{id:"s",ad:"Sorun",c:"var(--isaret)"},{id:"c",ad:"Çözüm",c:"var(--dogru)"}],oge:[{t:"Atık sularda ağır metal birikmesi",k:"s",w:"Ekosistemi zehirler."},{t:"Endüstriyel atık suyun arıtılması",k:"c",w:"Metal tutulur."},{t:"Nanoparçacıkların kontrolsüz salımı",k:"s",w:"Süzülmesi zor."},{t:"Pil ve metalleri geri dönüştürmek",k:"c",w:"Doğaya karışmaz."}]}],
 o:[{q:"Nanometre kaç metredir?",o:["10⁻⁹","10⁻³","10⁻⁶","10⁹"],w:"Milyarda bir."},
    {q:"Ağır metallerin ekosistemdeki en önemli etkisi nedir?",o:["Besin zincirinde birikmesi","Havayı soğutması","Suyu tatlandırması","Işığı artırması"],w:"Zincirde birikir."}]}
]);
