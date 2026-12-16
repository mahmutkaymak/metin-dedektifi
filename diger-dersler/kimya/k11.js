"use strict";
/* KİMYA 11. SINIF · KİM.11.x.y */
const KONS=[["0","1","2","3","4","5"],[1.0,0.62,0.40,0.25,0.16,0.10]];
const DENG=[["0","1","2","3","4","5","6"],[1.0,0.7,0.5,0.4,0.35,0.33,0.33],[0,0.15,0.25,0.3,0.33,0.34,0.34]];
const HIZ=[["0","1","2","3","4"],[1.0,0.6,0.36,0.22,0.13]];

REG(11,1,48,[
{id:"11.1.1-2",ad:"Ekzotermik, Endotermik ve Yanma",ac:"Tepkimeleri ısı alışverişine göre sınıflandırır; yanma tepkimelerini ve yakıtları inceler.",b:"mek",
 k:[
 {b:"Isı alan, ısı veren",m:["<b>Ekzotermik</b> tepkime çevreye ısı verir (yanma, nötrleşme); sıcaklık artar, ΔH &lt; 0. <b>Endotermik</b> tepkime çevreden ısı alır (fotosentez, amonyum nitratın çözünmesi); soğuma olur, ΔH &gt; 0."],k:"Ekzo: ısı verir. Endo: ısı alır.",g:()=>Vent({tur:"ekzo"})},
 {b:"Yanma ve yakıtlar",m:["<b>Yanma</b>, maddenin oksijenle ısı ve ışık vererek tepkimesidir. <b>Tam yanmada</b> CO₂ ve H₂O oluşur; <b>eksik yanmada</b> zehirli <b>CO</b> ve is çıkar. CH₄ + 2O₂ → CO₂ + 2H₂O. Yakıtlar ısı değeri, çevre etkisi ve maliyetle karşılaştırılır; <b>doğalgaz, kömür, odun, hidrojen</b> sayılabilir."],k:"Eksik yanma CO üretir.",g:()=>Vbar({t:"Isı değeri (kJ/g, yaklaşık)",d:[["Odun",15,"var(--yes)"],["Kömür",30,"var(--isaret)"],["Doğalgaz",50,"var(--su)"],["Hidrojen",120,"var(--gun)"]],max:130})}],
 d:[{t:"sinif",ad:"Ekzo mu endo mu?",g:"Tepkime hangi türdedir?",kat:[{id:"e",ad:"Ekzotermik",c:"var(--isaret)"},{id:"n",ad:"Endotermik",c:"var(--su)"}],oge:[{t:"Doğalgazın yanması",k:"e",w:"Isı verir."},{t:"Fotosentez",k:"n",w:"Işık enerjisi alır."},{t:"Asit-baz nötrleşmesi",k:"e",w:"Isınır."},{t:"Buz torbasının soğuması (NH₄NO₃ çözünmesi)",k:"n",w:"Isı alır."}]},
  {t:"mc",ad:"Yanma",g:"Cevapla.",q:[{q:"Eksik yanmada hangi zehirli gaz çıkabilir?",o:["CO","CO₂","N₂","H₂O"],w:"Karbonmonoksit."}]}],
 o:[{q:"Ekzotermik tepkimede ΔH nasıldır?",o:["Negatiftir","Pozitiftir","Sıfırdır","Tanımsızdır"],w:"Isı çıkar."},
    {q:"Tam yanma ürünleri hangisidir?",o:["CO₂ ve H₂O","CO ve is","H₂ ve O₂","N₂ ve NO"],w:"Tam yanma."}]},

{id:"11.1.3-4",ad:"Bağ Enerjisi ve Entalpi",ac:"Tepkime entalpisini bağ enerjilerinden ve standart oluşum entalpilerinden hesaplar.",b:"gra",
 k:[
 {b:"Bağ enerjisi ile ΔH",m:["Bağ koparmak enerji ister (<b>endotermik</b>), bağ oluşması enerji verir (<b>ekzotermik</b>). <b>ΔH = Σ(kırılan bağlar) − Σ(oluşan bağlar)</b>. Örnek: H₂ + Cl₂ → 2HCl; bağ enerjileri (yaklaşık kJ/mol): H–H 436, Cl–Cl 243, H–Cl 431. ΔH = (436+243) − 2·431 = <b>−183 kJ</b>."],k:"ΔH = kırılan − oluşan.",g:()=>Vent({tur:"ekzo"})},
 {b:"Oluşum entalpisi",m:["<b>Standart oluşum entalpisi (ΔHf°)</b>, bir bileşiğin elementlerinden 1 molünün oluşum ısısıdır; elementlerin kendisi için <b>0</b>'dır. <b>ΔH = Σ ΔHf°(ürünler) − Σ ΔHf°(girenler)</b>. Değerler tablodan alınır; sorularda verilir."],k:"ΔH = ürünler − girenler.",g:()=>Vtablo({t:"ΔHf° (kJ/mol, yaklaşık)",lw:92,h:["Değer"],r:[["CO₂(g)","−394"],["H₂O(s)","−286"],["CH₄(g)","−75"],["O₂(g)","0"]]})}],
 d:[{t:"mc",ad:"Hesap",g:"İşlem yap. "+DENEME_NOT,q:[{q:"H–H = 436, Cl–Cl = 243, H–Cl = 431 kJ/mol ise H₂ + Cl₂ → 2HCl tepkimesinin ΔH değeri kaç kJ'dür?",o:["−183","+183","−862","+679"],w:"679 − 862."},{q:"Elementlerin standart oluşum entalpisi kaçtır?",o:["0","−100","+100","1"],w:"Tanım gereği 0."},{q:"ΔH negatifse tepkime nasıldır?",o:["Ekzotermik","Endotermik","Hızlı","Yavaş"],w:"Isı verir."}]}],
 o:[{q:"Bağ kırılması hangi tür olaydır?",o:["Endotermik","Ekzotermik","Nötr","Yanma"],w:"Enerji ister."},
    {q:"ΔH nasıl hesaplanır?",o:["Kırılan bağlar − oluşan bağlar","Oluşan − kırılan","Toplam bağ sayısı","Sıcaklık farkı"],w:"Bağ enerjisi yöntemi."}]},

{id:"11.1.5-6",ad:"Çarpışma Teorisi ve Hız",ac:"Tepkime hızını çarpışma teorisiyle açıklar; derişim–zaman grafiğinden ortalama hızı hesaplar.",b:"gra",
 k:[
 {b:"Etkin çarpışma",m:["Tepkime için taneciklerin <b>doğru yönde</b> ve <b>yeterli enerjiyle</b> (aktivasyon enerjisi, Ea) çarpışması gerekir. Böyle çarpışma <b>etkin</b>dir. Çarpışma sayısı ve etkin çarpışma oranı arttıkça hız artar."],k:"Etkin çarpışma: yön + enerji.",g:()=>Vcarp()},
 {b:"Derişim-zaman grafiği",m:["Tepkimede girenin derişimi zamanla <b>azalır</b>. <b>Ortalama hız = −Δ[A]/Δt</b>. Grafikte eğim başta diktir (hız büyük), zamanla yatıklaşır (hız azalır). Veriler örnektir."],k:"Eğim hızı gösterir.",g:()=>Vline({t:"Giren derişimi (mol/L, örnek)",x:KONS[0],s:[{n:"[A]",v:KONS[1],c:"var(--su)"}],min:0,max:1.1,u:""})}],
 d:[{t:"mc",ad:"Grafik yorumu",g:"Grafiğe göre cevapla. "+DENEME_NOT,q:[{q:"Grafiğe göre 0–1 dakika arası ortalama hız yaklaşık kaç mol/L·dk'dır?",o:["0,38","1,0","0,62","0,1"],w:"(1,0−0,62)/1.",v:()=>Vline({t:"Giren derişimi (mol/L, örnek)",x:KONS[0],s:[{n:"[A]",v:KONS[1],c:"var(--su)"}],min:0,max:1.1,u:""})},{q:"Zamanla tepkime hızı neden azalır?",o:["Girenlerin derişimi azalır","Sıcaklık artar","Katalizör çıkar","Basınç sıfırlanır"],w:"Derişim azalır."}]}],
 o:[{q:"Hangi çarpışma tepkimeye yol açar?",o:["Doğru yönlü ve yeterli enerjili","Her çarpışma","Yavaş çarpışma","Yalnız aynı cins tanecik"],w:"Etkin."},
    {q:"Aktivasyon enerjisi nedir?",o:["Tepkimenin başlaması için gereken en düşük enerji","Ürünlerin enerjisi","ΔH","Isı kaybı"],w:"Eşik enerji."}]},

{id:"11.1.7-8",ad:"Hızı Etkileyen Etkenler ve Hız Bağıntısı",ac:"Tepkime hızını etkileyen etkenleri inceler; hız bağıntısı, hız sabiti ve tepkime derecesini belirler.",b:"deg",
 k:[
 {b:"Etkenler",m:["Hızı artıranlar: <b>derişim ↑</b>, <b>sıcaklık ↑</b>, <b>temas yüzeyi ↑</b> (toz hâlinde), <b>katalizör</b> (Ea'yı düşürür). Katalizör tepkimede harcanmaz, ΔH'ı değiştirmez. Besinler buzdolabında bozulmaz: sıcaklık düşük, hız düşük."],k:"Derişim, sıcaklık, yüzey, katalizör.",g:()=>Vent({tur:"ekzo",kat:true})},
 {b:"Hız bağıntısı",m:["<b>Hız = k · [A]ᵐ [B]ⁿ</b>. m ve n deneylerden bulunur (katsayılardan değil!). <b>k</b> hız sabitidir (sıcaklıkla artar). Toplam <b>m + n tepkime derecesidir</b>. Örnek: [A] iki katına çıkınca hız 4 katına çıkıyorsa A'ya göre derece 2'dir."],k:"Derece deneyden bulunur.",g:()=>Vtablo({t:"Örnek deney verileri",lw:70,h:["[A]","Hız"],r:[["1","1","1"],["2","2","4"],["3","3","9"]]})}],
 d:[{t:"mc",ad:"Etken ve derece",g:"Cevapla.",q:[{q:"Katalizör tepkimeyi nasıl hızlandırır?",o:["Aktivasyon enerjisini düşürerek","ΔH'ı değiştirerek","Girenleri çoğaltarak","Sıcaklığı artırarak"],w:"Ea düşer."},{q:"[A] iki katına çıkınca hız 4 katına çıkarsa A'ya göre derece kaçtır?",o:["2","1","3","4"],w:"2² = 4."}]},
  {t:"sinif",ad:"Hızlanır mı?",g:"Değişiklik tepkime hızını nasıl etkiler?",kat:[{id:"a",ad:"Artırır",c:"var(--dogru)"},{id:"z",ad:"Azaltır",c:"var(--su)"}],oge:[{t:"Sıcaklığı artırmak",k:"a",w:"Etkin çarpışma artar."},{t:"Katıyı toz hâline getirmek",k:"a",w:"Yüzey artar."},{t:"Derişimi azaltmak",k:"z",w:"Çarpışma azalır."},{t:"Buzdolabında saklamak",k:"z",w:"Sıcaklık düşük."}]}],
 o:[{q:"Hız sabiti k hangisine bağlıdır?",o:["Sıcaklığa","Derişime","Hacme","Renge"],w:"Sıcaklık."},
    {q:"Hız bağıntısındaki kuvvetler nereden bulunur?",o:["Deneyden","Denklem katsayısından","Periyodik tablodan","Kütleden"],w:"Deney."}]}
]);

