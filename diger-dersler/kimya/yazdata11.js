(function(){"use strict";
const {BT,BL}=window.YZH;
const LST=[];const CFG={ders:"KİMYA",kisa:"Kimya",sinif:11,kod:"KİM.11",sure:40};
(window.YZSET=window.YZSET||[]).push({cfg:CFG,list:LST});
const sum=a=>a.reduce((x,y)=>x+y.p,0);
const KR=(p,...l)=>{const n=l.length,b=Math.floor(p/n);return l.map((t,i)=>[t,i<n-1?b:p-b*(n-1)])};
const dist=(p,n)=>{const b=Math.floor(p/n),r=p-b*n;return Array.from({length:n},(_,i)=>b+(i<r?1:0))};
const U=(k,b,c,p,a)=>{const P=dist(p,a.length);const al=a.map((t,i)=>({s:t[0],p:P[i],kr:KR(P[i],...t.slice(2)),o:t[1]}));return{k:"KİM."+k,b,c,p:sum(al),a:al}};
const RENK=["#2A7F9E","#7A5BA8","#2E7A52","#C2603B","#B8860B"];
const PUSH=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI 11",baslik,s);q.forEach(x=>x.a.forEach(y=>{const t=y.kr.reduce((u,v)=>u+v[1],0);if(t!==y.p)console.error("KRITER HATASI 11",baslik,x.k,y.s)}));LST.push({id:"x11_"+i,no:i,baslik,tema,renk:RENK[(i-1)%RENK.length],giris,q})};
const H=s=>`<div class="hrk">${s}</div>`;
const PP=[17,17,17,17,16,16];
const S=(i,b,t,g,f)=>PUSH(i,b,t,g,f.map((x,j)=>U(x[0],x[1],x[2],PP[j],x[3])));
const N=`<p class="bzn">Sayısal değerler temsilîdir. Su için özgül ısı 4,18 J/g·°C alınız.</p>`;

S(1,"Isı Alışverişi Laboratuvarı","Enerji değişimi, enerji kaynakları, bağ enerjisi ve oluşum entalpisi","Kimya laboratuvarında fiziksel ve kimyasal olaylardaki enerji değişimi inceleniyor.",[
["11.1.1","Çözünmede sıcaklık değişimi",`${N}<p>Öğrenci iki kalorimetre kabında 100 g su kullanmıştır. Birinde NH₄NO₃, diğerinde NaOH çözmüş; suyun sıcaklığını ölçmüştür.</p>${BT(["Tuz","Başlangıç (°C)","Son (°C)"],[["NH₄NO₃","25","19"],["NaOH","25","34"]])}`,[
 ["Her çözünme olayının ekzotermik mi endotermik mi olduğunu gerekçesiyle yazınız.","NH₄NO₃: sıcaklık düştü, ortamdan ısı aldı → endotermik. NaOH: sıcaklık arttı, ortama ısı verdi → ekzotermik.","Tür belirleme","Sıcaklık verisiyle gerekçe"],
 ["NaOH çözünmesinde suya aktarılan ısıyı Q = m·c·ΔT ile bulunuz.","Q = 100·4,18·9 = 3762 J ≈ 3,76 kJ","Formül","Sonuç ve birim"]]],
["11.1.1","Hâl değişimlerinde enerji",`<p>Buz kalıbı oda sıcaklığında eriyor; yoğunlaşan su buharı soğuk bir cam yüzeyde su damlacığı oluşturuyor.</p>`,[
 ["Erime ve yoğunlaşma olaylarını enerji alışverişi açısından sınıflandırınız.","Erime ısı alır (endotermik); yoğunlaşma ısı verir (ekzotermik).","Erime","Yoğunlaşma"],
 ["Bu olayların fiziksel olay olduğunu hangi gözlemle savunursunuz? Bir karşıt örnek veriniz.","Madde cinsi değişmez, yalnızca hâli değişir; karşıt örnek: kâğıdın yanması kimyasal olaydır, yeni madde oluşur.","Madde cinsinin değişmemesi","Doğru karşıt örnek"]]],
["11.1.2","Yakıtların karşılaştırılması",`<p>Aynı kütlede yakıtların yanmasıyla açığa çıkan ısı tabloda verilmiştir.</p>${BT(["Yakıt","Isı (kJ/g)","Yanma ürünü"],[["Hidrojen","120","H₂O"],["Metan","50","CO₂, H₂O"],["Etanol","30","CO₂, H₂O"]])}`,[
 ["Gram başına en yüksek enerjiyi hangi yakıt sağlar? 10 g etanol yanınca kaç kJ ısı açığa çıkar?","Hidrojen; 10·30 = 300 kJ","Hidrojen","Hesap"],
 ["Hidrojenin çevre açısından avantajını yanma ürününe dayanarak yazınız.","Ürünü yalnızca su olduğundan CO₂ gibi sera gazı salmaz.","Ürün belirtme","Çevresel yorum"]]],
["11.1.2","Biyoyakıt hipotezi",`<p>Bir öğrenci “bitkisel atıklardan elde edilen biyoetanol, fosil yakıtlara alternatif enerji kaynağı olabilir” hipotezini kuruyor.</p>`,[
 ["Bu hipotezi sınamak için hangi iki ölçümü yaparsınız?","Aynı kütlede biyoetanol ve fosil yakıtın yanma ısısı ile yanma ürünlerinin miktarı ölçülür.","Yanma ısısı","Ürün/emisyon ölçümü"],
 ["Hipotezi destekleyen bir sonuç nasıl olurdu?","Biyoetanolün yanma ısısı yeterince yüksek ve net CO₂ salımı daha düşük bulunmalıdır.","Enerji ölçütü","Çevre ölçütü"]]],
["11.1.3","H₂ + Cl₂ tepkimesi",`<p>H₂(g) + Cl₂(g) → 2HCl(g). Bağ enerjileri (kJ/mol): H–H 436, Cl–Cl 243, H–Cl 431.</p>`,[
 ["Kırılan ve oluşan bağlardan harcanan/açığa çıkan enerjileri hesaplayınız.","Kırılan: 436+243 = 679 kJ; oluşan: 2·431 = 862 kJ","Kırılan bağlar","Oluşan bağlar"],
 ["Tepkime entalpisini bulunuz ve türünü belirtiniz.","ΔH = 679 − 862 = −183 kJ; ekzotermik","ΔH hesabı","Tür"]]],
["11.1.4","Metanın yanma entalpisi",`<p>CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(s). Standart oluşum entalpileri (kJ/mol): CH₄ −75, CO₂ −394, H₂O(s) −286, O₂ 0.</p>`,[
 ["O₂'nin standart oluşum entalpisi neden sıfırdır?","Kararlı hâldeki element olduğu için oluşumu için tepkime gerekmez; tanım gereği sıfırdır.","Element tanımı","Gerekçe"],
 ["Tepkimenin standart entalpisini hesaplayınız.","ΔH = [−394+2(−286)] − [−75+0] = −966+75 = −891 kJ","Ürün − girenler","Sonuç"]]]]);

S(2,"Bağ ve Entalpi","Bağ enerjileri, standart oluşum entalpileri ve tepkimelerin gerçekleşme şartları","Bir mühendislik ekibi tepkimelerin enerji dengesini ve gerçekleşme koşullarını inceliyor.",[
["11.1.3","Amonyak sentezi",`<p>N₂(g) + 3H₂(g) → 2NH₃(g). Bağ enerjileri (kJ/mol): N≡N 945, H–H 436, N–H 391.</p>`,[
 ["Kırılan ve oluşan bağ enerjilerinin toplamını bulunuz.","Kırılan: 945+3·436 = 2253 kJ; oluşan: 6·391 = 2346 kJ","Kırılan","Oluşan"],
 ["Tepkime entalpisini hesaplayınız ve ısı alışverişini yorumlayınız.","ΔH = 2253−2346 = −93 kJ; ekzotermik, ortama ısı verir.","Hesap","Yorum"]]],
["11.1.3","Metanın bağ enerjileriyle yanması",`<p>CH₄ + 2O₂ → CO₂ + 2H₂O(g). Bağ enerjileri (kJ/mol): C–H 414, O=O 498, C=O 799, O–H 463.</p>`,[
 ["Her mol CH₄ için kırılan bağ enerjisi toplamını bulunuz.","4·414 + 2·498 = 1656+996 = 2652 kJ","Bağ sayısı","Toplam"],
 ["Oluşan bağ enerjisini ve ΔH'yi bulunuz.","2·799 + 4·463 = 3450 kJ; ΔH = 2652−3450 = −798 kJ","Oluşan bağlar","ΔH"]]],
["11.1.4","Eten hidrojenlenmesi",`<p>C₂H₄(g) + H₂(g) → C₂H₆(g). ΔHf° (kJ/mol): C₂H₄ +52, C₂H₆ −85, H₂ 0.</p>`,[
 ["Tepkime entalpisini hesaplayınız.","ΔH = (−85) − (52+0) = −137 kJ","Formül","Sonuç"],
 ["Tepkime sonucunda 0,5 mol C₂H₆ oluşursa ısı değişimini bulunuz.","−137·0,5 = −68,5 kJ (ısı açığa çıkar)","Oran kurma","Sonuç ve yön"]]],
["11.1.4","Hidrojen peroksit bozunması",`<p>2H₂O₂(s) → 2H₂O(s) + O₂(g). ΔHf° (kJ/mol): H₂O₂(s) −188, H₂O(s) −286.</p>`,[
 ["Tepkimenin ΔH değerini bulunuz.","ΔH = 2(−286) − 2(−188) = −572+376 = −196 kJ","Katsayıları kullanma","Sonuç"],
 ["Isı açığa çıktığı hâlde H₂O₂ şişede uzun süre bozunmadan durabilir. Bunun nedeni ne olabilir?","Tepkimenin başlaması için aktivasyon enerjisi gerekir; oda koşulunda yeterli enerjili çarpışma sayısı azdır.","Aktivasyon enerjisi","Çarpışma sayısı"]]],
["11.1.5","Potansiyel enerji diyagramı",`<p>Bir tepkime için ileri aktivasyon enerjisi 80 kJ, tepkime entalpisi ΔH = −40 kJ'dir.</p>${H(BL("Potansiyel enerji (kJ)",["Girenler","Etkin kompleks","Ürünler"],[100,180,60],"İlerleme","E",[{y:[100,180,60],c:"#2A7F9E"}]))}`,[
 ["Geri tepkimenin aktivasyon enerjisini bulunuz.","Ea(geri) = 80+40 = 120 kJ","İlişki","Sonuç"],
 ["Girenler ürünlere göre neden daha yüksek enerjilidir? Tepkimenin ısı değişimini belirtiniz.","ΔH negatiftir; ürünlerin enerjisi daha düşüktür, ısı açığa çıkar (ekzotermik).","Enerji karşılaştırması","Isı değişimi"]]],
["11.1.5","Etkin çarpışma",`<p>NO(g) + O₃(g) → NO₂(g) + O₂(g) tepkimesinde her çarpışma ürün vermez.</p>`,[
 ["Bir çarpışmanın etkin olması için gereken iki şartı yazınız.","Taneciklerin yeterli enerjiye (en az Ea) sahip olması ve uygun doğrultuda çarpışması.","Yeterli enerji","Uygun doğrultu"],
 ["Sıcaklık artınca tepkimenin hızlanmasını bu şartlarla ilişkilendiriniz.","Sıcaklık artınca yeterli enerjili tanecik sayısı artar, etkin çarpışma sıklığı yükselir.","Enerjili tanecik artışı","Etkin çarpışma"]]]]);

S(3,"Hızın Peşinde","Tepkime hızı, zamanla değişimi ve hızı etkileyen faktörler","Bir endüstriyel tesiste tepkime hızları ve bunları değiştiren etkenler inceleniyor.",[
["11.1.5","Kibrit neden kendiliğinden yanmaz?",`<p>Kibrit çöpü havada duruyor; sürtülünce yanıyor ve tepkime kendiliğinden sürüyor.</p>`,[
 ["Sürtme işleminin işlevini aktivasyon enerjisi kavramıyla açıklayınız.","Sürtünme başlangıçta gerekli aktivasyon enerjisini sağlar; ardından açığa çıkan ısı tepkimeyi sürdürür.","Aktivasyon enerjisi","Isının sürdürmesi"],
 ["Aynı kibrit çöpünün yanması ekzotermik olduğu hâlde neden hemen başlamaz?","Ekzotermik olması aktivasyon enerjisi bariyerini ortadan kaldırmaz.","Ea bariyeri","Ekzotermik–başlama ayrımı"]]],
["11.1.6","Derişimin zamanla değişimi",`<p>A → ürün tepkimesinde A'nın derişimi ölçülmüştür.</p>${BT(["t (s)","0","10","20","30"],[["[A] (M)","1,00","0,60","0,36","0,22"]])}`,[
 ["0–10 s ve 10–20 s aralıklarındaki ortalama hızı bulunuz.","0–10: 0,40/10 = 0,040 M/s; 10–20: 0,24/10 = 0,024 M/s","İlk aralık","İkinci aralık"],
 ["Hızın zamanla neden azaldığını açıklayınız.","Girenin derişimi azaldıkça birim zamandaki etkin çarpışma sayısı azalır.","Derişim düşüşü","Çarpışma bağlantısı"]]],
["11.1.6","Katsayı ve hız ilişkisi",`<p>2N₂O₅(g) → 4NO₂(g) + O₂(g) tepkimesinde N₂O₅'in harcanma hızı 0,02 M/s'dir.</p>`,[
 ["NO₂'nin oluşum hızını bulunuz.","Katsayı oranından 0,02·4/2 = 0,04 M/s","Oran kurma","Sonuç"],
 ["O₂'nin oluşum hızını bulunuz.","0,02·1/2 = 0,01 M/s","Oran kurma","Sonuç"]]],
["11.1.7","Hızı etkileyen faktörler",`<p>Aynı miktarda çinko, aynı derişimdeki HCl çözeltisiyle tepkimeye sokuluyor. Deney 1: Zn parça, 25 °C. Deney 2: Zn toz, 25 °C. Deney 3: Zn toz, 45 °C. Çıkan H₂ hacmi 1. dakikada ölçülüyor.</p>${BT(["Deney","H₂ (mL)"],[["1","10"],["2","32"],["3","58"]])}`,[
 ["Deney 1 ile 2'yi karşılaştırarak hangi faktörün etkisinin incelendiğini ve sonucunu yazınız.","Temas yüzeyi; yüzey büyüyünce hız artar.","Değişken belirleme","Sonuç"],
 ["Deney 2 ile 3'ü karşılaştırarak sonucu tanecik düzeyinde açıklayınız.","Sıcaklık artınca daha fazla tanecik Ea'yı aşar, etkin çarpışma sayısı ve hız artar.","Sıcaklık etkisi","Tanecik açıklaması"]]],
["11.1.7","Kontrollü deney tasarımı",`<p>Bir öğrenci derişimin hıza etkisini araştırmak istiyor. Elinde farklı derişimlerde HCl, aynı kütlede mermer parçaları, kronometre ve gaz ölçme düzeneği var.</p>`,[
 ["Bağımlı, bağımsız ve kontrol edilen değişkenleri yazınız.","Bağımsız: HCl derişimi; bağımlı: gaz çıkış hızı/hacmi; kontrol: mermer kütlesi/yüzeyi, sıcaklık, çözelti hacmi.","Bağımsız-bağımlı","Kontrol değişkenleri"],
 ["Derişim arttıkça hızın nasıl değişmesini beklersiniz? Nedenini yazınız.","Hız artar; birim hacimdeki tanecik sayısı artar, çarpışma sıklığı yükselir.","Beklenen sonuç","Gerekçe"]]],
["11.1.8","Hız–derişim verisi",`<p>A + B → ürün tepkimesinde başlangıç hızları ölçülmüştür.</p>${BT(["Deney","[A] (M)","[B] (M)","Hız (M/s)"],[["1","0,1","0,1","2·10⁻³"],["2","0,2","0,1","8·10⁻³"],["3","0,1","0,2","4·10⁻³"]])}`,[
 ["A ve B'ye göre tepkime derecelerini bulunuz.","1→2: [A] 2 kat, hız 4 kat → A'ya göre 2. derece; 1→3: [B] 2 kat, hız 2 kat → B'ye göre 1. derece.","A'ya göre derece","B'ye göre derece"],
 ["Hız denklemini yazıp k değerini bulunuz.","Hız = k[A]²[B]; k = 2·10⁻³/(10⁻²·10⁻¹) = 2 M⁻²·s⁻¹","Denklem","k değeri"]]]]);

S(4,"Hız Denklemi ve Katalizör","Hız denklemi, katalizör ve enerji hesapları","Bir araştırma grubu hız bağıntılarını, katalizör etkisini ve enerji verilerini birlikte yorumluyor.",[
["11.1.8","Birinci derece tepkime",`<p>X → ürün tepkimesinin başlangıç hızları ölçülmüştür.</p>${BT(["[X] (M)","0,2","0,4"],[["Hız (M/s)","6·10⁻³","12·10⁻³"]])}`,[
 ["Tepkime derecesini ve hız denklemini yazınız.","[X] 2 kat → hız 2 kat; 1. derece; Hız = k[X]","Derece","Denklem"],
 ["k değerini ve [X] = 0,5 M iken hızı bulunuz.","k = 6·10⁻³/0,2 = 0,03 s⁻¹; hız = 0,03·0,5 = 0,015 M/s","k","Hız"]]],
["11.1.8","Hız denklemi yorumu",`<p>Bir tepkimenin hız denklemi Hız = k[A]²[B] olarak bulunmuştur.</p>`,[
 ["[A] iki katına, [B] aynı kalırsa hız kaç katına çıkar?","2² = 4 katına çıkar.","Üs kullanımı","Sonuç"],
 ["[A] ve [B] ikisi de yarıya inerse hız kaç katına iner?","(1/2)²·(1/2) = 1/8; hız sekizde birine iner.","Çarpım","Sonuç"]]],
["11.1.7","Katalizör etkisi",`<p>H₂O₂'nin bozunması MnO₂ katalizörüyle hızlanıyor.</p>${H(BL("Enerji (kJ)",["Girenler","Katalizörsüz tepe","Ürünler"],[60,140,20],"İlerleme","E",[{y:[60,140,20],c:"#7A5BA8"},{y:[60,100,20],c:"#2E7A52"}]))}`,[
 ["Katalizör tepkime hızını nasıl artırır?","Aktivasyon enerjisini düşüren alternatif bir yol sağlar; etkin çarpışma sayısı artar.","Ea düşürme","Etkin çarpışma"],
 ["Katalizör ΔH'yi ve ürün miktarını değiştirir mi?","ΔH değişmez; yalnızca denge/tepkime daha hızlı kurulur, ürün miktarı değişmez.","ΔH","Ürün miktarı"]]],
["11.1.6","Gaz oluşumunun hızı",`<p>Mg + 2HCl → MgCl₂ + H₂ tepkimesinde H₂ hacmi ölçülüyor.</p>${BT(["t (s)","0","20","40","60"],[["V(H₂) (mL)","0","40","64","76"]])}`,[
 ["0–20 s ve 40–60 s aralıklarındaki ortalama H₂ oluşum hızını bulunuz.","0–20: 40/20 = 2 mL/s; 40–60: 12/20 = 0,6 mL/s","İlk aralık","Son aralık"],
 ["Hızın azalma nedenini tahmin ediniz ve tepkimenin sonunu öngörünüz.","Giren madde azaldıkça hız düşer; giren biterse gaz çıkışı durur.","Neden","Tahmin"]]],
["11.1.2","Enerji kaynağı seçimi",`<p>Bir belediye ısınma için kömür, doğal gaz ve biyogaz seçeneklerini değerlendiriyor.</p>${BT(["Kaynak","Isı (kJ/g)","Yenilenebilir mi?"],[["Kömür","30","Hayır"],["Doğal gaz","50","Hayır"],["Biyogaz","50","Evet"]])}`,[
 ["Verilere göre hangi kaynağı öneren bir hipotez kurabilirsiniz? Gerekçeleyiniz.","Biyogaz: ısı değeri doğal gaza eşit, üstelik yenilenebilir olduğundan sürdürülebilir bir alternatiftir.","Seçim","Veriye dayalı gerekçe"],
 ["Hipotezinizi sınamak için bir ek ölçüm öneriniz.","Yanma sonrası CO₂ ve kirletici salımı ölçülerek karşılaştırılır.","Ölçüm önerisi","Karşılaştırma"]]],
["11.1.4","Azot monoksit oluşumu",`<p>N₂(g) + O₂(g) → 2NO(g). ΔHf° (kJ/mol): NO +90.</p>`,[
 ["Tepkimenin standart entalpisini hesaplayınız.","ΔH = 2·90 − 0 = +180 kJ","Formül","Sonuç"],
 ["Tepkimenin türünü belirtiniz. Bu yüzden NO'nun doğada ne zaman oluştuğunu yorumlayınız.","Endotermiktir; yüksek enerji gerektirir, örneğin şimşekte veya motor içinde yüksek sıcaklıkta oluşur.","Tür","Yorum"]]]]);

S(5,"Tersinir Dünya","Tersinir tepkimeler, denge süreci ve denge sabiti","Bir laboratuvarda kapalı kaplardaki tepkimelerin dengeye ulaşması izleniyor.",[
["11.2.1","Renk gözlemi",`<p>Kapalı bir tüpte renksiz N₂O₄ gazı bir süre sonra kahverengi NO₂ gazına dönüşmeye başlıyor; belli bir noktadan sonra renk koyulaşmayı bırakıyor. Tüp buzlu suya konunca renk açılıyor.</p>`,[
 ["Gözlemin tepkimenin tersinir olduğunu nasıl gösterdiğini açıklayınız.","Soğutunca NO₂ yeniden N₂O₄'e dönüşür (renk açılır); ürünler tekrar girenleri oluşturabildiği için tepkime tersinirdir.","Ürünün geri dönüşümü","Gözlemle ilişki"],
 ["Rengin belli bir noktadan sonra sabit kalmasının anlamını yazınız.","İleri ve geri tepkime hızları eşitlenmiştir; denge kurulmuştur.","Hızların eşitliği","Denge"]]],
["11.2.1","Açık ve kapalı kap",`<p>CaCO₃ ısıtıldığında CaO ve CO₂ oluşur. Açık kapta tepkime tamamlanır; kapalı kapta belli bir noktada ilerlemeyi bırakır.</p>`,[
 ["İki kap arasındaki farkın nedenini açıklayınız.","Açık kapta CO₂ kaçtığı için geri tepkime olmaz; kapalı kapta CO₂ kalır ve geri tepkime de gerçekleşir.","Açık kap","Kapalı kap"],
 ["Kapalı kapta tepkime durmuş mudur? Gerekçelendiriniz.","Hayır; denge dinamiktir, ileri ve geri tepkimeler aynı hızda sürer.","Dinamik denge","Gerekçe"]]],
["11.2.2","Derişim–zaman verisi",`<p>Kapalı kapta N₂O₄ ⇌ 2NO₂ dengesine ait derişimler ölçülmüştür.</p>${BT(["t (s)","0","10","20","30","40"],[["[N₂O₄] (M)","1,00","0,70","0,55","0,50","0,50"],["[NO₂] (M)","0","0,60","0,90","1,00","1,00"]])}`,[
 ["Dengenin yaklaşık hangi anda kurulduğunu belirtiniz ve gerekçesini yazınız.","≈30. saniyede; derişimler artık değişmiyor.","Zaman","Gerekçe"],
 ["Verilerin tepkime katsayılarıyla uyumunu kontrol ediniz (0–10 s).","N₂O₄ 0,30 M azalırken NO₂ 0,60 M artmıştır; 1:2 oranı katsayılarla uyumludur.","Değişimleri bulma","Oran"]]],
["11.2.2","Dengeye etki tahmini",`<p>Dengedeki N₂O₄ ⇌ 2NO₂ sistemine sabit sıcaklıkta bir miktar NO₂ ekleniyor.</p>`,[
 ["Sistemin ilk anda ve sonra nasıl davranacağını tahmin ediniz.","NO₂ derişimi artınca geri tepkime hızlanır, denge N₂O₄ yönüne kayar; yeni bir denge kurulur.","İlk tepki","Yeni denge"],
 ["Yeni dengede N₂O₄ derişimi eskisine göre nasıl olur?","Artar; ürün fazlalığı geri tepkime ile giren oluşturur.","Yön","Gerekçe"]]],
["11.2.3","Denge ifadesi yazma",`<p>Denge tepkimeleri: (I) N₂(g) + 3H₂(g) ⇌ 2NH₃(g); (II) CaCO₃(k) ⇌ CaO(k) + CO₂(g).</p>`,[
 ["(I) için Kc ifadesini yazınız.","Kc = [NH₃]² / ([N₂][H₂]³)","Pay–payda","Üsler"],
 ["(II) için Kc ifadesini yazınız ve neden katıların yer almadığını açıklayınız.","Kc = [CO₂]; katıların derişimi sabittir.","İfade","Gerekçe"]]],
["11.2.3","Denge sabiti çıkarımı",`<p>H₂ + I₂ ⇌ 2HI tepkimesi için aynı sıcaklıkta üç denge karışımı hazırlanmıştır.</p>${BT(["Deney","[H₂] (M)","[I₂] (M)","[HI] (M)"],[["1","0,1","0,1","0,4"],["2","0,2","0,05","0,4"],["3","0,4","0,1","0,8"]])}`,[
 ["Her deney için [HI]² / ([H₂][I₂]) oranını hesaplayınız.","Deney 1: 0,16/0,01 = 16; deney 2: 0,16/0,01 = 16; deney 3: 0,64/0,04 = 16","İşlemler","Sonuç"],
 ["Sonuçtan denge sabiti hakkında çıkarım yapınız.","Sıcaklık sabitken farklı derişimlerde oran sabit çıkar; bu değer Kc'dir (16).","Sabit oran","Çıkarım"]]]]);
})();
