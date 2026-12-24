(function(){"use strict";
const {BT,BL,BB,BTEM}=window.YZH;
const LST=[];const CFG={ders:"KİMYA",kisa:"Kimya",sinif:10,kod:"KİM.10",sure:40};
(window.YZSET=window.YZSET||[]).push({cfg:CFG,list:LST});
const sum=a=>a.reduce((x,y)=>x+y.p,0);
const A=(s,p,kr,o)=>({s,p,kr,o});
const KR=(p,...l)=>{const n=l.length,b=Math.floor(p/n);return l.map((t,i)=>[t,i<n-1?b:p-b*(n-1)])};
const B=(s,p,o,...l)=>A(s,p,KR(p,...l),o);
const Q=(k,b,c,a)=>({k:"KİM."+k,b,c,p:sum(a),a});
const RENK=["#2A7F9E","#7A5BA8","#2E7A52","#C2603B","#B8860B"];
const PUSH=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI 10",baslik,s);q.forEach(x=>x.a.forEach(y=>{const t=y.kr.reduce((u,v)=>u+v[1],0);if(t!==y.p)console.error("KRITER HATASI 10",baslik,x.k,y.s)}));LST.push({id:"x10_"+i,no:i,baslik,tema,renk:RENK[i-1],giris,q})};
const H=s=>`<div class="hrk">${s}</div>`;
const AM=`<p class="bzn">Atom kütleleri (g/mol): H=1, C=12, N=14, O=16, Na=23, Mg=24, Al=27, S=32, Cl=35,5, K=39, Ca=40, Fe=56. N<sub>A</sub> = 6,02×10²³. Grafik ve sayısal değerler temsilî (öğretim amaçlı) veridir.</p>`;
window.YZX10={A,B,Q,PUSH,BT,BL,BB,H,AM};
})();
(function(){"use strict";const {B,Q,PUSH,BT,BL,H,AM}=window.YZX10;
PUSH(1,"Mutfaktan Laboratuvara","Tepkime türleri, mol, denkleştirme, stokiyometri ve gazlar","Bir kimya kulübü, mutfaktaki ve laboratuvardaki olayları aynı kimya diliyle anlatmaya çalışıyor.",[
Q("10.1.3","Çökelme tepkimesi",`<p>Renksiz AgNO₃ çözeltisine renksiz NaCl çözeltisi damlatıldığında beyaz bir katı oluşur.</p>${AM}`,[
 B("Tepkimenin gerçekleştiğini gösteren gözlemlenebilir göstergeyi yazınız.",4,"Beyaz çökelek (yeni bir katı) oluşumu.","Doğru gösterge","Gözlemle ilişki"),
 B("Denkleştirilmiş tepkime denklemini yazınız ve çöken maddeyi belirtiniz.",5,"AgNO₃ + NaCl → AgCl(k) + NaNO₃; çöken madde AgCl.","Denklem","Fiziksel haller/çöken madde","Denkliğin doğruluğu"),
 B("Çökelme olayını iyon düzeyinde (net iyon denklemi) açıklayınız.",5,"Ag⁺(suda) + Cl⁻(suda) → AgCl(k): Ag⁺ ve Cl⁻ iyonları birleşip suda çözünmeyen katıyı oluşturur; Na⁺ ve NO₃⁻ çözeltide kalır.","Net iyon denklemi","Çözeltide kalan iyonlar","Alt mikro açıklama"),
]),
Q("10.1.4","Mol kavramı",`<p>1 mol, 6,02×10²³ tanecik içeren madde miktarıdır. 1 mol H₂O'nun kütlesi 18 g'dır.</p>${AM}`,[
 B("Mol kavramını kendi cümlenizle tanımlayınız.",4,"Mol, 6,02×10²³ (Avogadro sayısı) tanecik içeren madde miktarıdır.","Tanecik sayısı","Birim/miktar ifadesi"),
 B("1 mol H₂O'nun kütlesini ve molekül sayısını yazınız.",5,"18 g; 6,02×10²³ molekül.","Kütle","Molekül sayısı"),
 B("1 mol H₂O'daki toplam atom sayısını bulunuz.",5,"Her molekülde 3 atom: 3 × 6,02×10²³ = 1,806×10²⁴ atom.","Atom sayısı/molekül","Çarpma işlemi","Sonuç"),
]),
Q("10.1.5","Kütle, mol ve tanecik sayısı ilişkisi",`<p>Bir öğrenci 11 g CO₂ örneği alıyor (CO₂: 44 g/mol).</p>${AM}`,[
 B("Örnekteki CO₂'nin mol sayısını hesaplayınız.",5,"n = 11 / 44 = 0,25 mol.","Bağıntı n=m/M","Sayısal sonuç"),
 B("Örnekteki molekül sayısını bulunuz.",4,"0,25 × 6,02×10²³ = 1,505×10²³ molekül.","Mol–tanecik ilişkisi","Sonuç"),
 B("Aynı mol sayısındaki H₂ ve CO₂ örneklerini molekül sayısı ve kütle açısından karşılaştırınız.",5,"Molekül sayıları eşittir; CO₂'nin kütlesi daha büyüktür çünkü molar kütlesi (44 g/mol) H₂'ninkinden (2 g/mol) büyüktür.","Molekül sayısı eşit","Kütle karşılaştırması","Molar kütle gerekçesi"),
]),
Q("10.1.6","Tepkime denklemini denkleştirme",`<p>Demirin paslanması: Fe + O₂ → Fe₂O₃ (denkleştirilmemiş).</p>`,[
 B("Denklemde atom sayılarının tutarsız olduğu yerleri belirtiniz.",4,"Fe: sol 1, sağ 2; O: sol 2, sağ 3 – sayılar eşit değildir.","Fe tutarsızlığı","O tutarsızlığı"),
 B("Denklemi denkleştiriniz.",6,"4Fe + 3O₂ → 2Fe₂O₃","Katsayıların bulunması","Fe sayısı eşit (4=4)","O sayısı eşit (6=6)"),
 B("Denkleştirirken alt indislerin (Fe₂O₃) değiştirilmemesinin nedenini yazınız.",4,"Alt indis maddenin formülünü belirler; değiştirilirse başka bir madde elde edilir. Yalnızca katsayı değiştirilir.","Alt indis=formül","Yalnız katsayı değişir"),
]),
Q("10.1.7","Stokiyometri",`<p>Tepkime: 2H₂ + O₂ → 2H₂O. (H₂: 2 g/mol, H₂O: 18 g/mol)</p>${AM}`,[
 B("4 mol H₂ ile kaç mol O₂ tepkimeye girer?",4,"Oran 2:1 olduğu için 2 mol O₂.","Katsayı oranı","Sonuç (2 mol)"),
 B("4 mol H₂ tamamen harcandığında kaç mol H₂O oluşur?",4,"2:2 oranıyla 4 mol H₂O.","Oran","Sonuç (4 mol)"),
 B("36 g su elde etmek için kaç gram H₂ gerekir?",6,"36 g H₂O = 2 mol; H₂:H₂O = 1:1, yani 2 mol H₂ = 4 g.","Su mol sayısı (2)","Oran","H₂ kütlesi (4 g)"),
]),
Q("10.1.8","Gazların özellikleri",`${BT(["Gözlem","Durum"],[["Şırıngadaki hava sıkıştırılıyor","Hacim azalıyor"],["Kokulu gaz odanın bir köşesinde açılıyor","Koku kısa sürede her yere ulaşıyor"]])}`,[
 B("Birinci gözlem gazların hangi özelliğini gösterir? Tanecik modeliyle açıklayınız.",5,"Sıkıştırılabilirlik; gaz taneciklerinin arası çok boştur, tanecikler yaklaşabilir.","Özelliğin adı","Tanecikler arası boşluk"),
 B("İkinci gözlem hangi özelliği gösterir? Nedenini yazınız.",5,"Karışabilirlik (yayılma); gaz tanecikleri sürekli ve rastgele hareket eder.","Özelliğin adı","Taneciklerin hareketi"),
 B("Gaz basıncının oluşumunu tanecik modeliyle açıklayınız.",5,"Gaz taneciklerinin kabın çeperine sürekli çarpması basıncı oluşturur.","Çarpmalar","Çeper birim yüzeyi/basınç ilişkisi"),
]),
Q("10.1.9","Boyle yasası",`<p>Sabit sıcaklıkta bir gaz örneğinin basıncı ve hacmi ölçülmüştür.</p>${BT(["P (atm)","1","2","4"],[["V (L)","8","4","2"]])}${H(BL("V – P grafiği",["1","2","4"],[8,4,2],"P (atm)","V (L)"))}<p class="bzn">Grafik ve sayısal değerler temsilî veridir.</p>`,[
 B("Her ölçüm için P × V çarpımını hesaplayınız. Ne görüyorsunuz?",5,"1×8 = 8; 2×4 = 8; 4×2 = 8: çarpım sabittir (P·V = 8).","Üç çarpım","Sabit olduğu"),
 B("Aynı sıcaklıkta basınç 8 atm olursa hacim kaç L olur?",5,"P·V = 8 ise V = 8/8 = 1 L.","Sabiti kullanma","Sonuç (1 L)"),
 B("Basınç arttıkça hacim neden azalır? Tanecik modeliyle açıklayınız.",5,"Hacim azalınca taneciklerin çeperlere çarpma sayısı artar; basınç artar. Sıcaklık sabit olduğu için tanecik hızı değişmez, P ile V ters orantılıdır.","Ters orantı","Çarpma sıklığı","Sabit sıcaklık yorumu"),
]),
]);})();
(function(){"use strict";const {B,Q,PUSH,BT,BL,H,AM}=window.YZX10;
/* S2: 10.1.1, 10.1.3, 10.1.4x2, 10.1.6, 10.1.7x2, 10.1.8, 10.1.9 */
PUSH(2,"Kimyasal Değişimin İzinde","Kanıtlar, tepkime türleri, mol, stokiyometri ve gaz yasaları","Bir laboratuvar föyünde dokuz farklı gözlem ve hesap sorusu yer alıyor. Her biri bir kimyasal değişimin farklı yönünü inceliyor.",[
Q("10.1.1","Kimyasal değişimin kanıtları",`<p>Bir magnezyum şerit seyreltik HCl çözeltisine atıldığında şeritten kabarcıklar çıkıyor, tüp ısınıyor ve şerit küçülüyor.</p>`,[
 B("Kimyasal değişim olduğunu gösteren iki gözlemi yazınız.",5,"Gaz çıkışı (kabarcıklar) ve enerji değişimi (tüpün ısınması).","Birinci gösterge","İkinci gösterge"),
 B("Bu değişim fiziksel mi kimyasal mı? Gerekçesini yazınız.",3,"Kimyasaldır; yeni maddeler (H₂ gazı ve MgCl₂) oluşmuştur.","Doğru karar","Yeni madde gerekçesi"),
 B("Alt mikro düzeyde ne olduğunu açıklayınız.",3,"Tepkenlerin bağları kopar, atomlar yeniden düzenlenerek yeni tanecikler (H₂ molekülleri, Mg²⁺ ve Cl⁻ iyonları) oluşur.","Bağların kopması","Yeniden düzenlenme"),
]),
Q("10.1.3","Asit–baz tepkimesi",`<p>NaOH çözeltisine fenolftalein damlatıldığında çözelti pembe olur. Üzerine HCl damlatıldıkça renk kaybolur ve kabın ısındığı fark edilir.</p>`,[
 B("Gözlemlenebilir iki göstergeyi yazınız.",4,"Renk değişimi (pembeden renksize) ve enerji değişimi (ısınma).","Renk değişimi","Isınma"),
 B("Denkleştirilmiş tepkime denklemini yazınız.",4,"NaOH + HCl → NaCl + H₂O","Tepkenler","Ürünler ve denklik"),
 B("Bu tepkimenin türünü adlandırınız ve nedenini yazınız.",3,"Asit–baz (nötrleşme) tepkimesidir; asit ile baz tepkimeye girip tuz ve su oluşturmuştur.","Tür adı","Gerekçe"),
]),
Q("10.1.4","Mol ve tanecik sayısı (1)",`<p>Bir örnekte 3,01×10²³ tane karbon atomu bulunmaktadır.</p>${AM}`,[
 B("Örnekteki karbonun mol sayısını bulunuz.",4,"3,01×10²³ / 6,02×10²³ = 0,5 mol.","Bölme işlemi","Sonuç"),
 B("Örneğin kütlesini bulunuz.",4,"0,5 × 12 = 6 g.","Kütle bağıntısı","Sonuç"),
 B("Aynı sayıda Na atomu içeren örnek kaç gramdır? İki örneği yorumlayınız.",3,"0,5 × 23 = 11,5 g; aynı sayıda atom için kütleler farklıdır çünkü atom kütleleri farklıdır.","Kütle (11,5 g)","Yorum"),
]),
Q("10.1.4","Mol ve tanecik sayısı (2)",`<p>1 mol H₂SO₄ kütlece 98 g'dır.</p>${AM}`,[
 B("H₂SO₄'ün mol kütlesini atom kütlelerinden hesaplayınız.",3,"2·1 + 32 + 4·16 = 98 g/mol.","Hesaplama"),
 B("1 mol H₂SO₄ kaç mol atom içerir?",4,"2 + 1 + 4 = 7 mol atom.","Atom sayıları","Toplam"),
 B("1 mol H₂SO₄'teki oksijen atomu sayısını bulunuz.",4,"4 × 6,02×10²³ = 2,408×10²⁴ atom.","Mol O atomu (4)","Sayı"),
]),
Q("10.1.6","Denklem denkleştirme",`<p>Propanın yanması: C₃H₈ + O₂ → CO₂ + H₂O (denkleştirilmemiş)</p>`,[
 B("Hangi atomların sayısı eşit değildir?",3,"C (3 ≠ 1), H (8 ≠ 2) ve O (2 ≠ 3).","Tutarsız atomların belirlenmesi"),
 B("Denklemi denkleştiriniz.",6,"C₃H₈ + 5O₂ → 3CO₂ + 4H₂O","C dengesi","H dengesi","O dengesi"),
 B("Denkleştirilmiş denklemdeki katsayılar toplamı kaçtır?",2,"1 + 5 + 3 + 4 = 13.","Toplam"),
]),
Q("10.1.7","Stokiyometri (1)",`<p>Amonyak sentezi: N₂ + 3H₂ → 2NH₃ (N₂: 28 g/mol, NH₃: 17 g/mol)</p>${AM}`,[
 B("6 mol H₂ ile en çok kaç mol NH₃ oluşur?",3,"3:2 oranıyla 4 mol NH₃.","Oran","Sonuç"),
 B("1 mol N₂ tamamen tepkimeye girerse kaç gram NH₃ oluşur?",4,"2 mol NH₃ = 34 g.","Mol oranı","Kütle"),
 B("Bu tepkimede 3 mol H₂ ile kaç mol N₂ tepkime verir? Nasıl buldunuz?",4,"1 mol N₂; katsayı oranı N₂:H₂ = 1:3.","Sonuç","Oran gerekçesi"),
]),
Q("10.1.7","Stokiyometri (2)",`<p>CaCO₃ → CaO + CO₂ (CaCO₃: 100 g/mol, CaO: 56 g/mol, CO₂: 44 g/mol). 10 g CaCO₃ tamamen ayrışıyor.</p>`,[
 B("Ayrışan CaCO₃'ın mol sayısını bulunuz.",3,"10 / 100 = 0,1 mol.","Sonuç"),
 B("Oluşan CaO'nun kütlesini bulunuz.",4,"0,1 mol CaO × 56 = 5,6 g.","Mol oranı (1:1)","Kütle"),
 B("Ürünlerin toplam kütlesinin tepken kütlesine eşit olduğunu gösteriniz.",4,"CO₂: 0,1 × 44 = 4,4 g; 5,6 + 4,4 = 10 g (kütlenin korunumu).","CO₂ kütlesi","Toplamın eşitliği"),
]),
Q("10.1.8","Gazların özellikleri",`<p>Hava ile şişirilmiş bir balon sıcak bir odada biraz büyümüştür.</p>`,[
 B("Balonun büyümesini tanecik modeliyle açıklayınız.",4,"Sıcaklık artınca gaz taneciklerinin hızı artar, çeperlere daha sık ve şiddetli çarparlar; hacim genleşir.","Hız artışı","Çarpma/genleşme"),
 B("Gazların neden belirli bir şekli ve hacmi yoktur?",3,"Gaz tanecikleri arasında çekim zayıftır ve serbest hareket eder; bulundukları kabın tamamını doldurur.","Zayıf çekim","Kabı doldurma"),
 B("Gazların sıkıştırılabilir olması katı ve sıvılara göre neden farklıdır?",4,"Gazlarda tanecikler arası boşluk çok fazladır; katı ve sıvılarda tanecikler birbirine çok yakındır.","Gaz boşluğu","Katı/sıvı karşılaştırması"),
]),
Q("10.1.9","Charles yasası",`<p>Sabit basınçta bir gazın hacmi sıcaklıkla ölçülmüştür.</p>${BT(["T (K)","200","300","400"],[["V (L)","2","3","4"]])}${H(BL("V – T grafiği",["200","300","400"],[2,3,4],"T (K)","V (L)"))}`,[
 B("V/T oranını her ölçüm için hesaplayınız.",4,"2/200 = 3/300 = 4/400 = 0,01 L/K; oran sabittir.","Üç oran","Sabit olduğu"),
 B("T = 600 K'de hacim kaç litre olur?",4,"V = 0,01 × 600 = 6 L.","Sabiti kullanma","Sonuç"),
 B("Bu ilişkiyi tanecik modeliyle açıklayınız.",4,"Sıcaklık artınca tanecik hızı ve çarpma şiddeti artar; basınç sabit kalsın diye hacim artar (doğru orantı).","Hız/çarpma","Sabit basınç ve doğru orantı"),
]),
]);})();
(function(){"use strict";const {B,Q,PUSH,BT,BL,H,AM}=window.YZX10;
/* S3: 10.1.2, 10.1.3, 10.1.4, 10.1.6, 10.1.7x2, 10.1.8 */
PUSH(3,"Model Kuruyoruz","Tanecik modeli, redoks, mol, denkleştirme ve stokiyometri","Öğrenciler tepkimeleri tanecik modeliyle açıklamaya, sonra bu modelleri hesaplamalarla sınamaya çalışıyor.",[
Q("10.1.2","Tepkimeyi tanecik modeliyle açıklama",`<p>Bir öğrenci H₂ + Cl₂ → 2HCl tepkimesini şöyle modelliyor: iki H₂ ve Cl₂ molekülünün bağları kopar, atomlar yeniden birleşip HCl molekülleri oluşur.</p>`,[
 B("Bu modelin tanecik düzeyinde ne anlattığını açıklayınız.",5,"Tepkenlerdeki bağlar kopar, atomlar yeniden düzenlenir ve yeni bağlar kurularak ürün molekülleri oluşur; atom sayısı değişmez.","Bağların kopması","Yeniden düzenlenme","Atom sayısının korunması"),
 B("Modeli 2H₂ + O₂ → 2H₂O tepkimesi için sınayınız. Model burada da geçerli midir?",5,"Evet; H–H ve O=O bağları kopar, atomlar H₂O oluşturacak şekilde yeniden düzenlenir; 4 H ve 2 O atomu korunur.","Model uygulanışı","Atom sayısı kontrolü","Sonuç"),
 B("Sınama sonucunda modele hangi ekleme gerekir?",5,"Katsayıların da gösterilmesi gerekir: her tür için kaç tanecik katıldığı modelde belirtilmeli, çünkü tepkenlerin ve ürünlerin tanecik sayıları farklıdır.","Eksiğin belirlenmesi","Geliştirilmiş model önerisi","Kanıtla ilişkilendirme"),
]),
Q("10.1.3","Yükseltgenme–indirgenme tepkimesi",`<p>Mavi renkli CuSO₄ çözeltisine çinko tel batırılıyor. Bir süre sonra çözeltinin mavi rengi açılıyor, tel üzerinde kırmızımsı kahverengi bir katı birikiyor.</p>`,[
 B("Gözlemlenebilir iki göstergeyi yazınız.",4,"Renk değişimi (mavi renk solması) ve yeni katı oluşumu (kırmızımsı kahverengi Cu).","Renk değişimi","Yeni katı"),
 B("Net iyon denklemini yazınız.",5,"Zn(k) + Cu²⁺(suda) → Zn²⁺(suda) + Cu(k)","Tepkenler","Ürünler","Denklik/yük korunumu"),
 B("Elektron alış verişini kullanarak hangi taneciğin yükseltgendiğini, hangisinin indirgendiğini yazınız.",4,"Zn elektron verir, yükseltgenir; Cu²⁺ elektron alır, indirgenir.","Yükseltgenen (Zn)","İndirgenen (Cu²⁺)"),
]),
Q("10.1.4","Mol kavramı",`${BT(["Madde","Mg","Al","Cu"],[["1 mol kütlesi (g)","24","27","64"]])}`,[
 B("Her örnekte kaç tane atom vardır?",4,"Her birinde 6,02×10²³ atom (1 mol).","Atom sayısı","1 mol ilişkisi"),
 B("Aynı sayıda atom içeren örneklerin kütleleri neden farklıdır?",5,"Atomların kütleleri (mol kütleleri) farklıdır; her birinin aynı sayıdaki atomu farklı kütle taşır.","Atom kütlesi farkı","Aynı sayı–farklı kütle","Mol tanımıyla ilişki"),
 B("12 g Mg kaç atom içerir?",4,"12/24 = 0,5 mol; 0,5 × 6,02×10²³ = 3,01×10²³ atom.","Mol","Atom sayısı"),
]),
Q("10.1.6","Denklem denkleştirme",`<p>Alüminyumun HCl ile tepkimesi: Al + HCl → AlCl₃ + H₂ (denkleştirilmemiş)</p>`,[
 B("Denklemdeki tutarsızlığı belirtiniz.",4,"Cl: 1 ≠ 3; H: 1 ≠ 2; Al sayıları eşit.","Cl","H"),
 B("Denklemi denkleştiriniz.",6,"2Al + 6HCl → 2AlCl₃ + 3H₂","Al dengesi","Cl dengesi","H dengesi"),
 B("Denkleştirilmiş denklemde atom sayılarının eşitliğini gösteriniz.",3,"Al: 2 = 2; Cl: 6 = 6; H: 6 = 6.","Üç atom kontrolü"),
]),
Q("10.1.7","Stokiyometri (1)",`<p>Mg + 2HCl → MgCl₂ + H₂ (Mg: 24, MgCl₂: 95, H₂: 2 g/mol). 4,8 g Mg tamamen harcanıyor.</p>`,[
 B("Harcanan Mg'nin mol sayısını bulunuz.",5,"4,8 / 24 = 0,2 mol.","Sonuç"),
 B("Oluşan H₂'nin kütlesini bulunuz.",5,"1:1 oranıyla 0,2 mol H₂ = 0,4 g.","Oran","Kütle"),
 B("Oluşan MgCl₂'nin kütlesini bulunuz.",5,"0,2 mol × 95 = 19 g.","Oran","Kütle"),
]),
Q("10.1.7","Stokiyometri (2)",`<p>2Na + Cl₂ → 2NaCl (Na: 23, Cl₂: 71, NaCl: 58,5 g/mol). 11,5 g Na yeterince klor ile tepkimeye giriyor.</p>`,[
 B("Na'nın mol sayısını bulunuz.",5,"11,5 / 23 = 0,5 mol.","Sonuç"),
 B("Oluşan NaCl'nin kütlesini bulunuz.",5,"2:2 oranıyla 0,5 mol NaCl = 29,25 g.","Oran","Kütle"),
 B("Harcanan Cl₂ kütlesini bulup kütlenin korunumunu gösteriniz.",5,"0,25 mol × 71 = 17,75 g; 11,5 + 17,75 = 29,25 g.","Cl₂ mol (0,25)","Cl₂ kütlesi","Toplamın eşitliği"),
]),
Q("10.1.8","Gazların özellikleri",`<p>Kapalı bir sert kapta bir gaz örneği bulunuyor. Kap ısıtılınca manometredeki basınç artıyor. Gazın yoğunluğu aynı koşullarda sıvı haline göre çok düşüktür.</p>`,[
 B("Gaz basıncını tanecik modeliyle tanımlayınız.",5,"Gaz taneciklerinin kabın çeperine sürekli çarpması ve birim yüzeye uyguladığı kuvvet basıncı oluşturur.","Çarpma","Birim yüzeye kuvvet"),
 B("Gaz ile sıvıyı tanecikler arası uzaklık ve sıkıştırılabilirlik açısından karşılaştırınız.",6,"Gaz taneciklerinde aralar çok geniştir, kolay sıkıştırılır; sıvıda tanecikler yakındır, çok az sıkıştırılır.","Gazda uzaklık","Sıvıda uzaklık","Sıkıştırılabilirlik karşılaştırması"),
 B("Kap ısıtılınca basıncın artmasını açıklayınız.",5,"Tanecik hızı artar, çeperlere daha sık ve daha şiddetli çarpar; sabit hacimde basınç artar.","Hız artışı","Çarpma","Sabit hacim"),
]),
]);})();
(function(){"use strict";const {B,Q,PUSH,BT,BL,H,AM}=window.YZX10;
/* S4: 10.1.3, 10.1.4, 10.1.6, 10.1.7x2, 10.1.8x2 */
PUSH(4,"Çevremizdeki Tepkimeler","Çökelme, mol, yanma tepkimeleri ve gazlar","Doğada, evde ve laboratuvarda gerçekleşen tepkimeler aynı kurallara uyar. Bu senaryoda yanma, çökelme ve gaz davranışlarını inceleyeceksiniz.",[
Q("10.1.3","Çökelme tepkimesi",`<p>CaCl₂ çözeltisine Na₂CO₃ çözeltisi eklendiğinde çözelti bulanıklaşır ve beyaz bir katı çöker.</p>`,[
 B("Tepkimenin gerçekleştiğini gösteren göstergeyi yazınız.",4,"Beyaz çökelek oluşumu (çözeltinin bulanıklaşması).","Gösterge","Gözlemle ilişki"),
 B("Denkleştirilmiş tepkime denklemini yazınız.",5,"CaCl₂ + Na₂CO₃ → CaCO₃(k) + 2NaCl","Tepkenler/ürünler","Katsayı","Çöken madde (CaCO₃)"),
 B("Net iyon denklemini yazınız.",5,"Ca²⁺(suda) + CO₃²⁻(suda) → CaCO₃(k)","İyonlar","Çökelek","Gözlemci iyonlar (Na⁺, Cl⁻) dışarıda"),
]),
Q("10.1.4","Mol ve kütle",`<p>2 mol NH₃ içeren bir örnek hazırlanıyor.</p>${AM}`,[
 B("NH₃'ün mol kütlesini ve 2 mol NH₃'ün kütlesini bulunuz.",4,"14 + 3 = 17 g/mol; 2 × 17 = 34 g.","Mol kütlesi","Kütle"),
 B("Örnekteki molekül sayısını yazınız.",5,"2 × 6,02×10²³ = 1,204×10²⁴ molekül.","Mol–tanecik ilişkisi","Sonuç","Birim/gösterim"),
 B("Örnekteki toplam atom sayısını bulunuz.",5,"Her molekülde 4 atom: 2 mol × 4 = 8 mol atom = 4,816×10²⁴ atom.","Atom/molekül (4)","Mol atom (8)","Atom sayısı"),
]),
Q("10.1.6","Yanma tepkimesinin denkleştirilmesi",`<p>Etanın yanması: C₂H₆ + O₂ → CO₂ + H₂O (denkleştirilmemiş)</p>`,[
 B("Atom sayılarının eşit olmadığı yerleri belirtiniz.",4,"C: 2 ≠ 1; H: 6 ≠ 2; O: 2 ≠ 3.","C","H ve O"),
 B("Tamsayı katsayılarıyla denkleştiriniz.",6,"2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O","C dengesi","H dengesi","O dengesi"),
 B("Denklemi C₂H₆ katsayısı 1 olacak şekilde yazarsak ne olur? Neden tamsayı tercih edilir?",4,"C₂H₆ + 7/2 O₂ → 2CO₂ + 3H₂O olur; kesirli katsayı tanecik sayısı olarak anlamsızdır, tanecikler tam sayıdadır.","Kesirli denklem","Tanecik sayısı yorumu"),
]),
Q("10.1.7","Stokiyometri (1)",`<p>CH₄ + 2O₂ → CO₂ + 2H₂O (CH₄: 16, O₂: 32, CO₂: 44 g/mol). 3,2 g CH₄ tamamen yanıyor.</p>`,[
 B("Yanan CH₄'ün mol sayısını bulunuz.",5,"3,2 / 16 = 0,2 mol.","Sonuç"),
 B("Harcanan O₂'nin kütlesini bulunuz.",5,"1:2 oranıyla 0,4 mol O₂ = 12,8 g.","Oran","Kütle"),
 B("Oluşan CO₂'nin kütlesini bulunuz.",5,"0,2 mol × 44 = 8,8 g.","Oran","Kütle"),
]),
Q("10.1.7","Stokiyometri (2)",`<p>Suyun elektrolizi: 2H₂O → 2H₂ + O₂ (H₂O: 18, H₂: 2, O₂: 32 g/mol). 18 g su ayrıştırılıyor.</p>`,[
 B("Oluşan H₂'nin mol sayısını ve kütlesini bulunuz.",5,"18 g su = 1 mol; 2:2 oranıyla 1 mol H₂ = 2 g.","Su mol sayısı","H₂ mol ve kütle"),
 B("Oluşan O₂'nin kütlesini bulunuz.",5,"2:1 oranıyla 0,5 mol O₂ = 16 g.","Oran","Kütle"),
 B("Elde edilen sonuçlarla kütlenin korunumunu gösteriniz.",5,"2 g + 16 g = 18 g; ürünlerin kütlesi tepken kütlesine eşittir.","Toplama","Eşitlik","Yorum"),
]),
Q("10.1.8","Gazların özellikleri (1)",`${BT(["Gözlem","Durum"],[["Açık şişedeki parfüm","Koku odaya yayılıyor"],["Helyum dolu balon","Havada yükseliyor"],["Şişede gaz","Şişenin şeklini alıyor"]])}`,[
 B("Gazın kabın şeklini almasını tanecik modeliyle açıklayınız.",5,"Gaz tanecikleri serbest ve her yöne hareket eder; bulundukları kabın tüm hacmini doldurur.","Serbest hareket","Kabı doldurma"),
 B("Kokunun odaya yayılması gazların hangi özelliğidir? Nedenini yazınız.",5,"Karışabilirlik (difüzyon); tanecikler sürekli hareket eder ve havadaki taneciklerin arasına karışır.","Özelliğin adı","Hareketin açıklanması"),
 B("Helyum balonunun yükselmesini yoğunluk açısından açıklayınız.",4,"Helyumun yoğunluğu havadan düşüktür; daha az yoğun olan yükselir.","Yoğunluk karşılaştırması","Sonuç"),
]),
Q("10.1.8","Gazların özellikleri (2)",`<p>Sıcak bir yaz gününde şişirilmiş bir bisiklet lastiği güneşte bırakılınca patlamıştır.</p>`,[
 B("Bu olay gaz basıncının hangi değişkenle ilişkisini gösterir?",5,"Sıcaklıkla; sıcaklık artınca basınç da artar.","Sıcaklık–basınç","Yönün yazılması"),
 B("Olayı tanecik modeliyle açıklayınız.",5,"Isınınca tanecik hızı artar; çeperlere daha sık ve şiddetli çarparlar, basınç lastiğin dayanımını aşar.","Hız artışı","Çarpma ve basınç","Sonuç"),
 B("Bir gazın basıncını artırmak için iki yol yazınız.",4,"Sıcaklığı artırmak ve hacmi küçültmek (ya da gaz miktarını artırmak).","Birinci yol","İkinci yol"),
]),
]);})();
(function(){"use strict";const {B,Q,PUSH,BT,BL,H,AM}=window.YZX10;
/* S5: 10.1.4, 10.1.5x2, 10.1.6, 10.1.7, 10.1.8, 10.1.9x2 */
PUSH(5,"Gaz ve Madde","Mol, bağıntılar, denkleştirme, stokiyometri ve gaz yasaları","Bu senaryoda madde miktarını ölçüt alıp değişkenler arasındaki ilişkileri hipotezlerle sınayacaksınız.",[
Q("10.1.4","Mol kavramı",`${AM}`,[
 B("Mol kavramını bir cümleyle tanımlayınız.",4,"Mol, 6,02×10²³ tanecik içeren madde miktarıdır.","Tanecik sayısı","Madde miktarı ifadesi"),
 B("1 mol O₂'nin kütlesini ve molekül sayısını yazınız.",4,"32 g; 6,02×10²³ molekül.","Kütle","Molekül sayısı"),
 B("0,2 mol Al'nin kütlesini bulunuz.",4,"0,2 × 27 = 5,4 g.","Bağıntı","Sonuç"),
]),
Q("10.1.5","Kütle–mol–tanecik ilişkisi (1)",`${BT(["Madde","Kütle (g)","Mol sayısı"],[["CH₄","8","?"],["O₂","16","?"]])}${AM}`,[
 B("Tablodaki mol sayılarını hesaplayınız.",4,"CH₄: 8/16 = 0,5 mol; O₂: 16/32 = 0,5 mol.","CH₄","O₂"),
 B("\"Mol sayısı aynı ise atom sayısı da aynıdır\" hipotezini bu örneklerle sınayınız.",5,"Molekül sayıları eşittir (0,5 NA) ama CH₄ molekülünde 5, O₂ molekülünde 2 atom vardır: atom sayıları 2,5 NA ve 1 NA'dır. Hipotez yanlıştır.","Molekül sayılarının eşitliği","Atom sayılarının hesabı","Hipotezin reddi"),
 B("Kütle–mol grafiğinin nasıl bir doğru olmasını beklersiniz? Eğim neyi verir?",4,"Orijinden geçen doğrusal bir grafik; eğim mol kütlesidir.","Doğrusal/orantılı","Eğim = mol kütlesi"),
]),
Q("10.1.5","Kütle–mol–tanecik ilişkisi (2)",`<p>3,01×10²³ tane NH₃ molekülü içeren bir örnek vardır.</p>${AM}`,[
 B("Örneğin mol sayısını bulunuz.",4,"3,01×10²³ / 6,02×10²³ = 0,5 mol.","Sonuç"),
 B("Örneğin kütlesini bulunuz.",5,"0,5 × 17 = 8,5 g.","Mol kütlesi","Kütle"),
 B("Örnekteki hidrojen atomu sayısını bulunuz.",4,"Her NH₃'te 3 H: 0,5 × 3 = 1,5 mol H = 9,03×10²³ atom.","H/molekül","Atom sayısı"),
]),
Q("10.1.6","Denklem denkleştirme",`<p>KClO₃ → KCl + O₂ (denkleştirilmemiş)</p>`,[
 B("Atom sayıları eşit olmayan yerleri belirtiniz.",3,"O: 3 ≠ 2 (K ve Cl eşit).","Tutarsızlığın yeri"),
 B("Denklemi denkleştiriniz.",6,"2KClO₃ → 2KCl + 3O₂","K dengesi","Cl dengesi","O dengesi"),
 B("Denkleştirilmiş denklemde atom sayılarının eşitliğini gösteriniz.",3,"K: 2 = 2; Cl: 2 = 2; O: 6 = 6.","Üç atom kontrolü"),
]),
Q("10.1.7","Stokiyometri",`<p>2Mg + O₂ → 2MgO (Mg: 24, O₂: 32, MgO: 40 g/mol). 4,8 g Mg tamamen yanıyor.</p>`,[
 B("Mg'nin mol sayısını bulunuz.",4,"4,8 / 24 = 0,2 mol.","Sonuç"),
 B("Oluşan MgO'nun kütlesini bulunuz.",4,"2:2 oranıyla 0,2 mol × 40 = 8 g.","Oran","Kütle"),
 B("Harcanan O₂ kütlesini bulup kütle korunumunu gösteriniz.",4,"0,1 mol O₂ = 3,2 g; 4,8 + 3,2 = 8 g.","O₂ kütlesi","Toplam"),
]),
Q("10.1.8","Gazların özellikleri",`<p>Üç durum: (1) Kapalı kapta gaz ısıtılıyor. (2) Pompayla bir balona hava ekleniyor. (3) Gaz, katı ve sıvıyla karşılaştırılıyor.</p>`,[
 B("(1) durumunda basınç neden artar?",4,"Tanecik hızı artar, çeperlere çarpma sıklığı ve şiddeti artar.","Hız","Çarpma"),
 B("(2) durumunda balonun hacmi neden artar?",4,"Gaz miktarı (tanecik sayısı) artar, çarpmalar artar; balon genişleyerek basıncı dengeler.","Madde miktarı","Hacim artışı"),
 B("Gazların yoğunluğu katı ve sıvılardan neden çok düşüktür?",4,"Gaz tanecikleri arasında geniş boşluk vardır; aynı hacimde daha az tanecik ve kütle bulunur.","Boşluk","Kütle/hacim yorumu"),
]),
Q("10.1.9","Gay-Lussac ilişkisi",`<p>Sabit hacimli kapalı kapta bir gazın basıncı ölçülmüştür.</p>${BT(["T (K)","250","300","350"],[["P (atm)","1,0","1,2","1,4"]])}${H(BL("P – T grafiği",["250","300","350"],[1,1.2,1.4],"T (K)","P (atm)"))}<p class="bzn">Grafik ve sayısal değerler temsilî veridir.</p>`,[
 B("P/T oranını hesaplayınız.",4,"1,0/250 = 1,2/300 = 1,4/350 = 0,004 atm/K; sabittir.","Oranlar","Sabit olduğu"),
 B("T = 500 K'de basınç kaç atm olur?",5,"P = 0,004 × 500 = 2,0 atm.","Sabiti kullanma","Sonuç"),
 B("Bu ilişkinin grafiğini nasıl çizerdiniz? Kelvin kullanmanın nedeni nedir?",4,"Orijinden geçen doğrusal grafik (doğru orantı); Kelvin'de sıcaklık sıfır noktası taneciklerin hızının sıfırlandığı mutlak sıcaklıktır.","Grafik biçimi","Kelvin gerekçesi"),
]),
Q("10.1.9","Avogadro ilişkisi",`<p>Sabit sıcaklık ve basınçta gaz miktarı arttıkça hacim ölçülmüştür.</p>${BT(["n (mol)","0,5","1","2"],[["V (L)","12","24","48"]])}`,[
 B("n ile V arasındaki ilişkiyi yazınız.",4,"V/n sabittir (24 L/mol); n arttıkça V orantılı artar (doğru orantı).","Oran","Doğru orantı"),
 B("n = 3 mol için hacmi bulunuz.",5,"V = 24 × 3 = 72 L.","Sabiti kullanma","Sonuç"),
 B("Bu ilişkiyi inceleyen araştırma için bağımsız, bağımlı ve kontrol değişkenlerini yazınız.",4,"Bağımsız: mol sayısı; bağımlı: hacim; kontrol: sıcaklık ve basınç.","Bağımsız ve bağımlı","Kontrol değişkenleri"),
]),
]);})();
