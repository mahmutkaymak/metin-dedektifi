"use strict";
/* LGS DİN KÜLTÜRÜ · 8. sınıf (5 ünite, her ünitede 1 durak) */
const Q=(q,o,w,not,v)=>{const r={q,o,w};if(not)r.not=`<div class="par">${not}</div>`;if(v)r.v=v;return r};
REG(8,1,0,[
{id:"D1",ad:"Kader İnancı",ac:"DKAB.8.1: Kader inancının iman ve sorumlulukla ilişkisini açıklar.",b:"ina",
 k:[
 {b:"Kaza ve kader",m:["<b>Kader:</b> Allah'ın, her şeyi ezeli ilmiyle bilmesi ve takdir etmesidir. <b>Kaza:</b> Takdir edilenin zamanı geldiğinde yerine getirilmesidir.","Allah'ın bilmesi, insanı zorlamak değildir: insan <b>kendi seçimlerinden</b> sorumludur."],k:"Allah'ın ilmi, insanı mecbur bırakmaz.",g:()=>Vzincir({t:"Kader",a:[["Allah'ın ezeli ilmi","var(--su)"],["İnsan seçer (cüz'i irade)","var(--yes)"],["İnsan sorumlu olur","var(--isaret)"]]})},
 {b:"İrade ve sorumluluk",m:["İnsana verilen <b>sınırlı özgür iradeye cüz'i irade</b> denir. İyilik ve kötülük seçimi insana aittir; bu yüzden insan sorumlu tutulur.","<b>Kader</b> bahane edilemez: İnsan çalışmadan sonuç beklememeli; önce <b>tedbir</b> alır, sonra <b>Allah'a tevekkül</b> eder."],k:"Tedbir + tevekkül; tembellik değil.",g:()=>Vtablo({t:"Doğru tutum",lw:80,h:["Anlamı"],r:[["Tedbir","Gerekeni yapmak"],["Tevekkül","Sonucu Allah'a bırakmak"],["Dua","Allah'tan istemek"]]})},
 {b:"Kader inancının etkileri",m:["Kader inancı olumlu sonuçta <b>şükür</b>, olumsuz sonuçta <b>sabır</b> ve umut verir. Böylece insan <b>ümitsizliğe düşmez</b>, kibirlenmez.","İnsan kendi eylemlerinden sorumludur; hata yapınca <b>kader</b> demek yerine ders çıkarmalıdır."],k:"Şükür, sabır, sorumluluk.",g:()=>Vtablo({t:"Durum – tutum",lw:78,h:["Tutum"],r:[["Başarı","Şükür, kibirlenmeme"],["Zorluk","Sabır, çalışma, dua"],["Hata","Sorumluluk, ders çıkarma"]]})}],
 d:[{t:"sinif",ad:"Doğru tutum mu?",g:"Davranışı kader anlayışına uygun/uygun değil diye ayır.",kat:[{id:"d",ad:"Uygun",c:"var(--yes)"},{id:"y",ad:"Uygun değil",c:"var(--isaret)"}],oge:[
  {t:"<b>Sınava çalışıp sonucu Allah'a havale etmek</b>",k:"d",w:"Tedbir ve tevekkül."},{t:"<b>“Kaderim buymuş” deyip ders çalışmamak</b>",k:"y",w:"Kader sorumluluktan kaçmak için bahane edilemez."},{t:"<b>Başarısızlıkta sabır ve yeniden denemek</b>",k:"d",w:"Umudu korumak."},{t:"<b>Başarıda kibirlenmek</b>",k:"y",w:"Şükür gerekir."}]}],
 o:[
  Q("Allah'ın her şeyi ezelden bilmesi ve takdir etmesine ne ad verilir?",["Kader","Tevekkül","Zekât","Hicret"],"Kader, Allah'ın ilim ve takdiridir."),
  Q("İnsanın seçim yapma ve bunlardan sorumlu olması hangi kavramla ifade edilir?",["Cüz'i irade","Kaza","Tevekkül","Dua"],"Sınırlı özgür irade."),
  Q("Tedbir alıp sonucu Allah'a bırakmaya ne denir?",["Tevekkül","Sabır","Kibir","Şükür"],"Tevekkül çalışmayı dışlamaz."),
  Q("Aşağıdakilerden hangisi kader inancının olumlu sonuçlarından biri değildir?",["Sorumluluktan kaçmak","Sabır","Şükür","Umutlu olmak"],"Kader sorumluluktan kaçış bahanesi değildir."),
  Q("Ders çalışmayıp sınavda başarısız olan bir öğrencinin “Kaderim buymuş” demesi için hangisi söylenebilir?",["Kader inancının yanlış anlaşılmasıdır","Doğru bir tutumdur","Tevekküldür","Şükürdür"],"Çalışmamak tedbirsizliktir."),
  Q("Başarı karşısında gösterilmesi gereken tutum hangisidir?",["Şükür","Kibir","Umursamazlık","Tembellik"],"Başarı Allah'ın nimeti olarak görülür.")]}
]);
REG(8,2,0,[
{id:"D2",ad:"Zekât ve Sadaka",ac:"DKAB.8.2: Zekât, sadaka ve infakın anlamını ve toplumsal önemini açıklar.",b:"iba",
 k:[
 {b:"Zekât",m:["<b>Zekât</b>, İslam'ın <b>beş şartından</b> biridir. Zengin Müslümanların, malından belli oranda bir miktarı ihtiyaç sahiplerine vermesidir.","Zekât için <b>nisap</b> (belli miktar mal, ör. 80,18 g altın değerinde) ve üzerinden <b>bir yıl geçmesi</b> şartı aranır. Oran genelde <b>kırkta bir (%2,5)</b>'tir."],k:"Nisap + bir yıl → kırkta bir.",g:()=>Vtablo({t:"Zekât",lw:82,h:["Bilgi"],r:[["Nisap","≈80,18 g altın değeri"],["Süre","Bir yıl"],["Oran","Kırkta bir (%2,5)"]]})},
 {b:"Zekât kimlere verilir?",m:["Tevbe Suresi'nde <b>sekiz grup</b> sayılır: fakirler, miskinler (yoksullar), zekât görevlileri, kalpleri İslam'a ısındırılacaklar, köleler (azat), borçlular, Allah yolunda olanlar, yolcular.","Zekât <b>anne-baba, çocuk ve eşe</b> verilmez; karşılık beklenmeden, ihtiyaç sahibinin onurunu zedelemeden verilir."],k:"Zekât ihtiyaç sahiplerine verilir; onuru korunur.",g:()=>Vzincir({a:[["Zengin","var(--yes)"],["Zekât","var(--isaret)"],["İhtiyaç sahibi","var(--su)"]]})},
 {b:"Sadaka ve infak",m:["<b>Sadaka:</b> Karşılık beklemeden verilen her türlü yardım. Sadece mal değil, <b>güler yüz, iyi söz, yardım</b> da sadakadır. <b>İnfak:</b> Allah rızası için harcama.","<b>Fitre</b> Ramazan'da, <b>kurban</b> Kurban Bayramı'nda verilir. Yardımlaşma, <b>toplumsal dayanışmayı</b> güçlendirir, <b>fakir-zengin farkını azaltır</b>."],k:"Sadaka mal olmak zorunda değildir.",g:()=>Vtablo({t:"Yardım türleri",lw:80,h:["Zamanı"],r:[["Zekât","Yılda bir (nisap)"],["Fitre","Ramazan"],["Sadaka","Her zaman"]]})}],
 d:[{t:"esle",ad:"Kavram – anlam",g:"Kavramı anlamıyla eşleştir.",cift:[["Nisap","Zekât verecek en az mal miktarı"],["Sadaka","Karşılıksız yapılan her iyilik"],["İnfak","Allah rızası için harcama"],["Zekât","İslam'ın şartlarından biri olan maddi ibadet"]],w:"Yardımlaşma ibadetin bir yüzüdür."}],
 o:[
  Q("Zekât aşağıdakilerden hangisidir?",["İslam'ın beş şartından biridir","Sadece Ramazan'da verilir","Karşılıksız yapılan her iyiliktir","Sadece güler yüzdür"],"Zekât bir ibadettir."),
  Q("Zekât için aranan şartlardan biri hangisidir?",["Nisap miktarı mala sahip olmak","Çok mal biriktirmek","Bayram olması","Tüm mallarını vermek"],"Nisap ve bir yıl geçmesi."),
  Q("Aşağıdakilerden hangisi zekât verilecek yerlerden biri değildir?",["Anne ve baba","Fakirler","Borçlular","Yolcular"],"Anne-baba ve çocuğa verilmez."),
  Q("“Güler yüz göstermek de sadakadır.” sözü hangi kavramın kapsamını genişletir?",["Sadaka","Zekât","Fitre","Nisap"],"Sadaka mal ile sınırlı değildir."),
  Q("Zekâtın toplumsal faydası aşağıdakilerden hangisidir?",["Yoksulluğu azaltıp dayanışmayı artırması","Zenginleri artırması","İsrafı artırması","Borçları çoğaltması"],"Dayanışma ve paylaşma."),
  Q("Ramazan ayında verilen ve bayram namazından önce ödenen yardım hangisidir?",["Fitre","Zekât","Kurban","Nisap"],"Fitre.")]}
]);
REG(8,3,0,[
{id:"D3",ad:"Din ve Hayat",ac:"DKAB.8.3: Dinin birey ve toplum hayatındaki yerini; ibadet, ahlak ve hoşgörüyü açıklar.",b:"iba",
 k:[
 {b:"Dinin amacı",m:["Din, insanın <b>inançlarını, ibadetlerini ve ahlakını</b> düzenler. Temel amaç <b>can, akıl, din, mal ve nesli</b> korumaktır.","İbadet, kişiyi Allah'a yaklaştırırken <b>ahlakı da güzelleştirir</b>: namaz kötülükten alıkoyar, oruç sabrı artırır, zekât paylaşmayı öğretir."],k:"İbadet kişiyi güzel ahlaka götürür.",g:()=>Vzincir({t:"İbadet",a:[["İbadet","var(--su)"],["Ahlak","var(--yes)"],["Güzel toplum","var(--isaret)"]]})},
 {b:"Dinde hoşgörü ve kul hakkı",m:["İslam, <b>hoşgörü</b>, adalet ve <b>insan haklarına saygı</b> ister. Başkasının inancına zorla müdahale edilmez: “Dinde zorlama yoktur.”","<b>Kul hakkı</b>, başkasına ait haktır: Allah'a karşı hatalar tövbeyle affedilebilir ama kul hakkı için önce <b>hak sahibinden helallik</b> alınmalıdır."],k:"Hoşgörü + kul hakkına riayet.",g:()=>Vtablo({t:"Hak türleri",lw:80,h:["Bağışlanma"],r:[["Allah hakkı","Tövbeyle"],["Kul hakkı","Hak sahibinden helallik"]]})},
 {b:"Doğa ve sorumluluk",m:["Allah insanı <b>yeryüzünün halifesi</b> kılmıştır: doğayı korumak, <b>israf etmemek</b> ve kaynakları bilinçli kullanmak dinî sorumluluktur.","Tüm canlılara merhamet, <b>emanet bilinci</b>, çalışkanlık ve dürüstlük günlük hayatta dinin yansımalarıdır."],k:"İsraf yok; doğa emanettir.",g:()=>Vzincir({t:"Sorumluluk",a:[["Doğa emanet","var(--yes)"],["İsrafı önle","var(--su)"],["Gelecek nesil","var(--isaret)"]]})}],
 d:[{t:"sinif",ad:"Dinin hayattaki yansıması",g:"Davranışı uygun / uygun değil diye ayır.",kat:[{id:"d",ad:"Uygun",c:"var(--yes)"},{id:"y",ad:"Uygun değil",c:"var(--isaret)"}],oge:[
  {t:"<b>Başkasının hakkını yiyip tövbe etmek</b>",k:"y",w:"Önce hak sahibinden helallik gerekir."},{t:"<b>Farklı düşünene saygı göstermek</b>",k:"d",w:"Hoşgörü."},{t:"<b>Suyu israf etmemek</b>",k:"d",w:"Emanet bilinci."},{t:"<b>Zorla inanç dayatmak</b>",k:"y",w:"Dinde zorlama yoktur."}]}],
 o:[
  Q("Kul hakkı için aşağıdakilerden hangisi doğrudur?",["Hak sahibinden helallik alınmalıdır","Yalnızca tövbe yeterlidir","Önemsizdir","Zekâtla kapanır"],"Kul hakkı hak sahibine geri verilir."),
  Q("“Dinde zorlama yoktur.” ilkesi hangi değeri vurgular?",["Hoşgörü","İsraf","Kibir","Tembellik"],"İnanca zorla müdahale edilmez."),
  Q("Aşağıdakilerden hangisi israfı önlemeye örnektir?",["Gereksiz tüketimden kaçınmak","Yemeği çöpe atmak","Suyu açık bırakmak","Lüks harcama"],"Tasarruf."),
  Q("İbadetin ahlaka etkisi için aşağıdakilerden hangisi doğrudur?",["Kişiyi güzel ahlaka yöneltir","Ahlakla ilgisi yoktur","Sadece görünüştür","Toplumdan koparır"],"İbadet ahlakı güçlendirir."),
  Q("İnsanın yeryüzündeki sorumluluğu aşağıdakilerden hangisini kapsar?",["Doğayı koruyup israf etmemeyi","Doğayı tüketmeyi","Başkasını hiçe saymayı","Mal biriktirmeyi"],"Halife ve emanet bilinci."),
  Q("Dinin korumayı amaçladığı beş temel değerden biri değildir?",["Şöhret","Can","Akıl","Mal"],"Can, akıl, din, mal, nesil.")]}
]);
REG(8,4,0,[
{id:"D4",ad:"Hz. Muhammed'in Örnekliği",ac:"DKAB.8.4: Hz. Muhammed'in hayatını ve ahlaki örnekliğini açıklar.",b:"pey",
 k:[
 {b:"Hayatından kesitler",m:["<b>Hz. Muhammed 570 yılında Mekke'de</b> doğdu. <b>610'da Hira Mağarası'nda ilk vahiy</b> geldi (<b>Alak Suresi</b>). <b>622'de Medine'ye hicret</b> etti, <b>630'da Mekke fethedildi</b>, <b>632'de vefat etti</b>.","Gençliğinde <b>“el-Emin”</b> (güvenilir) lakabıyla anıldı; adaleti, doğruluğu ve merhametiyle örnek oldu."],k:"570 doğum, 610 vahiy, 622 hicret, 630 Mekke'nin fethi, 632 vefat.",g:()=>Vseri({t:"Hz. Muhammed",ev:[["570","Doğum"],["610","İlk vahiy"],["622","Hicret"],["630","Mekke"],["632","Vefat"]]})},
 {b:"Ahlak ve örnek davranışlar",m:["Hz. Muhammed <b>doğruluk, adalet, merhamet, af ve hoşgörü</b> ile örnek olmuştur. Mekke'nin fethinde “<b>Bugün size kınama yoktur, gidebilirsiniz</b>” diyerek düşmanlarını affetmiştir.","Komşu hakkına, yetime, kadına ve hayvana değer verdi; sözüyle ve yaşantısıyla uyumlu davrandı."],k:"Af, adalet ve merhamet.",g:()=>Vtablo({t:"Örnek ahlak",lw:76,h:["Davranış"],r:[["Doğruluk","El-Emin"],["Af","Mekke'nin fethi"],["Adalet","Herkese eşit"]]})},
 {b:"Veda Hutbesi",m:["<b>Veda Hutbesi (632, Arafat)</b>: Can ve mal dokunulmazdır, <b>faiz yasaklıdır</b>, Arap'ın Arap olmayana üstünlüğü yoktur; üstünlük <b>takvada</b> (Allah'a saygıda) dır; kadınlara iyi davranın.","Hutbe, evrensel insan hakları ve eşitlik ilkelerini vurgular."],k:"Veda Hutbesi: eşitlik, can-mal dokunulmazlığı.",g:()=>Vzincir({t:"Veda Hutbesi",a:[["Can ve mal dokunulmaz","var(--su)"],["Irk üstünlüğü yok","var(--yes)"],["Kadına iyi davran","var(--isaret)"]]})}],
 d:[{t:"sirala",ad:"Hayatından kronoloji",g:"Olayları eskiden yeniye sırala.",adim:["Doğum (570)","İlk vahiy (610)","Hicret (622)","Mekke'nin fethi (630)","Vefat (632)"],w:"570 → 610 → 622 → 630 → 632."}],
 o:[
  Q("Hz. Muhammed'e ilk vahiy nerede gelmiştir?",["Hira Mağarası","Safa Tepesi","Kâbe","Medine"],"610."),
  Q("Hicret hangi şehre yapılmıştır?",["Medine","Taif","Şam","Kudüs"],"622'de Mekke'den Medine'ye."),
  Q("Hz. Muhammed'in gençliğinde kendisine verilen lakap hangisidir?",["El-Emin","El-Faruk","Es-Sıddık","Zünnureyn"],"Güvenilir."),
  Q("Mekke'nin fethinde Hz. Muhammed'in tutumu nasıl olmuştur?",["Düşmanlarını affetmiştir","İntikam almıştır","Şehri yağmalamıştır","Cezalandırmıştır"],"Af."),
  Q("Veda Hutbesi'nde aşağıdakilerden hangisi vurgulanmıştır?",["İnsanlar arasında üstünlük takvadadır","Irk üstünlüğü","Faiz serbesttir","Can ve mal değersizdir"],"Eşitlik."),
  Q("Hz. Muhammed'in vefat ettiği yıl hangisidir?",["632","610","622","630"],"632.")]}
]);
REG(8,5,0,[
{id:"D5",ad:"Kur'an-ı Kerim ve Yorumu",ac:"DKAB.8.5: Kur'an'ın indirilişini, anlaşılması ve yorumunu açıklar.",b:"pey",
 k:[
 {b:"Kur'an'ın indirilişi",m:["Kur'an-ı Kerim, <b>23 yıl</b> içinde, ihtiyaçlara göre <b>parça parça</b> indirilmiştir. İlk ayetler Hira Mağarası'nda: <b>“Oku!”</b> (Alak Suresi). Toplam <b>114 sure</b> vardır.","Vahiy kâtipleri tarafından yazıldı. <b>Hz. Ebubekir döneminde</b> toplandı; <b>Hz. Osman döneminde</b> çoğaltılıp bölgelere gönderildi."],k:"23 yıl, 114 sure.",g:()=>Vtablo({t:"Kur'an",lw:80,h:["Bilgi"],r:[["İndirilme süresi","23 yıl"],["Sure sayısı","114"],["İlk inen","Alak Suresi"]]})},
 {b:"Anlama ve yorum",m:["Kur'an'ı anlamak için <b>tefsir</b> (ayetleri açıklama) ve <b>meal</b> (anlam çevirisi) kullanılır. Doğru anlam için ayetin <b>indiği şartlar</b>, bağlamı ve bütünlüğü bilinmelidir.","Ayet tek başına alınarak yanlış yorumlanabilir; bu yüzden <b>bilgili kaynaklara</b> başvurmak gerekir."],k:"Doğru anlama için bağlam gerekir.",g:()=>Vzincir({t:"Anlama",a:[["Ayet","var(--su)"],["Bağlam ve tefsir","var(--yes)"],["Doğru anlama","var(--isaret)"]]})},
 {b:"Kur'an'ın mesajı",m:["Kur'an; <b>inanç, ibadet, ahlak ve hukuk</b> konularında rehberdir. Adalet, doğruluk, iyilik, merhamet, bilgi edinme ve düşünmeyi öğütler.","<b>Kur'an okurken:</b> Güzel okumak (tecvid), anlamaya çalışmak ve hayatta uygulamak esastır."],k:"Oku, anla, yaşa.",g:()=>Vzincir({t:"Üç adım",a:[["Oku","var(--su)"],["Anla","var(--yes)"],["Yaşa","var(--isaret)"]]})}],
 d:[{t:"esle",ad:"Kavram – anlam",g:"Kavramı anlamıyla eşleştir.",cift:[["Tefsir","Ayetleri açıklama ilmi"],["Meal","Kur'an'ın anlam çevirisi"],["Vahiy","Allah'tan peygambere gelen ilahî mesaj"],["Mushaf","Kur'an'ın yazılı nüshası"]],w:"Kur'an'ı anlamak için doğru kaynak gerekir."}],
 o:[
  Q("Kur'an-ı Kerim kaç yılda indirilmiştir?",["23","10","40","63"],"23 yıl."),
  Q("Kur'an'ın ayetlerini açıklayan ilme ne ad verilir?",["Tefsir","Meal","Hadis","Fıkıh"],"Tefsir ayetleri açıklar."),
  Q("Aşağıdakilerden hangisi Kur'an'ı doğru anlamak için gerekli değildir?",["Ayeti bağlamından koparmak","Bağlamı bilmek","Güvenilir kaynak kullanmak","Bütünlüğe bakmak"],"Bağlamdan koparmak yanlış anlamaya yol açar."),
  Q("Kur'an'daki sure sayısı kaçtır?",["114","99","30","6"],"114 sure."),
  Q("İlk inen ayetlerin başında hangi emir vardır?",["Oku","Namaz kıl","Zekât ver","Hicret et"],"“İkra” (Oku)."),
  Q("Kur'an'ın çoğaltılıp bölgelere gönderilmesi hangi halife döneminde yapılmıştır?",["Hz. Osman","Hz. Ömer","Hz. Ali","Hz. Ebubekir"],"Hz. Osman döneminde mushaflar çoğaltıldı.")]}
]);
