"use strict";
/* FİZİK 11. SINIF · FİZ.11.x.y */
const SD=[["0","1","2","3","4"],[0,10,20,30,40]];
const SDX=[["0","1","2","3","4"],[0,5,20,45,80]];
const LIM=[["0","1","2","3","4","5","6"],[0,6,10,12,13,13,13]];

REG(11,1,54,[
{id:"11.1.1-2",ad:"Serbest Düşme",ac:"Serbest düşen cisimlerin ivmesini çıkarır; verilerle serbest düşmeyi açıklar.",b:"gra",
 k:[
 {b:"Aynı ivme",m:["Hava direnci yokken tüm cisimler <b>aynı ivmeyle</b> düşer: <b>g ≈ 10 m/s²</b> (yaklaşık 9,8). Tüy ile taş boşlukta aynı anda yere iner. Hız <b>v = g·t</b>, yol <b>h = ½·g·t²</b> ile bulunur."],k:"g sabit: v = g·t, h = ½gt².",g:()=>Vline({t:"Serbest düşmede hız (g = 10)",x:SD[0],s:[{n:"v (m/s)",v:SD[1],c:"var(--su)"}],min:0,max:45,u:""})},
 {b:"Veriden yorum",m:["Düşen cismin her saniyedeki yolu <b>1 : 3 : 5 : …</b> oranında artar. 4 s'de düşen yol 80 m'dir. Tablo ve grafikte yol zamanın karesiyle orantılıdır; grafik parabol olur."],k:"Yol zamanın karesiyle artar.",g:()=>Vline({t:"Serbest düşmede yol (örnek)",x:SDX[0],s:[{n:"h (m)",v:SDX[1],c:"var(--isaret)"}],min:0,max:90,u:""})}],
 d:[{t:"mc",ad:"Hesap",g:"g = 10 m/s² al.",q:[{q:"3 s serbest düşen cismin hızı kaç m/s'dir?",o:["30","10","60","15"],w:"v = g·t."},{q:"2 s boyunca serbest düşen cisim kaç m yol alır?",o:["20","10","40","5"],w:"½·10·4."}]},
  {t:"sinif",ad:"Hava direnci var mı?",g:"Durum <b>boşlukta</b> mı <b>havada</b> mı gerçekleşir?",kat:[{id:"b",ad:"Boşlukta",c:"var(--su)"},{id:"h",ad:"Havada",c:"var(--gun)"}],oge:[{t:"Tüy ve taş aynı anda yere iner",k:"b",w:"Tüm cisimler aynı g."},{t:"Paraşütçü yavaşça iner",k:"h",w:"Direnç etkili."},{t:"Ay'da çekiç ve tüy düşürme deneyi",k:"b",w:"Ay'da hava yok."}]}],
 o:[{q:"Boşlukta tüm cisimler hangi ivmeyle düşer?",o:["g","Kütlesiyle orantılı","Sıfır","2g"],w:"Aynı g."},
    {q:"Serbest düşmede yol zamanla nasıl artar?",o:["Zamanın karesiyle","Zamanla doğru orantılı","Sabit","Zamanla azalır"],w:"h = ½gt²."}]},

{id:"11.1.3",ad:"İki Boyutta Sabit İvmeli Hareket",ac:"İki boyutta sabit ivmeli hareketi, bileşenlerinin sabit hızlı ve sabit ivmeli hareketleriyle ilişkilendirir.",b:"har",
 k:[
 {b:"Bağımsız bileşenler",m:["Yatay atışta ve eğik atışta hareket <b>birbirinden bağımsız iki bileşene</b> ayrılır: <b>yatayda sabit hız</b> (a=0), <b>düşeyde sabit ivme</b> (g). Bileşenler aynı sürede gerçekleşir."],k:"Yatay: sabit hız. Düşey: g.",g:()=>Vatis()},
 {b:"Tepe noktası",m:["Eğik atışta tepe noktasında <b>düşey hız sıfırdır</b> ama <b>yatay hız sürer</b>; ivme hâlâ g'dir. Yükselme süresi inme süresine eşittir (aynı seviyeden)."],k:"Tepede ivme sıfır değil, g.",g:()=>Vvektor({t:"Atış hızı bileşenleri",v:[[3,0,"var(--su)","vx"],[0,2,"var(--gun)","vy"]],r:"v₀"})}],
 d:[{t:"sinif",ad:"Yatay mı düşey mi?",g:"Özellik yatay mı düşey mi harekete ait?",kat:[{id:"y",ad:"Yatay",c:"var(--su)"},{id:"d",ad:"Düşey",c:"var(--gun)"}],oge:[{t:"Hız sabit",k:"y",w:"İvme yok."},{t:"İvme g",k:"d",w:"Yerçekimi."},{t:"Tepede sıfır olur",k:"d",w:"Düşey hız."},{t:"Atış boyunca değişmez",k:"y",w:"Yatay hız."}]}],
 o:[{q:"Eğik atışta tepe noktasında hangisi doğrudur?",o:["Düşey hız sıfırdır","Hız sıfırdır","İvme sıfırdır","Yatay hız sıfırdır"],w:"Düşey bileşen."},
    {q:"Yatay bileşenin ivmesi nedir?",o:["0","g","2g","Değişken"],w:"Sıfır."}]},

{id:"11.1.4-5",ad:"Newton Yasaları ve Serbest Cisim Diyagramı",ac:"Net kuvvet-hareket ilişkisini keşfeder, Newton yasalarını genelleştirir; cisme etki eden kuvvetleri belirleyip serbest cisim diyagramı çizer.",b:"har",
 k:[
 {b:"Üç yasa",m:["<b>I (eylemsizlik):</b> net kuvvet 0 ise cisim durur ya da sabit hızla gider. <b>II:</b> <b>Fnet = m·a</b>. <b>III (etki-tepki):</b> her etkiye zıt yönlü eşit büyüklükte tepki vardır; farklı cisimlere etki eder."],k:"Fnet = m·a.",g:()=>Vtablo({t:"Newton yasaları",lw:84,h:["Özet"],r:[["I. Yasa","Net kuvvet 0 → ivme 0"],["II. Yasa","Fnet = m·a"],["III. Yasa","Etki = tepki"]]})},
 {b:"Serbest cisim diyagramı",m:["Cisme etki eden kuvvetleri <b>ok</b> olarak çizeriz: <b>ağırlık G (aşağı)</b>, <b>normal kuvvet N (yüzeyden dik)</b>, <b>itme/çekme F</b>, <b>sürtünme f (harekete zıt)</b>. Okların bileşkesi net kuvvettir."],k:"Kuvvetleri çiz, bileşkeyi bul.",g:()=>Vscd({t:"Masadaki kutu",f:[{y:"yukarı",t:"N",c:"var(--yes)"},{y:"aşağı",t:"G",c:"var(--isaret)"},{y:"sağ",t:"F",c:"var(--su)",l:1.2},{y:"sol",t:"f",c:"var(--gun)",l:.6}]})}],
 d:[{t:"mc",ad:"Hesap",g:"Cevapla.",q:[{q:"Fnet = 12 N, m = 3 kg ise ivme kaç m/s²'dir?",o:["4","36","9","0,25"],w:"12/3."},{q:"Düşey dengede duran kitapta N ile G için hangisi doğrudur?",o:["Eşit ve zıt","N > G","G > N","İkisi sıfır"],w:"Net kuvvet 0.",v:()=>Vscd({t:"Masadaki kitap",f:[{y:"yukarı",t:"N",c:"var(--yes)"},{y:"aşağı",t:"G",c:"var(--isaret)"}]})}]},
  {t:"esle",ad:"Olay–yasa",g:"Olayı ilgili yasayla eşleştir.",cift:[["Aniden duran otobüste öne savrulmak","I. yasa"],["Kuvvet iki katına çıkınca ivmenin iki katı olması","II. yasa"],["Yüzücünün suyu geri itip ileri gitmesi","III. yasa"],["Roketin gaz püskürterek yükselmesi","III. yasa"]],w:"Yasalar günlük hayatta."}],
 o:[{q:"Net kuvvet sıfırsa cisim için hangisi doğrudur?",o:["İvmesi sıfırdır","Mutlaka durur","Hızlanır","Yavaşlar"],w:"I. yasa."},
    {q:"Newton II. yasası hangisidir?",o:["F = m·a","F = m/a","F = a/m","F = m+a"],w:"F = m·a."}]},

{id:"11.1.6-7",ad:"Sürtünme Kuvveti",ac:"Statik ve kinetik sürtünmeyi karşılaştırır; sürtünme kuvvetinin matematiksel modelini çıkarır.",b:"gra",
 k:[
 {b:"Statik ve kinetik",m:["Hareket başlamadan önce yüzeyin uyguladığı <b>statik sürtünme</b> uygulanan kuvvete eşit olur, en çok bir <b>sınır değere</b> kadar. Hareket başlayınca <b>kinetik sürtünme</b> görülür; genellikle sınır statik sürtünmeden <b>küçüktür</b>."],k:"Statik ≥ kinetik.",g:()=>Vline({t:"Sürtünme–uygulanan kuvvet (örnek)",x:["0","2","4","6","8","10"],s:[{n:"f (N)",v:[0,2,4,6,4.5,4.5],c:"var(--isaret)"}],min:0,max:8,u:""})},
 {b:"f = k·N",m:["Kinetik sürtünme <b>f = k·N</b> (k sürtünme katsayısı, N normal kuvvet). Yüzey alanına ve hıza (yaklaşık) <b>bağlı değildir</b>; yüzeyin cinsine ve N'ye bağlıdır. Yatay yüzeyde N = m·g'dir."],k:"f = k·N.",g:()=>Vtablo({t:"Sürtünme katsayısı (yaklaşık)",lw:92,h:["k"],r:[["Buz üzerinde çelik","0,03"],["Tahta-tahta","0,3"],["Lastik-asfalt","0,8"]]})}],
 d:[{t:"mc",ad:"Hesap",g:"Cevapla.",q:[{q:"N = 50 N ve k = 0,4 ise kinetik sürtünme kaç N'dur?",o:["20","125","12,5","50"],w:"0,4·50."},{q:"Kutunun altındaki yüzey alanını artırmak kinetik sürtünmeyi nasıl etkiler?",o:["Değişmez","İki katına çıkar","Sıfırlanır","Yarıya iner"],w:"Alana bağlı değil."}]},
  {t:"sinif",ad:"Sürtünme yararlı mı zararlı mı?",g:"Sürtünme burada <b>yararlı</b> mı <b>zararlı</b> mı?",kat:[{id:"y",ad:"Yararlı",c:"var(--dogru)"},{id:"z",ad:"Zararlı",c:"var(--isaret)"}],oge:[{t:"Yürürken ayağın kaymaması",k:"y",w:"Tutunma."},{t:"Makine parçalarının aşınması",k:"z",w:"Enerji kaybı."},{t:"Arabanın fren yapabilmesi",k:"y",w:"Durdurur."},{t:"Eksenin ısınması",k:"z",w:"Isı kaybı."}]}],
 o:[{q:"Kinetik sürtünme kuvveti hangi bağıntıyla bulunur?",o:["f = k·N","f = m·g","f = k/N","f = N+k"],w:"k·N."},
    {q:"Sürtünme kuvvetinin yönü nasıldır?",o:["Hareketin zıddı","Hareketle aynı","Dik","Yok"],w:"Zıt."}]},

{id:"11.1.8",ad:"Limit Hız",ac:"Limit hızı etkileyen değişkenleri bilimsel akıl yürütmeyle inceler.",b:"gra",
 k:[
 {b:"Direnç ve limit hız",m:["Havada düşen cismin hızı arttıkça <b>hava direnci artar</b>. Direnç ağırlığa eşitlenince net kuvvet 0 olur ve cisim <b>sabit hızla</b> düşer: <b>limit hız</b>. Paraşüt direnci artırarak limit hızı küçültür."],k:"Direnç = ağırlık → sabit hız.",g:()=>Vline({t:"Düşen cismin hızı (örnek)",x:LIM[0],s:[{n:"v (m/s)",v:LIM[1],c:"var(--su)"}],min:0,max:15,u:""})},
 {b:"Hangi değişkenler?",m:["Limit hız <b>ağırlığı</b> (kütle) arttıkça artar, <b>yüzey alanı</b> ve <b>akışkanın yoğunluğu</b> arttıkça azalır. Kahve filtresi kâğıtları buna göre denenir."],k:"Ağır → büyük limit hız; geniş yüzey → küçük.",g:()=>Vikili(["ağırlık artar","limit hız artar"],["yüzey alanı artar","limit hız azalır"],"KÜTLE","ALAN")}],
 d:[{t:"mc",ad:"Grafik yorumu",g:"Grafiğe göre cevapla. "+DENEME_NOT,q:[{q:"Grafiğe göre cismin limit hızı kaç m/s'dir?",o:["13","6","10","0"],w:"Hız artık değişmiyor.",v:()=>Vline({t:"Düşen cismin hızı (örnek)",x:LIM[0],s:[{n:"v (m/s)",v:LIM[1],c:"var(--su)"}],min:0,max:15,u:""})},{q:"Limit hıza ulaşınca net kuvvet nedir?",o:["Sıfır","Ağırlığa eşit","Dirence eşit","Sonsuz"],w:"Dengelenir."}]}],
 o:[{q:"Paraşüt açılınca limit hız nasıl değişir?",o:["Azalır","Artar","Aynı kalır","Sıfır olur"],w:"Direnç artar."},
    {q:"Limit hızda hava direnci ağırlığa göre nasıldır?",o:["Eşit","Büyük","Küçük","Sıfır"],w:"Eşit."}]},

{id:"11.1.9-10",ad:"Düzgün Çembersel Hareket",ac:"Düzgün çembersel hareketin yörünge ve hız vektörlerini çıkarır; değişkenler arasındaki matematiksel modeli bulur.",b:"har",
 k:[
 {b:"Yön değiştiren hız",m:["Çember üzerinde sabit süratle dönen cismin <b>hız vektörü her an çembere teğettir</b>; yönü sürekli değiştiği için <b>ivme vardır</b> ve <b>merkeze</b> yöneliktir. Merkezcil kuvvet bunu sağlar."],k:"Hız teğet, ivme merkeze.",g:()=>Vcember()},
 {b:"Büyüklükler",m:["<b>Periyot T</b>, <b>frekans f</b>, <b>çizgisel hız v = 2πr/T</b>. Merkezcil ivme <b>a = v²/r</b>, merkezcil kuvvet <b>F = m·v²/r</b>. Yarıçap sabitken hız artarsa kuvvet hızın karesiyle artar."],k:"F = m·v²/r.",g:()=>Vtablo({t:"Çembersel hareket bağıntıları",lw:90,h:["Bağıntı"],r:[["Çizgisel hız","v = 2πr/T"],["Merkezcil ivme","a = v²/r"],["Merkezcil kuvvet","F = m·v²/r"]]})}],
 d:[{t:"mc",ad:"Yorumla",g:"Cevapla.",q:[{q:"Düzgün çembersel harekette hız vektörünün yönü nasıldır?",o:["Çembere teğet","Merkeze doğru","Merkezden dışarı","Sabit"],w:"Her noktada teğet."},{q:"Hız iki katına çıkarsa (r, m sabit) merkezcil kuvvet kaç katına çıkar?",o:["4","2","8","1"],w:"v² ile orantılı."}]},
  {t:"esle",ad:"Örnek–kuvvet",g:"Hareketi, merkezcil kuvvetin kaynağıyla eşleştir.",cift:[["Ay'ın Dünya etrafında dönmesi","Kütle çekim"],["İpe bağlı taşı döndürmek","İp gerilmesi"],["Virajı dönen araba","Sürtünme"],["Elektronun çekirdek etrafında dönmesi (basit model)","Elektrik çekim"]],w:"Merkezcil kuvvet bir etkinin adı değil, rolüdür."}],
 o:[{q:"Düzgün çembersel harekette ivme nereye doğrudur?",o:["Merkeze","Teğete","Dışarı","Sıfırdır"],w:"Merkezcil ivme."},
    {q:"Çizgisel hız için doğru bağıntı hangisidir?",o:["v = 2πr/T","v = r/T","v = T/r","v = 2T/r"],w:"Çevre/periyot."}]}
]);

