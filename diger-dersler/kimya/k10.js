"use strict";
/* KİMYA 10. SINIF · KİM.10.x.y */
const BOYLE=[["1","2","3","4","6","12"],[12,6,4,3,2,1]];
const CHARLES=[["200","250","300","350","400"],[2.0,2.5,3.0,3.5,4.0]];
const KNO3=[["0","20","40","60","80"],[13,32,64,110,169]];

REG(10,1,32,[
{id:"10.1.1-3",ad:"Kimyasal Değişim ve Tepkime Türleri",ac:"Kimyasal değişim kanıtlarını gözlemler; tepkimeleri tanecik yeniden düzenlenmesiyle modeller; çökelme, redoks ve asit-baz tepkimelerini gözlemler.",b:"mek",
 k:[
 {b:"Değişimin kanıtları",m:["Kimyasal değişimde <b>yeni madde</b> oluşur. Gözlenebilir işaretler: <b>gaz çıkışı</b>, <b>renk değişimi</b>, <b>çökelek</b>, <b>ısı/ışık</b> açığa çıkması veya soğuma. Bu işaretler tek başına kesin kanıt değildir; yeni maddenin oluşması esastır."],k:"Yeni madde = kimyasal değişim.",g:()=>Vunit("10-1")},
 {b:"Tanecik modeli",m:["Tepkimede atomlar <b>kaybolmaz</b>; bağlar kopar, yenileri oluşur, atomlar <b>yeniden düzenlenir</b>. Atom sayısı ve türü korunur: <b>kütlenin korunumu</b>. 2H₂ + O₂ → 2H₂O'da 4 H ve 2 O atomu girer, aynı sayıda çıkar."],k:"Atomlar yeniden düzenlenir, korunur.",g:()=>Vgraph({t:"Tanecik yeniden düzenlenmesi",h:100,n:[{id:"a",x:50,y:50,w:70,t:"Bağ kopar"},{id:"b",x:150,y:50,w:80,t:"Atomlar yeniden"},{id:"c",x:250,y:50,w:70,t:"Yeni bağlar"}],e:[["a","b"],["b","c"]]})},
 {b:"Üç tepkime türü",m:["<b>Çökelme:</b> iki çözeltiden çözünmeyen katı oluşur (AgNO₃ + NaCl → AgCl↓ + NaNO₃). <b>Redoks:</b> elektron aktarımı olur (Zn + Cu²⁺ → Zn²⁺ + Cu; metalin paslanması). <b>Asit-baz:</b> asit ile baz tepkimesi (HCl + NaOH → NaCl + H₂O)."],k:"Çökelme: katı. Redoks: elektron. Asit-baz: nötrleşme.",g:()=>Vtablo({t:"Tepkime türleri",lw:84,h:["İşaret"],r:[["Çökelme","Çökelek"],["Redoks","Elektron aktarımı"],["Asit-baz","pH değişimi, ısı"]]})}],
 d:[{t:"sinif",ad:"Hangi tepkime?",g:"Örnek hangi türe girer?",kat:[{id:"c",ad:"Çökelme",c:"var(--gun)"},{id:"r",ad:"Redoks",c:"var(--isaret)"},{id:"a",ad:"Asit-baz",c:"var(--su)"}],oge:[{t:"Demirin paslanması",k:"r",w:"Elektron aktarımı."},{t:"Mide asidinin antasitle nötrleşmesi",k:"a",w:"Asit + baz."},{t:"Gümüş nitrat + tuz çözeltisinde beyaz katı oluşması",k:"c",w:"AgCl çökeleği."},{t:"Çinkonun bakır çözeltisinde kaplanması",k:"r",w:"Elektron aktarımı."}]},
  {t:"mc",ad:"Kanıt mı?",g:"Cevapla.",q:[{q:"Hangisi kimyasal değişimin kanıtı olabilir?",o:["Gaz çıkışı ve yeni madde oluşumu","Buzun erimesi","Suyun buharlaşması","Şekerin kırılması"],w:"Yeni madde."}]}],
 o:[{q:"Kimyasal tepkimede hangisi korunur?",o:["Atom türü ve sayısı","Molekül sayısı","Hacim","Renk"],w:"Atomlar."},
    {q:"Metalin paslanması hangi tür tepkimedir?",o:["Redoks","Çökelme","Asit-baz","Hâl değişimi"],w:"Elektron aktarımı."}]},

{id:"10.1.4-5",ad:"Mol Kavramı",ac:"Molü işlemsel tanımlar; atom, molekül sayısı, kütle ve mol sayısı arasındaki ilişkiyi çıkarır.",b:"gra",
 k:[
 {b:"Mol nedir?",m:["Tanecikler çok küçük olduğundan sayma yerine <b>mol</b> kullanılır. <b>1 mol = 6,02·10²³ tanecik</b> (Avogadro sayısı). Bir mol su molekülü 18 g gelir, bir mol karbon atomu 12 g gelir; kütle bu yüzden \"mol kütlesi\" (g/mol) ile ilişkilidir."],k:"1 mol = 6,02·10²³ tanecik.",g:()=>Vtablo({t:"Mol kütlesi (yaklaşık)",lw:84,h:["g/mol"],r:[["H₂O","18"],["CO₂","44"],["NaCl","58,5"],["C (grafit)","12"]]})},
 {b:"Bağıntılar",m:["<b>n = m / MA</b> (mol = kütle / mol kütlesi). <b>Tanecik sayısı = n · 6,02·10²³</b>. Örnek: 36 g su → n = 36/18 = <b>2 mol</b> → 2 · 6,02·10²³ molekül. Atom sayısı için formüldeki atom sayısıyla çarp."],k:"n = m/MA.",g:()=>Vgraph({t:"Mol köprüsü",h:100,n:[{id:"m",x:50,y:50,w:56,t:"Kütle (g)"},{id:"n",x:150,y:50,w:70,t:"Mol sayısı"},{id:"s",x:250,y:50,w:80,t:"Tanecik sayısı"}],e:[["m","n"],["n","s"]]})}],
 d:[{t:"mc",ad:"Hesap",g:"İşlem yap. (H=1, C=12, O=16)",q:[{q:"44 g CO₂ kaç moldür?",o:["1","44","0,5","2"],w:"44/44."},{q:"2 mol H₂O kaç gramdır?",o:["36","18","9","72"],w:"2·18."},{q:"0,5 mol su molekülünde kaç mol H atomu vardır?",o:["1","0,5","2","0,25"],w:"Her su 2 H içerir."}]}],
 o:[{q:"1 mol kaç tanecik içerir?",o:["6,02·10²³","6,02·10⁻²³","10²³","12"],w:"Avogadro."},
    {q:"n = m/MA bağıntısında MA neyi gösterir?",o:["Mol kütlesini","Madde miktarını","Sıcaklığı","Hacmi"],w:"g/mol."}]},

{id:"10.1.6-7",ad:"Denklem Denkleştirme ve Stokiyometri",ac:"Kimyasal denklemlerde tanecik sayısı tutarsızlıklarını giderir; stokiyometrik ilişkileri çıkarır.",b:"gra",
 k:[
 {b:"Denkleştirme",m:["Girenlerdeki her atom sayısı ürünlerdekine <b>eşit</b> olmalıdır. Yalnız <b>katsayılar</b> değiştirilir, formül indisleri değiştirilmez. H₂ + O₂ → H₂O denkleşmemiştir. Çözüm: <b>2H₂ + O₂ → 2H₂O</b>."],k:"Katsayıyı değiştir, indisi değil.",g:()=>Vtablo({t:"Atom sayımı (2H₂ + O₂ → 2H₂O)",lw:70,h:["Giren","Ürün"],r:[["H","4","4"],["O","2","2"]]})},
 {b:"Katsayı = mol oranı",m:["Katsayılar <b>mol oranını</b> verir. N₂ + 3H₂ → 2NH₃: 1 mol N₂, 3 mol H₂ ile 2 mol NH₃ verir. 6 mol H₂ varsa <b>4 mol NH₃</b> oluşur (6·2/3). Kütle sorusunda önce mole çevrilir."],k:"Katsayı oranı = mol oranı.",g:()=>Vbar({t:"N₂ + 3H₂ → 2NH₃ (mol)",d:[["N₂",1,"var(--su)"],["H₂",3,"var(--gun)"],["NH₃",2,"var(--yes)"]],max:4})}],
 d:[{t:"mc",ad:"Denkleştir ve hesapla",g:"Cevapla.",q:[{q:"N₂ + 3H₂ → 2NH₃ tepkimesinde 6 mol H₂ tamamen harcanırsa kaç mol NH₃ oluşur?",o:["4","2","6","3"],w:"6·(2/3)."},{q:"CH₄ + 2O₂ → CO₂ + 2H₂O tepkimesinde 1 mol CH₄ ile kaç mol O₂ tepkimeye girer?",o:["2","1","4","0,5"],w:"Katsayı 2."}]},
  {t:"sinif",ad:"Denkleşmiş mi?",g:"Denklem denkleşmiş mi?",kat:[{id:"d",ad:"Denkleşmiş",c:"var(--dogru)"},{id:"y",ad:"Denkleşmemiş",c:"var(--isaret)"}],oge:[{t:"2H₂ + O₂ → 2H₂O",k:"d",w:"4H, 2O her iki yanda."},{t:"H₂ + O₂ → H₂O",k:"y",w:"O sayısı tutmaz."},{t:"N₂ + 3H₂ → 2NH₃",k:"d",w:"2N, 6H."},{t:"Mg + O₂ → MgO",k:"y",w:"2Mg + O₂ → 2MgO."}]}],
 o:[{q:"Denkleştirmede neyi değiştirebiliriz?",o:["Katsayıları","İndisleri","Atom türünü","Giren maddeleri"],w:"Yalnız katsayı."},
    {q:"Denklemdeki katsayılar neyi verir?",o:["Mol oranını","Rengi","Sıcaklığı","Yoğunluğu"],w:"Mol oranı."}]},

{id:"10.1.8",ad:"Gazların Özellikleri",ac:"Gazların özelliklerini gözlemler ve tanecik modeliyle açıklar.",b:"mek",
 k:[
 {b:"Gazlar nasıl davranır?",m:["Gaz tanecikleri <b>birbirinden çok uzaktır</b> ve <b>sürekli, düzensiz hareket</b> eder. Gazlar bulunduğu kabı <b>doldurur</b>, <b>sıkıştırılabilir</b>, <b>genleşir</b>, birbiriyle <b>karışır</b>, yoğunlukları düşüktür. Basıncı, taneciklerin kap duvarına çarpması oluşturur."],k:"Basınç = çarpışmalar.",g:()=>Vgaz({n:14,h:110,t:"gaz kabı"})},
 {b:"Sıkıştırma",m:["Hacim küçülünce aynı sayıda tanecik daha dar alanda duvarlara <b>daha sık çarpar</b>; <b>basınç artar</b>. Bu yüzden şırınga ucu kapatılınca piston zor itilir."],k:"Hacim ↓ → basınç ↑.",g:()=>Vgaz({n:14,h:55,t:"hacim küçük"})}],
 d:[{t:"sinif",ad:"Gaz özelliği",g:"Gözlem hangi özelliği gösterir?",kat:[{id:"s",ad:"Sıkışabilir",c:"var(--su)"},{id:"k",ad:"Karışır",c:"var(--gun)"},{id:"d",ad:"Kabı doldurur",c:"var(--yes)"}],oge:[{t:"Şırınganın pistonu itilince hacim azalıyor",k:"s",w:"Taneciklerin arası geniş."},{t:"Parfümün odanın her yerinde kokması",k:"k",w:"Yayılır, karışır."},{t:"Balona üflenen gazın her yöne basınç yapması",k:"d",w:"Kabın tümü."}]}],
 o:[{q:"Gaz basıncı nasıl oluşur?",o:["Taneciklerin kap duvarına çarpmasıyla","Taneciklerin durmasıyla","Işıkla","Kütleyle"],w:"Çarpma."},
    {q:"Gazlar neden kolay sıkıştırılır?",o:["Tanecikler arası boşluk fazladır","Tanecikler iri","Tanecikler birbirine yapışık","Yoğundur"],w:"Boşluk fazla."}]},

{id:"10.1.9-10",ad:"Gaz Yasaları ve İdeal Gaz",ac:"Gaz değişkenleri arasındaki ilişkileri araştırır; ideal gaz denklemini tümevarımla çıkarır.",b:"gra",
 k:[
 {b:"Boyle ve Charles",m:["<b>Boyle:</b> sıcaklık ve mol sabitken <b>P·V sabittir</b>; basınç artarsa hacim azalır (grafik hiperbol). <b>Charles:</b> basınç ve mol sabitken <b>V/T sabittir</b>; sıcaklık (kelvin) artarsa hacim artar (başlangıçtan geçen doğru). <b>Avogadro:</b> aynı koşulda hacim mol sayısıyla doğru orantılı."],k:"Boyle: P↑ V↓. Charles: T↑ V↑.",g:()=>Vline({t:"Boyle: sabit sıcaklıkta P–V (örnek)",x:BOYLE[0],s:[{n:"P (atm)",v:BOYLE[1],c:"var(--su)"}],min:0,max:14,u:""})},
 {b:"Charles grafiği",m:["T kelvinle yazılır: <b>T(K) = °C + 273</b>. Aşağıdaki grafikte hacim T ile orantılı artıyor: V/T sabit. Veriler örnektir."],k:"T kelvin olmalı.",g:()=>Vline({t:"Charles: V–T (örnek)",x:CHARLES[0],s:[{n:"V (L)",v:CHARLES[1],c:"var(--isaret)"}],min:0,max:4.5,u:""})},
 {b:"İdeal gaz denklemi",m:["Üç yasa birleşince <b>PV = nRT</b> elde edilir. R = 0,082 L·atm/mol·K. Örnek: 1 mol gaz 273 K ve 1 atm'de yaklaşık <b>22,4 L</b> hacim kaplar."],k:"PV = nRT.",g:()=>Vtablo({t:"Gaz yasaları",lw:80,h:["Sabit","İlişki"],r:[["Boyle","T, n","P ↑ → V ↓"],["Charles","P, n","T ↑ → V ↑"],["Avogadro","P, T","n ↑ → V ↑"]]})}],
 d:[{t:"mc",ad:"Hesap ve grafik",g:"Cevapla. "+DENEME_NOT,q:[{q:"Sabit sıcaklıkta basınç 2 katına çıkarılırsa gazın hacmi nasıl değişir?",o:["Yarıya iner","İki katına çıkar","Değişmez","Dörtte birine iner"],w:"P·V sabit.",v:()=>Vline({t:"Boyle: P–V (örnek)",x:BOYLE[0],s:[{n:"P (atm)",v:BOYLE[1],c:"var(--su)"}],min:0,max:14,u:""})},{q:"Charles yasasında sıcaklık hangi birimle yazılmalıdır?",o:["Kelvin","Celsius","Fahrenheit","Hiçbiri"],w:"V/T için mutlak sıcaklık."},{q:"27 °C kaç kelvindir?",o:["300","27","246","273"],w:"27+273."}]},
  {t:"esle",ad:"Yasa–ilişki",g:"Yasayı ilişkisiyle eşleştir.",cift:[["Boyle","Sabit T'de P·V = sabit"],["Charles","Sabit P'de V/T = sabit"],["Avogadro","Aynı koşulda V ∝ n"],["İdeal gaz","PV = nRT"]],w:"Yasalar birleşir."}],
 o:[{q:"Boyle yasasında hangisi sabittir?",o:["Sıcaklık ve mol sayısı","Basınç","Hacim","Hiçbiri"],w:"T ve n."},
    {q:"İdeal gaz denklemi hangisidir?",o:["PV = nRT","P = nRT/V²","V = nRT·P","PT = nRV"],w:"PV = nRT."}]},

{id:"10.1.11",ad:"Difüzyon ve Efüzyon",ac:"Gazların farklı ortamlarda yayılmasına yönelik deney tasarlar.",b:"mek",
 k:[
 {b:"Yayılma",m:["<b>Difüzyon:</b> gaz taneciklerinin başka bir gaz ya da ortam içinde yayılması (parfüm kokusu). <b>Efüzyon:</b> gazın küçük bir delikten boşluğa sızması (lastiğin yavaş sönmesi). <b>Hafif gazlar hızlı</b>, ağır gazlar yavaş yayılır (Graham)."],k:"Hafif gaz daha hızlı yayılır.",g:()=>Vbar({t:"Bağıl yayılma hızı (kıyas)",d:[["H₂",4.0,"var(--su)"],["He",2.8,"var(--gun)"],["O₂",1.0,"var(--isaret)"]],max:4.5})},
 {b:"Deney tasarımı",m:["Bir cam borunun bir ucuna <b>amonyak</b>, öbür ucuna <b>HCl</b> pamuğu konursa iki gaz ortada <b>beyaz NH₄Cl halkası</b> oluşturur. Halka, <b>hafif olan NH₃'e</b> (17 g/mol) daha uzakta, ağır olan HCl'e (36,5 g/mol) daha yakın oluşur. Bağımsız değişken: gazın cinsi; kontrol: boru, sıcaklık."],k:"Halka ağır gazın tarafına yakın.",g:()=>Vgraph({t:"Boru deneyi",h:100,n:[{id:"a",x:50,y:50,w:70,t:"NH₃ (hafif)"},{id:"b",x:150,y:50,w:80,t:"Beyaz halka"},{id:"c",x:250,y:50,w:70,t:"HCl (ağır)"}],e:[["a","b"],["c","b"]]})}],
 d:[{t:"mc",ad:"Yorumla",g:"Cevapla.",q:[{q:"Eşit koşullarda hangi gaz daha hızlı yayılır?",o:["H₂","O₂","CO₂","Cl₂"],w:"En hafif."},{q:"Parfüm kokusunun odaya yayılması neyin örneğidir?",o:["Difüzyon","Efüzyon","Çökelme","Erime"],w:"Gazın ortamda yayılması."}]}],
 o:[{q:"Hafif gazlar için hangisi doğrudur?",o:["Daha hızlı yayılır","Daha yavaş yayılır","Yayılmaz","Hep aynı hızla yayılır"],w:"Graham."},
    {q:"Efüzyon neyi anlatır?",o:["Gazın delikten sızmasını","Gazın erimesini","Sıvının donmasını","Katının çökmesini"],w:"Küçük delikten."}]}
]);

