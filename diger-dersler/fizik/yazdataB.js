/* 9. sınıf Fizik — B grubu: her senaryonun aynı kazanımları ölçen, farklı sorulu ikinci sürümü */
(function(){"use strict";const {A,B,Q,BT,VG,VT}=window.YZX;
const RENK=["#2A7F9E","#7A5BA8","#2E7A52","#C2603B"];
const PB=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI",baslik,s);q.forEach(x=>x.a.forEach(y=>{const t=y.kr.reduce((u,v)=>u+v[1],0);if(t!==y.p)console.error("KRITER HATASI",baslik,x.k,y.s.slice(0,30),t,y.p)}));window.YZ.push({id:"f"+(4+i),no:i+"B",baslik:baslik+" (B)",tema,renk:RENK[i-1],giris,q})};
PB(1,"Bilim Merkezi Gezisi","Alt dallar, vektörler, temel kuvvetler ve hareket","Bir lise sınıfı bu kez bilim şenliğini geziyor. Her standda fiziğin başka bir yüzünü görüyor.",[
Q("9.1.2","Fizik biliminin alt dalları",`<p>Şenlikte sergilenen olaylar aşağıda verilmiştir.</p>${BT(["No","Olay"],[["1","Bir roketin fırlatılması ve hareketinin incelenmesi"],["2","Termometredeki sıvının ısınınca yükselmesi"],["3","Prizmanın beyaz ışığı renklerine ayırması"],["4","Gitar telinin titreşerek ses oluşturması"],["5","Mıknatıslı trenin raydan havada durması"],["6","Nükleer santralde çekirdek tepkimesiyle enerji üretilmesi"],["7","Bir kara deliğin çevresindeki maddenin incelenmesi"]])}`,[
 B("Her olayı, incelendiği fizik alt dalıyla eşleştiriniz (Mekanik, Termodinamik, Optik, Elektromanyetizma, Akustik, Nükleer Fizik, Astrofizik).",14,"1: Mekanik; 2: Termodinamik; 3: Optik; 4: Akustik; 5: Elektromanyetizma; 6: Nükleer Fizik; 7: Astrofizik.","1. olay: Mekanik","2. olay: Termodinamik","3. olay: Optik","4. olay: Akustik","5. olay: Elektromanyetizma","6. olay: Nükleer Fizik","7. olay: Astrofizik")]),
Q("9.2.3","Aynı doğrultudaki vektörler",`<p>Doğu yönü (+) kabul edilen düz bir yolda dört kızağın hızı ölçülmüştür: <b>K: +10 m/s</b>, <b>L: −10 m/s</b>, <b>M: −5 m/s</b>, <b>N: +15 m/s</b>.</p>${VG({c:12,r:5,t:"Hız vektörleri (1 kare = 5 m/s)",v:[{x:5,y:4.5,dx:2,dy:0,c:"#2A7F9E",l:"K"},{x:7,y:3.5,dx:-2,dy:0,c:"#C2603B",l:"L"},{x:7,y:2.5,dx:-1,dy:0,c:"#2E7A52",l:"M"},{x:3,y:1.5,dx:3,dy:0,c:"#7A5BA8",l:"N"}]})}`,[
 B("Büyüklükleri eşit, yönleri zıt olan vektörleri belirtiniz.",4,"K ve L (|K| = |L| = 10 m/s, L = −K).","K ve L çiftinin belirlenmesi","Gerekçe (büyüklük eşit, yön zıt)"),
 B("M vektörünü K vektörü cinsinden yazınız.",4,"M = −(1/2)K.","Oranın bulunması (5/10 = 1/2)","Zıt yön için eksi işareti"),
 B("N vektörünü K cinsinden ve M cinsinden yazınız; K ile N'nin toplamını bulunuz.",6,"N = (3/2)K, N = −3M; K + N = 25 m/s, doğuya.","N = (3/2)K","N = −3M","K + N = 25 m/s, doğu")]),
Q("9.2.4","Vektörlerin toplanması",`<p>Bir helikopter doğuya doğru 15 m/s hızla uçarken kuzeyden esen yan rüzgâr ona kuzeye doğru 20 m/s'lik bir hız kazandırıyor.</p>`,[
 B("Helikopterin yere göre bileşke hızının büyüklüğünü bulunuz.",5,"R² = 15² + 20² = 625 → R = 25 m/s.","Pisagor bağıntısı","25 m/s"),
 B("Bileşke hızın yönünü doğuyla yaptığı açının tanjantı cinsinden ifade ediniz ve yönü belirtiniz.",5,"tanθ = 20/15 = 4/3 (θ ≈ 53°); kuzeydoğu yönünde.","tanθ = 4/3","Kuzeydoğu yönü"),
 B("Bu iki hızın bileşkesinin alabileceği en büyük ve en küçük büyüklükler için (aynı doğrultuda olduklarında) sayısal değerlerini yazınız.",4,"En büyük: 15 + 20 = 35 m/s (aynı yön); en küçük: 20 − 15 = 5 m/s (zıt yön).","En büyük değer: 35 m/s","En küçük değer: 5 m/s")]),
Q("9.2.5","Doğadaki temel kuvvetler",`<p>Olaylar: <b>1.</b> Ay'ın Dünya çevresinde dönmesi, <b>2.</b> Plastik tarağın kâğıt parçalarını çekmesi, <b>3.</b> Güneş'te hidrojenin helyuma dönüşerek enerji vermesi sırasında çekirdeklerin bir arada durması, <b>4.</b> Uranyumun beta bozunması, <b>5.</b> Mıknatısın buzdolabına yapışması.</p>`,[
 B("Her olayda etkili olan temel kuvveti yazınız.",10,"1: kütle çekim; 2: elektromanyetik; 3: güçlü nükleer; 4: zayıf nükleer; 5: elektromanyetik.","1","2","3","4","5"),
 B("Dört temel kuvveti bağıl şiddetine göre en büyükten en küçüğe sıralayınız.",4,"Güçlü nükleer > elektromanyetik > zayıf nükleer > kütle çekim.","Güçlü nükleerin en büyük olması","Kütle çekimin en küçük olması")]),
Q("9.2.6","Hareketin temel kavramları",`<p>Bir bisikletli başlangıç noktasından önce kuzeye 300 m, sonra doğuya 400 m gidiyor. Toplam süre 100 s'dir.</p>${VG({c:6,r:7,t:"1 kare = 100 m",v:[{x:1,y:1,dx:0,dy:3,c:"#2A7F9E",l:"300 m",ox:-22,oy:0},{x:1,y:4,dx:4,dy:0,c:"#2A7F9E",l:"400 m",oy:-7},{x:1,y:1,dx:4,dy:3,c:"#C2603B",w:3}],pt:[{x:1,y:1,l:"Başlangıç",dx:6,dy:14}]})}`,[
 B("Bisikletlinin aldığı yolu bulunuz.",4,"300 + 400 = 700 m.","Toplama","700 m"),
 B("Yer değiştirmesinin büyüklüğünü bulunuz.",4,"R² = 300² + 400² = 250000 → R = 500 m.","Pisagor","500 m"),
 B("Ortalama sürati bulunuz.",3,"700 / 100 = 7 m/s.","Bağıntı","7 m/s"),
 B("Ortalama hızının büyüklüğünü bulunuz.",3,"500 / 100 = 5 m/s.","Bağıntı","5 m/s")]),
Q("9.2.6","Hareketin temel kavramları",`<p>Bir araç 4 m/s hızla giderken sabit 2 m/s² ivmeyle hızlanmaya başlıyor ve bu ivmeyi 6 s sürdürüyor.</p>`,[
 B("Aracın 6 s sonundaki hızını bulunuz.",5,"v = v₀ + a·t = 4 + 2·6 = 16 m/s.","Bağıntı","16 m/s"),
 B("Bu sürede aldığı yolu bulunuz.",5,"Ortalama hız (4 + 16)/2 = 10 m/s; yol = 10 · 6 = 60 m.","Ortalama hız","60 m"),
 B("Bu süredeki ortalama hızın büyüklüğünü yazınız.",5,"60 / 6 = 10 m/s.","Bağıntı","10 m/s")]),
Q("9.2.7","Hareket türleri",`<p>Üç cismin konumları her saniye ölçülmüş ve tabloya yazılmıştır.</p>${BT(["t (s)","0","1","2","3","4"],[["A: konum (m)","0","10","20","30","40"],["B: konum (m)","0","2","8","18","32"],["C: konum (m)","0","8","14","18","20"]])}`,[
 B("A cisminin hareket türünü ve hızını yazınız.",5,"Düzgün doğrusal hareket; her saniyede 10 m aldığından hızı 10 m/s.","Hareket türü","Hızın bulunması"),
 B("B cisminin her saniyede aldığı yolları yazıp hareket türünü gerekçesiyle belirtiniz.",5,"Yollar 2, 6, 10, 14 m: artıyor ve farkları sabit (4 m) → düzgün hızlanan doğrusal hareket.","Yolların bulunması","Tür ve gerekçe"),
 B("C cisminin hareket türünü gerekçesiyle belirtiniz.",5,"Yollar 8, 6, 4, 2 m: azalıyor, farkları sabit → düzgün yavaşlayan doğrusal hareket.","Yolların bulunması","Tür ve gerekçe")])
]);
PB(2,"Yarışma Pistinde Bir Gün","Çalışma alanları, vektörler, kuvvetler, hareket ve hız grafikleri","Okulun spor şenliğinde öğrenciler hareketi ve kuvvetleri fizik gözüyle inceliyor.",[
Q("9.1.2","Fizik biliminin alt dalları",`<p>Şenlikte gözlenen olaylar: <b>1.</b> Topun havadaki yörüngesi, <b>2.</b> Buzun erimesi, <b>3.</b> Hakem düdüğünün sesinin tribüne ulaşması, <b>4.</b> Salon ışıklarının elektrikle yanması, <b>5.</b> Fotoğraf makinesi merceğinin görüntü oluşturması.</p>`,[
 B("Her olayın ait olduğu fizik alt dalını yazınız (Mekanik, Termodinamik, Akustik, Elektromanyetizma, Optik).",10,"1: Mekanik; 2: Termodinamik; 3: Akustik; 4: Elektromanyetizma; 5: Optik.","1","2","3","4","5"),
 B("Mekanik ile Termodinamiğin inceledikleri konuları birer cümleyle açıklayınız.",10,"Mekanik: cisimlerin hareketi ve kuvvetlerle ilişkisi. Termodinamik: ısı, sıcaklık ve enerji dönüşümleri.","Mekaniğin tanımı","Termodinamiğin tanımı")]),
Q("9.2.4","Vektörlerin toplanması ve bileşenleri",`<p>Bir futbolcu topa yatayla 37° açı yapacak şekilde 50 N'luk bir kuvvet uyguluyor (sin37° = 0,6; cos37° = 0,8). Başka bir anda topa birbirine dik 3 N ve 4 N'luk iki kuvvet uygulanıyor.</p>`,[
 B("50 N'luk kuvvetin yatay bileşenini bulunuz.",6,"Fx = 50 · cos37° = 50 · 0,8 = 40 N.","Bağıntı","40 N"),
 B("50 N'luk kuvvetin düşey bileşenini bulunuz.",6,"Fy = 50 · sin37° = 50 · 0,6 = 30 N.","Bağıntı","30 N"),
 B("Birbirine dik 3 N ve 4 N'luk kuvvetlerin bileşkesini bulunuz.",8,"R² = 3² + 4² = 25 → R = 5 N.","Pisagor bağıntısı","İşlem","5 N")]),
Q("9.2.5","Doğadaki temel kuvvetler",`<p>Olaylar: <b>1.</b> Uzay mekiğinin Dünya'ya geri dönmesi, <b>2.</b> Atomun çekirdeğinde protonların bir arada kalması, <b>3.</b> Saçların sürtünen balona yapışması, <b>4.</b> Bir nötronun protona dönüşmesi, <b>5.</b> Pusula ibresinin kuzeyi göstermesi.</p>`,[
 B("Her olayda etkili olan temel kuvveti yazınız.",10,"1: kütle çekim; 2: güçlü nükleer; 3: elektromanyetik; 4: zayıf nükleer; 5: elektromanyetik.","1","2","3","4","5"),
 B("Sonsuz menzilli olan temel kuvvetleri yazınız.",5,"Elektromanyetik ve kütle çekim kuvvetleri.","Elektromanyetik","Kütle çekim"),
 B("Doğadaki en zayıf temel kuvveti yazınız ve bu kuvvetin günlük yaşamda yine de belirgin olmasının bir nedenini açıklayınız.",5,"Kütle çekim en zayıfıdır; çok büyük kütleler (Dünya gibi) ve yalnızca çekici olduğu için etkisi birikerek belirgin olur.","En zayıf kuvvet","Büyük kütle / yalnızca çekici olması")]),
Q("9.2.6","Hareketin temel kavramları",`<p>Bir öğrenci evinden çıkıp önce doğuya 240 m, sonra kuzeye 70 m yürüyerek okula varıyor. Toplam süre 50 s'dir.</p>`,[
 B("Öğrencinin aldığı yolu bulunuz.",5,"240 + 70 = 310 m.","Toplama","310 m"),
 B("Yer değiştirmesinin büyüklüğünü bulunuz.",5,"R² = 240² + 70² = 57600 + 4900 = 62500 → R = 250 m.","Pisagor","250 m"),
 B("Ortalama sürati bulunuz.",5,"310 / 50 = 6,2 m/s.","Bağıntı","6,2 m/s"),
 B("Ortalama hızın büyüklüğünü bulunuz.",5,"250 / 50 = 5 m/s.","Bağıntı","5 m/s")]),
Q("9.2.7","Hareket türleri",`<p>Bir koşucunun hız–zaman grafiği verilmiştir.</p>${VT({t:"Hız–zaman grafiği",xr:[0,10],yr:[0,30],sx:2,sy:10,L:[{p:[[0,0],[4,20],[8,20],[10,0]],c:"#2A7F9E",l:"Koşucu",dy:-6}]})}`,[
 B("Her zaman aralığında (0–4 s, 4–8 s, 8–10 s) hareket türünü yazınız.",5,"0–4 s: düzgün hızlanan; 4–8 s: düzgün (sabit hızlı); 8–10 s: düzgün yavaşlayan doğrusal hareket.","0–4 s","4–8 s","8–10 s"),
 B("0–4 s aralığındaki ivmeyi bulunuz.",5,"a = Δv/Δt = 20/4 = 5 m/s².","Bağıntı","5 m/s²"),
 B("Koşucunun 10 s'de aldığı toplam yolu grafikten (alan) bulunuz.",6,"Yol = 0,5·4·20 + 4·20 + 0,5·2·20 = 40 + 80 + 20 = 140 m.","Alanın parçalara ayrılması","Her parçanın hesabı","140 m"),
 B("8–10 s aralığında ivmenin işaretini ve anlamını yazınız.",4,"İvme negatiftir (−10 m/s²); hız azaldığı için hareket yavaşlıyor.","Negatif işaret","Anlamı (yavaşlama)")])
]);
PB(3,"Laboratuvar Haftası","SI birimleri, vektörler, kuvvetler ve hareket","Fizik laboratuvarında bu hafta teknoloji atölyesi çalışması yapılıyor.",[
Q("9.2.1","Temel ve türetilmiş nicelikler",`<p>Atölyede kullanılan nicelikler: uzunluk, hız, kuvvet, kütle, süre, yoğunluk, alan.</p>`,[
 B("Bu niceliklerden hangileri temel, hangileri türetilmiş niceliktir?",14,"Temel: uzunluk, kütle, süre. Türetilmiş: hız, kuvvet, yoğunluk, alan.","Uzunluk: temel","Kütle: temel","Süre: temel","Hız: türetilmiş","Kuvvet: türetilmiş","Yoğunluk: türetilmiş","Alan: türetilmiş"),
 B("Kuvvetin SI birimini temel birimlerle ifade ediniz.",2,"N = kg · m/s².","kg · m/s²")]),
Q("9.2.4","Vektörlerin toplanması",`<p>Bir sandığa doğuya 12 N ve 5 N, batıya ise 7 N'luk kuvvet uygulanıyor. Başka bir anda sandığa birbirine dik 5 N ve 12 N'luk iki kuvvet uygulanıyor.</p>`,[
 B("Birinci durumda bileşke kuvvetin büyüklüğünü ve yönünü bulunuz.",6,"(12 + 5) − 7 = 10 N, doğuya.","Toplama/çıkarma","10 N","Yön"),
 B("İkinci durumda bileşke kuvvetin büyüklüğünü bulunuz.",6,"R² = 5² + 12² = 169 → R = 13 N.","Pisagor","13 N"),
 B("İkinci durumdaki sandığın dengede kalması için uygulanması gereken üçüncü kuvveti bulunuz.",4,"Büyüklüğü 13 N, bileşkeye zıt yönde.","Büyüklük","Zıt yön")]),
Q("9.2.4","Bileşenlere ayırma",`<p>Bir halatı yatayla 53° açı yapacak şekilde çeken çocuk 10 N'luk kuvvet uyguluyor (sin53° = 0,8; cos53° = 0,6). Başka bir halatta bileşenleri 9 N (yatay) ve 12 N (düşey) olan bir kuvvet var.</p>`,[
 B("10 N'luk kuvvetin yatay bileşenini bulunuz.",5,"Fx = 10 · 0,6 = 6 N.","Bağıntı","6 N"),
 B("10 N'luk kuvvetin düşey bileşenini bulunuz.",5,"Fy = 10 · 0,8 = 8 N.","Bağıntı","8 N"),
 B("Bileşenleri 9 N ve 12 N olan kuvvetin büyüklüğünü bulunuz.",6,"R² = 9² + 12² = 225 → R = 15 N.","Pisagor","15 N")]),
Q("9.2.5","Doğadaki temel kuvvetler",`<p>Olaylar: <b>1.</b> Çekirdekte protonların dağılmaması, <b>2.</b> Gelgit olayı (Ay'ın okyanusları çekmesi), <b>3.</b> Lastiklerin yola tutunması, <b>4.</b> Güneş'te kaynaşma, <b>5.</b> Karbon-14'ün bozunması.</p>`,[
 B("Her olayda etkili olan temel kuvveti yazınız.",10,"1: güçlü nükleer; 2: kütle çekim; 3: elektromanyetik; 4: güçlü nükleer; 5: zayıf nükleer.","1","2","3","4","5"),
 B("Kütle çekimin gezegenler ve yıldızlar gibi büyük ölçeklerde baskın olmasının nedenini yazınız.",6,"Yalnızca çekicidir, kütleler büyüdükçe etkisi artar ve birikir; büyük cisimlerde elektriksel yükler genelde nötr olduğu için elektromanyetik etkiler birbirini götürür.","Kütleyle artması","Yalnızca çekici / nötr cisimler")]),
Q("9.2.6","Hareketin temel kavramları",`<p>Bir koşucu düz pistte doğuya 60 m gidiyor, sonra geri dönerek batıya 40 m koşuyor. Toplam süre 20 s'dir.</p>`,[
 B("Koşucunun aldığı yolu bulunuz.",4,"60 + 40 = 100 m.","Toplama","100 m"),
 B("Yer değiştirmesinin büyüklüğünü ve yönünü bulunuz.",4,"60 − 40 = 20 m, doğuya.","Fark","20 m ve doğu yönü"),
 B("Ortalama sürati bulunuz.",4,"100 / 20 = 5 m/s.","Bağıntı","5 m/s"),
 B("Ortalama hızın büyüklüğünü bulunuz.",5,"20 / 20 = 1 m/s.","Bağıntı","1 m/s")]),
Q("9.2.6","Hareketin temel kavramları",`<p>Bir tren durgun halden başlayıp 0,5 m/s² sabit ivmeyle 40 s hızlanıyor. Ardından 20 m/s hızla giderken frene basıp 10 s içinde duruyor.</p>`,[
 B("Trenin 40 s sonundaki hızını bulunuz.",5,"v = a·t = 0,5 · 40 = 20 m/s.","Bağıntı","20 m/s"),
 B("Hızlanırken aldığı yolu bulunuz.",5,"Ortalama hız 10 m/s → yol = 10 · 40 = 400 m (veya ½·a·t² = 400 m).","Yöntem","400 m"),
 B("Frenleme sırasındaki ivmeyi bulunuz.",5,"a = (0 − 20)/10 = −2 m/s².","Bağıntı","−2 m/s²"),
 B("Frenleme sırasında aldığı yolu bulunuz.",4,"Ortalama hız 10 m/s → 10 · 10 = 100 m.","Ortalama hız","100 m")])
]);
PB(4,"Fizik Kulübü Gözlemleri","Skaler-vektörel, kuvvetler ve hareket","Kulüp üyeleri bu kez spor ve ulaşım örneklerini fizik gözüyle inceliyor.",[
Q("9.2.2","Skaler ve vektörel nicelikler",`<p>Kulüp panosunda sekiz nicelik yazılıdır: yol, yer değiştirme, sürat, hız, zaman, ağırlık, hacim, kuvvet.</p>`,[
 B("Her niceliği skaler ya da vektörel olarak sınıflandırınız.",16,"Skaler: yol, sürat, zaman, hacim. Vektörel: yer değiştirme, hız, ağırlık, kuvvet.","Yol: skaler","Yer değiştirme: vektörel","Sürat: skaler","Hız: vektörel","Zaman: skaler","Ağırlık: vektörel","Hacim: skaler","Kuvvet: vektörel"),
 B("Sürat ile hız arasındaki farkı yazınız.",4,"Sürat yalnızca büyüklüğü olan skaler niceliktir; hız büyüklük ve yönü olan vektörel niceliktir.","Sürat skalerdir","Hız vektöreldir, yönü vardır")]),
Q("9.2.3","Aynı doğrultudaki vektörler",`<p>Doğu (+) olmak üzere dört kayığın hızı: <b>K: +6 m/s</b>, <b>L: −6 m/s</b>, <b>M: +12 m/s</b>, <b>N: −3 m/s</b>.</p>${VG({c:10,r:5,t:"Hız vektörleri (1 kare = 3 m/s)",v:[{x:3,y:4.5,dx:2,dy:0,c:"#2A7F9E",l:"K"},{x:5,y:3.5,dx:-2,dy:0,c:"#C2603B",l:"L"},{x:2,y:2.5,dx:4,dy:0,c:"#2E7A52",l:"M"},{x:5,y:1.5,dx:-1,dy:0,c:"#7A5BA8",l:"N"}]})}`,[
 B("Büyüklükleri eşit, yönleri zıt olan vektörleri belirtiniz.",5,"K ve L.","K ve L","Gerekçe"),
 B("M vektörünü K cinsinden yazınız.",5,"M = 2K.","Oran 2","Aynı yön"),
 B("N vektörünü K cinsinden yazınız.",5,"N = −(1/2)K.","Oran 1/2","Zıt yön için eksi"),
 B("K ve M vektörlerinin toplamını bulunuz.",5,"K + M = 18 m/s, doğuya.","18 m/s","Yön")]),
Q("9.2.5","Doğadaki temel kuvvetler",`<p>Olaylar: <b>1.</b> Gezegenlerin Güneş çevresinde kalması, <b>2.</b> Toner tozunun yüklü tambura yapışması, <b>3.</b> Çekirdekte proton ve nötronların bir arada durması, <b>4.</b> Trityumun bozunması, <b>5.</b> Yağmur damlasının yere düşmesi.</p>`,[
 B("Her olayda etkili olan temel kuvveti yazınız.",10,"1: kütle çekim; 2: elektromanyetik; 3: güçlü nükleer; 4: zayıf nükleer; 5: kütle çekim.","1","2","3","4","5"),
 B("Etki menzili sonsuz olan temel kuvvetleri yazınız.",5,"Elektromanyetik ve kütle çekim.","Elektromanyetik","Kütle çekim"),
 B("Dört temel kuvvet arasında en zayıf olanı yazınız.",5,"Kütle çekim kuvveti.","Doğru kuvvet","Gerekçe / karşılaştırma")]),
Q("9.2.6","Hareketin temel kavramları",`<p>Bir sürücü doğuya 3 km, ardından kuzeye 4 km gidiyor. Toplam süre 0,5 saattir.</p>`,[
 B("Aldığı yolu bulunuz.",5,"3 + 4 = 7 km.","Toplama","7 km"),
 B("Yer değiştirmesinin büyüklüğünü bulunuz.",5,"R² = 3² + 4² = 25 → R = 5 km.","Pisagor","5 km"),
 B("Ortalama sürati bulunuz.",5,"7 / 0,5 = 14 km/h.","Bağıntı","14 km/h"),
 B("Ortalama hızın büyüklüğünü bulunuz.",5,"5 / 0,5 = 10 km/h.","Bağıntı","10 km/h")]),
Q("9.2.6","Hareketin temel kavramları",`<p>Bir araç 5 m/s hızla giderken sabit 3 m/s² ivmeyle 4 s hızlanıyor.</p>`,[
 B("4 s sonunda hızını bulunuz.",5,"v = 5 + 3·4 = 17 m/s.","Bağıntı","17 m/s"),
 B("Bu sürede aldığı yolu bulunuz.",5,"Ortalama hız (5 + 17)/2 = 11 m/s; yol = 44 m.","Ortalama hız","44 m"),
 B("Bu süredeki ortalama hızın büyüklüğünü bulunuz.",5,"44 / 4 = 11 m/s.","Bağıntı","11 m/s"),
 B("Hız–zaman grafiğinde eğimin fiziksel anlamını yazınız.",5,"Eğim ivmeyi verir (Δv/Δt).","İvme","Bağıntı / birim")])
]);
})();
