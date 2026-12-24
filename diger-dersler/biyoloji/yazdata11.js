(function(){"use strict";
const {BT,BL,BB,BTEM}=window.YZH;
const LST=[];const CFG={ders:"BİYOLOJİ",kisa:"Biyoloji",sinif:11,kod:"BİY.11",sure:40};
(window.YZSET=window.YZSET||[]).push({cfg:CFG,list:LST});
const sum=a=>a.reduce((x,y)=>x+y.p,0);
const KR=(p,...l)=>{const n=l.length,b=Math.floor(p/n);return l.map((t,i)=>[t,i<n-1?b:p-b*(n-1)])};
const H=s=>`<div class="hrk">${s}</div>`;
const RENK=["#2A7F9E","#7A5BA8","#2E7A52","#C2603B","#B5486A"];
const dist=(t,n)=>Array.from({length:n},(_,i)=>Math.floor(t/n)+(i<t%n?1:0));const pts=n=>dist(100,n);
/* Soru: [kazanım, başlık, bağlam, [[alt soru, örnek, ölçüt...],...]] */
const Q=(k,b,c,s)=>[k,b,c,s];
const PUSH=(i,baslik,tema,giris,qs)=>{const P=pts(qs.length);
 const q=qs.map((x,j)=>{const sp=dist(P[j],x[3].length);const a=x[3].map((t,m)=>({s:t[0],p:sp[m],kr:KR(sp[m],...t.slice(2)),o:t[1]}));return{k:"BİY."+x[0],b:x[1],c:x[2],p:P[j],a}});
 q.forEach(x=>{if(sum(x.a)!==x.p)console.error("PUAN HATASI 11",baslik,x.k)});
 LST.push({id:"y11_"+i,no:i,baslik,tema,renk:RENK[i-1],giris,q})};
/* şekiller */
const LB=(x,y,t)=>`<circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="#10303B" stroke-width="1.3"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="800" fill="#10303B">${t}</text>`;
const SV=(h,b)=>`<svg viewBox="0 0 300 ${h}" class="bzg" role="img" aria-label="Şekil">${b}</svg>`;
const swap=(s,m)=>{Object.keys(m).forEach(k=>{s=s.split(k).join(m[k])});return s};
const FNORON=()=>H(swap(window.Vnoron(),{"Akson uçları":"P","Akson":"N","Dendrit":"K","Hücre gövdesi":"L","Miyelin kılıf":"M"}));
const FREFLEKS=()=>H(swap(window.Vrefleks(),{"Reseptör":"1","Duyu nöronu":"2","Omurilik":"3","Motor nöron":"4",">Kas<":">5<"}));
const FBEYIN=()=>H(SV(180,`<path d="M70 92C58 42 108 14 160 20C222 16 254 50 246 92C242 114 222 120 200 118L120 118C92 122 74 112 70 92Z" fill="#f4c6d0" stroke="#10303B" stroke-width="1.6"/><path d="M104 52c22 10 32-6 52 6M150 36c10 14 30 6 42 22M96 84c22-10 38 6 58-4M182 78c18-8 32 4 48-6" fill="none" stroke="#b8657a" stroke-width="1.4"/><path d="M176 120c24-8 56-4 64 10 4 14-14 26-38 26-24 0-36-12-26-36z" fill="#b9d8c4" stroke="#10303B" stroke-width="1.5"/><path d="M190 132h40M188 142h42" stroke="#5e8f72" stroke-width="1.2"/><path d="M138 118h26v22l-4 36h-18l-4-36z" fill="#e9cf9a" stroke="#10303B" stroke-width="1.5"/>${LB(150,66,"K")+LB(218,146,"L")+LB(151,150,"M")}`));
const FGOZ=()=>H(SV(170,`<circle cx="160" cy="86" r="62" fill="#fff" stroke="#10303B" stroke-width="1.8"/><path d="M98 66c-22 4-30 40 0 40" fill="#cfe9f5" stroke="#10303B" stroke-width="1.6"/><ellipse cx="116" cy="86" rx="9" ry="22" fill="#9bd0ea" stroke="#10303B" stroke-width="1.4"/><path d="M214 40c22 30 22 76 0 104" fill="none" stroke="#c0455a" stroke-width="5"/><path d="M222 90h50" stroke="#e5b040" stroke-width="7" stroke-linecap="round"/><circle cx="160" cy="86" r="0"/><path d="M75 66L96 78M116 44v20M232 79l-14 6M264 104v-14" stroke="#10303B" stroke-width="1"/>${LB(66,60,"K")+LB(116,36,"L")+LB(238,72,"M")+LB(264,114,"N")}`));
const FKEMIK=()=>H(SV(190,`<path d="M120 10c-20 0-30 16-18 28 8 6 12 8 14 14v86c-2 8-6 10-14 16-12 12-2 28 18 28h60c20 0 30-16 18-28-8-6-12-8-14-16V52c2-6 6-8 14-14 12-12 2-28-18-28z" fill="#f2e6c9" stroke="#10303B" stroke-width="1.6"/><path d="M118 58h64v76h-64z" fill="#f7d77b" stroke="#c69a2a" stroke-width="1.2"/><path d="M126 66h48M126 80h48M126 94h48M126 108h48M126 122h48" stroke="#e0b84a" stroke-width="1"/><path d="M112 12l6 40M188 12l-6 40" stroke="#c9b88a" stroke-width="1" fill="none"/><path d="M112 40c8 6 8 10 8 14M188 40c-8 6-8 10-8 14M112 178c10-6 10-10 10-16M188 178c-10-6-10-10-10-16" stroke="#a89060" fill="none"/>${LB(80,24,"K")+LB(80,96,"L")+LB(220,96,"M")+LB(220,36,"N")}<path d="M89 24h22M89 96h28M211 96h-52M211 36h-28" stroke="#10303B" stroke-width="1"/>`));
const FEKLEM=()=>H(SV(190,`<path d="M110 8h80c10 0 16 8 14 20l-6 50h-96l-6-50c-2-12 4-20 14-20z" fill="#f2e6c9" stroke="#10303B" stroke-width="1.6"/><path d="M110 112h-4l-6 56c-1 10 5 16 14 16h84c9 0 15-6 14-16l-6-56h-4z" fill="#f2e6c9" stroke="#10303B" stroke-width="1.6"/><path d="M96 80c-6 8-6 24 0 32h108c6-8 6-24 0-32z" fill="#cfe9f5" stroke="none"/><path d="M104 78h92M104 112h92" stroke="#6aa8c9" stroke-width="7" stroke-linecap="round"/><path d="M92 62c-8 30-8 40 0 70M208 62c8 30 8 40 0 70" fill="none" stroke="#c0455a" stroke-width="4"/><path d="M82 62L128 78M222 96h-12" stroke="#10303B" stroke-width="1"/>${LB(72,56,"K")+LB(150,95,"L")+LB(232,96,"M")}`));
const FSINDIRIM=()=>H(swap(window.Vsindirim(),{"Ağız":"K","Yemek borusu":"L",">Mide<":">M<","Karaciğer":"N","Pankreas":"P","İnce ve kalın bağırsak":"R (ince), S (kalın)"}));
window.YZB11={PUSH,Q,H,BT,BL,BB,SV,LB,FNORON,FREFLEKS,FBEYIN,FGOZ,FKEMIK,FEKLEM,FSINDIRIM,BTEM};
})();
(function(){"use strict";const {Q,H,BT,BL,BTEM,FNORON,FREFLEKS,FBEYIN,FGOZ}=window.YZB11;window.YZB11.F={};const F=window.YZB11.F;
/* 11.1.1.1 sinir sistemi (5) */
F.A111=[
Q("11.1.1.1","Nöronun yapısı",`<p>Bir nöronun yapısı şemada K, L, M, N ve P harfleriyle gösterilmiştir.</p>${FNORON()}`,[
 ["K, M ve P ile gösterilen yapıların adlarını ve nöron içindeki görevlerini yazınız.","K dendrittir; uyarıyı alıp hücre gövdesine iletir. M miyelin kılıftır; aksonu yalıtır ve impulsun hızlı iletilmesini sağlar. P akson uçlarıdır; impulsu sinaps yoluyla başka hücreye aktarır.","K’yi dendrit olarak adlandırıp görevini yazma","M’yi miyelin kılıf olarak adlandırıp görevini yazma","P’yi akson uçları olarak adlandırıp görevini yazma"],
 ["Miyelin kılıfı hasar gören bir nöronda impuls iletiminde nasıl bir değişim beklenir? Gerekçesiyle yazınız.","İletim yavaşlar ya da aksar; çünkü miyelin kılıf yalıtım sağlayarak impulsun hızlı ilerlemesine yardım eder.","İletimin yavaşladığını/bozulduğunu belirtme","Gerekçeyi miyelin kılıfın yalıtım/hız işleviyle ilişkilendirme"]]),
Q("11.1.1.1","Refleks yayı",`<p>Sıcak bir nesneye dokunan kişinin elini hızla çekmesi sürecinde görev alan yapılar numaralandırılmıştır.</p>${FREFLEKS()}`,[
 ["1, 2, 4 ve 5 ile gösterilen yapıların bu tepkideki görevlerini yazınız.","1: ısı uyarısını algılar. 2: impulsu omuriliğe taşır. 4: omurilikten gelen emri kasa iletir. 5: kasılarak eli geri çeker.","Duyu ve motor nöron görevlerini doğru yazma","Reseptör ve kasın görevlerini doğru yazma"],
 ["Tepkiyi omuriliğin başlatmasına rağmen kişinin acıyı birkaç saniye sonra fark etmesini açıklayınız.","Refleks omurilikte işlenir ve hızlıca gerçekleşir; impuls aynı anda beyne de iletilir, acı beyinde sonradan algılanır.","Refleksin omurilikte işlendiğini belirtme","İmpulsun beyne de ulaşıp acının sonradan algılandığını belirtme"]]),
Q("11.1.1.1","Otonom sinir sistemi",`<p>Bir öğrencinin iki farklı durumdaki vücut tepkileri tabloda verilmiştir.</p>${BT(["Durum","Kalp atış hızı","Göz bebeği","Sindirim hızı"],[["A: Yarışta koşarken","Artar","Genişler","Yavaşlar"],["B: Yemekten sonra dinlenirken","Azalır","Daralır","Hızlanır"]])}`,[
 ["A ve B durumlarında etkin olan otonom sinir sistemi bölümlerini yazınız.","A durumunda sempatik, B durumunda parasempatik sinir sistemi etkindir.","A için sempatik","B için parasempatik"],
 ["Sempatik ve parasempatik sistemin zıt etki göstermesinin vücut için önemini yazınız.","Zıt etkiler organların çalışmasını duruma göre hızlandırıp yavaşlatarak iç dengenin korunmasını sağlar.","Zıt etkiyi belirtme","İç dengeyle ilişkilendirme"]]),
Q("11.1.1.1","Beynin bölümleri",`<p>İnsan beyninin bazı bölümleri K, L ve M harfleriyle gösterilmiştir.</p>${FBEYIN()}`,[
 ["K, L ve M ile gösterilen bölümlerin adlarını ve birer görevini yazınız.","K büyük beyin: düşünme, bilinçli hareket ve duyuların algılanması. L beyincik: denge ve kas koordinasyonu. M omurilik soğanı: solunum, kalp atışı gibi istemsiz faaliyetlerin denetimi.","K’nin adı ve görevi","L’nin adı ve görevi","M’nin adı ve görevi"],
 ["Bisiklet kazasında yalnızca L bölgesi zarar gören bir kişide hangi güçlükler görülür? Gerekçesiyle yazınız.","Dengeyi sağlama ve hareketleri uyumlu yapmada güçlük görülür; çünkü beyincik kas hareketlerini koordine eder.","Denge/koordinasyon güçlüğünü belirtme","Gerekçeyi beyincik görevine bağlama"]]),
Q("11.1.1.1","Sinapsta iletim",`<p>İki nöron arasındaki bağlantı noktasında (sinaps) impulsun aktarımı incelenmektedir.</p>${BT(["Yapı","Bulunduğu yer"],[["Nörotransmitter keseciği","Yalnızca akson ucunda"],["Reseptör","Karşı nöronun dendrit/gövde zarında"]])}`,[
 ["Sinapsta impulsun bir nörondan diğerine nasıl aktarıldığını yazınız.","Akson ucundan sinaps boşluğuna nörotransmitter salgılanır; bu madde karşı nöron zarındaki reseptörlere bağlanarak yeni bir impuls başlatır.","Nörotransmitter salgısını belirtme","Reseptöre bağlanıp yeni impuls oluşumunu belirtme"],
 ["Tablodan yararlanarak sinapstaki iletimin neden tek yönlü olduğunu yazınız.","Nörotransmitter yalnızca akson ucunda salgılanır, reseptörler ise karşı nöronun dendrit/gövdesindedir; bu yüzden iletim tek yönlüdür.","Salgının yalnızca akson ucunda olduğunu belirtme","Reseptör konumunu tek yönlülükle ilişkilendirme"]]),
Q("11.1.1.1","Merkezî ve çevresel sinir sistemi",`<p>Bir kişi ayağına çivi batınca ayağını geri çeker ve ardından “Ah!” diye bağırır.</p>${BT(["Aşama","Görev alan bölüm"],[["Batma uyarısının algılanması","Çevresel (duyu nöronu)"],["Ayağın hızla çekilmesi","Omurilik + motor nöron"],["Acının fark edilip bağırma kararı","Beyin"]])}`,[
 ["Tablodaki aşamalarda merkezî ve çevresel sinir sistemine ait yapıları ayırarak yazınız.","Merkezî: beyin ve omurilik. Çevresel: duyu ve motor nöronlar (sinirler).","Merkezî sinir sistemini doğru yazma","Çevresel sinir sistemini doğru yazma"],
 ["Bu olayda sinir sisteminin bölümleri arasındaki iş birliğini sıralayarak açıklayınız.","Duyu nöronu uyarıyı omuriliğe taşır, omurilik motor nöron aracılığıyla refleks verir, impuls beyne de gider ve beyin acıyı algılayıp bilinçli tepkiyi (bağırma) oluşturur.","Duyu → omurilik → motor sırasını belirtme","Beynin bilinçli tepkideki rolünü belirtme"]])
];
/* 11.1.1.2 endokrin (5) */
F.A112=[
Q("11.1.1.2","Bezler ve hormonlar",`<p>Üç öğrenci, vücutta görev yapan üç hormonu araştırmıştır.</p>${BT(["Öğrenci","Araştırılan hormon"],[["Ali","Tiroksin"],["Ece","Adrenalin"],["Can","İnsülin"]])}`,[
 ["Her hormonu salgılayan bezi ve hormonun temel görevini yazınız.","Tiroksin: tiroit bezi; metabolizma hızını artırır. Adrenalin: böbreküstü bezi; kalp hızını ve kan şekerini artırır. İnsülin: pankreas; kan şekerini düşürür.","Üç bezi doğru yazma","Üç hormonun görevini doğru yazma"],
 ["Endokrin bezlerin salgılarını nasıl ilettiğini, ekzokrin bezlerle karşılaştırarak yazınız.","Endokrin bezler kanalsızdır ve hormonu doğrudan kana verir; ekzokrin bezler salgılarını kanalla vücut yüzeyine veya boşluklara boşaltır.","Endokrin bezin kana salgıladığını belirtme","Ekzokrin bezin kanalla taşıdığını belirtme"]]),
Q("11.1.1.2","Kan şekerinin düzenlenmesi",`<p>Sağlıklı bir kişinin yemekten sonra ölçülen kan şekeri değerleri grafikte verilmiştir.</p>${BL("Kan şekeri (mg/dL)",["0","1","2","3","4"],[90,150,115,95,90],"Yemekten sonra geçen süre (saat)","mg/dL")}${BTEM}`,[
 ["Birinci saatte kan şekerinin yükselme nedenini ve ardından etkinleşen hormonu yazınız.","Sindirilen besinlerden glikoz kana geçtiği için kan şekeri yükselir; ardından pankreastan insülin salgılanır.","Yükselme nedenini belirtme","İnsülini belirtme"],
 ["2. ile 4. saat arasında kan şekerinin dengeye gelmesini hormonun etkisiyle açıklayınız.","İnsülin glikozun hücrelere girmesini ve karaciğerde glikojene dönüşmesini sağlar; kan şekeri düşünce insülin salgısı azalır (negatif geri bildirim).","Glikozun hücreye girişi/glikojene dönüşümünü belirtme","Salgının azalmasını geri bildirimle ilişkilendirme"]]),
Q("11.1.1.2","Tiroksin ve iyot",`<p>İyot bakımından fakir bir bölgede yaşayan bazı kişilerde boyunda şişlik, yorgunluk ve kilo alma gözlenmiştir.</p>`,[
 ["Bu kişilerde tiroit bezinin büyümesinin nedenini yazınız.","İyot eksikliğinde tiroksin yeterince üretilemez; hipofiz bezi uyarıcı hormonla tiroiti uyarmaya devam ettiği için bez büyür (guatr).","İyot-tiroksin ilişkisini belirtme","Bezin uyarılmaya devam ettiği için büyüdüğünü belirtme"],
 ["Yorgunluk ve kilo almayı tiroksinin görevi ile ilişkilendiriniz.","Tiroksin metabolizma hızını artırır; eksikliğinde metabolizma yavaşlar, enerji kullanımı azalır, kişi çabuk yorulur ve kilo alır.","Tiroksinin metabolizmayı hızlandırdığını belirtme","Eksikliğin yorgunluk ve kilo almaya yol açtığını belirtme"]]),
Q("11.1.1.2","Adrenalin ve stres",`<p>Ani bir köpek saldırısı karşısında Ali’nin kalp atışı hızlanmış, göz bebekleri genişlemiş ve kan şekeri yükselmiştir.</p>`,[
 ["Bu tepkilere neden olan hormonu ve salgılandığı bezi yazınız.","Hormon adrenalindir; böbreküstü bezinden salgılanır.","Adrenalini belirtme","Böbreküstü bezini belirtme"],
 ["Sinirsel ve hormonal denetimi tepkinin hızı ve etki süresi bakımından karşılaştırınız.","Sinirsel denetim çok hızlı başlar ve kısa sürer; hormonal denetim kan yoluyla taşındığı için daha yavaş başlar ve daha uzun süre etki eder.","Hız karşılaştırması yapma","Etki süresi karşılaştırması yapma"]]),
Q("11.1.1.2","Hipofiz ve büyüme hormonu",`<p>Üç kişinin 18 yaşındaki boy uzunlukları ve çocukluktaki büyüme hormonu salgıları verilmiştir.</p>${BT(["Kişi","Boy","Büyüme hormonu salgısı"],[["K","138 cm","Çok az"],["L","172 cm","Normal"],["M","215 cm","Çok fazla"]])}`,[
 ["K ve M kişilerindeki boy farkını büyüme hormonuyla ilişkilendirerek açıklayınız.","K’de büyüme hormonu yetersizdir, bu nedenle boy kısa kalır (cücelik). M’de salgı fazladır, boy aşırı uzar (devlik).","K’yi yetersiz salgıyla açıklama","M’yi fazla salgıyla açıklama"],
 ["Hipofizin başka endokrin bezlerin çalışmasını etkilemesine bir örnek veriniz.","Hipofiz, salgıladığı uyarıcı hormonla tiroit bezini uyararak tiroksin salgılanmasını denetler.","Hipofizin diğer bezi uyardığını belirtme","Örneği doğru verme"]])
];
/* 11.1.1.5 duyu (5) */
F.A115=[
Q("11.1.1.5","Gözün yapısı",`<p>İnsan gözünün bazı bölümleri şekilde K, L, M ve N harfleriyle gösterilmiştir.</p>${FGOZ()}`,[
 ["K, L ve M ile gösterilen yapıların adlarını ve görevlerini yazınız.","K kornea: ışığı geçirir ve kırar. L mercek: ışığı retinaya odaklar. M retina: ışığı algılayan reseptörleri taşır.","K’nin adı ve görevi","L’nin adı ve görevi","M’nin adı ve görevi"],
 ["Uzaktaki bir cisme bakan kişi yakındaki bir cisme baktığında L yapısında nasıl bir değişim olur? Nedenini yazınız.","Mercek kalınlaşır; böylece yakın cismin ışığı retina üzerine odaklanır.","Merceğin kalınlaştığını belirtme","Odaklanma nedeniyle ilişkilendirme"]]),
Q("11.1.1.5","Kulakta ses iletimi ve basınç",`<p>Uçağın kalkış ve inişinde kulakları tıkanan yolcular yutkunduklarında rahatlamaktadır.</p>`,[
 ["Bu rahatlamayı sağlayan yapıyı ve görevini yazınız.","Östaki borusu; orta kulak ile yutak arasında hava geçişini sağlayarak kulak zarının iki yanındaki basıncı dengeler.","Östaki borusunu belirtme","Basınç dengelemeyi belirtme"],
 ["Ses dalgalarının dış kulaktan iç kulağa iletilme sırasını yazınız.","Kulak kepçesi → kulak zarı → çekiç, örs, üzengi kemikçikleri → iç kulak (salyangoz), burada reseptörler impuls oluşturur.","Kulak zarı ve kemikçiklerin sırasını belirtme","İç kulakta impuls oluşumunu belirtme"]]),
Q("11.1.1.5","Deride duyu reseptörleri",`<p>Derinin üç bölgesinde dokunma reseptörü yoğunluğu ölçülmüştür.</p>${BT(["Bölge","Reseptör sayısı (1 cm²)"],[["Parmak ucu","120"],["Avuç içi","50"],["Sırt","10"]])}${BTEM}`,[
 ["Tabloya göre ince dokunuşların en kolay ayırt edildiği bölgeyi ve nedenini yazınız.","Parmak ucu; çünkü birim alanda en çok dokunma reseptörü bulunur.","Parmak ucunu belirtme","Reseptör yoğunluğuyla ilişkilendirme"],
 ["Derideki reseptör çeşitlerinden ikisini uyaran türleriyle yazınız.","Mekanoreseptör: dokunma/basınç; termoreseptör: sıcaklık; ağrı reseptörü: zarar verici uyaran.","İki reseptörü adlandırma","Uyaran türlerini eşleştirme"]]),
Q("11.1.1.5","Koku ve tat",`<p>Nezle olan Elif, yemeklerin tadını eskisi gibi alamadığını fark etmiştir.</p>`,[
 ["Burun tıkalıyken tat algısının zayıflama nedenini yazınız.","Tat algısı koku duyusuyla birlikte oluşur; burun tıkalıyken koku reseptörleri uyarılamadığı için beyin eksik bilgi alır.","Koku-tat birlikteliğini belirtme","Reseptörlerin uyarılamadığını belirtme"],
 ["Dildeki tat tomurcuklarının algıladığı temel tatları yazınız.","Tatlı, tuzlu, ekşi ve acı (ve umami).","En az dört temel tadı yazma","Tat tomurcuklarını reseptör olarak belirtme"]]),
Q("11.1.1.5","Dengenin sağlanması",`<p>Araba yolculuğunda arka koltukta kitap okuyan Selin’in başı dönmüş ve midesi bulanmıştır.</p>`,[
 ["Dengeyle ilgili iç kulak yapısını ve görevini yazınız.","İç kulaktaki yarım daire kanalları baş hareketini ve konumunu algılayarak denge bilgisini beyne iletir.","Yarım daire kanallarını belirtme","Denge görevini belirtme"],
 ["Selin’deki baş dönmesini gözler ile iç kulaktan gelen bilgiler arasında ilişkilendirerek açıklayınız.","Gözleri sabit sayfaya bakarken iç kulağı hareketi algılar; beyne çelişkili bilgi gittiği için baş dönmesi ve bulantı oluşur.","Çelişkili duyusal bilgiyi belirtme","Beynin bu bilgileri birleştirdiğini belirtme"]])
];
})();
(function(){"use strict";const {Q,H,BT,BL,BB,FKEMIK,FEKLEM,FSINDIRIM,BTEM}=window.YZB11;const F=window.YZB11.F;
const KAS=()=>H(window.Vkas());
/* 11.1.2.1 destek ve hareket (15) */
F.A121=[
Q("11.1.2.1","Uzun kemiğin yapısı",`<p>Bir uzun kemiğin boyuna kesiti şekilde K, L, M ve N harfleriyle gösterilmiştir.</p>${FKEMIK()}`,[
 ["K, L ve M ile gösterilen yapıların adlarını ve görevlerini yazınız.","K süngerimsi kemik dokusu (kemik ucu): kemiği hafifletir, darbeleri emer, kırmızı ilik barındırır. L sert (sıkı) kemik dokusu: kemiğe dayanıklılık ve destek sağlar. M kemik iliği boşluğu: sarı ilik yağ depolar.","K, L ve M’yi doğru adlandırma","Görevleri doğru yazma"],
 ["N ile gösterilen yapı hasar görürse kemikte hangi süreç etkilenir? Yazınız.","N kemik zarıdır; kemiğin beslenmesini ve enine kalınlaşmasını sağlar, kırık onarımında rol alır; hasarında bu süreçler aksar.","Kemik zarını belirtme","Beslenme/onarım rolünü belirtme"]]),
Q("11.1.2.1","Kemik türleri",`<p>Dört kemiğin biçim ve görevleri tabloda verilmiştir.</p>${BT(["Kemik","Biçim özelliği"],[["Uyluk kemiği","Uzun, içi boş silindir"],["Kaburga","Uzun, yassıya yakın, eğri"],["Kafatası kemiği","İnce, geniş yüzeyli"],["El bileği kemiği","Küçük, küboid"]])}`,[
 ["Kemikleri uzun, yassı ve kısa kemik olarak sınıflandırınız.","Uyluk: uzun kemik. Kafatası kemiği ve kaburga: yassı kemik. El bileği: kısa kemik.","Uzun kemiği doğru belirleme","Yassı ve kısa kemikleri doğru belirleme"],
 ["Yassı kemiklerin görevini yapılarıyla ilişkilendirerek yazınız.","Geniş yüzeyleri iç organları (beyin, akciğer, kalp) korur ve kasların tutunması için geniş yüzey sağlar.","Koruma görevini belirtme","Yapıyla ilişkilendirme"]]),
Q("11.1.2.1","Kemiğin gelişimi",`<p>Doğumda iskeletin büyük bölümü kıkırdaktan oluşur. Yetişkinlikte ise kıkırdak yalnızca bazı bölgelerde (kulak kepçesi, burun, eklem yüzeyi) bulunur.</p>`,[
 ["Çocuklukta kemiklerin boyca uzamasını sağlayan yapıyı ve bu yapıdaki olayı yazınız.","Uzun kemiğin uçlarındaki kıkırdak büyüme plakları; kıkırdak hücreleri bölünüp kemikleşerek kemiği uzatır.","Büyüme plağını belirtme","Kıkırdağın kemikleşmesini belirtme"],
 ["Ergenlik sonunda büyüme plağı kemikleştiğinde boy uzaması neden durur? Yazınız.","Kıkırdak hücreleri bölünemez, yeni kemik dokusu eklenemez; bu yüzden uzama durur.","Plağın kemikleştiğini belirtme","Uzamanın durması ilişkisini kurma"]]),
Q("11.1.2.1","Eklem çeşitleri",`<p>Üç eklemin hareket özellikleri tabloda verilmiştir.</p>${BT(["Eklem","Hareket"],[["Kafatası kemikleri arası","Hareket yok"],["Omurlar arası","Çok sınırlı"],["Omuz","Her yönde geniş hareket"]])}`,[
 ["Eklemleri hareket yeteneklerine göre sınıflandırınız.","Kafatası: oynamaz eklem. Omurlar arası: yarı oynar eklem. Omuz: oynar eklem.","Oynamaz ve yarı oynar eklemi doğru belirleme","Oynar eklemi doğru belirleme"],
 ["Kafatası eklemlerinin hareketsiz olmasının işlevsel önemini yazınız.","Beyni kesintisiz bir kutu gibi koruması için kemikler sıkıca birleşir; hareket gerekmez.","Koruma işlevini belirtme","Hareketsizlikle ilişkilendirme"]]),
Q("11.1.2.1","Oynar eklem yapısı",`<p>Bir oynar eklemin yapısı şekilde K, L ve M harfleriyle gösterilmiştir.</p>${FEKLEM()}`,[
 ["K, L ve M ile gösterilen yapıları ve görevlerini yazınız.","K eklem kıkırdağı: sürtünmeyi azaltır, darbeyi emer. L eklem sıvısı boşluğu: kayganlaştırır ve besler. M bağ: kemikleri birbirine bağlar, eklemi sabitler.","Adlandırma doğruluğu","Görevlerin doğruluğu"],
 ["Eklem kıkırdağı aşınan bir kişide yürürken ağrı hissedilmesini açıklayınız.","Kıkırdak aşınınca kemik uçları doğrudan sürtünür ve darbeler emilmez; ağrı ve hareket kısıtlılığı oluşur.","Sürtünme artışını belirtme","Darbe emilmemesini belirtme"]]),
Q("11.1.2.1","Kas türleri",`<p>Üç kas doku türünün özellikleri tabloda verilmiştir.</p>${BT(["Özellik","Kas I","Kas II","Kas III"],[["Çizgilenme","Var","Yok","Var"],["Çekirdek sayısı","Çok","Tek","Tek (ve dallanmış)"],["Çalışma","İstemli","İstemsiz","İstemsiz"],["Bulunduğu yer","Kol, bacak","Mide, bağırsak","Kalp"]])}`,[
 ["Kas I, II ve III’ün adlarını yazınız.","Kas I: çizgili (iskelet) kas. Kas II: düz kas. Kas III: kalp kası.","Üç kası doğru adlandırma","Tablodaki özellikle ilişkilendirme"],
 ["Kalp kasının yorulmadan sürekli çalışabilmesinin biyolojik önemini yazınız.","Kalp kasının istemsiz ve ritmik çalışması kanın dolaşımını kesintisiz sağlar; hayati bir görevdir.","İstemsiz ve ritmik çalışmayı belirtme","Kan dolaşımına katkısını belirtme"]]),
Q("11.1.2.1","Kasın kasılma mekanizması",`<p>Gevşek ve kasılı hâldeki bir kas lifinin yapısı şemada gösterilmiştir.</p>${KAS()}`,[
 ["Şemadaki aktin ve miyozin iplikçiklerinin kasılma sırasındaki davranışını yazınız.","Aktin ve miyozin iplikçikleri birbiri üzerine kayarak kas boyunu kısaltır; iplikçiklerin kendisi kısalmaz.","Kayma hareketini belirtme","İplikçiklerin kısalmadığını belirtme"],
 ["Kasılmanın gerçekleşmesi için gereken iki etmeni yazınız.","ATP (enerji) ve kalsiyum iyonları (uyarı).","ATP’yi belirtme","Kalsiyum veya impuls uyarısını belirtme"]]),
Q("11.1.2.1","Antagonist kaslar",`<p>Kol dirsekten bükülürken ön koldaki biseps kası kasılır, arka koldaki triseps kası gevşer; kol uzatılırken tam tersi olur.</p>`,[
 ["Biseps ve triseps arasındaki ilişkiyi yazınız.","Biseps ve triseps antagonist (zıt çalışan) kaslardır; biri kasılırken diğeri gevşer.","Zıt çalıştıklarını belirtme","Kasılma/gevşeme dönüşümünü belirtme"],
 ["Kasların kemikleri hareket ettirmesini tendon ve eklemle ilişkilendiriniz.","Kas kasılınca tendon kemiği çeker; kemik eklem etrafında döner ve hareket oluşur.","Tendonun kemiği çekmesini belirtme","Eklemin hareketi sağladığını belirtme"]]),
Q("11.1.2.1","Tendon ve bağ",`<p>Bir sporcunun diz çevresinde iki farklı yapıda yaralanma yaşanmıştır: I. kası kemiğe bağlayan doku; II. iki kemiği birbirine bağlayan doku.</p>`,[
 ["I ve II ile verilen dokuların adlarını yazınız.","I: tendon (kiriş). II: bağ (ligament).","Tendonu doğru yazma","Bağı doğru yazma"],
 ["Bağ yırtılan bir kişide diz hareketlerinin nasıl etkileneceğini yazınız.","Kemikleri sabit tutan bağ zayıfladığından eklem dengesiz olur; diz kayar, ağrı ve hareket kısıtlılığı oluşur.","Eklem dengesizliğini belirtme","Hareket/ağrı sonucunu belirtme"]]),
Q("11.1.2.1","İskeletin bölümleri",`<p>İskelet, eksen ve uzuv iskeleti olarak iki bölümde incelenir.</p>${BT(["Kemik grubu","Bölüm"],[["Kafatası, omurga, kaburga","?"],["Kol, bacak, omuz ve leğen kuşağı","?"]])}`,[
 ["Tablodaki “?” yerlerini tamamlayınız.","Kafatası, omurga, kaburga: eksen iskeleti. Kol, bacak ve kuşaklar: uzuv (ekstremite) iskeleti.","Eksen iskeletini belirtme","Uzuv iskeletini belirtme"],
 ["Eksen iskeletinin vücut için iki görevini yazınız.","Vücudu destekler; beyin, omurilik, kalp ve akciğerleri korur.","Destek görevini belirtme","Koruma görevini belirtme"]]),
Q("11.1.2.1","Omurga ve duruş",`<p>Uzun süre bilgisayar başında yanlış oturan bir öğrenci sırt ağrısı yaşamaktadır.</p>`,[
 ["Omurganın destek sistemindeki görevini yazınız.","Gövdeyi dik tutar, ağırlığı taşır, omuriliği korur ve esnekliği sayesinde hareketi sağlar.","Destek/taşıma görevini belirtme","Omuriliği korumayı belirtme"],
 ["Öğrencideki ağrıyı omurlar arası yapılarla ve kaslarla ilişkilendirerek açıklayınız.","Yanlış duruş omurlar arasındaki kıkırdak disklere ve sırt kaslarına eşit olmayan yük bindirir; kaslar gerilir, yorulur ve ağrı oluşur.","Disklere/omurlara düzensiz yükü belirtme","Kasların gerilip yorulmasını belirtme"]]),
Q("11.1.2.1","Kas yorgunluğu",`<p>Uzun süre şınav çeken bir sporcunun kolundaki kaslar bir süre sonra kasılamaz hâle gelmiştir; dinlenince tekrar çalışmıştır.</p>`,[
 ["Kasın yorulmasının nedenini oksijen kullanımı bakımından yazınız.","Yoğun çalışmada oksijen yetersiz kalır, kas laktik asit fermantasyonuyla enerji üretir; biriken laktik asit yorgunluğa yol açar.","Oksijen yetersizliğini belirtme","Laktik asit birikimini belirtme"],
 ["Dinlenmenin kasın yeniden çalışmasını nasıl sağladığını yazınız.","Oksijen yeniden sağlanır, laktik asit uzaklaştırılır veya yıkılır, ATP stokları yenilenir.","Laktik asidin uzaklaştırılmasını belirtme","Oksijen/ATP yenilenmesini belirtme"]]),
Q("11.1.2.1","Kalsiyum ve kemik",`<p>Farklı yaş gruplarındaki bireylerin kemik yoğunluğu temsilî olarak grafikte verilmiştir.</p>${BB("Kemik yoğunluğu (temsilî birim)",["10","25","45","70"],[70,100,85,55],"Yaş","birim",["#2A7F9E","#2E7A52","#F0B032","#D8452B"])}${BTEM}`,[
 ["Grafiğe göre kemik yoğunluğunun en yüksek olduğu yaşı ve nedenini yazınız.","25 yaş; kemik kütlesinin en çok biriktiği dönemdir.","25 yaşı belirtme","Kütle birikimiyle ilişkilendirme"],
 ["İleri yaşta kemik yoğunluğu azalan kişilerde kalsiyum ve D vitaminin önemini yazınız.","Kalsiyum kemiğin yapı taşıdır; D vitamini bağırsaktan kalsiyum emilimini artırır. Yetersizlikte kemikler zayıflar ve kolay kırılır.","Kalsiyumun yapı taşı olduğunu belirtme","D vitamininin emilimi artırdığını belirtme"]]),
Q("11.1.2.1","Düz kas ve istemsiz hareket",`<p>Yemek yedikten sonra besinler yemek borusunda ve mide-bağırsakta ilerler; kişi bu hareketleri kontrol edemez.</p>`,[
 ["Bu harekete neden olan kas türünü ve çalışma özelliğini yazınız.","Düz kas; istemsiz ve yavaş çalışır.","Düz kası belirtme","İstemsiz çalışmayı belirtme"],
 ["Düz kasın çizgili kasa göre kasılma özelliğinin sindirimdeki önemini yazınız.","Düz kas yavaş ama uzun süre yorulmadan kasılır; peristaltik hareketle besini ilerletir.","Yavaş, uzun kasılmayı belirtme","Besinin ilerletilmesiyle ilişkilendirme"]]),
Q("11.1.2.1","Kemik iliği",`<p>Yüksek rakıma çıkan bir sporcunun kanındaki alyuvar sayısı birkaç hafta içinde artmıştır.</p>`,[
 ["Bu artışı sağlayan yapıyı ve görevini yazınız.","Kemiklerdeki kırmızı kemik iliği; kan hücrelerini (alyuvar) üretir.","Kırmızı iliği belirtme","Kan hücresi üretimini belirtme"],
 ["Kemiğin destek ve koruma dışındaki bu işlevini iskelet sistemi için önem bakımından yazınız.","İskelet yalnızca destek ve hareket değil, kan hücresi üretimi ve mineral depolama gibi görevler de yapar; bu da vücut dengesine katkı sağlar.","Kan hücresi üretimini belirtme","Mineral depolamayı veya ek bir göreve değinme"]])
];
/* 11.1.2.2 */
F.A122=[Q("11.1.2.2","Destek ve hareket sistemi rahatsızlıkları",`<p>Üç kişi rahatsızlıklarını anlatmıştır: K: “Kemiklerim zayıfladı, hafif düşmede kırıldı.” L: “Omurgam yana doğru eğrildi.” M: “Eklem kıkırdağım aşındı, diz ağrıyor.”</p>`,[
 ["K, L ve M kişilerinin rahatsızlıklarının adlarını yazınız.","K: osteoporoz. L: skolyoz. M: kireçlenme (osteoartrit).","K’nin rahatsızlığı","L ve M’nin rahatsızlığı"],
 ["Rahatsızlıklardan birini seçerek korunma yollarından ikisini yazınız.","Osteoporoz: kalsiyum ve D vitaminli beslenme, spor, güneşlenme. Skolyoz: doğru duruş, düzenli kontrol. Kireçlenme: kilo kontrolü, eklemi aşırı yüklememe.","Bir rahatsızlığı doğru seçme","İki korunma yolunu yazma"]])];
/* 11.1.3.1 sindirim (11) */
F.A131=[
Q("11.1.3.1","Sindirim sistemi organları",`<p>Sindirim sistemi organlarının bir kısmı şekilde K, L, M, N, P, R ve S harfleriyle gösterilmiştir.</p>${FSINDIRIM()}`,[
 ["K, M ve R ile gösterilen organların adlarını ve sindirimdeki görevlerini yazınız.","K ağız: mekanik sindirim ve tükürükle kimyasal sindirimin başlangıcı. M mide: protein sindiriminin başlaması ve besinin depolanması. R ince bağırsak: sindirimin tamamlanması ve emilim.","Üç organı doğru adlandırma","Görevleri doğru yazma"],
 ["N ve P ile gösterilen organların sindirime katkısını yazınız.","N karaciğer: safra üretir (yağların emülsiyonlaşması). P pankreas: sindirim enzimlerini ince bağırsağa salgılar.","N’nin katkısı","P’nin katkısı"]]),
Q("11.1.3.1","Ağızda sindirim",`<p>Bir öğrenci ekmeği uzun süre çiğnediğinde ağzında hafif tatlı bir tat hissetmiştir.</p>`,[
 ["Tatlı tadın oluşumunu hangi sindirim türü ve enzimle açıklarsınız? Yazınız.","Tükürükteki amilaz enzimi (kimyasal sindirim) nişastayı maltoz gibi şekerlere ayırır; bu yüzden tat tatlılaşır.","Amilazı belirtme","Nişastanın şekere ayrıldığını belirtme"],
 ["Besini çiğnemenin sindirime katkısını yazınız.","Mekanik sindirim besini küçültür, yüzey alanını artırır; enzimler daha etkin çalışır.","Mekanik sindirimi belirtme","Yüzey alanı-enzim ilişkisini belirtme"]]),
Q("11.1.3.1","Midede sindirim",`<p>Mide özsuyu içeriği tabloda verilmiştir.</p>${BT(["Madde","Görevi"],[["Hidroklorik asit (HCl)","?"],["Pepsin","?"],["Mukus","?"]])}`,[
 ["Tablodaki maddelerin görevlerini yazınız.","HCl: asidik ortam sağlar, mikropları öldürür, pepsini etkinleştirir. Pepsin: proteinleri küçük parçalara ayırır. Mukus: mide duvarını asitten korur.","HCl’nin görevi","Pepsin ve mukusun görevleri"],
 ["Mukus salgısı azalan bir kişide ortaya çıkabilecek sorunu gerekçesiyle yazınız.","Mide duvarı asitten korunamaz; tahriş olur, gastrit veya ülser gelişebilir.","Mide duvarının zarar gördüğünü belirtme","Asit etkisiyle ilişkilendirme"]]),
Q("11.1.3.1","İnce bağırsakta sindirim",`<p>İnce bağırsakta karbonhidrat, protein ve yağlar farklı enzimlerle sindirilir.</p>${BT(["Besin","Sindirimin sonunda oluşan birim"],[["Karbonhidrat","Glikoz"],["Protein","?"],["Yağ","?"]])}`,[
 ["Tablodaki “?” yerlerini tamamlayınız.","Protein: amino asit. Yağ: gliserol ve yağ asidi.","Proteini doğru yazma","Yağı doğru yazma"],
 ["Karaciğerde üretilen safranın yağ sindirimindeki rolünü yazınız.","Safra enzim içermez; yağı küçük damlacıklara ayırarak (emülsiyon) lipaz enziminin etki yüzeyini artırır.","Enzim içermediğini veya emülsiyonu belirtme","Yüzey artışını belirtme"]]),
Q("11.1.3.1","Emilim ve villus",`<p>İnce bağırsağın iç yüzeyi villuslarla kaplıdır. Villusların yüzeyinde mikrovilluslar, içinde kılcal damar ve lenf kapilleri bulunur.</p>`,[
 ["Villus ve mikrovilluslar emilim için ne sağlar? Yazınız.","Emilim yüzeyini çok artırarak besinlerin kısa sürede ve yüksek oranda emilmesini sağlar.","Yüzey artışını belirtme","Emilim hızı/verimiyle ilişkilendirme"],
 ["Glikoz ve yağ asitlerinin emildikten sonra hangi damarlara geçtiğini yazınız.","Glikoz kılcal damara (kana); yağ asitleri ve gliserol lenf kapillerine geçer.","Glikozun kana geçişini belirtme","Yağ asitlerinin lenfe geçişini belirtme"]]),
Q("11.1.3.1","Enzim etkinliği grafiği",`<p>Üç enzimin farklı pH değerlerindeki etkinliği grafikte verilmiştir.</p>${BL("Enzim etkinliği (%)",["1","3","5","7","9"],[10,80,15,5,2],"pH","%",[{y:[10,80,15,5,2],c:"#D8452B"},{y:[2,5,30,95,40],c:"#2A7F9E"}])}${BTEM}`,[
 ["Kırmızı ve mavi çizgilerin hangi sindirim enzimlerine benzediğini ve nedenini yazınız.","Kırmızı çizgi pepsine (asidik ortamda çalışır), mavi çizgi tükürük amilazı veya pankreas enzimlerine (nötr/hafif bazik ortamda çalışır) benzer.","Kırmızıyı asidik enzimle eşleştirme","Maviyi nötr/bazik enzimle eşleştirme"],
 ["Midede çalışan enzimin ince bağırsağa geçtiğinde işlevini kaybetmesini açıklayınız.","İnce bağırsakta ortam bazik/nötrdür; pepsin asidik pH’ta çalıştığı için etkinliği düşer.","pH farkını belirtme","Enzimin ortama özgülüğüyle ilişkilendirme"]]),
Q("11.1.3.1","Kalın bağırsak",`<p>Kalın bağırsakta sindirilemeyen artıklardan su ve bazı vitaminler emilir; burada bakteri florası yaşar.</p>`,[
 ["Kalın bağırsağın iki görevini yazınız.","Su ve mineral emilimi yapar; K vitamini ve B vitamini üreten bakteriler yaşar; dışkı oluşumu.","Su emilimi","Vitamin/bakteri veya dışkı oluşumu"],
 ["Kalın bağırsakta su emilimi azalırsa dışkının durumunun nasıl değişeceğini yazınız.","Su emilmediği için dışkı sulu olur (ishal).","İshali belirtme","Su emilimiyle ilişkilendirme"]]),
Q("11.1.3.1","Pankreasın iki görevi",`<p>Pankreas hem sindirim sisteminin hem de endokrin sistemin bir parçasıdır.</p>`,[
 ["Pankreasın sindirim ve endokrin görevlerini yazınız.","Sindirim: ince bağırsağa enzim (amilaz, lipaz, tripsin) salgılar. Endokrin: kana insülin ve glukagon salgılar.","Sindirim görevini belirtme","Endokrin görevini belirtme"],
 ["Pankreas kanalı tıkanırsa ortaya çıkabilecek bir sindirim sorununu yazınız.","Enzimler ince bağırsağa ulaşamaz; yağ, protein ve karbonhidrat sindirimi yetersiz olur.","Enzim akışının kesildiğini belirtme","Sindirimin aksadığını belirtme"]]),
Q("11.1.3.1","Peristaltik hareket",`<p>Baş aşağı yatan bir kişinin yuttuğu su yine de mideye ulaşır.</p>`,[
 ["Bunu sağlayan hareketin adını ve oluşumunu yazınız.","Peristaltik hareket; yemek borusu duvarındaki düz kasların dalga hâlinde kasılıp gevşemesiyle olur.","Peristaltiği belirtme","Düz kasların dalga hâlinde çalışmasını belirtme"],
 ["Bu hareketin yalnızca yemek borusunda değil bağırsaklarda da bulunmasının önemini yazınız.","Besinin sindirim borusunda ilerlemesini, karışmasını ve emilimini sağlar.","İlerlemeyi belirtme","Karışma/emilim katkısını belirtme"]]),
Q("11.1.3.1","Besin ve sindirim ürünleri",`<p>Bir öğrenci sindirim sürecini özetleyen tablo hazırlamıştır.</p>${BT(["Besin","Enzim","Sindirim yeri"],[["Nişasta","Amilaz","Ağız ve ince bağırsak"],["Protein","Pepsin, tripsin","Mide ve ince bağırsak"],["Yağ","Lipaz","İnce bağırsak"]])}`,[
 ["Tabloya göre sindirimin en çok hangi organda tamamlandığını ve nedenini yazınız.","İnce bağırsak; üç besin türünün sindirimi de burada tamamlanır.","İnce bağırsağı belirtme","Nedeni tabloyla destekleme"],
 ["Selüloz sindirim enzimlerinin bulunmadığı bir besindir. İnsan beslenmesinde selülozun önemini yazınız.","Selüloz sindirilmez, lif olarak bağırsak hareketlerini düzenler ve kabızlığı önler.","Sindirilmediğini belirtme","Lif olarak bağırsak sağlığına katkı"]]),
Q("11.1.3.1","Sindirim sisteminde yüzey alanı",`<p>Bir yetişkinin ince bağırsağı yaklaşık 6 m uzunluğundadır; iç yüzeyi katlantılı ve villusludur.</p>`,[
 ["Katlantıların ve villusların toplam yüzeye etkisini yazınız.","İç yüzey alanını çok artırır, emilim kapasitesini yükseltir.","Yüzey artışını belirtme","Emilim kapasitesine katkıyı belirtme"],
 ["Bağırsağın uzun olmasının besin emilimi bakımından avantajını yazınız.","Besin daha uzun süre temas eder; enzimler etki edebilir ve emilim tamamlanır.","Temas süresinin uzadığını belirtme","Enzim etkisi/emilimin tamamlanmasını belirtme"]])
];
/* 11.1.3.2 */
F.A132=[Q("11.1.3.2","Sindirim sistemi rahatsızlıkları",`<p>Üç kişinin şikâyetleri: K: yemekten sonra göğüste yanma, ekşime. L: süt içince şişkinlik ve ishal. M: mide duvarında yara ve açken artan ağrı.</p>`,[
 ["K, L ve M’deki rahatsızlıkların adlarını yazınız.","K: reflü. L: laktoz intoleransı. M: mide ülseri.","K’nin rahatsızlığı","L ve M’nin rahatsızlıkları"],
 ["L kişisinde laktoz intoleransının nedenini enzim bakımından yazınız.","Laktaz enzimi yetersizdir; süt şekeri (laktoz) sindirilemez, bağırsakta gaz ve ishale yol açar.","Laktaz eksikliğini belirtme","Laktozun sindirilememesinin sonucunu belirtme"]])];
/* 11.1.3.3 */
F.A133=[
Q("11.1.3.3","Sağlıklı beslenme ve sindirim",`<p>Bir öğrenci düzensiz öğün atlıyor, hızlı yemek yiyor ve az su içiyor. Sık sık karın ağrısı ve kabızlık yaşıyor.</p>`,[
 ["Öğrencinin alışkanlıklarının sindirim sistemine olası zararlarını yazınız.","Düzensiz öğün mide asidinin boş mideye zarar vermesine, hızlı yeme yeterli çiğnememeye, az su ve lif ise kabızlığa yol açar.","İki alışkanlığın zararını belirtme","Kabızlıkla ilişkilendirme"],
 ["Sindirim sağlığını korumak için üç öneri yazınız.","Düzenli öğün, iyi çiğneme, bol su ve lifli besin tüketimi, hijyen, işlenmiş gıda azaltma.","Üç öneriden en az ikisi","Önerileri gerekçelendirme"]]),
Q("11.1.3.3","Hijyen ve sindirim",`<p>Yaz tatilinde çeşme suyu içmeden önce kaynatmayan ve elini yıkamayan bir grup çocuk ishal olmuştur.</p>`,[
 ["Bu olayda ishalin olası nedenini yazınız.","Mikroplu su veya el yoluyla bulaşan bakteri/virüs bağırsağı tahriş eder; ishal oluşur.","Mikrobu belirtme","Bulaşma yolunu belirtme"],
 ["Bu tür enfeksiyonlardan korunmak için alınacak önlemleri yazınız.","El yıkama, temiz/kaynatılmış su, yıkanmış sebze ve meyve, besinlerin uygun saklanması.","İki önlemi yazma","Önlemleri nedenleriyle açıklama"]])
];
/* 11.1.4.1 */
F.A141=[Q("11.1.4.1","Kalp, kan ve damarlar",`<p>Kalbin odacıkları şekilde gösterilmiştir.</p>${H(window.Vkalp())}${BT(["Damar","Kan akış yönü","Duvar yapısı"],[["X","Kalpten uzaklaşır","Kalın ve elastik"],["Y","Kalbe gelir","İnce, kapakçıklı"]])}`,[
 ["X ve Y damarlarının adlarını yazınız ve kalp odacıklarından hangisi Y ile temas eder belirtiniz.","X atardamar, Y toplardamardır; toplardamarlar kanı kulakçıklara getirir.","Damarları doğru adlandırma","Kulakçık bağlantısını belirtme"],
 ["Sol karıncığın duvarının sağ karıncığa göre daha kalın olmasının nedenini yazınız.","Sol karıncık kanı tüm vücuda pompalar, bu yüzden daha güçlü kasılması gerekir.","Büyük dolaşıma pompalamayı belirtme","Kalın kas yapısıyla ilişkilendirme"]])];
})();
(function(){"use strict";const {PUSH,F}=window.YZB11;
const P=(i,b,t,g,m)=>PUSH(i,b,t,g,m.map(([a,k])=>F[a][k]));
/* S1: 1.1x1,1.2x1,2.1x3,2.2x1,3.1x2,3.3x1 */
P(1,"Spor Şenliği: Sinir, Hormon ve Hareket","Sinir sistemi, endokrin sistem, destek-hareket ve sindirim","Okulun spor şenliğinde öğrenciler koşu, basketbol ve beslenme etkinlikleri sırasında vücutlarında olup bitenleri inceliyor.",[["A111",0],["A112",0],["A121",0],["A121",1],["A121",2],["A122",0],["A131",0],["A131",1],["A133",0]]);
/* S2: 1.1,1.2,1.5x2,2.1x4,3.1x3 */
P(2,"Biyoloji Laboratuvarında Bir Gün","Refleks, kan şekeri, duyu organları, iskelet-kas ve sindirim","Bir biyoloji kulübü; refleks, kan şekeri, duyu organları, kemik-kas yapısı ve sindirim konularında gözlem ve model çalışması yapıyor.",[["A111",1],["A112",1],["A115",0],["A115",1],["A121",3],["A121",4],["A121",5],["A121",6],["A131",2],["A131",3],["A131",4]]);
/* S3: 1.1,1.2,1.5,2.1x3,3.1x2,3.2 */
P(3,"Sağlıklı Yaşam Kampı","Otonom sinir, tiroit, deri duyusu, kemik-kas ve sindirim","Bir sağlıklı yaşam kampında katılımcılar spor, beslenme ve vücut işleyişi üzerine etkinlikler yapıyor.",[["A111",2],["A112",2],["A115",2],["A121",7],["A121",8],["A121",9],["A131",5],["A131",6],["A132",0]]);
/* S4: 1.1,1.2,1.5,2.1x3,3.1x2,3.3 */
P(4,"Yolculuk ve Vücut: Denge, Hormon ve Beslenme","Beyin, büyüme hormonu, denge, kemik-kas ve sindirim","Okul gezisine çıkan öğrenciler yolculuk, yürüyüş ve yemek sırasında vücutlarındaki sistemlerin çalışmasını gözlemliyor.",[["A111",3],["A112",3],["A115",3],["A121",10],["A121",11],["A121",12],["A131",7],["A131",8],["A133",1]]);
/* S5: 1.1,1.2,1.5,2.1x2,3.1x2,4.1 */
P(5,"Bir Sporcunun Günlüğü","Sinaps, hormon, denge, kas, sindirim ve kalp","Bir sporcunun antrenman günlüğü; sinir, kas, sindirim ve dolaşım sistemlerinin birlikte çalışmasını gösteriyor.",[["A111",4],["A112",4],["A115",4],["A121",13],["A121",14],["A131",9],["A131",10],["A141",0]]);
})();