REG(10,2,26,[
{id:"10.2.1-3",ad:"Çözünme Modeli",ac:"Çözünmenin bilimsel modelini oluşturur; maddelerin birbirinde çözünüp çözünmeyeceğini kanıtla açıklar; çözünme olaylarını sınıflandırır.",b:"har",
 k:[
 {b:"Çözünme nasıl olur?",m:["Çözücü molekülleri çözünen taneciklerini <b>sarar ve ayırır</b>. NaCl suda <b>iyonlarına ayrışır</b> (Na⁺ ve Cl⁻ su moleküllerince sarılır: hidratasyon). Şeker suda <b>moleküller hâlinde</b> dağılır."],k:"Çözücü çözüneni sarıp dağıtır.",g:()=>Vcoz()},
 {b:"Benzer benzeri çözer",m:["<b>Polar çözücüler</b> (su) <b>iyonik ve polar</b> maddeleri çözer; <b>apolar çözücüler</b> (benzin, hekzan) <b>apolar</b> maddeleri çözer. Yağ suda çözünmez; yağ lekesi benzinle çıkar."],k:"Polar–polar, apolar–apolar.",g:()=>Vtablo({t:"Çözünüyor mu?",lw:90,h:["Su","Hekzan"],r:[["NaCl (iyonik)",1,0],["Şeker (polar)",1,0],["Yağ (apolar)",0,1],["İyot (apolar)",0,1]]})},
 {b:"Çözünme türleri",m:["<b>İyonik çözünme:</b> iyonlara ayrışır (elektriği iletir). <b>Moleküler çözünme:</b> moleküller olarak dağılır (şeker). Çoğu çözünme <b>fiziksel</b> değişimdir; HCl'nin suda iyonlaşması gibi bazıları <b>kimyasal</b> tepkimeyle olur."],k:"İyonik / moleküler çözünme.",g:()=>Vikili(["NaCl → Na⁺ + Cl⁻","KNO₃","iletken çözelti"],["şeker (C₁₂H₂₂O₁₁)","alkol","iletken değil"],"İYONİK","MOLEKÜLER")}],
 d:[{t:"sinif",ad:"Çözünür mü?",g:"Madde suda <b>çözünür</b> mü?",kat:[{id:"c",ad:"Çözünür",c:"var(--su)"},{id:"d",ad:"Çözünmez",c:"var(--isaret)"}],oge:[{t:"Sofra tuzu",k:"c",w:"İyonik."},{t:"Zeytinyağı",k:"d",w:"Apolar."},{t:"Şeker",k:"c",w:"Polar."},{t:"Benzin",k:"d",w:"Apolar."}]},
  {t:"mc",ad:"Yorumla",g:"Cevapla.",q:[{q:"Yağlı lekeyi hangi çözücü daha iyi çıkarır?",o:["Apolar çözücü","Saf su","Tuzlu su","Sirke"],w:"Benzer benzeri çözer."}]}],
 o:[{q:"NaCl suda çözününce ne olur?",o:["Na⁺ ve Cl⁻ iyonlarına ayrışır","Molekül olarak dağılır","Hiç çözünmez","Gaz çıkar"],w:"İyonik çözünme."},
    {q:"Su hangi madde grubunu iyi çözer?",o:["Polar ve iyonik","Apolar","Hepsini","Hiçbirini"],w:"Benzer benzeri."}]},

{id:"10.2.4",ad:"Molar Derişim",ac:"Molar derişim konusunda tümevarımla çıkarım yapar.",b:"gra",
 k:[
 {b:"M = n / V",m:["<b>Molarite</b>, 1 litre çözeltideki çözünen mol sayısıdır: <b>M = n / V(L)</b> (mol/L). 0,2 mol NaCl ile 500 mL (0,5 L) çözelti hazırlanırsa M = 0,2/0,5 = <b>0,4 M</b>. Seyreltmede mol sayısı sabittir: <b>M₁V₁ = M₂V₂</b>."],k:"M = n/V.",g:()=>Vbar({t:"Aynı çözünen, farklı hacim (n = 0,2 mol)",d:[["0,5 L",0.4,"var(--isaret)"],["1 L",0.2,"var(--gun)"],["2 L",0.1,"var(--su)"]],max:0.5})}],
 d:[{t:"mc",ad:"Hesap",g:"İşlem yap.",q:[{q:"0,5 mol çözünen 2 L çözeltide ise molarite kaç M'dir?",o:["0,25","1","4","2,5"],w:"0,5/2."},{q:"2 M 100 mL çözelti 400 mL'ye seyreltilirse yeni molarite kaçtır?",o:["0,5","1","2","8"],w:"2·100 = M·400."}]}],
 o:[{q:"Molaritenin birimi nedir?",o:["mol/L","g/L","mol","L"],w:"mol/L."},
    {q:"Seyreltmede hangisi sabit kalır?",o:["Çözünen mol sayısı","Hacim","Molarite","Derişim"],w:"Mol sayısı."}]},

{id:"10.2.5-6",ad:"Çözünürlük",ac:"Çözünürlüğü işlemsel tanımlar; çözünürlüğü etkileyen etkenleri kanıtla belirler.",b:"gra",
 k:[
 {b:"Çözünürlük nedir?",m:["<b>Çözünürlük</b>, belirli sıcaklıkta 100 g çözücüde çözünebilen en fazla madde miktarıdır (g/100 g su). Maddenin cinsine ve sıcaklığa bağlıdır."],k:"Belirli sıcaklıkta en fazla miktar.",g:()=>Vunit("10-2")},
 {b:"Sıcaklık etkisi",m:["Katıların çoğunda <b>sıcaklık arttıkça çözünürlük artar</b> (KNO₃). <b>Gazların</b> çözünürlüğü sıcaklık artınca <b>azalır</b>, basınç artınca <b>artar</b>: gazlı içecek açılınca basınç düşer, gaz çıkar. Değerler yaklaşıktır."],k:"Katı: T↑ çözünürlük↑. Gaz: T↑ çözünürlük↓.",g:()=>Vline({t:"KNO₃ çözünürlüğü (g/100 g su, yaklaşık)",x:KNO3[0],s:[{n:"KNO₃",v:KNO3[1],c:"var(--su)"}],min:0,max:180,u:""})}],
 d:[{t:"mc",ad:"Grafik yorumu",g:"Grafiğe göre cevapla. "+DENEME_NOT,q:[{q:"Grafiğe göre 60 °C'de 100 g suda en çok yaklaşık kaç g KNO₃ çözünür?",o:["110","32","13","169"],w:"Eğriden okunur.",v:()=>Vline({t:"KNO₃ çözünürlüğü (g/100 g su, yaklaşık)",x:KNO3[0],s:[{n:"KNO₃",v:KNO3[1],c:"var(--su)"}],min:0,max:180,u:""})},{q:"Sıcak gazozdaki gaz neden daha çabuk çıkar?",o:["Gazın çözünürlüğü sıcaklıkla azalır","Gaz ağırdır","Basınç artar","Şeker çoktur"],w:"Gaz çözünürlüğü düşer."}]}],
 o:[{q:"Katıların çözünürlüğü çoğunlukla sıcaklık artınca nasıl değişir?",o:["Artar","Azalır","Değişmez","Sıfırlanır"],w:"Genelde artar."},
    {q:"Gaz çözünürlüğü basınç artınca nasıl değişir?",o:["Artar","Azalır","Değişmez","Sıfırlanır"],w:"Artar."}]},

{id:"10.2.7",ad:"Çözelti Çeşitleri",ac:"Çözeltileri sınıflandırır.",b:"kav",
 k:[
 {b:"Doymuş, doymamış, aşırı doymuş",m:["<b>Doymamış:</b> çözebileceğinden az çözünen var. <b>Doymuş:</b> çözebileceği en fazla miktar çözünmüş; ek madde dibe çöker. <b>Aşırı doymuş:</b> normalden fazla çözünmüş, kararsız; küçük bir etkiyle fazla kısım çöker (kaya şekeri yapımı)."],k:"Kapasiteye göre sınıf.",g:()=>Vtablo({t:"Çözeltiler",lw:84,h:["Özellik"],r:[["Doymamış","Daha çözebilir"],["Doymuş","Son sınır"],["Aşırı doymuş","Kararsız"]]})},
 {b:"Elektrolit olan-olmayan",m:["<b>Elektrolit</b> çözeltiler iyon içerdiği için <b>elektriği iletir</b> (tuzlu su, asit). <b>Elektrolit olmayanlar</b> molekül hâlinde dağıldığından iletmez (şekerli su, alkollü su)."],k:"İyon varsa iletir.",g:()=>Vikili(["tuzlu su","limon suyu","soda"],["şekerli su","saf su","alkollü su"],"ELEKTROLİT","ELEKTROLİT DEĞİL")}],
 d:[{t:"sinif",ad:"İletir mi?",g:"Çözelti elektriği <b>iletir</b> mi?",kat:[{id:"i",ad:"İletir",c:"var(--gun)"},{id:"d",ad:"İletmez",c:"var(--su)"}],oge:[{t:"Tuzlu su",k:"i",w:"İyon var."},{t:"Şekerli su",k:"d",w:"Molekül."},{t:"HCl çözeltisi",k:"i",w:"İyonlaşır."},{t:"Alkollü su",k:"d",w:"Molekül."}]}],
 o:[{q:"Daha fazla madde çözemeyen çözelti nedir?",o:["Doymuş","Doymamış","Seyreltik","Gaz"],w:"Doymuş."},
    {q:"Elektrolit çözeltide neden iletkenlik vardır?",o:["İyon içerir","Molekül içerir","Renklidir","Sıcaktır"],w:"İyonlar."}]},

{id:"10.2.8",ad:"Donma Noktası Alçalması ve Kaynama Noktası Yükselmesi",ac:"Çözünen tanecik sayısının kaynama ve donma noktasına etkisi hakkında hipotez kurar.",b:"deg",
 k:[
 {b:"Çözünen ekleyince",m:["Saf suya çözünen madde eklenirse <b>kaynama noktası yükselir</b>, <b>donma noktası düşer</b>. Etki, çözünenin <b>cinsine değil tanecik sayısına</b> bağlıdır. Aynı mol için NaCl (2 iyon) şekerden (1 molekül) <b>daha çok</b> etki yapar."],k:"Tanecik sayısı ↑ → etki ↑.",g:()=>Vbar({t:"Donma noktası (°C, 1 m çözelti, yaklaşık)",d:[["Saf su",0,"var(--su)"],["Şeker",-1.9,"var(--gun)"],["NaCl",-3.7,"var(--isaret)"]].map(x=>[x[0],Math.abs(x[1]),x[2]]),max:4.5})},
 {b:"Günlük hayat",m:["Buzlanmada <b>yola tuz</b> atılır: donma noktası düşer, buz erir. Radyatöre <b>antifriz</b> konur: kış donmaz, yaz kaynamaz. Dondurma yapımında buza tuz eklenerek soğuk karışım elde edilir."],k:"Tuz, antifriz, dondurma.",g:()=>Vtoon({a:"Buzlanmış yola neden tuz serpiyorlar?",b:"Tuz suyun donma noktasını düşürür; buz daha düşük sıcaklıkta erir.",al:"Donma noktası alçalması"})}],
 d:[{t:"mc",ad:"Yorumla",g:"Cevapla.",q:[{q:"Aynı mol sayısında çözünenlerden hangisi donma noktasını daha çok düşürür?",o:["NaCl","Şeker","Alkol","Hepsi eşit"],w:"NaCl 2 iyon verir."},{q:"Antifriz neden kullanılır?",o:["Donma noktasını düşürüp kaynama noktasını yükseltmek için","Sıvıyı renklendirmek için","Hacmi artırmak için","Basıncı sıfırlamak için"],w:"İki etki birden."}]}],
 o:[{q:"Çözünen eklenince kaynama noktası nasıl değişir?",o:["Yükselir","Düşer","Değişmez","Sıfır olur"],w:"Yükselir."},
    {q:"Bu etki neye bağlıdır?",o:["Tanecik sayısına","Rengine","Kokusuna","Şekline"],w:"Tanecik sayısı."}]}
]);