REG(11,2,48,[
{id:"11.2.1-2",ad:"Elektrik Kuvveti ve Alanı",ac:"Yükler arasındaki elektrik kuvvetinin ve yükün oluşturduğu elektrik alanın matematiksel modelini çıkarır.",b:"har",
 k:[
 {b:"Coulomb yasası",m:["Aynı cins yükler <b>iter</b>, zıt cins yükler <b>çeker</b>. Kuvvet <b>F = k·q₁·q₂ / d²</b> (k ≈ 9·10⁹ N·m²/C²). Mesafe iki katına çıkarsa kuvvet <b>dörtte birine</b> iner."],k:"F ∝ q₁q₂ ve 1/d².",g:()=>Vyuk({t:"Zıt yükler birbirini çeker"})},
 {b:"Elektrik alan",m:["Yükün çevresinde, başka yüke kuvvet uygulayan bölgeye <b>elektrik alan</b> denir: <b>E = F/q = k·Q/d²</b>. Alan çizgileri <b>+ yükten çıkar</b>, <b>− yüke girer</b>; sık çizgi güçlü alanı gösterir."],k:"E = kQ/d².",g:()=>Vyuk({q:[[150,95,1]],t:"Pozitif yükün alan çizgileri"})}],
 d:[{t:"mc",ad:"Yorumla",g:"Cevapla.",q:[{q:"İki yük arasındaki uzaklık 3 katına çıkarsa elektrik kuvveti kaç katına iner?",o:["1/9","1/3","3","9"],w:"d² ile ters orantı."},{q:"Pozitif yükün alan çizgileri hangi yöndedir?",o:["Yükten dışarı","Yüke doğru","Yüke teğet","Yok"],w:"Dışarı."}]},
  {t:"sinif",ad:"İter mi çeker mi?",g:"Yükler <b>iter</b> mi <b>çeker</b> mi?",kat:[{id:"i",ad:"İter",c:"var(--isaret)"},{id:"c",ad:"Çeker",c:"var(--su)"}],oge:[{t:"+ ve +",k:"i",w:"Aynı cins."},{t:"+ ve −",k:"c",w:"Zıt cins."},{t:"− ve −",k:"i",w:"Aynı cins."}]}],
 o:[{q:"Coulomb kuvveti uzaklıkla nasıl değişir?",o:["Uzaklığın karesiyle ters orantılı","Doğru orantılı","Değişmez","Küpüyle ters orantılı"],w:"1/d²."},
    {q:"Elektrik alan çizgileri negatif yükte nasıldır?",o:["Yüke girer","Yükten çıkar","Çember çizer","Kaybolur"],w:"Girer."}]},

{id:"11.2.3",ad:"Faraday Kafesi",ac:"Faraday kafesi ve kullanım alanları hakkında bilgi toplar.",b:"sor",
 k:[
 {b:"Kafes nasıl korur?",m:["İletken bir kafes veya kapalı metal kasa, dış elektrik alanı <b>içeriye geçirmez</b>; yükler dış yüzeyde dağılır, iç alan sıfırdır. Bu <b>Faraday kafesidir</b>."],k:"İçerideki alan sıfır.",g:()=>Vyuk({q:[[150,95,1]],t:"Dış alan, metal kafes ve içerisi"})},
 {b:"Kullanım",m:["Arabanın metal gövdesi yıldırım sırasında yolcuları korur. Mikrodalga fırının kapısındaki ağ ışımayı dışarı vermez. Asansörde ve metal kutularda cep telefonu sinyali zayıflar. Elektronik cihazlar korumalı kasa içindedir."],k:"Araba, fırın, asansör.",g:()=>Vtoon({a:"Yıldırım düşerken arabada kalmak güvenli mi?",b:"Metal gövde bir Faraday kafesi gibi çalışır; yine de cama ve metale dokunma.",al:"Faraday"})}],
 d:[{t:"sec",ad:"Faraday",g:"Faraday kafesi etkisine <b>örnek</b> olanları seç.",oge:[{t:"Metal gövdeli arabada yıldırımdan korunmak",ok:1},{t:"Asansörde sinyalin zayıflaması",ok:1},{t:"Ahşap kulübede korunmak",ok:0,w:"İletken değil."},{t:"Mikrodalga fırın kapısındaki metal ağ",ok:1}]}],
 o:[{q:"Faraday kafesinin içinde elektrik alan nedir?",o:["Sıfır","Maksimum","Dışarıya eşit","Sürekli artan"],w:"Sıfır."},
    {q:"Faraday kafesi yapımında hangi tür malzeme kullanılır?",o:["İletken","Yalıtkan","Cam","Plastik"],w:"İletken."}]},

{id:"11.2.4-6",ad:"Manyetik Alan",ac:"Mıknatısların etkileşimini gözlemler; akım taşıyan düz tel ve halka eksenindeki manyetik alanın modelini çıkarır.",b:"mek",
 k:[
 {b:"Mıknatıs ve alan",m:["Mıknatısın <b>N ve S kutbu</b> vardır; aynı kutuplar iter, farklı kutuplar çeker. Çevresindeki <b>manyetik alan</b> çizgilerle gösterilir: <b>N'den çıkar, S'ye girer</b>. Çizgiler sık olan yerde alan güçlüdür; kutuplar ayrı tutulamaz."],k:"Alan çizgileri N → S.",g:()=>Vmiknatis()},
 {b:"Akım taşıyan tel",m:["Akım geçen telin çevresinde <b>halka</b> biçiminde manyetik alan oluşur. Yönü <b>sağ el kuralı</b> ile bulunur. Büyüklüğü <b>akımla doğru orantılı</b>, tele olan uzaklıkla <b>ters orantılıdır</b>: B ∝ I/d."],k:"B ∝ I/d.",g:()=>Vtelalan()},
 {b:"Halka ve bobin",m:["Akım halkasının ekseninde alan yönü yine sağ el kuralıyla bulunur; halka sayısı (<b>N sarım</b>) arttıkça alan artar. <b>Bobin</b> (selenoid) içinde alan neredeyse düzgündür ve çubuk mıknatısa benzer."],k:"Sarım artarsa alan artar.",g:()=>Vikili(["telde akım var","halka biçimli alan","B ∝ I/d"],["bobin","iç alan düzgün","sarım arttıkça alan artar"],"DÜZ TEL","BOBİN")}],
 d:[{t:"mc",ad:"Yorumla",g:"Cevapla.",q:[{q:"Akım taşıyan tele uzaklık iki katına çıkarsa alan nasıl değişir?",o:["Yarıya iner","İki katına çıkar","Aynı kalır","Dörtte birine iner"],w:"B ∝ 1/d."},{q:"Mıknatısın alan çizgileri dışarıda nasıl yönlenir?",o:["N'den S'ye","S'den N'ye","Yalnız N'de","Yok"],w:"N'den S'ye."}]},
  {t:"sinif",ad:"İter mi çeker mi?",g:"Mıknatıs kutupları <b>iter</b> mi <b>çeker</b> mi?",kat:[{id:"i",ad:"İter",c:"var(--isaret)"},{id:"c",ad:"Çeker",c:"var(--su)"}],oge:[{t:"N–N",k:"i",w:"Aynı kutup."},{t:"N–S",k:"c",w:"Zıt kutup."},{t:"S–S",k:"i",w:"Aynı kutup."}]}],
 o:[{q:"Akım taşıyan telin manyetik alanı hangi kuralla bulunur?",o:["Sağ el kuralı","Pascal ilkesi","Arşimet ilkesi","Bernoulli"],w:"Sağ el."},
    {q:"Bobinde sarım sayısı artarsa alan ne olur?",o:["Artar","Azalır","Değişmez","Sıfırlanır"],w:"Artar."}]},

{id:"11.2.7-9",ad:"Elektromıknatıs ve Elektrik Motoru",ac:"Elektromıknatıs uygulamalarını inceler; manyetik alandaki akım taşıyan telin kuvvetini ve elektrik motorunun çalışmasını açıklar.",b:"har",
 k:[
 {b:"Elektromıknatıs",m:["Demir çekirdekli bobinden akım geçince <b>elektromıknatıs</b> olur. Akım kesilince etkisi kalkar; akım ve sarım artınca güçlenir. Hurda vinçleri, elektrik zili, MR cihazı, maglev tren bu ilkeyi kullanır."],k:"Aç-kapa mıknatıs.",g:()=>Vunit("11-2")},
 {b:"Telin kuvveti",m:["Manyetik alandaki <b>akım taşıyan tele</b> kuvvet etki eder: <b>F = B·I·L</b>. Yön <b>sağ el kuralıyla</b> bulunur (alan, akım ve kuvvet birbirine diktir)."],k:"F = B·I·L.",g:()=>Vgraph({t:"Kuvvetin yönü",h:100,n:[{id:"b",x:50,y:50,w:56,t:"B (alan)"},{id:"i",x:150,y:50,w:56,t:"I (akım)"},{id:"f",x:250,y:50,w:56,t:"F (kuvvet)"}],e:[["b","f"],["i","f"]]})},
 {b:"Motor",m:["Manyetik alandaki bobine akım verilince <b>karşılıklı kenarlara zıt yönde kuvvet</b> etki eder ve bobin döner. <b>Komütatör</b> akım yönünü her yarım turda değiştirerek dönüşü sürdürür. Elektrik enerjisi → <b>hareket</b> enerjisi."],k:"Elektrik → hareket.",g:()=>Vgraph({t:"Motor",h:100,n:[{id:"a",x:50,y:50,w:70,t:"Akım + alan"},{id:"b",x:150,y:50,w:70,t:"Kuvvet çifti"},{id:"c",x:250,y:50,w:70,t:"Dönme"}],e:[["a","b"],["b","c"]]})}],
 d:[{t:"esle",ad:"Araç–ilke",g:"Aracı, ilkesiyle eşleştir.",cift:[["Elektrik zili","Elektromıknatıs"],["Elektrik motoru","Alandaki telde kuvvet"],["MR cihazı","Güçlü elektromıknatıs"],["Vinç mıknatısı","Aç-kapa elektromıknatıs"]],w:"Elektrik-manyetizma teknolojide."},
  {t:"sirala",ad:"Motor",g:"Motorun çalışmasını sırala.",adim:["Bobine akım verilir","Alanda kenarlara kuvvet etki eder","Bobin döner","Komütatör akımı yön değiştirir","Dönme sürer"],w:"Komütatör sürekli dönüş sağlar."}],
 o:[{q:"Elektrik motoru hangi enerji dönüşümünü yapar?",o:["Elektrik → hareket","Hareket → elektrik","Işık → ısı","Isı → ışık"],w:"Elektrik → hareket."},
    {q:"F = B·I·L bağıntısı neyin kuvvetidir?",o:["Alandaki akım taşıyan telin","Yerçekiminin","Sürtünmenin","Basıncın"],w:"Manyetik kuvvet."}]},

{id:"11.2.10-13",ad:"İndüksiyon, Alternatif Akım, Trafo",ac:"Manyetik akıyı etkileyen etkenleri inceler; indüksiyon emk'sini, alternatif akımı ve transformatörleri bilimsel akıl yürütmeyle açıklar.",b:"deg",
 k:[
 {b:"Manyetik akı ve indüksiyon",m:["Bir yüzeyden geçen alan çizgisi miktarına <b>manyetik akı</b> (Φ) denir. Akı <b>değişirse</b> halkada <b>indüksiyon emk'si</b> oluşur: <b>ε = ΔΦ/Δt</b> (Faraday). Mıknatısı bobine yaklaştırıp uzaklaştırırsan galvanometre sapar."],k:"Akı değişirse akım oluşur.",g:()=>Vgraph({t:"İndüksiyon",h:100,n:[{id:"a",x:50,y:50,w:80,t:"Akı değişir"},{id:"b",x:150,y:50,w:70,t:"emk oluşur"},{id:"c",x:250,y:50,w:70,t:"Akım geçer"}],e:[["a","b"],["b","c"]]})},
 {b:"Alternatif akım",m:["Dönen bir bobinde akı sürekli değişir; akım yönü ve şiddeti <b>zamanla periyodik değişir</b>: <b>alternatif akım (AC)</b>. Evlerdeki şebeke AC'dir (Türkiye'de 50 Hz). Santraller türbinle jeneratörü döndürerek üretir."],k:"Jeneratör: hareket → elektrik.",g:()=>Vline({t:"Alternatif akım (örnek)",x:["0","1","2","3","4","5","6","7","8"],s:[{n:"I",v:[0,7,10,7,0,-7,-10,-7,0],c:"var(--su)"}],min:-12,max:12,u:""})},
 {b:"Transformatör",m:["Trafo, AC'nin gerilimini değiştirir: <b>V₁/V₂ = N₁/N₂</b>. Sarım sayısı fazla olan sargıda gerilim büyüktür. Enerji nakil hatlarında yüksek gerilim kullanılır, çünkü akım küçük olunca kayıp azalır. İdeal trafoda güç korunur."],k:"V₁/V₂ = N₁/N₂.",g:()=>Vtablo({t:"Trafo örneği",lw:70,h:["N₁","N₂","V₁","V₂"],r:[["Alçaltıcı","1000","100","220","22"],["Yükseltici","100","1000","22","220"]]})}],
 d:[{t:"mc",ad:"Hesap",g:"Cevapla.",q:[{q:"N₁ = 200, N₂ = 50, V₁ = 220 V ise V₂ kaç V'tur?",o:["55","880","220","27,5"],w:"220·50/200."},{q:"Hangisi indüksiyon akımı oluşturur?",o:["Bobine yaklaştırılan mıknatıs","Duran mıknatıs","Bobinde duran tel","Yalnız pil"],w:"Akı değişmeli."}]},
  {t:"sinif",ad:"AC mi DC mi?",g:"Kaynak <b>AC</b> mi <b>DC</b> mi?",kat:[{id:"a",ad:"Alternatif (AC)",c:"var(--su)"},{id:"d",ad:"Doğru (DC)",c:"var(--gun)"}],oge:[{t:"Şebeke elektriği",k:"a",w:"Yön değiştirir."},{t:"Pil",k:"d",w:"Yön sabit."},{t:"Jeneratör çıkışı",k:"a",w:"Dönmeyle AC."},{t:"Telefon şarj çıkışı (adaptör sonrası)",k:"d",w:"Doğrultulmuş."}]}],
 o:[{q:"İndüksiyon akımı hangi koşulda oluşur?",o:["Manyetik akı değişince","Akı sabitken","Yalnız ısıtınca","Yalnız yalıtkanda"],w:"Akı değişimi."},
    {q:"Trafoda sarım sayısı fazla olan tarafta gerilim nasıldır?",o:["Daha büyüktür","Daha küçüktür","Sıfırdır","Aynıdır"],w:"V ∝ N."}]}
]);

