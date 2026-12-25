(function(){"use strict";
const {BT}=window.YZH;
const LST=[];const CFG={ders:"MATEMATİK",kisa:"Matematik",sinif:11,kod:"MAT.11",sure:40};
(window.YZSET=window.YZSET||[]).push({cfg:CFG,list:LST});
const sum=a=>a.reduce((x,y)=>x+y.p,0);
const KR=(p,...l)=>{const n=l.length,b=Math.floor(p/n);return l.map((t,i)=>[t,i<n-1?b:p-b*(n-1)])};
const dist=(p,n)=>{const b=Math.floor(p/n),r=p-b*n;return Array.from({length:n},(_,i)=>b+(i<r?1:0))};
const U=(k,b,c,p,a)=>{const P=dist(p,a.length);const al=a.map((t,i)=>({s:t[0],p:P[i],kr:KR(P[i],...t.slice(2)),o:t[1]}));return{k:"MAT."+k,b,c,p:sum(al),a:al}};
const RENK=["#2A7F9E","#7A5BA8","#2E7A52","#C2603B","#B8860B"];
const PUSH=(i,baslik,tema,giris,q)=>{const s=q.reduce((x,y)=>x+y.p,0);if(s!==100)console.error("PUAN HATASI 11",baslik,s);q.forEach(x=>x.a.forEach(y=>{const t=y.kr.reduce((u,v)=>u+v[1],0);if(t!==y.p)console.error("KRITER HATASI 11",baslik,x.k,y.s.slice(0,30),t,y.p)}));LST.push({id:"t11_"+i,no:i,baslik,tema,renk:RENK[(i-1)%RENK.length],giris,q})};
const BLU="#2A7F9E",RED="#C2603B",GRN="#2E7A52";
const FG=o=>`<div class="hrk">${MG(o)}</div>`;
const GG=o=>`<div class="hrk">${Vgeo(o)}</div>`;
const NT=`<p class="bzn">Şekiller ölçekli değildir; sayısal değerler temsilîdir.</p>`;
window.YM11={U,PUSH,BT,FG,GG,NT,BLU,RED,GRN,B:{}};
})();
(function(){"use strict";const {U,BT,FG,GG,NT,BLU,RED,GRN,B}=window.YM11;const PIX=Math.PI;
const VB=a=>`<div class="hrk">${Vbirim({a:a,t:"Birim çember"})}</div>`;
/* 11.1.1.2 */
B.Y=[p=>U("11.1.1.2","Açı ölçü birimleri",`<p>Bir lunaparktaki dönme dolap, çember üzerinde eşit aralıklı 12 kabine sahiptir. Bir kabin bir sonraki kabinin yerine geldiğinde dolap, merkez etrafında bir "adım" dönmüş olur.</p>${VB(30)}`,p,[
 ["Dolabın bir adımda döndüğü açıyı derece ve radyan cinsinden bulunuz.","360°/12 = 30°; 30° = π/6 rad.","Derece","Radyan"],
 ["Dolap 5 adım dönerse bu açıyı radyan cinsinden yazınız. (180° = π rad)","5·30° = 150° → 150·π/180 = 5π/6 rad.","Derece","Radyan dönüşümü"],
 ["Bir kabin 7π/6 radyanlık açı dönmüşse kaç adım ilerlemiştir? Dönüşüm bağıntısını yazarak gösteriniz.","7π/6 = 210° → 210/30 = 7 adım.","Derece dönüşümü","Adım sayısı"]])];
/* 11.1.2.1 */
B.T1=[p=>U("11.1.2.1","Birim çember ve trigonometrik oranlar",`<p>Birim çemberde başlangıç kenarı pozitif x ekseni olan θ açısının bitim kenarı çemberi P(cos θ, sin θ) noktasında keser. Aşağıda θ = 120° için şekil verilmiştir.</p>${VB(120)}${NT}`,p,[
 ["P noktasının koordinatlarını (cos 120°, sin 120°) bulunuz. (θ'nin 60° ile ilişkisinden yararlanınız.)","P(−1/2, √3/2); 120° ikinci bölgededir, cos negatif, sin pozitiftir.","Bölge işareti","Doğru koordinatlar"],
 ["tan 120° değerini hesaplayınız.","tan 120° = sin/cos = (√3/2)/(−1/2) = −√3.","Bağıntı","Sonuç"],
 ["Aynı çemberde θ = 210° için sin, cos ve tan değerlerinin işaretlerini nedenleriyle yazınız.","210° üçüncü bölgededir: sin < 0, cos < 0, tan > 0.","Bölge","İşaretler"]])];
/* 11.1.2.2 kosinüs teoremi */
B.T2=[
p=>U("11.1.2.2","Kosinüs teoremi: iki gemi",`<p>Bir limandan aynı anda iki gemi hareket ediyor. A gemisi 5 km, B gemisi 8 km yol alıyor ve yolları arasındaki açı 60°'dir.</p>${GG({h:170,p:{O:[60,140],A:[250,140],B:[170,40]},poly:[[["O","A","B"],BLU,.15]],l:[["O","A",{t:"5 km",o:[0,16]}],["O","B",{t:"8 km",o:[-16,-2]}],["A","B",{c:RED,d:1,t:"?",o:[14,0]}]],ang:[{v:"O",a:"A",b:"B",l:"60°",r:22}],lb:{O:"Liman"}})}${NT}`,p,[
 ["Gemiler arasındaki uzaklığı kosinüs teoremiyle hesaplayınız.","c² = 5² + 8² − 2·5·8·cos 60° = 25 + 64 − 40 = 49 → c = 7 km.","Teorem","Yerine koyma","Sonuç"],
 ["Yollar arasındaki açı 120° olsaydı uzaklık nasıl değişirdi? Hesaplayınız.","c² = 25 + 64 + 40 = 129 → c = √129 ≈ 11,4 km; uzaklık artar.","Hesaplama","Yorum"],
 ["Bir tarlanın kenar uzunlukları 3 km, 5 km ve 7 km ise en büyük açısı kaç derecedir?","cos θ = (9+25−49)/(2·3·5) = −1/2 → θ = 120°.","Bağıntı","Sonuç"]]),
p=>U("11.1.2.2","Kosinüs teoremi: üçgen arsa",`<p>Üçgen şeklindeki bir arsanın iki kenarı 5 m ve 3 m, bu kenarlar arasındaki açı 120°'dir.</p>${GG({h:160,p:{A:[50,130],B:[250,130],C:[150,30]},poly:[[["A","B","C"],GRN,.15]],l:[["A","C",{t:"5 m",o:[-14,-2]}],["B","C",{t:"3 m",o:[14,-2]}],["A","B",{c:RED,d:1,t:"?",o:[0,16]}]],ang:[{v:"C",a:"A",b:"B",l:"120°",r:20}]})}${NT}`,p,[
 ["Üçüncü kenarın uzunluğunu bulunuz.","c² = 25 + 9 − 2·5·3·cos 120° = 34 + 15 = 49 → c = 7 m.","Teorem","Yerine koyma","Sonuç"],
 ["Kenarları 4, 5 ve 6 birim olan üçgende en büyük açının kosinüsünü bulunuz.","cos θ = (16+25−36)/(2·4·5) = 5/40 = 1/8.","Bağıntı","Sonuç"],
 ["Bu üçgen dar mı, dik mi, geniş açılı mıdır? Gerekçelendiriniz.","cos θ = 1/8 > 0 → en büyük açı dardır; üçgen dar açılıdır.","İşaret","Gerekçe"]])];
/* 11.1.2.3 sinüs teoremi */
B.T3=[
p=>U("11.1.2.3","Sinüs teoremi: gözetleme kuleleri",`<p>ABC üçgeninde |BC| = a = 10 m, A = 30° ve B = 45°'dir.</p>${GG({h:160,p:{A:[40,130],B:[260,130],C:[200,30]},poly:[[["A","B","C"],BLU,.15]],l:[["B","C",{t:"10",o:[16,0]}],["A","B"],["A","C",{c:RED,d:1,t:"b",o:[-12,-4]}]],ang:[{v:"A",a:"B",b:"C",l:"30°",r:26},{v:"B",a:"A",b:"C",l:"45°",r:20}]})}${NT}`,p,[
 ["b = |AC| kenarının uzunluğunu sinüs teoremiyle bulunuz.","b/sin 45° = 10/sin 30° → b = 10·(√2/2)/(1/2) = 10√2 m.","Teorem","Yerine koyma","Sonuç"],
 ["ABC üçgeninin çevrel çemberinin yarıçapını bulunuz.","2R = a/sin A = 10/(1/2) = 20 → R = 10 m.","Bağıntı","Sonuç"],
 ["C açısının ölçüsünü bulunuz.","C = 180° − 30° − 45° = 105°.","İç açılar toplamı","Sonuç"]]),
p=>U("11.1.2.3","Sinüs teoremi: balon ve izleyiciler",`<p>ABC üçgeninde A = 60°, B = 45° ve |BC| = √6 birimdir.</p>${GG({h:160,p:{A:[40,130],B:[260,130],C:[170,30]},poly:[[["A","B","C"],GRN,.15]],l:[["B","C",{t:"√6",o:[16,0]}],["A","B"],["A","C",{c:RED,d:1,t:"?",o:[-12,-4]}]],ang:[{v:"A",a:"B",b:"C",l:"60°",r:26},{v:"B",a:"A",b:"C",l:"45°",r:20}]})}${NT}`,p,[
 ["|AC| uzunluğunu bulunuz.","|AC|/sin 45° = √6/sin 60° → |AC| = √6·(√2/2)/(√3/2) = 2 birim.","Teorem","Yerine koyma","Sonuç"],
 ["C açısını ve çevrel çemberin yarıçapını bulunuz.","C = 75°; 2R = √6/(√3/2) = 2√2 → R = √2.","C açısı","Yarıçap"]]),
p=>U("11.1.2.3","Sinüs teoremi: köprü direği",`<p>Bir köprünün dik bir ayağı ABC üçgeniyle modellenmiştir: B = 90°, A = 30° ve |BC| = 8 m.</p>${GG({h:160,p:{A:[40,130],B:[240,130],C:[240,30]},poly:[[["A","B","C"],RED,.12]],l:[["B","C",{t:"8",o:[16,0]}],["A","B"],["A","C",{c:BLU,d:1,t:"b",o:[-12,-4]}]],ang:[{v:"B",a:"A",b:"C",sq:1,r:10},{v:"A",a:"B",b:"C",l:"30°",r:26}],lb:{}})}${NT}`,p,[
 ["|AC| kenarını sinüs teoremiyle bulunuz.","|AC|/sin 90° = 8/sin 30° → |AC| = 16 m.","Teorem","Yerine koyma","Sonuç"],
 ["Çevrel çemberin yarıçapını bulunuz ve B = 90° olduğundan |AC|'nin çemberin neyi olduğunu açıklayınız.","2R = 16 → R = 8 m; dik açının karşısındaki kenar çevrel çemberin çapıdır.","Yarıçap","Çap ilişkisi"]])];
/* 11.1.2.4 grafikler */
B.T4=[
p=>U("11.1.2.4","Trigonometrik grafik: f(x) = 2sin x + 1",`<p>Bir kıyıda su seviyesindeki değişim f(x) = 2 sin x + 1 fonksiyonuyla modellenmiştir (x radyan). Grafiği verilmiştir.</p>${FG({t:"f(x) = 2 sin x + 1",xr:[0,2*PIX],yr:[-2,4],sx:PIX/2,sy:1,fx:x=>{const k=Math.round(x/(PIX/2));return k?(k===1?"π/2":k===2?"π":k===3?"3π/2":"2π"):"0"},f:[{fn:x=>2*Math.sin(x)+1,c:BLU,l:"f",lx:PIX/2+.2}]})}${NT}`,p,[
 ["Fonksiyonun periyodunu, genliğini, en büyük ve en küçük değerini bulunuz.","Periyot 2π; genlik 2; en büyük 3, en küçük −1.","Periyot ve genlik","En büyük/küçük"],
 ["x = 0, π/2, π, 3π/2, 2π için değer tablosu oluşturunuz.","f: 1, 3, 1, −1, 1.","Tablo","Doğru değerler"],
 ["Grafikteki ortalama (denge) değeri y = 1 doğrusunun anlamını yorumlayınız.","Su seviyesi, ortalama değer 1 çevresinde ±2 salınır.","Denge değeri","Yorum"]]),
p=>U("11.1.2.4","Trigonometrik grafik: g(x) = cos 2x",`<p>Bir salıncağın denge noktasına göre yatay konumu g(x) = cos 2x biçiminde modellenmiştir (x radyan, 0 ≤ x ≤ π).</p>${NT}`,p,[
 ["g fonksiyonunun periyodunu ve en büyük, en küçük değerini bulunuz.","Periyot 2π/2 = π; en büyük 1, en küçük −1.","Periyot","Uç değerler"],
 ["x = 0, π/4, π/2, 3π/4, π için tablo oluşturup grafiği çiziniz.","Değerler: 1, 0, −1, 0, 1; noktalar birleştirilip kosinüs eğrisi çizilir.","Tablo","Grafik"],
 ["g(x) = 0 denkleminin [0, π] aralığındaki çözümlerini yazınız.","x = π/4 ve x = 3π/4.","Birinci kök","İkinci kök"]]),
p=>U("11.1.2.4","Trigonometrik grafik: tanjant",`<p>Bir eğim ölçerin gösterdiği değer h(x) = tan x ile modellenmiştir (−π/2 < x < π/2).</p>${FG({t:"h(x) = tan x",xr:[-PIX/2,PIX/2],yr:[-4,4],sx:PIX/4,sy:2,fx:x=>{const k=Math.round(x/(PIX/4));return k===0?"0":k===1?"π/4":k===-1?"−π/4":k===2?"π/2":"−π/2"},f:[{fn:Math.tan,c:RED,l:"h",lx:.9}]})}${NT}`,p,[
 ["Grafikten h(x)'in periyodunu ve düşey asimptotlarının denklemlerini yazınız.","Periyot π; asimptotlar x = π/2 + kπ.","Periyot","Asimptotlar"],
 ["h(0), h(π/4) ve h(−π/4) değerlerini bulunuz.","0, 1 ve −1.","İlk değer","Diğer iki değer"],
 ["Fonksiyonun artan mı azalan mı olduğunu açıklayınız.","(−π/2, π/2) aralığında artandır; grafik soldan sağa yükselir.","Yön","Gerekçe"]]),
p=>U("11.1.2.4","Trigonometrik grafik: sin x ve cos x",`<p>Aynı eksende y = sin x ve y = cos x grafikleri çizilmiştir. Mavi eğri sinüs, kırmızı eğri kosinüs fonksiyonuna aittir.</p>${FG({t:"sin x ve cos x",xr:[0,2*PIX],yr:[-1.5,1.5],sx:PIX/2,sy:.5,fx:x=>{const k=Math.round(x/(PIX/2));return k?(k===1?"π/2":k===2?"π":k===3?"3π/2":"2π"):"0"},f:[{fn:Math.sin,c:BLU,l:"sin",lx:1.2},{fn:Math.cos,c:RED,l:"cos",lx:.3}]})}${NT}`,p,[
 ["[0, 2π] aralığında grafiklerin kesiştiği x değerlerini bulunuz.","x = π/4 ve x = 5π/4.","Birinci kesişim","İkinci kesişim"],
 ["Bu kesişim noktalarındaki ortak değeri bulunuz.","π/4'te √2/2; 5π/4'te −√2/2.","İlk değer","İkinci değer"],
 ["Hangi aralıkta sin x > cos x olduğunu grafikten belirleyiniz.","(π/4, 5π/4) aralığında.","Aralık","Gerekçe"]])];
/* 11.1.2.5 ters trig */
B.T5=[
p=>U("11.1.2.5","Ters trigonometrik fonksiyonlar: değerler",`<p>Ters fonksiyonlar: arcsin x ∈ [−π/2, π/2], arccos x ∈ [0, π], arctan x ∈ (−π/2, π/2).</p>`,p,[
 ["arcsin(1/2), arccos(−1/2) ve arctan(1) değerlerini bulunuz.","π/6; 2π/3; π/4.","İlk iki değer","Üçüncü değer"],
 ["arcsin(−√3/2) neden −π/3'tür? Değer aralığıyla açıklayınız.","sin(−π/3) = −√3/2 ve −π/3 ∈ [−π/2, π/2].","Doğru değer","Aralık gerekçesi"],
 ["arccos(−1/2) değeri −2π/3 olabilir mi? Gerekçelendiriniz.","Hayır; arccos'un değer aralığı [0, π]'dir.","Sonuç","Aralık"]]),
p=>U("11.1.2.5","Ters trigonometrik: rampa",`<p>Bir rampanın zemin ile yaptığı açı θ = arccos(3/5)'tir.</p>${GG({h:150,p:{A:[40,120],B:[190,120],C:[190,30]},poly:[[["A","B","C"],GRN,.15]],l:[["A","B",{t:"3k",o:[0,16]}],["B","C",{t:"4k",o:[14,0]}],["A","C",{t:"5k",o:[-14,-6],c:RED}]],ang:[{v:"A",a:"B",b:"C",l:"θ",r:24},{v:"B",a:"A",b:"C",sq:1,r:10}]})}${NT}`,p,[
 ["sin θ ve tan θ değerlerini bulunuz.","3-4-5 üçgeninden sin θ = 4/5; tan θ = 4/3.","sin","tan"],
 ["Rampa 10 m uzunluğunda ise ulaştığı yüksekliği bulunuz.","Yükseklik = 10·sin θ = 8 m.","Bağıntı","Sonuç"],
 ["θ açısını arcsin ve arctan türünden de yazınız.","θ = arcsin(4/5) = arctan(4/3).","arcsin","arctan"]]),
p=>U("11.1.2.5","Ters trigonometrik: merdiven",`<p>5 m uzunluğundaki bir merdiven, yerden 4 m yüksekliğe uzanacak biçimde duvara dayanmıştır.</p>`,p,[
 ["Merdivenin zeminle yaptığı açının sinüsünü yazarak açıyı arcsin ile ifade ediniz.","sin θ = 4/5 → θ = arcsin(4/5).","Oran","Açı ifadesi"],
 ["Merdivenin duvardan uzaklığını bulunuz ve cos θ'yı yazınız.","Uzaklık = 3 m; cos θ = 3/5.","Uzaklık","cos θ"],
 ["Aynı açıyı arctan ile yazınız.","θ = arctan(4/3).","Oran","Açı ifadesi"]]),
p=>U("11.1.2.5","Ters fonksiyon için tanım aralığı",`<p>y = sin x fonksiyonu tüm reel sayılarda bire bir değildir. Örneğin sin(π/6) = sin(5π/6) = 1/2'dir.</p>`,p,[
 ["sin x'in ters fonksiyonunun tanımlanabilmesi için neden tanım aralığı kısıtlanır? Açıklayınız.","Bire bir olması gerekir; [−π/2, π/2] aralığında bire bir ve örtendir.","Bire bir koşulu","Kısıtlı aralık"],
 ["arcsin(sin(5π/6)) değerini bulunuz ve 5π/6 olmamasının nedenini açıklayınız.","sin(5π/6) = 1/2; arcsin(1/2) = π/6; çünkü arcsin değerleri [−π/2, π/2] aralığındadır.","Değer","Gerekçe"],
 ["sin(arcsin(0,3)) ifadesinin değerini yazınız.","0,3; çünkü 0,3 ∈ [−1, 1].","Değer","Gerekçe"]]),
p=>U("11.1.2.5","Ters tanjant ve eğim açısı",`<p>Bir yolun eğimi %75'tir (yatayda 4 m ilerlendiğinde 3 m yükselir).</p>`,p,[
 ["Yolun yatayla yaptığı açıyı arctan ile ifade ediniz.","tan θ = 3/4 → θ = arctan(3/4).","Oran","Açı ifadesi"],
 ["sin θ ve cos θ değerlerini bulunuz.","Hipotenüs 5: sin θ = 3/5; cos θ = 4/5.","sin","cos"],
 ["Yolun uzunluğu 100 m ise yükselişi kaç metredir?","100·sin θ = 60 m.","Bağıntı","Sonuç"]])];
})();
(function(){"use strict";const {U,BT,FG,GG,NT,BLU,RED,GRN,B}=window.YM11;
const AX=(t,xr,yr,o)=>FG(Object.assign({t,xr,yr,sx:1,sy:1,w:300,h:220},o||{}));
/* 11.2.1.1 uzaklık */
B.A1=[
p=>U("11.2.1.1","İki nokta arası uzaklık: köyler",`<p>Haritada bir birim 1 km'dir. A köyü A(1, 2), B köyü B(7, 10) ve C köyü C(7, 2) noktalarındadır.</p>${AX("Köylerin konumu",[0,9],[0,12],{pt:[{x:1,y:2,l:"A"},{x:7,y:10,l:"B",c:RED},{x:7,y:2,l:"C",c:GRN}],sg:[[1,2,7,10,RED,1],[1,2,7,2],[7,2,7,10]]})}${NT}`,p,[
 ["A ve B köyleri arasındaki uzaklığı iki nokta arası uzaklık bağıntısıyla bulunuz.","|AB| = √[(7−1)² + (10−2)²] = √(36+64) = 10 km.","Bağıntı","Yerine koyma","Sonuç"],
 ["|AC| ve |BC| uzaklıklarını bulup ABC üçgeninin türünü gerekçelendiriniz.","|AC| = 6, |BC| = 8; 6²+8² = 10² olduğundan C'de dik açılı üçgendir.","Uzaklıklar","Tür gerekçesi"]]),
p=>U("11.2.1.1","İki nokta arası uzaklık: eşit uzaklıklı nokta",`<p>İki gözetleme kulesi A(−2, 3) ve B(6, −3) noktalarındadır. Bir ekip, x ekseni (kıyı yolu) üzerinde iki kuleye eşit uzaklıkta bir D noktası arıyor.</p>${AX("Kuleler",[-4,8],[-5,5],{pt:[{x:-2,y:3,l:"A"},{x:6,y:-3,l:"B"}],sg:[[-2,3,6,-3,RED,1]]})}${NT}`,p,[
 ["|AB| uzaklığını hesaplayınız.","√(8² + 6²) = 10.","Bağıntı","Sonuç"],
 ["D(x, 0) noktası için |DA| = |DB| eşitliğini kurarak x değerini bulunuz.","(x+2)²+9 = (x−6)²+9 → 4x+4 = −12x+36 → x = 2; D(2, 0).","Eşitlik","Düzenleme","Sonuç"]]),
p=>U("11.2.1.1","İki nokta arası uzaklık: drone rotası",`<p>Bir drone P(0, 0) noktasından Q(3, 4) noktasına, oradan R(9, 12) noktasına uçmaktadır (birim: 100 m).</p>${AX("Drone rotası",[0,10],[0,13],{pt:[{x:0,y:0,l:"P"},{x:3,y:4,l:"Q"},{x:9,y:12,l:"R"}],sg:[[0,0,3,4,BLU],[3,4,9,12,RED]]})}${NT}`,p,[
 ["|PQ| ve |QR| uzunluklarını bulunuz.","|PQ| = 5; |QR| = √(36+64) = 10 birim.","|PQ|","|QR|"],
 ["|PR| uzunluğunu bulup P, Q, R noktalarının doğrusal olup olmadığını gerekçelendiriniz.","|PR| = √(81+144) = 15 = 5 + 10 olduğundan noktalar doğrusaldır.","|PR|","Doğrusallık gerekçesi"]]),
p=>U("11.2.1.1","İki nokta arası uzaklık: yayın kulesi",`<p>Bir yayın kulesi M(2, −1) noktasındadır ve 5 birim yarıçaplı alana sinyal verir. Evler P₁(5, 3), P₂(4, 1) ve P₃(7, 2) noktalarındadır.</p>${AX("Kule ve evler",[-4,9],[-6,6],{pt:[{x:2,y:-1,l:"M",c:RED},{x:5,y:3,l:"P₁"},{x:4,y:1,l:"P₂"},{x:7,y:2,l:"P₃"}]})}${NT}`,p,[
 ["Her evin kuleye uzaklığını hesaplayınız.","|MP₁| = 5; |MP₂| = √8 = 2√2; |MP₃| = √34.","Birinci ev","İkinci ve üçüncü ev"],
 ["Hangi evler sinyal alanındadır? Gerekçelendiriniz.","P₁ sınırda, P₂ içeride; P₃ (√34 ≈ 5,8 > 5) dışarıdadır.","Karşılaştırma","Sonuç"]]),
p=>U("11.2.1.1","İki nokta arası uzaklık: ikizkenar üçgen",`<p>Bir çatı çerçevesi A(0, 0), B(8, 0) ve C(4, 3) köşelerine sahip bir üçgenle modellenmiştir.</p>${AX("Çatı",[-1,9],[-1,5],{pt:[{x:0,y:0,l:"A"},{x:8,y:0,l:"B"},{x:4,y:3,l:"C",c:RED}],sg:[[0,0,8,0],[8,0,4,3],[4,3,0,0]]})}${NT}`,p,[
 ["Kenar uzunluklarını bulunuz.","|AB| = 8; |AC| = √(16+9) = 5; |BC| = 5.","|AB|","|AC| ve |BC|"],
 ["Üçgenin türünü yazınız ve alanını hesaplayınız.","|AC| = |BC| olduğundan ikizkenar; alan = ½·8·3 = 12 birim².","Tür","Alan"]]),
p=>U("11.2.1.1","İki nokta arası uzaklık: paralelkenar",`<p>Bir bahçenin köşeleri A(0, 0), B(5, 2), C(7, 6) ve D(2, 4) noktalarındadır.</p>${AX("Bahçe",[-1,9],[-1,8],{pt:[{x:0,y:0,l:"A"},{x:5,y:2,l:"B"},{x:7,y:6,l:"C"},{x:2,y:4,l:"D"}],sg:[[0,0,5,2],[5,2,7,6],[7,6,2,4],[2,4,0,0]]})}${NT}`,p,[
 ["|AB|, |BC|, |CD| ve |DA| uzunluklarını bulunuz.","|AB| = √29; |BC| = √20; |CD| = √29; |DA| = √20.","İlk iki uzunluk","Son iki uzunluk"],
 ["Bu sonuçlara göre dörtgen için ne söylenebilir? Gerekçelendiriniz.","Karşılıklı kenarlar eşit olduğundan paralelkenardır.","Sonuç","Gerekçe"]])];
/* 11.2.1.2 bölen nokta */
B.A2=[
p=>U("11.2.1.2","Doğru parçasını bölen nokta: içten",`<p>Bir boru hattı A(2, 3) ile B(10, 11) noktaları arasındadır. Bir vana C noktası, A'dan başlayarak hattı |AC| : |CB| = 3 : 1 oranında içten bölmektedir.</p>${AX("Boru hattı",[0,12],[0,13],{pt:[{x:2,y:3,l:"A"},{x:10,y:11,l:"B"}],sg:[[2,3,10,11,BLU]]})}${NT}`,p,[
 ["C noktasının koordinatlarını bulunuz.","C = ((1·2+3·10)/4, (1·3+3·11)/4) = (8, 9).","Bağıntı","Yerine koyma","Sonuç"],
 ["Sonucu |AC| ve |CB| uzunluklarıyla doğrulayınız.","|AC| = √(36+36) = 6√2; |CB| = √(4+4) = 2√2; oran 3 : 1.","Uzunluklar","Oran"]]),
p=>U("11.2.1.2","Doğru parçasını bölen nokta: dıştan",`<p>A(1, 2) ve B(4, 8) noktaları verilmiştir. [AB] doğrusu üzerinde, B'nin ötesinde bir C noktası için |CA| = 2|CB| olmaktadır.</p>${NT}`,p,[
 ["C noktasının koordinatlarını (dıştan bölme) bulunuz.","C = (2B − A)/(2−1) = (8−1, 16−2) = (7, 14).","Bağıntı","Yerine koyma","Sonuç"],
 ["|CA| ve |CB| uzunluklarını bularak oranı kontrol ediniz.","|CA| = √180; |CB| = √45; oran = 2.","Uzunluklar","Oran"]]),
p=>U("11.2.1.2","Orta nokta ve ağırlık merkezi",`<p>Üçgen biçimli bir parkın köşeleri A(1, 2), B(5, 6) ve C(9, 1) noktalarındadır.</p>${AX("Park",[0,10],[0,8],{pt:[{x:1,y:2,l:"A"},{x:5,y:6,l:"B"},{x:9,y:1,l:"C"}],sg:[[1,2,5,6],[5,6,9,1],[9,1,1,2]]})}${NT}`,p,[
 ["[BC] kenarının orta noktasını bulunuz.","D = ((5+9)/2, (6+1)/2) = (7; 3,5).","Bağıntı","Sonuç"],
 ["Üçgenin ağırlık merkezini bulunuz ve [AD] ortancasını hangi oranda böldüğünü yazınız.","G = ((1+5+9)/3, (2+6+1)/3) = (5, 3); köşeden 2 : 1 oranında böler.","G noktası","Oran"]]),
p=>U("11.2.1.2","Doğru parçasını eşit parçalara bölme",`<p>Bir çit hattı A(−3, 1) ile B(6, 10) noktaları arasında çekilecek ve üç eşit uzunlukta bölüme ayrılacaktır.</p>${NT}`,p,[
 ["Bölme noktalarının koordinatlarını bulunuz.","(0, 4) ve (3, 7).","Birinci nokta","İkinci nokta"],
 ["Bölme noktalarının A'ya göre oranlarını yazınız.","İlk nokta 1 : 2, ikinci nokta 2 : 1 oranında böler.","Birinci oran","İkinci oran"]]),
p=>U("11.2.1.2","Köprü ayağının konumu",`<p>Bir köprünün iki ucu A(0, 0) ve B(12, 8) noktalarındadır. Ortadaki ayağın C noktası, |AC| : |CB| = 2 : 3 olacak biçimde yerleştirilecektir.</p>${AX("Köprü",[0,14],[0,10],{pt:[{x:0,y:0,l:"A"},{x:12,y:8,l:"B"}],sg:[[0,0,12,8,BLU]]})}${NT}`,p,[
 ["C noktasının koordinatlarını bulunuz.","C = ((3·0+2·12)/5, (3·0+2·8)/5) = (4,8; 3,2).","Bağıntı","Yerine koyma","Sonuç"],
 ["C'nin A'ya uzaklığının tüm köprü uzunluğuna oranını yazınız.","|AC|/|AB| = 2/5.","Oran","Yorum"]])];
/* 11.2.1.3 doğru işlemleri */
B.A3=[
p=>U("11.2.1.3","Doğruların konumu: yol planı",`<p>Üç yol, d₁: y = 2x + 1, d₂: 2x − y + 5 = 0 ve d₃: x + 2y − 7 = 0 doğrularıyla modellenmiştir.</p>${NT}`,p,[
 ["d₁ ve d₂ yollarının eğimlerini bulup konumlarını belirleyiniz.","m₁ = 2; d₂: y = 2x + 5 → m₂ = 2; eğimler eşit, doğrular paraleldir.","Eğimler","Konum"],
 ["d₁ ile d₃ yollarının dik olup olmadığını gösteriniz.","m₃ = −1/2; m₁·m₃ = −1 olduğundan diktirler.","Eğim","Çarpım"],
 ["d₁ ile d₃'ün kesişim noktasını bulunuz.","y = 2x+1 → x + 2(2x+1) − 7 = 0 → 5x = 5 → x = 1, y = 3; (1, 3).","Denklem","Sonuç"]]),
p=>U("11.2.1.3","Doğru denklemi ve orta dikme",`<p>Bir su borusunun uçları A(1, 2) ve B(5, 10) noktalarındadır. Bu borunun orta noktasından geçen ve boruya dik bir kanal açılacaktır.</p>${NT}`,p,[
 ["AB doğrusunun denklemini yazınız.","m = (10−2)/(5−1) = 2; y − 2 = 2(x − 1) → y = 2x.","Eğim","Denklem"],
 ["Orta noktayı bulunuz.","M = (3, 6).","Hesaplama"],
 ["Kanalın (orta dikmenin) denklemini yazınız.","Eğim −1/2: y − 6 = −(1/2)(x − 3) → x + 2y − 15 = 0.","Dik eğim","Denklem"]]),
p=>U("11.2.1.3","Doğru ve koordinat eksenleri: üçgen",`<p>d: 3x + 4y − 12 = 0 doğrusu koordinat eksenleriyle bir üçgen oluşturmaktadır.</p>${AX("d doğrusu",[-1,6],[-1,5],{f:[{fn:x=>(12-3*x)/4,c:BLU,l:"d",lx:3.5}]})}${NT}`,p,[
 ["Doğrunun eksenleri kestiği noktaları bulunuz.","x ekseni: (4, 0); y ekseni: (0, 3).","x kesim noktası","y kesim noktası"],
 ["Oluşan üçgenin alanını ve hipotenüs uzunluğunu bulunuz.","Alan = ½·4·3 = 6 birim²; hipotenüs = √(16+9) = 5.","Alan","Hipotenüs"]])];
/* 11.2.1.4 nokta-doğru uzaklığı */
B.A4=[
p=>U("11.2.1.4","Bir noktanın doğruya uzaklığı: baz istasyonu",`<p>Bir yol d: 3x + 4y − 10 = 0 doğrusuyla modellenmiştir. Bir baz istasyonu P(2, 3) noktasındadır (birim: 100 m).</p>${NT}`,p,[
 ["Baz istasyonunun yola uzaklığını bulunuz.","|3·2+4·3−10|/√(9+16) = 8/5 = 1,6 birim = 160 m.","Bağıntı","Yerine koyma","Sonuç"],
 ["İstasyon yola 200 m'den yakın mı? Karşılaştırınız.","160 m < 200 m; evet, yakındır.","Karşılaştırma","Sonuç"]]),
p=>U("11.2.1.4","Bir noktanın doğruya uzaklığı: park merkezi",`<p>Bir parkın merkezi O(0, 0) noktasında, çevre yolu ise 5x + 12y − 39 = 0 doğrusu üzerindedir.</p>${NT}`,p,[
 ["O noktasının çevre yoluna uzaklığını bulunuz.","|−39|/√(25+144) = 39/13 = 3 birim.","Bağıntı","Yerine koyma","Sonuç"],
 ["Merkezli 3 birim yarıçaplı çemberle yolun konumunu yorumlayınız.","Uzaklık yarıçapa eşit olduğundan yol çembere teğettir.","Karşılaştırma","Yorum"]]),
p=>U("11.2.1.4","İki paralel doğru arası uzaklık",`<p>İki paralel ray, 3x + 4y − 7 = 0 ve 3x + 4y + 8 = 0 doğrularıyla modellenmiştir.</p>${NT}`,p,[
 ["Doğruların paralel olduğunu gerekçelendiriniz.","Eğimleri eşit (−3/4).","Eğimler","Sonuç"],
 ["İki ray arasındaki uzaklığı bulunuz. (Birinci doğru üzerinden bir nokta seçiniz.)","(1, 1) noktası birinci doğru üzerindedir; |3+4+8|/5 = 3 birim.","Nokta seçimi","Sonuç"]])];
/* 2.1.3+2.1.4 birleşik */
B.A34=[
p=>U("11.2.1.3+11.2.1.4","Dik inen doğru ve uzaklık",`<p>Bir kanal d: 4x + 3y − 12 = 0 doğrusu üzerindedir. Bir köy P(5, 4) noktasındadır ve kanala en kısa yoldan su hattı çekilecektir.</p>${AX("Kanal ve köy",[-1,8],[-1,7],{f:[{fn:x=>(12-4*x)/3,c:BLU,l:"d",lx:1.4}],pt:[{x:5,y:4,l:"P",c:RED}]})}${NT}`,p,[
 ["d doğrusunun eğimini ve P'den d'ye dik doğrunun denklemini yazınız.","m_d = −4/3; dik eğim 3/4: y − 4 = (3/4)(x − 5) → 3x − 4y + 1 = 0.","d'nin eğimi","Dik doğru denklemi"],
 ["P noktasının d doğrusuna uzaklığını bulunuz.","|4·5+3·4−12|/5 = 20/5 = 4 birim.","Bağıntı","Sonuç"],
 ["Su hattının d'ye ulaştığı ayak noktasını bulunuz.","4x+3y=12 ve 3x−4y=−1 → x = 9/5, y = 8/5; H(9/5, 8/5).","Denklem sistemi","Sonuç"]]),
p=>U("11.2.1.3+11.2.1.4","Üçgenin alanı: doğru ve uzaklık",`<p>Üçgen biçimli bir arazinin köşeleri A(0, 0), B(6, 0) ve C(2, 4) noktalarıdır.</p>${AX("Arazi",[-1,7],[-1,5],{pt:[{x:0,y:0,l:"A"},{x:6,y:0,l:"B"},{x:2,y:4,l:"C"}],sg:[[0,0,6,0],[6,0,2,4],[2,4,0,0]]})}${NT}`,p,[
 ["[BC] kenarının doğru denklemini yazınız.","m = (4−0)/(2−6) = −1; y = −x + 6 → x + y − 6 = 0.","Eğim","Denklem"],
 ["A noktasının BC doğrusuna uzaklığını bulunuz.","|0+0−6|/√2 = 3√2 birim.","Bağıntı","Sonuç"],
 ["|BC| uzunluğunu bulup üçgenin alanını hesaplayınız.","|BC| = 4√2; alan = ½·4√2·3√2 = 12 birim².","|BC|","Alan"]])];
/* 11.3.1.1 fonksiyon grafik ve tablo */
B.F=[
p=>U("11.3.1.1","Fonksiyon ve tablo: taksi ücreti",`<p>Bir taksinin ücreti, açılış ücreti ve kilometre başına ücretten oluşmaktadır. Ücret tablosu verilmiştir.</p>${BT(["Mesafe x (km)","0","2","4","6"],[["Ücret f(x) (TL)","10","20","30","40"]])}${FG({t:"Ücret grafiği",xr:[0,8],yr:[0,60],sx:2,sy:20,f:[{fn:x=>5*x+10,c:BLU,l:"f",lx:6.5}]})}${NT}`,p,[
 ["Tabloya ve grafiğe göre f(x) fonksiyonunu yazınız.","Her km için 5 TL artış, açılış 10 TL: f(x) = 5x + 10.","Eğim","Sabit terim"],
 ["15 km'lik yolculuğun ücretini bulunuz.","f(15) = 85 TL.","Bağıntı","Sonuç"],
 ["100 TL ile en fazla kaç km gidilebilir?","5x + 10 = 100 → x = 18 km.","Denklem","Sonuç"]]),
p=>U("11.3.1.1","Fonksiyon ve tablo: atılan top",`<p>Yerden fırlatılan bir topun yerden yüksekliği (m), zamana (s) bağlı olarak h(t) = −5t² + 20t fonksiyonuyla verilmiştir.</p>${BT(["t (s)","0","1","2","3","4"],[["h(t) (m)","0","15","20","15","0"]])}${FG({t:"Yükseklik-zaman grafiği",xr:[0,5],yr:[0,25],sx:1,sy:5,xn:"t",yn:"h",f:[{fn:t=>-5*t*t+20*t,dom:[0,4],c:RED,l:"h",lx:3.3}]})}${NT}`,p,[
 ["Topun çıkabildiği en büyük yüksekliği ve ulaştığı anı grafikten bulunuz.","En büyük yükseklik 20 m; t = 2 s anında.","Yükseklik","Zaman"],
 ["Topun yere düştüğü anı tablodan ve denklemden bulunuz.","h(t) = 0 → −5t(t − 4) = 0 → t = 4 s.","Denklem","Sonuç"],
 ["Topun kaçıncı saniye aralığında yükseldiğini ve alçaldığını belirtiniz.","0–2 s yükselir; 2–4 s alçalır.","Yükselme","Alçalma"]]),
p=>U("11.3.1.1","Fonksiyon ve tablo: otopark ücreti",`<p>Bir otoparkta ilk 2 saat ücreti 20 TL sabittir; sonraki her saat için 8 TL eklenir.</p>${BT(["Süre (saat)","1","2","3","4","5"],[["Ücret (TL)","20","20","28","36","44"]])}${NT}`,p,[
 ["Ücret fonksiyonunu parçalı biçimde yazınız.","f(t) = 20 (t ≤ 2); f(t) = 20 + 8(t − 2) (t > 2).","İlk aralık","İkinci aralık"],
 ["7 saatlik park ücretini hesaplayınız.","f(7) = 20 + 8·5 = 60 TL.","Bağıntı","Sonuç"],
 ["Ücretin 100 TL olduğu süreyi bulunuz.","20 + 8(t−2) = 100 → t = 12 saat.","Denklem","Sonuç"]]),
p=>U("11.3.1.1","Fonksiyon ve tablo: sıcaklık değişimi",`<p>Bir şehirde bir gün boyunca ölçülen hava sıcaklığı tabloda verilmiştir.</p>${BT(["Saat","6","9","12","15","18","21"],[["Sıcaklık (°C)","8","14","20","18","12","9"]])}${FG({t:"Sıcaklık-saat grafiği",xr:[6,21],yr:[0,24],sx:3,sy:4,xn:"saat",yn:"°C",sg:[[6,8,9,14,BLU],[9,14,12,20,BLU],[12,20,15,18,BLU],[15,18,18,12,BLU],[18,12,21,9,BLU]],pt:[{x:6,y:8},{x:9,y:14},{x:12,y:20,c:RED},{x:15,y:18},{x:18,y:12},{x:21,y:9}]})}${NT}`,p,[
 ["Fonksiyonun artan ve azalan olduğu aralıkları belirtiniz.","6–12 saat arası artan; 12–21 saat arası azalan.","Artan aralık","Azalan aralık"],
 ["En yüksek sıcaklığı ve ölçüldüğü saati yazınız.","20 °C; saat 12.","Değer","Saat"],
 ["6–12 saatleri arasında ortalama değişim hızını hesaplayınız.","(20 − 8)/(12 − 6) = 2 °C/saat.","Bağıntı","Sonuç"]])];
})();
(function(){"use strict";const {U,BT,FG,GG,NT,BLU,RED,GRN,B}=window.YM11;const PIX=Math.PI;
const AX=(t,xr,yr,o)=>FG(Object.assign({t,xr,yr,sx:1,sy:1,w:300,h:220},o||{}));
const PFX=x=>{const k=Math.round(x/(PIX/2));return k?(k===1?"π/2":k===2?"π":k===3?"3π/2":"2π"):"0"};
/* ---- Fen Lisesi programı için ek varyantlar ---- */
B.T2.push(
p=>U("11.1.2.2","Kosinüs teoremi: uçurtma",`<p>Üçgen biçimli bir uçurtmanın iki kenarı |AB| = 5 dm ve |AC| = 8 dm'dir. Bu kenarlar arasındaki açı 60°'dir.</p>${NT}`,p,[
 ["|BC| kenarının uzunluğunu kosinüs teoremiyle bulunuz.","|BC|² = 25 + 64 − 2·5·8·cos 60° = 89 − 40 = 49 → |BC| = 7 dm.","Teoremi yazma","Yerine koyma","Sonuç"],
 ["Kenarları 3, 5 ve 7 olan bir üçgenin en büyük açısının kaç derece olduğunu bulunuz.","cos θ = (9 + 25 − 49)/(2·3·5) = −15/30 = −1/2 → θ = 120°.","cos θ ifadesi","Açı değeri"]]),
p=>U("11.1.2.2","Kosinüs teoremi: yelkenliler",`<p>Aynı limandan aynı anda ayrılan iki yelkenli, aralarında 120° açı olacak biçimde sırasıyla 6 km ve 10 km yol alıyor.</p>${NT}`,p,[
 ["Yelkenliler arasındaki uzaklığı bulunuz.","d² = 36 + 100 − 2·6·10·cos 120° = 136 + 60 = 196 → d = 14 km.","cos 120° = −1/2","Yerine koyma","Sonuç"],
 ["Aradaki açı 60° olsaydı uzaklık ne olurdu?","d² = 136 − 2·6·10·(1/2) = 136 − 60 = 76 → d = 2√19 km.","Yerine koyma","Sonuç"]]),
p=>U("11.1.2.2","Kosinüs teoremi: 13-14-15 üçgeni",`<p>Kenar uzunlukları 13 m, 14 m ve 15 m olan üçgen biçimli bir arsa vardır.</p>${NT}`,p,[
 ["13 m'lik kenarın karşısındaki açının kosinüsünü bulunuz.","cos θ = (14² + 15² − 13²)/(2·14·15) = (196 + 225 − 169)/420 = 252/420 = 3/5.","Teoremi yazma","Sonuç"],
 ["Bu açının sinüsünü ve arsanın alanını (½·14·15·sin θ) hesaplayınız.","sin θ = 4/5; alan = ½·14·15·(4/5) = 84 m².","sin θ değeri","Alan"]]));
B.T3.push(
p=>U("11.1.2.3","Sinüs teoremi: iki işaret",`<p>ABC üçgeninde A = 30°, B = 45° ve |BC| = 10 birimdir.</p>${NT}`,p,[
 ["|AC| kenarının uzunluğunu sinüs teoremiyle bulunuz.","|BC|/sin A = |AC|/sin B → 10/(1/2) = |AC|/(√2/2) → |AC| = 10√2.","Teoremi yazma","Yerine koyma","Sonuç"],
 ["Üçgenin çevrel çemberinin yarıçapını bulunuz.","2R = |BC|/sin A = 20 → R = 10.","2R bağıntısı","Sonuç"]]),
p=>U("11.1.2.3","Sinüs teoremi: uydu anteni",`<p>Bir üçgende A = 150° ve |BC| = 12 birimdir.</p>${NT}`,p,[
 ["Çevrel çemberin yarıçapını bulunuz.","2R = 12/sin 150° = 12/(1/2) = 24 → R = 12.","2R bağıntısı","Sonuç"],
 ["B = 30° ise |AC| kenarının uzunluğunu bulunuz.","|AC| = 2R·sin B = 24·(1/2) = 12.","Bağıntıyı yazma","Sonuç"]]));
B.TP=[
p=>U("11.1.2.4","Periyot: farklı fonksiyonlar",`<p>Üç öğrenci, f(x) = 3 sin 2x + 1, g(x) = cos (x/3) ve h(x) = tan 2x fonksiyonlarının periyotlarını bulacaktır.</p>${NT}`,p,[
 ["f, g ve h fonksiyonlarının periyotlarını bulunuz.","f: 2π/2 = π; g: 2π/(1/3) = 6π; h: π/2.","f'nin periyodu","g'nin periyodu","h'nin periyodu"],
 ["y = sin (ax) fonksiyonunun periyodu 4π ise a'nın pozitif değerini bulunuz.","2π/a = 4π → a = 1/2.","Bağıntı","Sonuç"],
 ["f(x) = sin 2x fonksiyonu, [0, 2π] aralığında kaç tam periyot tamamlar?","Periyot π; 2π/π = 2 tam periyot.","Periyodu kullanma","Sonuç"]]),
p=>U("11.1.2.4","Periyot: gel-git",`<p>Bir limandaki su yüksekliği, h(t) = 2 cos (πt/6) + 5 (metre, t saat) fonksiyonuyla modellenmiştir.</p>${NT}`,p,[
 ["Fonksiyonun periyodunu bulunuz ve yorumlayınız.","2π/(π/6) = 12; su seviyesi 12 saatte bir kendini tekrarlar.","Periyot","Yorum"],
 ["Suyun en yüksek ve en alçak seviyelerini bulunuz.","En yüksek 2 + 5 = 7 m; en düşük −2 + 5 = 3 m.","En yüksek","En düşük"],
 ["36 saat içinde kaç tam salınım olur?","36/12 = 3 tam salınım.","Bağıntı","Sonuç"]])];
B.TY=[
p=>U("11.1.2.5","Grafik yorumlama: f(x) = 2sin x − 1",`<p>Bir sensörün değişimi f(x) = 2 sin x − 1 ile modellenmiştir. [0, 2π] aralığındaki grafiği verilmiştir.</p>${FG({t:"f(x) = 2 sin x − 1",xr:[0,2*PIX],yr:[-4,2],sx:PIX/2,sy:1,fx:PFX,f:[{fn:x=>2*Math.sin(x)-1,c:BLU,l:"f",lx:PIX/2+.2}]})}${NT}`,p,[
 ["Fonksiyonun en büyük ve en küçük değerlerini ve bunlara ulaştığı x değerlerini grafikten yorumlayınız.","En büyük 1 (x = π/2); en küçük −3 (x = 3π/2).","En büyük değer","En küçük değer"],
 ["f'nin artan ve azalan olduğu aralıkları yazınız.","[0, π/2] ve [3π/2, 2π] aralıklarında artan; [π/2, 3π/2] aralığında azalan.","Artan aralıklar","Azalan aralık"],
 ["f(x) = 0 denkleminin [0, 2π] aralığındaki çözümlerini yazınız.","sin x = 1/2 → x = π/6 ve x = 5π/6.","Denklem","Çözümler"]]),
p=>U("11.1.2.5","Grafik yorumlama: sin x ve cos x",`<p>Aynı eksen takımında y = sin x ve y = cos x fonksiyonlarının [0, 2π] aralığındaki grafikleri çizilmiştir.</p>${FG({t:"sin x ve cos x",xr:[0,2*PIX],yr:[-2,2],sx:PIX/2,sy:1,fx:PFX,f:[{fn:x=>Math.sin(x),c:BLU,l:"sin",lx:PIX/2+.15},{fn:x=>Math.cos(x),c:RED,l:"cos",lx:.4}]})}${NT}`,p,[
 ["İki grafiğin kesiştiği noktaların x değerlerini yazınız.","sin x = cos x → x = π/4 ve x = 5π/4.","Denklem","Çözümler"],
 ["cos x > sin x olduğu aralıkları grafiğe bakarak yazınız.","[0, π/4) ve (5π/4, 2π] aralıklarında cosinüs eğrisi sinüs eğrisinin üstündedir.","Birinci aralık","İkinci aralık"]]),
p=>U("11.1.2.5","Grafik yorumlama: tanjant",`<p>Bir eğim ölçerin verileri y = tan x fonksiyonuyla modellenmiştir. (−π/2 < x < π/2)</p>${BT(["x","−π/4","0","π/4","π/3"],[["tan x","−1","0","1","√3"]])}${NT}`,p,[
 ["Tabloya göre fonksiyonun artan mı azalan mı olduğunu gerekçelendiriniz.","x arttıkça tan x değerleri −1, 0, 1, √3 olarak artar; fonksiyon artandır.","Tabloyu okuma","Yorum"],
 ["x = ±π/2 doğrularının grafikteki anlamını yazınız.","Tanjant bu noktalarda tanımsızdır; grafik bu doğrulara yaklaşır (dikey asimptot).","Tanımsızlık","Asimptot"],
 ["tan x = √3 denkleminin bu aralıktaki çözümünü yazınız.","x = π/3.","Tablodan okuma","Sonuç"]])];
B.TS=[
p=>U("11.1.2.6","Ters trigonometrik fonksiyonlar: değerler",`<p>Bir öğrenci aşağıdaki ifadelerin değerlerini bulacaktır.</p><p>a) arcsin (1/2)&nbsp;&nbsp; b) arccos (−1/2)&nbsp;&nbsp; c) arctan 1</p>${NT}`,p,[
 ["a, b ve c ifadelerinin radyan cinsinden değerlerini bulunuz.","a) π/6; b) 2π/3; c) π/4.","a","b","c"],
 ["sin (arccos (3/5)) ifadesinin değerini bulunuz.","θ = arccos (3/5) → cos θ = 3/5, sin θ = 4/5.","cos değerini kullanma","Sonuç"],
 ["tan (arcsin (3/5)) ifadesinin değerini bulunuz.","sin θ = 3/5 → cos θ = 4/5 → tan θ = 3/4.","cos değerini bulma","Sonuç"]]),
p=>U("11.1.2.6","Ters tanjant: rampa",`<p>Bir engelli rampası 4 m yatay mesafede 3 m yükselmektedir. Rampanın yatayla yaptığı açı θ'dır.</p>${NT}`,p,[
 ["θ açısını ters trigonometrik fonksiyonla ifade ediniz.","tan θ = 3/4 → θ = arctan (3/4).","tan θ = 3/4","Ters fonksiyon"],
 ["sin θ ve cos θ değerlerini ve rampa uzunluğunu bulunuz.","Rampa uzunluğu √(16 + 9) = 5 m; sin θ = 3/5, cos θ = 4/5.","Rampa uzunluğu","sin ve cos"]]),
p=>U("11.1.2.6","Ters fonksiyonlar: tanım ve görüntü kümeleri",`<p>Bir ders çalışma kâğıdında arcsin, arccos ve arctan fonksiyonlarının tanım ve görüntü kümeleri istenmiştir.</p>${NT}`,p,[
 ["arcsin x, arccos x ve arctan x fonksiyonlarının tanım ve görüntü kümelerini yazınız.","arcsin: [−1, 1] → [−π/2, π/2]; arccos: [−1, 1] → [0, π]; arctan: R → (−π/2, π/2).","arcsin","arccos","arctan"],
 ["arcsin (sin (7π/6)) ifadesinin değerini bulunuz.","sin (7π/6) = −1/2 → arcsin (−1/2) = −π/6.","sin değeri","Sonuç"],
 ["arccos (cos (5π/3)) ifadesinin değerini bulunuz.","cos (5π/3) = 1/2 → arccos (1/2) = π/3.","cos değeri","Sonuç"]]),
p=>U("11.1.2.6","Ters fonksiyonlar: özel değerler",`<p>Bir mühendis, bir sinyalin faz açılarını ters trigonometrik fonksiyonlarla hesaplayacaktır.</p>${NT}`,p,[
 ["arcsin (√3/2), arccos (√2/2) ve arctan (−1/√3) değerlerini bulunuz.","π/3; π/4; −π/6.","arcsin","arccos","arctan"],
 ["cos (arcsin (5/13)) ifadesinin değerini bulunuz.","sin θ = 5/13 → cos θ = 12/13.","cos değerini bulma","Sonuç"],
 ["arcsin (3/5) + arccos (3/5) ifadesinin değerini bulunuz ve nedenini yazınız.","π/2; arcsin x + arccos x = π/2 özelliği.","Özellik","Sonuç"]])];
B.A1.push(
p=>U("11.2.1.1","İki nokta arası uzaklık: drone kargo",`<p>Bir kargo deposu D(2, 1) noktasında, müşteri M(10, 7) noktasındadır. Haritada bir birim 1 km'dir.</p>${AX("Depo ve müşteri",[0,12],[0,9],{pt:[{x:2,y:1,l:"D"},{x:10,y:7,l:"M",c:RED}],sg:[[2,1,10,7,RED,1]]})}${NT}`,p,[
 ["Depo ile müşteri arasındaki uzaklığı bulunuz.","√(8² + 6²) = 10 km.","Bağıntı","Yerine koyma","Sonuç"],
 ["Drone 40 km/sa hızla gidiyorsa teslimat süresi kaç dakikadır?","10/40 = 1/4 saat = 15 dakika.","Süre bağıntısı","Sonuç"]]),
p=>U("11.2.1.1","İki nokta arası uzaklık: ikizkenar üçgen",`<p>Bir bahçe planında köşeler A(1, 1), B(5, 1) ve C(3, 5) noktalarıdır.</p>${AX("Bahçe planı",[0,7],[0,7],{pt:[{x:1,y:1,l:"A"},{x:5,y:1,l:"B"},{x:3,y:5,l:"C",c:RED}],sg:[[1,1,5,1],[5,1,3,5],[3,5,1,1]]})}${NT}`,p,[
 ["Üçgenin kenar uzunluklarını bulunuz.","|AB| = 4; |AC| = √(4 + 16) = 2√5; |BC| = √(4 + 16) = 2√5.","|AB|","|AC| ve |BC|"],
 ["Üçgenin türünü gerekçelendirip çevresini hesaplayınız.","|AC| = |BC| olduğundan ikizkenardır; çevre = 4 + 4√5.","Tür gerekçesi","Çevre"]]),
p=>U("11.2.1.1","İki nokta arası uzaklık: dik üçgen",`<p>Üç sensör A(−1, 2), B(3, 5) ve C(6, 1) noktalarına yerleştirilmiştir.</p>${AX("Sensörler",[-2,8],[0,7],{pt:[{x:-1,y:2,l:"A"},{x:3,y:5,l:"B"},{x:6,y:1,l:"C",c:RED}],sg:[[-1,2,3,5],[3,5,6,1],[6,1,-1,2]]})}${NT}`,p,[
 ["|AB|, |BC| ve |AC| uzunluklarını bulunuz.","|AB| = 5; |BC| = 5; |AC| = √50 = 5√2.","|AB| ve |BC|","|AC|"],
 ["ABC üçgeninin özelliğini Pisagor bağıntısıyla belirleyiniz.","5² + 5² = 50 = (√50)² → B'de dik açılı ve ikizkenar üçgendir.","Pisagor kontrolü","Sonuç"]]),
p=>U("11.2.1.1","İki nokta arası uzaklık: çember",`<p>Merkezi O(2, −1) olan bir çember A(5, 3) noktasından geçmektedir.</p>${NT}`,p,[
 ["Çemberin yarıçapını bulunuz.","r = |OA| = √(3² + 4²) = 5.","Bağıntı","Sonuç"],
 ["B(−2, 2) ve D(7, 2) noktalarının çembere göre konumunu belirleyiniz.","|OB| = √(16 + 9) = 5 → çember üzerinde; |OD| = √(25 + 9) = √34 > 5 → çemberin dışında.","B noktası","D noktası"]]),
p=>U("11.2.1.1","İki nokta arası uzaklık: y ekseni üzerinde eşit uzaklık",`<p>A(3, 1) ve B(−1, 5) noktalarına eşit uzaklıkta, y ekseni üzerinde bir P(0, y) noktası aranıyor.</p>${NT}`,p,[
 ["|AB| uzaklığını bulunuz.","√(16 + 16) = 4√2.","Bağıntı","Sonuç"],
 ["|PA| = |PB| eşitliğini kurarak P noktasını bulunuz.","9 + (y − 1)² = 1 + (y − 5)² → 10 − 2y = 26 − 10y → y = 2; P(0, 2).","Eşitlik","Düzenleme","Sonuç"]]));
B.A2.push(
p=>U("11.2.1.2","Doğru parçasını bölen nokta: 2:3 içten",`<p>A(−2, 1) ve B(8, 6) noktalarını birleştiren doğru parçası üzerinde, |AC| : |CB| = 2 : 3 olacak biçimde bir C noktası alınıyor.</p>${NT}`,p,[
 ["C noktasının koordinatlarını bulunuz.","C = ((3·(−2) + 2·8)/5, (3·1 + 2·6)/5) = (2, 3).","Bölme formülü","Sonuç"],
 ["|AC| uzunluğunu hesaplayınız.","|AC| = √(16 + 4) = 2√5.","Bağıntı","Sonuç"]]),
p=>U("11.2.1.2","Doğru parçasını bölen nokta: dıştan",`<p>A(1, 2) ve B(5, 4) noktaları veriliyor. C noktası, doğru parçasının dışında olup |AC| : |CB| = 3 : 1 oranını sağlıyor.</p>${NT}`,p,[
 ["C noktasının koordinatlarını bulunuz.","C = (3B − A)/2 = ((15 − 1)/2, (12 − 2)/2) = (7, 5).","Dıştan bölme formülü","Sonuç"],
 ["Sonucu AC = 3·CB vektör eşitliğiyle doğrulayınız.","AC = (6, 3); CB = (−2, −1); AC = −3·CB olduğundan uzunluk oranı 3 : 1 ve C dıştadır.","Vektörleri bulma","Doğrulama"]]),
p=>U("11.2.1.2","Orta nokta ve ağırlık merkezi: üçgen arsa",`<p>Köşeleri A(0, 0), B(6, 0) ve C(3, 9) olan üçgen biçimli bir arsanın ağırlık merkezi G'dir.</p>${AX("Arsa",[-1,8],[-1,10],{pt:[{x:0,y:0,l:"A"},{x:6,y:0,l:"B"},{x:3,y:9,l:"C"}],sg:[[0,0,6,0],[6,0,3,9],[3,9,0,0]]})}${NT}`,p,[
 ["Ağırlık merkezi G'nin koordinatlarını bulunuz.","G = ((0 + 6 + 3)/3, (0 + 0 + 9)/3) = (3, 3).","Formül","Sonuç"],
 ["[BC] kenarının orta noktasını ve |AG| uzunluğunu bulunuz.","Orta nokta (4,5; 4,5); |AG| = √(9 + 9) = 3√2.","Orta nokta","|AG|"]]),
p=>U("11.2.1.2","Orta nokta: simetrik nokta",`<p>Bir A(−3, 4) noktasının M(1, 2) noktasına göre simetriği B noktasıdır.</p>${NT}`,p,[
 ["M'nin [AB] doğru parçasının orta noktası olduğunu kullanarak B noktasını bulunuz.","(−3 + x)/2 = 1 → x = 5; (4 + y)/2 = 2 → y = 0; B(5, 0).","Orta nokta bağıntısı","Sonuç"],
 ["|AB| uzunluğunu hesaplayınız.","√(8² + 4²) = √80 = 4√5.","Bağıntı","Sonuç"]]),
p=>U("11.2.1.2","Doğru parçasını eşit parçalara bölme",`<p>A(1, −2) ve B(10, 7) noktaları arasındaki yol, P ve Q noktalarıyla üç eşit parçaya bölünecektir.</p>${NT}`,p,[
 ["P ve Q noktalarının koordinatlarını bulunuz.","Bir parça vektörü (9/3, 9/3) = (3, 3); P(4, 1) ve Q(7, 4).","Bir parça vektörü","P ve Q"],
 ["|PQ| uzunluğunu hesaplayınız ve |AB| ile ilişkisini yazınız.","|PQ| = 3√2; |AB| = 9√2 olduğundan |PQ| = |AB|/3.","|PQ|","İlişki"]]));
B.A3.push(
p=>U("11.2.1.3","Doğruların konumu: paralel ve dik",`<p>Üç yol, d₁: 2x − 3y + 6 = 0, d₂: 4x − 6y − 5 = 0 ve d₃: 3x + 2y − 1 = 0 doğrularıyla modellenmiştir.</p>${NT}`,p,[
 ["d₁, d₂ ve d₃ doğrularının eğimlerini bulunuz.","m₁ = 2/3; m₂ = 2/3; m₃ = −3/2.","m₁ ve m₂","m₃"],
 ["Hangi yolların paralel, hangilerinin dik olduğunu gerekçelendiriniz.","m₁ = m₂ → d₁ ∥ d₂; m₁·m₃ = −1 → d₁ ⊥ d₃ (ve d₂ ⊥ d₃).","Paralellik","Diklik"]]),
p=>U("11.2.1.3","Doğruların kesişimi",`<p>Bir şehirde iki cadde d₁: x + y = 5 ve d₂: 2x − y = 1 doğrularıyla modellenmiştir.</p>${NT}`,p,[
 ["İki caddenin kesiştiği noktayı bulunuz.","Taraf tarafa toplanırsa 3x = 6 → x = 2, y = 3; kesişim (2, 3).","Denklem sistemi","Sonuç"],
 ["Bu noktadan geçen ve eğimi −1/2 olan doğrunun denklemini yazınız.","y − 3 = −(1/2)(x − 2) → x + 2y − 8 = 0.","Nokta-eğim denklemi","Sonuç"]]),
p=>U("11.2.1.3","Doğru ve koordinat eksenleri",`<p>Bir kanal 3x + 4y = 12 doğrusu üzerinde uzanmakta ve eksenlerle bir üçgen oluşturmaktadır.</p>${AX("Kanal",[-1,6],[-1,5],{f:[{fn:x=>(12-3*x)/4,c:BLU,l:"d",lx:3.2}],pt:[{x:4,y:0,l:"A"},{x:0,y:3,l:"B"}]})}${NT}`,p,[
 ["Doğrunun eksenleri kestiği A ve B noktalarını bulunuz.","y = 0 → x = 4: A(4, 0); x = 0 → y = 3: B(0, 3).","A noktası","B noktası"],
 ["Oluşan üçgenin alanını ve çevresini hesaplayınız.","Alan = ½·4·3 = 6; hipotenüs 5; çevre = 4 + 3 + 5 = 12.","Alan","Çevre"]]),
p=>U("11.2.1.3","Orta dikme",`<p>Bir çocuk parkı için iki kulüp binası A(0, 0) ve B(4, 2) noktalarındadır. Parkın girişi iki binaya eşit uzaklıktaki bir doğru boyunca açılacaktır.</p>${NT}`,p,[
 ["[AB]'nin orta noktasını ve AB doğrusunun eğimini bulunuz.","Orta nokta (2, 1); m_AB = 2/4 = 1/2.","Orta nokta","Eğim"],
 ["Orta dikmenin denklemini yazınız.","Dik eğim −2; y − 1 = −2(x − 2) → 2x + y − 5 = 0.","Dik eğim","Denklem"]]),
p=>U("11.2.1.3","İki noktadan geçen doğru",`<p>Bir uçurtma ipi A(1, 2) ve B(4, 8) noktalarından geçen doğru boyunca gerilmiştir.</p>${NT}`,p,[
 ["Doğrunun denklemini yazınız.","m = (8 − 2)/(4 − 1) = 2; y − 2 = 2(x − 1) → y = 2x.","Eğim","Denklem"],
 ["C(5, 10) ve D(3, 5) noktalarının doğru üzerinde olup olmadığını belirleyiniz.","C: 10 = 2·5 ✓ doğru üzerindedir; D: 5 ≠ 6 → doğru üzerinde değildir.","C noktası","D noktası"]]));
B.A4.push(
p=>U("11.2.1.4","Noktanın doğruya uzaklığı: anten",`<p>Bir anten P(1, 2) noktasındadır. Bir hat, 3x + 4y − 5 = 0 doğrusu boyunca uzanmaktadır.</p>${NT}`,p,[
 ["P noktasının hatta uzaklığını bulunuz.","|3·1 + 4·2 − 5|/√(9 + 16) = 6/5 = 1,2 birim.","Bağıntı","Yerine koyma","Sonuç"],
 ["Q(−2, 1) noktasının aynı doğruya uzaklığını bulunuz.","|−6 + 4 − 5|/5 = 7/5 = 1,4 birim.","Yerine koyma","Sonuç"]]),
p=>U("11.2.1.4","Noktanın doğruya uzaklığı: okul ve yol",`<p>Okul binası O(0, 0) noktasındadır. Bir yol 5x − 12y + 26 = 0 doğrusuyla modellenmiştir.</p>${NT}`,p,[
 ["Okulun yola olan en kısa uzaklığını bulunuz.","|26|/√(25 + 144) = 26/13 = 2 birim.","Bağıntı","Sonuç"],
 ["Merkezi O ve yarıçapı 2 birim olan çemberle yolun konumunu yorumlayınız.","Uzaklık yarıçapa eşit olduğundan yol çembere teğettir.","Karşılaştırma","Yorum"]]),
p=>U("11.2.1.4","Paralel doğrular arası uzaklık",`<p>İki paralel hat, 2x + y − 3 = 0 ve 2x + y + 7 = 0 doğrularıyla modellenmiştir.</p>${NT}`,p,[
 ["Hatların paralel olduğunu gerekçelendiriniz.","Eğimler eşit (−2).","Eğimler","Sonuç"],
 ["Hatlar arasındaki uzaklığı bulunuz.","|7 − (−3)|/√5 = 10/√5 = 2√5 birim.","Bağıntı","Sonuç"]]),
p=>U("11.2.1.4","Üçgenin yüksekliği",`<p>Köşeleri A(0, 0), B(4, 0) ve C(1, 3) olan üçgen biçimli bir arsa vardır.</p>${AX("Arsa",[-1,5],[-1,4],{pt:[{x:0,y:0,l:"A"},{x:4,y:0,l:"B"},{x:1,y:3,l:"C"}],sg:[[0,0,4,0],[4,0,1,3],[1,3,0,0]]})}${NT}`,p,[
 ["BC doğrusunun denklemini yazınız.","m = (3 − 0)/(1 − 4) = −1; y = −(x − 4) → x + y − 4 = 0.","Eğim","Denklem"],
 ["A noktasının BC doğrusuna uzaklığını ve üçgenin alanını bulunuz.","d = 4/√2 = 2√2; |BC| = 3√2; alan = ½·3√2·2√2 = 6.","Uzaklık","Alan"]]),
p=>U("11.2.1.4","Teğet çember",`<p>Merkezi M(2, 1) olan bir çember, d: 4x − 3y + 3 = 0 doğrusuna teğettir.</p>${NT}`,p,[
 ["Çemberin yarıçapını bulunuz.","r = |8 − 3 + 3|/5 = 8/5 birim.","Bağıntı","Sonuç"],
 ["Çemberin alanını hesaplayınız.","A = πr² = 64π/25 birim².","Bağıntı","Sonuç"]]));
B.F.push(
p=>U("11.3.1.1","Fonksiyon ve tablo: kargo ücreti",`<p>Bir kargo firması ilk 1 kg için 20 TL, sonraki her kg için 6 TL almaktadır. Ücret tablosu verilmiştir.</p>${BT(["Ağırlık x (kg)","1","2","3","4"],[["Ücret f(x) (TL)","20","26","32","38"]])}${NT}`,p,[
 ["Tabloya göre f(x) fonksiyonunu yazınız.","Her ek kg için 6 TL artış: f(x) = 20 + 6(x − 1) = 6x + 14.","Artış miktarı","Fonksiyon"],
 ["8 kg'lık paketin ücretini bulunuz.","f(8) = 62 TL.","Bağıntı","Sonuç"],
 ["98 TL ödeyen müşterinin paketi kaç kg'dır?","6x + 14 = 98 → x = 14 kg.","Denklem","Sonuç"]]),
p=>U("11.3.1.1","Fonksiyon ve tablo: yükseklik ve sıcaklık",`<p>Bir dağda deniz seviyesinde sıcaklık 20 °C'dir ve her 1 km yükseklikte 6 °C düşmektedir. Tablo verilmiştir.</p>${BT(["Yükseklik h (km)","0","1","2","3"],[["Sıcaklık T(h) (°C)","20","14","8","2"]])}${NT}`,p,[
 ["T(h) fonksiyonunu yazınız.","T(h) = 20 − 6h.","Eğim","Sabit terim"],
 ["5 km yükseklikteki sıcaklığı bulunuz.","T(5) = −10 °C.","Bağıntı","Sonuç"],
 ["Sıcaklığın −4 °C olduğu yüksekliği bulunuz.","20 − 6h = −4 → h = 4 km.","Denklem","Sonuç"]]),
p=>U("11.3.1.1","Fonksiyon ve tablo: nüfus değişimi",`<p>Bir köyün nüfusu yıllara göre doğrusal artış göstermektedir. Tablo verilmiştir.</p>${BT(["Yıl t","0","2","4","6"],[["Nüfus f(t)","100","110","120","130"]])}${NT}`,p,[
 ["f(t) fonksiyonunu yazınız.","Yılda 5 kişi artış: f(t) = 5t + 100.","Eğim","Sabit terim"],
 ["15. yıldaki nüfusu bulunuz.","f(15) = 175.","Bağıntı","Sonuç"],
 ["Nüfus kaç yıl sonra 200'e ulaşır?","5t + 100 = 200 → t = 20 yıl.","Denklem","Sonuç"]]));
})();
(function(){"use strict";const {PUSH,B}=window.YM11;
const used={};
const dist=(n)=>{const b=Math.floor(100/n),r=100-b*n;return Array.from({length:n},(_,i)=>b+(i<r?1:0))};
const DEF=[
[1,"Ölçüm, Konum ve Fonksiyon","Kosinüs teoremi, grafikler, ters fonksiyonlar, analitik geometri ve fonksiyonlar","T2 T4 T5 A1*2 A2 A4 F*2"],
[2,"Açılardan Doğrulara","Sinüs teoremi, ters trigonometri, analitik geometri ve fonksiyon yorumu","T3 T5*2 A1 A2 A3 A4 F"],
[3,"Üçgenler ve Koordinatlar","Teoremler, grafik çizimi, analitik düzlem ve fonksiyon","T2 T3 T4 A1 A2 A34 F"],
[4,"Birim Çemberden Doğruya","Birim çember, sinüs teoremi, grafikler ve analitik geometri","T1 T3 T4 T5 A2 A34"],
[5,"Radyandan Düzleme","Açı ölçüleri, grafikler, ters fonksiyonlar ve analitik geometri","Y T4 T5 A1*2 A2 A3*2 A4"],
[6,"Fen Lisesi 1: Teorem, Periyot ve Doğru","Kosinüs teoremi, periyot, ters fonksiyonlar, analitik geometri ve fonksiyonlar","T2 TP TS A1 A2 A3 A4 F"],
[7,"Fen Lisesi 2: Grafik ve Koordinat","Sinüs teoremi, grafik yorumlama, ters fonksiyonlar ve analitik geometri","T3 TY TS A1 A2 A3 A4"],
[8,"Fen Lisesi 3: Açı, Doğru ve Tablo","Kosinüs teoremi, grafik yorumlama, analitik geometri ve fonksiyonlar","T2 TY A1 A2 A3 A4 F"],
[9,"Fen Lisesi 4: Sinüs, Ters Fonksiyon ve Düzlem","Sinüs teoremi, ters fonksiyonlar, analitik geometri ve fonksiyonlar","T3 TS A1 A3 A4 F"],
[10,"Fen Lisesi 5: Dalga, Doğru ve Uzaklık","Kosinüs teoremi, periyot, grafik yorumlama, ters fonksiyonlar ve analitik geometri","T2 TP TY TS A1 A2*2 A3 A4"]];
DEF.forEach(([i,ad,tema,sp])=>{const L=[];sp.split(" ").forEach(t=>{const[k,n]=t.split("*");for(let j=0;j<(+n||1);j++){const a=B[k];if(!a){console.error("Banka yok",k);return}const u=used[k]||0;used[k]=u+1;if(u>=a.length)console.error("Varyant yetmiyor",k);L.push(a[u%a.length])}});
 const P=dist(L.length);PUSH(i,ad,tema,"Bu yazılıda gerçek yaşam durumlarını şekil, tablo ve grafiklerle modelleyip işlem basamaklarını göstererek çözeceksin.",L.map((f,j)=>f(P[j])))});
})();
