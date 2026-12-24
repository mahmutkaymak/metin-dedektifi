(function(){"use strict";
const {BT}=window.YZH;
const YZ=window.YZ=[];
window.YZCFG={ders:"FİZİK",kisa:"Fizik",sinif:9,kod:"FİZ.9",sure:40};
const sum=a=>a.reduce((x,y)=>x+y.p,0);
const A=(s,p,kr,o)=>({s,p,kr,o});
const KR=(p,...l)=>{const n=l.length,b=Math.floor(p/n);return l.map((t,i)=>[t,i<n-1?b:p-b*(n-1)])};
const B=(s,p,o,...l)=>A(s,p,KR(p,...l),o);
const Q=(k,b,c,a)=>({k:"FİZ."+k,b,c,p:sum(a),a});
const RENK=["#2A7F9E","#7A5BA8","#2E7A52","#C2603B"];
const PUSH=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI",baslik,s);q.forEach(x=>x.a.forEach(y=>{const t=y.kr.reduce((u,v)=>u+v[1],0);if(t!==y.p)console.error("KRITER HATASI",baslik,x.k,y.s.slice(0,30),t,y.p)}));YZ.push({id:"f"+i,baslik,tema,renk:RENK[i-1],giris,q})};
const KY=(ad,t)=>`<div style="border-left:4px solid #2A7F9E;background:rgba(42,127,158,.09);padding:8px 10px;border-radius:6px;margin:6px 0"><b>${ad}</b><br>${t}</div>`;
/* Kareli düzlemde vektörler: o.c sütun, o.r satır, o.v=[{x,y,dx,dy,c,l}] (kare birimi, y yukarı) */
const VG=o=>{const u=Math.min(30,Math.floor(250/o.c)),W=300,L=(W-o.c*u)/2,T=o.t?26:10,H=T+o.r*u+12;let s=o.t?TX(W/2,15,o.t,12.5,800):"";
 for(let i=0;i<=o.c;i++)s+=`<path d="M${L+i*u} ${T}V${T+o.r*u}" stroke="var(--cizgi)" stroke-width=".8"/>`;
 for(let j=0;j<=o.r;j++)s+=`<path d="M${L} ${T+j*u}H${L+o.c*u}" stroke="var(--cizgi)" stroke-width=".8"/>`;
 (o.v||[]).forEach(v=>{const sx=L+v.x*u,sy=T+(o.r-v.y)*u,ex=sx+v.dx*u,ey=sy-v.dy*u,c=v.c||"var(--su)";s+=FARR(sx,sy,ex,ey,c,v.w||2.6);if(v.l)s+=TX((sx+ex)/2+(v.ox||0),(sy+ey)/2+(v.oy!==undefined?v.oy:-7),v.l,12,800,"middle",c)});
 (o.pt||[]).forEach(p=>{s+=`<circle cx="${L+p.x*u}" cy="${T+(o.r-p.y)*u}" r="3.4" fill="var(--murekkep)"/>`+(p.l?TX(L+p.x*u+(p.dx||6),T+(o.r-p.y)*u+(p.dy||-6),p.l,11,800,"start"):"")});
 (o.txt||[]).forEach(t=>{s+=TX(L+t[0]*u,T+(o.r-t[1])*u,t[2],t[3]||11,800,t[4]||"middle",t[5]||"var(--murekkep)")});
 return `<div class="hrk">${FSV(W,H,o.t||"Vektörler",s)}</div>`};
/* Hız-zaman grafiği: o.xr,o.yr,o.L=[{p:[[t,v]..],c,l}] */
const VT=o=>{const W=300,H=190,L=38,R=14,T=o.t?28:12,Bm=30,[x0,x1]=o.xr,[y0,y1]=o.yr,sx=x=>L+(x-x0)/(x1-x0)*(W-L-R),sy=y=>T+(1-(y-y0)/(y1-y0))*(H-T-Bm);
 let s=o.t?TX(W/2,15,o.t,12.5,800):"";
 for(let x=x0;x<=x1+1e-9;x+=o.sx){s+=`<path d="M${sx(x)} ${T}V${H-Bm}" stroke="var(--cizgi)" stroke-width=".8"/>`+TX(sx(x),H-Bm+13,String(x),9.5,700,"middle","var(--soluk)")}
 for(let y=y0;y<=y1+1e-9;y+=o.sy){s+=`<path d="M${L} ${sy(y)}H${W-R}" stroke="var(--cizgi)" stroke-width=".8"/>`+TX(L-4,sy(y)+3,String(y),9.5,700,"end","var(--soluk)")}
 s+=`<path d="M${L} ${sy(Math.max(y0,0))}H${W-R}M${L} ${H-Bm}V${T}" stroke="var(--murekkep)" stroke-width="1.4" fill="none"/>`+TX(W-R,H-5,o.xn||"t (s)",10,800,"end")+TX(4,T+4,o.yn||"v (m/s)",10,800,"start");
 o.L.forEach(l=>{s+=`<path d="M${l.p.map(q=>sx(q[0])+" "+sy(q[1])).join("L")}" fill="none" stroke="${l.c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;if(l.l){const e=l.p[l.p.length-1];s+=TX(sx(e[0])-4,sy(e[1])+(l.dy||-6),l.l,11,800,"end",l.c)}});
 return `<div class="hrk">${FSV(W,H,o.t||"Hız-zaman grafiği",s)}</div>`};
window.YZX={A,B,Q,KR,PUSH,KY,BT,VG,VT};
})();
(function(){"use strict";const {A,B,Q,PUSH,KY,BT,VG,VT}=window.YZX;
/* S1: 9.1.2, 9.2.3, 9.2.4, 9.2.5, 9.2.6x2, 9.2.7 */
PUSH(1,"Bilim Merkezi Gezisi","Alt dallar, vektörler, temel kuvvetler ve hareket","Bir lise sınıfı bilim merkezini geziyor. Her istasyonda fiziğin başka bir yüzünü keşfediyor.",[
Q("9.1.2","Fizik biliminin alt dalları",`<p>Bilim merkezinde sergilenen olaylar aşağıda verilmiştir.</p>${BT(["No","Olay"],[["1","Bir arabanın frenleme mesafesinin hesaplanması"],["2","Isıtılan suyun buharlaşması"],["3","Merceğin görüntü oluşturması"],["4","Pilden geçen akımın ampulü yakması"],["5","Konser salonunda sesin yankılanması"],["6","Radyoaktif bir atomun bozunması"],["7","Yıldızların uzaklık ve kütlelerinin incelenmesi"]])}`,[
 B("Her olayı, incelendiği fizik alt dalıyla eşleştiriniz (Mekanik, Termodinamik, Optik, Elektromanyetizma, Akustik, Nükleer Fizik, Astrofizik).",14,"1: Mekanik; 2: Termodinamik; 3: Optik; 4: Elektromanyetizma; 5: Akustik; 6: Nükleer Fizik; 7: Astrofizik.","1. olay: Mekanik","2. olay: Termodinamik","3. olay: Optik","4. olay: Elektromanyetizma","5. olay: Akustik","6. olay: Nükleer Fizik","7. olay: Astrofizik")]),
Q("9.2.3","Aynı doğrultudaki vektörler",`<p>Doğu yönü (+) kabul edilen düz bir yolda dört aracın hızları ölçülmüştür: <b>A: +8 m/s</b>, <b>B: −8 m/s</b>, <b>C: +4 m/s</b>, <b>D: −12 m/s</b>.</p>${VG({c:12,r:5,t:"Hız vektörleri (1 kare = 2 m/s)",v:[{x:6,y:4.5,dx:4,dy:0,c:"#2A7F9E",l:"A"},{x:6,y:3.5,dx:-4,dy:0,c:"#C2603B",l:"B"},{x:6,y:2.5,dx:2,dy:0,c:"#2E7A52",l:"C"},{x:6,y:1.5,dx:-6,dy:0,c:"#7A5BA8",l:"D"}]})}`,[
 B("Büyüklükleri eşit, yönleri zıt olan vektörleri belirtiniz.",4,"A ve B vektörleri (|A| = |B| = 8 m/s, B = −A).","A ve B çiftinin belirlenmesi","Gerekçe (büyüklük eşit, yön zıt)"),
 B("C vektörünü A vektörü cinsinden yazınız.",4,"C = (1/2)A.","Oranın bulunması (4/8 = 1/2)","Aynı yönde olduğu için + işareti"),
 B("D vektörünü A vektörü cinsinden ve C vektörü cinsinden yazınız.",6,"D = −(3/2)A ve D = −3C.","D = −(3/2)A","D = −3C","Eksi işaretinin gerekçesi (zıt yön)")]),
Q("9.2.4","Vektörlerin toplanması",`<p>Yatay bir zeminde duran kutuya aynı anda doğuya 6 N ve kuzeye 8 N büyüklüğünde iki kuvvet uygulanıyor.</p>${VG({c:8,r:9,t:"1 kare = 1 N",v:[{x:1,y:0.5,dx:6,dy:0,c:"#2A7F9E",l:"F₁ = 6 N",oy:14},{x:7,y:0.5,dx:0,dy:8,c:"#C2603B",l:"F₂ = 8 N",ox:-30,oy:0}],txt:[]})}`,[
 B("Kuvvetleri uç uca ekleme yöntemiyle toplayarak bileşke kuvvetin büyüklüğünü bulunuz.",5,"Uç uca eklenince dik üçgen oluşur: R² = 6² + 8² = 100 → R = 10 N.","Uç uca ekleme şemasının çizilmesi","Pisagor bağıntısının yazılması","R = 10 N"),
 B("Aynı toplamı paralelkenar yöntemiyle yapınız; bileşkenin yönünü yazınız.",5,"İki kuvvetin başlangıçları çakıştırılıp paralelkenar (dikdörtgen) tamamlanır; köşegen bileşkedir. Büyüklük 10 N, yön kuzeydoğu (doğudan kuzeye yaklaşık 53°).","Paralelkenarın doğru çizilmesi","Köşegenin bileşke olduğunun belirtilmesi","Yönün kuzeydoğu olarak yazılması"),
 B("Yatayla 37° yapan 20 N'luk bir kuvvetin yatay ve düşey bileşenlerini bulunuz (sin 37° = 0,6; cos 37° = 0,8).",5,"Yatay bileşen: 20 · 0,8 = 16 N; düşey bileşen: 20 · 0,6 = 12 N.","Bileşenlere ayırma şemasının çizilmesi","Yatay bileşen 16 N","Düşey bileşen 12 N")]),
Q("9.2.5","Doğadaki temel kuvvetler",`<p>Bir öğrenci, doğadaki temel kuvvetleri anlatan bir poster hazırlıyor.</p>`,[
 B("Aşağıdaki olaylarda baskın olan temel kuvveti yazınız: (1) Ay'ın Dünya çevresinde dolanması, (2) Atom çekirdeğinde protonların bir arada kalması, (3) Radyoaktif beta bozunması, (4) Tarağın kâğıt parçalarını çekmesi.",8,"1: Kütle çekim kuvveti; 2: Güçlü nükleer kuvvet; 3: Zayıf nükleer kuvvet; 4: Elektromanyetik kuvvet.","1. olay","2. olay","3. olay","4. olay"),
 B("Kütle çekim ve elektromanyetik kuvvet için bir ortak özellik ve bir farklılık yazınız.",6,"Ortak: etki menzilleri sonsuzdur, uzaktan etki ederler. Fark: kütle çekim yalnızca çekicidir; elektromanyetik kuvvet hem çekici hem itici olabilir.","Ortak özellik","Farklılık","Farklılığın gerekçeyle yazılması")]),
Q("9.2.6","Hareketin temel kavramları",`<p>Bir öğrenci okul bahçesinde A noktasından doğuya 30 m yürüyor, sonra kuzeye 40 m yürüyor. Toplam yürüme süresi 20 s'dir.</p>${VG({c:8,r:6,t:"1 kare = 10 m",v:[{x:1,y:1,dx:3,dy:0,c:"#2A7F9E",l:"30 m",oy:14},{x:4,y:1,dx:0,dy:4,c:"#2A7F9E",l:"40 m",ox:24,oy:0},{x:1,y:1,dx:3,dy:4,c:"#C2603B",w:3,l:"",ox:0}],pt:[{x:1,y:1,l:"A",dx:-14,dy:14}]})}`,[
 B("Öğrencinin aldığı yolu bulunuz.",3,"Yol = 30 + 40 = 70 m.","Yolun toplam uzunluk olduğunun kullanılması","70 m"),
 B("Öğrencinin yer değiştirmesinin büyüklüğünü bulunuz.",4,"Dik üçgende R² = 30² + 40² = 2500 → R = 50 m.","Dik üçgenin kurulması","Pisagor bağıntısı","50 m"),
 B("Ortalama sürati bulunuz.",3,"Ortalama sürat = yol / süre = 70 / 20 = 3,5 m/s.","Bağıntının yazılması","3,5 m/s"),
 B("Ortalama hızın büyüklüğünü bulunuz.",4,"Ortalama hız = yer değiştirme / süre = 50 / 20 = 2,5 m/s.","Bağıntının yazılması","Yer değiştirmenin kullanılması","2,5 m/s")]),
Q("9.2.6","Hareketin temel kavramları",`<p>Durgun halden harekete geçen bir araç, düz bir yolda sabit ivmeyle hızlanarak 8 s sonunda 16 m/s hıza ulaşıyor.</p>`,[
 B("Aracın ivmesini bulunuz.",4,"a = Δv / Δt = (16 − 0) / 8 = 2 m/s².","Bağıntının yazılması","2 m/s²"),
 B("Aracın 8 s'de aldığı yolu bulunuz.",4,"Ortalama hız = (0 + 16) / 2 = 8 m/s; yol = 8 · 8 = 64 m.","Ortalama hızın bulunması","64 m"),
 B("Araç yön değiştirmeden gittiğine göre yol ile yer değiştirme arasındaki ilişkiyi yazınız. Aracın yön değiştirmesi bu ilişkiyi nasıl etkilerdi?",4,"Yön değiştirmeden doğrusal yolda yol, yer değiştirmenin büyüklüğüne eşittir. Yön değiştirseydi yol, yer değiştirmenin büyüklüğünden büyük olurdu.","Eşitlik","Yön değiştirme durumunda yolun büyük olması"),
 B("Hız ve ivme vektörlerinin yönleri hakkında ne söylenebilir?",3,"Araç hızlandığı için ivme vektörü hız vektörüyle aynı yöndedir.","Aynı yönlü olduğunun belirtilmesi","Hızlanma ile ilişkilendirme")]),
Q("9.2.7","Hareket türleri",`<p>Bir lunaparkta farklı hareketler gözlemleniyor: <b>1.</b> Asansörün sabit hızla yükselmesi, <b>2.</b> Serbest bırakılan elmanın düşmesi, <b>3.</b> Fren yapan trenin durması, <b>4.</b> Dönme dolabın sabit süratle dönmesi, <b>5.</b> Saatin saniye ibresinin dönmesi, <b>6.</b> Salıncağın gidip gelmesi, <b>7.</b> Yayın titreşmesi.</p>`,[
 B("Hareketlerin her birinin türünü yazınız (düzgün doğrusal, düzgün hızlanan, düzgün yavaşlayan, düzgün çembersel, salınım).",7,"1: Düzgün doğrusal; 2: Düzgün hızlanan doğrusal; 3: Düzgün yavaşlayan doğrusal; 4: Düzgün çembersel; 5: Düzgün çembersel; 6: Salınım; 7: Salınım.","1","2","3","4","5","6","7"),
 B("Hareketleri ortak özelliklerine göre üç grupta toplayarak her gruba uygun bir ad veriniz.",7,"Doğrusal hareketler (1, 2, 3); çembersel hareketler (4, 5); salınım (periyodik) hareketler (6, 7).","Doğrusal hareketler grubu","Çembersel hareketler grubu","Salınım hareketleri grubu")]),
]);
})();
(function(){"use strict";const {A,B,Q,PUSH,KY,BT,VG,VT}=window.YZX;
/* S2: 9.1.2, 9.2.4, 9.2.5, 9.2.6, 9.2.7 (5x20) */
PUSH(2,"Yarışma Pistinde Bir Gün","Çalışma alanları, vektörler, kuvvetler, hareket ve hız grafikleri","Okulun bilim kulübü, bir model araba yarışması düzenliyor. Pist, hakemler, ölçümler ve araçlar fizik bilgisini sınıyor.",[
Q("9.1.2","Fizik biliminin alt dalları",`<p>Yarışmayı hazırlayan ekibin çalışmaları: <b>1.</b> Konser salonu ses yalıtımı, <b>2.</b> Güneş panelinden elektrik üretimi, <b>3.</b> Isı yalıtımlı bina tasarımı, <b>4.</b> Radyoterapi cihazı geliştirme, <b>5.</b> Teleskop tasarımı.</p>`,[
 B("Çalışmaları ait olduğu fizik alt dalıyla eşleştiriniz (Akustik, Elektromanyetizma, Termodinamik, Nükleer Fizik, Optik).",10,"1: Akustik; 2: Elektromanyetizma; 3: Termodinamik; 4: Nükleer Fizik; 5: Optik.","1","2","3","4","5"),
 B("Mekanik, Termodinamik, Optik, Elektromanyetizma, Akustik, Nükleer Fizik ve Atom Fiziği alt dallarını klasik ve modern fizik olmak üzere iki gruba ayırınız.",6,"Klasik: Mekanik, Termodinamik, Optik, Elektromanyetizma, Akustik. Modern: Nükleer Fizik, Atom Fiziği.","Klasik fizik grubu","Modern fizik grubu","Grupların ad ve üyelerinin doğru eşleşmesi"),
 B("Güneş panelinin çalışmasında birden fazla alt dalın bulunduğunu bir cümleyle açıklayınız.",4,"Panel ışığı (Optik) elektrik enerjisine (Elektromanyetizma) dönüştürür; birden çok alt dal birlikte kullanılır.","İki alt dalın belirtilmesi","İlişkinin açıklanması")]),
Q("9.2.4","Vektörlerin toplanması ve bileşenleri",`<p>Model araba, yatayla 37° açı yapan 50 N'luk bir kuvvetle çekiliyor (sin 37° = 0,6; cos 37° = 0,8). Başka bir denemede aynı araca doğuya 40 N, batıya 30 N kuvvet uygulanıyor.</p>`,[
 B("50 N'luk kuvvetin yatay ve düşey bileşenlerini bulunuz.",8,"Yatay: 50 · 0,8 = 40 N; düşey: 50 · 0,6 = 30 N.","Bileşenlere ayırma şeması","Yatay bileşen 40 N","Düşey bileşen 30 N","İşlemin gösterilmesi"),
 B("Doğuya 40 N ve batıya 30 N kuvvetlerin bileşkesini bulunuz.",6,"Zıt yönlü kuvvetler çıkarılır: 40 − 30 = 10 N, yönü doğu.","Büyüklüğün bulunması (10 N)","Yönün doğu olarak belirtilmesi","Yöntemin açıklanması"),
 B("İki kuvvetin bileşkesi için aynı yönlü, zıt yönlü ve birbirine dik durumlarda ne söylenebilir? Genelleyiniz.",6,"Aynı yön: büyüklükler toplanır. Zıt yön: büyüklükler çıkarılır, büyük olanın yönü. Dik: R² = F₁² + F₂².","Aynı yönlü durum","Zıt yönlü durum","Dik durum")]),
Q("9.2.5","Doğadaki temel kuvvetler",`<p>Bir poster çalışmasında dört temel kuvvet karşılaştırılıyor: güçlü nükleer, zayıf nükleer, elektromanyetik ve kütle çekim kuvveti.</p>`,[
 B("Dört kuvveti göreli şiddetlerine göre büyükten küçüğe sıralayınız.",6,"Güçlü nükleer > elektromanyetik > zayıf nükleer > kütle çekim.","Güçlü nükleerin en büyük olması","Kütle çekimin en küçük olması","Sıralamanın tamamı"),
 B("Hangi kuvvetlerin etkisinin çekirdek ölçeğiyle sınırlı, hangilerinin uzun menzilli olduğunu yazınız.",6,"Çekirdek ölçeğinde: güçlü ve zayıf nükleer. Uzun menzilli: kütle çekim ve elektromanyetik.","Kısa menzilli kuvvetler","Uzun menzilli kuvvetler"),
 B("Kütle çekim ve elektromanyetik kuvveti bir benzerlik ve iki farklılık yönünden karşılaştırınız.",8,"Benzerlik: ikisi de uzak mesafeye etki eder. Fark: kütle çekim yalnız çekicidir, elektromanyetik hem itici hem çekici; elektromanyetik kuvvet kütle çekimden çok daha şiddetlidir.","Benzerlik","1. farklılık","2. farklılık")]),
Q("9.2.6","Hareketin temel kavramları",`<p>Yarışma pistinde doğuya giden bir model aracın konumu (başlangıç noktasından, doğu +) zamana göre kaydedilmiştir.</p>${BT(["t (s)","0","2","4","6"],[["Konum (m)","0","10","20","30"]])}`,[
 B("Aracın hızını bulunuz.",5,"Her 2 s'de 10 m gidiyor: v = 10 / 2 = 5 m/s, doğuya.","Konum farkının kullanılması","5 m/s ve yönü"),
 B("Hareketin türünü belirterek gerekçelendiriniz.",5,"Eşit sürelerde eşit yer değiştirme yaptığı için düzgün doğrusal harekettir.","Türün adlandırılması","Gerekçe (eşit zamanda eşit yer değiştirme)"),
 B("Araç 6 s boyunca aldığı yolu ve yer değiştirmeyi yazınız.",5,"Yol 30 m, yer değiştirme 30 m (doğuya). Yön değiştirmediği için ikisi eşittir.","Yol","Yer değiştirme","Eşitliğin gerekçesi"),
 B("Araç 6. s'de geri dönüp aynı yoldan 6 s'de başlangıç noktasına dönerse toplam yol ve yer değiştirmeyi yazınız.",5,"Toplam yol 60 m, yer değiştirme 0. Yol skalerdir, yer değiştirme vektöreldir; başa dönülünce yer değiştirme sıfır olur.","Yol 60 m","Yer değiştirme 0","Yorum")]),
Q("9.2.7","Hareket türleri",`<p>Üç araç aynı doğru yol üzerinde hareket ediyor. K aracı 10 m/s sabit hızla, L aracı 10 s'de 0'dan 20 m/s'ye, M aracı 10 s'de 20 m/s'den 0'a gidiyor.</p>${VT({t:"Hız–zaman grafiği",xr:[0,10],yr:[0,20],sx:2,sy:5,L:[{p:[[0,10],[10,10]],c:"#2A7F9E",l:"K",dy:-6},{p:[[0,0],[10,20]],c:"#C2603B",l:"L",dy:14},{p:[[0,20],[10,0]],c:"#2E7A52",l:"M",dy:-6}]})}`,[
 B("Araçların hareket türlerini yazınız.",6,"K: düzgün doğrusal; L: düzgün hızlanan doğrusal; M: düzgün yavaşlayan doğrusal.","K","L","M"),
 B("L ve M araçlarının ivmelerini bulunuz; yönlerini karşılaştırınız.",6,"L: a = 20 / 10 = 2 m/s²; M: a = (0 − 20) / 10 = −2 m/s². Büyüklükler eşit, yönler zıttır.","L'nin ivmesi","M'nin ivmesi","Yönlerin karşılaştırılması"),
 B("Araçları (a) ivmesi sıfır olanlar ve (b) ivmesi sıfırdan farklı olanlar şeklinde, ayrıca hızlananlar ve yavaşlayanlar şeklinde gruplayınız.",8,"İvmesi sıfır: K. İvmesi sıfırdan farklı: L ve M. Hızlanan: L; yavaşlayan: M.","İvmesi sıfır grubu","İvmesi sıfırdan farklı grubu","Hızlanan grubu","Yavaşlayan grubu")]),
]);
})();
(function(){"use strict";const {A,B,Q,PUSH,KY,BT,VG,VT}=window.YZX;
/* S3: 9.2.1, 9.2.4x2, 9.2.5, 9.2.6x2 */
PUSH(3,"Laboratuvar Haftası","SI birimleri, vektörler, kuvvetler ve hareket","Fizik laboratuvarında hafta boyunca ölçüm, çizim ve hesap çalışmaları yapılıyor.",[
Q("9.2.1","Temel ve türetilmiş nicelikler",`<p>Laboratuvar defterine sekiz fiziksel nicelik yazılmıştır.</p>${BT(["No","Nicelik"],[["1","Elektrik akımı"],["2","Kuvvet"],["3","Basınç"],["4","Sıcaklık"],["5","Enerji"],["6","Madde miktarı"],["7","Hız"],["8","Işık şiddeti"]])}`,[
 A("Her niceliğin SI birimini yazınız ve temel ya da türetilmiş olarak sınıflandırınız.",16,[["1. Elektrik akımı: amper, temel",2],["2. Kuvvet: newton, türetilmiş",2],["3. Basınç: pascal, türetilmiş",2],["4. Sıcaklık: kelvin, temel",2],["5. Enerji: joule, türetilmiş",2],["6. Madde miktarı: mol, temel",2],["7. Hız: m/s, türetilmiş",2],["8. Işık şiddeti: kandela, temel",2]],"1: amper, T; 2: newton, Tür.; 3: pascal, Tür.; 4: kelvin, T; 5: joule, Tür.; 6: mol, T; 7: m/s, Tür.; 8: kandela, T."),
 B("Temel nicelik sayısını yazınız.",1,"Yedi.","Doğru sayı (7)")]),
Q("9.2.4","Vektörlerin toplanması",`<p>Bir karınca K noktasından başlıyor: 3 birim doğuya, 4 birim kuzeye, 3 birim batıya ve 1 birim güneye hareket ediyor. Her kare 1 birimdir.</p>${VG({c:8,r:7,t:"Karıncanın yolu (1 kare = 1 birim)",v:[{x:2,y:1,dx:3,dy:0,c:"#2A7F9E",l:"3 D",oy:14},{x:5,y:1,dx:0,dy:4,c:"#C2603B",l:"4 K",ox:14,oy:0},{x:5,y:5,dx:-3,dy:0,c:"#2E7A52",l:"3 B",oy:-7},{x:2,y:5,dx:0,dy:-1,c:"#7A5BA8",l:"1 G",ox:-14,oy:0}],pt:[{x:2,y:1,l:"K",dx:-14,dy:14}]})}`,[
 B("Vektörleri uç uca ekleyerek toplam yer değiştirmeyi şekilde gösteriniz.",6,"Vektörler sırayla uç uca eklenir; K'dan son noktaya çizilen vektör toplam yer değiştirmedir (başlangıçtan 3 birim kuzeyde).","Uç uca ekleme","Başlangıçtan son noktaya vektörün çizilmesi"),
 B("Toplam yer değiştirmenin büyüklüğünü ve yönünü bulunuz.",6,"Doğu–batı bileşenleri 3 − 3 = 0; kuzey–güney bileşenleri 4 − 1 = 3 birim kuzey. Yer değiştirme: 3 birim, kuzeye.","Bileşenlerin toplanması","Büyüklük 3 birim","Yön kuzey"),
 B("Karıncanın aldığı yolu bulunuz ve yol ile yer değiştirmeyi karşılaştırınız.",5,"Yol = 3 + 4 + 3 + 1 = 11 birim. Yol (11) yer değiştirmenin büyüklüğünden (3) büyüktür.","Yol 11 birim","Karşılaştırma","Gerekçe (yön değiştirdi)")]),
Q("9.2.4","Bileşenlere ayırma",`<p>Düzlemde üç vektör: <b>u</b> kuzeydoğuya 5√2 birim, <b>v</b> batıya 3 birim, <b>w</b> güneye 4 birimdir. Doğu +x, kuzey +y yönündedir.</p>`,[
 B("Her vektörün x ve y bileşenlerini bulunuz.",6,"u: (5, 5); v: (−3, 0); w: (0, −4).","u'nun bileşenleri","v'nin bileşenleri","w'nin bileşenleri"),
 B("Toplam vektörün x ve y bileşenlerini bulunuz.",5,"Rx = 5 − 3 + 0 = 2; Ry = 5 + 0 − 4 = 1. Bileşke (2, 1).","Rx = 2","Ry = 1"),
 B("Bileşkenin büyüklüğünü ve hangi çeyrekte olduğunu (yönünü) yazınız.",6,"|R| = √(2² + 1²) = √5 birim. x ve y bileşenleri pozitif olduğundan vektör kuzeydoğu yönündedir (doğuya daha yakın).","Büyüklük √5","Pisagor işlemi","Yön kuzeydoğu")]),
Q("9.2.5","Doğadaki temel kuvvetler",`<p>Güneş'in enerjisi, çekirdeğinde hidrojen çekirdeklerinin birleşmesiyle (nükleer füzyon) açığa çıkar.</p>`,[
 B("Çekirdekteki protonların birbirini iten elektromanyetik kuvvete rağmen bir arada kalmasını hangi temel kuvvet sağlar? Açıklayınız.",6,"Güçlü nükleer kuvvet; çok kısa mesafede, elektromanyetik itmeden daha şiddetli çekim uygular ve çekirdeği bir arada tutar.","Kuvvetin adı","Kısa menzil ve büyüklük açıklaması"),
 B("Radyoaktif beta bozunmasında rol oynayan temel kuvveti yazınız ve bu kuvvetin etki mesafesini belirtiniz.",5,"Zayıf nükleer kuvvet; çekirdek ölçeğinde (çok kısa mesafede) etkilidir.","Kuvvetin adı","Etki mesafesi"),
 B("Elektromanyetik ve kütle çekim kuvvetinin gündelik yaşamdaki etkilerinden birer örnek vererek karşılaştırınız.",6,"Kütle çekim: elmanın yere düşmesi (yalnız çekici). Elektromanyetik: mıknatısın çiviyi çekmesi, statik elektrik (hem çekici hem itici).","Kütle çekim örneği","Elektromanyetik örnek","Karşılaştırma")]),
Q("9.2.6","Hareketin temel kavramları",`<p>Bir bisikletli evinden doğuya 600 m giderek okula varıyor, sonra aynı yoldan 200 m batıya dönerek kütüphaneye uğruyor. Toplam süre 200 s'dir.</p>`,[
 B("Bisikletlinin aldığı yolu bulunuz.",4,"600 + 200 = 800 m.","Yolun toplanması","800 m"),
 B("Yer değiştirmesini (büyüklük ve yön) bulunuz.",4,"600 − 200 = 400 m, doğuya.","Fark alınması","Büyüklük ve yön"),
 B("Ortalama sürati bulunuz.",4,"800 / 200 = 4 m/s.","Bağıntı","4 m/s"),
 B("Ortalama hızı bulunuz ve ortalama süratle karşılaştırınız.",4,"400 / 200 = 2 m/s, doğuya. Ortalama hız büyüklüğü ortalama süratten küçüktür çünkü yön değiştirildi.","2 m/s ve yönü","Karşılaştırma ve gerekçe")]),
Q("9.2.6","Hareketin temel kavramları",`<p>Bir tren 10 m/s hızla giderken sabit ivmeyle hızlanıp 20 s sonra 30 m/s hıza ulaşıyor. Sonra fren yaparak 5 s'de duruyor.</p>`,[
 B("Hızlanma sırasındaki ivmeyi bulunuz.",4,"a = (30 − 10) / 20 = 1 m/s².","Bağıntı","1 m/s²"),
 B("Hızlanma sırasında trenin aldığı yolu bulunuz.",4,"Ortalama hız = (10 + 30) / 2 = 20 m/s; yol = 20 · 20 = 400 m.","Ortalama hız","400 m"),
 B("Fren sırasındaki ivmenin büyüklüğünü ve yönünü yazınız.",4,"a = (0 − 30) / 5 = −6 m/s²; büyüklük 6 m/s², yönü hareket yönünün tersidir.","İvmenin büyüklüğü","Yönün harekete zıt olduğu"),
 B("Hız ve ivme yönleri arasındaki ilişkiyi hızlanan ve yavaşlayan hareket için genelleyiniz.",4,"Hız ve ivme aynı yönde ise hareket hızlanan, zıt yönde ise yavaşlayandır.","Hızlanan hareket","Yavaşlayan hareket")]),
]);
})();
(function(){"use strict";const {A,B,Q,PUSH,KY,BT,VG,VT}=window.YZX;
/* S4: 9.2.2, 9.2.3, 9.2.5, 9.2.6x2 (5x20) */
PUSH(4,"Fizik Kulübü Gözlemleri","Skaler-vektörel, kuvvetler ve hareket","Kulüp üyeleri günlük hayattaki olayları fizik gözüyle inceliyor.",[
Q("9.2.2","Skaler ve vektörel nicelikler",`<p>Kulüp panosunda sekiz nicelik yazılıdır: kütle, sıcaklık, kuvvet, hız, yer değiştirme, süre, ivme, enerji.</p>`,[
 B("Her niceliği skaler ya da vektörel olarak sınıflandırınız.",16,"Skaler: kütle, sıcaklık, süre, enerji. Vektörel: kuvvet, hız, yer değiştirme, ivme.","Kütle: skaler","Sıcaklık: skaler","Kuvvet: vektörel","Hız: vektörel","Yer değiştirme: vektörel","Süre: skaler","İvme: vektörel","Enerji: skaler"),
 B("Skaler ve vektörel niceliklerin bir benzerliğini ve bir farkını yazınız.",4,"Benzerlik: ikisi de ölçülebilir, birimi vardır. Fark: skalerler yalnızca büyüklükle, vektörler büyüklük ve yönle belirtilir.","Benzerlik","Fark")]),
Q("9.2.3","Aynı doğrultudaki vektörler",`<p>Bir ipin ucuna uygulanan kuvvetler (doğu +): <b>K: +20 N</b>, <b>L: −20 N</b>, <b>M: +20 N</b>, <b>N: +10 N</b>.</p>${VG({c:10,r:5,t:"Kuvvet vektörleri (1 kare = 5 N)",v:[{x:3,y:4.5,dx:4,dy:0,c:"#2A7F9E",l:"K"},{x:7,y:3.5,dx:-4,dy:0,c:"#C2603B",l:"L"},{x:3,y:2.5,dx:4,dy:0,c:"#2E7A52",l:"M"},{x:3,y:1.5,dx:2,dy:0,c:"#7A5BA8",l:"N"}]})}`,[
 B("Birbirine eşit vektörleri belirtiniz.",5,"K ve M (aynı büyüklük, aynı yön).","K ve M","Gerekçe"),
 B("Birbirine zıt vektörleri belirtiniz.",5,"K ve L (veya L ve M): büyüklükleri eşit, yönleri zıt.","Zıt çift","Gerekçe"),
 B("N vektörünü K cinsinden yazınız.",5,"N = (1/2)K.","Oran 1/2","Yönün aynı olması"),
 B("K ve L kuvvetlerinin bileşkesini ve K ile N kuvvetlerinin bileşkesini bulunuz.",5,"K + L = 0; K + N = 30 N, doğuya.","K + L = 0","K + N = 30 N","Yön")]),
Q("9.2.5","Doğadaki temel kuvvetler",`<p>Olaylar: <b>1.</b> Güneş'te hidrojen çekirdeklerinin çekirdekte bir arada tutulması, <b>2.</b> Mıknatısın çiviyi çekmesi, <b>3.</b> Elmanın ağaçtan düşmesi, <b>4.</b> Karbon-14'ün bozunması, <b>5.</b> Balonun duvara yapışması.</p>`,[
 B("Her olayda etkili olan temel kuvveti yazınız.",10,"1: güçlü nükleer; 2: elektromanyetik; 3: kütle çekim; 4: zayıf nükleer; 5: elektromanyetik.","1","2","3","4","5"),
 B("Dört temel kuvveti etki mesafesine göre iki gruba ayırınız.",6,"Kısa menzilli (çekirdek içi): güçlü ve zayıf nükleer. Uzun menzilli: elektromanyetik ve kütle çekim.","Kısa menzilli grup","Uzun menzilli grup","Doğru gruplama"),
 B("Güçlü ve zayıf nükleer kuvvetin günlük yaşamda doğrudan fark edilmemesinin nedenini yazınız.",4,"Etki mesafeleri çekirdek ölçeğindedir (çok kısa); biz yalnızca uzun menzilli kuvvetlerin etkilerini günlük ölçeklerde gözleriz.","Kısa menzil","Ölçek ilişkisi")]),
Q("9.2.6","Hareketin temel kavramları",`<p>Bir kurye başlangıç noktasından önce batıya 9 m, sonra güneye 12 m yürüyor. Toplam süre 15 s'dir.</p>${VG({c:6,r:8,t:"1 kare = 3 m",v:[{x:4,y:6,dx:-3,dy:0,c:"#2A7F9E",l:"9 m",oy:-7},{x:1,y:6,dx:0,dy:-4,c:"#2A7F9E",l:"12 m",ox:-18,oy:0},{x:4,y:6,dx:-3,dy:-4,c:"#C2603B",w:3}],pt:[{x:4,y:6,l:"Başlangıç",dx:-20,dy:-8}]})}`,[
 B("Kuryenin aldığı yolu bulunuz.",5,"9 + 12 = 21 m.","Toplama","21 m"),
 B("Yer değiştirmesinin büyüklüğünü ve yönünü bulunuz.",5,"R² = 9² + 12² = 225 → R = 15 m, güneybatı.","Pisagor","15 m","Güneybatı yönü"),
 B("Ortalama sürati bulunuz.",5,"21 / 15 = 1,4 m/s.","Bağıntı","1,4 m/s"),
 B("Ortalama hızın büyüklüğünü bulunuz.",5,"15 / 15 = 1 m/s.","Bağıntı","1 m/s")]),
Q("9.2.6","Hareketin temel kavramları",`<p>İki araç aynı noktadan aynı anda harekete başlıyor. A aracı 20 m/s sabit hızla gidiyor. B aracı durgun halden 4 m/s² sabit ivmeyle hızlanıyor.</p>${VT({t:"Hız–zaman grafiği",xr:[0,10],yr:[0,40],sx:2,sy:10,L:[{p:[[0,20],[10,20]],c:"#2A7F9E",l:"A",dy:-6},{p:[[0,0],[10,40]],c:"#C2603B",l:"B",dy:14}]})}`,[
 B("A aracının 10 s'de aldığı yolu bulunuz.",4,"x = v · t = 20 · 10 = 200 m.","Bağıntı","200 m"),
 B("B aracının 5 s sonundaki hızını bulunuz.",4,"v = a · t = 4 · 5 = 20 m/s.","Bağıntı","20 m/s"),
 B("B aracının ilk 5 s'de aldığı yolu bulunuz.",4,"Ortalama hız (0 + 20) / 2 = 10 m/s; yol = 10 · 5 = 50 m.","Ortalama hız","50 m"),
 B("Grafiğe göre iki aracın hızının eşit olduğu anı belirtiniz.",4,"Grafikte iki doğru t = 5 s'de kesişir; bu anda hızları 20 m/s'dir.","Kesişim anı (5 s)","Hızın 20 m/s olması"),
 B("İki aracın hareket türlerini adlandırınız.",4,"A: düzgün doğrusal; B: düzgün hızlanan doğrusal.","A'nın türü","B'nin türü")]),
]);
})();