REG(11,3,36,[
{id:"11.3.1",ad:"Işık Şiddeti, Akısı, Aydınlanma",ac:"Işık şiddeti, ışık akısı ve aydınlanma hakkında bilimsel çıkarım yapar.",b:"gra",
 k:[
 {b:"Üç kavram",m:["<b>Işık şiddeti I</b>: kaynağın bir yönde yaydığı ışık gücü (cd). <b>Işık akısı Φ</b>: kaynağın yaydığı toplam ışık miktarı (lümen). <b>Aydınlanma E</b>: yüzeye düşen akı: <b>E = Φ/A</b> (lüks) ve noktasal kaynakta <b>E = I/d²</b>."],k:"E = I/d².",g:()=>Vbar({t:"Mesafe ve aydınlanma (I sabit, örnek)",d:[["1 m",100,"var(--gun)"],["2 m",25,"var(--su)"],["3 m",11,"var(--yes)"]],max:110})},
 {b:"Uzaklık etkisi",m:["Işık kaynağından <b>uzaklaştıkça aydınlanma kare ile azalır</b>: mesafe iki katına çıkınca aydınlanma dörtte birine düşer. Okuma lambasını yaklaştırmak bu yüzden etkilidir."],k:"Mesafe 2 kat → aydınlanma 1/4.",g:()=>Vline({t:"Aydınlanma–uzaklık",x:["1","2","3","4"],s:[{n:"E",v:[100,25,11,6],c:"var(--gun)"}],min:0,max:110,u:""})}],
 d:[{t:"mc",ad:"Hesap",g:"Cevapla.",q:[{q:"Işık kaynağına uzaklık 3 katına çıkarsa aydınlanma kaç katına düşer?",o:["1/9","1/3","1/6","3"],w:"d² ile ters."},{q:"Aydınlanmanın birimi nedir?",o:["Lüks","Lümen","Kandela","Watt"],w:"Lüks."}]}],
 o:[{q:"Işık şiddetinin birimi hangisidir?",o:["Kandela","Lüks","Lümen","Metre"],w:"cd."},
    {q:"Aydınlanma uzaklıkla nasıl değişir?",o:["Uzaklığın karesiyle ters orantılı","Doğru orantılı","Değişmez","Küpüyle ters"],w:"E = I/d²."}]},

{id:"11.3.2",ad:"Düzlem Ayna",ac:"Düzlem aynayla bilimsel model oluşturur; yeni durumlara uyarlar.",b:"har",
 k:[
 {b:"Görüntü",m:["Düzlem aynada görüntü <b>sanal</b>, <b>düz</b> ve cisimle <b>aynı boyda</b>dır; aynadan cismin uzaklığı kadar gerisindedir. <b>Yansıma kanunu:</b> gelme açısı = yansıma açısı. Görüntü soldan sağa ters (yanal ters) görünür."],k:"Sanal, düz, eş boy.",g:()=>Vayna({})},
 {b:"İki ayna",m:["Aralarında açı olan iki aynada <b>görüntü sayısı n = 360°/α − 1</b>'dir (α açı, 360/α tam sayıysa). Açı 90° ise 3, 60° ise 5 görüntü oluşur. Periskop ve kaleydoskop bu ilkeyle çalışır."],k:"n = 360/α − 1.",g:()=>Vtablo({t:"Aynalar arası açı ve görüntü",lw:90,h:["Görüntü sayısı"],r:[["90°","3"],["60°","5"],["45°","7"]]})}],
 d:[{t:"mc",ad:"Hesap",g:"Cevapla.",q:[{q:"Aralarında 60° açı bulunan iki düzlem aynada kaç görüntü oluşur?",o:["5","6","3","7"],w:"360/60 − 1."},{q:"Cisim aynaya 2 m uzaklıkta ise görüntü cisme kaç m uzaktır?",o:["4","2","1","0"],w:"Aynanın iki yanında 2'şer m."}]}],
 o:[{q:"Düzlem ayna görüntüsü nasıl bir görüntüdür?",o:["Sanal ve düz","Gerçek ve ters","Gerçek ve düz","Sanal ve ters"],w:"Sanal, düz."},
    {q:"Yansıma kanununa göre hangisi doğrudur?",o:["Gelme açısı = yansıma açısı","Gelme açısı > yansıma","Gelme açısı < yansıma","İlişki yok"],w:"Eşittirler."}]},

{id:"11.3.3-4",ad:"Küresel Aynalar",ac:"Küresel aynaları karşılaştırır; küresel aynalarda görüntü oluşumu deneyini yorumlar.",b:"har",
 k:[
 {b:"Çukur ayna",m:["<b>Çukur (konkav)</b> ayna ışınları <b>toplar</b> (yakınsak). Asal eksene paralel ışınlar <b>odak noktasından</b> geçer. Cisim odaktan uzaksa <b>gerçek ve ters</b>, odakla ayna arasındaysa <b>sanal, düz ve büyük</b> görüntü verir. Makyaj aynası, far, diş hekimi aynası."],k:"Çukur: toplar.",g:()=>Vayna({tur:"cukur"})},
 {b:"Tümsek ayna",m:["<b>Tümsek (konveks)</b> ayna ışınları <b>dağıtır</b>. Her zaman <b>sanal, düz ve küçük</b> görüntü verir; geniş görüş açısı sağlar. Araç dikiz aynası ve market güvenlik aynası bu türdendir."],k:"Tümsek: geniş görüş.",g:()=>Vayna({tur:"tumsek"})}],
 d:[{t:"sinif",ad:"Hangi ayna?",g:"Özellik <b>çukur</b> mu <b>tümsek</b> aynaya mı ait?",kat:[{id:"c",ad:"Çukur",c:"var(--isaret)"},{id:"t",ad:"Tümsek",c:"var(--su)"}],oge:[{t:"Işınları toplar",k:"c",w:"Yakınsak."},{t:"Her zaman küçük sanal görüntü",k:"t",w:"Geniş görüş."},{t:"Dikiz aynası",k:"t",w:"Görüş açısı."},{t:"Diş hekimi aynası",k:"c",w:"Büyük görüntü."}]},
  {t:"mc",ad:"Deney yorumu",g:"Cevapla.",q:[{q:"Çukur aynada gerçek görüntü hangi koşulda oluşur?",o:["Cisim odaktan uzakta ise","Cisim odak içinde ise","Hiçbir koşulda","Cisim aynaya değiyorsa"],w:"Odak dışında."}]}],
 o:[{q:"Işınları dağıtan ayna hangisidir?",o:["Tümsek","Çukur","Düzlem","Hiçbiri"],w:"Tümsek."},
    {q:"Asal eksene paralel ışınlar çukur aynada nereden geçer?",o:["Odak noktası","Merkez","Tepe","Hiçbiri"],w:"Odak."}]},

{id:"11.3.5-6",ad:"Işığın Kırılması",ac:"Işığın saydam ortamlardaki davranışını deneyle inceler; görünür derinliğin gerçek derinlik ve kırılma indisiyle ilişkisini gözlemler.",b:"mek",
 k:[
 {b:"Kırılma",m:["Işık ortam değiştirince <b>yön değiştirir</b>, çünkü hızı değişir. <b>Kırılma indisi n = c/v</b>. Yoğun ortama (n büyük) girerken <b>normale yaklaşır</b>, seyrek ortama girerken uzaklaşır. <b>Snell:</b> n₁·sinθ₁ = n₂·sinθ₂."],k:"Yoğun ortamda normale yaklaşır.",g:()=>Vkirilma({a:50,b:32})},
 {b:"Görünür derinlik",m:["Havadan bakınca su içindeki cisim <b>daha sığda</b> görünür. Görünür derinlik ≈ <b>gerçek derinlik · (n_gözlemci / n_ortam)</b>. Havadan suya bakınca yaklaşık 3/4'ü görünür (n_su ≈ 1,33). Havuz bu yüzden sığ görünür."],k:"Görünen derinlik < gerçek derinlik.",g:()=>Vtablo({t:"Kırılma indisi (yaklaşık)",lw:78,h:["n"],r:[["Hava","1,00"],["Su","1,33"],["Cam","1,5"],["Elmas","2,4"]]})}],
 d:[{t:"mc",ad:"Yorumla",g:"Cevapla.",q:[{q:"Işık havadan suya girerken nasıl kırılır?",o:["Normale yaklaşır","Normalden uzaklaşır","Kırılmaz","Geri döner"],w:"Su daha yoğun."},{q:"Havuz neden gerçek derinlikten sığ görünür?",o:["Işığın kırılması","Su rengi","Basınç","Işığın bitmesi"],w:"Görünür derinlik."}]},
  {t:"sirala",ad:"Kırılma indisi",g:"Kırılma indisini <b>küçükten büyüğe</b> sırala.",adim:["Hava","Su","Cam","Elmas"],w:"Elmas en yoğun."}],
 o:[{q:"Kırılma indisi hangi bağıntıyla bulunur?",o:["n = c/v","n = v/c","n = c·v","n = c−v"],w:"c/v."},
    {q:"Işık seyrek ortamdan yoğun ortama girince ne olur?",o:["Normale yaklaşır","Normalden uzaklaşır","Değişmez","Yansır"],w:"Yaklaşır."}]},

{id:"11.3.7-8",ad:"Fiber Optik ve Prizma",ac:"Fiber optik malzemelerin yapı, çalışma ve kullanımını araştırır; prizma ve prizma sistemlerinde ışığın yolunu çıkarır.",b:"sor",
 k:[
 {b:"Fiber optik",m:["Fiber optik kablo, <b>çekirdek (n büyük)</b> ve <b>kılıftan (n küçük)</b> oluşur. Işık sınır yüzeyine <b>sınır açısından büyük</b> açıyla çarpınca <b>tam yansıma</b> yapar ve kabloyu terk etmeden ilerler. İnternet, telefon ve endoskopi kullanır."],k:"Tam yansıma.",g:()=>Vfiber()},
 {b:"Prizma",m:["Prizma, ışığı <b>iki kırılmayla</b> tabanına doğru saptırır. <b>Beyaz ışık</b> farklı renklerin farklı kırılmasıyla <b>renklere ayrılır</b> (kırmızı az, mor çok kırılır). Gökkuşağı, su damlalarında benzer şekilde oluşur."],k:"Mor en çok, kırmızı en az kırılır.",g:()=>Vprizma()}],
 d:[{t:"esle",ad:"Kavram–örnek",g:"Kavramı örneğiyle eşleştir.",cift:[["Tam yansıma","Fiber optik kablo"],["Renklere ayrılma","Prizma, gökkuşağı"],["Kırılma","Sudaki çubuğun kırık görünmesi"],["Yansıma","Aynada görüntü"]],w:"Işığın dört davranışı."}],
 o:[{q:"Fiber optik kabloda ışık nasıl ilerler?",o:["Tam yansımayla","Dağılarak","Sönerek","Yansımadan"],w:"Tam yansıma."},
    {q:"Prizmada en çok kırılan renk hangisidir?",o:["Mor","Kırmızı","Yeşil","Sarı"],w:"Mor."}]},

{id:"11.3.9-10",ad:"Mercekler",ac:"Mercekleri karşılaştırır; merceklerde görüntü oluşumu deneyini yorumlar.",b:"har",
 k:[
 {b:"İki tür mercek",m:["<b>Yakınsak (konveks)</b> mercek ortası kalın, ışığı <b>toplar</b>; asal eksene paralel ışınlar <b>odakta</b> kesişir. <b>Iraksak (konkav)</b> mercek ortası ince, ışığı <b>dağıtır</b>; ışınların uzantısı odaktan çıkıyormuş gibi görünür."],k:"Yakınsak toplar, ıraksak dağıtır.",g:()=>Vmercek({})},
 {b:"Iraksak ve kullanım",m:["Iraksak mercek her zaman <b>sanal, düz ve küçük</b> görüntü verir (miyop gözlüğü). Yakınsak mercek cisme göre <b>gerçek-ters</b> veya <b>sanal-düz-büyük</b> görüntü verir; büyüteç, fotoğraf makinesi, hipermetrop gözlüğü, mikroskop ve teleskop bunu kullanır."],k:"Gözlük, büyüteç, kamera.",g:()=>Vmercek({tur:"iraksak"})}],
 d:[{t:"sinif",ad:"Hangi mercek?",g:"Özellik <b>yakınsak</b> mı <b>ıraksak</b> mı?",kat:[{id:"y",ad:"Yakınsak",c:"var(--isaret)"},{id:"i",ad:"Iraksak",c:"var(--su)"}],oge:[{t:"Işınları toplar",k:"y",w:"Odakta kesişir."},{t:"Miyop gözlüğü",k:"i",w:"Iraksak."},{t:"Büyüteç",k:"y",w:"Yakınsak."},{t:"Her zaman küçük sanal görüntü",k:"i",w:"Iraksak."}]},
  {t:"mc",ad:"Deney yorumu",g:"Cevapla.",q:[{q:"Yakınsak mercekle perdede yakalanan görüntü nasıldır?",o:["Gerçek","Sanal","Her zaman düz","Her zaman küçük"],w:"Perdeye düşen gerçektir."}]}],
 o:[{q:"Büyüteç hangi mercektir?",o:["Yakınsak","Iraksak","Düzlem","Prizma"],w:"Yakınsak."},
    {q:"Iraksak mercek nasıl görüntü verir?",o:["Sanal, düz, küçük","Gerçek, ters","Gerçek, düz","Sanal, ters"],w:"Sanal, düz, küçük."}]}
]);
