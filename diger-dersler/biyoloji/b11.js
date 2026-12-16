"use strict";
/* BİYOLOJİ 11. SINIF · BİY.11.x.y */
const TEPKI=[["Işık","Yerçekimi","Dokunma"],[0,0,0]];
const SEKER=[["0","1","2","3","4","5"],[90,150,110,95,90,90]];

REG(11,1,78,[
{id:"11.1.1",ad:"Uyarana Tepki",ac:"Canlıların uyarana tepkisini açıklar.",b:"kav",
 k:[
 {b:"Uyaran ve tepki",m:["<b>Uyaran</b> (ışık, ses, sıcaklık, dokunma, kimyasal) canlıda değişim yaratan etkendir. <b>Tepki</b> ise canlının buna verdiği yanıttır. Tepki canlının <b>hayatta kalmasını</b> sağlar."],k:"Uyaran → algı → tepki.",g:()=>Vgraph({t:"Uyaran-tepki",h:100,n:[{id:"a",x:40,y:50,w:56,t:"Uyaran"},{id:"b",x:110,y:50,w:56,t:"Reseptör"},{id:"c",x:180,y:50,w:56,t:"Merkez"},{id:"d",x:250,y:50,w:56,t:"Tepki"}],e:[["a","b"],["b","c"],["c","d"]]})},
 {b:"Tek hücreli ve çok hücreli",m:["Amip uyarana <b>yalancı ayakla</b>, bitkiler <b>hormonla</b>, hayvanlar ise <b>sinir ve hormon</b> sistemiyle tepki verir. Yapı karmaşıklaştıkça tepki hızlanır ve ayrıntılanır."],k:"Basitte hücre, karmaşıkta sistem.",g:()=>Vunit("11-1")}],
 d:[{t:"esle",ad:"Uyaran–tepki",g:"Uyaranı, tepkisi ile eşleştir.",cift:[["Işık","Gözbebeğinin küçülmesi"],["Sıcak cisim","Elin çekilmesi"],["Yerçekimi","Kökün aşağı büyümesi"],["Hava kuruluğu","Terleme/su tasarrufu"]],w:"Tepki yaşamı korur."}],
 o:[{q:"Uyaran nedir?",o:["Canlıda tepki yaratan etken","Hormon","Besin","Gen"],w:"Çevresel veya içsel etken."},
    {q:"Bitkiler uyarana hangi sistemle tepki verir?",o:["Hormon","Sinir","Kas","Dolaşım"],w:"Bitkide sinir yoktur."}]},

{id:"11.1.2",ad:"Bitki Hormonları",ac:"Bitki hormonlarını ve etkilerini açıklar.",b:"kav",
 k:[
 {b:"Başlıca hormonlar",m:["<b>Oksin:</b> boy uzaması, yönelim. <b>Sitokinin:</b> hücre bölünmesi, yaşlanmayı geciktirir. <b>Gibberellin:</b> gövde uzaması, çimlenme. <b>Absisik asit (ABA):</b> uyku hâli, stomaları kapatma. <b>Etilen:</b> meyve olgunlaşması."],k:"Oksin uzatır, ABA durdurur.",g:()=>Vtablo({t:"Bitki hormonları",lw:84,h:["Başlıca etki"],r:[["Oksin","Uzama"],["Sitokinin","Bölünme"],["Gibberellin","Çimlenme"],["ABA","Uyku, stoma"],["Etilen","Olgunlaşma"]]})},
 {b:"Günlük hayat",m:["Muzları poşette bekletince etilen birikir ve olgunlaşma hızlanır. Çelikle üretimde oksin kök oluşumunu artırır. Tohumlar kurak mevsimde ABA ile uykuda kalır."],k:"Hormonun etkisi dozla değişir.",g:()=>Vtoon({a:"Muzlar neden poşette çabuk olgunlaşıyor?",b:"Etilen gazı birikiyor, meyveyi hızlandırıyor.",al:"Etilen"})}],
 d:[{t:"esle",ad:"Hormon–etki",g:"Hormonu etkisiyle eşleştir.",cift:[["Etilen","Meyve olgunlaşması"],["Oksin","Boy uzaması"],["ABA","Stomaları kapatma"],["Sitokinin","Hücre bölünmesi"]],w:"Her hormonun rolü farklı."}],
 o:[{q:"Meyve olgunlaşmasını hızlandıran hormon hangisidir?",o:["Etilen","Oksin","Gibberellin","Sitokinin"],w:"Etilen gazıdır."},
    {q:"Kuraklıkta stomaları kapatan hormon hangisidir?",o:["ABA","Oksin","Etilen","Sitokinin"],w:"Su kaybını azaltır."}]},

{id:"11.1.3-4",ad:"Bitki Hareketleri",ac:"Bitki tepkilerini sınıflandırır; yönelim hareketleri deneyini yorumlar.",b:"mek",
 k:[
 {b:"Yönelim ve sezgisel hareketler",m:["<b>Tropizma</b> (yönelim): uyaranın yönüne bağlıdır. <b>Fototropizma</b> (ışık), <b>jeotropizma</b> (yerçekimi), <b>hidrotropizma</b> (su). <b>Nasti</b> (sezgisel): uyaranın yönüne bağlı değildir (küstüm otunun kapanması, çiçeğin açılması)."],k:"Tropizma: yönlü. Nasti: yönsüz.",g:()=>Vikili(["fototropizma","jeotropizma","hidrotropizma"],["küstüm otu","çiçeğin açılması","kapanma hareketi"],"TROPİZMA (yönlü)","NASTİ (yönsüz)")},
 {b:"Deney: ışığa yönelme",m:["Bitki bir yönden ışık alırsa oksin gölge tarafta birikir; o taraf daha çok uzar ve gövde <b>ışığa doğru eğilir</b>. Kök ise jeotropizma ile aşağı yönelir. Deneyde kontrol grubu (her yönden ışık) kullanılır."],k:"Oksin gölgeye birikir.",g:()=>Vgraph({t:"Fototropizma",h:110,n:[{id:"a",x:50,y:56,w:76,t:"Tek yönlü ışık"},{id:"b",x:150,y:56,w:76,t:"Oksin gölgede"},{id:"c",x:250,y:56,w:76,t:"Işığa eğilme"}],e:[["a","b"],["b","c"]]})}],
 d:[{t:"sinif",ad:"Tropizma mı nasti mi?",g:"Hareket <b>tropizma</b> mı <b>nasti</b> mi?",kat:[{id:"t",ad:"Tropizma",c:"var(--yes)"},{id:"n",ad:"Nasti",c:"var(--gun)"}],oge:[{t:"Kökün aşağı büyümesi",k:"t",w:"Yönlü, jeotropizma."},{t:"Küstüm otunun yapraklarını kapatması",k:"n",w:"Yönsüz."},{t:"Gövdenin ışığa eğilmesi",k:"t",w:"Fototropizma."},{t:"Lalenin ısıyla açılması",k:"n",w:"Nasti."}]},
  {t:"mc",ad:"Deneyi yorumla",g:"Deney sonucunu yorumla.",q:[{q:"Tek yönden ışık alan fidenin ışığa eğilmesinin nedeni nedir?",o:["Oksinin gölge tarafta birikmesi","Etilen azalması","Su kaybı","Gibberellin artışı"],w:"Gölge taraf daha çok uzar."}]}],
 o:[{q:"Yönlü bitki hareketine ne denir?",o:["Tropizma","Nasti","Fermantasyon","Ozmoz"],w:"Tropizma."},
    {q:"Kökün yerçekimine yönelmesi nedir?",o:["Jeotropizma","Fototropizma","Nasti","Hidrotropizma"],w:"Jeotropizma."}]},

{id:"11.1.5",ad:"Duyu Organları",ac:"Duyu reseptörlerini ve duyu organlarını inceler.",b:"kav",
 k:[
 {b:"Reseptör çeşitleri",m:["<b>Fotoreseptör</b> (ışık, göz), <b>mekanoreseptör</b> (dokunma, ses), <b>kemoreseptör</b> (tat, koku), <b>termoreseptör</b> (sıcaklık), <b>ağrı reseptörü</b>. Reseptörler uyaranı sinir impulsuna çevirir."],k:"Reseptör: uyaranı sinyale çevirir.",g:()=>Vtablo({t:"Reseptör türleri",lw:84,h:["Algıladığı"],r:[["Fotoreseptör","Işık"],["Mekanoreseptör","Dokunma, ses"],["Kemoreseptör","Tat, koku"],["Termoreseptör","Sıcaklık"]]})},
 {b:"Göz ve kulak",m:["Gözde ışık <b>kornea → göz bebeği → mercek</b> yoluyla <b>retinaya</b> düşer; çubuk (loş ışık) ve koni (renk) hücreleri impulsu beyne iletir. Kulakta ses titreşimi <b>kulak zarı → kemikçikler → salyangoz</b> yolunu izler; denge organı iç kulaktadır."],k:"Retina: ışığı alır. Salyangoz: sesi alır.",g:()=>Vgraph({t:"Görme yolu",h:100,n:[{id:"a",x:36,y:50,w:50,t:"Kornea"},{id:"b",x:100,y:50,w:54,t:"Mercek"},{id:"c",x:166,y:50,w:54,t:"Retina"},{id:"d",x:232,y:50,w:60,t:"Görme siniri"},{id:"e",x:286,y:50,w:34,t:"Beyin"}],e:[["a","b"],["b","c"],["c","d"],["d","e"]]})}],
 d:[{t:"esle",ad:"Organ–reseptör",g:"Duyu organını, reseptör türüyle eşleştir.",cift:[["Göz","Fotoreseptör"],["Burun","Kemoreseptör"],["Deri (sıcaklık)","Termoreseptör"],["Kulak","Mekanoreseptör"]],w:"Her organ farklı uyaran algılar."}],
 o:[{q:"Renkli görmeden sorumlu hücreler hangisidir?",o:["Koni","Çubuk","Nöron","Kıl hücresi"],w:"Koniler."},
    {q:"Işığı algılayan tabaka hangisidir?",o:["Retina","Kornea","Mercek","Sklera"],w:"Retina."}]},

{id:"11.1.6-7",ad:"Sinir Sistemi",ac:"Hayvanlarda sinir sistemi farklarını; insan sinir sistemi yapısını açıklar.",b:"har",
 k:[
 {b:"Nöron",m:["Sinir sisteminin yapı birimi <b>nörondur</b>: dendrit uyarıyı alır, hücre gövdesi işler, akson iletir. Nöronlar arası bağlantı <b>sinaps</b>tır; sinyal <b>nörotransmitter</b> ile geçer."],k:"Dendrit al, akson ilet.",g:()=>Vnoron()},
 {b:"Hayvan sinir sistemleri",m:["Hidra'da <b>ağsı</b> sinir sistemi vardır. Böcekte <b>ganglion</b> ve sinir zinciri bulunur. Omurgalıda <b>beyin ve omurilik</b> merkezi, diğer sinirler çevresel sistemdir. Gelişmiş sistem daha karmaşık davranış sağlar."],k:"Ağsı → ganglionlu → merkezi.",g:()=>Vgraph({t:"Sinir sisteminin gelişimi",h:100,n:[{id:"a",x:50,y:50,w:74,t:"Ağsı (hidra)"},{id:"b",x:150,y:50,w:80,t:"Ganglionlu"},{id:"c",x:250,y:50,w:80,t:"Merkezi (insan)"}],e:[["a","b"],["b","c"]]})},
 {b:"İnsan sinir sistemi",m:["<b>Merkezi:</b> beyin ve omurilik. <b>Çevresel:</b> beyin ve omurilik sinirleri. Çevresel sistem <b>somatik</b> (istemli) ve <b>otonom</b> (istemsiz; sempatik ve parasempatik) olarak ayrılır. Sempatik sistem hızlandırır, parasempatik sakinleştirir."],k:"Sempatik: hızlandırır. Parasempatik: dinlendirir.",g:()=>Vtablo({t:"Sinir sistemi bölümleri",lw:84,h:["Özellik"],r:[["Somatik","İstemli (iskelet kası)"],["Sempatik","Kalp hızlanır"],["Parasempatik","Kalp yavaşlar"]]})}],
 d:[{t:"sirala",ad:"İmpuls yolu",g:"İmpulsun nöron içindeki yolunu sırala.",adim:["Dendrit","Hücre gövdesi","Akson","Sinaps"],w:"Uyarı alınır, ilerler, aktarılır."},
  {t:"sinif",ad:"Sempatik mi parasempatik mi?",g:"Etki hangi sisteme aittir?",kat:[{id:"s",ad:"Sempatik",c:"var(--isaret)"},{id:"p",ad:"Parasempatik",c:"var(--su)"}],oge:[{t:"Kalp atışını hızlandırır",k:"s",w:"Stres durumu."},{t:"Sindirimi hızlandırır",k:"p",w:"Dinlenme."},{t:"Göz bebeğini genişletir",k:"s",w:"Alarm hâli."},{t:"Kalp atışını yavaşlatır",k:"p",w:"Sakinleştirir."}]}],
 o:[{q:"Nöronda uyarıyı hücre gövdesine ileten kısım hangisidir?",o:["Dendrit","Akson","Miyelin","Sinaps"],w:"Dendrit alır."},
    {q:"Kalbi hızlandıran sistem hangisidir?",o:["Sempatik","Parasempatik","Somatik","Hiçbiri"],w:"Sempatik."}]},

{id:"11.1.8",ad:"Refleks",ac:"Refleks olayını inceler.",b:"mek",
 k:[
 {b:"Refleks yayı",m:["<b>Refleks</b>, beyin devreye girmeden <b>omurilik</b> tarafından denetlenen hızlı ve istemsiz tepkidir. Yolu: <b>reseptör → duyu nöronu → omurilik → motor nöron → kas</b>. Hız, koruma sağlar."],k:"Beyine uğramadan hızlı tepki.",g:()=>Vrefleks()},
 {b:"Örnekler",m:["Sıcak cisme dokununca elin çekilmesi, dize vurunca bacağın sıçraması, ışıkta göz bebeğinin küçülmesi refleksidir. Beyin ise sonradan olayı fark eder ve ağrıyı hissettirir."],k:"Refleks korur, beyin sonradan algılar.",g:()=>Vtoon({a:"Eline sıcak çaydanlık değdi!",b:"Elini çektin bile; ağrıyı sonra hissettin. Refleks!",al:"Refleks"})}],
 d:[{t:"sirala",ad:"Refleks yayı",g:"Refleks yolunu sırala.",adim:["Reseptör","Duyu nöronu","Omurilik","Motor nöron","Kas"],w:"Merkez omurilik."},
  {t:"sec",ad:"Refleks mi?",g:"<b>Refleks</b> olan durumları seç.",oge:[{t:"Sıcak cisimden eli çekmek",ok:1},{t:"Dize vurulunca bacağın sıçraması",ok:1},{t:"Ders çalışmak",ok:0,w:"İstemli."},{t:"Göz bebeğinin ışıkta küçülmesi",ok:1}]}],
 o:[{q:"Refleks hangi yapı tarafından denetlenir?",o:["Omurilik","Beyin","Karaciğer","Mide"],w:"Hızlı yanıt için omurilik."},
    {q:"Refleks yayında kası uyaran nöron hangisidir?",o:["Motor nöron","Duyu nöronu","Ara nöron","Hormon"],w:"Motor nöron."}]},

{id:"11.1.9-10",ad:"Destek ve Hareket",ac:"Kemik, kas ve eklemi inceler; kas kasılma modelini oluşturur.",b:"har",
 k:[
 {b:"Kemik, kas, eklem",m:["<b>Kemik</b> vücuda şekil verir, organları korur. <b>Eklem</b> hareketi sağlar. <b>İskelet kası</b> istemli, <b>düz kas</b> (bağırsak) ve <b>kalp kası</b> istemsiz çalışır. Kaslar kemiklere <b>tendon</b>, kemikler birbirine <b>bağ</b> ile bağlanır."],k:"Kemik destekler, kas çeker.",g:()=>Vtablo({t:"Kas türleri",lw:84,h:["Çalışma","Yer"],r:[["İskelet","İstemli","Kemiğe bağlı"],["Düz","İstemsiz","İç organlar"],["Kalp","İstemsiz","Kalp"]]})},
 {b:"Kas kasılması",m:["Kas lifinde <b>aktin</b> (ince) ve <b>miyozin</b> (kalın) iplikçikleri bulunur. Kasılırken iplikçikler <b>birbirinin üstüne kayar</b>; sarkomer kısalır. Bunun için <b>ATP</b> ve <b>kalsiyum</b> gerekir."],k:"Kayan iplikçikler: aktin-miyozin.",g:()=>Vkas()}],
 d:[{t:"esle",ad:"Yapı–görev",g:"Yapıyı görevi ile eşleştir.",cift:[["Tendon","Kası kemiğe bağlar"],["Bağ","Kemiği kemiğe bağlar"],["Aktin ve miyozin","Kasılmayı sağlar"],["Eklem","Hareket noktası"]],w:"Hareket sistemi birlikte çalışır."},
  {t:"sec",ad:"Kasılma",g:"Kas kasılırken <b>doğru</b> olanları seç.",oge:[{t:"Aktin-miyozin kayar.",ok:1},{t:"ATP kullanılır.",ok:1},{t:"İplikçikler kısalır.",ok:0,w:"İplikçikler kısalmaz, kayar."},{t:"Sarkomer kısalır.",ok:1}]}],
 o:[{q:"Kas kasılmasında hangi iki protein rol alır?",o:["Aktin ve miyozin","Pepsin ve amilaz","Hemoglobin ve insülin","Kolajen ve keratin"],w:"Kayma modeli."},
    {q:"Kasları kemiğe bağlayan yapı hangisidir?",o:["Tendon","Bağ","Kıkırdak","Sinir"],w:"Tendon."}]},

{id:"11.1.11-12",ad:"Bağışıklık ve Alerji",ac:"Bağışıklığı sınıflandırır; alerjiyi açıklar.",b:"kav",
 k:[
 {b:"Savunma hatları",m:["<b>Doğal (kalıtsal) bağışıklık:</b> deri, mukoza, kirpikler, fagositler; her mikroba karşı genel savunma. <b>Kazanılmış bağışıklık:</b> lenfositler (B ve T) ve <b>antikorlarla</b> özgül savunma; hafıza hücreleri sayesinde ikinci karşılaşmada hızlı yanıt."],k:"Genel: doğal. Özgül: kazanılmış.",g:()=>Vikili(["deri, mukoza","fagositoz","iltihap"],["B lenfosit, antikor","T lenfosit","hafıza hücreleri"],"DOĞAL","KAZANILMIŞ")},
 {b:"Aşı ve serum",m:["<b>Aşı</b> zayıflatılmış mikrop/parçası verir; vücut kendi antikorunu ve hafıza hücrelerini yapar (<b>aktif</b>, uzun süreli). <b>Serum</b> hazır antikordur (<b>pasif</b>, kısa süreli, acil durum)."],k:"Aşı: vücut üretir. Serum: hazır antikor.",g:()=>Vtablo({t:"Aşı ve serum",lw:70,h:["Aşı","Serum"],r:[["Antikoru kim yapar?","Vücut","Dışarıdan"],["Süre","Uzun","Kısa"],["Hafıza","Var","Yok"]]})},
 {b:"Alerji",m:["<b>Alerji</b>, zararsız bir maddeye (polen, besin) bağışıklığın aşırı tepki vermesidir. <b>Histamin</b> salınır; kaşıntı, hapşırma, kızarıklık görülür. Şiddetli olursa acil tıbbi yardım gerekir."],k:"Alerji: aşırı bağışıklık tepkisi.",g:()=>Vgraph({t:"Alerji",h:100,n:[{id:"a",x:50,y:50,w:60,t:"Alerjen"},{id:"b",x:150,y:50,w:70,t:"Histamin"},{id:"c",x:250,y:50,w:80,t:"Kaşıntı, hapşırma"}],e:[["a","b"],["b","c"]]})}],
 d:[{t:"sinif",ad:"Aşı mı serum mu?",g:"Açıklama <b>aşı</b> mı <b>serum</b> mu?",kat:[{id:"a",ad:"Aşı",c:"var(--dogru)"},{id:"s",ad:"Serum",c:"var(--su)"}],oge:[{t:"Hafıza hücreleri oluşur",k:"a",w:"Aktif bağışıklık."},{t:"Hazır antikor içerir",k:"s",w:"Pasif."},{t:"Koruma uzun sürelidir",k:"a",w:"Hafıza."},{t:"Acil müdahalede kullanılır",k:"s",w:"Hızlı etki."}]}],
 o:[{q:"Alerjide salınan madde hangisidir?",o:["Histamin","İnsülin","Glikoz","Amilaz"],w:"Histamin."},
    {q:"Hafıza hücresi oluşturan uygulama hangisidir?",o:["Aşı","Serum","Antibiyotik","Vitamin"],w:"Aşı."}]}
]);