REG(10,3,10,[
{id:"10.3.1-2",ad:"Yeşil Kimya: Mikro Ölçek ve Atmosfer",ac:"Mikro ölçekli deneylerin ekosistem sonuçlarını değerlendirir; atmosferi değiştiren tepkimelerin ekosistem sorunlarını çözer.",b:"sor",
 k:[
 {b:"Az kimyasal, az atık",m:["<b>Mikro ölçekli</b> deneyde çok az madde ve su kullanılır: <b>daha az kimyasal atık</b>, daha az maliyet, daha güvenli ortam. Ekosistem açısından ölçüt: kullanılan kimyasal miktarı, su miktarı ve oluşan kirlilik."],k:"Mikro ölçek = az atık.",g:()=>Vbar({t:"Atık miktarı (kıyas)",d:[["Makro deney",10,"var(--isaret)"],["Mikro deney",1,"var(--yes)"]],max:12})},
 {b:"Atmosfer sorunları",m:["<b>Asit yağmuru</b> (SO₂, NOₓ), <b>sera etkisi</b> (CO₂, CH₄ artışı), <b>küresel ısınma</b>, <b>ozon incelmesi</b> (CFC gazları), <b>hava kirliliği</b>. Çözümler: temiz enerji, filtre, tasarruf, yasal sınırlar."],k:"Kaynağı azalt, temiz enerji kullan.",g:()=>Vunit("10-3")},
 {b:"Sebep-sonuç",m:["Fosil yakıt yanınca CO₂ ve SO₂ çıkar. SO₂ yağmurla birleşip <b>asit yağmuru</b> yapar; orman ve yapıları aşındırır. CO₂ ve CH₄ ısıyı tutarak <b>sera etkisini</b> güçlendirir."],k:"Yanma → gaz → çevre sorunu.",g:()=>Vgraph({t:"Asit yağmuru",h:100,n:[{id:"a",x:50,y:50,w:70,t:"Yakıt yanar"},{id:"b",x:150,y:50,w:70,t:"SO₂ çıkar"},{id:"c",x:250,y:50,w:70,t:"Asit yağmuru"}],e:[["a","b"],["b","c"]]})}],
 d:[{t:"esle",ad:"Sorun–neden",g:"Sorunu, başlıca nedeniyle eşleştir.",cift:[["Asit yağmuru","SO₂ ve NOₓ"],["Sera etkisi","CO₂ ve CH₄"],["Ozon incelmesi","CFC gazları"],["Hava kirliliği","Egzoz ve fabrika gazları"]],w:"Her sorunun kaynağı farklı."},
  {t:"sinif",ad:"Sorun mu çözüm mü?",g:"Durum <b>sorun</b> mu <b>çözüm</b> mü?",kat:[{id:"s",ad:"Sorun",c:"var(--isaret)"},{id:"c",ad:"Çözüm",c:"var(--dogru)"}],oge:[{t:"Fosil yakıt kullanımının artması",k:"s",w:"CO₂ artar."},{t:"Mikro ölçekli deney yapmak",k:"c",w:"Az atık."},{t:"Fabrikalara filtre takmak",k:"c",w:"Gaz azalır."},{t:"CFC'li spreylerin yaygın kullanımı",k:"s",w:"Ozonu inceltir."}]}],
 o:[{q:"Asit yağmurunun başlıca nedeni hangisidir?",o:["SO₂ ve NOₓ","O₂","N₂","He"],w:"Kükürt ve azot oksitleri."},
    {q:"Mikro ölçekli deneyin ekosistem açısından avantajı nedir?",o:["Az kimyasal ve az atık","Çok atık","Çok su","Daha tehlikeli"],w:"Az atık."}]}
]);
