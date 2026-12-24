(function(){"use strict";
const {BT,BB,BL,BTEM}=window.YZH;
const YZ=window.YZ=[];
window.YZCFG={ders:"KİMYA",kisa:"Kimya",sinif:9,kod:"KİM.9",sure:40};
const sum=a=>a.reduce((x,y)=>x+y.p,0);
const A=(s,p,kr,o)=>({s,p,kr,o});
const KR=(p,...l)=>{const n=l.length,b=Math.floor(p/n);return l.map((t,i)=>[t,i<n-1?b:p-b*(n-1)])};
const B=(s,p,o,...l)=>A(s,p,KR(p,...l),o);
const Q=(k,b,c,a)=>({k:"KİM."+k,b,c,p:sum(a),a});
const RENK=["#2A7F9E","#7A5BA8","#2E7A52","#C2603B"];
const PUSH=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI",baslik,s);q.forEach(x=>x.a.forEach(y=>{const t=y.kr.reduce((u,v)=>u+v[1],0);if(t!==y.p)console.error("KRITER HATASI",baslik,x.k,y.s)}));YZ.push({id:"k"+i,baslik,tema,renk:RENK[i-1],giris,q})};
const H=s=>`<div class="hrk">${s}</div>`;
window.YZX={A,B,Q,KR,PUSH,BT,BB,BL,BTEM,H};
})();
(function(){"use strict";const {B,Q,PUSH,BT,BB,H}=window.YZX;
/* S1: 9.1.3, 9.1.4, 9.1.5, 9.1.6, 9.1.7, 9.1.8, 9.2.2 */
PUSH(1,"Elementlerin Hikâyesi","Atom modelleri, orbitaller, periyodik tablo ve iyonik bağ","Bir kimya kulübü, atomun keşif hikâyesini ve elementlerin periyodik tablodaki düzenini anlatan bir poster hazırlıyor. Posterin her bölümü sizden bir kimya sorusunun yanıtını bekliyor.",[
Q("9.1.3","Atom modelleri ve bilimin değişebilirliği",`<p>Rutherford'un ekibi, çok ince bir altın levhaya α (alfa) parçacıkları (+ yüklü) göndermiştir. Gözlemler şöyledir: <b>parçacıkların çoğu levhadan sapmadan geçmiş, çok azı sapmış, yaklaşık 20 000 parçacıktan biri geri dönmüştür.</b></p>${H(Vatom({z:3,not:"Li"}))}`,[
 B("Parçacıkların çoğunun sapmadan geçmesi, atomun yapısı hakkında ne gösterir?",5,"Atomun büyük kısmı boşluktur; parçacıklar çarpacak bir engelle karşılaşmadan geçmiştir.","Gözlemin doğru yorumu (çoğu geçti)","\"Atom büyük oranda boşluktur\" sonucu"),
 B("Çok az parçacığın geri dönmesinden hangi sonucu çıkarırsınız?",5,"Atomun merkezinde küçük, yoğun ve (+) yüklü bir çekirdek vardır; (+) yüklü α parçacığı çekirdekten itilerek geri dönmüştür.","Çekirdeğin varlığı","Çekirdeğin küçük/yoğun ve (+) yüklü olması","Geri dönme ile itme ilişkisi"),
 B("Bu gözlemler Thomson modelinin hangi varsayımıyla çelişir? Bu durum bilimsel bilgi hakkında ne söyler?",4,"Thomson'a göre (+) yük atom içinde düzgün dağılmıştır; gözlemler bunu desteklemez. Yeni veriler modeli değiştirdiği için bilimsel bilgi kesin değil, kanıtla gelişebilir.","Çelişen varsayım","Bilimsel bilginin değişebilirliği"),
]),
Q("9.1.4","Orbitallerin bağıl enerjileri",`<p>Bir öğrenci, orbitallerin bağıl enerjilerini aşağıdaki (temsilî) tabloda toplamıştır.</p>${BT(["Orbital","1s","2s","2p","3s","3p","4s","3d"],[["Bağıl enerji (birim)","1","4","5","8","9","11","12"]])}<p class="bzn">${window.YZH.BTEM}</p>`,[
 B("Tablodaki orbitalleri enerjisi en düşükten en yükseğe doğru sıralayınız.",5,"1s < 2s < 2p < 3s < 3p < 4s < 3d","Sıralamanın başlangıcı (1s en düşük)","Orta kısım doğru","Sıralamanın sonu (3d en yüksek)"),
 B("Tabloya göre 4s ve 3d orbitallerinden hangisi önce dolar? Gerekçeniz nedir?",5,"4s önce dolar; enerjisi (11) 3d'ninkinden (12) daha düşüktür, elektronlar düşük enerjili orbitalden başlayarak yerleşir.","Doğru orbital (4s)","Enerji değerlerinin karşılaştırılması","Düşük enerjiden başlama ilkesi"),
 B("4p orbitalinin bağıl enerjisinin hangi değerden büyük olmasını beklersiniz? Nedeniyle yazınız.",4,"12'den büyük olmasını beklerim; doldurma sırasında 4p, 3d'den sonra gelir, yani enerjisi 3d'den yüksektir.","12'den büyük tahmini","Doldurma sırasıyla gerekçe"),
]),
Q("9.1.5","Elektronların orbitallere yerleşimi",`<p>Aşağıda boş bir orbital enerji diyagramı verilmiştir. ₇N atomunun elektronlarını bu diyagrama yerleştirdiğinizi düşününüz.</p>${H(Vdoldur({e:0,t:"Orbital enerji diyagramı"}))}`,[
 B("₇N atomunun elektron dizilimini yazınız.",4,"1s² 2s² 2p³","1s² ve 2s² doğru","2p³ doğru"),
 B("2p orbitallerindeki 3 elektron nasıl yerleşir? Hangi kurala göre?",5,"Üç 2p orbitalinin her birine birer elektron girer (↑ ↑ ↑). Hund kuralı: eş enerjili orbitallerde önce her orbitale birer elektron yerleşir, sonra eşleşme olur.","Her orbitale birer elektron","Hund kuralının adı","Hund kuralının açıklaması"),
 B("₂₀Ca atomunun elektron dizilimini yazınız. Son elektronlar neden 3d'ye değil 4s'ye girer?",5,"1s² 2s² 2p⁶ 3s² 3p⁶ 4s². 4s orbitalinin enerjisi 3d'den düşük olduğu için önce 4s dolar.","Dizilimin doğruluğu","4s'nin 3d'den önce dolması","Enerji gerekçesi"),
]),
Q("9.1.6","Elementlerin periyodik tablodaki yeri",`<p>X, Y, Z ve T atomlarının elektron dizilimleri aşağıdadır (periyodik tabloyu kullanabilirsiniz).</p>${BT(["Atom","Elektron dizilimi"],[["X","1s² 2s² 2p⁶ 3s² 3p⁴"],["Y","1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹"],["Z","1s² 2s² 2p⁵"],["T","1s² 2s² 2p⁶ 3s² 3p⁵"]])}${H(Vperiyodik({t:"Periyodik tablo (ilk 36 element)"}))}`,[
 B("X ve Y atomlarının periyot ve grup numaralarını bulunuz.",5,"X: 3. periyot, 6A grubu (6 değerlik e⁻). Y: 4. periyot, 1A grubu (1 değerlik e⁻).","X'in periyodu (3)","X'in grubu (6A)","Y'nin periyodu ve grubu"),
 B("Z ve T aynı grupta mıdır? Gerekçelendiriniz.",5,"Evet, ikisi de 7A grubundadır: ikisinin de 7 değerlik elektronu var (Z 2. periyot, T 3. periyot).","Aynı grup kararı","Değerlik elektron sayısı gerekçesi"),
 B("Y atomu metal midir, ametal midir? Dizilime dayanarak açıklayınız.",4,"Metaldir (alkali metal); tek değerlik elektronu vardır ve bunu vermeye yatkındır.","Metal kararı","Değerlik elektronuna dayalı açıklama"),
]),
Q("9.1.7","İyon oluşumu",`<p>Magnezyum (₁₂Mg) ve oksijen (₈O) atomlarının tepkimesinde iyonlar oluşur.</p>${H(Vatom({z:12,not:"Mg"}))}${BT(["Atom","Proton sayısı","Değerlik e⁻ sayısı"],[["Mg","12","2"],["O","8","6"]])}`,[
 B("Mg atomu hangi iyonu oluşturur? İyonun elektron sayısını yazınız.",5,"Mg, 2 elektron vererek Mg²⁺ olur; iyonun 12 − 2 = 10 elektronu vardır.","Mg²⁺ iyonu","Elektron verme","10 elektron"),
 B("O atomu hangi iyonu oluşturur? Hangi soy gazla aynı elektron dizilimine ulaşır?",5,"O, 2 elektron alarak O²⁻ olur (10 elektron); Ne ile aynı dizilime ulaşır.","O²⁻ iyonu","Elektron alma","Ne dizilimi"),
 B("Mg²⁺ ile Na⁺ iyonlarının elektron dizilimi aynı mıdır? Nedenini yazınız.",4,"Evet; ikisi de 10 elektrona sahiptir ve 1s² 2s² 2p⁶ dizilimindedir (Ne dizilimi).","Aynı olduğu kararı","Elektron sayılarının hesabı (10 ve 10)"),
]),
Q("9.1.8","Periyodik özelliklerin değişimi",`<p>3. periyottaki bazı elementlerin atom yarıçapları (temsilî) grafikte verilmiştir.</p>${H(BB("Atom yarıçapı (pm)",["Na","Mg","Al","Si"],[186,160,143,118],"pm","#2A7F9E"))}<p class="bzn">${window.YZH.BTEM}</p>`,[
 B("Aynı periyotta soldan sağa gidildikçe atom yarıçapı nasıl değişir? Gerekçesini yazınız.",6,"Azalır. Kabuk sayısı aynı kalırken çekirdek yükü artar; çekirdeğin elektronlara çekimi artar, atom küçülür.","Azalma yönü","Aynı kabuk sayısı","Çekirdek yükü artışı ve çekim"),
 B("Aynı periyotta birinci iyonlaşma enerjisinin genel eğilimi nedir?",5,"Soldan sağa genel olarak artar; çünkü çekirdeğe çekim arttıkça elektronu koparmak zorlaşır.","Artış eğilimi","Çekim gerekçesi"),
 B("Cl atomunun yarıçapı Si'den büyük müdür, küçük müdür?",4,"Küçüktür; Cl aynı periyotta Si'nin sağındadır ve çekirdek yükü daha büyüktür.","Doğru karşılaştırma","Periyottaki yer ve çekirdek yükü"),
]),
Q("9.2.2","İyonik bağın oluşumu",`<p>Bir deneyde bazı maddelerin özellikleri incelenmiş ve sonuçlar tabloda toplanmıştır.</p>${BT(["Madde","Katı halde elektrik iletkenliği","Sulu çözeltisinde iletkenlik","Erime noktası (°C)"],[["NaCl","Yok","Var","801"],["Şeker","Yok","Yok","186"]])}${H(Vbag({tur:"iyonik"}))}`,[
 B("Na ve Cl atomlarından NaCl oluşumunu elektron alışverişi üzerinden yazınız.",5,"Na bir elektron verir (Na → Na⁺ + e⁻), Cl bir elektron alır (Cl + e⁻ → Cl⁻). Zıt yüklü iyonlar arasındaki çekimle iyonik bağ oluşur.","Na'nın elektron vermesi","Cl'nin elektron alması","İyonlar arası çekim"),
 B("NaCl katı halde iletken değilken sulu çözeltisi neden iletkendir?",5,"Katıda iyonlar yerlerinde sabittir; suda iyonlar serbest hareket eder ve yük taşır.","Katıda iyonların sabit olması","Çözeltide hareketli iyonlar"),
 B("Mg ve O atomları arasında oluşacak bileşiğin formülünü ve bağ türünü yazınız.",5,"MgO; metal (2 e⁻ verir) ile ametal (2 e⁻ alır) arasında iyonik bağdır.","Formül (MgO)","Bağ türü (iyonik)","Elektron aktarımı gerekçesi"),
]),
]);})();
(function(){"use strict";const {B,Q,PUSH,BT,BB,H}=window.YZX;
/* S2: 9.1.1, 9.1.4, 9.1.6, 9.1.7, 9.1.8, 9.2.1, 9.2.2 */
PUSH(2,"Kimya Hayattır, Madde Nasıl Bağlanır?","Günlük hayat, orbitaller, periyodik tablo, metalik ve iyonik bağ","Bir bilim şenliğinde \"Kimya Hayattır\" standı kurulmuştur. Ziyaretçiler hem günlük hayattaki kimyayı hem de maddelerin neden böyle davrandığını soruyor.",[
Q("9.1.1","Kimya biliminin günlük hayata katkısı",`<p>Standdaki ürünler ve kullanım alanları aşağıda verilmiştir.</p>${BT(["Ürün","Alan"],[["Aşı ve ilaçlar","Sağlık"],["Gübre","Tarım"],["Sabun ve deterjan","Temizlik"],["Şarj edilebilir pil","Enerji"]])}`,[
 B("Her ürünün hangi ihtiyacı karşıladığını birer cümleyle yazınız.",6,"Aşı/ilaç: hastalıklardan korunma ve tedavi. Gübre: bitki verimini artırma. Sabun: kir ve mikropları uzaklaştırma. Pil: taşınabilir enerji sağlama.","Aşı/ilaç","Gübre","Sabun/deterjan","Pil"),
 B("Ürünlerden biri hiç olmasaydı günlük yaşam nasıl etkilenirdi?",4,"Örn. gübre olmasaydı tarımsal verim düşer, gıda yetersizliği artardı.","Seçilen ürün ve etkisi","Gerekçenin mantıklı olması"),
 B("Tablodan yola çıkarak kimya biliminin yaşam kalitesine katkısı hakkında bir çıkarım yazınız.",3,"Kimya; sağlık, gıda, hijyen ve enerji gibi temel ihtiyaçlarda çözüm üreterek yaşam kalitesini artırır.","Genel çıkarım","Tablodaki örneklerle ilişki"),
]),
Q("9.1.4","Orbitallerin bağıl enerjileri",`<p>Bir öğrenci orbitallerin bağıl enerji sırasını şemada göstermek istiyor. Bazı orbitallerin (temsilî) enerji değerleri tabloda verilmiştir.</p>${BT(["Orbital","2s","2p","3s","3p","4s"],[["Bağıl enerji (birim)","4","5","8","9","11"]])}${H(Vdoldur({e:0,t:"Orbitallerin bağıl enerji sırası"}))}<p class="bzn">${window.YZH.BTEM}</p>`,[
 B("3p ve 4s orbitallerinden hangisi önce dolar? Veriye dayanarak yazınız.",4,"3p önce dolar; enerjisi (9) 4s'ninkinden (11) düşüktür.","Doğru orbital","Verilere dayanma"),
 B("₁₉K atomunun son elektronunun hangi orbitale gireceğini tahmin ediniz ve gerekçelendiriniz.",5,"4s orbitaline girer; 3p'ye kadar 18 elektron dolmuştur ve sıradaki en düşük enerjili orbital 4s'dir.","Tahmin (4s)","18 elektronun yerleşimi","Enerji sırasıyla gerekçe"),
 B("Üç 2p orbitalinin enerjileri birbirinden farklı mıdır? Nedenini yazınız.",4,"Hayır, eş enerjilidirler; aynı alt kabuğa (2p) ait olup yalnızca uzaydaki yönelimleri farklıdır.","Eş enerjili oldukları","Aynı alt kabuk gerekçesi"),
]),
Q("9.1.6","Elementlerin periyodik tablodaki yeri",`${H(Vperiyodik({t:"Periyodik tablo (ilk 36 element)",hl:{Mg:"#ffe08a"}}))}<p>Tabloda sarı ile işaretlenen element ₁₂Mg'dir.</p>`,[
 B("₁₂Mg'nin periyot ve grup numarasını elektron dizilimine dayanarak bulunuz.",5,"1s² 2s² 2p⁶ 3s²: en dış kabuk 3 olduğu için 3. periyot; 2 değerlik elektronu olduğu için 2A grubu.","Dizilim yazımı","Periyot (3)","Grup (2A)"),
 B("3. periyotta yer alan 7A grubu elementinin atom numarasını ve sembolünü bulunuz.",5,"2·8·7 = 17 elektron; atom numarası 17, sembolü Cl.","Elektron sayısı (17)","Sembol (Cl)"),
 B("₁₉K ile ₁₁Na aynı grupta mıdır? Nedenini yazınız.",4,"Evet, ikisi de 1A grubundadır; ikisinin de tek değerlik elektronu vardır (K 4. periyot, Na 3. periyot).","Aynı grup kararı","Değerlik elektronu gerekçesi"),
]),
Q("9.1.7","İyon oluşumu",`<p>Aşağıdaki tabloda bazı atomlar ve oluşturdukları iyonlar verilmiştir.</p>${BT(["Atom","Atom numarası","Oluşan iyon"],[["Al","13","Al³⁺"],["S","16","S²⁻"],["F","9","?"]])}`,[
 B("Al³⁺ iyonunun elektron sayısını ve elektron dizilimini yazınız.",5,"13 − 3 = 10 elektron; 1s² 2s² 2p⁶ (Ne dizilimi).","Elektron sayısı (10)","Dizilim"),
 B("S²⁻ iyonunun elektron sayısını bulunuz. Hangi soy gazla aynı dizilime sahiptir?",5,"16 + 2 = 18 elektron; Ar ile aynı dizilimdedir.","18 elektron","Ar dizilimi"),
 B("F atomu iyon oluştururken elektron alır mı, verir mi? Oluşan iyonu ve nedenini yazınız.",5,"Elektron alır, F⁻ olur; 7 değerlik elektronu vardır ve bir elektron alınca 8 elektronla (Ne dizilimi) kararlı olur.","Elektron alması","F⁻ iyonu","7 değerlik e⁻ ve kararlılık gerekçesi"),
]),
Q("9.1.8","Periyodik özelliklerin değişimi",`<p>7A grubundaki bazı elementlerin elektronegatiflik değerleri (temsilî) grafikte verilmiştir.</p>${H(BB("Elektronegatiflik",["F","Cl","Br"],[4.0,3.2,3.0],"","#7A5BA8"))}<p class="bzn">${window.YZH.BTEM}</p>`,[
 B("Aynı grupta yukarıdan aşağıya inildikçe elektronegatiflik nasıl değişir?",5,"Azalır (F > Cl > Br).","Azalma yönü","Grafikteki değerlere dayanma"),
 B("Bu değişimin nedenini atom yarıçapıyla ilişkilendirerek açıklayınız.",5,"Aşağı inildikçe kabuk sayısı artar, atom yarıçapı büyür; çekirdeğin dış elektronlara çekimi zayıflar, elektron çekme eğilimi azalır.","Yarıçapın artışı","Çekimin zayıflaması","Sonuca bağlama"),
 B("Na'nın elektronegatifliği Cl'den büyük müdür, küçük müdür? Gerekçesini yazınız.",5,"Küçüktür; aynı periyotta soldan sağa elektronegatiflik artar ve Cl, Na'nın sağındadır.","Doğru karşılaştırma","Periyot eğilimi","Yerlerin yorumu"),
]),
Q("9.2.1","Metalik bağın oluşumu",`<p>Bakır telin parlak olduğu, elektriği iletebildiği ve çekiçle ezilince kırılmadan şekil aldığı gözlenmiştir.</p>${H(Vbag({tur:"metalik"}))}`,[
 B("Metalik bağın oluşumunu şekle dayanarak açıklayınız.",5,"Metal atomları değerlik elektronlarını verir; (+) yüklü iyon (katyon) çekirdekleri serbest elektron denizi ile çevrilir ve aralarındaki çekim metalik bağı oluşturur.","Katyonlar ve serbest elektronlar","Aradaki çekim"),
 B("Metaller elektriği neden iletir?",5,"Serbest elektronlar metal içinde hareket edebildiği için yük taşıyabilir.","Serbest elektronlar","Hareket ve yük taşıma"),
 B("Bakır levha çekiçlenince neden kırılmaz?",5,"Katyon katmanları birbirinin üzerinden kayar, serbest elektron denizi bağı korur; bu yüzden metaller dövülebilirdir.","Katmanların kayması","Elektron denizinin bağı koruması","Dövülebilirlik sonucu"),
]),
Q("9.2.2","İyonik bağın oluşumu",`<p>Magnezyum, klor gazında yandığında MgCl₂ oluşur. Oluşan katı kırılgandır, suda çözününce elektriği iletir.</p>${H(Vbag({tur:"iyonik"}))}`,[
 B("Mg ve Cl atomlarından MgCl₂ oluşumunu elektron alışverişiyle açıklayınız.",6,"Mg 2 elektron vererek Mg²⁺ olur; her Cl bir elektron alarak Cl⁻ olur. 1 Mg²⁺ ile 2 Cl⁻ zıt yük çekimiyle MgCl₂ oluşturur.","Mg'nin 2 elektron vermesi","Her Cl'nin 1 elektron alması","1 Mg²⁺ : 2 Cl⁻ oranı ve çekim"),
 B("İyonik katı darbe alınca neden kırılır?",4,"Kristalde katman kayınca aynı yüklü iyonlar karşı karşıya gelir; itme kuvvetiyle kristal parçalanır.","Aynı yüklerin karşılaşması","İtme ve kırılma"),
 B("MgCl₂'nin sulu çözeltisi elektriği neden iletir?",5,"Suda iyonlar birbirinden ayrılıp serbest hareket eder; hareketli yüklü taneciklerle elektrik akımı taşınır.","İyonların ayrılması","Hareketli yük ile iletim"),
]),
]);})();
(function(){"use strict";const {B,Q,PUSH,BT,BB,BL,H}=window.YZX;
/* S3: 9.1.3, 9.1.4, 9.1.5, 9.1.8, 9.2.1, 9.2.2, 9.2.3 */
PUSH(3,"Elementten Maddeye","Bohr modeli, orbitaller, iyonlaşma enerjisi ve kimyasal bağlar","Bir lise laboratuvarında atomun yapısı ve maddelerin bağ türleri araştırılıyor. Öğrenciler önce atomdan yola çıkıp sonra maddelerin özelliklerine ulaşıyor.",[
Q("9.1.3","Atom modelleri ve bilimin değişebilirliği",`<p>Hidrojen gazı akım geçirilerek ışık yaydırıldığında ışık bir prizmadan geçirilmiştir. Sürekli bir renk bandı yerine yalnızca <b>belirli renklerde ince çizgiler</b> görülmüştür.</p>${H(Vatom({z:1,not:"H"}))}`,[
 B("Çizgi spektrumu, atomdaki elektronların enerjisi hakkında ne düşündürür?",5,"Elektronların enerjisi her değeri alamaz; atomda belirli (kesikli) enerji düzeyleri vardır ve ışık, düzeyler arası geçişte yayılır.","Kesikli enerji düzeyleri","Işık yayılması ile geçiş ilişkisi"),
 B("Bu gözlem Rutherford modelinin hangi eksikliğini ortaya koyar?",4,"Rutherford modeli elektronların neden belirli enerji düzeylerinde bulunduğunu ve çizgi spektrumunu açıklayamaz.","Eksikliğin belirlenmesi","Gözlemle ilişki"),
 B("Bohr'un modeli geliştirmesi, bilimsel bilgi hakkında ne gösterir?",3,"Bilimsel modeller yeni gözlem ve verilerle geliştirilir; bilgi kesin ve değişmez değil, gelişebilirdir.","Değişebilirlik çıkarımı","Model–gözlem ilişkisi"),
]),
Q("9.1.4","Orbitallerin bağıl enerjileri",`<p>Bazı orbitallerin bağıl enerjileri (temsilî) tabloda verilmiştir.</p>${BT(["Orbital","1s","2p","3p","4s","3d"],[["Bağıl enerji (birim)","1","5","9","11","12"]])}<p class="bzn">${window.YZH.BTEM}</p>`,[
 B("Verilen orbitalleri enerjisi en düşükten en yükseğe sıralayınız.",5,"1s < 2p < 3p < 4s < 3d","Başlangıç (1s)","Orta sıra","Son sıra (3d)"),
 B("3d orbitali mi 4s orbitali mi önce dolar? Veriye dayanarak yazınız.",5,"4s önce dolar; enerjisi (11) 3d'den (12) düşüktür.","Doğru orbital","Verilerin karşılaştırılması","Düşük enerji ilkesi"),
 B("2p alt kabuğu en fazla kaç elektron alabilir? Nedenini yazınız.",4,"6 elektron; 2p'de 3 orbital vardır ve her orbital en fazla 2 elektron alır.","6 elektron","3 orbital × 2 gerekçesi"),
]),
Q("9.1.5","Elektronların orbitallere yerleşimi",`<p>Aşağıdaki boş diyagramı kullanarak ₁₇Cl atomunun elektronlarını yerleştirdiğinizi düşününüz.</p>${H(Vdoldur({e:0,t:"Orbital enerji diyagramı"}))}`,[
 B("₁₇Cl atomunun elektron dizilimini yazınız.",4,"1s² 2s² 2p⁶ 3s² 3p⁵","1s² 2s² 2p⁶ doğru","3s² 3p⁵ doğru"),
 B("₁₇Cl atomunun eşleşmemiş (tek) elektron sayısını bulunuz. Hangi kurala dayanırsınız?",5,"1 elektron: 3p⁵ → iki orbital dolu (↑↓), biri yarı dolu (↑). Hund kuralı: önce her orbitale birer elektron girer, sonra eşleşir.","1 tek elektron","3p orbitallerinin yerleşimi","Hund kuralı"),
 B("₂₀Ca atomunun değerlik elektron sayısını dizilimine dayanarak bulunuz.",5,"1s² 2s² 2p⁶ 3s² 3p⁶ 4s²: en dış kabuktaki (4s) 2 elektron değerlik elektronudur.","Dizilim","En dış kabuğun belirlenmesi","Sonuç (2)"),
]),
Q("9.1.8","Periyodik özelliklerin değişimi",`<p>2. periyot elementlerinin birinci iyonlaşma enerjileri tabloda ve grafikte verilmiştir.</p>${BT(["Element","Li","Be","B","C","N","O","F","Ne"],[["İE (kJ/mol)","520","900","801","1086","1402","1314","1681","2081"]])}${H(BL("1. iyonlaşma enerjisi (kJ/mol)",["Li","Be","B","C","N","O","F","Ne"],[520,900,801,1086,1402,1314,1681,2081],"Element","kJ/mol"))}<p>Na'nın birinci iyonlaşma enerjisi 496 kJ/mol'dür.</p>`,[
 B("2. periyotta soldan sağa birinci iyonlaşma enerjisi genel olarak nasıl değişir?",5,"Genel olarak artar (520'den 2081'e).","Artış yönü","Verilerle destek"),
 B("Li'nin en düşük, Ne'nin en yüksek değere sahip olmasını açıklayınız.",5,"Soldan sağa çekirdek yükü artar, atom yarıçapı küçülür; Ne'nin dış elektronu çok sıkı tutulur, Li'ninki kolay koparılır.","Çekirdek yükü artışı","Yarıçap azalması","Li ve Ne yorumu"),
 B("Li ile Na'nın değerlerini karşılaştırarak gruplarda yukarıdan aşağıya eğilimi yorumlayınız.",5,"Na (496) < Li (520): grupta aşağı inildikçe azalır; yarıçap büyür, dış elektron çekirdekten uzaklaşıp daha kolay koparılır.","Değerlerin karşılaştırılması","Azalma eğilimi","Yarıçapla ilişkilendirme"),
]),
Q("9.2.1","Metalik bağın oluşumu",`<p>Na ve Mg metallerinin erime noktaları: <b>Na: 98 °C</b>, <b>Mg: 650 °C</b>. Na'nın 1, Mg'nin 2 değerlik elektronu vardır.</p>${H(Vbag({tur:"metalik"}))}`,[
 B("Metalik bağ hangi tür atomlar arasında oluşur? Kısaca açıklayınız.",4,"Metal atomları arasında; değerlik elektronları serbestleşir, katyonlar ve serbest elektron denizi arasındaki çekimle bağ oluşur.","Metal–metal","Elektron denizi açıklaması"),
 B("Metal tellerin ince tel haline getirilebilmesini açıklayınız.",5,"Katyon katmanları kayabilir; elektron denizi bağı sürdürdüğü için metal kırılmadan şekil alır (işlenebilirlik).","Katmanların kayması","Bağın korunması","Sonuç"),
 B("Mg'nin erime noktasının Na'dan yüksek olmasını metalik bağ açısından yorumlayınız.",6,"Mg'nin 2 değerlik elektronu vardır; daha fazla serbest elektron ve daha yüklü katyon, metalik bağı daha güçlü yapar; bağı koparmak için daha fazla enerji gerekir.","Değerlik elektron sayısı","Bağ kuvveti","Erime noktası ilişkisi"),
]),
Q("9.2.2","İyonik bağın oluşumu",`<p>Bazı iyonik bileşiklerin özellikleri tabloda verilmiştir.</p>${BT(["Bileşik","Oda sıcaklığında hâli","Erime noktası (°C)"],[["NaCl","Katı","801"],["KBr","Katı","734"]])}<p>X metali 1, Y ametali 7 değerlik elektronuna sahiptir ve X ile Y bir iyonik bileşik oluşturmaktadır.</p>`,[
 B("X ve Y'den oluşan bileşiğin formülünü ve iyon yüklerini yazınız.",5,"X bir elektron verir (X⁺), Y bir elektron alır (Y⁻); bileşik XY'dir.","X⁺ ve Y⁻ yükleri","Formül (XY)"),
 B("İyonik bileşiklerin sulu çözeltilerinin elektriği iletmesini açıklayınız.",5,"Suda iyonlar ayrılıp serbest hareket eder; hareketli yüklü taneciklerle akım taşınır.","İyonların serbest kalması","Hareketli yükle iletim"),
 B("Tablodaki bileşiklerin oda sıcaklığında katı ve erime noktalarının yüksek olmasını açıklayınız.",5,"İyonlar arasındaki çekim güçlüdür; kristal kafesi bozmak için çok yüksek enerji gerekir.","Güçlü iyonlar arası çekim","Yüksek enerji gereksinimi"),
]),
Q("9.2.3","Kovalent bağın oluşumu",`<p>İki H atomu arasında bağ oluşurken ortak bir elektron çifti kullanılır. Su ve şekerin elektriği iletmediği, NaCl'nin ise sulu çözeltisinin ilettiği gözlenmiştir.</p>${H(Vbag({tur:"kovalent"}))}`,[
 B("H₂ molekülündeki bağın oluşumunu açıklayınız.",5,"Her H atomu 1 elektron paylaşır; ortak bir elektron çifti oluşur ve her atom He dizilimine (2 elektron) ulaşır.","Elektron paylaşımı","Ortak elektron çifti","Kararlı dizilim"),
 B("Su ve şeker çözeltilerinin iletken olmaması kovalent bileşikler hakkında ne söyler?",5,"Kovalent bileşikler çoğunlukla iyon içermez, çözeltide serbest yüklü tanecik olmadığından elektriği iletmezler.","İyon içermedikleri","İletkenlik ilişkisi"),
 B("Cl₂ molekülünde kaç ortak elektron çifti vardır? Nedenini yazınız.",5,"1 çift; her Cl atomunun 7 değerlik elektronu vardır, birer elektron paylaşarak 8 elektronla (oktet) kararlı olur.","1 ortak çift","7 değerlik elektronu","Oktet gerekçesi"),
]),
]);})();
(function(){"use strict";const {B,Q,PUSH,BT,BB,BL,H}=window.YZX;
/* S4: 9.1.2, 9.1.3, 9.1.5, 9.1.6, 9.1.7, 9.1.8 x2, 9.2.3 */
PUSH(4,"Çözüm Üreten Kimya","Kimyasal güvenlik, atom modelleri, periyodik özellikler ve kovalent bağ","Bir okulun kimya kulübü hem evdeki kimyasal risklere çözüm arıyor hem de atomun yapısından başlayarak elementlerin özelliklerini ve bağlarını inceliyor.",[
Q("9.1.2","Kimyasal maddelerin kullanımından kaynaklanan problemler",`<p>Bir evde temizlik yapan kişi, aynı kovada <b>çamaşır suyu</b> ile <b>tuz ruhu</b>nu (HCl) karıştırmış ve kapalı banyoda çalışırken öksürme ve nefes darlığı yaşamıştır. Bu karışımdan zehirli <b>klor gazı</b> çıkar.</p>`,[
 B("Olayda karşılaşılan problemi tanımlayınız.",5,"İki temizlik maddesinin bilinçsizce karıştırılması zehirli klor gazı oluşturmuş ve kapalı ortamda solunması sağlığı tehlikeye atmıştır.","Karıştırma hatasının belirlenmesi","Zehirli gaz oluşumu","Kapalı ortam/sağlık etkisi"),
 B("Bu problemi önlemek için iki çözüm önerisi yazınız.",4,"Temizlik ürünlerini asla karıştırmamak; etiketi okuyup uyarılara uymak; ortamı havalandırmak; koruyucu eldiven/maske kullanmak.","Birinci öneri","İkinci öneri"),
 B("Kimyasal ürünlerin kendi kaplarında saklanmasının gerekçesini yazınız.",3,"Yanlış kullanımı ve karışmayı önler, etiketteki uyarılar ve kullanım bilgisine erişimi sağlar.","Gerekçe","Etiket bilgisiyle ilişki"),
]),
Q("9.1.3","Atom modelleri ve bilimin değişebilirliği",`<p>Atom modellerinin gelişimi aşağıdaki tabloda özetlenmiştir.</p>${BT(["Model","Temel varsayım"],[["Dalton","?"],["Thomson","?"],["Rutherford","?"]])}`,[
 B("Her modelin temel varsayımını yazınız.",6,"Dalton: Atom bölünemeyen, içi dolu küredir. Thomson: (+) yüklü kürenin içine elektronlar gömülüdür (üzümlü kek). Rutherford: (+) yüklü küçük ve yoğun bir çekirdek vardır, elektronlar çevresinde dolanır.","Dalton","Thomson","Rutherford"),
 B("Dalton modeli hangi keşif/gözlem sonucunda yetersiz kalmıştır?",3,"Elektronun keşfi (katot ışınları deneyleri) atomun bölünebildiğini göstermiştir.","Keşfin belirlenmesi","Atomun bölünebilir olması"),
 B("Tablodan hareketle bilimsel bilgi hakkında bir çıkarım yazınız.",3,"Yeni deney ve veriler modelleri değiştirmiştir; bilimsel bilgi kanıta dayalıdır ve gelişebilir.","Çıkarım","Tablo ile ilişki"),
]),
Q("9.1.5","Elektronların orbitallere yerleşimi",`<p>Aşağıdaki boş diyagramı kullanarak ₈O atomunun elektronlarını yerleştirdiğinizi düşününüz.</p>${H(Vdoldur({e:0,t:"Orbital enerji diyagramı"}))}`,[
 B("₁₃Al atomunun elektron dizilimini yazınız.",4,"1s² 2s² 2p⁶ 3s² 3p¹","1s² 2s² 2p⁶","3s² 3p¹"),
 B("₈O atomunun 2p orbitallerindeki elektronları nasıl yerleşir? Kaç eşleşmemiş elektron vardır?",5,"2p⁴: bir orbital çift (↑↓), diğer ikisi tek (↑ ↑). Eşleşmemiş elektron sayısı 2'dir (Hund kuralı).","2p⁴ yerleşimi","Eşleşmemiş sayısı (2)","Hund kuralı"),
 B("Pauli ilkesine göre bir orbitaldeki iki elektronun spinleri nasıl olmalıdır?",3,"Zıt (ters) spinli olmalıdır (↑↓); bir orbital en fazla 2 elektron alır.","Zıt spin","En çok 2 elektron"),
]),
Q("9.1.6","Elementlerin periyodik tablodaki yeri",`${H(Vperiyodik({t:"Periyodik tablo (ilk 36 element)"}))}`,[
 B("₁₅P atomunun periyot ve grup numarasını bulunuz.",5,"1s² 2s² 2p⁶ 3s² 3p³: 3. periyot, 5A grubu (5 değerlik elektronu).","Dizilim","Periyot (3)","Grup (5A)"),
 B("2. periyot, 2A grubundaki elementin sembolünü ve atom numarasını bulunuz.",4,"Be; 1s² 2s² dizilimi, atom numarası 4.","Sembol (Be)","Atom numarası (4)"),
 B("Ne ve Ar elementleri aynı grupta mıdır? Dizilimlerine dayanarak yazınız.",3,"Evet, ikisi de 8A (soy gaz); ikisinin de dış kabuğu 8 elektronla doludur.","Aynı grup","Dolu dış kabuk"),
]),
Q("9.1.7","İyon oluşumu",`<p>₁₉K ve ₁₇Cl atomları tepkimeye girerek K⁺ ve Cl⁻ iyonlarını oluşturur.</p>${H(Vatom({z:17,not:"Cl"}))}`,[
 B("K⁺ iyonunun elektron sayısını ve dizilimini yazınız.",4,"19 − 1 = 18 elektron; 1s² 2s² 2p⁶ 3s² 3p⁶ (Ar dizilimi).","Elektron sayısı","Dizilim"),
 B("Cl⁻ iyonunun elektron sayısını yazınız ve K⁺ ile karşılaştırınız.",4,"17 + 1 = 18 elektron; K⁺ ile aynı elektron sayısı ve dizilimdedir.","18 elektron","Karşılaştırma"),
 B("Elektron sayıları aynı olan bu iyonlardan hangisinin yarıçapı daha büyüktür? Nedeniyle yazınız.",4,"Cl⁻; proton sayısı (17) K⁺'ninkinden (19) azdır, çekirdek elektronları daha zayıf çeker.","Doğru iyon","Proton sayısı gerekçesi"),
]),
Q("9.1.8","Periyodik özelliklerin değişimi (1)",`<p>1A grubundaki bazı elementlerin atom yarıçapları (temsilî) verilmiştir.</p>${H(BB("Atom yarıçapı (pm)",["Li","Na","K","Rb"],[152,186,227,248],"pm","#C2603B"))}<p class="bzn">${window.YZH.BTEM}</p>`,[
 B("Grupta yukarıdan aşağıya atom yarıçapı nasıl değişir?",4,"Artar (152 → 248 pm).","Artış yönü","Değerlere dayanma"),
 B("Bu değişimin nedenini yazınız.",4,"Aşağı inildikçe elektron kabuğu sayısı artar, dış elektronlar çekirdekten uzaklaşır.","Kabuk sayısı artışı","Uzaklaşma"),
 B("Cs, Rb'nin altında yer alır. Cs'nin atom yarıçapı hakkında ne söylersiniz?",4,"Rb'den büyüktür; grupta aşağıda olduğu için kabuk sayısı daha fazladır.","Doğru karşılaştırma","Gerekçe"),
]),
Q("9.1.8","Periyodik özelliklerin değişimi (2)",`<p>3. periyottaki bazı elementlerin elektronegatiflik değerleri (temsilî) grafikte verilmiştir.</p>${H(BL("Elektronegatiflik",["Na","Mg","Al","Si","P","S","Cl"],[0.9,1.2,1.5,1.8,2.1,2.5,3.0],"Element","EN"))}<p class="bzn">${window.YZH.BTEM}</p>`,[
 B("Soldan sağa elektronegatiflik nasıl değişir?",4,"Artar (0,9'dan 3,0'a).","Artış yönü","Değerlere dayanma"),
 B("Bu değişimin nedenini çekirdek yükü ve kabuk sayısı ile açıklayınız.",5,"Kabuk sayısı sabit kalırken çekirdek yükü artar; bağ elektronlarını çekme eğilimi artar.","Kabuk sayısı sabit","Çekirdek yükü artışı","Elektron çekme eğilimi"),
 B("Na ile Cl arasındaki bağın iyonik olma eğilimini elektronegatiflik farkıyla yorumlayınız.",5,"Fark büyüktür (3,0 − 0,9 = 2,1); Cl elektronu çeker, Na verir ve elektron aktarımıyla iyonik bağ oluşur.","Farkın hesaplanması","Elektron aktarımı","İyonik bağ sonucu"),
]),
Q("9.2.3","Kovalent bağın oluşumu",`<p>Suyun (H₂O) bir molekülünde O atomu iki H atomuyla bağ yapmıştır. Sıvı suyun elektriği çok zayıf ilettiği gözlenmiştir.</p>${H(Vlewis({}))}`,[
 B("H₂O molekülünde O ile H arasında kaç ortak elektron çifti oluşur? Açıklayınız.",5,"2 ortak çift: O'nun 6 değerlik elektronu vardır ve 2 elektrona ihtiyaç duyar; her H ile birer çift paylaşır.","Çift sayısı (2)","O'nun 2 elektron eksiği","H atomlarının katkısı"),
 B("Su molekülünün formülünün H₂O olmasını değerlik elektronları ile açıklayınız.",5,"O oktete 2 elektronla tamamlanır, H ise 1 elektronla dubleti (He) tamamlar; 1 O için 2 H gerekir.","O için gereken elektron","H için gereken elektron","Oranın açıklanması"),
 B("Su neden iyonik değil de kovalent bir bileşiktir?",4,"İki ametal atomu elektron aktarmaz, ortak kullanır; iyon oluşmadığı için suyun iletkenliği çok zayıftır.","Ametal–ametal paylaşımı","İletkenlik gözlemiyle ilişki"),
]),
]);})();