REG(11,2,60,[
{id:"11.2.1-2",ad:"Homeostazi",ac:"Homeostazinin önemini ve süreçlerini açıklar.",b:"kav",
 k:[
 {b:"İç denge",m:["<b>Homeostazi</b>, vücut iç ortamının <b>sıcaklık, pH, su, kan şekeri</b> gibi etkenlerinin dar aralıkta sabit tutulmasıdır. Hücreler ancak uygun iç ortamda çalışır."],k:"İç ortamı sabit tut.",g:()=>Vunit("11-2")},
 {b:"Süreçler",m:["Homeostatik süreçler: <b>vücut sıcaklığı düzenleme</b> (terleme, titreme), <b>kan şekeri</b>, <b>su-tuz dengesi</b>, <b>pH</b>, <b>kan basıncı</b>. Her süreçte algılayıcı, denetim merkezi ve etkileyici vardır."],k:"Algıla → karar ver → düzelt.",g:()=>Vgraph({t:"Geri bildirim devresi",h:100,n:[{id:"a",x:50,y:50,w:70,t:"Algılayıcı"},{id:"b",x:150,y:50,w:80,t:"Denetim merkezi"},{id:"c",x:250,y:50,w:70,t:"Etkileyici"}],e:[["a","b"],["b","c"]]})}],
 d:[{t:"esle",ad:"Etken–düzenleme",g:"Etkeni, düzenleyen mekanizmayla eşleştir.",cift:[["Vücut sıcaklığı","Terleme / titreme"],["Kan şekeri","İnsülin / glukagon"],["Su dengesi","Böbrek, ADH"],["pH","Tampon sistem, solunum"]],w:"Çoklu mekanizma."}],
 o:[{q:"Homeostazi neyi ifade eder?",o:["İç ortamın dengesini korumayı","Büyümeyi","Üremeyi","Hareketi"],w:"İç denge."},
    {q:"Terleme hangi homeostatik süreçle ilgilidir?",o:["Sıcaklık düzenleme","pH dengesi","Kan şekeri","Büyüme"],w:"Soğutur."}]},

{id:"11.2.3",ad:"Geri Bildirim",ac:"Pozitif ve negatif geri bildirimi karşılaştırır.",b:"deg",
 k:[
 {b:"Negatif geri bildirim",m:["<b>Negatif geri bildirim</b> değişimi <b>tersine çevirir</b> ve dengeyi korur. Örnek: vücut ısınınca terleme başlar, sıcaklık düşünce terleme durur. Homeostazide en yaygın mekanizmadır."],k:"Değişimi ters çevirir → denge.",g:()=>Vline({t:"Kan şekeri: yemek sonrası (örnek)",x:SEKER[0],s:[{n:"mg/dL",v:SEKER[1],c:"var(--isaret)"}],min:60,max:170,u:""})},
 {b:"Pozitif geri bildirim",m:["<b>Pozitif geri bildirim</b> değişimi <b>güçlendirir</b>. Örnek: doğumda oksitosin kasılmayı artırır, kasılma daha çok oksitosin salgılatır. Kan pıhtılaşması da böyledir. İş bitince mekanizma sonlanır."],k:"Değişimi artırır, uç noktaya götürür.",g:()=>Vikili(["terleme","kan şekeri düzeni","vücut ısısı"],["doğum kasılması","pıhtılaşma"],"NEGATİF","POZİTİF")}],
 d:[{t:"sinif",ad:"Hangi geri bildirim?",g:"Durum <b>negatif</b> mi <b>pozitif</b> geri bildirim mi?",kat:[{id:"n",ad:"Negatif",c:"var(--su)"},{id:"p",ad:"Pozitif",c:"var(--isaret)"}],oge:[{t:"Isınınca terleyip soğuma",k:"n",w:"Değişimi tersine çevirir."},{t:"Doğum kasılmalarının artması",k:"p",w:"Güçlenir."},{t:"Kan şekeri yükselince insülin salgısı",k:"n",w:"Dengeyi geri getirir."},{t:"Pıhtılaşmanın hızlanması",k:"p",w:"Zincirleme artış."}]},
  {t:"mc",ad:"Grafik yorumu",g:"Grafiğe göre cevapla. "+DENEME_NOT,q:[{q:"Grafiğe göre kan şekeri yemekten sonra nasıl değişir?",o:["Önce artar, sonra normale döner","Sürekli artar","Sürekli azalır","Hiç değişmez"],w:"Negatif geri bildirimle düzelir.",v:()=>Vline({t:"Kan şekeri: yemek sonrası (örnek)",x:SEKER[0],s:[{n:"mg/dL",v:SEKER[1],c:"var(--isaret)"}],min:60,max:170,u:""})}]}],
 o:[{q:"Hangisi negatif geri bildirim örneğidir?",o:["Terleme","Doğum kasılması","Pıhtılaşma","Yangın yayılması"],w:"Dengeyi geri getirir."},
    {q:"Pozitif geri bildirim ne yapar?",o:["Değişimi güçlendirir","Değişimi durdurur","Dengeyi korur","Hiçbir şey"],w:"Artırır."}]},

{id:"11.2.4",ad:"Sinir Sistemi ve Denge",ac:"Sinir sisteminin homeostazideki rolünü açıklar.",b:"deg",
 k:[
 {b:"Hipotalamus",m:["<b>Hipotalamus</b> beynin düzenleyici merkezidir: vücut sıcaklığı, açlık-susuzluk, uyku ve hormon salgısını denetler. Soğukta titreme, sıcakta terleme ve damar genişlemesini başlatır."],k:"Hipotalamus: iç denge merkezi.",g:()=>Vgraph({t:"Sıcaklık düzenleme",h:110,n:[{id:"a",x:50,y:56,w:70,t:"Isı artar"},{id:"b",x:150,y:56,w:80,t:"Hipotalamus"},{id:"c",x:250,y:56,w:80,t:"Terleme, damar genişler"}],e:[["a","b"],["b","c"]]})},
 {b:"Otonom sinir",m:["Kalp hızı, solunum, sindirim gibi işlevleri <b>otonom sinir sistemi</b> istemsiz olarak ayarlar. Sempatik ve parasempatik birbirine zıt çalışarak dengeyi sağlar."],k:"İstemsiz, zıt çalışan ikili.",g:()=>Vikili(["kalp hızlanır","göz bebeği genişler","sindirim yavaşlar"],["kalp yavaşlar","göz bebeği daralır","sindirim hızlanır"],"SEMPATİK","PARASEMPATİK")}],
 d:[{t:"sinif",ad:"Soğukta mı sıcakta mı?",g:"Tepki <b>soğukta</b> mı <b>sıcakta</b> mı görülür?",kat:[{id:"s",ad:"Soğukta",c:"var(--su)"},{id:"h",ad:"Sıcakta",c:"var(--isaret)"}],oge:[{t:"Titreme",k:"s",w:"Isı üretir."},{t:"Terleme",k:"h",w:"Soğutur."},{t:"Deri damarlarının daralması",k:"s",w:"Isı kaybı azalır."},{t:"Deri damarlarının genişlemesi",k:"h",w:"Isı atılır."}]}],
 o:[{q:"Vücut sıcaklığını denetleyen merkez hangisidir?",o:["Hipotalamus","Beyincik","Omurilik","Karaciğer"],w:"Hipotalamus."},
    {q:"Soğukta görülen tepki hangisidir?",o:["Titreme","Terleme","Damar genişlemesi","Su içme"],w:"Isı üretir."}]},

{id:"11.2.5",ad:"Endokrin Sistem",ac:"Endokrin sistemi ve hormonların homeostazideki rolünü açıklar.",b:"kav",
 k:[
 {b:"Hormon ve bezler",m:["<b>Hormonlar</b> endokrin bezlerden kana salınan, uzak hedef hücrelerde etki eden kimyasal habercilerdir. <b>Hipofiz</b> (yönetici bez), <b>tiroid</b> (metabolizma), <b>pankreas</b> (kan şekeri), <b>böbrek üstü</b> (stres), <b>eşey bezleri</b> (üreme)."],k:"Bez → kan → hedef hücre.",g:()=>Vtablo({t:"Bezler ve hormonlar",lw:82,h:["Hormon","Etkisi"],r:[["Pankreas","İnsülin","Şekeri düşürür"],["Pankreas","Glukagon","Şekeri artırır"],["Tiroid","Tiroksin","Metabolizma hızı"],["Böbrek üstü","Adrenalin","Stres tepkisi"]]})},
 {b:"Kan şekeri dengesi",m:["Kan şekeri artınca <b>insülin</b> salgılanır, glikoz hücreye girer ve karaciğerde <b>glikojene</b> çevrilir. Azalınca <b>glukagon</b> glikojeni parçalatır. Bu iki hormon zıt çalışarak dengeyi korur."],k:"İnsülin düşürür, glukagon yükseltir.",g:()=>Vgraph({t:"Kan şekeri",h:110,n:[{id:"a",x:50,y:30,w:70,t:"Şeker yüksek"},{id:"b",x:50,y:84,w:70,t:"İnsülin"},{id:"c",x:250,y:30,w:70,t:"Şeker düşük"},{id:"d",x:250,y:84,w:70,t:"Glukagon"}],e:[["a","b"],["c","d"]]})}],
 d:[{t:"esle",ad:"Hormon–etki",g:"Hormonu etkisiyle eşleştir.",cift:[["İnsülin","Kan şekerini düşürür"],["Glukagon","Kan şekerini yükseltir"],["Adrenalin","Stres durumunda kalp hızlanır"],["Tiroksin","Metabolizmayı düzenler"]],w:"Hormonlar zıt çalışabilir."},
  {t:"sinif",ad:"Sinir mi hormon mu?",g:"Özellik <b>sinir</b> mi <b>hormon</b> mu?",kat:[{id:"s",ad:"Sinir",c:"var(--su)"},{id:"h",ad:"Hormon",c:"var(--gun)"}],oge:[{t:"Etkisi hızlı ve kısa sürelidir",k:"s",w:"İmpuls."},{t:"Kanla taşınır",k:"h",w:"Endokrin."},{t:"Etkisi yavaş ve uzun sürelidir",k:"h",w:"Hormon."},{t:"Nöronlarla iletilir",k:"s",w:"Sinir."}]}],
 o:[{q:"Kan şekerini düşüren hormon hangisidir?",o:["İnsülin","Glukagon","Adrenalin","Tiroksin"],w:"İnsülin."},
    {q:"Hormonlar nasıl taşınır?",o:["Kanla","Sinirle","Tükürükle","Kemikle"],w:"Kan yoluyla."}]},

{id:"11.2.6",ad:"Dolaşım Sistemi",ac:"Dolaşım sisteminin homeostazideki rolünü açıklar.",b:"har",
 k:[
 {b:"Kalp ve damarlar",m:["Kalp dört odacıklıdır: <b>2 kulakçık, 2 karıncık</b>. Kan <b>atardamarla</b> kalpten uzaklaşır, <b>toplardamarla</b> kalbe döner, <b>kılcal damarlarda</b> madde alışverişi olur. Çift dolaşım vardır: küçük (akciğer) ve büyük (vücut)."],k:"Kalp pompadır; çift dolaşım.",g:()=>Vkalp()},
 {b:"Kan ve görevleri",m:["<b>Alyuvar</b> oksijen taşır, <b>akyuvar</b> savunma yapar, <b>trombosit</b> pıhtılaştırır, <b>plazma</b> madde ve hormon taşır. Kan ısıyı da dağıtır ve pH dengesine katkı sağlar."],k:"Taşır, savunur, pıhtılaştırır.",g:()=>Vtablo({t:"Kan hücreleri",lw:78,h:["Görev"],r:[["Alyuvar","O₂ taşıma"],["Akyuvar","Savunma"],["Trombosit","Pıhtılaşma"],["Plazma","Madde taşıma"]]})}],
 d:[{t:"sirala",ad:"Büyük dolaşım",g:"Temiz kanın büyük dolaşım yolunu sırala.",adim:["Sol karıncık","Aort","Vücut kılcalları","Toplardamar","Sağ kulakçık"],w:"Sol karıncık pompalar."},
  {t:"esle",ad:"Hücre–görev",g:"Kan bileşenini görevi ile eşleştir.",cift:[["Alyuvar","Oksijen taşır"],["Akyuvar","Mikroplarla savaşır"],["Trombosit","Pıhtı oluşturur"],["Plazma","Hormon ve besin taşır"]],w:"Kan çok görevlidir."}],
 o:[{q:"Kalbin kaç odacığı vardır?",o:["4","2","3","6"],w:"İki kulakçık, iki karıncık."},
    {q:"Oksijen taşıyan hücre hangisidir?",o:["Alyuvar","Akyuvar","Trombosit","Plazma"],w:"Hemoglobin."}]},

{id:"11.2.7",ad:"Solunum Sistemi",ac:"Solunum sisteminin homeostazideki rolünü açıklar.",b:"gra",
 k:[
 {b:"Gaz alışverişi",m:["Hava <b>burun → yutak → soluk borusu → bronş → akciğer</b> yolunu izler. Akciğerdeki <b>alveollerde</b> O₂ kana, CO₂ kandan alveole difüzyonla geçer. İnce, nemli ve geniş yüzey gaz geçişini kolaylaştırır."],k:"Gaz alışverişi: alveol.",g:()=>Vgraph({t:"Hava yolu",h:100,n:[{id:"a",x:36,y:50,w:46,t:"Burun"},{id:"b",x:96,y:50,w:56,t:"Soluk borusu"},{id:"c",x:166,y:50,w:46,t:"Bronş"},{id:"d",x:230,y:50,w:56,t:"Alveol"},{id:"e",x:284,y:50,w:32,t:"Kan"}],e:[["a","b"],["b","c"],["c","d"],["d","e"]]})},
 {b:"Solunum ve pH",m:["Kandaki CO₂ artarsa kan <b>asitleşir</b>; beyindeki solunum merkezi solunumu hızlandırır. Böylece CO₂ atılır ve pH dengelenir."],k:"CO₂ ↑ → solunum hızlanır.",g:()=>Vgraph({t:"CO₂ düzenlemesi",h:110,n:[{id:"a",x:50,y:56,w:70,t:"CO₂ artar"},{id:"b",x:150,y:56,w:80,t:"Solunum merkezi"},{id:"c",x:250,y:56,w:70,t:"Solunum hızlanır"}],e:[["a","b"],["b","c"]]})}],
 d:[{t:"sirala",ad:"Hava yolu",g:"Havanın yolunu sırala.",adim:["Burun","Yutak","Soluk borusu","Bronş","Alveol"],w:"Gaz alışverişi alveolde."},
  {t:"mc",ad:"Egzersiz",g:"Düşün.",q:[{q:"Koşarken solunum hızlanmasının nedeni nedir?",o:["Kandaki CO₂ artışı","O₂'nin fazla olması","Düşük sıcaklık","Su kaybı"],w:"CO₂ solunum merkezini uyarır."}]}],
 o:[{q:"Gaz alışverişi nerede olur?",o:["Alveol","Soluk borusu","Burun","Yutak"],w:"İnce yüzey."},
    {q:"Kandaki CO₂ artarsa ne olur?",o:["Solunum hızlanır","Solunum yavaşlar","Kalp durur","Pıhtılaşma"],w:"Dengeleme."}]},

{id:"11.2.8",ad:"Boşaltım Sistemi",ac:"Boşaltım sisteminin homeostazideki rolünü açıklar.",b:"har",
 k:[
 {b:"Böbrek ve nefron",m:["Böbreğin yapı birimi <b>nefrondur</b>. Üç basamak: <b>süzülme</b> (glomerül), <b>geri emilim</b> (glikoz, amino asit, su), <b>salgılama</b> (fazla iyon, ilaç). Sonuç <b>idrardır</b>."],k:"Süz → geri emil → salgıla.",g:()=>Vnefron()},
 {b:"Su dengesi",m:["Vücut susuz kalırsa <b>ADH</b> salgılanır; böbrek daha çok su geri emer ve idrar koyulaşır. Su fazlaysa ADH azalır, idrar seyrelir. Böbrek aynı zamanda <b>pH</b> ve <b>iyon dengesini</b> düzenler."],k:"ADH: su geri emilimi.",g:()=>Vgraph({t:"Susuzlukta",h:110,n:[{id:"a",x:50,y:56,w:70,t:"Susuzluk"},{id:"b",x:150,y:56,w:70,t:"ADH artar"},{id:"c",x:250,y:56,w:80,t:"Su geri emilir"}],e:[["a","b"],["b","c"]]})}],
 d:[{t:"sirala",ad:"Nefron",g:"Nefronda süreci sırala.",adim:["Süzülme","Geri emilim","Salgılama","İdrar oluşumu"],w:"İdrar üç aşamadan sonra oluşur."},
  {t:"sinif",ad:"Susuzluk mu su fazlası mı?",g:"Durum hangi hâlde görülür?",kat:[{id:"s",ad:"Susuzlukta",c:"var(--gun)"},{id:"f",ad:"Su fazlasında",c:"var(--su)"}],oge:[{t:"ADH artar",k:"s",w:"Su korunur."},{t:"İdrar seyrelir",k:"f",w:"Fazla su atılır."},{t:"İdrar koyulaşır",k:"s",w:"Su geri emilir."}]}],
 o:[{q:"Böbreğin yapı birimi hangisidir?",o:["Nefron","Nöron","Alveol","Villus"],w:"Nefron."},
    {q:"Susuzlukta salgılanan hormon hangisidir?",o:["ADH","İnsülin","Adrenalin","Tiroksin"],w:"ADH."}]},

{id:"11.2.9-10",ad:"Sistemler Birlikte, Hastalıklar",ac:"Sistemlerin eş güdümlü çalışmasını ve homeostazi bozulunca ortaya çıkan sağlık sorunlarını açıklar.",b:"deg",
 k:[
 {b:"Eş güdüm",m:["Egzersizde: kaslar çalışır (kas sistemi), enerji için glikoz ve O₂ gerekir (sindirim, solunum, dolaşım), sıcaklık yükselir (sinir, terleme), CO₂ atılır (solunum). Sistemler bir <b>takım</b> gibi çalışır."],k:"Tek sistem değil, ekip.",g:()=>Vgraph({t:"Egzersizde sistemler",h:130,n:[{id:"e",x:150,y:65,w:64,t:"Egzersiz",f:"color-mix(in srgb,var(--gun) 30%,var(--kart))"},{id:"a",x:50,y:22,w:70,t:"Kas"},{id:"b",x:250,y:22,w:70,t:"Solunum"},{id:"c",x:50,y:108,w:70,t:"Dolaşım"},{id:"d",x:250,y:108,w:70,t:"Sinir"}],e:[["e","a"],["e","b"],["e","c"],["e","d"]]})},
 {b:"Denge bozulunca",m:["<b>Diyabet</b> (kan şekeri dengesizliği), <b>hipertansiyon</b> (yüksek tansiyon), <b>dehidrasyon</b> (susuzluk), <b>ateş</b> ve <b>böbrek yetmezliği</b> homeostazinin bozulmasıyla ilgilidir. Sağlıklı beslenme, hareket ve düzenli kontrol riski azaltır. Tanı ve tedavi için hekime başvurulur."],k:"Denge bozulursa hastalık.",g:()=>Vtablo({t:"Denge bozulması",lw:90,h:["Bozulan denge"],r:[["Diyabet","Kan şekeri"],["Hipertansiyon","Kan basıncı"],["Dehidrasyon","Su dengesi"],["Böbrek yetmezliği","Atık, iyon"]]})}],
 d:[{t:"esle",ad:"Sağlık sorunu–denge",g:"Sağlık sorununu, bozulan dengeyle eşleştir.",cift:[["Diyabet","Kan şekeri"],["Hipertansiyon","Kan basıncı"],["Dehidrasyon","Su dengesi"],["Ateş","Vücut sıcaklığı"]],w:"Her biri bir denge sorunu."},
  {t:"sec",ad:"Korunma",g:"Homeostazinin korunmasına <b>yardımcı</b> davranışları seç.",oge:[{t:"Dengeli beslenme",ok:1},{t:"Düzenli uyku",ok:1},{t:"Hiç su içmemek",ok:0,w:"Su dengesi bozulur."},{t:"Düzenli sağlık kontrolü",ok:1}]}],
 o:[{q:"Diyabet hangi dengenin bozulmasıdır?",o:["Kan şekeri","Kemik","Göz","Kas"],w:"İnsülin sorunu."},
    {q:"Egzersizde hangi sistemler birlikte çalışır?",o:["Çoğu sistem","Yalnız sindirim","Yalnız sinir","Yalnız boşaltım"],w:"Eş güdümlü çalışma."}]}
]);
