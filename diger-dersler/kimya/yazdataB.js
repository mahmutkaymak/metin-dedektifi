/* 9. sınıf Kimya — B grubu: her senaryonun aynı kazanımları ölçen, farklı sorulu ikinci sürümü */
(function(){"use strict";const {B,Q,BT,BB,H}=window.YZX;
const RENK=["#2A7F9E","#7A5BA8","#2E7A52","#C2603B"];
const PB=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI",baslik,s);q.forEach(x=>x.a.forEach(y=>{const t=y.kr.reduce((u,v)=>u+v[1],0);if(t!==y.p)console.error("KRITER HATASI",baslik,x.k,y.s.slice(0,30),t,y.p)}));window.YZ.push({id:"k"+(4+i),no:i+"B",baslik:baslik+" (B)",tema,renk:RENK[i-1],giris,q})};
const N=window.YZH.BTEM;
PB(1,"Elementlerin Hikâyesi","Atom modelleri, orbitaller, periyodik tablo ve iyonik bağ","Kimya kulübü bu kez atomun keşif serüvenini ve elementlerin özelliklerini anlatan bir sergi hazırlıyor. Sergideki her pano sizden bir yanıt bekliyor.",[
Q("9.1.3","Atom modelleri ve bilimin değişebilirliği",`<p>Sergide Thomson, Rutherford ve Bohr modellerinin kısa tanıtımları yer alıyor: Thomson atomu “içine elektronların gömüldüğü (+) yüklü bir küre” olarak, Rutherford “merkezinde küçük ve yoğun bir çekirdek bulunan, etrafında elektronların dolandığı” bir yapı olarak, Bohr ise “elektronların belirli enerjili yörüngelerde dolandığı” bir yapı olarak tasvir etmiştir.</p>`,[
 B("Thomson modelinde (+) yükün ve elektronların nasıl yer aldığını yazınız.",4,"(+) yük atom hacmine düzgün dağılmıştır; elektronlar bu kürenin içine (üzümlü kekteki üzümler gibi) gömülüdür.","(+) yükün dağılımı","Elektronların konumu"),
 B("Bohr modelinin Rutherford modeline getirdiği yeniliği yazınız.",5,"Elektronlar çekirdek çevresinde rastgele değil, belirli enerjili yörüngelerde (enerji düzeylerinde) bulunur.","Belirli yörüngeler","Enerji düzeyi kavramı"),
 B("Atom modellerinin zamanla değişmesi bilimin hangi özelliğini gösterir? Açıklayınız.",5,"Bilimsel bilgi değişebilir ve gelişebilir; yeni gözlem ve deneyler eski modeli yetersiz kıldığında model yenilenir.","Bilimin değişebilirliği","Yeni kanıtla modelin yenilenmesi")]),
Q("9.1.4","Orbitallerin bağıl enerjileri",`<p>Bir öğrenci orbitallerin bağıl enerjilerini aşağıdaki (temsilî) tabloda toplamıştır.</p>${BT(["Orbital","1s","2s","2p","3s","3p","3d","4s"],[["Bağıl enerji (birim)","2","6","7","12","14","19","17"]])}<p class="bzn">${N}</p>`,[
 B("Orbitalleri enerjisi en düşükten en yükseğe doğru sıralayınız.",5,"1s < 2s < 2p < 3s < 3p < 4s < 3d","Başlangıç (1s en düşük)","Orta kısım","Son kısım (3d en yüksek)"),
 B("3p ve 4s orbitallerinden hangisi önce dolar? Gerekçenizi yazınız.",5,"3p önce dolar; enerjisi (14) 4s'ninkinden (17) düşüktür; elektronlar önce düşük enerjili orbitale yerleşir.","Doğru orbital (3p)","Enerji karşılaştırması"),
 B("Katman numarası (n) büyüdükçe orbital enerjisi genel olarak nasıl değişir?",4,"Genel olarak artar; çekirdekten uzaklaştıkça elektronun enerjisi yükselir.","Artar","Gerekçe / örnek")]),
Q("9.1.5","Elektronların orbitallere yerleşimi",`<p>₁₃Al atomunun elektronlarının orbitallere yerleşimi inceleniyor.</p>`,[
 B("₁₃Al atomunun elektron dizilimini yazınız.",5,"1s² 2s² 2p⁶ 3s² 3p¹","1s² 2s² 2p⁶","3s² 3p¹"),
 B("Değerlik elektron sayısını yazınız ve nasıl bulduğunuzu açıklayınız.",5,"3; son katmandaki (3. katman) elektronlar: 3s² 3p¹ → 2 + 1 = 3.","Değer: 3","Son katman (3s ve 3p) toplanması"),
 B("Pauli dışlama ilkesini, bir orbital için yazınız.",4,"Bir orbitalde en fazla 2 elektron bulunabilir ve bunların spinleri zıttır.","En fazla 2 elektron","Zıt spin")]),
Q("9.1.6","Elementlerin periyodik tablodaki yeri",`<p>Bir elementin değerlik elektron dizilimi 3s² 3p⁴'tür (atom numarası 16).</p>`,[
 B("Bu elementin periyot numarasını ve nedenini yazınız.",4,"3. periyot; en dış katman 3. katmandır.","3. periyot","Gerekçe (en dış katman)"),
 B("Bu elementin grup numarasını bulunuz ve açıklayınız.",5,"16. grup (6A); değerlik elektron sayısı 2 + 4 = 6.","16. grup (6A)","Değerlik elektron sayısı (6)"),
 B("Bu element metal midir, ametal midir? Gerekçesiyle yazınız.",5,"Ametaldir; değerlik elektron sayısı 6 olduğundan elektron alarak kararlı hâle gelmeye (2 e⁻ alma) yatkındır.","Ametal","Elektron alma eğilimi")]),
Q("9.1.7","İyon oluşumu",`<p>₁₉K ve ₈O atomları iyon oluşturabilmektedir.</p>`,[
 B("K atomunun K⁺ iyonuna dönüşümünü ve iyonun elektron dizilimini yazınız.",5,"K 1 elektron verir; K⁺: 1s² 2s² 2p⁶ 3s² 3p⁶.","1 elektron verme","Dizilim"),
 B("O atomunun O²⁻ iyonuna dönüşümünü ve dizilimini yazınız.",5,"O 2 elektron alır; O²⁻: 1s² 2s² 2p⁶ (Ne dizilimi).","2 elektron alma","Dizilim"),
 B("Atom iyon olurken yarıçapı nasıl değişir? Katyon ve anyon için yazınız.",4,"Katyon, katman kaybettiği için atomundan küçüktür; anyon, elektron sayısı arttığı için (itme) atomundan büyüktür.","Katyon küçülür","Anyon büyür")]),
Q("9.1.8","Periyodik özelliklerin değişimi",`<p>3. periyot elementlerinin atom yarıçapları (pm, yaklaşık) verilmiştir.</p>${BT(["Element","Na","Mg","Al","Si","P","S","Cl"],[["Atom yarıçapı (pm)","186","160","143","117","110","104","99"]])}<p class="bzn">${N}</p>`,[
 B("Periyot boyunca soldan sağa atom yarıçapı nasıl değişir? Nedenini yazınız.",5,"Azalır; katman sayısı aynı kalırken çekirdek yükü artar ve elektronlar daha güçlü çekilir.","Azalır","Çekirdek yükü artışı","Katman sayısı sabit"),
 B("Aynı periyotta soldan sağa iyonlaşma enerjisinin genel eğilimini yazınız.",5,"Genel olarak artar; çekirdeğin elektronu tutma gücü artar.","Artar","Gerekçe"),
 B("Na ve K atomlarından hangisinin iyonlaşma enerjisi daha büyüktür? Nedeniyle yazınız.",5,"Na; K'de katman sayısı fazla olduğundan son elektron çekirdekten uzaktır ve daha kolay koparılır.","Na","Katman sayısı gerekçesi")]),
Q("9.2.2","İyonik bağın oluşumu",`<p>Magnezyum (₁₂Mg) ile klor (₁₇Cl) arasında iyonik bağlı bir bileşik oluşmaktadır.</p>`,[
 B("Atomların oluşturduğu iyonları ve elektron alışverişini yazınız.",5,"Mg 2 e⁻ verir → Mg²⁺; her Cl 1 e⁻ alır → Cl⁻.","Mg²⁺","Cl⁻","Elektron alışverişi"),
 B("Bileşiğin formülünü yazınız ve gerekçesini açıklayınız.",5,"MgCl₂; toplam yükün sıfır olması için 1 Mg²⁺ için 2 Cl⁻ gerekir.","MgCl₂","Yük dengesi"),
 B("İyonik bileşiklerin elektrik iletkenliğini katı hâlde ve sulu çözeltide karşılaştırınız.",5,"Katı hâlde iyonlar sabit olduğu için iletmez; suda çözününce veya erimişken iyonlar serbest hareket ettiği için iletir.","Katıda iletmez","Çözeltide iletir","Gerekçe (serbest iyonlar)")])
]);
PB(2,"Kimya Hayattır, Madde Nasıl Bağlanır?","Kimya ve günlük hayat, orbitaller, periyodik tablo, metalik ve iyonik bağ","Bir okulun bilim günlerinde kimyanın hayatımızdaki yeri ve maddelerin bağlanma biçimleri anlatılıyor.",[
Q("9.1.1","Kimya biliminin günlük hayata katkısı",`<p>Bilim günlerinde dört stant vardır: ilaç, gübre, plastik ve temizlik maddeleri.</p>`,[
 B("Kimyanın katkı sağladığı üç alanı, her biri için birer örnekle yazınız.",6,"Örneğin: sağlık (ilaç, aşı), tarım (gübre, tarım ilacı), malzeme (plastik, alaşım), temizlik (sabun, deterjan), enerji (pil).","Birinci alan ve örnek","İkinci alan ve örnek","Üçüncü alan ve örnek"),
 B("Kimyasal maddeleri kullanırken dikkat edilmesi gereken iki kuralı yazınız.",5,"Etiket ve kullanım talimatını okumak; çocukların erişimine kapalı, uygun koşullarda saklamak; farklı temizlik maddelerini karıştırmamak; gerektiğinde eldiven/maske kullanmak.","Birinci kural","İkinci kural"),
 B("Ürün etiketinde bulunması gereken iki bilgiyi yazınız.",3,"İçerik/bileşenler, kullanım talimatı, uyarı simgeleri, son kullanma tarihi, üretici bilgisi.","Birinci bilgi","İkinci bilgi")]),
Q("9.1.4","Orbitallerin bağıl enerjileri",`<p>Temsilî bağıl enerji değerleri verilmiştir.</p>${BT(["Orbital","1s","2s","2p","3s","3p","4s","3d"],[["Bağıl enerji (birim)","1","3","4","7","8","10","13"]])}<p class="bzn">${N}</p>`,[
 B("Orbitalleri enerjisi en düşükten en yükseğe doğru sıralayınız.",5,"1s < 2s < 2p < 3s < 3p < 4s < 3d","Başlangıç","Orta kısım","Son kısım"),
 B("4s ve 3d orbitallerinden hangisi önce dolar? Gerekçeniz nedir?",5,"4s; enerjisi (10) 3d'ninkinden (13) düşüktür.","Doğru orbital","Gerekçe"),
 B("Tabloya göre en düşük enerjili orbital hangisidir ve neden önce dolar?",4,"1s; enerjisi en düşük olduğundan elektronlar önce buraya yerleşir.","1s","Düşük enerjiden başlama")]),
Q("9.1.6","Elementlerin periyodik tablodaki yeri",`<p>₁₇Cl ve ₁₂Mg elementleri inceleniyor.</p>`,[
 B("₁₇Cl atomunun elektron dizilimini yazınız.",5,"1s² 2s² 2p⁶ 3s² 3p⁵","1s² 2s² 2p⁶","3s² 3p⁵"),
 B("₁₇Cl'nin periyot ve grup numarasını yazınız.",5,"3. periyot, 17. grup (7A, halojenler).","Periyot","Grup"),
 B("₁₂Mg'nin grubunu yazınız ve değerlik elektron sayısıyla ilişkilendiriniz.",4,"2. grup (2A); 3s² dizilimi nedeniyle 2 değerlik elektronu vardır.","Grup","Değerlik elektron ilişkisi")]),
Q("9.1.7","İyon oluşumu",`<p>₁₁Na ve ₉F atomları iyon oluşturabilmektedir.</p>`,[
 B("Na⁺ iyonunun elektron dizilimini yazınız.",5,"1s² 2s² 2p⁶","1s² 2s²","2p⁶"),
 B("F⁻ iyonunun elektron dizilimini yazınız.",5,"1s² 2s² 2p⁶","Elektron alma","Dizilim"),
 B("Na⁺ ve F⁻ iyonlarının ortak özelliğini yazınız. Proton sayılarını karşılaştırınız.",4,"İkisi de 10 elektronlu, Ne dizilimindedir. Na⁺'de 11, F⁻'de 9 proton vardır.","Ortak dizilim (Ne)","Proton sayıları")]),
Q("9.1.8","Periyodik özelliklerin değişimi",`<p>2A grubu elementlerinin atom yarıçapları (pm, yaklaşık) verilmiştir.</p>${BT(["Element","Be","Mg","Ca","Sr"],[["Atom yarıçapı (pm)","112","160","197","215"]])}<p class="bzn">${N}</p>`,[
 B("Grupta yukarıdan aşağıya atom yarıçapı nasıl değişir? Nedenini yazınız.",5,"Artar; katman sayısı arttığı için.","Artar","Katman sayısı gerekçesi"),
 B("Aynı yönde iyonlaşma enerjisi nasıl değişir? Nedenini yazınız.",5,"Azalır; son elektron çekirdekten uzaklaştığı için daha kolay koparılır.","Azalır","Gerekçe"),
 B("Metalik karakter aynı yönde nasıl değişir?",4,"Artar; elektron verme eğilimi artar.","Artar","Elektron verme eğilimi")]),
Q("9.2.1","Metalik bağın oluşumu",`<p>Bakır tel elektriği iletir, parlaktır ve çekiçle dövülünce kırılmadan şekil değiştirir.</p>`,[
 B("Metalik bağın nasıl oluştuğunu yazınız.",5,"Metal atomları değerlik elektronlarını verip katyonlaşır; serbest elektron denizi, katyonları bir arada tutar.","Katyon oluşumu","Elektron denizi","Bağın oluşumu"),
 B("Bakırın elektriği iletmesini metalik bağ modeliyle açıklayınız.",5,"Serbest hareket eden elektronlar uç tarafa doğru yönlenerek yük taşır.","Serbest elektron","Yük taşınması"),
 B("Bakırın dövülebilmesini metalik bağ modeliyle açıklayınız.",5,"Katyon tabakaları kayınca elektron denizi bağı korur; yapı kırılmadan şekil değiştirir.","Katmanların kayması","Elektron denizinin korunması")]),
Q("9.2.2","İyonik bağın oluşumu",`<p>Sodyum (₁₁Na) ile kükürt (₁₆S) arasında iyonik bileşik oluşmaktadır.</p>`,[
 B("Atomların oluşturduğu iyonları yazınız.",5,"Na → Na⁺ (1 e⁻ verir); S → S²⁻ (2 e⁻ alır).","Na⁺","S²⁻"),
 B("Bileşiğin formülünü yazınız ve gerekçesini açıklayınız.",5,"Na₂S; 2 Na⁺ (+2) ile 1 S²⁻ (−2) yükü dengeler.","Na₂S","Yük dengesi"),
 B("İyonik bileşiklerin sert ama kırılgan olmasının nedenini yazınız.",5,"Zıt yüklü iyonlar arasındaki çekim güçlüdür (sert); tabakalar kayınca aynı yüklü iyonlar karşılaşıp iter (kırılgan).","Güçlü çekim","Aynı yüklerin itmesi")])
]);
PB(3,"Elementten Maddeye","Atom modelleri, orbitaller, periyodik özellikler ve kimyasal bağlar","Bir kimya öğretmeni “Elementten maddeye” temalı bir etkinlik düzenliyor; öğrenciler bağları inceliyor.",[
Q("9.1.3","Atom modelleri ve bilimin değişebilirliği",`<p>Bohr modelinde elektron belirli yörüngelerde dolanırken, günümüzde kullanılan modern atom modelinde elektronun çekirdek çevresinde bulunma olasılığının yüksek olduğu bölgelerden (orbital) söz edilir.</p>`,[
 B("Bohr'un temel varsayımını yazınız.",5,"Elektronlar çekirdek çevresinde belirli enerjili yörüngelerde dolanır ve bu yörüngede enerji yaymaz.","Belirli yörüngeler","Enerji kazanımı/kaybı ilişkisi"),
 B("Orbitalin tanımını yazınız.",5,"Elektronun çekirdek çevresinde bulunma olasılığının en yüksek olduğu üç boyutlu bölgedir.","Bulunma olasılığı","Uzaydaki bölge"),
 B("Bohr ve modern atom modelinin bir farkını yazınız.",4,"Bohr'da elektronun yeri kesin yörüngedir; modern modelde yalnızca bulunma olasılığı (orbital) söylenebilir.","Bohr modeli","Modern modelin farkı")]),
Q("9.1.4","Orbitallerin bağıl enerjileri",`<p>Temsilî bağıl enerji değerleri:</p>${BT(["Orbital","1s","2s","2p","3s","3p"],[["Bağıl enerji (birim)","1","5","6","10","11"]])}<p class="bzn">${N}</p>`,[
 B("Orbitalleri enerjilerine göre sıralayınız.",5,"1s < 2s < 2p < 3s < 3p","Başlangıç","Devamı"),
 B("2p ve 3s orbitallerinden hangisi daha yüksek enerjilidir? Gerekçeniz nedir?",5,"3s (10 > 6); katman numarası büyüktür.","3s","Enerji karşılaştırması"),
 B("Aynı alt kabuktaki üç 2p orbitalinin enerjileri için ne söylenir?",4,"Eş enerjilidirler (yönleri farklıdır).","Eş enerjili","Yönlenme farkı")]),
Q("9.1.5","Elektronların orbitallere yerleşimi",`<p>₁₅P atomunun elektron dizilimi inceleniyor.</p>`,[
 B("₁₅P atomunun elektron dizilimini yazınız.",5,"1s² 2s² 2p⁶ 3s² 3p³","1s² 2s² 2p⁶","3s² 3p³"),
 B("3p orbitallerindeki elektronların nasıl yerleştiğini ve eşlenmemiş elektron sayısını yazınız.",5,"Hund kuralı: her 3p orbitaline birer elektron (↑ ↑ ↑); 3 eşlenmemiş elektron.","Hund kuralı","Eşlenmemiş elektron sayısı (3)"),
 B("4s orbitalinin 3d orbitalinden önce dolmasını nasıl açıklarsınız?",4,"4s'nin enerjisi 3d'den düşüktür; elektronlar düşük enerjiden başlayarak yerleşir.","Enerji karşılaştırması","Doldurma ilkesi")]),
Q("9.1.8","Periyodik özelliklerin değişimi",`<p>17. grup (halojen) elementlerinin atom yarıçapları (pm, yaklaşık) verilmiştir.</p>${BT(["Element","F","Cl","Br","I"],[["Atom yarıçapı (pm)","64","99","114","133"]])}<p class="bzn">${N}</p>`,[
 B("Yukarıdan aşağıya atom yarıçapının değişimini ve nedenini yazınız.",5,"Artar; katman sayısı artar.","Artar","Katman sayısı"),
 B("Aynı yönde iyonlaşma enerjisinin değişimini yazınız.",5,"Azalır; son elektron çekirdekten uzaklaşıp daha kolay koparılır.","Azalır","Gerekçe"),
 B("Hangi halojen elektron almaya en yatkındır ve neden?",4,"F; yarıçapı en küçüktür, çekirdeğin elektronu çekme gücü en büyüktür.","F","Gerekçe")]),
Q("9.2.1","Metalik bağın oluşumu",`<p>Alüminyum folyo ince tabakalara dönüştürülebilir ve elektriği iletir.</p>`,[
 B("Metalik bağın hangi tür atomlar arasında oluştuğunu yazınız.",4,"Metal atomları arasında.","Metal atomları","Gerekçe (elektron verme eğilimi)"),
 B("Metallerin tel ve levha hâline getirilebilmesini açıklayınız.",5,"Katyon katmanları birbiri üzerinden kayabilir; serbest elektron denizi bağı korur.","Katman kayması","Elektron denizi"),
 B("Metalik bağ modelini bir cümleyle tanımlayınız.",5,"Katyonlardan oluşan örgünün serbest elektron denizi içinde bulunması modelidir.","Katyon örgüsü","Elektron denizi")]),
Q("9.2.2","İyonik bağın oluşumu",`<p>Kalsiyum (₂₀Ca) ile flor (₉F) bileşik oluşturur.</p>`,[
 B("Oluşan iyonları yazınız.",5,"Ca²⁺ ve F⁻ (Ca 2 e⁻ verir, her F 1 e⁻ alır).","Ca²⁺","F⁻","Elektron alışverişi"),
 B("Bileşiğin formülünü yazınız ve gerekçesini açıklayınız.",5,"CaF₂; yüklerin toplamı sıfır olmalıdır.","CaF₂","Yük dengesi"),
 B("Bileşiğin sulu çözeltisinin elektriği iletip iletmediğini yazınız.",5,"İletir; suda ayrışan serbest iyonlar yük taşır.","İletir","Serbest iyonlar")]),
Q("9.2.3","Kovalent bağın oluşumu",`<p>Su (H₂O) ve azot (N₂) moleküllerinin oluşumu inceleniyor (₁H, ₇N, ₈O).</p>`,[
 B("H₂O molekülünde O ve H atomları arasında kaç bağ vardır? Elektron ortaklığını açıklayınız.",5,"2 bağ; O her H ile 1 elektron çiftini ortaklaşa kullanır.","Bağ sayısı","Elektron çifti ortaklığı"),
 B("N₂ molekülündeki bağ türünü ve sayısını yazınız.",5,"Üçlü kovalent bağ; her N 3 elektronu ortaklaşa kullanır.","Üçlü bağ","3 elektron ortaklığı"),
 B("Kovalent bağın iyonik bağdan farkını yazınız.",5,"Kovalent bağda elektronlar ortaklaşa kullanılır (genelde ametal–ametal); iyonik bağda elektron aktarılır (metal–ametal).","Kovalent tanımı","İyonik ile karşılaştırma")])
]);
PB(4,"Çözüm Üreten Kimya","Kimyasal problemler, atom modelleri, periyodik tablo ve kovalent bağ","Bir gençlik projesinde öğrenciler çevre sorunlarına kimyasal çözümler arıyor.",[
Q("9.1.2","Kimyasal maddelerin kullanımından kaynaklanan problemler",`<p>Bir sahil kasabasında plastik atıklar, bahçelerde aşırı tarım ilacı kullanımı ve atık su sorunları görülüyor.</p>`,[
 B("Bu durumlardan kaynaklanan üç problemi nedenleriyle yazınız.",6,"Örneğin: plastik atık (ayrışmaması, deniz canlılarına zarar), pestisit (toprak ve su kirliliği), atık su (içme suyunun kirlenmesi).","Birinci problem ve nedeni","İkinci problem ve nedeni","Üçüncü problem ve nedeni"),
 B("Problemlere yönelik iki çözüm önerisi yazınız.",7,"Geri dönüşüm, biyolojik mücadele, arıtma, bilinçli kullanım, alternatif malzemeler.","Birinci öneri","İkinci öneri","Gerekçe")]),
Q("9.1.3","Atom modelleri ve bilimin değişebilirliği",`<p>Dalton'a göre atomlar bölünemez ve aynı elementin atomları birbirinin özdeşidir.</p>`,[
 B("Dalton'un atomla ilgili iki varsayımını yazınız.",4,"Atomlar bölünemez; aynı elementin atomları özdeştir.","Birinci varsayım","İkinci varsayım"),
 B("Bugünkü bilgilere göre bu varsayımlardan hangisi değişmiştir? Açıklayınız.",5,"Atom bölünebilir (proton, nötron, elektron); aynı elementin atomları izotoplar nedeniyle tamamen özdeş olmayabilir.","Değişen varsayım","Açıklama"),
 B("Bu değişim bilimsel bilgi hakkında ne gösterir?",4,"Bilimsel bilgi yeni kanıtlarla değişebilir ve gelişebilir.","Değişebilirlik","Kanıtla ilişki")]),
Q("9.1.5","Elektronların orbitallere yerleşimi",`<p>Soygazlar (He, Ne, Ar) kararlı elementlerdir.</p>`,[
 B("₁₀Ne atomunun elektron dizilimini yazınız.",4,"1s² 2s² 2p⁶","1s² 2s²","2p⁶"),
 B("₁₈Ar atomunun elektron dizilimini ve değerlik elektron sayısını yazınız.",5,"1s² 2s² 2p⁶ 3s² 3p⁶; 8 değerlik elektronu.","Dizilim","Değerlik elektron sayısı"),
 B("Soygazların kararlı olmasının nedenini dış katman dizilimiyle açıklayınız.",4,"Dış katmanları tamamen doludur (oktet, He'da dublet); elektron alma-verme eğilimi yoktur.","Dolu dış katman","Tepkimeye girmeme eğilimi")]),
Q("9.1.6","Elementlerin periyodik tablodaki yeri",`<p>Bir elementin elektron dizilimi 1s² 2s² 2p⁶ 3s² 3p²'dir.</p>`,[
 B("Atom numarasını bulunuz.",4,"2 + 2 + 6 + 2 + 2 = 14.","Toplama","14"),
 B("Periyot ve grup numarasını yazınız.",5,"3. periyot, 14. grup (4A).","Periyot","Grup"),
 B("Aynı grupta yer alan başka bir elementin atom numarası ne olabilir? Gerekçesini yazınız.",4,"Örneğin 6 (C); aynı grupta değerlik elektron sayısı 4'tür.","Doğru örnek","Ortak değerlik elektron sayısı")]),
Q("9.1.7","İyon oluşumu",`<p>₁₂Mg, ₁₆S ve ₁₇Cl atomları iyon oluşturabilir.</p>`,[
 B("Mg'nin oluşturduğu iyonu yazınız ve nedenini açıklayınız.",4,"Mg²⁺; 2 değerlik elektronunu vererek Ne dizilimine ulaşır.","Mg²⁺","Gerekçe"),
 B("S'nin oluşturduğu iyonu yazınız ve nedenini açıklayınız.",4,"S²⁻; 2 elektron alarak Ar dizilimine ulaşır.","S²⁻","Gerekçe"),
 B("Cl'nin oluşturduğu iyonu yazınız ve dizilimini belirtiniz.",4,"Cl⁻; 1s² 2s² 2p⁶ 3s² 3p⁶.","Cl⁻","Dizilim")]),
Q("9.1.8","Periyodik özelliklerin değişimi (1)",`<p>3. periyot elementlerinin elektronegatiflik değerleri (Pauling, yaklaşık) verilmiştir.</p>${BT(["Element","Na","Mg","Al","Si","P","S","Cl"],[["Elektronegatiflik","0,9","1,2","1,5","1,8","2,1","2,5","3,0"]])}<p class="bzn">${N}</p>`,[
 B("Periyotta soldan sağa elektronegatifliğin değişimini yazınız.",4,"Artar.","Artar","Tablodan örnek"),
 B("Bu değişimin nedenini yazınız.",4,"Çekirdek yükü artar, atom yarıçapı küçülür; çekirdek bağ elektronlarını daha güçlü çeker.","Çekirdek yükü","Yarıçap küçülmesi"),
 B("En elektronegatif ve en az elektronegatif elementi yazınız.",4,"En elektronegatif: Cl; en az: Na.","Cl","Na")]),
Q("9.1.8","Periyodik özelliklerin değişimi (2)",`<p>1. grup elementlerinin birinci iyonlaşma enerjileri (kJ/mol, yaklaşık) verilmiştir.</p>${BT(["Element","Li","Na","K","Rb"],[["İyonlaşma enerjisi","520","496","419","403"]])}<p class="bzn">${N}</p>`,[
 B("Grupta yukarıdan aşağıya iyonlaşma enerjisinin değişimini yazınız.",4,"Azalır.","Azalır","Tablodan örnek"),
 B("Bu değişimin nedenini yazınız.",4,"Katman sayısı arttıkça son elektron çekirdekten uzaklaşır ve daha kolay koparılır.","Katman sayısı","Çekim gücü azalması"),
 B("Elektron vermeye en yatkın elementi yazınız.",4,"Rb; iyonlaşma enerjisi en düşüktür.","Rb","Gerekçe")]),
Q("9.2.3","Kovalent bağın oluşumu",`<p>Metan (CH₄) ve karbon dioksit (CO₂) molekülleri inceleniyor (₁H, ₆C, ₈O).</p>`,[
 B("CH₄'te C atomu kaç kovalent bağ yapar? Nedenini yazınız.",4,"4 bağ; C'nin 4 değerlik elektronu vardır ve 4 H ile birer elektron çifti ortaklaşa kullanır.","4 bağ","Gerekçe"),
 B("CO₂'de C ile O arasındaki bağ türünü yazınız.",4,"Çift kovalent bağ (C=O).","Çift bağ","Elektron ortaklığı"),
 B("Bu bileşikler neden kovalent bağlıdır?",4,"Bağı oluşturan atomlar ametaldir; elektronlar aktarılmaz, ortaklaşa kullanılır.","Ametal–ametal","Elektron ortaklığı")])
]);
})();
