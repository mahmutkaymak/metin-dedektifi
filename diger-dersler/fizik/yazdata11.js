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
/* yatay atış */
const FYAT=(h,v0)=>`<div class="hrk">${FSV(300,190,"Yatay atış",`<rect x="10" y="40" width="70" height="120" fill="#cdbba0" stroke="var(--murekkep)"/><path d="M0 160H300" stroke="var(--murekkep)" stroke-width="1.6"/><path d="M80 40Q200 40 250 160" fill="none" stroke="#2A7F9E" stroke-width="2.6" stroke-dasharray="5 4"/><circle cx="80" cy="40" r="6" fill="#D8452B"/>`+TX(100,30,"v₀ = "+v0,11,800,"start")+TX(30,102,"h = "+h,11,800,"middle")+`<path d="M46 44V156" stroke="var(--soluk)" stroke-width="1" marker-end="none"/>`+TX(165,178,"x = ?",11,800)+`<path d="M80 168H250" stroke="var(--soluk)" stroke-width="1"/>`)}</div>`;
/* eğik atış */
const FEGIK=(v0,a)=>`<div class="hrk">${FSV(300,180,"Eğik atış",`<path d="M10 150H290" stroke="var(--murekkep)" stroke-width="1.6"/><path d="M30 150Q150 -30 270 150" fill="none" stroke="#2A7F9E" stroke-width="2.6" stroke-dasharray="5 4"/><circle cx="30" cy="150" r="5" fill="#D8452B"/><path d="M30 150L74 110" stroke="#D8452B" stroke-width="2.4"/><path d="M52 150a22 22 0 0 0-8-12" fill="none" stroke="var(--murekkep)"/>`+TX(84,114,"v₀ = "+v0,11,800,"start")+TX(66,146,a,11,800,"start")+TX(150,42,"H",11,800)+`<path d="M150 150V46" stroke="var(--soluk)" stroke-dasharray="3 3"/>`+TX(150,168,"Menzil = ?",11,800))}</div>`;
/* eğik düzlem */
const FRAMPA=(h,L)=>`<div class="hrk">${FSV(300,170,"Eğik düzlem",`<path d="M40 140H260L40 40Z" fill="#e6dfd0" stroke="var(--murekkep)" stroke-width="1.6"/><rect x="48" y="38" width="20" height="14" fill="#D8452B" transform="rotate(37 58 45)" stroke="var(--murekkep)"/>`+TX(26,92,"h = "+h,11,800,"end")+(L?TX(168,76,"L = "+L,11,800,"start"):"")+`<path d="M40 40V140" stroke="var(--soluk)" stroke-dasharray="3 3"/>`)}</div>`;
window.YZZ11={PUSH,Q,BT,VT,VTG,FYAT,FEGIK,FRAMPA,F:{}};
})();
(function(){"use strict";const {Q,BT,VTG,FYAT,FEGIK,FRAMPA,F}=window.YZZ11;
const G="<p><i>Hava direnci ihmal edilecektir. g = 10 m/s² alınız.</i></p>";
/* 11.1.4.3 serbest düşme (3) */
F.A43=[
Q("11.1.4.3","Binadan serbest bırakılan cisim",`<p>Bir binanın çatısından 45 m yükseklikten K cismi ilk hızsız serbest bırakılıyor.</p>${G}`,[
 ["K cisminin yere düşme süresini hesaplayınız.","h = ½gt² → 45 = 5t² → t = 3 s.","h = ½gt² bağıntısını kullanma","Süreyi doğru hesaplama (3 s)"],
 ["K cisminin yere çarpma hızının büyüklüğünü hesaplayınız.","v = gt = 10·3 = 30 m/s.","v = gt bağıntısını kullanma","Sonucu doğru bulma (30 m/s)"]]),
Q("11.1.4.3","Hız-zaman verisi",`<p>Serbest düşen bir cismin hızı bazı anlarda ölçülmüş ve grafiğe aktarılmıştır.</p>${VTG("Serbest düşen cismin hız-zaman grafiği",[[0,0],[1,10],[2,20],[3,30]],[0,3],[0,30],1,10)}`,[
 ["Grafikten cismin ivmesini hesaplayınız ve ivmenin yönünü yazınız.","a = Δv/Δt = 30/3 = 10 m/s²; yönü düşey aşağıdır (yer çekimi yönü).","İvmeyi doğru hesaplama (10 m/s²)","Yönü doğru yazma"],
 ["İlk 3 saniyede cismin aldığı yolu grafiğin altındaki alandan bulunuz.","Alan = ½·3·30 = 45 m.","Alan yöntemini kullanma","Sonucu doğru bulma (45 m)"]]),
Q("11.1.4.3","Kütle ve düşme",`<p>Kütleleri 1 kg ve 4 kg olan K ve L cisimleri aynı yükseklikten (20 m) aynı anda serbest bırakılıyor.</p>${G}`,[
 ["K ve L cisimlerinden hangisinin yere önce çarpacağını nedeniyle yazınız.","İkisi aynı anda çarpar; hava direnci yokken tüm cisimler aynı ivmeyle (g) düşer, süre kütleye bağlı değildir.","Aynı anda çarpma","Gerekçe: ivmenin kütleden bağımsız olması"],
 ["Cisimlerin düşme süresini ve yere çarpma hızını hesaplayınız.","t = √(2h/g) = √4 = 2 s; v = gt = 20 m/s.","Süreyi doğru bulma (2 s)","Hızı doğru bulma (20 m/s)"]])
];
/* 11.1.4.4 hava direnci (3) */
F.A44=[
Q("11.1.4.4","Paraşütçünün hareketi",`<p>Bir paraşütçünün hız-zaman grafiği verilmiştir. Paraşüt 6. saniyede açılmıştır.</p>${VTG("Paraşütçünün hız-zaman grafiği",[[0,0],[2,18],[4,30],[6,36],[7,20],[8,10],[10,10]],[0,10],[0,40],2,10)}`,[
 ["Paraşütçü 8–10 saniye arasında hangi hareketi yapmaktadır? Cisme etki eden net kuvveti belirterek yazınız.","Sabit hızlı harekete yakın; hız sabit olduğundan net kuvvet sıfırdır, hava direnci ağırlığa eşittir.","Sabit hız (limit hız)","Net kuvvetin sıfır olması"],
 ["Paraşüt açılınca hızın azalmasının nedenini hava direnci kuvvetiyle açıklayınız.","Paraşüt yüzey alanını artırır; hava direnci kuvveti ağırlıktan büyük olur, net kuvvet yukarı yönlü olur ve cisim yavaşlar.","Yüzey alanı artışını belirtme","Direncin ağırlıktan büyük olduğunu belirtme"]]),
Q("11.1.4.4","Hava direncini etkileyen değişkenler",`<p>Aynı yoğunluktaki hava ortamında üç cisme etki eden hava direnci kuvveti ölçülmüştür.</p>${BT(["Cisim","Yüzey alanı (m²)","Hız (m/s)","Hava direnci (N)"],[["A","1","10","5"],["B","2","10","10"],["C","1","20","20"]])}`,[
 ["Tabloya göre hava direnci kuvvetinin yüzey alanıyla ilişkisini yazınız.","Hız sabitken yüzey alanı 2 katına çıkınca direnç 2 katına çıkar; direnç yüzey alanıyla doğru orantılıdır.","A ve B’yi karşılaştırma","Doğru orantı sonucunu yazma"],
 ["Hava direnci kuvvetinin hızla ilişkisini yazınız.","Yüzey alanı sabitken hız 2 katına çıkınca direnç 4 katına çıkar; direnç hızın karesiyle orantılıdır.","A ve C’yi karşılaştırma","Kare ile orantıyı belirtme"]]),
Q("11.1.4.4","Kâğıtların düşmesi",`<p>Aynı kâğıt biri açık, diğeri buruşturulmuş hâlde aynı yükseklikten bırakılıyor.</p>`,[
 ["Hangi kâğıt yere önce düşer? Hava direncine dayanarak açıklayınız.","Buruşturulmuş kâğıt; yüzey alanı küçük olduğundan hava direnci daha azdır, daha büyük net kuvvetle hızlanır.","Buruşturulmuş kâğıdı belirtme","Direnç-yüzey alanı gerekçesi"],
 ["Düşen bir cisim limit hıza ulaştığında cisme etki eden kuvvetlerin durumunu yazınız.","Hava direnci ağırlığa eşit olur, net kuvvet ve ivme sıfırdır; cisim sabit hızla düşer.","Kuvvetlerin eşitliği","İvmenin sıfır olması"]])
];
/* 11.1.4.6 düşey ilk hızlı (3) */
F.A46=[
Q("11.1.4.6","Yukarı atış",`<p>Yerden düşey yukarı 30 m/s hızla bir top atılıyor.</p>${G}`,[
 ["Topun maksimum yüksekliğe çıkma süresini ve bu yüksekliği hesaplayınız.","Çıkış süresi t = v₀/g = 3 s; H = v₀²/2g = 900/20 = 45 m.","Çıkış süresi (3 s)","Maksimum yükseklik (45 m)"],
 ["Topun atıldığı yere dönme süresini ve dönüş hızının büyüklüğünü yazınız.","Toplam süre 2·3 = 6 s; dönüşte hızın büyüklüğü 30 m/s’dir (yönü aşağı).","Toplam süre (6 s)","Hız büyüklüğü ve yön"]]),
Q("11.1.4.6","Aşağı atış",`<p>75 m yükseklikteki bir platformdan düşey aşağı 10 m/s hızla bir cisim atılıyor.</p>${G}`,[
 ["Cismin yere düşme süresini hesaplayınız.","h = v₀t + ½gt² → 75 = 10t + 5t² → t² + 2t − 15 = 0 → t = 3 s.","Bağıntıyı yazma","Süreyi doğru bulma (3 s)"],
 ["Cismin yere çarpma hızının büyüklüğünü hesaplayınız.","v = v₀ + gt = 10 + 30 = 40 m/s.","v = v₀ + gt bağıntısı","Sonucu doğru bulma (40 m/s)"]]),
Q("11.1.4.6","Yükselen balon",`<p>Yerden 40 m yüksekte, 10 m/s hızla yukarı yükselen bir balondan bir cisim serbest bırakılıyor.</p>${G}`,[
 ["Cismin yere çarpma süresini hesaplayınız. (İpucu: cismin ilk hızı balonunki kadardır.)","Yukarı yön pozitif: −40 = 10t − 5t² → t² − 2t − 8 = 0 → t = 4 s.","İlk hızın 10 m/s yukarı alınması","Süreyi doğru bulma (4 s)"],
 ["Cismin yere çarpma hızının büyüklüğünü ve yönünü yazınız.","v = 10 − 10·4 = −30 m/s; büyüklük 30 m/s, yön aşağı.","Hızı doğru bulma (30 m/s)","Yönü aşağı olarak yazma"]])
];
/* 11.1.5.2 iki boyutta (3) */
F.A52=[
Q("11.1.5.2","Yatay atış",`<p>45 m yüksekliğindeki bir uçurumun kenarından bir taş yatay doğrultuda 20 m/s hızla atılıyor.</p>${FYAT("45 m","20 m/s")}${G}`,[
 ["Taşın havada kalma süresini hesaplayınız.","Düşeyde: 45 = ½·10·t² → t = 3 s.","Düşey hareketi serbest düşme olarak ele alma","Süreyi doğru bulma (3 s)"],
 ["Taşın yere çarptığı noktanın uçurumun dibine yatay uzaklığını hesaplayınız.","x = v₀·t = 20·3 = 60 m.","Yatay hızın sabit olduğunu belirtme","Sonucu doğru bulma (60 m)"]]),
Q("11.1.5.2","Eğik atış",`<p>Yatayla 37° açı yapacak şekilde 50 m/s hızla bir top atılıyor.</p>${FEGIK("50 m/s","37°")}<p>(sin 37° = 0,6; cos 37° = 0,8; g = 10 m/s²; hava direnci ihmal)</p>`,[
 ["Topun havada kalma süresini ve ulaştığı maksimum yüksekliği hesaplayınız.","v₀y = 50·0,6 = 30 m/s; çıkış süresi 3 s, havada kalma 6 s; H = 30²/20 = 45 m.","Hız bileşenlerini bulma","Süre (6 s) ve H (45 m)"],
 ["Topun menzilini hesaplayınız.","v₀x = 50·0,8 = 40 m/s; menzil = 40·6 = 240 m.","Yatay bileşeni bulma","Menzili doğru bulma (240 m)"]]),
Q("11.1.5.2","Yatay atış (yükseklik 80 m)",`<p>80 m yükseklikte yatay uçan bir yardım uçağından bırakılan paket, yere uçağın hızıyla yatay hareketini sürdürerek düşüyor. Uçağın hızı 30 m/s’dir.</p>${FYAT("80 m","30 m/s")}${G}`,[
 ["Paketin yere düşme süresini ve yere çarptığı andaki düşey hızını bulunuz.","80 = 5t² → t = 4 s; v_y = g·t = 40 m/s.","Süreyi doğru bulma (4 s)","Düşey hızı doğru bulma (40 m/s)"],
 ["Paketin bırakıldığı noktadan yatayda ne kadar ilerledikten sonra yere düştüğünü hesaplayınız.","x = 30·4 = 120 m.","x = v·t bağıntısı","Sonucu doğru bulma (120 m)"]])
];
})();
(function(){"use strict";const {Q,BT,VTG,FRAMPA,F}=window.YZZ11;
/* 11.1.6.1 iş-enerji (2) */
F.A61=[
Q("11.1.6.1","İş ve kinetik enerji",`<p>Sürtünmesiz yatay bir zeminde durmakta olan 4 kg kütleli bir cisme yatay doğrultuda 25 N’luk sabit kuvvet uygulanıyor ve cisim 8 m yol alıyor.</p>`,[
 ["Kuvvetin cisim üzerinde yaptığı işi hesaplayınız.","W = F·x = 25·8 = 200 J.","W = F·x bağıntısı","Sonucu doğru bulma (200 J)"],
 ["Cismin 8 m sonunda sahip olduğu hızı iş-kinetik enerji ilişkisiyle bulunuz.","W = ΔEk → 200 = ½·4·v² → v² = 100 → v = 10 m/s.","İş-enerji ilişkisini kurma","Hızı doğru bulma (10 m/s)"]]),
Q("11.1.6.1","Cismi yukarı kaldırma",`<p>5 kg kütleli bir cisim, sabit hızla 2 m yüksekliğe kaldırılıyor. (g = 10 m/s²)</p>`,[
 ["Kaldırma kuvvetinin yaptığı işi ve yer çekimi kuvvetinin yaptığı işi hesaplayınız.","Kuvvet mg = 50 N; W_kaldırma = 50·2 = +100 J; W_ağırlık = −100 J.","Kaldırma işini bulma (100 J)","Ağırlığın işini ve işaretini bulma (−100 J)"],
 ["Cisme etki eden net işin neden sıfır olduğunu iş-enerji ilişkisiyle açıklayınız.","Hız sabit olduğundan kinetik enerji değişmez; ΔEk = 0 olduğundan net iş sıfırdır.","Hızın sabit/ΔEk = 0 olması","Net iş = ΔEk ilişkisi"]])
];
/* 11.1.6.2 mekanik enerji korunumu (2) */
F.A62=[
Q("11.1.6.2","Sürtünmesiz yoldan kayan cisim",`<p>Sürtünmesiz eğik düzlemin tepesinden (yerden 20 m yükseklikte) durmakta olan bir cisim serbest bırakılıyor.</p>${FRAMPA("20 m")}<p>(g = 10 m/s²)</p>`,[
 ["Cismin eğik düzlemin dibine ulaştığındaki hızının büyüklüğünü mekanik enerjinin korunumuyla bulunuz.","mgh = ½mv² → v = √(2gh) = √400 = 20 m/s.","Mekanik enerji korunumunu yazma","Hızı doğru bulma (20 m/s)"],
 ["Cisim tepeden 5 m aşağıdaki bir noktadan geçerken hızı kaç m/s’dir?","5 m inildiğinde Ep kaybı mg·5 = Ek kazancı → v = √(2·10·5) = 10 m/s.","Enerji dönüşümünü kurma","Hızı doğru bulma (10 m/s)"]]),
Q("11.1.6.2","Sarkaç",`<p>2 kg kütleli bir sarkaç, en alçak noktasından 1,25 m yükseklikteki konumdan serbest bırakılıyor. Sürtünmeler ihmal edilmektedir. (g = 10 m/s²)</p>`,[
 ["Sarkacın en alçak noktadaki hızını hesaplayınız.","mgh = ½mv² → v = √(2·10·1,25) = 5 m/s.","Enerji korunumunu kullanma","Hızı doğru bulma (5 m/s)"],
 ["Sarkacın en alçak noktasındaki kinetik ve potansiyel enerjisini yazınız.","Ek = ½·2·25 = 25 J; Ep = 0 (en alçak nokta referans); toplam mekanik enerji 25 J.","Ek’yi doğru bulma (25 J)","Ep’nin sıfır olduğunu belirtme"]])
];
/* 11.1.6.3 sürtünmeli enerji (2) */
F.A63=[
Q("11.1.6.3","Yatayda durana kadar kayma",`<p>2 kg kütleli bir cisim, sürtünmeli yatay bir yüzeyde 10 m/s hızla harekete başlıyor ve 20 m yol alıp duruyor. (g = 10 m/s²)</p>`,[
 ["Cisme etki eden sürtünme kuvvetinin büyüklüğünü ve sürtünmenin yaptığı işi bulunuz.","Başlangıç Ek = ½·2·100 = 100 J; sürtünme işi −100 J; f·20 = 100 → f = 5 N.","Başlangıç kinetik enerjisini bulma","Sürtünme kuvvetini doğru bulma (5 N)"],
 ["Yüzeyle cisim arasındaki kinetik sürtünme katsayısını hesaplayınız; kaybolan enerjinin dönüşümünü yazınız.","N = mg = 20 N; μ = f/N = 5/20 = 0,25. Kaybolan enerji ısıya (ve yüzeyin ısınmasına) dönüşür.","μ = 0,25’i bulma","Enerjinin ısıya dönüştüğünü belirtme"]]),
Q("11.1.6.3","Sürtünmeli eğik düzlem",`<p>4 kg kütleli bir cisim, 5 m yükseklikteki 10 m uzunluğundaki eğik düzlemin tepesinden bırakılıyor. Sürtünme nedeniyle düzlemin dibine 8 m/s hızla ulaşıyor. (g = 10 m/s²)</p>${FRAMPA("5 m","10 m")}`,[
 ["Cismin tepedeki potansiyel enerjisini ve düzlemin dibindeki kinetik enerjisini hesaplayınız.","Ep = 4·10·5 = 200 J; Ek = ½·4·64 = 128 J.","Ep’yi doğru bulma (200 J)","Ek’yi doğru bulma (128 J)"],
 ["Isıya dönüşen enerjiyi ve sürtünme kuvvetinin büyüklüğünü bulunuz.","Kayıp = 200 − 128 = 72 J; f·10 = 72 → f = 7,2 N.","Isıya dönüşen enerji (72 J)","Sürtünme kuvveti (7,2 N)"]])
];
/* 11.1.7.1 itme ve momentum (2) */
F.A71=[
Q("11.1.7.1","Duvara çarpan top",`<p>0,5 kg kütleli bir top, 20 m/s hızla düşey bir duvara dik çarpıyor ve 10 m/s hızla geri dönüyor. Çarpışma 0,05 s sürüyor.</p>`,[
 ["Topun momentum değişimini ve duvarın topa uyguladığı itmeyi hesaplayınız. (Çarpma yönünü pozitif alınız.)","p₁ = 0,5·20 = 10; p₂ = −0,5·10 = −5; Δp = −5 − 10 = −15 kg·m/s; itme = 15 N·s (geri yönde).","Momentumları doğru yazma","Δp ve itmeyi doğru bulma (15)"],
 ["Duvarın topa uyguladığı ortalama kuvveti hesaplayınız.","F = İtme/Δt = 15/0,05 = 300 N.","İtme-kuvvet ilişkisi","Sonucu doğru bulma (300 N)"]]),
Q("11.1.7.1","Kuvvet-zaman grafiği",`<p>Sürtünmesiz yatay zeminde durmakta olan 4 kg kütleli bir cisme uygulanan yatay kuvvetin zamana göre değişimi grafikte verilmiştir.</p>${VTG("Kuvvet-zaman grafiği",[[0,0],[2,20],[4,20],[6,0]],[0,6],[0,20],2,10,"F (N)","t (s)")}`,[
 ["Grafikten cisme uygulanan itmeyi hesaplayınız.","İtme = grafik altındaki alan = ½·2·20 + 2·20 + ½·2·20 = 20 + 40 + 20 = 80 N·s.","Alanın itmeye eşit olduğunu belirtme","Sonucu doğru bulma (80 N·s)"],
 ["Cismin 6 s sonundaki hızını hesaplayınız.","İtme = Δp → 80 = 4·v → v = 20 m/s.","İtme-momentum ilişkisi","Hızı doğru bulma (20 m/s)"]])
];
})();