REG(11,2,70,[
{id:"11.2.1-2",ad:"Tersinir Tepkimeler ve Denge",ac:"Tersinir tepkimeleri ve kimyasal dengeyi açıklar.",b:"kav",
 k:[
 {b:"İleri ve geri",m:["Bazı tepkimeler iki yönde gerçekleşir; <b>tersinir</b>dir (⇌). Başta ileri hız büyüktür, ürün oluştukça geri hız artar. Hızlar eşitlenince <b>denge</b> kurulur. Denge <b>durağan değil dinamiktir</b>: tepkime durmaz, hızlar eşit olur; derişimler sabit kalır."],k:"Denge: hızlar eşit, derişimler sabit.",g:()=>Vline({t:"Dengeye ulaşma (örnek)",x:DENG[0],s:[{n:"giren",v:DENG[1],c:"var(--su)"},{n:"ürün",v:DENG[2],c:"var(--isaret)"}],min:0,max:1.1,u:""})},
 {b:"Dinamik denge",m:["Denge hâlinde ileri ve geri tepkime <b>aynı hızda</b> sürer. Dengeye <b>kapalı kapta</b> ulaşılır. Denge, ürünle girenin eşit olduğu anlamına <b>gelmez</b>; yalnız derişimlerin değişmediği anlamına gelir."],k:"Eşit hız ≠ eşit derişim.",g:()=>Vikili(["ileri hız","↑ başta büyük","zamanla azalır"],["geri hız","↑ başta sıfır","zamanla artar"],"İLERİ","GERİ")}],
 d:[{t:"mc",ad:"Grafik yorumu",g:"Grafiğe göre cevapla. "+DENEME_NOT,q:[{q:"Grafikte denge hangi bölgede kurulmuştur?",o:["Eğrilerin yatay hâle geldiği bölgede","Başlangıçta","Eğrilerin kesiştiği noktada","Hiçbir yerde"],w:"Derişimler sabit.",v:()=>Vline({t:"Dengeye ulaşma (örnek)",x:DENG[0],s:[{n:"giren",v:DENG[1],c:"var(--su)"},{n:"ürün",v:DENG[2],c:"var(--isaret)"}],min:0,max:1.1,u:""})},{q:"Dinamik denge ne demektir?",o:["İleri ve geri tepkime sürer, hızlar eşittir","Tepkime durmuştur","Giren biter","Sıcaklık sıfırdır"],w:"Tepkime durmaz."}]}],
 o:[{q:"Denge hâlinde hangisi doğrudur?",o:["İleri hız = geri hız","İleri hız > geri hız","Giren = ürün","Tepkime durur"],w:"Hızlar eşit."},
    {q:"Dengeye hangi kapta ulaşılır?",o:["Kapalı kap","Açık kap","Her ikisinde","Hiçbirinde"],w:"Kapalı."}]},

{id:"11.2.3-4",ad:"Denge Sabiti ve Q–K",ac:"Denge sabitini hesaplar; Q ile K'yi karşılaştırarak tepkimenin yönünü belirler.",b:"gra",
 k:[
 {b:"K nedir?",m:["aA + bB ⇌ cC + dD için <b>K = [C]ᶜ[D]ᵈ / [A]ᵃ[B]ᵇ</b>. Katı ve saf sıvılar ifadeye yazılmaz. K sıcaklığa bağlıdır. <b>K büyükse</b> dengede ürün çoktur; <b>K küçükse</b> giren çoktur. Örnek: N₂ + 3H₂ ⇌ 2NH₃ için K = [NH₃]² / ([N₂]·[H₂]³)."],k:"K = ürünler / girenler.",g:()=>Vtablo({t:"K yorumu",lw:84,h:["Anlam"],r:[["K ≫ 1","ürün çok"],["K ≈ 1","benzer"],["K ≪ 1","giren çok"]]})},
 {b:"Q ile K",m:["Anlık oran <b>Q</b> aynı formülle hesaplanır. <b>Q &lt; K</b> ise tepkime <b>ürüne</b> (ileri) kayar; <b>Q &gt; K</b> ise <b>girene</b> (geri) kayar; <b>Q = K</b> ise denge vardır."],k:"Q<K → ileri. Q>K → geri.",g:()=>Vgraph({t:"Q ve K",h:100,n:[{id:"a",x:50,y:50,w:60,t:"Q < K"},{id:"b",x:150,y:50,w:60,t:"Q = K"},{id:"c",x:250,y:50,w:60,t:"Q > K"}],e:[]})}],
 d:[{t:"mc",ad:"Hesap",g:"İşlem yap.",q:[{q:"A ⇌ B tepkimesinde dengede [A] = 0,2 M ve [B] = 0,6 M ise K kaçtır?",o:["3","0,33","0,12","0,8"],w:"0,6/0,2."},{q:"Q < K ise tepkime hangi yöne kayar?",o:["İleri (ürüne)","Geri (girene)","Kaymaz","Durur"],w:"Ürün azdır."}]}],
 o:[{q:"K neye bağlıdır?",o:["Sıcaklığa","Hacme","Derişim başlangıcına","Katalizöre"],w:"Yalnız sıcaklık."},
    {q:"K ifadesine hangisi yazılmaz?",o:["Katı ve saf sıvı","Gaz","Çözünen","Hepsi yazılır"],w:"Derişimi sabit."}]},

{id:"11.2.5",ad:"Le Chatelier İlkesi",ac:"Dengeye etki eden değişkenleri belirler; dengedeki değişimleri Le Chatelier ilkesiyle yorumlar.",b:"deg",
 k:[
 {b:"Denge nasıl tepki verir?",m:["Dengeye dışarıdan bir etki olursa denge, <b>etkiyi azaltacak yöne</b> kayar. <b>Derişim:</b> girene eklenirse ürüne kayar. <b>Sıcaklık:</b> artırılırsa <b>endotermik yöne</b> kayar. <b>Basınç:</b> artırılırsa <b>gaz mol sayısı az olan</b> yöne kayar. <b>Katalizör</b> dengeyi kaydırmaz, yalnız dengeye daha hızlı ulaştırır."],k:"Denge etkiyi azaltmaya çalışır.",g:()=>Vtablo({t:"Le Chatelier",lw:96,h:["Kayma yönü"],r:[["Giren eklemek","ürün"],["Isı artırmak","endotermik"],["Basınç artırmak","az mol"],["Katalizör","kaydırmaz"]]})},
 {b:"Örnek",m:["N₂ + 3H₂ ⇌ 2NH₃ (ekzotermik). Basınç artarsa gaz mol sayısı az olan <b>NH₃ tarafına</b> kayar. Sıcaklık artarsa endotermik yön olan <b>girene</b> kayar. Sanayide bu yüzden yüksek basınç ve uygun sıcaklık seçilir."],k:"Mol sayısı az olan taraf basınçta kazanır.",g:()=>Vbar({t:"Gaz mol sayısı",d:[["Giren (1+3)",4,"var(--su)"],["Ürün (2)",2,"var(--isaret)"]],max:5})}],
 d:[{t:"sinif",ad:"Hangi yöne?",g:"N₂ + 3H₂ ⇌ 2NH₃ (ekzotermik) dengesinde değişiklik hangi yöne kaydırır?",kat:[{id:"u",ad:"Ürüne (→)",c:"var(--dogru)"},{id:"g",ad:"Girene (←)",c:"var(--su)"},{id:"k",ad:"Kaymaz",c:"var(--gun)"}],oge:[{t:"Basınç artırma",k:"u",w:"Az mol tarafı."},{t:"Sıcaklık artırma",k:"g",w:"Endotermik yön."},{t:"Katalizör ekleme",k:"k",w:"Kaydırmaz."},{t:"NH₃ çekme",k:"u",w:"Ürün azalır."}]}],
 o:[{q:"Katalizör dengeyi nasıl etkiler?",o:["Kaydırmaz","İleri kaydırır","Geri kaydırır","K'yı artırır"],w:"Yalnız hız."},
    {q:"Sıcaklık artırılırsa denge hangi yöne kayar?",o:["Endotermik","Ekzotermik","Kaymaz","Gaz azalan"],w:"Isı alan yön."}]},

{id:"11.2.6",ad:"Suyun Otoiyonlaşması ve pH",ac:"Suyun otoiyonlaşmasını ve Kw'yi açıklar; pH ve pOH kavramlarını ilişkilendirir.",b:"kav",
 k:[
 {b:"Kw ve pH",m:["Saf su çok az iyonlaşır: H₂O ⇌ H⁺ + OH⁻. 25 °C'de <b>Kw = [H⁺][OH⁻] = 10⁻¹⁴</b>. <b>pH = −log[H⁺]</b>, <b>pOH = −log[OH⁻]</b>, <b>pH + pOH = 14</b>. Nötr su: pH = 7."],k:"pH + pOH = 14.",g:()=>Vph()},
 {b:"Ölçek",m:["pH &lt; 7 asidik, pH = 7 nötr, pH &gt; 7 bazik. pH bir birim azalınca [H⁺] <b>10 kat</b> artar. Limon suyu yaklaşık 2, kan yaklaşık 7,4, sabunlu su yaklaşık 9–10'dur."],k:"1 pH = 10 kat.",g:()=>Vbar({t:"pH değerleri (yaklaşık)",d:[["Limon",2,"var(--isaret)"],["Saf su",7,"var(--su)"],["Sabunlu su",9,"var(--gun)"]],max:14})}],
 d:[{t:"mc",ad:"Hesap",g:"İşlem yap.",q:[{q:"[H⁺] = 10⁻³ M olan çözeltinin pH değeri kaçtır?",o:["3","11","7","−3"],w:"−log 10⁻³."},{q:"pH = 4 olan çözeltinin pOH değeri kaçtır?",o:["10","4","7","14"],w:"14−4."}]}],
 o:[{q:"25 °C'de Kw kaçtır?",o:["10⁻¹⁴","10⁻⁷","1","14"],w:"Kw = 10⁻¹⁴."},
    {q:"Nötr suyun pH değeri nedir?",o:["7","0","14","1"],w:"25 °C'de 7."}]},

{id:"11.2.7-9",ad:"Asit–Baz Kuramları ve Kuvvet",ac:"Arrhenius ve Brønsted-Lowry kuramlarını karşılaştırır; asit-baz kuvvetini ve pH değerini yorumlar.",b:"kav",
 k:[
 {b:"İki kuram",m:["<b>Arrhenius:</b> asit suda H⁺, baz OH⁻ verir. <b>Brønsted-Lowry:</b> asit <b>proton (H⁺) verir</b>, baz <b>proton alır</b>. NH₃ OH⁻ içermese de proton aldığı için baz sayılır. HCl + H₂O → H₃O⁺ + Cl⁻."],k:"BL: proton veren asit, alan baz.",g:()=>Vikili(["H⁺ verir (asit)","HCl, HNO₃, H₂SO₄","CH₃COOH"],["H⁺ alır (baz)","NaOH, NH₃","H₂O hem asit hem baz olabilir"],"ASİT","BAZ")},
 {b:"Kuvvetli, zayıf",m:["<b>Kuvvetli asit</b> suda tamamen iyonlaşır (HCl, HNO₃, H₂SO₄). <b>Zayıf asit</b> kısmen iyonlaşır (CH₃COOH). Kuvvet, iyonlaşma yüzdesiyle ilgilidir; derişimle karıştırılmaz. Aynı derişimde kuvvetli asidin pH'ı daha düşüktür. 0,01 M HCl için pH = 2."],k:"Kuvvet ≠ derişim.",g:()=>Vph()}],
 d:[{t:"sinif",ad:"Asit mi baz mı?",g:"Madde asit mi baz mı?",kat:[{id:"a",ad:"Asit",c:"var(--isaret)"},{id:"b",ad:"Baz",c:"var(--su)"}],oge:[{t:"HCl",k:"a",w:"Kuvvetli asit."},{t:"NaOH",k:"b",w:"Kuvvetli baz."},{t:"CH₃COOH",k:"a",w:"Zayıf asit."},{t:"NH₃",k:"b",w:"Proton alır."}]},
  {t:"mc",ad:"pH",g:"Cevapla.",q:[{q:"0,01 M HCl çözeltisinin pH değeri kaçtır?",o:["2","12","1","7"],w:"[H⁺] = 10⁻²."},{q:"Brønsted-Lowry'ye göre baz hangisidir?",o:["Proton alan","Proton veren","OH⁻ içeren yalnız","Elektron veren"],w:"Proton alır."}]}],
 o:[{q:"Kuvvetli asit için hangisi doğrudur?",o:["Suda tamamen iyonlaşır","Kısmen iyonlaşır","İyonlaşmaz","Her zaman derişiktir"],w:"Tam."},
    {q:"Brønsted-Lowry'de asit ne yapar?",o:["Proton verir","Proton alır","Elektron alır","OH⁻ alır"],w:"H⁺ verir."}]},

{id:"11.2.10-12",ad:"Nötrleşme, Titrasyon ve Ürünler",ac:"Nötrleşme ve titrasyonu inceler; mide, ağız ve cilt bakım ürünlerinin asit-baz özelliklerini değerlendirir.",b:"mek",
 k:[
 {b:"Nötrleşme",m:["Asit ile baz tepkimesinde tuz ve su oluşur: <b>HCl + NaOH → NaCl + H₂O</b>. Tam nötrleşmede asidin mol sayısı bazın mol sayısına eşit olur (1:1 için). <b>n = M·V</b> ile hesaplanır."],k:"Asit + baz → tuz + su.",g:()=>Vburet()},
 {b:"Titrasyon",m:["Derişimi bilinmeyen asit, derişimi bilinen baz çözeltisiyle <b>indikatör</b> eşliğinde titre edilir. İndikatörün renk değiştirdiği an <b>eşdeğerlik noktası</b>dır. Örnek: 20 mL HCl'yi nötrlemek için 0,1 M NaOH'den 10 mL gittiyse HCl derişimi = 0,1·10/20 = <b>0,05 M</b>."],k:"M₁V₁ = M₂V₂ (1:1).",g:()=>Vburet()},
 {b:"Günlük ürünler",m:["<b>Mide asidi</b> (HCl) fazlalığında <b>antasit</b> (bazik) kullanılır. <b>Diş macunu</b> hafif baziktir; ağızdaki asidi dengeler. <b>Cilt</b> doğal olarak hafif asidiktir (pH ≈ 5,5); şampuan ve sabun bu pH'a göre seçilir."],k:"Antasit asidi nötrler.",g:()=>Vtablo({t:"Ürün–pH eğilimi (yaklaşık)",lw:96,h:["pH"],r:[["Mide özsuyu","1–2"],["Cilt","≈ 5,5"],["Diş macunu","8–9"],["Antasit","9–10"]]})}],
 d:[{t:"mc",ad:"Titrasyon",g:"İşlem yap.",q:[{q:"25 mL HCl çözeltisini nötrlemek için 0,2 M NaOH'den 25 mL kullanılmışsa HCl'nin derişimi kaçtır?",o:["0,2 M","0,1 M","0,4 M","1 M"],w:"M₁V₁ = M₂V₂.",v:()=>Vburet()},{q:"Mide asidi fazlalığı için hangi tür madde kullanılır?",o:["Bazik antasit","Güçlü asit","Tuz","Alkol"],w:"Nötrler."}]},
  {t:"sirala",ad:"Titrasyon adımları",g:"Titrasyonu <b>doğru sıraya</b> diz.",adim:["Asidi behere koy","İndikatör ekle","Bazı damla damla ekle","Renk değişince dur","Hacmi oku"],w:"İndikatör rengi dönüm noktasıdır."}],
 o:[{q:"Nötrleşmenin ürünleri nelerdir?",o:["Tuz ve su","Yalnız gaz","Asit ve baz","Metal ve oksijen"],w:"Tuz + su."},
    {q:"İndikatör ne işe yarar?",o:["Eşdeğerlik noktasını gösterir","Asidi çoğaltır","Bazı seyreltir","Basıncı artırır"],w:"Renk değişir."}]},

{id:"11.2.13-14",ad:"Çözünürlük Dengesi",ac:"Az çözünen tuzların çözünürlük dengesini ve sıcaklık ile ortak iyon etkisini inceler.",b:"deg",
 k:[
 {b:"Kçç",m:["Az çözünen tuz suda dengeye ulaşır: AgCl(k) ⇌ Ag⁺ + Cl⁻. <b>Kçç = [Ag⁺][Cl⁻]</b> (katı yazılmaz). Kçç ne kadar küçükse tuz o kadar az çözünür. Çarpım Kçç'yi aşarsa <b>çökelme</b> olur."],k:"İyon çarpımı > Kçç → çöker.",g:()=>Vcoz()},
 {b:"Etkenler",m:["<b>Sıcaklık:</b> çoğu tuzda artınca çözünürlük artar. <b>Ortak iyon etkisi:</b> çözeltiye tuzla ortak iyon (örn. NaCl) eklenirse denge katı yönüne kayar, <b>çözünürlük azalır</b>."],k:"Ortak iyon → çözünürlük azalır.",g:()=>Vbar({t:"AgCl çözünürlüğü (kıyas)",d:[["Saf su",10,"var(--su)"],["NaCl çözeltisi",1,"var(--isaret)"]],max:12})}],
 d:[{t:"mc",ad:"Yorumla",g:"Cevapla.",q:[{q:"AgCl çözeltisine NaCl eklenirse AgCl'nin çözünürlüğü nasıl değişir?",o:["Azalır","Artar","Değişmez","Sıfırlanır"],w:"Ortak iyon Cl⁻."},{q:"Kçç değeri küçük olan tuz hakkında ne söylenir?",o:["Az çözünür","Çok çözünür","Gazdır","Asittir"],w:"Küçük Kçç."}]}],
 o:[{q:"Ortak iyon etkisi nedir?",o:["Ortak iyon eklenince çözünürlüğün azalması","Çözünürlüğün artması","Rengin değişmesi","Isının artması"],w:"Denge katıya kayar."},
    {q:"Kçç ifadesine hangisi yazılmaz?",o:["Katı tuz","Ag⁺","Cl⁻","Hiçbiri"],w:"Katı yazılmaz."}]}
]);

