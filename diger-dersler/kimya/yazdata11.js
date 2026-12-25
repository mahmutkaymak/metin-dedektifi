(function(){"use strict";
const {BT,BL,BB}=window.YZH;
const LST=[];const CFG={ders:"KİMYA",kisa:"Kimya",sinif:11,kod:"KİM.11",sure:40};
(window.YZSET=window.YZSET||[]).push({cfg:CFG,list:LST});
const sum=a=>a.reduce((x,y)=>x+y.p,0);
const KR=(p,...l)=>{const n=l.length,b=Math.floor(p/n);return l.map((t,i)=>[t,i<n-1?b:p-b*(n-1)])};
const dist=(p,n)=>{const b=Math.floor(p/n),r=p-b*n;return Array.from({length:n},(_,i)=>b+(i<r?1:0))};
const U=(k,b,c,p,a)=>{const P=dist(p,a.length);const al=a.map((t,i)=>({s:t[0],p:P[i],kr:KR(P[i],...t.slice(2)),o:t[1]}));return{k:"KİM."+k,b,c,p:sum(al),a:al}};
const RENK=["#2A7F9E","#7A5BA8","#2E7A52","#C2603B","#B8860B","#C0506B","#3F7CAC","#8A6D4B"];
const PUSH=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI 11",baslik,s);q.forEach(x=>x.a.forEach(y=>{const t=y.kr.reduce((u,v)=>u+v[1],0);if(t!==y.p)console.error("KRITER HATASI 11",baslik,x.k,y.s)}));LST.push({id:"x11_"+i,no:i,baslik,tema,renk:RENK[(i-1)%RENK.length],giris,q})};
const H=s=>`<div class="hrk">${s}</div>`;
const AM=`<p class="bzn">R = 0,082 L·atm/mol·K; 0 °C = 273 K; STP'de 1 mol gaz = 22,4 L. Atom kütleleri (g/mol): H=1, C=12, N=14, O=16, Na=23, Cl=35,5. Sayısal değerler temsilîdir.</p>`;
window.YK11={U,PUSH,BT,BL,BB,H,AM,B:{}};
})();
(function(){"use strict";const G=window.YK11,{U,BT,BL,BB,H,AM,B}=G;
const cfgTxt=(z)=>{const o=[["1s",2],["2s",2],["2p",6],["3s",2],["3p",6],["4s",2],["3d",10],["4p",6]];let r=z,s=[];const sup="⁰¹²³⁴⁵⁶⁷⁸⁹";o.forEach(([n,m])=>{const k=Math.min(r,m);if(k>0){s.push(n+String(k).split("").map(d=>sup[+d]).join(""));r-=k}});return s.join(" ")};
/* 11.1.2.1 – elektron dizilimi ve periyodik sistem (tek) */
const AD=[[15,"P","3","5A (15. grup)",5,"ametal"],[20,"Ca","4","2A (2. grup)",2,"toprak alkali metal"],[17,"Cl","3","7A (17. grup)",7,"halojen (ametal)"],[13,"Al","3","3A (13. grup)",3,"metal"]];
B.A1=AD.map((r,i)=>p=>U("11.1.2.1","Elektron dizilimi ve periyodik sistemdeki yer",i<2?`<p>Atom numarası ${r[0]} olan nötr X atomunun periyodik sistemdeki yeri belirlenecektir.</p>${H(Vdoldur({e:r[0],t:"Orbitallerin dolum sırası"}))}`:`<p>Nötr bir Y atomunun elektron dizilimi ${cfgTxt(r[0])} biçimindedir.</p>`,p,[
 [i<2?"X atomunun elektron dizilimini yazınız.":"Y atomunun atom numarasını ve elementin sembolünü yazınız.",i<2?cfgTxt(r[0])+".":`Elektron sayısı ${r[0]}; atom numarası ${r[0]}, element ${r[1]}.`,"Doğru dizilim/sayı","Orbital sırası"],
 ["Elementin periyot ve grup numarasını yazınız.",`${r[2]}. periyot, ${r[3]}.`,"Periyot (katman sayısı)","Grup (değerlik elektronu)"],
 ["Değerlik elektron sayısını ve elementin sınıfını yazınız.",`${r[4]} değerlik elektronu; ${r[5]}.`,"Değerlik elektronu","Sınıf"]]));
/* 11.1.1.1 + 11.1.2.1 – kuantum modeli ve yer */
B.A2=[
p=>U("11.1.1.1+11.1.2.1","Kuantum sayıları ve 16S'nin yeri",`<p>Atomun kuantum modelinde elektronlar n (baş), ℓ (açısal momentum) ve mℓ (manyetik) kuantum sayılarıyla tanımlanır. ₁₆S atomu incelenecektir.</p>${H(Vdoldur({e:0,t:"Orbital şeması (elektronları siz yerleştirin)"}))}`,p,[
 ["3p alt kabuğunun n ve ℓ değerlerini yazınız; kaç orbital ve en fazla kaç elektron içerdiğini belirtiniz.","n = 3, ℓ = 1; 3 orbital; en fazla 6 elektron.","n ve ℓ","Orbital sayısı","En çok elektron"],
 ["₁₆S atomunun elektron dizilimini yazınız.","1s² 2s² 2p⁶ 3s² 3p⁴.","Doğru dizilim","Sıra"],
 ["₁₆S'nin periyodik sistemdeki yerini ve değerlik elektron sayısını yazınız.","3. periyot, 6A (16. grup); 6 değerlik elektronu.","Periyot ve grup","Değerlik elektronu"]]),
p=>U("11.1.1.1+11.1.2.1","4s ve 3d enerji sırası: ₂₁Sc",`<p>Çok elektronlu atomlarda 4s orbitali 3d orbitalinden önce dolar. ₂₁Sc atomu incelenecektir.</p>${H(Vdoldur({e:0,t:"Orbital şeması (elektronları siz yerleştirin)"}))}`,p,[
 ["Orbitallerin dolum sırasında 4s'nin 3d'den önce dolmasının nedenini yazınız.","4s orbitalinin enerjisi 3d'den biraz daha düşüktür; elektronlar önce düşük enerjili orbitale yerleşir.","Enerji karşılaştırması","Gerekçe"],
 ["₂₁Sc atomunun elektron dizilimini yazınız.","1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹.","Doğru dizilim","Orbital sırası"],
 ["₂₁Sc'nin periyot ve grup bilgisini yazınız; neden d bloku elementi olduğunu belirtiniz.","4. periyot, 3B grubu; son elektron 3d orbitaline girdiği için d blokudur.","Periyot ve grup","d bloku gerekçesi"]]),
p=>U("11.1.1.1+11.1.2.1","Kararlılık ve ₂₄Cr",`<p>₂₄Cr atomunun elektron dizilimi beklenenden farklıdır. Yarı dolu d orbitalleri ek kararlılık sağlar.</p>${H(Vdoldur({e:0,t:"Orbital şeması (elektronları siz yerleştirin)"}))}`,p,[
 ["Beklenen ve gerçek elektron dizilimini yazınız.","Beklenen: [Ar] 4s² 3d⁴; gerçek: [Ar] 4s¹ 3d⁵.","Beklenen","Gerçek"],
 ["Bu farkın nedenini yazınız.","Yarı dolu 3d⁵ düzeni elektron-elektron itmesini azaltır ve daha kararlıdır; bir elektron 4s'den 3d'ye geçer.","Yarı dolu kararlılığı","Elektron geçişi"],
 ["₂₄Cr'nin periyot ve grubunu yazınız.","4. periyot, 6B grubu.","Periyot","Grup"]]),
p=>U("11.1.1.1+11.1.2.1","Hund kuralı ve ₇N",`<p>Aynı enerjili orbitallere elektronlar önce birer birer, aynı spinle yerleşir (Hund kuralı). ₇N atomu incelenecektir.</p>${H(Vdoldur({e:0,t:"Orbital şeması (elektronları siz yerleştirin)"}))}`,p,[
 ["₇N atomunun elektron dizilimini ve 2p orbitallerindeki yerleşimi yazınız.","1s² 2s² 2p³; üç p orbitalinin her birinde birer elektron vardır.","Dizilim","2p yerleşimi"],
 ["Eşlenmemiş elektron sayısını bulunuz ve Hund kuralıyla ilişkilendiriniz.","3 eşlenmemiş elektron; elektronlar önce boş orbitallere birer birer yerleşir.","Sayı","Hund kuralı"],
 ["₇N'nin periyodik sistemdeki yerini yazınız.","2. periyot, 5A (15. grup).","Periyot","Grup"]])];
/* 11.1.3.1 – periyodik özellikler (tek) */
B.B1=[
p=>U("11.1.3.1","Atom yarıçapı: periyot boyunca",`<p>Tabloda 3. periyot elementlerinin atom yarıçapları verilmiştir.</p>${H(BT(["Element","Na","Mg","Al","Si","P","S","Cl"],[["Yarıçap (pm)","186","160","143","118","110","103","99"]]))}${AM}`,p,[
 ["Soldan sağa atom yarıçapı nasıl değişir?","Azalır.","Eğilim","Veriyle ilişki"],
 ["Bu değişimin nedenini yazınız.","Katman sayısı aynı kalır, çekirdek yükü arttığı için değerlik elektronları daha güçlü çekilir.","Katman sayısı","Çekirdek yükü etkisi"],
 ["Cl atomunun yarıçapı Na'dan küçük olmasına rağmen elektron alma eğilimi neden yüksektir?","Etkin çekirdek yükü yüksek ve yarıçap küçüktür; dış katman 7 elektronlu olduğundan bir elektron alarak kararlı olur.","Çekirdek çekimi","Kararlı dizilim"]]),
p=>U("11.1.3.1","Birinci iyonlaşma enerjisi: grup boyunca",`<p>Tabloda 1A grubu elementlerinin birinci iyonlaşma enerjileri verilmiştir.</p>${H(BT(["Element","Li","Na","K"],[["IE₁ (kJ/mol)","520","496","419"]]))}${AM}`,p,[
 ["Yukarıdan aşağıya iyonlaşma enerjisi nasıl değişir?","Azalır.","Eğilim","Veriyle ilişki"],
 ["Bu değişimi katman sayısı ve çekirdek çekimi ile açıklayınız.","Katman sayısı arttıkça değerlik elektronu çekirdekten uzaklaşır ve iç elektronlar çekimi perdeler; elektron daha kolay koparılır.","Katman sayısı","Perdeleme/çekim"],
 ["Bu eğilim metalik aktifliği nasıl etkiler?","Elektron vermesi kolaylaştığından metalik aktiflik artar.","Aktiflik değişimi","Gerekçe"]])];
/* 11.1.3.1 + 11.1.4.1 – eğilim ve konum-özellik */
B.B2=[
p=>U("11.1.3.1+11.1.4.1","İyonlaşma enerjisi anomalisi: Mg ve Al",`<p>Tabloda 3. periyot elementlerinin birinci iyonlaşma enerjileri verilmiştir.</p>${H(BT(["Element","Na","Mg","Al","Si"],[["IE₁ (kJ/mol)","496","738","578","786"]]))}${AM}`,p,[
 ["Genel eğilimi ve bu eğilime uymayan elementi belirtiniz.","Soldan sağa artma eğilimi vardır; Al, Mg'den düşük olduğu için eğilime uymaz.","Genel eğilim","Uymayan element"],
 ["Al'nin IE₁ değerinin Mg'den küçük olmasının nedenini elektron dizilimiyle açıklayınız.","Mg: 3s² (dolu alt kabuk, kararlı); Al: 3s² 3p¹; 3p elektronu daha yüksek enerjili ve daha zayıf tutulur.","Mg dizilimi","Al dizilimi/gerekçe"],
 ["Si'nin yarı metal olduğunu göstermek için hangi bilgiye ihtiyaç vardır?","Hem metal hem ametal özellik göstermesi: elektrik iletkenliği ve tepkime davranışı.","İletkenlik","Tepkime davranışı"]]),
p=>U("11.1.3.1+11.1.4.1","Halojenlerin özellikleri",`<p>Tabloda 7A grubu elementlerinin özellikleri verilmiştir.</p>${H(BT(["Element","F","Cl","Br","I"],[["Atom yarıçapı (pm)","64","99","114","133"],["Elektronegatiflik","4,0","3,2","3,0","2,7"]]))}${AM}`,p,[
 ["Gruptaki yukarıdan aşağıya yarıçap ve elektronegatiflik değişimini yazınız.","Yarıçap artar; elektronegatiflik azalır.","Yarıçap","Elektronegatiflik"],
 ["Bu eğilimlerin nedenini açıklayınız.","Katman sayısı arttıkça bağ elektronları çekirdekten uzaklaşır ve çekim azalır.","Katman sayısı","Çekim azalışı"],
 ["Halojenlerin aktifliğini sıralayınız ve gerekçelendiriniz.","F > Cl > Br > I; elektron alma isteği (elektronegatiflik) azalır.","Sıralama","Gerekçe"]]),
p=>U("11.1.3.1+11.1.4.1","Alkali metallerin suyla tepkimesi",`<p>Li, Na ve K metalleri küçük parçalar hâlinde suya atıldığında Li yavaş, Na hızlı, K ise çok şiddetli tepkime verir.</p>${H(BT(["Element","Li","Na","K"],[["Atom yarıçapı (pm)","152","186","227"],["IE₁ (kJ/mol)","520","496","419"]]))}${AM}`,p,[
 ["Metallerin periyodik sistemdeki grubunu yazınız ve tepkime şiddeti sırasını belirtiniz.","1A (alkali metaller); K > Na > Li.","Grup","Tepkime sırası"],
 ["Tepkime şiddetinin neden bu sırayla arttığını tablodaki verilerle açıklayınız.","Yarıçap artar, IE₁ azalır; elektron vermesi kolaylaşır, aktiflik artar.","Yarıçap","IE₁ veri ilişkisi"],
 ["Suyla tepkimede oluşan gaz nedir?","Hidrojen gazı (H₂); çözelti bazik olur.","Gaz","Çözelti özelliği"]]),
p=>U("11.1.3.1+11.1.4.1","Metal, ametal, yarı metal",`<p>Tabloda 3. periyot elementlerinden bazılarının elektriksel iletkenlik ve oksit özellikleri verilmiştir.</p>${H(BT(["Element","İletkenlik","Oksidi suda"],[["Na","Çok iyi","Bazik"],["Si","Orta (yarı iletken)","Asidik/amfoter yönlü"],["S","İletmez","Asidik"]]))}${AM}`,p,[
 ["Tablodaki elementleri metal, yarı metal ve ametal olarak sınıflandırınız.","Na metal, Si yarı metal, S ametal.","Metal ve ametal","Yarı metal"],
 ["Oksitlerin asidik/bazik karakterini periyodik sistemdeki konumla ilişkilendiriniz.","Soldan sağa metalik karakter azalır; metal oksitler bazik, ametal oksitler asidiktir.","Eğilim","Örnek"],
 ["Elektron dizilimine dayanarak Na ve S'nin iyon yüklerini yazınız.","Na → Na⁺ (1 elektron verir); S → S²⁻ (2 elektron alır).","Na iyonu","S iyonu"]]),
p=>U("11.1.3.1+11.1.4.1","Periyot boyunca IE₁ ve 2. periyot",`<p>Grafikte 2. periyot elementlerinin birinci iyonlaşma enerjileri gösterilmiştir.</p>${H(BL("2. periyot IE₁ (kJ/mol)",["Li","Be","B","C","N","O","F","Ne"],[520,900,800,1086,1402,1314,1681,2081],"Element","IE₁",[{y:[520,900,800,1086,1402,1314,1681,2081],c:"#2A7F9E"}]))}${AM}`,p,[
 ["Genel eğilimi ve eğilime uymayan iki elementi yazınız.","Genel olarak artar; B (Be'den düşük) ve O (N'den düşük) eğilime uymaz.","Eğilim","Uymayan elementler"],
 ["O'nun IE₁ değerinin N'den küçük olmasının nedenini açıklayınız.","N: 2p³ yarı dolu kararlı; O: 2p⁴ eşleşmiş elektron itmesi, elektron daha kolay koparılır.","N dizilimi","O dizilimi/itme"],
 ["En yüksek IE₁ değerine sahip elementin neden Ne olduğunu açıklayınız.","Ne soy gazdır; dolu dış katman çok kararlıdır, elektronu koparmak zordur.","Dolu dış katman","Kararlılık"]])];
/* 11.1.5.1 – yükseltgenme basamakları ve elektron dizilimi */
B.C=[
p=>U("11.1.5.1","Klorun yükseltgenme basamakları",`<p>Klor, bileşiklerinde farklı yükseltgenme basamakları gösterir.</p>${H(BT(["Bileşik","HCl","HClO","HClO₃","HClO₄"],[["Cl'nin y.b.","−1","+1","+5","+7"]]))}`,p,[
 ["Cl atomunun elektron dizilimini ve değerlik elektron sayısını yazınız.","1s² 2s² 2p⁶ 3s² 3p⁵; 7 değerlik elektronu.","Dizilim","Değerlik elektronu"],
 ["Cl'nin en küçük ve en büyük yükseltgenme basamağını elektron dizilimiyle ilişkilendiriniz.","−1: bir elektron alarak soy gaz dizilimine ulaşır; +7: 7 değerlik elektronunun tamamını verir.","En küçük basamak","En büyük basamak"],
 ["HClO₄'te Cl'nin yükseltgenme basamağını işlem yaparak doğrulayınız.","H +1, O −2: +1 + x + 4(−2) = 0 → x = +7.","Toplam yükün sıfır olması","Sonuç"]]),
p=>U("11.1.5.1","Kükürtün yükseltgenme basamakları",`<p>Kükürt bileşiklerinde farklı yükseltgenme basamakları gösterir.</p>${H(BT(["Tür","H₂S","S₈","SO₂","SO₃"],[["S'nin y.b.","−2","0","+4","+6"]]))}`,p,[
 ["S atomunun elektron dizilimini ve grup numarasını yazınız.","1s² 2s² 2p⁶ 3s² 3p⁴; 6A grubu.","Dizilim","Grup"],
 ["S'nin alabileceği en küçük ve en büyük yükseltgenme basamağını gerekçelendiriniz.","En küçük −2 (2 elektron alır, 8 elektronlu düzen); en büyük +6 (6 değerlik elektronunu verir).","En küçük","En büyük"],
 ["SO₂'de S'nin yükseltgenme basamağını hesaplayınız.","x + 2(−2) = 0 → x = +4.","Denklem","Sonuç"]]),
p=>U("11.1.5.1","Azotun yükseltgenme basamakları",`<p>Azot, bileşiklerinde −3'ten +5'e kadar yükseltgenme basamağı gösterebilir.</p>${H(BT(["Tür","NH₃","N₂","NO","NO₂","HNO₃"],[["N'nin y.b.","−3","0","+2","+4","+5"]]))}`,p,[
 ["N atomunun elektron dizilimini ve değerlik elektron sayısını yazınız.","1s² 2s² 2p³; 5 değerlik elektronu.","Dizilim","Değerlik elektronu"],
 ["Azotun en küçük ve en büyük yükseltgenme basamaklarını elektron dizilimiyle açıklayınız.","−3: 3 elektron alarak oktet; +5: 5 değerlik elektronunu verir.","En küçük","En büyük"],
 ["HNO₃'te N'nin yükseltgenme basamağını hesaplayınız.","+1 + x + 3(−2) = 0 → x = +5.","Denklem","Sonuç"]]),
p=>U("11.1.5.1","Demirin iyonları: Fe²⁺ ve Fe³⁺",`<p>Demir (₂₆Fe) bileşiklerinde +2 ve +3 yükseltgenme basamaklarıyla bulunur.</p>${H(Vdoldur({e:0,t:"Orbital şeması (elektronları siz yerleştirin)"}))}`,p,[
 ["₂₆Fe atomunun elektron dizilimini yazınız.","1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶.","Doğru dizilim","Orbital sırası"],
 ["Fe²⁺ ve Fe³⁺ iyonlarının dizilimini yazınız.","Fe²⁺: [Ar] 3d⁶; Fe³⁺: [Ar] 3d⁵. Önce 4s elektronları, sonra 3d elektronu verilir.","Fe²⁺","Fe³⁺"],
 ["Fe³⁺'ün Fe²⁺'den kararlı olmasını nasıl açıklarsınız?","Fe³⁺'te 3d⁵ yarı dolu düzen kararlılık sağlar.","Yarı dolu d","Karşılaştırma"]])];
})();
(function(){"use strict";const G=window.YK11,{U,BT,BL,BB,H,AM,B}=G;
/* 11.2.1.2 gaz yasaları (tek) */
B.GY=[
p=>U("11.2.1.2","Boyle yasası",`<p>Sabit sıcaklıkta bir miktar gaz, pistonlu kapta sıkıştırılarak basınç-hacim verileri ölçülmüştür.</p>${H(BT(["P (atm)","1","2","4","8"],[["V (L)","8","4","2","1"]]))}${H(Vgaz({n:14,h:90,t:"Pistonlu kap"}))}${AM}`,p,[
 ["Basınç ile hacim arasındaki ilişkiyi yazınız ve P·V çarpımını hesaplayınız.","Ters orantılı; P·V = 8 atm·L sabittir.","İlişki","Çarpım değeri"],
 ["Aynı gaz 2 atm basınçtan 0,5 atm basınca düşürülürse hacmi kaç L olur? (V₁ = 4 L)","P₁V₁ = P₂V₂ → 2×4 = 0,5×V₂ → V₂ = 16 L.","Bağıntı","Yerine koyma","Sonuç"],
 ["Boyle yasasını kinetik açıdan bir cümleyle açıklayınız.","Hacim küçülünce tanecikler duvara birim zamanda daha sık çarpar; basınç artar.","Çarpışma sıklığı","Basınç ilişkisi"]]),
p=>U("11.2.1.2","Charles yasası",`<p>Sabit basınçta bir gazın hacmi mutlak sıcaklıkla ölçülmüştür.</p>${H(BL("V - T grafiği (sabit P)",["200","250","300","350","400"],[4,5,6,7,8],"T (K)","V (L)",[{y:[4,5,6,7,8],c:"#C2603B"}]))}${AM}`,p,[
 ["Grafiğe göre hacim ile mutlak sıcaklık arasındaki ilişkiyi yazınız.","Doğru orantılıdır; V/T = 0,02 L/K sabittir.","İlişki","Sabit oran"],
 ["300 K'de 6 L olan gaz sabit basınçta 450 K'e ısıtılırsa hacmi kaç L olur?","V₁/T₁ = V₂/T₂ → 6/300 = V₂/450 → V₂ = 9 L.","Bağıntı","Yerine koyma","Sonuç"],
 ["Gaz hesaplarında neden Kelvin kullanılır?","Mutlak sıcaklık sıfırdan başlar; 0 °C'de hacim sıfırlanmaz, Kelvin ölçeğinde oran doğru kurulur.","Mutlak sıfır","Orantı"]]),
p=>U("11.2.1.2","Gay-Lussac yasası",`<p>Sabit hacimli bir kapta gazın basıncı sıcaklığa göre ölçülmüştür.</p>${H(BT(["T (K)","200","300","400"],[["P (atm)","2","3","4"]]))}${AM}`,p,[
 ["Basınç ile mutlak sıcaklık arasındaki ilişkiyi yazınız ve P/T oranını hesaplayınız.","Doğru orantılı; P/T = 0,01 atm/K.","İlişki","Oran"],
 ["300 K'de 3 atm olan gaz 450 K'e ısıtılırsa basıncı kaç atm olur?","P₁/T₁ = P₂/T₂ → 3/300 = P₂/450 → P₂ = 4,5 atm.","Bağıntı","Yerine koyma","Sonuç"],
 ["Kullanılmış deodorant kutusunun ateşe atılmaması gerektiğini bu yasayla açıklayınız.","Sıcaklık artınca sabit hacimli kapta basınç artar; kutu patlayabilir.","Yasa ilişkisi","Güvenlik sonucu"]]),
p=>U("11.2.1.2","Avogadro yasası",`<p>Aynı sıcaklık ve basınçta farklı mol sayılarında gazın hacmi ölçülmüştür.</p>${H(BT(["n (mol)","0,5","1","2","4"],[["V (L)","6","12","24","48"]]))}${AM}`,p,[
 ["Mol sayısı ile hacim arasındaki ilişkiyi yazınız ve V/n oranını hesaplayınız.","Doğru orantılı; V/n = 12 L/mol.","İlişki","Oran"],
 ["Aynı koşullarda 5 mol gazın hacmi kaç L olur?","V/n sabit: 12 × 5 = 60 L.","Bağıntı","Sonuç"],
 ["Avogadro yasasına göre eşit hacimli gaz örnekleri için ne söylenebilir?","Aynı sıcaklık ve basınçta eşit hacimli gazlar eşit sayıda molekül içerir.","Eşit sayıda tanecik","Koşullar"]])];
/* 11.2.2.1 ideal gaz (tek) */
B.GI=[
p=>U("11.2.2.1","İdeal gaz denklemi: basınç",`<p>8,2 L'lik kapalı bir kapta 2 mol ideal gaz 300 K sıcaklıktadır.</p>${AM}`,p,[
 ["Gazın basıncını hesaplayınız.","PV = nRT → P = (2×0,082×300)/8,2 = 6 atm.","Bağıntı","Yerine koyma","Sonuç"],
 ["Sıcaklık 600 K'e çıkarılırsa basınç kaç atm olur?","V ve n sabit: P ∝ T → 12 atm.","Orantı","Sonuç"],
 ["Bu denklemde R'nin anlamını yazınız.","Evrensel gaz sabitidir; 0,082 L·atm/mol·K.","Anlam","Değer/birim"]]),
p=>U("11.2.2.1","İdeal gaz denklemi: hacim",`<p>0,5 mol O₂ gazı 27 °C'de 1 atm basınç altındadır.</p>${AM}`,p,[
 ["Sıcaklığı Kelvin'e çeviriniz.","T = 27 + 273 = 300 K.","Dönüşüm"],
 ["Gazın hacmini hesaplayınız.","V = nRT/P = 0,5×0,082×300/1 = 12,3 L.","Bağıntı","Yerine koyma","Sonuç"],
 ["Aynı gaz STP koşulunda olsaydı hacmi ne olurdu?","0,5 × 22,4 = 11,2 L.","Molar hacim","Sonuç"]]),
p=>U("11.2.2.1","İdeal gaz: mol sayısı ve basınç",`<p>2,46 L'lik kapta 4,4 g CO₂ gazı 300 K sıcaklıktadır (CO₂: 44 g/mol).</p>${AM}`,p,[
 ["Gazın mol sayısını bulunuz.","n = 4,4/44 = 0,1 mol.","Bağıntı","Sonuç"],
 ["Kaptaki basıncı hesaplayınız.","P = nRT/V = 0,1×0,082×300/2,46 = 1 atm.","Bağıntı","Yerine koyma","Sonuç"],
 ["Kap hacmi yarıya indirilirse (T sabit) basınç ne olur?","Boyle yasası: basınç 2 katına çıkar, 2 atm.","Yasa","Sonuç"]]),
p=>U("11.2.2.1","Gazın mol kütlesinin bulunması",`<p>2,46 L'lik kapta 3,2 g gaz 300 K'de 1 atm basınç yapmaktadır.</p>${AM}`,p,[
 ["Gazın mol sayısını hesaplayınız.","n = PV/RT = 1×2,46/(0,082×300) = 0,1 mol.","Bağıntı","Yerine koyma","Sonuç"],
 ["Gazın mol kütlesini bulunuz.","M = 3,2/0,1 = 32 g/mol.","Bağıntı","Sonuç"],
 ["Bu mol kütlesine uygun bir gaz örneği veriniz.","O₂ (32 g/mol).","Doğru gaz"]]),
p=>U("11.2.2.1","STP'de molar hacim",`<p>5,6 L hidrojen gazı 0 °C ve 1 atm (STP) koşullarındadır (H₂: 2 g/mol).</p>${AM}`,p,[
 ["Gazın mol sayısını bulunuz.","n = 5,6/22,4 = 0,25 mol.","Bağıntı","Sonuç"],
 ["Gazın kütlesini hesaplayınız.","m = 0,25×2 = 0,5 g.","Bağıntı","Sonuç"],
 ["Aynı koşulda 0,25 mol O₂'nin hacmi kaç L'dir? Gerekçeleyiniz.","5,6 L; mol sayısı aynı olan gazlar aynı koşulda aynı hacmi kaplar.","Hacim","Gerekçe"]]),
p=>U("11.2.2.1","Sabit hacimde sıcaklık etkisi",`<p>Sabit hacimli kapalı bir kapta bir miktar ideal gaz 300 K'dedir ve basıncı 1 atm'dir.</p>${AM}`,p,[
 ["Sıcaklık 600 K olursa basınç ne olur? Hesaplayınız.","P/T sabit: P₂ = 2 atm.","Bağıntı","Sonuç"],
 ["PV = nRT bağıntısını bu durum için yorumlayınız.","V, n ve R sabit olduğu için P ile T doğru orantılıdır.","Sabit nicelikler","Orantı"],
 ["Kapta bir miktar gaz daha eklenseydi (T sabit) basınç nasıl değişirdi?","n arttığı için basınç artar.","Yön","Gerekçe"]]),
p=>U("11.2.2.1","Balondaki gaz",`<p>4,1 L hacimli bir kapta 0,5 mol gaz 500 K sıcaklıktadır.</p>${AM}`,p,[
 ["Kaptaki basıncı hesaplayınız.","P = nRT/V = 0,5×0,082×500/4,1 = 5 atm.","Bağıntı","Yerine koyma","Sonuç"],
 ["Sıcaklık 250 K'e düşerse basınç ne olur?","P/T sabit: 2,5 atm.","Orantı","Sonuç"],
 ["Gazın sıcaklık düştükçe davranışının neden ideallikten sapabileceğini yazınız.","Düşük sıcaklıkta taneciklerin kinetik enerjisi azalır, çekim kuvvetleri etkili olur.","Kinetik enerji","Çekim kuvveti"]]),
p=>U("11.2.2.1","Gaz yoğunluğu",`<p>CH₄ gazı 1 atm basınç ve 300 K sıcaklıktadır (CH₄: 16 g/mol). Yoğunluk d = P·M/(R·T) bağıntısıyla bulunabilir.</p>${AM}`,p,[
 ["CH₄'ün yoğunluğunu hesaplayınız.","d = 1×16/(0,082×300) = 16/24,6 ≈ 0,65 g/L.","Bağıntı","Yerine koyma","Sonuç"],
 ["Aynı koşullarda O₂ (32 g/mol) yoğunluğu CH₄'ten kaç kat büyüktür?","d ∝ M → 2 kat.","Orantı","Sonuç"],
 ["Sıcaklık artarsa yoğunluk nasıl değişir? Gerekçeleyiniz.","Azalır; d ∝ 1/T.","Yön","Gerekçe"]]),
p=>U("11.2.2.1","Birleşik gaz bağıntısı",`<p>1 atm ve 300 K'de 2 L hacim kaplayan bir miktar gaz, sıcaklığı 600 K ve basıncı 4 atm olacak biçimde değiştiriliyor.</p>${AM}`,p,[
 ["Değişimde sabit olan nicelikleri yazınız.","Gazın mol sayısı sabittir (R de sabittir).","Sabit nicelik"],
 ["Son hacmi hesaplayınız.","P₁V₁/T₁ = P₂V₂/T₂ → V₂ = 1×2×600/(300×4) = 1 L.","Bağıntı","Yerine koyma","Sonuç"],
 ["Sonucu Boyle ve Charles yasalarıyla ayrı ayrı yorumlayınız.","Basınç 4 katına çıkınca hacim 1/4 olur (Boyle), sıcaklık 2 katına çıkınca hacim 2 katına çıkar (Charles); net hacim 1/2 olur.","Boyle etkisi","Charles etkisi"]])];
/* 2.1.2+2.2.1 birleşik */
B.GYI=[
p=>U("11.2.1.2+11.2.2.1","Gaz yasalarından ideal gaz denklemine",`<p>Sabit mol sayısındaki bir gazın üç hâli verilmiştir.</p>${H(BT(["Hâl","P (atm)","V (L)","T (K)"],[["1","1","12","300"],["2","2","6","300"],["3","2","12","600"]]))}${AM}`,p,[
 ["Her hâl için PV/T oranını hesaplayınız ve yorumlayınız.","PV/T = 0,04 (hepsi); mol sayısı sabit olduğunda bu oran sabittir.","Hesaplama","Yorum"],
 ["1. hâl ile 2. hâl arasında hangi yasa geçerlidir?","Sıcaklık sabit; Boyle yasası (P·V sabit).","Yasa adı","Sabit nicelik"],
 ["Hâl 2 ile 3 arasında ve hâl 1 ile 3 arasında hangi niceliklerin sabit olduğunu ve geçerli yasayı belirtiniz.","2→3: P sabit, Charles yasası (V/T sabit); 1→3: V sabit, Gay-Lussac yasası (P/T sabit).","2→3","1→3"],
 ["PV/T = nR bağıntısından n'yi hesaplayınız.","n = 0,04/0,082 ≈ 0,49 mol.","Bağıntı","Sonuç"]]),
p=>U("11.2.1.2+11.2.2.1","Yasaların ideal gaz denkleminden türetilmesi",`<p>Aşağıdaki tabloda ideal gaz denklemi PV = nRT'den farklı gaz yasalarının nasıl elde edildiği sorgulanmaktadır.</p>${H(BT(["Yasa","Sabit nicelikler","İlişki"],[["Boyle","?","P·V = sabit"],["Charles","?","V/T = sabit"],["Gay-Lussac","?","P/T = sabit"],["Avogadro","?","V/n = sabit"]]))}${AM}`,p,[
 ["Tablodaki sabit nicelikleri (?) belirtiniz.","Boyle: n ve T; Charles: n ve P; Gay-Lussac: n ve V; Avogadro: P ve T.","İlk iki yasa","Son iki yasa"],
 ["Charles yasasını PV = nRT denkleminden türetiniz.","P, n sabit: V = (nR/P)T → V/T = sabit.","Düzenleme","Sonuç"],
 ["Avogadro yasasını PV = nRT'den türetiniz.","P, T sabit: V = (RT/P)n → V/n = sabit.","Düzenleme","Sonuç"],
 ["Aynı P ve T'de 1 L H₂ ile 1 L CO₂ için mol sayıları hakkında ne söylenebilir?","İkisinin mol sayısı eşittir (Avogadro).","Eşitlik","Gerekçe"]]),
p=>U("11.2.1.2+11.2.2.1","Deney verileriyle R'nin bulunması",`<p>Bir öğrenci 0,5 mol gazla yaptığı deneyde şu verileri toplamıştır.</p>${H(BT(["P (atm)","V (L)","T (K)"],[["1","12,3","300"],["2","6,15","300"],["1","24,6","600"]]))}${AM}`,p,[
 ["Her satırdan PV/nT değerini hesaplayınız.","1×12,3/(0,5×300)=0,082; 2×6,15/(150)=0,082; 24,6/(300)=0,082.","İlk iki satır","Üçüncü satır"],
 ["Elde edilen sabitin anlamını yazınız.","İdeal gaz sabiti R = 0,082 L·atm/mol·K.","Sabit","Anlam"],
 ["Üçüncü satırdaki hacmin ikinci satırdan 4 kat büyük olmasının nedenini yazınız.","Sıcaklık 2 kat ve basınç 1/2 olduğu için hacim 4 kat olur.","Sıcaklık etkisi","Basınç etkisi"],
 ["Verilerin ideal gaz yasasına uygunluğunu değerlendiriniz.","PV/nT sabit olduğundan gaz ideal davranır.","Sabitlik","Sonuç"]])];
})();
(function(){"use strict";const G=window.YK11,{U,BT,BL,BB,H,AM,B}=G;
/* 11.2.3.1 kinetik teori */
B.F=[
p=>U("11.2.3.1","Kinetik teori: basıncın kaynağı",`<p>Pistonlu bir kapta gaz tanecikleri kap çeperlerine sürekli çarpmaktadır.</p>${H(Vgaz({n:14,h:100,t:"Gaz kabı"}))}${H(Vgaz({n:14,h:50,t:"Hacim küçüldü"}))}`,p,[
 ["Kinetik teoriye göre gaz basıncının oluşumunu açıklayınız.","Taneciklerin kabın çeperlerine çarpması birim yüzeye kuvvet uygular; bu kuvvet basıncı oluşturur.","Çarpışma","Birim yüzeye kuvvet"],
 ["Hacim yarıya indirilince (T sabit) basıncın neden arttığını açıklayınız.","Taneciklerin birim zamanda çeperlere çarpma sayısı artar.","Çarpma sıklığı","Basınç artışı"],
 ["Bu davranışı hangi gaz yasası ifade eder?","Boyle yasası.","Yasa adı"]]),
p=>U("11.2.3.1","Kinetik teori: sıcaklık ve kinetik enerji",`<p>Aynı gazın iki farklı sıcaklıktaki taneciklerinin hız dağılımı grafikte verilmiştir (temsilî).</p>${H(BL("Hız dağılımı",["Yavaş","","Orta","","Hızlı"],[2,6,8,5,2],"Hız","Tanecik oranı",[{y:[2,8,5,2,1],c:"#2A7F9E"},{y:[1,3,6,8,5],c:"#C2603B"}]))}`,p,[
 ["Mavi ve kırmızı eğrilerden hangisi daha yüksek sıcaklığa aittir? Gerekçeleyiniz.","Kırmızı; eğri daha büyük hızlara kaymıştır, ortalama kinetik enerji daha büyüktür.","Doğru eğri","Gerekçe"],
 ["Ortalama kinetik enerji hangi niceliğe bağlıdır?","Mutlak sıcaklığa (Kelvin) doğru orantılıdır.","Sıcaklık","Orantı"],
 ["300 K'den 600 K'e çıkarsa ortalama kinetik enerji nasıl değişir?","2 katına çıkar.","Oran","Gerekçe"]]),
p=>U("11.2.3.1","Aynı sıcaklıkta H₂ ve O₂",`<p>Aynı sıcaklıkta bulunan H₂ (2 g/mol) ve O₂ (32 g/mol) gazlarının tanecikleri karşılaştırılacaktır.</p>${AM}`,p,[
 ["İki gazın ortalama kinetik enerjileri arasındaki ilişkiyi yazınız.","Aynı sıcaklıkta ortalama kinetik enerjileri eşittir.","İlişki","Gerekçe"],
 ["Hangi gazın tanecikleri daha hızlıdır? Neden?","H₂; kinetik enerji (½mv²) eşit olduğunda kütlesi küçük olanın hızı büyüktür.","Gaz","Gerekçe"],
 ["Hız oranı √(M₂/M₁) ile bulunur. H₂'nin hızı O₂'nin kaç katıdır?","√(32/2) = √16 = 4 katı.","Bağıntı","Sonuç"]]),
p=>U("11.2.3.1","Difüzyon",`<p>Bir borunun iki ucuna konulan NH₃ (17 g/mol) ve HCl (36,5 g/mol) gazları borunun içinde ilerleyip birleşerek beyaz NH₄Cl dumanı oluşturur. Duman, HCl ucuna daha yakın oluşur.</p>`,p,[
 ["Dumanın HCl ucuna yakın oluşmasının nedenini açıklayınız.","NH₃ daha hafif olduğundan daha hızlı yayılır ve HCl'e göre daha uzun yol alır.","Hız farkı","Kütle ilişkisi"],
 ["Difüzyon hızını etkileyen iki niceliği yazınız.","Mol kütlesi ve sıcaklık.","Mol kütlesi","Sıcaklık"],
 ["Sıcaklık artarsa difüzyon hızı nasıl değişir?","Kinetik enerji arttığından difüzyon hızlanır.","Yön","Gerekçe"]]),
p=>U("11.2.3.1","Sabit hacimde ısıtma",`<p>Sabit hacimli kapalı bir kaptaki gaz ısıtılmaktadır.</p>${H(BT(["T (K)","300","450","600"],[["P (atm)","1","1,5","2"]]))}`,p,[
 ["Basınç artışını kinetik teoriye göre açıklayınız.","Sıcaklık artınca taneciklerin hızı ve çarpma şiddeti artar; basınç yükselir.","Hız artışı","Çarpma şiddeti"],
 ["Tablodan P/T oranını hesaplayınız.","1/300 = 1,5/450 = 2/600; oran sabittir.","Hesaplama","Sonuç"],
 ["Kabın hacmi değişirse sonuç nasıl etkilenir?","Hacim değişirse çarpma sıklığı değişir; basınç yeniden hesaplanır.","Etki","Gerekçe"]]),
p=>U("11.2.3.1","Gazların sıkışabilirliği",`<p>Aynı miktarda madde gaz, sıvı ve katı hâlde bulunmaktadır. Gaz hâlinde hacim, katı ve sıvıya göre yaklaşık yüzlerce kat büyüktür.</p>${H(BT(["Hâl","Yaklaşık hacim (mL)"],[["Katı","18"],["Sıvı","18"],["Gaz (STP)","22 400"]]))}`,p,[
 ["Gazların kolayca sıkıştırılabilmesini kinetik teoriyle açıklayınız.","Gaz tanecikleri arasında çok geniş boşluklar vardır.","Boşluk","Sıkışma"],
 ["Katı ve sıvıda hacim neden küçüktür?","Tanecikler arası çekim kuvvetleri etkili ve taneciklerin arası dardır.","Çekim","Boşluk"],
 ["Tabloda 1 mol suyun gazının hacminin sıvısından yaklaşık kaç kat büyük olduğunu bulunuz.","22 400/18 ≈ 1244 kat.","Bölme","Sonuç"]]),
p=>U("11.2.3.1","Soğutulan balon",`<p>Şişirilmiş bir balon buzdolabına konduğunda küçülür, odaya alınınca eski boyutuna döner.</p>`,p,[
 ["Balonun küçülmesinin nedenini kinetik teoriyle açıklayınız.","Sıcaklık azalınca tanecikler yavaşlar, çarpma şiddeti ve sıklığı azalır; basınç düşer ve hacim küçülür.","Hız azalışı","Basınç/hacim"],
 ["Bu olay hangi gaz yasasını örnekler?","Charles yasası (sabit basınçta hacim-sıcaklık).","Yasa adı"],
 ["Balon delinirse gazın neden dışarı çıktığını açıklayınız.","İçerideki basınç dış basınçtan büyüktür; gaz yüksek basınçtan alçak basınca doğru yayılır.","Basınç farkı","Yayılma"]]),
p=>U("11.2.3.1","Kinetik teorinin varsayımları",`<p>Bir öğrenci kinetik teorinin temel varsayımlarını aşağıdaki gibi sıralamıştır.</p>${H(BT(["No","İfade"],[["1","Gaz tanecikleri sürekli ve rastgele hareket eder."],["2","Tanecik hacmi, kabın hacmi yanında ihmal edilir."],["3","Tanecikler arasında güçlü çekim kuvvetleri vardır."],["4","Çarpışmalar esnektir (enerji kaybı yoktur)."]]))}`,p,[
 ["Yanlış ifadeyi belirleyiniz ve düzeltiniz.","3 yanlıştır; ideal gazda tanecikler arası çekim kuvveti ihmal edilir.","Yanlış ifade","Düzeltme"],
 ["Esnek çarpışmanın anlamını yazınız.","Çarpışmada toplam kinetik enerji korunur; enerji kaybı olmaz.","Anlam","Korunum"],
 ["Bu varsayımlar neden ideal gazı tanımlar?","Gerçek gazlarda çekim ve tanecik hacmi vardır; varsayımlar bunları yok sayar.","Varsayım","İdeal/gerçek farkı"]]),
p=>U("11.2.3.1","Ortalama kinetik enerji",`<p>Aynı kapta bulunan He (4 g/mol) ve Ar (40 g/mol) gazları 300 K sıcaklıktadır.</p>${AM}`,p,[
 ["İki gazın ortalama kinetik enerjilerini karşılaştırınız.","Eşittir; yalnızca sıcaklığa bağlıdır.","Karşılaştırma","Gerekçe"],
 ["Hangisi daha hızlıdır? Hız oranını bulunuz.","He; √(40/4) = √10 ≈ 3,2 kat.","Doğru gaz","Oran"],
 ["Sıcaklık 600 K olursa He'un ortalama hızı nasıl değişir?","Kinetik enerji 2 katına çıkar, hız √2 ≈ 1,4 kat artar.","Enerji","Hız"]])];
/* 11.2.4.1 kısmi basınç */
B.G=[
p=>U("11.2.4.1","Dalton yasası",`<p>5 L'lik kapta 2 mol N₂ ve 1 mol O₂ gazı vardır. Toplam basınç 3 atm'dir.</p>${AM}`,p,[
 ["Her gazın mol kesrini bulunuz.","N₂: 2/3; O₂: 1/3.","N₂","O₂"],
 ["Kısmi basınçlarını hesaplayınız.","P(N₂) = 2/3 × 3 = 2 atm; P(O₂) = 1 atm.","Bağıntı","N₂ sonucu","O₂ sonucu"],
 ["Kısmi basınçların toplamı neye eşittir?","Toplam basınca eşittir (2+1 = 3 atm).","Dalton yasası","Doğrulama"]]),
p=>U("11.2.4.1","Havanın bileşimi",`<p>Kuru havanın hacimce yaklaşık %78'i N₂, %21'i O₂'dir. Deniz seviyesinde toplam basınç 1 atm'dir.</p>`,p,[
 ["N₂ ve O₂'nin kısmi basınçlarını hesaplayınız.","P(N₂) = 0,78 atm; P(O₂) = 0,21 atm.","N₂","O₂"],
 ["Yüksek dağlarda nefes almanın zorlaşmasını kısmi basınçla açıklayınız.","Toplam basınç düşünce O₂'nin kısmi basıncı da düşer; solunum için yeterli oksijen alınamaz.","Basınç düşüşü","O₂ kısmi basıncı"],
 ["Basıncın 0,5 atm olduğu bir yerde O₂'nin kısmi basıncını hesaplayınız.","0,21 × 0,5 = 0,105 atm.","Bağıntı","Sonuç"]]),
p=>U("11.2.4.1","Tüplü dalış",`<p>Dalgıç tüpünde sıkıştırılmış hava vardır. Derinlere inildikçe ortam basıncı artar. Bir dalgıç 5 atm basınçtaki derinliktedir (hava %21 O₂).</p>`,p,[
 ["Dalgıcın soluduğu havadaki O₂'nin kısmi basıncını hesaplayınız.","0,21 × 5 = 1,05 atm.","Bağıntı","Sonuç"],
 ["Derinlikte N₂'nin kısmi basıncı neden dalgıcı etkiler?","Yüksek kısmi basınçta N₂ kanda daha çok çözünür; hızlı çıkışta kabarcık oluşur.","Çözünme","Risk"],
 ["Dalgıçlar derinlerde neden özel gaz karışımları kullanır?","O₂ ve N₂ kısmi basınçlarını güvenli sınırlarda tutmak için.","Gerekçe","Örnek"]]),
p=>U("11.2.4.1","Su üzerinde gaz toplama",`<p>Bir deneyde oluşan H₂ gazı su üzerinde toplanmıştır. Atmosfer basıncı 760 mmHg, ortam sıcaklığında suyun buhar basıncı 24 mmHg'dir.</p>`,p,[
 ["Toplama kabındaki toplam basıncın bileşenlerini yazınız.","P(toplam) = P(H₂) + P(su buharı).","Bileşenler"],
 ["H₂ gazının kısmi basıncını bulunuz.","760 − 24 = 736 mmHg.","Bağıntı","Sonuç"],
 ["Sıcaklık yükselirse hesaplanan H₂ basıncı nasıl değişir?","Su buharı basıncı arttığından H₂'nin kısmi basıncı azalır.","Yön","Gerekçe"]]),
p=>U("11.2.4.1","Eşit mollü karışım",`<p>Kapalı bir kapta eşit mol sayılarında H₂ ve He gazları vardır ve toplam basınç 4 atm'dir.</p>`,p,[
 ["Her gazın kısmi basıncını bulunuz.","Her biri 2 atm.","H₂","He"],
 ["Kaba bir miktar He daha eklenirse H₂'nin kısmi basıncı ne olur?","Değişmez (hacim ve sıcaklık sabit); toplam basınç artar.","H₂ kısmi basıncı","Toplam basınç"],
 ["Bu sonuç Dalton yasasının hangi özelliğini gösterir?","Her gaz diğerinden bağımsız davranır.","Bağımsızlık","Örnek"]]),
p=>U("11.2.4.1","Üçlü gaz karışımı",`<p>Kapalı bir kapta 0,2 mol CO₂, 0,3 mol N₂ ve 0,5 mol O₂ vardır. Toplam basınç 5 atm'dir.</p>`,p,[
 ["Toplam mol sayısını bulunuz.","0,2+0,3+0,5 = 1 mol.","Toplam"],
 ["Gazların kısmi basınçlarını hesaplayınız.","CO₂ 1 atm; N₂ 1,5 atm; O₂ 2,5 atm.","CO₂","N₂","O₂"],
 ["Kısmi basınçlar toplamının 5 atm olduğunu gösteriniz.","1 + 1,5 + 2,5 = 5 atm.","Toplama","Dalton yasası"]]),
p=>U("11.2.4.1","Yüksek irtifa",`<p>Deniz seviyesinde 1 atm olan hava basıncı bir dağ zirvesinde yaklaşık 0,3 atm'dir. Havanın %21'i O₂'dir.</p>`,p,[
 ["Zirvede O₂'nin kısmi basıncını hesaplayınız.","0,21 × 0,3 = 0,063 atm.","Bağıntı","Sonuç"],
 ["Deniz seviyesine göre oksijen alımı nasıl değişir?","Kısmi basınç 0,21'den 0,063 atm'e düştüğü için alınan O₂ azalır.","Karşılaştırma","Sonuç"],
 ["Dağcıların oksijen tüpü taşımasının nedenini yazınız.","Solunum için yeterli O₂ kısmi basıncını sağlamak.","Neden"]]),
p=>U("11.2.4.1","Musluklu iki kap",`<p>2 L'lik kapta 1 atm basınçta He, 3 L'lik kapta 2 atm basınçta Ne vardır. Kapları ayıran musluk açılıyor (T sabit).</p>`,p,[
 ["Karışımın toplam hacmini yazınız.","5 L.","Hacim"],
 ["Gazların son kısmi basınçlarını hesaplayınız.","P(He) = 1×2/5 = 0,4 atm; P(Ne) = 2×3/5 = 1,2 atm.","He","Ne"],
 ["Toplam basıncı bulunuz.","0,4 + 1,2 = 1,6 atm.","Toplama","Sonuç"]])];
/* 11.2.5.1 gerçek-ideal gaz */
B.H=[
p=>U("11.2.5.1","Gerçek gazlarda basınç etkisi",`<p>Grafikte bir gazın PV/nRT oranı (Z) basınca göre gösterilmiştir. İdeal gazda Z = 1'dir.</p>${H(BL("Z değerinin basınçla değişimi",["1","50","100","200","300"],[1,0.9,0.95,1.2,1.6],"P (atm)","Z",[{y:[1,1,1,1,1],c:"#2A7F9E"},{y:[1,0.9,0.95,1.2,1.6],c:"#C2603B"}]))}`,p,[
 ["Düşük ve yüksek basınçlarda gerçek gazın davranışını ideal gazla karşılaştırınız.","Düşük basınçta Z ≈ 1 (ideale yakın); yüksek basınçta sapma artar (Z > 1).","Düşük basınç","Yüksek basınç"],
 ["Yüksek basınçta Z'nin 1'den büyük olmasının nedenini yazınız.","Tanecik hacmi artık ihmal edilemez; gaz sıkıştırılmaya daha çok direnir.","Tanecik hacmi","Sonuç"],
 ["Gaz taneciklerinin çekimi Z'yi nasıl etkiler?","Orta basınçlarda çekim hacmi küçültür, Z < 1 olur.","Çekim etkisi","Z yönü"]]),
p=>U("11.2.5.1","Düşük sıcaklık ve gerçek gaz",`<p>Aynı basınç ve sıcaklıkta He ve CO₂ gazlarının PV/nRT değerleri ölçülmüştür.</p>${H(BT(["Gaz","T (K)","PV/nRT"],[["He","200","1,00"],["CO₂","200","0,85"]]))}`,p,[
 ["Hangi gaz ideale daha yakındır?","He.","Doğru gaz","Veri"],
 ["Bu farkın nedenini yazınız.","He'un tanecikleri küçük ve apolardır; tanecikler arası çekim çok zayıftır; CO₂ daha büyük ve polarlanabilir.","He","CO₂"],
 ["Sıcaklık yükseltilirse CO₂'nin davranışı nasıl değişir?","İdeale yaklaşır; kinetik enerji çekimi yenmeye başlar.","Yön","Gerekçe"]]),
p=>U("11.2.5.1","İdeale yakınlık sıralaması",`<p>H₂, CH₄ ve NH₃ gazları aynı koşullarda inceleniyor. NH₃ moleküller arasında hidrojen bağı yapar.</p>`,p,[
 ["Gazları ideale yakınlık yönünden büyükten küçüğe sıralayınız.","H₂ > CH₄ > NH₃.","En ideal gaz","En sapan gaz"],
 ["NH₃'ün ideal davranıştan en fazla sapma gösterdiğini açıklayınız.","Hidrojen bağları güçlü çekim kuvveti oluşturur; gaz kolay sıvılaşır.","Hidrojen bağı","Sonuç"],
 ["İdeal gaz yaklaşımı hangi koşullarda daha geçerlidir?","Düşük basınç ve yüksek sıcaklıkta.","Basınç","Sıcaklık"]]),
p=>U("11.2.5.1","Sıkıştırma ve sıvılaşma",`<p>Bir gaz sabit sıcaklıkta sıkıştırılırken basınç belli bir değere ulaştığında kapta sıvı damlacıkları oluşmuştur.</p>`,p,[
 ["İdeal gaz sıvılaşır mı? Gerekçeleyiniz.","Hayır; ideal gazda çekim kuvveti yoktur.","Sonuç","Gerekçe"],
 ["Gerçek gazın sıvılaşmasını taneciklerin davranışıyla açıklayınız.","Sıkıştırınca tanecikler yaklaşır ve çekim kuvveti baskın hâle gelir.","Tanecik yakınlaşması","Çekim"],
 ["Sıcaklık yükseltilirse sıvılaşma güçleşir mi? Neden?","Evet; kinetik enerji çekimi yenmeye başlar.","Yön","Gerekçe"]]),
p=>U("11.2.5.1","Ideal ve gerçek gaz karşılaştırma tablosu",`<p>Tabloda ideal ve gerçek gazların bazı özellikleri karşılaştırılacaktır.</p>${H(BT(["Özellik","İdeal gaz","Gerçek gaz"],[["Tanecik hacmi","?","?"],["Tanecikler arası çekim","?","?"],["Sıvılaşma","?","?"]]))}`,p,[
 ["Tabloyu doldurunuz.","İdeal: hacim ihmal, çekim yok, sıvılaşmaz; gerçek: hacim var, çekim var, sıvılaşır.","İdeal sütunu","Gerçek sütunu"],
 ["Gerçek gazın ideale yaklaştığı koşulları yazınız.","Düşük basınç ve yüksek sıcaklık.","Basınç","Sıcaklık"],
 ["Gaz tüpleri neden yüksek basınçta ideal davranmaz?","Taneciklerin hacmi ve çekimi etkili olur.","Hacim","Çekim"]])];
/* 11.3.1.1 çözünme ve 11.3.2.1 derişim */
B.C1=[p=>U("11.3.1.1","Çözünme olayı",`<p>NaCl suda iyi çözünür; yemek şekeri (C₁₂H₂₂O₁₁) suda çözünür; yağ ise suda çözünmez, CCl₄'te çözünür.</p>${H(BT(["Madde","Çözücü","Çözünme"],[["NaCl","Su","Çözünür"],["Şeker","Su","Çözünür"],["Yağ","Su","Çözünmez"],["Yağ","CCl₄","Çözünür"]]))}`,p,[
 ["NaCl'nin suda çözünmesini tanecik etkileşimiyle açıklayınız.","Su molekülleri polardır; iyonlarla iyon-dipol etkileşimi kurarak iyonları ayırır ve sararlar.","İyon-dipol","İyonların ayrılması"],
 ["Şekerin suda çözünmesinde etkili etkileşimi yazınız.","Şeker molekülleri ile su arasında hidrojen bağı ve dipol-dipol etkileşimi.","Etkileşim türü","Gerekçe"],
 ["Yağın suda çözünmemesi ama CCl₄'te çözünmesini açıklayınız.","Yağ ve CCl₄ apolardır; benzer benzeri çözer. Su polar olduğundan yağla etkileşmez.","Apolar","Benzer benzeri çözer"]])];
B.C2=[p=>U("11.3.2.1","Derişim birimleri",`<p>11,7 g NaCl, su ile tamamlanarak 500 mL çözelti hazırlanmıştır (NaCl: 58,5 g/mol). Çözeltinin yoğunluğu 1 g/mL kabul edilir.</p>${AM}`,p,[
 ["NaCl'nin mol sayısını hesaplayınız.","n = 11,7/58,5 = 0,2 mol.","Bağıntı","Sonuç"],
 ["Çözeltinin molar derişimini bulunuz.","M = 0,2/0,5 = 0,4 M.","Bağıntı","Sonuç"],
 ["Çözeltinin kütlece yüzdesini yaklaşık hesaplayınız.","Çözelti kütlesi ≈ 500 g; %kütle = 11,7/500 × 100 ≈ %2,34.","Çözelti kütlesi","Sonuç"]])];
B.C12=[p=>U("11.3.1.1+11.3.2.1","Tuzlu su çözeltisi",`<p>5,85 g NaCl suda çözülerek 250 mL çözelti hazırlanmıştır (NaCl: 58,5 g/mol).</p>${AM}`,p,[
 ["NaCl'nin suda çözünürken oluşan etkileşimi açıklayınız.","Su molekülleri Na⁺ ve Cl⁻ iyonlarını iyon-dipol etkileşimiyle çevreler ve kristal yapıdan ayırır.","Etkileşim türü","İyonların sarılması"],
 ["Çözeltinin molaritesini hesaplayınız.","n = 5,85/58,5 = 0,1 mol; M = 0,1/0,25 = 0,4 M.","Mol sayısı","Molarite"],
 ["Çözelti 250 mL daha su ile seyreltilirse derişim ne olur?","M₁V₁ = M₂V₂ → 0,4×250 = M₂×500 → M₂ = 0,2 M.","Bağıntı","Sonuç"]])];
})();
(function(){"use strict";const G=window.YK11,{U,BT,BL,BB,H,AM,B}=G;
const Q=(k,b,c,s)=>p=>U(k,b,c,p,s);
/* ---- Fen Lisesi programı için ek varyantlar ---- */
B.A1.push(Q("11.1.2.1","Magnezyumun elektron dizilimi ve yeri",`<p>Atom numarası 12 olan nötr X atomunun periyodik sistemdeki yeri belirlenecektir.</p>`,[
 ["X atomunun elektron dizilimini yazınız.","1s² 2s² 2p⁶ 3s².","Doğru dizilim","Orbital sırası"],
 ["Elementin periyot ve grup numarasını yazınız.","3. periyot, 2A (2. grup).","Periyot","Grup"],
 ["Değerlik elektron sayısını ve elementin sınıfını yazınız.","2 değerlik elektronu; toprak alkali metal.","Değerlik elektronu","Sınıf"]]));
B.A2.push(Q("11.1.1.1+11.1.2.1","Klorun kuantum sayıları ve yeri",`<p>₁₇Cl atomunun elektron dizilimi ve orbitalleri incelenecektir.</p>`,[
 ["₁₇Cl atomunun elektron dizilimini yazınız.","1s² 2s² 2p⁶ 3s² 3p⁵.","Dizilim"],
 ["Son elektronun bulunduğu alt kabuğun n ve ℓ değerlerini yazınız.","3p alt kabuğu: n = 3, ℓ = 1.","n değeri","ℓ değeri"],
 ["3p alt kabuğundaki eşleşmemiş elektron sayısını yazınız; periyot ve grubunu belirtiniz.","1 eşleşmemiş elektron; 3. periyot, 7A (17. grup).","Eşleşmemiş elektron","Periyot ve grup"]]));
B.A2.push(Q("11.1.1.1+11.1.2.1","Fosforun orbital dolumu ve yeri",`<p>Atom numarası 15 olan fosfor atomunun 3p alt kabuğu incelenecektir.</p>`,[
 ["Fosforun elektron dizilimini yazınız.","1s² 2s² 2p⁶ 3s² 3p³.","Dizilim"],
 ["Hund kuralına göre 3p orbitallerindeki elektronların dağılımını açıklayınız.","Üç elektron üç ayrı 3p orbitaline paralel spinle yerleşir; 3 eşleşmemiş elektron vardır.","Hund kuralı","Eşleşmemiş sayısı"],
 ["Fosforun periyodunu ve grubunu yazınız.","3. periyot, 5A (15. grup).","Periyot","Grup"]]));
B.B2.push(Q("11.1.3.1+11.1.4.1","3. periyotta atom yarıçapı",`<p>3. periyot elementlerinin atom yarıçapları (pm, yaklaşık) verilmiştir.</p>${H(BT(["Element","Na","Mg","Al","Si","P","S","Cl"],[["Yarıçap","186","160","143","118","110","103","99"]]))}`,[
 ["Soldan sağa atom yarıçapındaki değişimi ve nedenini yazınız.","Azalır; çekirdek yükü artar, katman sayısı aynı kalır, çekim artar.","Eğilim","Neden"],
 ["Na ve Cl'nin metal/ametal sınıfını ve yarıçap farkının sebebini belirtiniz.","Na metal, Cl ametal; Cl'nin çekirdek yükü daha büyüktür, yarıçap küçüktür.","Sınıflar","Gerekçe"]]));
B.B2.push(Q("11.1.3.1+11.1.4.1","Halojenlerde elektronegatiflik",`<p>Halojenlerin elektronegatiflik değerleri (Pauling) verilmiştir.</p>${H(BT(["Element","F","Cl","Br","I"],[["Elektronegatiflik","4,0","3,0","2,8","2,5"]]))}`,[
 ["Grupta yukarıdan aşağıya elektronegatifliğin değişimini ve nedenini yazınız.","Azalır; atom yarıçapı büyür, çekirdeğin bağ elektronlarını çekmesi zayıflar.","Eğilim","Neden"],
 ["Halojenlerin ortak özelliğini ve en aktif ametali belirtiniz.","7 değerlik elektronu; en aktif ametal F'dir.","Ortak özellik","En aktif"]]));
B.B2.push(Q("11.1.3.1+11.1.4.1","1A grubunda iyonlaşma enerjisi ve aktiflik",`<p>1A grubu elementlerinin birinci iyonlaşma enerjileri (kJ/mol, yaklaşık) verilmiştir.</p>${H(BT(["Element","Li","Na","K","Rb"],[["IE₁","520","496","419","403"]]))}`,[
 ["Gruptan aşağı IE₁ değişimini ve nedenini yazınız.","Azalır; yarıçap büyür, değerlik elektronu çekirdekten uzaklaşır.","Eğilim","Neden"],
 ["Bu elementlerin metalik aktifliğini yorumlayınız.","IE₁ azaldıkça elektron vermek kolaylaşır; aktiflik Li'dan Rb'ye artar.","IE ilişkisi","Aktiflik sonucu"]]));
B.C.push(Q("11.1.5.1","Manganın yükseltgenme basamakları",`<p>Mangan (₂₅Mn) KMnO₄, MnO₂ ve MnSO₄ bileşiklerinde bulunur.</p>`,[
 ["₂₅Mn'nin elektron dizilimini yazınız ve alabileceği en yüksek yükseltgenme basamağını belirtiniz.","[Ar] 4s² 3d⁵; 7 değerlik elektronu nedeniyle en yüksek +7.","Dizilim","En yüksek basamak"],
 ["KMnO₄ bileşiğinde Mn'nin yükseltgenme basamağını hesaplayınız.","+1 + x + 4(−2) = 0 → x = +7.","Denklem","Sonuç"],
 ["MnO₂ bileşiğinde Mn'nin yükseltgenme basamağını bulunuz.","x + 2(−2) = 0 → x = +4.","Denklem","Sonuç"]]));
B.GY.push(Q("11.2.1.2","Gaz yasaları karşılaştırma tablosu",`<p>Bir gaz örneği için dört yasanın sabit tuttuğu nicelikler incelenecektir.</p>${H(BT(["Yasa","Sabit nicelik","Orantı"],[["Boyle","T ve n","P ∝ 1/V"],["Charles","P ve n","V ∝ T"],["Gay-Lussac","V ve n","P ∝ T"],["Avogadro","P ve T","V ∝ n"]]))}`,[
 ["Tabloda hangi yasada basınç ile hacim ters orantılıdır? Gerekçesini yazınız.","Boyle yasası; T ve n sabitken P·V sabittir.","Yasa","Gerekçe"],
 ["Sabit basınçta 300 K'deki 6 L gaz 450 K'e ısıtılırsa hacmi kaç L olur?","V₂ = 6 × 450/300 = 9 L.","Bağıntı","Sonuç"],
 ["Sabit hacimde sıcaklık artarsa basınç neden artar?","Tanecik hızı artar, duvara çarpma sıklığı ve şiddeti artar.","Hız artışı","Çarpışma etkisi"]]));
B.GI.push(Q("11.2.2.1","Tüpteki oksijenin basıncı",`<p>0,82 L hacimli bir tüpte 6,4 g O₂ gazı 27 °C'tedir (O: 16 g/mol).</p>${AM}`,[
 ["O₂ gazının mol sayısını hesaplayınız.","n = 6,4/32 = 0,2 mol.","Bağıntı","Sonuç"],
 ["Sıcaklığı Kelvin'e çeviriniz.","T = 27 + 273 = 300 K.","Dönüşüm"],
 ["Tüpteki basıncı hesaplayınız.","P = nRT/V = 0,2 × 0,082 × 300 / 0,82 = 6 atm.","Bağıntı","Yerine koyma","Sonuç"]]));
B.GI.push(Q("11.2.2.1","Piston altındaki gazın hacmi",`<p>2 mol ideal gaz 2 atm basınç ve 127 °C sıcaklıktadır.</p>${AM}`,[
 ["Sıcaklığı Kelvin'e çeviriniz.","T = 127 + 273 = 400 K.","Dönüşüm"],
 ["Gazın hacmini hesaplayınız.","V = nRT/P = 2 × 0,082 × 400 / 2 = 32,8 L.","Bağıntı","Yerine koyma","Sonuç"],
 ["Sıcaklık sabit tutulup basınç 4 atm'e çıkarılırsa hacim kaç L olur?","P₁V₁ = P₂V₂ → V₂ = 16,4 L.","Bağıntı","Sonuç"]]));
B.GI.push(Q("11.2.2.1","Kapalı kaptaki helyum",`<p>3 L'lik kapalı bir kapta 0,25 mol He gazı vardır. Sıcaklık 27 °C'tir.</p>${AM}`,[
 ["Gazın basıncını hesaplayınız.","P = 0,25 × 0,082 × 300 / 3 = 2,05 atm.","Bağıntı","Yerine koyma","Sonuç"],
 ["Aynı kaba aynı sıcaklıkta 0,25 mol daha He eklenirse basınç kaç atm olur?","n iki katına çıkar, P iki katına çıkar: 4,1 atm.","İlişki","Sonuç"]]));
B.GI.push(Q("11.2.2.1","Gaz örneğinin mol sayısı",`<p>12,3 L hacimli bir kapta 2 atm basınçta ve 27 °C'ta CO₂ gazı bulunmaktadır (C: 12, O: 16).</p>${AM}`,[
 ["Gazın mol sayısını hesaplayınız.","n = PV/RT = 2 × 12,3 / (0,082 × 300) = 1 mol.","Bağıntı","Yerine koyma","Sonuç"],
 ["Gazın kütlesini bulunuz.","m = 1 × 44 = 44 g.","Mol kütlesi","Sonuç"]]));
B.GYI.push(Q("11.2.1.2+11.2.2.1","Avogadro yasası ve ideal gaz denklemi",`<p>Normal koşullarda (STP) 11,2 L hacim kaplayan bir gaz örneği verilmiştir.</p>${AM}`,[
 ["Avogadro yasasını yazınız.","Aynı sıcaklık ve basınçta eşit hacimli gazlar eşit sayıda tanecik (mol) içerir.","Yasa ifadesi"],
 ["Gazın mol sayısını hesaplayınız.","n = 11,2 / 22,4 = 0,5 mol.","Bağıntı","Sonuç"],
 ["PV = nRT bağıntısından sabit P ve T'de V ile n arasındaki ilişkiyi yazınız.","V = nRT/P; V ∝ n (doğru orantılı).","Düzenleme","İlişki"]]));
B.GYI.push(Q("11.2.1.2+11.2.2.1","Gay-Lussac yasasından PV=nRT'ye",`<p>Hacmi sabit kapalı bir kapta gaz 300 K'de 1,5 atm basınçtadır; sıcaklık 450 K'e çıkarılıyor.</p>${AM}`,[
 ["Bu olayda geçerli gaz yasasını ve sabit nicelikleri yazınız.","Gay-Lussac yasası; V ve n sabit, P/T sabit.","Yasa adı","Sabit nicelikler"],
 ["Son basıncı hesaplayınız.","P₂ = 1,5 × 450/300 = 2,25 atm.","Bağıntı","Sonuç"],
 ["PV = nRT bağıntısından P/T oranının neden sabit olduğunu açıklayınız.","P/T = nR/V; n, V ve R sabit olduğundan oran sabittir.","Düzenleme","Gerekçe"]]));
B.F.push(Q("11.2.3.1","Maxwell hız dağılımı grafiği",`<p>Aynı gazın iki sıcaklıktaki molekül hız dağılımı (şematik) verilmiştir.</p>${H(BL("Hız dağılımı",["0","200","400","600","800","1000","1200"],[0,6,9,5,2,0.5,0],"Hız (m/s)","Tanecik oranı",[{y:[0,6,9,5,2,0.5,0],c:"#2A7F9E"},{y:[0,3,6,6,4,2,0.8],c:"#C2603B"}]))}<p>Mavi eğri 300 K, turuncu eğri 600 K'e aittir.</p>`,[
 ["Sıcaklık artınca dağılım eğrisindeki değişimi yazınız.","Eğrinin tepesi sağa kayar ve alçalır; hızlı tanecik oranı artar.","Kayma yönü","Tepe yüksekliği"],
 ["Ortalama kinetik enerjinin sıcaklıkla ilişkisini belirtiniz.","Ortalama kinetik enerji mutlak sıcaklıkla doğru orantılıdır.","İlişki"],
 ["600 K'deki ortalama kinetik enerji 300 K'dekinin kaç katıdır?","2 katı (600/300).","Oran","Sonuç"]]));
B.F.push(Q("11.2.3.1","Sıcaklık ve ortalama kinetik enerji",`<p>Kapalı bir kaptaki ideal gaz 27 °C'tan 327 °C'a ısıtılıyor.</p>`,[
 ["İki sıcaklığı Kelvin'e çeviriniz.","300 K ve 600 K.","İlk sıcaklık","Son sıcaklık"],
 ["Ortalama kinetik enerji kaç katına çıkar?","600/300 = 2 katına çıkar.","Oran","Sonuç"],
 ["Sabit hacimde basınç neden artar?","Tanecikler daha hızlı çarpar; çarpma sıklığı ve şiddeti artar.","Hız","Çarpma etkisi"]]));
B.F.push(Q("11.2.3.1","Graham yasası ile difüzyon hızı",`<p>Aynı sıcaklıkta He (4 g/mol) ve CH₄ (16 g/mol) gazlarının difüzyon hızları karşılaştırılacaktır.</p>`,[
 ["Hangi gaz daha hızlı yayılır? Nedenini yazınız.","He; mol kütlesi küçük olduğundan aynı sıcaklıkta taneciği daha hızlıdır.","Gaz","Neden"],
 ["Hızlar oranını (He/CH₄) hesaplayınız.","√(16/4) = 2; He iki kat hızlıdır.","Bağıntı","Sonuç"],
 ["Bu gazların ortalama kinetik enerjileri hakkında ne söylenebilir?","Aynı sıcaklıkta ortalama kinetik enerjileri eşittir.","Karşılaştırma"]]));
B.F.push(Q("11.2.3.1","Mol sayısı ve gaz basıncı",`<p>Aynı sıcaklıkta eşit hacimli iki kaptan birinde 1 mol, diğerinde 2 mol He bulunmaktadır.</p>`,[
 ["Hangi kapta basınç daha büyüktür? Kinetik teoriyle açıklayınız.","2 mollü kapta; tanecik sayısı fazla olduğundan duvara çarpma sıklığı yüksektir.","Kap","Gerekçe"],
 ["Basınçlar oranı nedir?","P₂/P₁ = 2.","Oran"],
 ["İki kaptaki taneciklerin ortalama kinetik enerjilerini karşılaştırınız.","Eşittir; sıcaklık aynıdır.","Sonuç","Gerekçe"]]));
B.F.push(Q("11.2.3.1","Piston ve çarpışma sıklığı",`<p>Sabit sıcaklıkta pistonlu kapta bir gazın hacmi yarıya indiriliyor.</p>`,[
 ["Duvara birim zamandaki çarpışma sıklığı nasıl değişir?","Artar; tanecikler daha dar hacimde daha sık çarpar.","Yön","Neden"],
 ["Basınç nasıl değişir? Boyle yasasıyla belirtiniz.","İki katına çıkar (P·V sabit).","Sonuç","Yasa"],
 ["Taneciklerin ortalama kinetik enerjisi değişir mi?","Değişmez; sıcaklık sabittir.","Sonuç","Gerekçe"]]));
B.F.push(Q("11.2.3.1","H₂ ve N₂ taneciklerinin hızı",`<p>Aynı sıcaklıkta bulunan H₂ (2 g/mol) ve N₂ (28 g/mol) gazları karşılaştırılacaktır.</p>`,[
 ["Hangi gazın tanecikleri ortalama olarak daha hızlıdır?","H₂; mol kütlesi küçüktür.","Gaz","Gerekçe"],
 ["Ortalama kinetik enerjileri nasıl karşılaştırılır?","Eşittir; sıcaklık aynıdır.","Sonuç"],
 ["Bu durum difüzyon hızını nasıl etkiler?","H₂ daha hızlı yayılır.","Sonuç","Bağlantı"]]));
B.F.push(Q("11.2.3.1","Lastik basıncı ve hava sıcaklığı",`<p>Bir araç lastiği kışın 2,0 atm'e şişirilmiş, yazın sıcak havada basıncı yükselmiştir. Lastik hacmi sabit kabul edilir.</p>`,[
 ["Basıncın yükselme nedenini kinetik teoriyle açıklayınız.","Sıcaklık artınca tanecik hızı artar; çarpma sıklığı ve şiddeti artar.","Hız artışı","Çarpma etkisi"],
 ["Lastikteki gazın mol sayısı değişir mi?","Değişmez; kapalı sistemdir.","Sonuç"],
 ["Hangi gaz yasası bu olayı açıklar?","Gay-Lussac yasası (P ∝ T).","Yasa adı"]]));
B.G.push(Q("11.2.4.1","N₂ ve O₂ karışımı",`<p>10 L'lik kapta 2 mol N₂ ve 3 mol O₂ vardır; toplam basınç 5 atm'dir.</p>`,[
 ["Toplam mol sayısını ve N₂'nin mol kesrini bulunuz.","5 mol; X(N₂) = 2/5 = 0,4.","Toplam mol","Mol kesri"],
 ["N₂ ve O₂'nin kısmi basınçlarını hesaplayınız.","P(N₂) = 0,4×5 = 2 atm; P(O₂) = 0,6×5 = 3 atm.","N₂","O₂"],
 ["Kısmi basınçların toplamı neye eşittir?","Toplam basınca (5 atm); Dalton yasası.","Toplam","Yasa"]]));
B.G.push(Q("11.2.4.1","H₂ ve CO₂ karışımı",`<p>Kapalı bir kapta 1 mol H₂ ve 4 mol CO₂ gazı vardır; toplam basınç 2 atm'dir.</p>`,[
 ["Gazların mol kesirlerini yazınız.","X(H₂) = 0,2; X(CO₂) = 0,8.","H₂","CO₂"],
 ["Kısmi basınçları hesaplayınız.","P(H₂) = 0,4 atm; P(CO₂) = 1,6 atm.","H₂","CO₂"],
 ["Kısmi basıncı en büyük gazı ve nedenini belirtiniz.","CO₂; mol sayısı en fazladır.","Gaz","Neden"]]));
B.G.push(Q("11.2.4.1","Ar ve He karışımının toplam basıncı",`<p>8,2 L'lik kapta 27 °C'ta 0,1 mol Ar ve 0,2 mol He bulunmaktadır.</p>${AM}`,[
 ["Toplam mol sayısını yazınız ve toplam basıncı hesaplayınız.","0,3 mol; P = 0,3×0,082×300/8,2 = 0,9 atm.","Toplam mol","Toplam basınç"],
 ["Ar ve He'un kısmi basınçlarını bulunuz.","P(Ar) = 0,3 atm; P(He) = 0,6 atm.","Ar","He"]]));
B.G.push(Q("11.2.4.1","Kütle verili gaz karışımı",`<p>Bir kapta 16 g O₂ ve 14 g N₂ gazı bulunmaktadır; toplam basınç 2 atm'dir (O: 16, N: 14).</p>`,[
 ["Gazların mol sayılarını hesaplayınız.","n(O₂) = 16/32 = 0,5; n(N₂) = 14/28 = 0,5.","O₂","N₂"],
 ["Mol kesirlerini yazınız.","Her biri 0,5.","Mol kesri"],
 ["Kısmi basınçları bulunuz.","Her biri 0,5 × 2 = 1 atm.","O₂","N₂"]]));
B.G.push(Q("11.2.4.1","Kısmi basınç tablosu",`<p>Bir gaz karışımındaki gazların kısmi basınçları verilmiştir.</p>${H(BT(["Gaz","A","B","C"],[["Kısmi basınç (atm)","0,5","1,0","1,5"]]))}`,[
 ["Toplam basıncı hesaplayınız.","0,5 + 1,0 + 1,5 = 3 atm.","Dalton yasası","Sonuç"],
 ["B gazının mol kesrini bulunuz.","X(B) = 1,0/3 ≈ 0,33.","Bağıntı","Sonuç"],
 ["Hangi gazın mol sayısı en fazladır?","C; kısmi basıncı en büyüktür.","Gaz","Gerekçe"]]));
B.G.push(Q("11.2.4.1","Karışıma gaz eklenmesi",`<p>Sabit hacimli kapta 2 mol He 2 atm basınç yapmaktadır. Sıcaklık sabit tutularak kaba 3 mol Ar eklenir.</p>`,[
 ["Toplam basıncı hesaplayınız.","P ∝ n; 5 mol için 5 atm.","Orantı","Sonuç"],
 ["Ar'un kısmi basıncını bulunuz.","3 atm.","Hesap"],
 ["He'un kısmi basıncı değişir mi? Açıklayınız.","Değişmez (2 atm); kendi mol sayısı ve koşulları aynıdır.","Sonuç","Gerekçe"]]));
B.G.push(Q("11.2.4.1","Kapalı odada karbondioksit",`<p>1 atm basınçlı kapalı bir odada havadaki CO₂ hacimce %0,04'tür. Kalabalık ortamda oran %2'ye çıkmıştır.</p>`,[
 ["Başlangıçta CO₂'nin kısmi basıncını yazınız.","0,0004 atm.","Hesap"],
 ["%2 olduğunda CO₂'nin kısmi basıncını yazınız (toplam 1 atm).","0,02 atm.","Hesap"],
 ["Hacimce yüzde ile mol yüzdesi arasındaki ilişkiyi belirtiniz.","Aynı sıcaklık ve basınçta ikisi eşittir (Avogadro).","İlişki"]]));
B.H.push(Q("11.2.5.1","H₂ ve NH₃'ün ideallikten sapması",`<p>Aynı sıcaklık ve yüksek basınçta H₂ ve NH₃ gazlarının ideal davranıştan sapması karşılaştırılacaktır.</p>`,[
 ["Hangi gaz ideale daha yakındır? Gerekçesini yazınız.","H₂; küçük, apolar, tanecikler arası çekim çok zayıftır.","Gaz","Gerekçe"],
 ["NH₃'ün ideallikten sapmasının nedenini yazınız.","Hidrojen bağı nedeniyle tanecikler arası çekim büyüktür.","Etkileşim","Sonuç"],
 ["Gerçek gazlar hangi koşullarda ideale yaklaşır?","Yüksek sıcaklık ve düşük basınçta.","Sıcaklık","Basınç"]]));
B.H.push(Q("11.2.5.1","Z–P grafiği: He ve CO₂",`<p>300 K'de He ve CO₂ gazlarının Z (PV/nRT) değerleri basınçla verilmiştir.</p>${H(BL("Z değişimi",["1","100","200","300","400"],[1,1.05,1.1,1.15,1.2],"P (atm)","Z",[{y:[1,1,1,1,1],c:"#999999"},{y:[1,1.05,1.1,1.15,1.2],c:"#2A7F9E"},{y:[1,0.8,0.7,0.8,1],c:"#C2603B"}]))}<p>Mavi: He, turuncu: CO₂, gri: ideal gaz.</p>`,[
 ["Hangi eğri CO₂'e aittir? Nedenini yazınız.","Turuncu; çekim kuvvetleri nedeniyle Z önce 1'in altına iner.","Eğri","Gerekçe"],
 ["He'un yüksek basınçta Z > 1 olmasının nedenini yazınız.","Tanecik hacmi ihmal edilemez hâle gelir.","Etken","Sonuç"],
 ["Hangi gaz ideale daha yakındır?","He; çekim kuvvetleri çok zayıftır.","Gaz","Gerekçe"]]));
B.H.push(Q("11.2.5.1","Yüksek sıcaklık ve gerçek gaz",`<p>Bir gerçek gazın PV/nRT oranı 200 K, 400 K ve 800 K'de aynı yüksek basınçta ölçülmüştür.</p>${H(BT(["T (K)","200","400","800"],[["Z","0,70","0,95","1,05"]]))}`,[
 ["Sıcaklık arttıkça gerçek gazın davranışı nasıl değişir?","Z, 1'e yaklaşır; gaz ideale yaklaşır.","Eğilim","Yorum"],
 ["200 K'de Z'nin 1'den küçük olmasının nedenini yazınız.","Çekim kuvvetleri baskındır; gaz daha çok sıkışır.","Etkileşim","Sonuç"],
 ["800 K'de Z > 1 olmasını açıklayınız.","Yüksek hızlı taneciklerde çekim önemsizleşir, tanecik hacmi etkili olur.","Çekim","Hacim"]]));
B.C1.push(Q("11.3.1.1","Etanolün suda çözünmesi",`<p>Etanol (C₂H₅OH) suda her oranda karışır.</p>`,[
 ["Etanol ve su arasındaki baskın etkileşimi yazınız.","Hidrojen bağı.","Etkileşim türü"],
 ["Çözünme sürecini tanecik düzeyinde açıklayınız.","Etanol–su H-bağları, saf maddelerdeki etkileşimlerin yerini tutar; moleküller karışır.","Etkileşimlerin kopması","Yeni etkileşim"],
 ["Etanolün özelliklerinden hangisi bu çözünürlüğü sağlar?","–OH grubu polar ve H-bağı yapabilir.","Özellik"]]));
B.C1.push(Q("11.3.1.1","İyodun çözücülerdeki çözünmesi",`<p>Apolar I₂ katısı suda çok az, CCl₄'te iyi çözünür.</p>`,[
 ["I₂ ve CCl₄ arasındaki etkileşimi yazınız.","London kuvvetleri.","Etkileşim türü"],
 ["I₂'un suda az çözünmesinin nedenini açıklayınız.","Su polar; I₂ apolardır, aralarındaki etkileşim zayıftır; su–su H-bağları ayrılmaz.","Polarlık","Gerekçe"],
 ["Çözünme için hangi genel ilkeyi kullanırsınız?","Benzer benzeri çözer.","İlke"]]));
B.C1.push(Q("11.3.1.1","Benzer benzeri çözer",`<p>NH₃, CH₄ ve NaCl maddelerinin suda çözünürlükleri karşılaştırılacaktır.</p>${H(BT(["Madde","Çözünürlük"],[["NH₃","İyi çözünür"],["CH₄","Çok az çözünür"],["NaCl","İyi çözünür"]]))}`,[
 ["NH₃'ün suda iyi çözünmesinin nedenini yazınız.","Polar; su ile hidrojen bağı yapar.","Polarlık","Etkileşim"],
 ["CH₄'ın suda az çözünmesini açıklayınız.","Apolar; su ile güçlü etkileşim kuramaz.","Polarlık","Sonuç"],
 ["NaCl'nin suda çözünmesindeki etkileşim türü nedir?","İyon–dipol etkileşimi.","Etkileşim"]]));
B.C1.push(Q("11.3.1.1","Çözünmenin basamakları",`<p>Katı CaCl₂ suda çözünürken çözünen–çözünen, çözücü–çözücü ve çözünen–çözücü etkileşimleri rol oynar.</p>`,[
 ["Çözünürken kopan etkileşimleri yazınız.","Çözünen taneciklerinin birbirine (iyonik) ve su moleküllerinin birbirine (H-bağı) bağları.","Çözünen","Çözücü"],
 ["Oluşan yeni etkileşimi yazınız.","İyon–dipol etkileşimi (hidratasyon).","Etkileşim"],
 ["Çözünmenin gerçekleşmesi için yeni etkileşimlerin durumu nasıl olmalıdır?","Yeni etkileşimler kopanlara yakın veya daha güçlü olmalıdır.","Karşılaştırma"]]));
B.A1.push(Q("11.1.2.1","Silisyumun elektron dizilimi ve yeri",`<p>Nötr bir Y atomunun elektron dizilimi 1s² 2s² 2p⁶ 3s² 3p² biçimindedir.</p>`,[
 ["Y atomunun atom numarasını ve element sembolünü yazınız.","Elektron sayısı 14; atom numarası 14, element Si.","Atom numarası","Sembol"],
 ["Elementin periyot ve grup numarasını yazınız.","3. periyot, 4A (14. grup).","Periyot","Grup"],
 ["Değerlik elektron sayısını ve elementin sınıfını yazınız.","4 değerlik elektronu; yarı metal.","Değerlik elektronu","Sınıf"]]));
B.GY.push(Q("11.2.1.2","Sabit hacimde basınç–sıcaklık grafiği",`<p>Sabit hacimli kapalı kapta bir gazın basıncı sıcaklıkla ölçülmüştür.</p>${H(BL("P - T grafiği (sabit V)",["200","300","400","500"],[1,1.5,2,2.5],"T (K)","P (atm)",[{y:[1,1.5,2,2.5],c:"#2E7A52"}]))}`,[
 ["Basınç ile mutlak sıcaklık arasındaki ilişkiyi ve yasa adını yazınız.","Doğru orantılı; Gay-Lussac yasası.","İlişki","Yasa adı"],
 ["P/T oranını hesaplayınız.","1/200 = 1,5/300 = 0,005 atm/K (sabit).","Hesaplama","Sabitlik"],
 ["600 K'de basınç kaç atm olur?","P = 0,005 × 600 = 3 atm.","Bağıntı","Sonuç"]]));
B.GYI.push(Q("11.2.1.2+11.2.2.1","Boyle yasasından PV=nRT'ye",`<p>Sabit sıcaklıkta 4 L hacimli bir gaz 1 atm basınçtadır; hacmi 2 L'ye düşürülüyor.</p>${AM}`,[
 ["Yeni basıncı hesaplayınız.","P₂ = 1×4/2 = 2 atm.","Bağıntı","Sonuç"],
 ["PV = nRT bağıntısından Boyle yasasını türetiniz.","n, R, T sabit ise PV = sabit olur.","Sabit nicelikler","Sonuç"],
 ["T = 300 K ise gazın mol sayısını bulunuz.","n = 1×4/(0,082×300) ≈ 0,16 mol.","Bağıntı","Sonuç"]]));
B.AB=[Q("11.1.2.1+11.1.3.1","Elektron dizilimi ve atom yarıçapı",`<p>₁₁Na ve ₁₇Cl atomları karşılaştırılacaktır.</p>`,[
 ["İki atomun elektron dizilimini yazınız.","Na: 1s² 2s² 2p⁶ 3s¹; Cl: 1s² 2s² 2p⁶ 3s² 3p⁵.","Na","Cl"],
 ["Her ikisinin periyot ve grubunu yazınız.","İkisi de 3. periyot; Na 1A, Cl 7A.","Periyot","Grup"],
 ["Hangisinin atom yarıçapı büyüktür? Gerekçesini yazınız.","Na; aynı katmanda çekirdek yükü küçük, çekim zayıftır.","Atom","Gerekçe"]])];
})();
(function(){"use strict";const G=window.YK11,{PUSH,B}=G;
const used={};
const dist=(n)=>{const b=Math.floor(100/n),r=100-b*n;return Array.from({length:n},(_,i)=>b+(i<r?1:0))};
const DEF=[
[1,"Atomdan Gaza","Elektron dizilimi, yükseltgenme basamağı ve gaz yasaları","A1 C GY GI F H"],
[2,"Periyodik Sistemden Gazlara","Atom yapısı, periyodik özellikler, yükseltgenme ve gazlar","A1 B1 C GY GI*2 F G H"],
[3,"Atomun Kimliği, Gazın Davranışı","Kuantum modeli, periyodik özellikler ve gaz yasaları","A2 B2 C GYI*2 F G H"],
[4,"Gazların Dünyası","Periyodik özellikler, gaz yasaları, kinetik teori ve kısmi basınç","A1 B2 GY GI F*2 G*2"],
[5,"Elektronlardan Basınca","Atom yapısı, periyodik özellikler, ideal gaz ve kısmi basınç","A2 B2 GYI F G"],
[6,"Konum ve Basınç","Atom, periyodik özellikler, ideal gaz ve gerçek gazlar","A2 B2 GI*2 F G H"],
[7,"Elementten Çözeltiye","Atom yapısı, gazlar ve çözeltiler","A1 B1 C GY GI F G C12"],
[8,"Gazlardan Çözeltilere","Atom, gaz davranışı, çözünme ve derişim","A2 B2 GI*2 F G H C1 C2"],
[9,"Fen Lisesi 1: Atomdan Çözünmeye","Kuantum modeli, periyodik özellikler, gaz yasaları, kinetik teori ve çözünme (Fen Lisesi programı)","A2 B2 GYI*2 F G H C1"],
[10,"Fen Lisesi 2: Yükseltgenme ve Gazlar","Elektron dizilimi, yükseltgenme basamağı ve gaz davranışı (Fen Lisesi programı)","A1 C GY GI F G H"],
[11,"Fen Lisesi 3: Periyodik Özellikten Kısmi Basınca","Atom yapısı, periyodik özellikler, gazlar ve çözünme (Fen Lisesi programı)","A1 B2 GY GI F*2 G*2 C1"],
[12,"Fen Lisesi 4: Kuantumdan Gerçek Gaza","Kuantum modeli, periyodik özellikler, ideal gaz, kısmi basınç ve çözünme (Fen Lisesi programı)","A2 B2 GI*2 F*2 G*2 H C1"],
[13,"Fen Lisesi 5: Kısa Sınav","Atom yarıçapı, gaz yasaları, kinetik teori, kısmi basınç ve çözünme (Fen Lisesi programı)","AB GYI F G C1"]];
DEF.forEach(([i,ad,tema,sp])=>{const L=[];sp.split(" ").forEach(t=>{const[k,n]=t.split("*");for(let j=0;j<(+n||1);j++){const a=B[k];if(!a){console.error("Banka yok",k);return}const u=used[k]||0;used[k]=u+1;if(u>=a.length)console.error("Varyant yetmiyor",k);L.push(a[u%a.length])}});
 const P=dist(L.length);PUSH(i,ad,tema,"Bu yazılıda verilen tablo, grafik ve şekilleri yorumlayıp gerekli hesaplamaları işlem basamaklarıyla yapacaksın.",L.map((f,j)=>f(P[j])))});
})();
