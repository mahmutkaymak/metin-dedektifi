(function(){"use strict";
const {BT}=window.YZH;
const LST=[];const CFG={ders:"FİZİK",kisa:"Fizik",sinif:10,kod:"FİZ.10",sure:40};
(window.YZSET=window.YZSET||[]).push({cfg:CFG,list:LST});
const sum=a=>a.reduce((x,y)=>x+y.p,0);
const KR=(p,...l)=>{const n=l.length,b=Math.floor(p/n);return l.map((t,i)=>[t,i<n-1?b:p-b*(n-1)])};
const RENK=["#2A7F9E","#7A5BA8","#2E7A52","#C2603B","#B8860B"];
const U=(k,b,c,p,a)=>{const x=Math.round(p/2),P=[x,p-x];const al=a.map((t,i)=>({s:t[0],p:P[i],kr:KR(P[i],...t.slice(2)),o:t[1]}));return{k:"FİZ."+k,b,c,p:sum(al),a:al}};
const PUSH=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI 10",baslik,s);q.forEach(x=>x.a.forEach(y=>{const t=y.kr.reduce((u,v)=>u+v[1],0);if(t!==y.p)console.error("KRITER HATASI 10",baslik,x.k,y.s.slice(0,30),t,y.p)}));LST.push({id:"z10_"+i,no:i,baslik,tema,renk:RENK[i-1],giris,q})};
const VT=o=>{const W=300,H=190,L=38,R=14,T=o.t?28:12,Bm=30,[x0,x1]=o.xr,[y0,y1]=o.yr,sx=x=>L+(x-x0)/(x1-x0)*(W-L-R),sy=y=>T+(1-(y-y0)/(y1-y0))*(H-T-Bm);
 let s=o.t?TX(W/2,15,o.t,12.5,800):"";
 for(let x=x0;x<=x1+1e-9;x+=o.sx){s+=`<path d="M${sx(x)} ${T}V${H-Bm}" stroke="var(--cizgi)" stroke-width=".8"/>`+TX(sx(x),H-Bm+13,String(Math.round(x*100)/100),9.5,700,"middle","var(--soluk)")}
 for(let y=y0;y<=y1+1e-9;y+=o.sy){s+=`<path d="M${L} ${sy(y)}H${W-R}" stroke="var(--cizgi)" stroke-width=".8"/>`+TX(L-4,sy(y)+3,String(Math.round(y*100)/100),9.5,700,"end","var(--soluk)")}
 s+=`<path d="M${L} ${sy(Math.max(y0,0))}H${W-R}M${L} ${H-Bm}V${T}" stroke="var(--murekkep)" stroke-width="1.4" fill="none"/>`+TX(W-R,H-5,o.xn||"t (s)",10,800,"end")+TX(4,T+4,o.yn||"v (m/s)",10,800,"start");
 o.L.forEach(l=>{s+=`<path d="M${l.p.map(q=>sx(q[0])+" "+sy(q[1])).join("L")}" fill="none" stroke="${l.c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;if(l.l){const e=l.p[l.p.length-1];s+=TX(sx(e[0])-4,sy(e[1])+(l.dy||-6),l.l,11,800,"end",l.c)}});
 return `<div class="hrk">${FSV(W,H,o.t||"Grafik",s)}</div>`};
const FX=(t,pts,xr,yr,sx,sy,yn)=>VT({t,xr,yr,sx,sy,xn:"x (m)",yn:yn||"F (N)",L:[{p:pts,c:"#2A7F9E"}]});
const KY=t=>`<div style="border-left:4px solid #2A7F9E;background:rgba(42,127,158,.09);padding:8px 10px;border-radius:6px;margin:6px 0">${t}</div>`;
const F={};window.YZF10={U,PUSH,BT,VT,FX,KY,F};
})();
(function(){"use strict";const {U,BT,KY,VT,F}=window.YZF10;
F.A15=[
p=>U("10.1.5","Serbest düşme: veri ve kanıt",`<p>Bir fizik öğretmeni, yer çekimi ivmesinin 10 m/s² alındığı laboratuvarda yüksek bir balkondan aynı taşı sürtünmesiz sayılabilecek şekilde bırakıp düşme süresini ve düşülen yolu ölçmüştür.</p>${BT(["Süre t (s)","Düşülen yol h (m)","Hız v (m/s)"],[["1","5","?"],["2","20","?"],["3","45","?"]])}`,p,[
 ["Tabloda boş bırakılan hız değerlerini hesaplayarak tabloya yazınız.","v = g·t: 10 m/s, 20 m/s, 30 m/s.","v = g·t bağıntısının kullanılması","Üç değerin doğru hesabı"],
 ["Düşülen yolların oranından (1 : 4 : 9) yola ilişkin hangi sonuca ulaşılır? Gerekçesiyle yazınız.","Yol zamanın karesiyle orantılıdır (h = ½gt²); sabit ivmeli (ilk hızsız) hareketin kanıtıdır.","Oranın bulunması (1:4:9)","Zamanın karesiyle orantı sonucu"]]),
p=>U("10.1.5","Ay'da düşen cisimler",`<p>Bir astronot Ay'da (yer çekimi ivmesi 1,6 m/s²; atmosfer yok) bir çekici ve bir tüyü aynı yükseklikten aynı anda serbest bırakıyor. İkisi de aynı anda yere çarpıyor. Dünya'da (g = 10 m/s²) aynı deney havada yapıldığında tüy çok daha geç iner.</p>`,p,[
 ["Ay'daki deneyde cisimlerin aynı anda yere çarpmasını kütle ve ivme bakımından açıklayınız.","Atmosfer olmadığından yalnız yer çekimi etkir; serbest düşmede ivme kütleden bağımsızdır, ikisinde de 1,6 m/s²'dir.","Kütleden bağımsız ivme","Hava direncinin olmaması"],
 ["Çekicin 5 s sonraki hızını ve bu sürede aldığı yolu hesaplayınız.","v = 1,6·5 = 8 m/s; h = ½·1,6·25 = 20 m.","Hız hesabı","Yol hesabı"]])
];
})();
(function(){"use strict";const {U,BT,KY,VT,F}=window.YZF10;
F.A16=[
p=>U("10.1.6","Yatay atış",`<p>Yerden 45 m yükseklikteki bir teras kenarından bir top, yatay doğrultuda 20 m/s hızla fırlatılıyor. (g = 10 m/s², sürtünmeler ihmal ediliyor.)</p>`,p,[
 ["Topun yere çarpma süresini ve atış noktasından yere çarptığı noktaya yatay uzaklığı hesaplayınız.","h = ½gt² → 45 = 5t² → t = 3 s; x = v₀·t = 20·3 = 60 m.","Süre (t = 3 s)","Yatay uzaklık (60 m)"],
 ["Topun yere çarpma anındaki düşey hızını ve hız büyüklüğünü bulunuz.","v_y = g·t = 30 m/s; v = √(20² + 30²) = √1300 ≈ 36 m/s.","Düşey hız (30 m/s)","Bileşke hız (√1300 ≈ 36 m/s)"]]),
p=>U("10.1.6","Yatay atış: farklı hızlar",`<p>Bir öğrenci, 20 m yüksekliğindeki bir masadan aynı top için farklı yatay hızlar vererek uçuş süresini ve menzili ölçmüş ve aşağıdaki tabloyu oluşturmuştur. (g = 10 m/s²)</p>${BT(["Yatay atış hızı (m/s)","Uçuş süresi (s)","Menzil (m)"],[["10","2","20"],["20","?","?"],["30","?","?"]])}`,p,[
 ["Tablodaki boşlukları doldurunuz.","Süre aynıdır, 2 s; menzil 40 m ve 60 m.","Süre (2 s)","Menziller (40 m, 60 m)"],
 ["Uçuş süresinin yatay atış hızından bağımsız olmasının nedenini düşey ve yatay hareketleri karşılaştırarak yazınız.","Düşey hareket serbest düşmedir ve yatay hızdan etkilenmez; yatay hareket sabit hızlıdır.","Düşey hareketin bağımsızlığı","Yatay hareketin sabit hızlı olması"]]),
p=>U("10.1.6","Eğik atış",`<p>Düz bir zeminden bir top, 50 m/s büyüklüğünde hızla yatayla 53° açı yapacak biçimde atılıyor. (sin 53° = 0,8; cos 53° = 0,6; g = 10 m/s²; sürtünmeler ihmal edilmektedir.)</p>`,p,[
 ["Topun hızının yatay ve düşey bileşenlerini bulunuz; maksimum yüksekliğe çıkış süresini hesaplayınız.","v_x = 30 m/s, v_y = 40 m/s; t = v_y/g = 4 s.","Bileşenler","Çıkış süresi"],
 ["Topun maksimum yüksekliğini ve menzilini hesaplayınız.","h = v_y²/2g = 80 m; toplam uçuş 8 s, menzil = 30·8 = 240 m.","Maksimum yükseklik","Menzil"]]),
p=>U("10.1.6","Eğik atışta tepe noktası",`<p>Eğik atılan bir top yörüngesinin en yüksek noktasındayken şu iki öğrenci konuşmaktadır. Ali: "Tepe noktasında top durur, hızı sıfırdır." Ayşe: "Tepe noktasında top hareket eder, ivmesi vardır."</p>`,p,[
 ["Tepe noktasında topun hızı ve ivmesi hakkında hangi öğrencinin söylediğini gerekçesiyle belirtiniz.","Ayşe haklıdır: v_y = 0 ama v_x ≠ 0 olduğundan hız yataydır; ivme g (aşağı) olarak sürer.","Ayşe'nin seçilmesi","Hız ve ivme gerekçesi"],
 ["Tepe noktasında hızın büyüklüğünün atış hızının hangi bileşenine eşit olduğunu yazınız.","v_x = v₀·cosθ bileşenine eşittir.","Yatay bileşen","Gerekçe (v_y = 0)"]]),
p=>U("10.1.6","İki cisim: yatay atılan ve bırakılan",`<p>80 m yükseklikteki bir köprüden K taşı serbest bırakılırken aynı anda L taşı yatay doğrultuda 15 m/s hızla atılıyor. İkisi de aynı yatay düzeyde nehre düşüyor. (g = 10 m/s²)</p>`,p,[
 ["İki taşın yere çarpma sürelerini karşılaştırarak hesaplayınız.","80 = 5t² → t = 4 s; ikisi için de aynıdır.","Süre hesabı","Karşılaştırma"],
 ["L taşının yere çarptığı noktanın köprünün alt noktasından yatay uzaklığını bulunuz ve K ile L'nin düşey hızlarını karşılaştırınız.","x = 15·4 = 60 m; her ikisi de v_y = 40 m/s.","Yatay uzaklık","Düşey hızların eşitliği"]]),
p=>U("10.1.6","Tamamlayıcı açılar",`<p>Bir öğrenci, aynı büyüklükte hızla 30° ve 60° açılarla top atmakta ve menzillerini ölçmektedir. (g = 10 m/s², sürtünme ihmal)</p>${BT(["Atış açısı","Menzil (m)","Uçuş süresi"],[["30°","173","Kısa"],["45°","200","Orta"],["60°","173","Uzun"]])}`,p,[
 ["30° ve 60° açılarda menzillerin eşit çıkmasının nedenini açıklayınız.","İki açı birbirinin tümleyenidir; menzil ∝ sin 2θ olduğundan sin 60° = sin 120°.","Tümleyen açı","Menzil bağıntısı"],
 ["Aynı hızla en büyük menzilin hangi açıda elde edildiğini ve tablodan çıkarımınızı yazınız.","45°'de; tablo verileri en yüksek menzili 45° gösterir.","45° açısı","Tabloyla ilişkilendirme"]]),
p=>U("10.1.6","İki boyutlu hareketin v–t grafikleri",`<p>Yerden eğik atılan bir topun hızının yatay ve düşey bileşenleri grafikte verilmiştir. (g = 10 m/s²)</p>${VT({t:"Eğik atış: v_x ve v_y",xr:[0,8],yr:[-40,40],sx:2,sy:20,L:[{p:[[0,30],[8,30]],c:"#2A7F9E",l:"v_x"},{p:[[0,40],[4,0],[8,-40]],c:"#C2603B",l:"v_y",dy:12}]})}`,p,[
 ["Grafikten topun uçuş süresini ve tepe noktasına çıkış süresini yazınız.","Uçuş süresi 8 s; çıkış süresi 4 s (v_y = 0).","Uçuş süresi","Çıkış süresi"],
 ["Grafikten menzili ve maksimum yüksekliği hesaplayınız.","Menzil = 30·8 = 240 m; maksimum yükseklik = ½·4·40 = 80 m.","Menzil","Maksimum yükseklik"]]),
p=>U("10.1.6","Yatay atış: hedef",`<p>10 m/s ile yatay hareket eden bir kuş, 20 m yükseklikte uçarken gagasındaki dalı düşürüyor. Dal, kuşun anlık konumundan itibaren serbestçe düşüyor. (g = 10 m/s²; hava direnci ihmal)</p>`,p,[
 ["Dalın yere çarpma süresini ve çarpma noktasının, bırakıldığı noktanın hizasına yatay uzaklığını hesaplayınız.","t = 2 s; x = 10·2 = 20 m.","Süre","Yatay uzaklık"],
 ["Kuş aynı hızla uçmaya devam ederse dal yere çarptığında dalın kuşa göre konumunu açıklayınız.","Dalın yatay hızı kuşunkiyle aynı kalır; dal kuşun tam altındadır (yatay hizada).","Yatay hızın aynı olması","Konum yorumu"]])
];
})();
(function(){"use strict";const {U,BT,KY,VT,FX,F}=window.YZF10;
F.A21=[
p=>U("10.2.1","F–x grafiğinden iş: bebek arabası",`<p>Bir anne, düz yolda bebek arabasını yola paralel kuvvetle itmektedir. Önce 15 m boyunca 20 N, sonra 20 m boyunca 10 N kuvvet uygular. Hareketi yavaşlatmak için son 10 m boyunca hareket yönüne zıt 10 N kuvvet uygular.</p>`,p,[
 ["Annenin uyguladığı kuvvetin yer değiştirmeye bağlı F–x grafiğini çiziniz.","0–15 m: 20 N; 15–35 m: 10 N; 35–45 m: −10 N (eksenin altında).","Doğru eksenler ve ilk iki bölge","Negatif bölge"],
 ["Grafiğin altındaki işaretli alanı kullanarak annenin toplam işini hesaplayınız.","W = 300 + 200 − 100 = 400 J.","Alanların hesabı (300, 200, −100)","Toplam iş"]]),
p=>U("10.2.1","F–x: sabit ve azalan kuvvet",`<p>Bir kasa, aşağıdaki F–x grafiğinde verilen kuvvetle yatay zeminde sürükleniyor.</p>${FX("F–x grafiği",[[0,10],[4,10],[8,0]],[0,8],[0,10],2,5)}`,p,[
 ["0–4 m ve 4–8 m aralıklarında kuvvetin yaptığı işleri ayrı ayrı bulunuz.","0–4: 10·4 = 40 J; 4–8: ½·4·10 = 20 J.","İlk aralık","İkinci aralık"],
 ["Toplam işi ve 8 m boyunca ortalama kuvveti hesaplayınız.","W = 60 J; F_ort = 60/8 = 7,5 N.","Toplam iş","Ortalama kuvvet"]]),
p=>U("10.2.1","F–x: yay",`<p>Bir yay sabiti 200 N/m olan yay, ucundan çekilerek 20 cm uzatılıyor. Uygulanan kuvvet uzama ile doğru orantılı artıyor.</p>${FX("Yaya uygulanan kuvvet",[[0,0],[20,40]],[0,30],[0,50],10,10).replace("x (m)","x (cm)")}`,p,[
 ["Grafik altındaki alanın fiziksel anlamını yazınız.","Yaya uygulanan kuvvetin yaptığı işi (yayda depolanan esneklik enerjisini) verir.","Alanın iş olması","Enerjiyle ilişki"],
 ["20 cm uzatmak için yapılan işi grafikten hesaplayınız.","W = ½·0,2 m·40 N = 4 J.","Birim dönüşümü (cm → m)","İş hesabı"]]),
p=>U("10.2.1","Sürtünmeli ortamda iş",`<p>Yatay zeminde duran bir sandık 5 m boyunca 12 N'luk yatay kuvvetle çekiliyor. Zemin sandığa hareket boyunca 4 N'luk sabit sürtünme kuvveti uyguluyor.</p>${VT({t:"Kuvvetler",xr:[0,5],yr:[-5,15],sx:1,sy:5,xn:"x (m)",yn:"F (N)",L:[{p:[[0,12],[5,12]],c:"#2A7F9E",l:"F",dy:-6},{p:[[0,-4],[5,-4]],c:"#C2603B",l:"f",dy:12}]})}`,p,[
 ["Çekme kuvvetinin ve sürtünme kuvvetinin yaptığı işleri işaretleriyle yazınız.","W_F = +60 J; W_f = −20 J.","Çekme kuvvetinin işi","Sürtünmenin negatif işi"],
 ["Net işi bulunuz ve net işin neye eşit olduğunu yazınız.","W_net = 40 J; sandığın kinetik enerji değişimine eşittir.","Net iş","Kinetik enerji değişimiyle ilişki"]]),
p=>U("10.2.1","İki grafiği karşılaştırma",`<p>K ve L işçileri 6 m'lik yol boyunca bir arabayı aşağıdaki kuvvetlerle itiyor.</p>${VT({t:"K ve L işçileri",xr:[0,6],yr:[0,20],sx:2,sy:5,xn:"x (m)",yn:"F (N)",L:[{p:[[0,10],[6,10]],c:"#2A7F9E",l:"K"},{p:[[0,20],[6,0]],c:"#C2603B",l:"L",dy:12}]})}`,p,[
 ["K ve L işçilerinin yaptığı işleri ayrı ayrı hesaplayınız.","W_K = 60 J; W_L = ½·6·20 = 60 J.","K'nin işi","L'nin işi"],
 ["İki işçinin işlerini karşılaştırarak sonucu gerekçelendiriniz.","Eşittir; iki grafiğin altındaki alanlar aynıdır.","Karşılaştırma","Alan gerekçesi"]]),
p=>U("10.2.1","Alan ve ortalama kuvvet",`<p>Bir cisme uygulanan kuvvet önce 0'dan 10 N'a doğrusal artıyor, sonra 10 N'da sabit kalıyor.</p>${FX("F–x grafiği",[[0,0],[2,10],[6,10]],[0,6],[0,10],2,5)}`,p,[
 ["0–2 m ve 2–6 m aralıklarında yapılan işi bulunuz.","0–2: ½·2·10 = 10 J; 2–6: 10·4 = 40 J.","İlk aralık","İkinci aralık"],
 ["Toplam işi ve tüm yolda ortalama kuvveti hesaplayınız.","50 J; F_ort = 50/6 ≈ 8,3 N.","Toplam iş","Ortalama kuvvet"]]),
p=>U("10.2.1","Hareket yönüne zıt kuvvet",`<p>Bir kutu 8 m boyunca yatay zeminde kayarken kutuya yalnızca hareketine zıt yönde sabit 5 N'luk sürtünme kuvveti etki ediyor.</p>`,p,[
 ["Kuvvetin yer değiştirmeye bağlı F–x grafiğinin nasıl görüneceğini (işaret ve alan) açıklayınız.","F = −5 N sabit; grafik eksenin altında dikdörtgendir; alan 40 birim (negatif).","Eksen altında sabit kuvvet","Alanın işareti"],
 ["Sürtünme kuvvetinin yaptığı işi ve cismin kinetik enerjisindeki değişimi yazınız.","W = −40 J; kinetik enerji 40 J azalır.","İş değeri","Kinetik enerji değişimi"]]),
p=>U("10.2.1","Asansör kuvveti",`<p>Kütlesi 20 kg olan bir yük, bir vinçle sabit hızla 6 m yukarı çıkarılıyor. (g = 10 m/s²)</p>`,p,[
 ["Vincin uyguladığı kuvvetin büyüklüğünü bulup F–x grafiğini çiziniz.","F = mg = 200 N; 0–6 m arasında sabit 200 N çizgisi.","Kuvvet değeri","Grafik"],
 ["Grafiği kullanarak vincin yaptığı işi ve yer çekiminin yaptığı işi (işaretiyle) yazınız.","W_vinç = +1200 J; W_çekim = −1200 J.","Vincin işi","Yer çekiminin işi"]])
];
})();
(function(){"use strict";const {U,BT,F}=window.YZF10;
F.A22=[
p=>U("10.2.2","Güç: raf düzenleme",`<p>Bir markette Sevgi 5 kg'lık 7 şeker paketini 1 m, Cem 4 kg'lık 6 un paketini 1,5 m yüksekliğe 10 saniyede sabit hızla yerleştiriyor. (g = 10 m/s²)</p>${BT(["Personel","Paket kütlesi","Adet","Yükselme"],[["Sevgi","5 kg","7","1 m"],["Cem","4 kg","6","1,5 m"]])}`,p,[
 ["Sevgi ve Cem'in yer çekimine karşı yaptıkları işleri ayrı ayrı hesaplayınız.","Sevgi: 7·50·1 = 350 J; Cem: 6·40·1,5 = 360 J.","Sevgi'nin işi","Cem'in işi"],
 ["Harcadıkları güçleri watt cinsinden hesaplayıp karşılaştırınız.","Sevgi 35 W; Cem 36 W; Cem'in gücü biraz daha büyüktür.","Güç hesapları","Karşılaştırma"]]),
p=>U("10.2.2","Güç: motorlar",`<p>Bir depoda iki motor kullanılıyor. Motorlar farklı yükleri kaldırıyor.</p>${BT(["Motor","Yaptığı iş (J)","Süre (s)","Güç (W)"],[["A","2000","10","?"],["B","2000","20","?"],["C","?","5","600"]])}`,p,[
 ["Tablodaki boş değerleri hesaplayarak yazınız.","P_A = 200 W; P_B = 100 W; W_C = 3000 J.","A ve B'nin gücü","C'nin işi"],
 ["A ve B motorlarının aynı işi yapmasına karşın güçlerinin farklı olmasını yorumlayınız.","Güç işin yapılma hızıdır; A aynı işi yarı sürede yaptığından gücü iki katıdır.","Güç tanımı","Süre ilişkisi"]]),
p=>U("10.2.2","Kinetik enerji ve hız",`<p>Kütlesi 2 kg olan bir arabanın hızı 10 m/s'dir. Sürücü hızını 20 m/s'ye çıkarıyor.</p>`,p,[
 ["Başlangıç ve son kinetik enerjileri hesaplayınız.","100 J ve 400 J.","İlk enerji","Son enerji"],
 ["Hız iki katına çıkarken kinetik enerjinin kaç katına çıktığını yazıp nedenini açıklayınız.","4 katına; E_k ∝ v².","Dört kat","Hızın karesiyle orantı"]]),
p=>U("10.2.2","İş–enerji ilişkisi",`<p>Kütlesi 4 kg olan bir cisim sürtünmesiz yatay düzlemde 5 m/s hızla giderken 8 m boyunca hareket yönünde 6 N'luk sabit bir kuvvetle itiliyor.</p>`,p,[
 ["Kuvvetin yaptığı işi ve cismin son kinetik enerjisini hesaplayınız.","W = 48 J; E_son = 50 + 48 = 98 J.","Kuvvetin işi","Son kinetik enerji"],
 ["Cismin son hız büyüklüğünü bulunuz.","½·4·v² = 98 → v = 7 m/s.","Bağıntı","Sonuç"]]),
p=>U("10.2.2","Yatay taşıma",`<p>Bir kargo çalışanı 20 kg'lık bir kutuyu yatay düz yolda 30 m taşıyor; kutuyu yukarı doğru 200 N'luk kuvvetle sabit tutarak yürüyor.</p>`,p,[
 ["Çalışanın kutuya uyguladığı kuvvetin yaptığı işi bulunuz ve fizikteki anlamda iş yapılıp yapılmadığını belirtiniz.","Kuvvet yer değiştirmeye dik olduğundan W = 0; fiziksel anlamda iş yapılmaz.","W = 0","Dik kuvvet gerekçesi"],
 ["Çalışanın yorulmasına karşın işin sıfır çıkmasını açıklayınız.","Yorgunluk kasların enerji harcamasından gelir; fiziksel iş yalnızca yer değiştirme yönündeki kuvvetle hesaplanır.","Kas enerjisi","Fiziksel iş tanımı"]]),
p=>U("10.2.2","Potansiyel enerji değişimi",`<p>Kütlesi 3 kg olan bir saksı 5 m yüksekliğindeki bir balkonda duruyor. Daha sonra 2 m yüksekliğindeki bir tezgâhın üzerine indiriliyor. (g = 10 m/s²; referans yer düzeyi)</p>`,p,[
 ["Saksının iki konumdaki çekim potansiyel enerjilerini hesaplayınız.","150 J ve 60 J.","Balkonda","Tezgâhta"],
 ["Potansiyel enerji değişimini işaretiyle yazınız ve yer çekiminin yaptığı işle ilişkilendiriniz.","ΔE_p = −90 J; yer çekimi +90 J iş yapmıştır.","Değişim","Yer çekimi işi"]]),
p=>U("10.2.2","Güç ve verimli kullanım",`<p>Bir ev asansörü 400 kg'lık yükü 15 m yüksekliğe 20 saniyede sabit hızla çıkarıyor. (g = 10 m/s²)</p>`,p,[
 ["Asansörün yükü kaldırırken yaptığı işi hesaplayınız.","W = 4000·15 = 60 000 J.","Kuvvet (4000 N)","İş değeri"],
 ["Asansör motorunun gücünü hesaplayınız.","P = 60 000/20 = 3000 W.","Güç bağıntısı","Sonuç"]])
];
F.A23=[
p=>U("10.2.3","Enerji dönüşümleri: şarj istasyonu",`<p>Bir hidroelektrik santralinde üretilen elektrik, şarj istasyonuna iletiliyor. Aracı şarj eden Ece, yola çıkınca motordan hafif bir uğultu duyuyor.</p>${BT(["Olay","Başlangıç enerjisi","Sonuç enerjisi"],[["Dönen türbin jeneratörü çalıştırır","?","?"],["Bataryada enerji depolanır","?","?"],["Motorun titreşen parçaları havayı titreştirir","?","?"]])}`,p,[
 ["Tablodaki her olay için başlangıç ve sonuç enerji biçimlerini yazınız.","1: Kinetik → Elektrik; 2: Elektrik → Kimyasal; 3: Kinetik → Ses.","1. olay","2. ve 3. olaylar"],
 ["Santralde suyun hareketinden önceki enerji biçimini ve dönüşüm zincirini yazınız.","Su barajda çekim potansiyel enerjiye sahiptir: Çekim pot. → Kinetik → Elektrik.","Potansiyel enerji","Dönüşüm zinciri"]]),
p=>U("10.2.3","Sürtünme ve ısı",`<p>Yatay zeminde kayan bir sandık bir süre sonra duruyor. Sandığın ve zeminin sıcaklığının bir miktar arttığı ölçülüyor.</p>`,p,[
 ["Sandığın başlangıç kinetik enerjisine ne olduğunu açıklayınız.","Kinetik enerji sürtünme nedeniyle ısı enerjisine (iç enerjiye) dönüşür.","Isıya dönüşüm","Sürtünmenin rolü"],
 ["Bu dönüşümde toplam enerjinin korunup korunmadığını yazınız.","Korunur; mekanik enerji azalır, ısı artar, toplam sabittir.","Korunum","Gerekçe"]]),
p=>U("10.2.3","Çekim ve esneklik potansiyeli",`<p>Bir oyuncakta yay sıkıştırılıp bırakılınca top yukarı fırlıyor ve belirli bir yüksekliğe çıkıyor.</p>`,p,[
 ["Yayın sıkışmış hâlinde, topun en yüksek noktasında ve fırlatma anında depolu/kazanılan enerji biçimlerini yazınız.","Sıkışmış yay: esneklik pot.; fırlarken: kinetik; tepe noktasında: çekim pot.","Esneklik","Kinetik ve çekim pot."],
 ["Esneklik potansiyel enerji ile çekim potansiyel enerjinin neye bağlı olduğunu karşılaştırınız.","Esneklik: yay sabiti ve şekil değişimi; çekim: kütle ve yükseklik.","Esneklik için","Çekim için"]]),
p=>U("10.2.3","Verim ve enerji kaybı",`<p>Bir sebze doğrama motoruna 400 J elektrik enerjisi veriliyor; 100 J'lük kısmı yararlı kinetik enerji olarak kullanılıyor, kalanı ısı ve ses olarak çevreye yayılıyor.</p>`,p,[
 ["Motorun verimini yüzde olarak hesaplayınız.","Verim = 100/400 = %25.","Bağıntı","Sonuç"],
 ["Kayıp enerjinin hangi biçimlere dönüştüğünü yazınız ve verimi artırmak için bir öneri veriniz.","300 J ısı ve ses; sürtünmeyi azaltma/bakım/yağlama.","Dönüşen biçimler","Öneri"]]),
p=>U("10.2.3","Enerji biçimleri tablosu",`<p>Bir kuru üzüm üreticisinin tesisinde güneş, rüzgâr ve elektrikli aletler kullanılıyor.</p>${BT(["Olay","Enerji dönüşümü"],[["Güneş panelinin elektrik üretmesi","?"],["Rüzgâr türbininin dönmesi","?"],["Ütünün ısınması","?"]])}`,p,[
 ["Tablodaki dönüşümleri yazınız.","Işık → Elektrik; Rüzgârın kinetik enerjisi → Türbinin kinetik enerjisi (→ elektrik); Elektrik → Isı.","İlk iki dönüşüm","Üçüncü dönüşüm"],
 ["Bu dönüşümlerin ortak noktasını (enerji korunumu) yazınız.","Enerji yoktan var edilemez, yok edilemez; biçim değiştirir.","Korunum","Ortak yorum"]])
];
F.A24=[
p=>U("10.2.4","Serbest bırakılan cisim",`<p>Kütlesi 2 kg olan bir top 20 m yükseklikten serbest bırakılıyor. (g = 10 m/s²; sürtünmeler ihmal; referans yer düzeyi)</p>`,p,[
 ["Topun başlangıçtaki mekanik enerjisini ve 10 m yüksekte iken kinetik enerjisini bulunuz.","E_m = 400 J; 10 m'de E_p = 200 J → E_k = 200 J.","Mekanik enerji","10 m'de kinetik enerji"],
 ["Topun yere çarpma hızını bulunuz.","½·2·v² = 400 → v = 20 m/s.","Enerji korunumu","Hız"]]),
p=>U("10.2.4","Eğik düzlem",`<p>Sürtünmesiz bir eğik düzlemin 5 m yüksekliğindeki tepesinden bırakılan bir cisim aşağı kayıyor. (g = 10 m/s²)</p>`,p,[
 ["Cismin eğik düzlemin alt ucundaki hızını bulunuz.","mgh = ½mv² → v = √(2gh) = 10 m/s.","Korunum bağıntısı","Hız"],
 ["Aynı yükseklikten daha uzun fakat sürtünmesiz başka bir eğik düzleme bırakılırsa alt uçtaki hızın nasıl değişeceğini açıklayınız.","Değişmez; hız yalnız yüksekliğe bağlıdır.","Değişmez","Yükseklik gerekçesi"]]),
p=>U("10.2.4","Sarkaç",`<p>Kütlesi 1 kg olan bir sarkaç, en alt noktaya göre 0,8 m yükseğe çekilip bırakılıyor. (g = 10 m/s²; sürtünme ihmal)</p>`,p,[
 ["Sarkacın en alt noktadaki hızını hesaplayınız.","v = √(2·10·0,8) = 4 m/s.","Bağıntı","Hız"],
 ["Sarkacın en üst ve en alt noktalarındaki kinetik ve potansiyel enerjileri tabloda karşılaştırınız.","Üstte E_k = 0, E_p = 8 J; altta E_k = 8 J, E_p = 0.","Üst nokta","Alt nokta"]]),
p=>U("10.2.4","Sürtünmeli kayış",`<p>Kütlesi 2 kg olan bir paket, 5 m yükseklikteki bir kaydıraktan bırakılıyor ve alt uçta 8 m/s hızla çıkıyor. (g = 10 m/s²)</p>`,p,[
 ["Başlangıç mekanik enerjisini ve alt uçtaki kinetik enerjiyi hesaplayınız.","E_başl = 100 J; E_k = ½·2·64 = 64 J.","Başlangıç","Son"],
 ["Sürtünme nedeniyle kaybolan mekanik enerjiyi bulup nereye dönüştüğünü yazınız.","36 J; ısı enerjisine.","Kayıp","Dönüşüm"]]),
p=>U("10.2.4","Yaylı fırlatıcı",`<p>Yay sabiti 100 N/m olan bir yay 0,4 m sıkıştırılıp 1 kg'lık bir top fırlatılıyor. Yatay sürtünmesiz zeminde top yaydan ayrılıyor.</p>`,p,[
 ["Yayda depolanan esneklik potansiyel enerjisini hesaplayınız.","E = ½kx² = 8 J.","Bağıntı","Değer"],
 ["Topun yaydan ayrılırkenki hızını bulunuz.","½·1·v² = 8 → v = 4 m/s.","Enerji korunumu","Hız"]]),
p=>U("10.2.4","Hız treni",`<p>Kütlesi 2 kg olan bir oyuncak vagon sürtünmesiz bir yolda A noktasından (20 m yükseklik) durgun bırakılıyor. B noktası 5 m, C noktası zemin düzeyindedir. (g = 10 m/s²)</p>${BT(["Nokta","Yükseklik (m)","E_p (J)","E_k (J)"],[["A","20","?","?"],["B","5","?","?"],["C","0","?","?"]])}`,p,[
 ["Tablodaki boş değerleri doldurunuz.","A: 400 J, 0; B: 100 J, 300 J; C: 0, 400 J.","A ve B","C"],
 ["Vagonun C noktasındaki hızını bulunuz ve mekanik enerjinin her noktada neden aynı olduğunu açıklayınız.","v = 20 m/s; sürtünme olmadığından mekanik enerji korunur (400 J).","Hız","Korunum açıklaması"]])
];
F.A25=[
p=>U("10.2.5","Enerji kaynakları: belediye",`<p>Bir belediye, çevreye zarar vermeden uzun vadede sürdürülebilir elektrik üretmek istiyor. Komisyon, kaynaklar için aşağıdaki tabloyu oluşturdu.</p>${BT(["Kaynak","Çevresel etki","Yenilenebilir mi?","Birim maliyet"],[["Güneş","Çok az","Evet","Orta"],["Rüzgâr","Az","Evet","Orta"],["Kömür","Yüksek","Hayır","Düşük"],["Doğal gaz","Orta","Hayır","Düşük"]])}`,p,[
 ["Çevreye en az zarar veren ve sürdürülebilir olan kaynakları belirtiniz ve her birinin bir dezavantajını yazınız.","Güneş (gece/bulut etkisi, geniş alan); rüzgâr (rüzgâra bağımlılık, gürültü).","Kaynakların seçimi","Dezavantajlar"],
 ["Çevre zararını dikkate almadan kısa vadede ucuz kaynakları seçerlerse hangilerini tercih edeceklerini ve nedenini yazınız.","Kömür ve doğal gaz; birim maliyetleri düşüktür; fakat yenilenemez ve çevreye zararlıdır.","Seçim","Gerekçe"]]),
p=>U("10.2.5","Yenilenebilir ve yenilenemeyen kaynaklar",`<p>Bir ilçe, jeotermal, hidroelektrik, petrol ve uranyum kaynaklarından elektrik üretmeyi karşılaştırıyor.</p>${BT(["Kaynak","Yenilenebilir","Yenilenemez"],[["Jeotermal","?","?"],["Hidroelektrik","?","?"],["Petrol","?","?"],["Uranyum","?","?"]])}`,p,[
 ["Tabloda kaynakları sınıflandırınız.","Jeotermal ve hidroelektrik yenilenebilir; petrol ve uranyum yenilenemez.","Yenilenebilir","Yenilenemez"],
 ["Yenilenemeyen kaynaklara bağımlılığı azaltmak için ilçenin yapabileceği iki uygulama yazınız.","Güneş/rüzgâr yatırımı, enerji tasarrufu ve verimli cihaz kullanımı.","Birinci uygulama","İkinci uygulama"]])
];
})();
(function(){"use strict";const {PUSH,F}=window.YZF10;
const pts=n=>{const b=Math.floor(100/n),r=100-b*n;return Array.from({length:n},(_,i)=>b+(i>=n-r?1:0))};
const S=[
 {b:"Hareket ve Enerji Atölyesi",g:"Bir bilim lisesi fizik atölyesinde öğrenciler düşen cisimleri, iş–enerji ilişkilerini ve enerji kaynaklarını inceliyor.",t:"1.5×1, 1.6×2, 2.1, 2.2, 2.3, 2.4, 2.5",l:[["A15",0],["A16",0],["A16",1],["A21",0],["A22",0],["A23",0],["A24",0],["A25",0]]},
 {b:"Spor Salonunda Fizik",g:"Bir spor kompleksinde atışlar, kuvvet–yer değiştirme ilişkileri, güç ve enerji dönüşümleri inceleniyor.",t:"1.6×2, 2.1×2, 2.2×2, 2.3, 2.4",l:[["A16",2],["A16",3],["A21",1],["A21",2],["A22",1],["A22",2],["A23",1],["A24",1]]},
 {b:"Fabrika Gezisi",g:"Öğrenciler bir fabrikada iş ve enerji dönüşümlerini gözlemliyor.",t:"1.6, 2.1×2, 2.2, 2.3, 2.4",l:[["A16",4],["A21",3],["A21",4],["A22",3],["A23",2],["A24",2]]},
 {b:"Depo ve Enerji",g:"Bir depoda işlemler, kayıplar ve enerji kaynakları inceleniyor.",t:"1.6, 2.1, 2.2, 2.3, 2.4×2, 2.5",l:[["A16",5],["A21",5],["A22",4],["A23",3],["A24",3],["A24",4],["A25",1]]},
 {b:"Laboratuvar Gözlemleri",g:"Fizik laboratuvarında serbest düşme, atış ve enerji deneyleri yapılıyor.",t:"1.5, 1.6, 2.1, 2.2, 2.3, 2.4",l:[["A15",1],["A16",6],["A21",6],["A22",5],["A23",4],["A24",5]]}
];
S.forEach((s,i)=>{const P=pts(s.l.length);PUSH(i+1,s.b,"Hareket, iş, enerji ve güç",s.g+" "+s.l.length+" soru · Ders çıktıları: FİZ.10 "+s.t+".",s.l.map(([bk,k],j)=>F[bk][k](P[j])))});
})();
