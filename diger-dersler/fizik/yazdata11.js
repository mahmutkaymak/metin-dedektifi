(function(){"use strict";
const {BT}=window.YZH;
const LST=[];const CFG={ders:"FİZİK",kisa:"Fizik",sinif:11,kod:"FİZ.11",sure:40};
(window.YZSET=window.YZSET||[]).push({cfg:CFG,list:LST});
const sum=a=>a.reduce((x,y)=>x+y.p,0);
const KR=(p,...l)=>{const n=l.length,b=Math.floor(p/n);return l.map((t,i)=>[t,i<n-1?b:p-b*(n-1)])};
const dist=(t,n)=>Array.from({length:n},(_,i)=>Math.floor(t/n)+(i<t%n?1:0));const pts=n=>dist(100,n);
const RENK=["#2A7F9E","#7A5BA8","#2E7A52","#C2603B","#B8860B"];
const Q=(k,b,c,s)=>[k,b,c,s];
const PUSH=(i,baslik,tema,giris,qs)=>{const P=pts(qs.length);
 const q=qs.map((x,j)=>{const sp=dist(P[j],x[3].length);const a=x[3].map((t,m)=>({s:t[0],p:sp[m],kr:KR(sp[m],...t.slice(2)),o:t[1]}));return{k:"FİZ."+x[0],b:x[1],c:x[2],p:P[j],a}});
 q.forEach(x=>{if(sum(x.a)!==x.p)console.error("PUAN HATASI 11",baslik,x.k)});
 LST.push({id:"z11_"+i,no:i,baslik,tema,renk:RENK[i-1],giris,q})};
const VT=o=>{const W=300,H=190,L=38,R=14,T=o.t?28:12,Bm=30,[x0,x1]=o.xr,[y0,y1]=o.yr,sx=x=>L+(x-x0)/(x1-x0)*(W-L-R),sy=y=>T+(1-(y-y0)/(y1-y0))*(H-T-Bm);
 let s=o.t?TX(W/2,15,o.t,12.5,800):"";
 for(let x=x0;x<=x1+1e-9;x+=o.sx){s+=`<path d="M${sx(x)} ${T}V${H-Bm}" stroke="var(--cizgi)" stroke-width=".8"/>`+TX(sx(x),H-Bm+13,String(Math.round(x*100)/100),9.5,700,"middle","var(--soluk)")}
 for(let y=y0;y<=y1+1e-9;y+=o.sy){s+=`<path d="M${L} ${sy(y)}H${W-R}" stroke="var(--cizgi)" stroke-width=".8"/>`+TX(L-4,sy(y)+3,String(Math.round(y*100)/100),9.5,700,"end","var(--soluk)")}
 s+=`<path d="M${L} ${sy(Math.max(y0,0))}H${W-R}M${L} ${H-Bm}V${T}" stroke="var(--murekkep)" stroke-width="1.4" fill="none"/>`+TX(W-R,H-5,o.xn||"t (s)",10,800,"end")+TX(4,T+4,o.yn||"v (m/s)",10,800,"start");
 o.L.forEach(l=>{s+=`<path d="M${l.p.map(q=>sx(q[0])+" "+sy(q[1])).join("L")}" fill="none" stroke="${l.c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;if(l.l){const e=l.p[l.p.length-1];s+=TX(sx(e[0])-4,sy(e[1])+(l.dy||-6),l.l,11,800,"end",l.c)}});
 return `<div class="hrk">${FSV(W,H,o.t||"Grafik",s)}</div>`};
const VTG=(t,p,xr,yr,sx,sy,yn,xn)=>VT({t,xr,yr,sx,sy,xn:xn||"t (s)",yn:yn||"v (m/s)",L:[{p,c:"#2A7F9E"}]});
const G="<p><i>Hava direnci ihmal edilecektir. g = 10 m/s² alınız.</i></p>";
PUSH(1,"Düşenler ve Atılanlar","Serbest düşme ve iki boyutta sabit ivmeli hareket","Fizik kulübü, havası boşaltılmış tüplerde ve açık alanda cisimlerin hareketini inceliyor.",[
Q("11.1.1","Serbest düşmede ivme",`${G}<p>Havası boşaltılmış 20 m yüksekliğindeki bir tüpte çelik bilye, tahta top ve tüy aynı anda bırakılmıştır. Üçü de 2 s sonra zemine ulaşmıştır.</p>`,[
 ["Cisimlerin ivmesini bulunuz (h = ½at²).","a = 2h/t² = 2·20/4 = 10 m/s²","Formülü doğru kullanır","Sonucu birimiyle yazar"],
 ["Kütle farkının düşme süresine etkisini açıklayınız.","Havasız ortamda tüm cisimler aynı ivmeyle düşer; kütle düşme süresini etkilemez.","Kütlenin etkisiz olduğunu belirtir","Havasız ortam/ivme eşitliğiyle gerekçelendirir"]]),
Q("11.1.1","Ay'da düşme",`<p>Ay yüzeyinde 3,2 m yükseklikten serbest bırakılan çekiç 2 s'de yere ulaşıyor.</p>`,[
 ["Ay'daki yerçekimi ivmesini bulunuz.","a = 2h/t² = 2·3,2/4 = 1,6 m/s²","İşlemi doğru yapar","Sonuç doğru"],
 ["Aynı cisim 3,2 m yükseklikten Dünya'da (g = 10 m/s², havasız) kaç saniyede düşer?","t = √(2h/g) = √(0,64) = 0,8 s","Formülü uygular","Sonuç ve Ay ile karşılaştırma"]]),
Q("11.1.2","Veriyle serbest düşme",`<p>Serbest düşen bir cismin hızı zamanla ölçülmüştür.</p>${BT(["t (s)","0","1","2","3"],[["v (m/s)","0","10","20","30"]])}`,[
 ["Verilerden ivmeyi bulunuz ve hareketin türünü belirtiniz.","a = Δv/Δt = 10 m/s²; sabit ivmeli (düzgün hızlanan) harekettir.","İvme hesabı","Hareket türü"],
 ["İlk 3 saniyede cismin aldığı yolu bulunuz.","x = ½at² = ½·10·9 = 45 m (v–t grafiğinin altındaki alan)","Yöntem","Sonuç"]]),
Q("11.1.2","Binadan bırakılan cisim",`${G}<p>Bir binanın çatısından bırakılan taş 5 s sonra yere çarpıyor.</p>`,[
 ["Binanın yüksekliğini bulunuz.","h = ½gt² = ½·10·25 = 125 m","Formül","Sonuç"],
 ["Taşın yere çarpma hızını bulunuz.","v = gt = 10·5 = 50 m/s","Formül","Sonuç"]]),
Q("11.1.3","Yatay atış",`${G}<p>45 m yüksekliğindeki bir kayalıktan bir taş, yatay doğrultuda 40 m/s hızla atılıyor.</p>`,[
 ["Taşın havada kalma süresini ve yatay menzilini bulunuz.","Düşey: h=½gt² → t = 3 s; menzil x = v₀t = 40·3 = 120 m","Süre","Menzil"],
 ["Yere çarpmadan hemen önce taşın hız bileşenlerini ve hızın büyüklüğünü bulunuz.","vx = 40 m/s, vy = gt = 30 m/s; v = √(40²+30²) = 50 m/s","Bileşenler","Bileşke hız"]]),
Q("11.1.3","Eğik atış",`${G}<p>Bir top yerden 50 m/s hızla yatayla 53° açı yaparak atılıyor (sin53° = 0,8; cos53° = 0,6).</p>`,[
 ["Başlangıç hızının yatay ve düşey bileşenlerini bulunuz.","vx = 50·0,6 = 30 m/s; vy = 50·0,8 = 40 m/s","Yatay bileşen","Düşey bileşen"],
 ["Topun çıkabileceği maksimum yüksekliği ve havada kalma süresini bulunuz.","Çıkış süresi 4 s → hmax = 40²/(2·10) = 80 m; uçuş süresi 8 s","Maksimum yükseklik","Uçuş süresi"]])]);

PUSH(2,"Kuvvet ve Hareket Atölyesi","Newton'un hareket yasaları ve serbest cisim diyagramları","Bir mühendislik atölyesinde araçlar, asansörler ve makaralar Newton yasalarıyla çözümleniyor.",[
Q("11.1.4","Net kuvvet–ivme ilişkisi",`<p>Aynı kütleli bir araba, sürtünmesiz yatay yolda farklı net kuvvetlerle çekilmiştir.</p>${BT(["Net kuvvet (N)","10","20","30"],[["İvme (m/s²)","2","4","6"]])}`,[
 ["Tablodan net kuvvet ile ivme arasındaki ilişkiyi ve cismin kütlesini bulunuz.","İvme net kuvvetle doğru orantılıdır; m = F/a = 5 kg","Orantı ilişkisi","Kütle"],
 ["Net kuvvet 40 N olursa ivme kaç m/s² olur?","a = 40/5 = 8 m/s²","İşlem","Sonuç"]]),
Q("11.1.4","Kütle–ivme ilişkisi",`<p>Sabit 24 N net kuvvet farklı kütlelere uygulanıyor.</p>${BT(["Kütle (kg)","2","4","6"],[["İvme (m/s²)","12","6","4"]])}`,[
 ["Kütle ile ivme arasındaki ilişkiyi yazınız.","Net kuvvet sabitken ivme kütle ile ters orantılıdır (a = F/m).","İlişkiyi belirtir","Gerekçe/veri"],
 ["Kütle 8 kg olursa ivme kaç m/s² olur?","a = 24/8 = 3 m/s²","İşlem","Sonuç"]]),
Q("11.1.4","Eylemsizlik ve etki–tepki",`<p>(I) Hızla giden otobüs aniden fren yapınca ayakta duran yolcu öne doğru savruluyor. (II) Buz pateninde duran bir sporcu duvarı itince geriye doğru kayıyor.</p>`,[
 ["(I) durumunu Newton'un hangi yasasıyla açıklarsınız? Gerekçelendiriniz.","Eylemsizlik (1. yasa): yolcu hareket hâlini korumak ister, otobüs yavaşlarken yolcu önceki hızıyla gider.","Yasayı belirtir","Gerekçe"],
 ["(II) durumunu etki–tepki ilkesiyle açıklayınız. Etki ve tepki kuvvetleri neden birbirini dengelemez?","Sporcu duvarı iter, duvar da sporcuyu aynı büyüklükte zıt yönde iter; kuvvetler farklı cisimlere uygulandığı için dengelenmez.","Etki–tepki çifti","Farklı cisimlere etki"]]),
Q("11.1.5","Asansörde serbest cisim diyagramı",`${G}<p>Kütlesi 60 kg olan bir kişi asansörde tartı üzerinde duruyor. Tartı, kişiye uyguladığı tepki kuvvetini gösteriyor.</p>${BT(["Asansörün hareketi","Net kuvvetin yönü","Tartı okuması (N)"],[["Yukarı yönde 2 m/s² ivmeli","?","?"],["Sabit hızla","?","?"],["Aşağı yönde 2 m/s² ivmeli","?","?"]])}`,[
 ["Kişinin serbest cisim diyagramında etkiyen kuvvetleri adlandırınız.","Aşağı yönde ağırlık (mg = 600 N), yukarı yönde tartının normal kuvveti (N).","Ağırlık","Normal kuvvet"],
 ["Tabloyu tamamlayınız.","Yukarı ivmeli: net kuvvet yukarı, N = m(g+a) = 720 N; sabit hız: net kuvvet sıfır, N = 600 N; aşağı ivmeli: net kuvvet aşağı, N = m(g−a) = 480 N.","Net kuvvet yönleri","Tartı değerleri"]]),
Q("11.1.5","Sürtünmesiz eğik düzlem",`${G}<p>Sürtünmesiz 30° eğimli bir düzlemde 4 kg kütleli bir blok serbest bırakılıyor (sin30° = 0,5).</p>`,[
 ["Blok için serbest cisim diyagramı çizildiğinde hangi kuvvetler bulunur? Hareketi hangi kuvvet bileşeni sağlar?","Ağırlık (düşey aşağı) ve düzleme dik normal kuvvet; hareketi ağırlığın eğim boyunca bileşeni (mg sin30°) sağlar.","Kuvvetler","Hareketi sağlayan bileşen"],
 ["Bloğun ivmesini bulunuz.","a = g sin30° = 5 m/s²","Formül","Sonuç"]]),
Q("11.1.5","Makara sistemi",`${G}<p>Sürtünmesiz masa üzerinde 3 kg kütleli X bloğu, ipin ucuna bağlı 2 kg kütleli asılı Y bloğuyla hareket ediyor (ip ve makara ağırlıksız).</p>`,[
 ["Sistemin ivmesini bulunuz.","a = m_Y·g/(m_X+m_Y) = 20/5 = 4 m/s²","Net kuvvet/toplam kütle","Sonuç"],
 ["İpteki gerilme kuvvetini bulunuz.","T = m_X·a = 3·4 = 12 N","Yöntem","Sonuç"]])]);

PUSH(3,"Sürtünme ve Limit Hız","Statik–kinetik sürtünme, sürtünme modeli ve limit hız","Bir lojistik firmasının mühendisleri, kutuların sürüklenmesini ve paraşütlü düşüşü inceliyor.",[
Q("11.1.6","Statik ve kinetik sürtünme",`<p>Yatay zeminde duran bir kutuya uygulanan yatay kuvvet kademeli artırılmıştır: 10, 20, 30 N'da kutu hareket etmemiş; 40 N'da harekete geçmiştir. Hareket ederken kutuyu sabit hızla çekmek için 32 N yeterli olmuştur.</p>`,[
 ["10, 20 ve 30 N uygulandığında sürtünme kuvvetleri kaç N'dır? Neden?","Statik sürtünme uygulanan kuvvete eşittir: 10, 20, 30 N; çünkü kutu duruyor, net kuvvet sıfır.","Değerler","Gerekçe"],
 ["Kinetik sürtünme ile maksimum statik sürtünmeyi karşılaştırınız.","Kinetik 32 N, maksimum statik ≈ 40 N; kinetik sürtünme maksimum statikten küçüktür.","Değerler","Karşılaştırma"]]),
Q("11.1.6","Yüzey alanı ve sürtünme",`<p>Bir tuğla önce geniş yüzeyi, sonra dar yüzeyi üzerinde aynı zeminde sabit hızla çekiliyor. Her iki durumda da gereken kuvvet 20 N bulunuyor.</p>`,[
 ["Bu sonuç sürtünme kuvvetinin yüzey alanıyla ilişkisi hakkında ne söyler?","Kinetik sürtünme kuvveti, temas yüzey alanına bağlı değildir.","Sonucu belirtir","Veriye dayandırır"],
 ["Sürtünme kuvvetini hangi iki etken belirler?","Yüzeylerin cinsi (sürtünme katsayısı) ve normal kuvvet.","Yüzey cinsi","Normal kuvvet"]]),
Q("11.1.7","Sürtünme kuvvetinin modeli",`<p>Aynı zeminde farklı yüklenen bir kutu için ölçümler yapılmıştır.</p>${BT(["Normal kuvvet N (N)","10","20","30","40"],[["Kinetik sürtünme Fk (N)","3","6","9","12"]])}`,[
 ["Verilerden Fk ile N arasındaki bağıntıyı ve kinetik sürtünme katsayısını bulunuz.","Fk/N = 0,3 sabit; Fk = μk·N, μk = 0,3.","Orantı","Katsayı"],
 ["Bu zeminde 5 kg'lık kutuya 25 N yatay kuvvet uygulanırsa ivme ne olur? (g = 10 m/s²)","N = 50 N, Fk = 15 N; a = (25−15)/5 = 2 m/s²","Sürtünme kuvveti","İvme"]]),
Q("11.1.7","Sürtünmeli yatay yüzey",`${G}<p>10 kg'lık kutu için μs = 0,5 ve μk = 0,4'tür.</p>`,[
 ["Kutuya 40 N yatay kuvvet uygulanırsa kutu hareket eder mi? Sürtünme kuvveti kaç N'dır?","Maks. statik sürtünme = 0,5·100 = 50 N > 40 N; kutu hareket etmez, sürtünme 40 N.","Karşılaştırma","Değer"],
 ["Yatay kuvvet 60 N olursa ivme kaç m/s² olur?","Fk = 0,4·100 = 40 N; a = (60−40)/10 = 2 m/s²","Kinetik sürtünme","İvme"]]),
Q("11.1.8","Paraşütçünün hareketi",`<p>Bir paraşütçünün düşüşünde hız zamanla ölçülmüştür.</p>${BT(["t (s)","0","5","10","15","20"],[["v (m/s)","0","35","48","50","50"]])}`,[
 ["Paraşütçünün limit hızı kaç m/s'dir ve ne zaman ulaşılmıştır?","Limit hız 50 m/s; yaklaşık 15. saniyeden itibaren.","Değer","Zaman"],
 ["Hızın neden sabitlendiğini kuvvetlerle açıklayınız.","Hava direnci hızla artar ve ağırlığa eşitlenir; net kuvvet sıfır olur, ivme kalmaz.","Hava direnci–ağırlık dengesi","Net kuvvet sıfır"]]),
Q("11.1.8","Limit hızı etkileyen değişkenler",`<p>Aynı kâğıttan yapılan iki cisimden biri açık yaprak, diğeri sıkıştırılmış toptur; ikisi de aynı yükseklikten bırakılıyor. Top yere önce ulaşıyor.</p>`,[
 ["Bu gözleme göre yüzey alanının limit hıza etkisini yazınız.","Yüzey alanı büyüdükçe hava direnci artar, limit hız azalır.","Etki yönü","Hava direnci ile ilişki"],
 ["Kütlenin limit hıza etkisi için bir hipotez yazınız ve bunu nasıl test edeceğinizi belirtiniz.","Kütle arttıkça limit hız artar; aynı şekil/alanda farklı kütleli cisimlerle deney yapılır.","Hipotez","Test düzeneği"]])]);

PUSH(4,"Dönen Dünyalar","Düzgün çembersel hareket","Lunaparkın dönme dolabı, bir ipin ucundaki top ve virajdaki araç düzgün çembersel hareketi anlatıyor.",[
Q("11.1.9","Hız vektörü ve yörünge",`<p>İpin ucuna bağlı bir top yatay düzlemde düzgün çembersel hareket yapıyor. Bir an ip kopuyor.</p>`,[
 ["Top, ip koptuktan sonra nasıl bir yol izler? Neden?","Çembere teğet doğrultuda doğru çizgi boyunca gider; kuvvet kalmadığı için hızının yönünü korur (eylemsizlik).","Teğet yol","Gerekçe"],
 ["Çembersel harekette hız vektörü ve ivme vektörünün yönlerini belirtiniz.","Hız vektörü teğet doğrultuda, ivme merkeze doğrudur; hızın büyüklüğü sabit, yönü değişir.","Hız yönü","İvme yönü"]]),
Q("11.1.9","Periyot ve frekans",`<p>Bir dönme dolap 60 s'de 15 tur atıyor.</p>`,[
 ["Dolabın periyodunu ve frekansını bulunuz.","T = 60/15 = 4 s; f = 1/T = 0,25 Hz","Periyot","Frekans"],
 ["Periyot ile frekans arasındaki ilişkiyi yazınız.","f = 1/T; biri artarsa diğeri azalır.","Bağıntı","Yorum"]]),
Q("11.1.10","Çizgisel hız ve açısal hız",`<p>Yarıçapı 2 m olan bir çembersel yolda cisim periyodu 4 s olan düzgün çembersel hareket yapıyor (π = 3).</p>`,[
 ["Cismin çizgisel hızını bulunuz.","v = 2πr/T = 2·3·2/4 = 3 m/s","Formül","Sonuç"],
 ["Açısal hızını bulunuz.","ω = v/r = 1,5 rad/s (ω = 2π/T)","Formül","Sonuç"]]),
Q("11.1.10","Merkezcil ivme ve kuvvet",`<p>2 kg kütleli cisim, 2 m yarıçaplı çemberde 3 m/s hızla dönüyor.</p>`,[
 ["Merkezcil ivmesini bulunuz.","a = v²/r = 9/2 = 4,5 m/s²","Formül","Sonuç"],
 ["Cismi çember üzerinde tutan merkezcil kuvveti bulunuz.","F = ma = 2·4,5 = 9 N","Formül","Sonuç"]]),
Q("11.1.10","Yarıçap–ivme ilişkisi",`<p>Aynı hızla (6 m/s) dönen cisimlerin farklı yarıçaplardaki merkezcil ivmeleri ölçülmüştür.</p>${BT(["Yarıçap (m)","1","2","3","4"],[["İvme (m/s²)","36","18","12","9"]])}`,[
 ["Hız sabitken ivme ile yarıçap arasındaki ilişkiyi yazınız.","İvme yarıçapla ters orantılıdır (a = v²/r).","İlişki","Veri desteği"],
 ["Yarıçap 6 m olursa ivme ne olur?","a = 36/6 = 6 m/s²","İşlem","Sonuç"]]),
Q("11.1.10","Virajdaki araç",`<p>Bir araç yatay virajı sabit hızla dönüyor. Aracı virajda tutan kuvvet, tekerlekler ile yol arasındaki sürtünmedir.</p>`,[
 ["Araç hızı iki katına çıkarsa gereken merkezcil kuvvet nasıl değişir?","F = mv²/r olduğundan 4 katına çıkar.","Bağıntı","Sonuç"],
 ["Buzlu yolda araç neden virajı alamaz ve savrulur?","Buzda sürtünme katsayısı küçüktür; gereken merkezcil kuvvet sağlanamaz, araç teğet doğrultuda gider.","Sürtünme azalması","Teğet savrulma"]])]);

PUSH(5,"Yüklerin Dünyası","Elektrik kuvveti ve elektrik alanı","Fizik laboratuvarında yüklü cisimler arasındaki kuvvetler ve elektrik alanlar inceleniyor.",[
Q("11.2.1","Coulomb kuvveti hesabı",`<p>k = 9·10⁹ N·m²/C². İki noktasal yük q₁ = 2 μC ve q₂ = 3 μC birbirinden 3 m uzaktadır (1 μC = 10⁻⁶ C).</p>`,[
 ["Yükler arasındaki elektriksel kuvvetin büyüklüğünü bulunuz.","F = k q₁q₂/r² = 9·10⁹·6·10⁻¹²/9 = 6·10⁻³ N","Formül","Sonuç"],
 ["Aralarındaki uzaklık iki katına çıkarılırsa kuvvet nasıl değişir?","Kuvvet r² ile ters orantılıdır; 4 kat azalır (1,5·10⁻³ N).","Ters kare ilişkisi","Sonuç"]]),
Q("11.2.1","Kuvvet–uzaklık verisi",`<p>İki yük arasındaki kuvvet farklı uzaklıklarda ölçülmüştür.</p>${BT(["r (m)","1","2","3"],[["F (mN)","36","9","4"]])}`,[
 ["Verilerden F ile r arasındaki ilişkiyi yazınız.","F, r²'ye ters orantılıdır (r iki katına çıkınca F dörtte birine iner).","İlişki","Veriyle gerekçe"],
 ["r = 6 m için kuvveti bulunuz.","F = 36/36 = 1 mN","İşlem","Sonuç"]]),
Q("11.2.1","Yük işareti ve kuvvet yönü",`<p>X yükü +, Y yükü − işaretlidir ve |q_X| ≠ |q_Y|'dir.</p>`,[
 ["X ve Y yükleri arasındaki kuvvetin türünü (çekme/itme) belirtiniz.","Zıt işaretli yükler birbirini çeker.","Türü","Gerekçe"],
 ["X'in Y'ye uyguladığı kuvvet ile Y'nin X'e uyguladığı kuvvetin büyüklüklerini karşılaştırınız.","Etki–tepki gereği büyüklükleri eşit, yönleri zıttır (yük büyüklükleri farklı olsa da).","Eşit büyüklük","Etki–tepki"]]),
Q("11.2.2","Elektrik alan hesabı",`<p>k = 9·10⁹ N·m²/C². Noktasal bir yük q = +4 μC'dır.</p>`,[
 ["Yükten 2 m uzaklıktaki noktada elektrik alanın büyüklüğünü ve yönünü bulunuz.","E = kq/r² = 9·10⁹·4·10⁻⁶/4 = 9·10³ N/C; yönü yükten dışarı doğrudur.","Büyüklük","Yön"],
 ["Bu noktaya 2 μC'luk pozitif bir deneme yükü konursa yüke etki eden kuvvet kaç N olur?","F = qE = 2·10⁻⁶·9·10³ = 1,8·10⁻² N","Formül","Sonuç"]]),
Q("11.2.2","Alan çizgileri",`<p>Pozitif ve negatif noktasal yüklerin elektrik alan çizgileri çizilmiştir. A noktası yüke 1 m, B noktası aynı yüke 2 m uzaktadır.</p>`,[
 ["Pozitif ve negatif yükün alan çizgilerinin yönlerini belirtiniz. Çizgilerin sıklığı neyi gösterir?","Pozitif yükten dışarı, negatif yüke doğru; çizgiler sıklaştıkça alan şiddeti artar.","Yönler","Sıklık yorumu"],
 ["A ve B noktalarındaki alan şiddetlerinin oranını (E_A/E_B) bulunuz.","E ∝ 1/r² olduğundan E_A/E_B = (2/1)² = 4","Bağıntı","Oran"]]),
Q("11.2.2","Alanın sıfır olduğu nokta",`<p>Aralarında 3 m uzaklık bulunan +4q ve +q yüklerinin oluşturduğu alanı inceleyen bir öğrenci, alanın sıfır olduğu noktayı arıyor.</p>`,[
 ["Alanın sıfır olduğu noktanın neden iki yükün arasında olması gerekir?","Aynı işaretli yükler aralarında zıt yönlü alan oluşturur; ancak aradaki bir noktada alanlar birbirini sıfırlayabilir.","Zıt yönlü alan","Aralarında olma"],
 ["Bu noktanın +4q yüküne uzaklığını bulunuz.","k·4q/x² = k·q/(3−x)² → 2(3−x) = x → x = 2 m","Denklem","Sonuç"]])]);
})();