REG(11,3,20,[
{id:"11.3.1-3",ad:"Yeşil Hidrojen, Nano ve Mikroplastik",ac:"Evsel atık fermantasyonundan yeşil hidrojen elde etmeyi, nanoteknoloji ürünlerini ve mikro/nanoplastiklerin etkilerini değerlendirir.",b:"sor",
 k:[
 {b:"Yeşil hidrojen",m:["<b>Hidrojen</b> yanınca yalnız su verir; temiz yakıt adayıdır. Yenilenebilir enerji veya <b>biyokütle fermantasyonu</b> (örn. evsel organik atıklardan) ile üretilirse <b>yeşil hidrojen</b> denir. Üretim, depolama ve güvenlik hâlâ geliştirilmesi gereken konulardır."],k:"H₂ yanınca su verir.",g:()=>Vunit("11-3")},
 {b:"Nano ürünler",m:["<b>Nanoteknoloji</b> ürünleri: güneş kremlerinde çinko oksit, kumaşlarda gümüş, pillerde nanomalzeme. Faydaları vardır; fakat çevreye ve sağlığa etkileri bilinmelidir."],k:"Fayda ve risk birlikte tartılır.",g:()=>Vtablo({t:"Nano ürünler",lw:96,h:["Kullanım"],r:[["Gümüş nano","antibakteriyel kumaş"],["ZnO nano","güneş kremi"],["Karbon nano","hafif malzeme"]]})},
 {b:"Mikroplastikler",m:["<b>Mikroplastik</b> 5 mm'den küçük, <b>nanoplastik</b> çok daha küçük plastik parçacıklardır. Su ve toprakta birikir, canlılara geçer. Önlem: tek kullanımlık plastiği azaltmak, ayrı toplama, geri dönüşüm, filtreleme."],k:"Plastik küçülür, kaybolmaz.",g:()=>Vgraph({t:"Plastik yolu",h:100,n:[{id:"a",x:40,y:50,w:56,t:"Plastik atık"},{id:"b",x:120,y:50,w:70,t:"Mikroplastik"},{id:"c",x:200,y:50,w:70,t:"Su canlısı"},{id:"d",x:275,y:50,w:56,t:"İnsan"}],e:[["a","b"],["b","c"],["c","d"]]})}],
 d:[{t:"sinif",ad:"Fayda mı risk mi?",g:"İfade <b>fayda</b> mı <b>risk</b> mi?",kat:[{id:"f",ad:"Fayda",c:"var(--dogru)"},{id:"r",ad:"Risk",c:"var(--isaret)"}],oge:[{t:"Hidrojenin yanınca yalnız su vermesi",k:"f",w:"Temiz."},{t:"Mikroplastiklerin besin zincirine geçmesi",k:"r",w:"Birikir."},{t:"Gümüş nano kumaşın mikrop azaltması",k:"f",w:"Antibakteriyel."},{t:"Nanoparçacıkların suya karışması",k:"r",w:"Etkisi sınanmalı."}]}],
 o:[{q:"Yeşil hidrojen nasıl elde edilir?",o:["Yenilenebilir kaynak veya atık fermantasyonuyla","Kömür yakarak","Petrolden","Nükleer atıktan"],w:"Temiz üretim."},
    {q:"Mikroplastik nedir?",o:["5 mm'den küçük plastik parçacıklar","Büyük plastik","Cam","Metal"],w:"Küçük parçacık."}]}
]);