/* ---- ek varyantlar (5 senaryo için) ---- */
(function(){"use strict";const {Q,BT,VTG,FYAT,FEGIK,FRAMPA,F}=window.YZZ11;
const G="<p><i>Hava direnci ihmal edilecektir. g = 10 m/s² alınız.</i></p>";
F.A43.push(
Q("11.1.4.3","Kuyuya bırakılan taş",`<p>Bir kuyunun ağzından ilk hızsız bırakılan taş, 4 s sonra su yüzeyine çarpıyor.</p>${G}`,[
 ["Kuyunun derinliğini (su yüzeyine uzaklığı) hesaplayınız.","h = ½gt² = ½·10·16 = 80 m.","h = ½gt² bağıntısını kullanma","Sonucu doğru bulma (80 m)"],
 ["Taşın su yüzeyine çarpma hızının büyüklüğünü hesaplayınız.","v = gt = 10·4 = 40 m/s.","v = gt bağıntısını kullanma","Sonucu doğru bulma (40 m/s)"]]),
Q("11.1.4.3","Düşen cismin ilk anları",`<p>5 m yükseklikten serbest bırakılan bir cismin hareketi inceleniyor.</p>${G}`,[
 ["Cismin yere düşme süresini ve yere çarpma hızını hesaplayınız.","5 = ½·10·t² → t = 1 s; v = gt = 10 m/s.","Süreyi doğru bulma (1 s)","Hızı doğru bulma (10 m/s)"],
 ["Cismin ilk 0,5 saniyede aldığı yolu ve 0,5. saniyedeki hızını hesaplayınız.","h = ½·10·0,25 = 1,25 m; v = 10·0,5 = 5 m/s.","Yolu doğru bulma (1,25 m)","Hızı doğru bulma (5 m/s)"]]));
F.A44.push(
Q("11.1.4.4","Yağmur damlası ve limit hız",`<p>Çok yüksek bir bulutan düşmeye başlayan bir yağmur damlası, bir süre sonra sabit hızla düşmeye başlıyor.</p>`,[
 ["Damlanın hızı artarken ivmesinin nasıl değiştiğini hava direnci kuvvetiyle açıklayınız.","Hız arttıkça hava direnci artar; net kuvvet (ağırlık − direnç) azalır, dolayısıyla ivme azalır.","Hız–direnç ilişkisini belirtme","İvmenin azaldığını yazma"],
 ["Damla sabit hızla düşerken ağırlık ve hava direnci arasındaki ilişkiyi ve net kuvveti yazınız.","Hava direnci ağırlığa eşittir; net kuvvet ve ivme sıfırdır (limit hız).","Kuvvetlerin eşitliğini yazma","Net kuvvet = 0 sonucunu yazma"]]),
Q("11.1.4.4","Direnç ölçümleri (2)",`<p>Aynı hava ortamında üç cisme etki eden hava direnci kuvveti ölçülmüştür.</p>${BT(["Cisim","Yüzey alanı (m²)","Hız (m/s)","Hava direnci (N)"],[["A","1","10","4"],["B","3","10","12"],["C","1","30","36"]])}`,[
 ["Tabloya göre hava direncinin yüzey alanıyla ilişkisini yazınız.","A ve B karşılaştırılır: hız sabitken alan 3 katına çıkınca direnç 3 katına çıkar; doğru orantılıdır.","A ve B’yi karşılaştırma","Doğru orantıyı yazma"],
 ["Hava direncinin hızla ilişkisini yazınız.","A ve C karşılaştırılır: alan sabitken hız 3 katına çıkınca direnç 9 katına çıkar; hızın karesiyle orantılıdır.","A ve C’yi karşılaştırma","Kare ile orantıyı yazma"]]));
F.A46.push(
Q("11.1.4.6","Yukarı atılan taş",`<p>Yerden düşey yukarı 20 m/s hızla bir taş atılıyor.</p>${G}`,[
 ["Taşın çıkabileceği maksimum yüksekliği ve çıkış süresini hesaplayınız.","t = v₀/g = 2 s; H = v₀²/2g = 400/20 = 20 m.","Çıkış süresi (2 s)","Maksimum yükseklik (20 m)"],
 ["Taşın atıldıktan 1 s sonraki hızını ve yerden yüksekliğini bulunuz.","v = 20 − 10·1 = 10 m/s (yukarı); h = 20·1 − 5·1 = 15 m.","Hızı doğru bulma (10 m/s)","Yüksekliği doğru bulma (15 m)"]]),
Q("11.1.4.6","Çatıdan yukarı atış",`<p>Yerden 15 m yüksekteki bir çatıdan düşey yukarı 10 m/s hızla bir cisim atılıyor.</p>${G}`,[
 ["Cismin çıkabileceği maksimum yüksekliği (yerden) hesaplayınız.","Çıkış yüksekliği v₀²/2g = 100/20 = 5 m; yerden 15 + 5 = 20 m.","Çıkış yüksekliğini bulma (5 m)","Yerden yüksekliği bulma (20 m)"],
 ["Cismin yere çarpma süresini ve çarpma hızının büyüklüğünü bulunuz.","−15 = 10t − 5t² → t² − 2t − 3 = 0 → t = 3 s; v = 10 − 30 = −20 m/s (büyüklük 20 m/s, aşağı).","Süreyi doğru bulma (3 s)","Hızı doğru bulma (20 m/s)"]]));
F.A52.push(
Q("11.1.5.2","Yatay atış (20 m)",`<p>20 m yüksekliğindeki bir teras kenarından bir top yatay doğrultuda 15 m/s hızla atılıyor.</p>${FYAT("20 m","15 m/s")}${G}`,[
 ["Topun havada kalma süresini hesaplayınız.","20 = ½·10·t² → t = 2 s.","Düşey hareketi serbest düşme olarak ele alma","Süreyi doğru bulma (2 s)"],
 ["Topun yere çarptığı noktanın teras dibine yatay uzaklığını hesaplayınız.","x = v₀·t = 15·2 = 30 m.","Yatay hızın sabit olduğunu belirtme","Sonucu doğru bulma (30 m)"]]),
Q("11.1.5.2","Masadan yatay atılan bilye",`<p>1,25 m yüksekliğindeki bir masanın kenarından bir bilye yatay doğrultuda 4 m/s hızla atılıyor.</p>${G}`,[
 ["Bilyenin yere düşme süresini ve masa kenarına yatay uzaklığını hesaplayınız.","1,25 = ½·10·t² → t = 0,5 s; x = 4·0,5 = 2 m.","Süreyi doğru bulma (0,5 s)","Yatay uzaklığı doğru bulma (2 m)"],
 ["Bilyenin yere çarpma anındaki yatay ve düşey hız bileşenlerini yazınız.","v_x = 4 m/s (sabit); v_y = g·t = 10·0,5 = 5 m/s.","Yatay bileşen (4 m/s)","Düşey bileşen (5 m/s)"]]),
Q("11.1.5.2","Eğik atış (37°, 25 m/s)",`<p>Yatayla 37° açı yapacak şekilde 25 m/s hızla bir top atılıyor.</p>${FEGIK("25 m/s","37°")}<p>(sin 37° = 0,6; cos 37° = 0,8; g = 10 m/s²; hava direnci ihmal)</p>`,[
 ["Topun havada kalma süresini ve ulaştığı maksimum yüksekliği hesaplayınız.","v₀y = 25·0,6 = 15 m/s; çıkış süresi 1,5 s, havada kalma 3 s; H = 15²/20 = 11,25 m.","Hız bileşenlerini bulma","Süre (3 s) ve H (11,25 m)"],
 ["Topun menzilini hesaplayınız.","v₀x = 25·0,8 = 20 m/s; menzil = 20·3 = 60 m.","Yatay bileşeni bulma","Menzili doğru bulma (60 m)"]]),
Q("11.1.5.2","Eğik atış (53°, 20 m/s)",`<p>Yatayla 53° açı yapacak şekilde 20 m/s hızla bir cisim atılıyor.</p>${FEGIK("20 m/s","53°")}<p>(sin 53° = 0,8; cos 53° = 0,6; g = 10 m/s²; hava direnci ihmal)</p>`,[
 ["Cismin yörüngenin tepe noktasındaki hızının büyüklüğünü yazınız ve nedenini açıklayınız.","Tepe noktasında düşey hız sıfırdır; hız yatay bileşene eşittir: v = 20·0,6 = 12 m/s.","Düşey hızın sıfır olduğunu belirtme","Yatay bileşeni doğru bulma (12 m/s)"],
 ["Cismin havada kalma süresini ve menzilini hesaplayınız.","v₀y = 16 m/s; havada kalma süresi 3,2 s; menzil = 12·3,2 = 38,4 m.","Süreyi doğru bulma (3,2 s)","Menzili doğru bulma (38,4 m)"]]));
F.A61.push(
Q("11.1.6.1","Sürtünmeli yüzeyde çekilen cisim",`<p>4 kg kütleli bir cisim, yatay zeminde durmaktan başlayarak 14 N’luk yatay kuvvetle 5 m çekiliyor. Cisme etki eden sürtünme kuvveti 4 N’dur.</p>`,[
 ["Çekme kuvvetinin ve sürtünme kuvvetinin yaptığı işleri hesaplayınız.","W_F = 14·5 = 70 J; W_f = −4·5 = −20 J.","Çekme kuvvetinin işi (70 J)","Sürtünmenin işi (−20 J)"],
 ["Net işi ve cismin 5 m sonundaki hızını bulunuz.","W_net = 50 J; 50 = ½·4·v² → v = 5 m/s.","Net işi bulma (50 J)","Hızı doğru bulma (5 m/s)"]]),
Q("11.1.6.1","Merdiven çıkan çocuk",`<p>Kütlesi 40 kg olan bir çocuk, 3 m yüksekliğe sabit hızla çıkıyor. (g = 10 m/s²)</p>`,[
 ["Çocuğun yer çekimi kuvvetine karşı yaptığı işi ve yer çekiminin yaptığı işi yazınız.","Çocuk W = mgh = 400·3 = 1200 J iş yapar; yer çekiminin işi −1200 J’dür.","Çocuğun işi (1200 J)","Yer çekiminin işi (−1200 J)"],
 ["Çocuk aynı merdivenden 6 m yüksekliğe çıksaydı yapacağı iş nasıl değişirdi? Nedenini açıklayınız.","İş 2400 J olur; yer çekimine karşı yapılan iş yüksekliğe doğru orantılıdır ve izlenen yoldan bağımsızdır.","İşi doğru bulma (2400 J)","Gerekçeyi yazma"]]));
F.A63.push(
Q("11.1.6.3","Kayan cisim (6 m/s)",`<p>5 kg kütleli bir cisim, sürtünmeli yatay bir yüzeyde 6 m/s hızla harekete başlıyor ve 9 m yol alıp duruyor. (g = 10 m/s²)</p>`,[
 ["Sürtünmenin yaptığı işi ve sürtünme kuvvetinin büyüklüğünü hesaplayınız.","Ek = ½·5·36 = 90 J; W_f = −90 J; f·9 = 90 → f = 10 N.","Sürtünmenin işini bulma (−90 J)","Sürtünme kuvvetini bulma (10 N)"],
 ["Kinetik sürtünme katsayısını bulunuz ve enerjinin dönüşümünü yazınız.","N = 50 N; μ = 10/50 = 0,2. Kinetik enerji ısı enerjisine dönüşür.","Katsayıyı doğru bulma (0,2)","Isıya dönüşümü yazma"]]),
Q("11.1.6.3","Sürtünmeli eğik düzlemde kayma",`<p>2 kg kütleli bir cisim, 3 m yüksekliğindeki 6 m uzunluğundaki eğik düzlemin tepesinden bırakılıyor ve düzlemin dibine 6 m/s hızla ulaşıyor. (g = 10 m/s²)</p>`,[
 ["Cismin tepedeki potansiyel enerjisini ve dipteki kinetik enerjisini hesaplayınız.","Ep = 2·10·3 = 60 J; Ek = ½·2·36 = 36 J.","Ep’yi doğru bulma (60 J)","Ek’yi doğru bulma (36 J)"],
 ["Isıya dönüşen enerjiyi ve sürtünme kuvvetinin büyüklüğünü bulunuz.","Kayıp = 60 − 36 = 24 J; f·6 = 24 → f = 4 N.","Isıya dönüşen enerji (24 J)","Sürtünme kuvveti (4 N)"]]),
Q("11.1.6.3","Frenleyen araç",`<p>Kütlesi 1000 kg olan bir araç 20 m/s hızla giderken frene basıyor ve 50 m sonra duruyor. Fren sırasında sürtünme kuvveti sabit kalıyor.</p>`,[
 ["Aracın kinetik enerji kaybını ve sürtünme kuvvetinin büyüklüğünü bulunuz.","Ek = ½·1000·400 = 200000 J; f·50 = 200000 → f = 4000 N.","Kinetik enerjiyi bulma (200000 J)","Sürtünme kuvvetini bulma (4000 N)"],
 ["Araç 40 m/s hızla gitseydi durma yolu ne olurdu? Gerekçesiyle yazınız.","Kinetik enerji 4 katına çıkar; f aynı olduğundan yol 4 katına çıkar: 200 m.","Enerjinin 4 katı olduğunu belirtme","Yolu doğru bulma (200 m)"]]));
F.A71.push(
Q("11.1.7.1","Futbol topuna vuruş",`<p>Durmakta olan 0,2 kg kütleli bir futbol topuna ayak 0,1 s boyunca temas ediyor ve top 15 m/s hızla uzaklaşıyor.</p>`,[
 ["Topun momentum değişimini ve ayağın topa uyguladığı itmeyi hesaplayınız.","Δp = 0,2·15 − 0 = 3 kg·m/s; itme = Δp = 3 N·s.","Momentum değişimini bulma (3 kg·m/s)","İtmeyi bulma (3 N·s)"],
 ["Ayağın topa uyguladığı ortalama kuvveti hesaplayınız.","F = İtme/Δt = 3/0,1 = 30 N.","İtme-kuvvet ilişkisi","Sonucu doğru bulma (30 N)"]]));
})();
(function(){"use strict";const {PUSH,F}=window.YZZ11;
const P=(i,b,t,g,m)=>PUSH(i,b,t,g,m.map(([a,k])=>F[a][k]));
/* S1: 4.3,4.4,4.6,5.2,6.2,6.3,7.1 · S2: 4.3,4.4,4.6,5.2×3,7.1 · S3: 4.3,4.4,4.6,5.2,6.1,6.3 · S4: 4.3,4.4,4.6,5.2,6.1,6.3×2,7.1 · S5: 4.3,4.4,4.6,5.2,6.1×2,6.3 */
P(1,"Düşüş, Atış ve Enerji","Serbest düşme, hava direnci, düşey atış, iki boyutta hareket, enerji korunumu, sürtünmeli enerji ve momentum","Bir okulun fizik kulübü, düşen ve atılan cisimleri, enerji dönüşümlerini ve çarpışmaları inceliyor.",[["A43",0],["A44",0],["A46",0],["A52",0],["A62",0],["A63",0],["A71",0]]);
P(2,"Havada ve Yerde Hareket","Serbest düşme, hava direnci, düşey atış, iki boyutta hareket (yatay ve eğik atış) ve momentum","Fizik laboratuvarında öğrenciler video analizi ve grafiklerle hareketi inceliyor.",[["A43",1],["A44",1],["A46",1],["A52",1],["A52",3],["A52",4],["A71",1]]);
P(3,"Spor Sahasında Fizik","Düşen cisimler, atışlar, iş-enerji ve sürtünmeli enerji","Bir spor şenliğinde atış ve düşme hareketlerinin fiziği inceleniyor.",[["A43",2],["A44",2],["A46",2],["A52",2],["A61",1],["A63",1]]);
P(4,"Fren, Çekme ve Çarpışma","Düşme, hava direnci, atışlar, iş-enerji, sürtünmeli enerji ve momentum","Bir okul teknoloji günü etkinliğinde araçlar, kızaklar ve toplarla enerji ve hareket deneyleri yapılıyor.",[["A43",3],["A44",3],["A46",3],["A52",5],["A61",0],["A63",2],["A63",3],["A71",2]]);
P(5,"Yokuşta, Terasta, Pistte","Düşme, hava direnci, atışlar, iş-enerji ve sürtünmeli enerji","Fizik şenliğinde öğrenciler iş ve enerji problemlerini farklı ortamlarda çözüyor.",[["A43",4],["A44",4],["A46",4],["A52",6],["A61",2],["A61",3],["A63",4]]);
})();
