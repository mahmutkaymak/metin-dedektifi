/* Coğrafya Dedektifi · animasyonlu anlatım (Başlat → izle + sesli anlatım → 2 soru). Videolar: video/*.mp4 */
const VID=[
{
"id": "kivrim-daglari",
"kaz": "10.3.1",
"b": "Animasyon: Kıvrım dağlarının oluşumu",
"m": "Denizde biriken yatay tabakalar, iki levhanın birbirine yaklaşmasıyla sıkışır ve kıvrılır. Kıvrılan tabakalar yükselerek kıvrım dağlarını (Alpler, Himalayalar, Toroslar) oluşturur.",
"k": "Yaklaşan levhalar → sıkışma → kıvrım dağı.",
"steps": [
[
0,
3.5,
"Denizde biriken tortul tabakalar yatay ve düzgündür."
],
[
3.5,
6.0,
"İki kıta levhası birbirine doğru yaklaşır."
],
[
6.0,
11.0,
"Sıkışan tabakalar kıvrılarak yükselir."
],
[
11.0,
15.5,
"Kıvrım dağları oluşur: Alpler, Himalayalar, Toroslar."
]
],
"q": [
{
"q": "Kıvrım dağları nasıl oluşur?",
"o": [
"Yatay tabakalar levhaların yaklaşmasıyla sıkışıp kıvrılır",
"Magma yüzeye çıkarak",
"Rüzgâr kum biriktirerek",
"Akarsu tabanı aşındırarak"
],
"w": "Levhalar yaklaşınca tabakalar sıkışır, kıvrılır ve yükselir."
},
{
"q": "Videodaki levha sınırı türü hangisidir?",
"o": [
"Yaklaşan (çarpışan) sınır",
"Uzaklaşan sınır",
"Yanal sınır",
"Hiçbiri"
],
"w": "Levhalar birbirine doğru hareket etmektedir."
}
]
},
{
"id": "volkan",
"kaz": "10.3.1",
"b": "Animasyon: Volkanın püskürmesi",
"m": "Magma odasında gaz basıncı artınca magma bacadan yükselir. Püskürmeyle lav, kül ve gaz yüzeye atılır; soğuyan lav ve küller birikerek koniyi büyütür.",
"k": "Gaz basıncı artar → püskürme → koni büyür.",
"steps": [
[
0,
3.0,
"Magma odasında gaz basıncı artar."
],
[
3.0,
5.5,
"Magma, bacadan yukarı doğru yükselir."
],
[
5.5,
12.0,
"Püskürme: lav, kül ve gaz yüzeye atılır."
],
[
12.0,
17.5,
"Soğuyan lav ve küller birikerek koniyi büyütür."
]
],
"q": [
{
"q": "Püskürmeden önce magma odasında hangisi artar?",
"o": [
"Gaz basıncı",
"Su miktarı",
"Rüzgâr hızı",
"Kayaç yaşı"
],
"w": "Basınç yükselince magma bacadan yukarı itilir."
},
{
"q": "Volkan konisi nasıl büyür?",
"o": [
"Soğuyan lav ve küller birikerek",
"Rüzgârın kum taşımasıyla",
"Kayaların çözünmesiyle",
"Levhaların uzaklaşmasıyla"
],
"w": "Her püskürmede biriken lav ve kül koniyi yükseltir."
}
]
},
{
"id": "falez",
"kaz": "10.3.3",
"b": "Animasyon: Falez ve aşınım platformu",
"m": "Dalgalar falezin tabanını sürekli oyarak çentik açar. Üstte kalan kaya dengesini yitirip çöker; falez geri çekilir, önünde aşınım platformu kalır.",
"k": "Dalga aşındırır → çentik → çökme → platform.",
"steps": [
[
0,
4.0,
"Dalgalar falezin dibine sürekli çarpar."
],
[
4.0,
8.2,
"Kayanın tabanı oyularak çentik açılır."
],
[
8.2,
12.0,
"Üstte kalan kaya kütlesi dengesini yitirip çöker."
],
[
12.0,
17.5,
"Falez geri çekilir; önünde aşınım platformu kalır."
]
],
"q": [
{
"q": "Falezin dibinde çentik neden açılır?",
"o": [
"Dalgalar tabanı sürekli oyar",
"Rüzgâr kum taşır",
"Buzul ilerler",
"Yağmur kayayı çözer"
],
"w": "Dalga aşındırması kıyıdaki en önemli aşındırma etkenidir."
},
{
"q": "Falez geri çekilince önünde ne kalır?",
"o": [
"Aşınım platformu",
"Delta",
"Kıyı oku",
"Lagün"
],
"w": "Geri çekilen falezin önünde düz bir platform oluşur."
}
]
},
{
"id": "levha-hareketleri",
"kaz": "10.3.1",
"b": "Animasyon: Levha sınırları ve hareketleri",
"m": "Levhalar üç farklı şekilde hareket eder: uzaklaşır (yeni kabuk oluşur), yaklaşır (dalma-batma, dağ ve volkan) ya da yan yana kayar (fay).",
"k": "Uzaklaşan: yeni kabuk. Yaklaşan: dalma-batma. Yanal: fay.",
"steps": [
[
0,
6.8,
"Ayrılan levhalar: magma yükselir, yeni okyanus kabuğu oluşur."
],
[
6.8,
13.6,
"Çarpışan levhalar: yoğun okyanus levhası kıtanın altına dalar."
],
[
13.6,
20.9,
"Yanal hareket: levhalar yan yana, zıt yönlerde kayar."
]
],
"q": [
{
"q": "Okyanus ortası sırtta ne oluşur?",
"o": [
"Yeni okyanus kabuğu",
"Kıvrım dağı",
"Delta",
"Falez"
],
"w": "Levhalar uzaklaşırken magma yükselir ve yeni kabuk yapar."
},
{
"q": "Yanal hareket eden levhaların sınırında ne oluşur?",
"o": [
"Doğrultu atımlı fay",
"Okyanus ortası sırt",
"Dalma-batma zonu",
"Rift vadisi"
],
"w": "Levhalar yan yana zıt yönde kayınca fay oluşur (Kuzey Anadolu Fayı gibi)."
}
]
},
{
"id": "menderes",
"kaz": "10.3.3",
"b": "Animasyon: Menderes ve menderes gölü",
"m": "Akarsuyun dış kıyısı aşınır, iç kıyısında alüvyon birikir; kıvrımlar büyür. Nehir boynu kesince terk edilen kol menderes gölü olur.",
"k": "Dış kıyı aşınır, iç kıyı birikir; boyun kesilince göl kalır.",
"steps": [
[
0,
4.0,
"Eğimin azaldığı ovada nehir kıvrılarak akmaya başlar."
],
[
4.0,
9.0,
"Dış kıyı aşınır, iç kıyıda alüvyon birikir."
],
[
9.0,
13.0,
"Kıvrımlar büyür, menderesin boynu daralır."
],
[
13.0,
19.5,
"Nehir boynu keser; terk edilen kol menderes gölü olur."
]
],
"q": [
{
"q": "Menderesin dış kıyısında ne olur?",
"o": [
"Aşınma",
"Alüvyon birikmesi",
"Kum tepesi oluşması",
"Don olayı"
],
"w": "Akıntı dış kıyıda hızlıdır, bu yüzden dış kıyı aşınır."
},
{
"q": "Menderes gölü nasıl oluşur?",
"o": [
"Nehir boynu keser, terk edilen kol gölleşir",
"Buzul erir",
"Dolin çöker",
"Dalga kıyıyı oyar"
],
"w": "Terk edilen kıvrım su tutarak menderes gölüne dönüşür."
}
]
},
{
"id": "delta",
"kaz": "10.3.3",
"b": "Animasyon: Delta oluşumu",
"m": "Akarsu denize ulaşınca hızı kesilir ve taşıdığı alüvyon çöker. Birikim, kollara ayrılan akarsuyla yelpaze biçimli bir ova (delta) oluşturur. Dalga ve gelgit zayıf olmalıdır.",
"k": "Hız kesilir → alüvyon çöker → yelpaze biçimli delta.",
"steps": [
[
0,
4.5,
"Akarsu denize ulaşınca hızı kesilir, taşıdığı alüvyon çökelir."
],
[
4.5,
9.5,
"Çökelen alüvyon birikerek denize doğru ilerleyen bir ova oluşturur."
],
[
9.5,
14.0,
"Akarsu kollara ayrılır; kollar yeni alüvyon taşıyıp ovayı genişletir."
],
[
14.0,
18.5,
"Yelpaze biçimli alüvyon ovası: delta. Dalga ve gelgit zayıf olmalı."
]
],
"q": [
{
"q": "Delta hangi durumda oluşur?",
"o": [
"Akarsu denize ulaşınca hızı kesilir ve alüvyon çöker",
"Akarsu çok hızlanır",
"Dalgalar çok güçlüdür",
"Rüzgâr kum taşır"
],
"w": "Güçlü dalga ve gelgit olsaydı alüvyonu dağıtırdı."
},
{
"q": "Deltanın biçimi nasıldır?",
"o": [
"Yelpaze",
"Çanak",
"Hilal",
"Piramit"
],
"w": "Kollara ayrılan akarsu malzemeyi yelpaze biçiminde yayar."
}
]
},
{
"id": "buzul-vadisi",
"kaz": "10.3.3",
"b": "Animasyon: Buzul vadisi, sirk ve karlıng",
"m": "Akarsu vadisi V biçimlidir. Buzul vadiyi tabandan ve yanlardan aşındırarak U biçimine sokar. Zirvelerde oluşan sirkler zirveyi sivriltir (karlıng); buz erince sirk gölü ve moren kalır.",
"k": "V vadi → buzul → U vadi; zirvede sirk ve karlıng.",
"steps": [
[
0,
4.5,
"Akarsu vadisi dar ve V biçimlidir; yüksek yerlerde kar birikir."
],
[
4.5,
9.5,
"Kar sıkışıp buza dönüşür; buzul vadiyi doldurup yavaşça aşağı akar."
],
[
9.5,
14.0,
"Buzul vadiyi yanlardan ve tabandan aşındırarak genişletir."
],
[
14.0,
19.0,
"Buz eriyince geniş tabanlı, dik yamaçlı U biçimli vadi ve moren kalır."
],
[
19.0,
24.0,
"Zirvede buz, kayayı kopararak sirk denen çanak biçimli çukurlar oyar."
],
[
24.0,
28.5,
"Sirkler zirveyi sivriltir: karlıng (boynuz). Buz erince sirk gölü kalır."
]
],
"q": [
{
"q": "Buzul vadisi hangi biçimdedir?",
"o": [
"U",
"V",
"Z",
"W"
],
"w": "Buzul vadiyi tabandan ve yanlardan aşındırdığı için U biçimli olur."
},
{
"q": "Zirvede buzun oyduğu çanak biçimli çukura ne denir?",
"o": [
"Sirk",
"Dolin",
"Lapya",
"Moren"
],
"w": "Sirkler zirveyi sivriltir; karlıng (boynuz) böyle oluşur."
}
]
},
{
"id": "karst",
"kaz": "10.3.2",
"b": "Animasyon: Karstlaşma",
"m": "Yağmur suyu havadaki karbondioksiti alarak hafif asitli olur ve kireçtaşını çözer. Yüzeyde lapya, dolin ve düden; yer altında mağara, sarkıt ve dikit oluşur.",
"k": "Kireçtaşı + asitli su → çözünme → karst şekilleri.",
"steps": [
[
0,
5.5,
"Yağmur suyu havadaki karbondioksiti alır; hafif asitli su kireçtaşı çatlaklarına sızar."
],
[
5.5,
11.0,
"Su kireçtaşını çözer: yüzeyde lapya, dolin ve düden oluşur."
],
[
11.0,
16.5,
"Yer altında çözünme boşlukları büyüyerek mağaraya dönüşür."
],
[
16.5,
22.5,
"Damlayan sudan sarkıt ve dikit oluşur; ikisi birleşince sütun olur."
]
],
"q": [
{
"q": "Karstlaşma hangi kayaçta görülür?",
"o": [
"Kireçtaşı",
"Granit",
"Bazalt",
"Kumtaşı"
],
"w": "Kireçtaşı, asitli suda çözünebilen bir kayaçtır."
},
{
"q": "Sarkıt ile dikit birleşince ne oluşur?",
"o": [
"Sütun",
"Dolin",
"Lapya",
"Düden"
],
"w": "Damlayan suyun bıraktığı kireç tavandan ve tabandan büyüyerek birleşir."
}
]
},
{
"id": "deprem-tsunami",
"kaz": "10.3.1",
"b": "Animasyon: Deprem dalgaları ve tsunami",
"m": "Fay hattında biriken gerilim boşalınca odakta kırılma olur. Odağın yeryüzündeki izdüşümü episantrdır. P dalgaları hızlı, S dalgaları yavaş ve daha yıkıcıdır. Deniz tabanındaki deprem tsunami yaratabilir.",
"k": "Odak (hiposantr) → episantr; P hızlı, S yıkıcı.",
"steps": [
[
0,
5.0,
"Fay hattında biriken gerilim aniden boşalır; kırılma noktası odaktır (hiposantr)."
],
[
5.0,
10.0,
"Odağın tam üstündeki yüzey noktası merkez üssüdür (episantr)."
],
[
10.0,
15.5,
"P dalgaları (öncü) hızlıdır; S dalgaları (ikincil) daha yavaş ve yıkıcıdır."
],
[
15.5,
20.5,
"Deniz tabanında olursa su kütlesi oynar ve tsunami dalgaları oluşur."
]
],
"q": [
{
"q": "Depremin yeryüzündeki ilk etki noktası neresidir?",
"o": [
"Episantr (dış merkez)",
"Hiposantr (odak)",
"Fay hattı",
"Manto"
],
"w": "Odağın tam üstündeki yüzey noktası episantrdır."
},
{
"q": "Hangi dalga daha hızlıdır?",
"o": [
"P dalgası",
"S dalgası",
"İkisi aynı",
"Hiçbiri"
],
"w": "P dalgası öncüdür; S dalgası daha yavaştır ama daha yıkıcıdır."
}
]
},
{
"id": "ruzgar",
"kaz": "10.3.3",
"b": "Animasyon: Rüzgâr aşınımı ve birikimi",
"m": "Rüzgârın taşıdığı kum kayanın tabanını aşındırır; üstü geniş, sapı ince mantar kaya oluşur. Rüzgârın hızı kesilince kum birikir ve barkan (kum tepesi) oluşur.",
"k": "Rüzgâr + kum: mantar kaya (aşınım), barkan (birikim).",
"steps": [
[
0,
5.5,
"Çölde rüzgâr kum taşır; kayaya çarpan kum en çok tabanı aşındırır."
],
[
5.5,
11.0,
"Kaya tabandan oyulur: üstü geniş, sapı ince mantar kaya oluşur."
],
[
11.0,
16.0,
"Rüzgârın hızı kesilince kum çöker; engelin gerisinde kum birikir."
],
[
16.0,
21.5,
"Birikme sürer: yarım ay biçimli barkan (kum tepesi) rüzgârla ilerler."
]
],
"q": [
{
"q": "Mantar kayada en çok aşınan bölüm hangisidir?",
"o": [
"Taban",
"Tepe",
"Orta kısım",
"Hepsi eşit"
],
"w": "Zıplayan kum taneleri en çok yere yakın kısma çarpar."
},
{
"q": "Barkanın rüzgâr altı yamacı nasıldır?",
"o": [
"Dik",
"Yumuşak",
"Düz",
"Çukur"
],
"w": "Kum rüzgâr üstünden taşınır, rüzgâr altında dik yamaç oluşturur."
}
]
},
{
"id": "sera-etkisi",
"kaz": "9.3.2",
"b": "Animasyon: Sera etkisi",
"m": "Güneş ışınları yeryüzünü ısıtır. Yeryüzü ısıyı uzun dalga ışınımla geri verir; sera gazları bir kısmını tutar. Gazlar artınca sıcaklık yükselir ve buzullar erir.",
"k": "Sera gazı artar → daha çok ısı tutulur → küresel ısınma.",
"steps": [
[
0,
5.5,
"Güneş ışınları atmosferi geçer ve yeryüzünü ısıtır."
],
[
5.5,
11.0,
"Yeryüzü ısıyı uzun dalga (kızılötesi) ışınım olarak geri verir."
],
[
11.0,
16.5,
"Sera gazları ısının bir kısmını tutar: doğal sera etkisi."
],
[
16.5,
22.5,
"Sera gazları artınca daha fazla ısı tutulur: küresel ısınma, buzullar erir."
]
],
"q": [
{
"q": "Yeryüzü ısıyı hangi tür ışınımla geri verir?",
"o": [
"Uzun dalga (kızılötesi)",
"Kısa dalga (görünür ışık)",
"Rüzgâr",
"Yağış"
],
"w": "Güneşten gelen kısa dalga, yeryüzünden uzun dalga olarak döner."
},
{
"q": "Sera gazları artarsa ne olur?",
"o": [
"Daha fazla ısı tutulur, sıcaklık artar",
"Sıcaklık düşer",
"Hiçbir şey değişmez",
"Işık artar"
],
"w": "Tutulan ısı arttıkça küresel ısınma ve buzul erimesi görülür."
}
]
},
{
"id": "kiyi-oku-tombolo",
"kaz": "10.3.3",
"b": "Animasyon: Kıyı oku, lagün ve tombolo",
"m": "Eğik dalgaların oluşturduğu kıyı akıntısı malzemeyi taşır; çıkıntıda hız kesilince kıyı oku uzar. Ok körfezi kapatırsa lagün kalır; ada ile kıyıyı kum şeridi birleştirirse tombolo olur.",
"k": "Kıyı akıntısı → kıyı oku → lagün; ada + şerit = tombolo.",
"steps": [
[
0,
5.0,
"Kıyıya eğik gelen dalgalar, kum ve çakılı kıyı boyunca taşır (kıyı akıntısı)."
],
[
5.0,
11.0,
"Akıntı yavaşlayınca malzeme çöker: kıyı oku uzar."
],
[
11.0,
16.0,
"Ok uzayıp körfezi kapatırsa kıyı gerisinde lagün (set gölü) kalır."
],
[
16.0,
21.5,
"Ada ile kıyı kum şeridiyle birleşirse tombolo oluşur."
]
],
"q": [
{
"q": "Kıyı oku nasıl oluşur?",
"o": [
"Kıyı akıntısıyla taşınan malzeme çıkıntıda çöker",
"Buzul çekilerek",
"Rüzgâr kum biriktirerek",
"Akarsu malzeme bırakarak"
],
"w": "Akıntının hızı kesilince taşıdığı kum ve çakıl birikir."
},
{
"q": "Ada ile kıyıyı birleştiren kum şeridine ne denir?",
"o": [
"Tombolo",
"Lagün",
"Delta",
"Falez"
],
"w": "Tombolo, adayı kıyıya bağlayan kum şeridi demektir."
}
]
},
{
"id": "yagis-turleri",
"kaz": "9.3.1",
"b": "Animasyon: Yağış türleri",
"m": "Konvektifte ısınan hava yükselip soğur ve sağanak yağar. Yamaç yağışında nemli hava dağa çarpıp yükselir. Cephe yağışında sıcak hava, soğuk havanın üstüne çıkarak yağış bırakır.",
"k": "Yağışın ortak nedeni: nemli havanın yükselip soğuması.",
"steps": [
[
0,
9.0,
"Konvektif (yükselim) yağışı: ısınan hava yükselir, soğur, bulut ve sağanak oluşur."
],
[
9.0,
18.0,
"Yamaç (orografik) yağışı: nemli hava dağa çarpıp yükselir; rüzgâr üstü yamaç yağış alır."
],
[
18.0,
27.5,
"Cephe yağışı: sıcak ve soğuk hava kütleleri karşılaşınca sıcak hava yükselir, yağış olur."
]
],
"q": [
{
"q": "Isınan havanın yükselip sağanak bırakmasına ne denir?",
"o": [
"Konvektif yağış",
"Yamaç yağışı",
"Cephe yağışı",
"Kar yağışı"
],
"w": "Zeminin ısınmasıyla yükselen hava soğur, bulut ve sağanak oluşur."
},
{
"q": "Dağın rüzgâr altı yamacı neden kurak kalır?",
"o": [
"Hava nemini rüzgâr üstü yamaçta bırakmıştır",
"Deniz uzaktır",
"Dağ çok sıcaktır",
"Orada rüzgâr hiç esmez"
],
"w": "Buna yağmur gölgesi denir."
}
]
},
{
"id": "don-cozulme",
"kaz": "10.3.2",
"b": "Animasyon: Don olayı ve fiziksel ayrışma",
"m": "Gündüz suyun çatlağa sızdığı, gece donduğu yerlerde buz hacmi artarak çatlağı genişletir. Don-çözülme döngüsü tekrarlanınca kaya parçalanır; bu fiziksel ayrışmadır.",
"k": "Don-çözülme döngüsü kayayı fiziksel olarak parçalar.",
"steps": [
[
0,
5.0,
"Gündüz sıcaklık sıfırın üstünde: kar ve yağmur suyu kayanın çatlağına sızar."
],
[
5.0,
10.0,
"Gece sıcaklık sıfırın altına düşer: su donar, hacmi artar ve çatlağı genişletir."
],
[
10.0,
16.0,
"Gündüz buz erir, gece yeniden donar. Bu döngü (don-çözülme) çatlağı büyütür."
],
[
16.0,
21.5,
"Kaya parçalara ayrılır; parçalar yamaçta birikir (kırıntı yığını). Bu fiziksel ayrışmadır."
]
],
"q": [
{
"q": "Su donunca çatlakta ne olur?",
"o": [
"Hacmi artar ve çatlağı genişletir",
"Hacmi azalır",
"Kayayı kimyasal olarak çözer",
"Hiçbir şey olmaz"
],
"w": "Buz, suya göre yaklaşık yüzde 9 daha fazla yer kaplar."
},
{
"q": "Bu olay hangi ayrışma türüdür?",
"o": [
"Fiziksel",
"Kimyasal",
"Biyolojik",
"Hiçbiri"
],
"w": "Kayanın yapısı değişmez, yalnız parçalanır."
}
]
},
{
"id": "izohips",
"kaz": "9.2.1",
"b": "Animasyon: İzohips (eş yükselti) eğrileri",
"m": "Aynı yükseltideki noktaları birleştiren eğrilere izohips denir. Tepeyi belli aralıklarla yatay kesen düzlemlerin planda çizilmesiyle oluşur. Eğriler sıklaşırsa eğim dik, seyrekleşirse eğim hafiftir.",
"k": "Sık izohips → dik eğim. Seyrek izohips → hafif eğim.",
"steps": [
[
0,
4.5,
"Tepeyi belirli aralıklarla yatay düzlemlerle kestiğimizi düşünelim."
],
[
4.5,
12.0,
"Aynı yükseltideki noktaları birleştiren eğriler izohipstir (eş yükselti eğrisi)."
],
[
12.0,
17.5,
"İzohipsler sıklaştıkça yamaç diktir; seyrekleştikçe eğim azalır."
],
[
17.5,
22.5,
"Eğri üzerindeki rakam yüksekliği gösterir; en içteki halka zirvedir."
]
],
"q": [
{
"q": "Eş yükselti eğrilerinin sıklaştığı yerde eğim nasıldır?",
"o": [
"Dik",
"Hafif",
"Düz",
"Eğimsiz"
],
"w": "İzohipsler arası mesafe azaldıkça yükselti kısa mesafede çok değişir, eğim artar."
},
{
"q": "İzohips nedir?",
"o": [
"Aynı yükseltideki noktaları birleştiren eğri",
"Aynı sıcaklıktaki noktaları birleştiren eğri",
"Aynı basınçtaki noktaları birleştiren eğri",
"Aynı yağıştaki noktaları birleştiren eğri"
],
"w": "İzohips, haritada yükseltiyi gösteren eş yükselti eğrisidir."
}
]
},
{
"id": "yerel-saat",
"kaz": "9.2.2",
"b": "Animasyon: Yerel saat ve boylam farkı",
"m": "Dünya batıdan doğuya döndüğü için doğudaki yerlere Güneş daha erken doğar; doğudaki yerin saati ileridir. Her boylam derecesi 4 dakikalık, 15 derecelik boylam farkı 1 saatlik yerel saat farkı yaratır.",
"k": "1° boylam = 4 dakika. 15° boylam = 1 saat. Doğu ileridir.",
"steps": [
[
0,
5.5,
"Dünya batıdan doğuya döner; Güneş'in tam tepede olduğu meridyende yerel saat 12.00'dir."
],
[
5.5,
11.5,
"Dünya 24 saatte 360° döner: her 15° boylam 1 saatlik yerel saat farkı yaratır."
],
[
11.5,
17.5,
"Doğuya gidildikçe saat ileri, batıya gidildikçe geri olur."
],
[
17.5,
24.5,
"Türkiye 45° doğu meridyeninin saatini kullanır: Greenwich'ten 3 saat ileridir."
]
],
"q": [
{
"q": "Boylam 1° arttığında yerel saat farkı kaç dakikadır?",
"o": [
"4 dakika",
"1 dakika",
"15 dakika",
"60 dakika"
],
"w": "Dünya 24 saatte 360° döner; 24×60/360 = 4 dakika."
},
{
"q": "Greenwich'te saat 12.00 iken 30° doğudaki yerde saat kaçtır?",
"o": [
"14.00",
"10.00",
"13.00",
"12.30"
],
"w": "30° boylam farkı 2 saat eder ve doğu ileridir."
}
]
},
{
"id": "mevsimler",
"kaz": "9.3.2",
"b": "Animasyon: Mevsimlerin oluşumu",
"m": "Dünya'nın dönüş ekseni yörünge düzlemine eğiktir (23° 27′) ve eksen eğikliği Güneş etrafında dolanırken yönünü korur. Bu yüzden yarım kürelere gelen ışın açısı ve gün süresi yıl boyunca değişir; mevsimler oluşur.",
"k": "Eksen eğikliği + yörüngede dolanma = mevsimler.",
"steps": [
[
0,
6.5,
"Dünya, Güneş çevresinde dolanırken ekseni 23° 27′ eğik ve yönü sabit kalır."
],
[
6.5,
13.0,
"21 Haziran: Kuzey Yarım Küre Güneş'e dönüktür, ışınlar dik gelir; yaz başlar."
],
[
13.0,
19.5,
"21 Aralık: Güney Yarım Küre Güneş'e dönüktür; Kuzey'de kış başlar."
],
[
19.5,
26.5,
"21 Mart ve 23 Eylül: Güneş ışınları Ekvator'a diktir; gece ile gündüz eşittir."
]
],
"q": [
{
"q": "Mevsimlerin oluşmasının temel nedeni nedir?",
"o": [
"Dünya'nın eksen eğikliği ve Güneş etrafında dolanması",
"Dünya'nın Güneş'e uzaklığının değişmesi",
"Dünya'nın kendi ekseni etrafında dönmesi",
"Ay'ın çekim etkisi"
],
"w": "Mevsimler eksen eğikliğinin sonucudur; uzaklık farkı asıl neden değildir."
},
{
"q": "Kuzey Yarım Küre'de yaz mevsiminde Güneş ışınları nasıl gelir?",
"o": [
"Dike yakın açıyla, gündüz uzundur",
"Eğik açıyla, gündüz kısadır",
"Hiç gelmez",
"Gece-gündüz eşittir"
],
"w": "Işınlar dike yakın geldiğinde birim alana düşen ısı artar ve gündüz uzar."
}
]
},
{
"id": "nufus-piramidi",
"kaz": "9.4.3",
"b": "Animasyon: Nüfus piramidi ve gelişmişlik evreleri",
"m": "Nüfus piramidi, nüfusun yaş ve cinsiyete göre dağılımını gösterir. Doğum ve ölüm hızı değiştikçe piramit biçimi de değişir: geniş tabanlı genç nüfustan, dar tabanlı yaşlı nüfusa doğru evrim yaşanır.",
"k": "Geniş taban: genç nüfus. Dar taban, geniş orta-üst: yaşlı nüfus.",
"steps": [
[
0,
6.5,
"1. aşama: doğum ve ölüm hızı yüksektir; taban geniş, piramit sivridir."
],
[
6.5,
13.0,
"2. aşama: ölümler azalır, doğumlar yüksek kalır; nüfus hızla artar."
],
[
13.0,
19.5,
"3. aşama: doğum hızı da düşer; taban daralır, artış yavaşlar."
],
[
19.5,
27.0,
"4. aşama: doğum ve ölüm düşüktür; nüfus yaşlanır, piramit sütuna benzer."
]
],
"q": [
{
"q": "Tabanı geniş, üstü sivri piramit neyi gösterir?",
"o": [
"Doğum hızı yüksek, genç nüfus",
"Yaşlı nüfus oranı yüksek",
"Ölüm hızı çok düşük",
"Nüfus azalıyor"
],
"w": "Geniş taban, çocuk nüfusunun çok olduğunu gösterir."
},
{
"q": "Doğum hızı düşüp yaşam süresi uzarsa piramit nasıl değişir?",
"o": [
"Taban daralır, üst kısımlar genişler",
"Taban daha da genişler",
"Hiç değişmez",
"Piramit ters döner"
],
"w": "Yaşlı nüfus arttıkça piramit urna (sütun) biçimine yaklaşır."
}
]
},
{
"id": "heyelan-sel-cig",
"kaz": "9.6.1",
"b": "Animasyon: Heyelan, sel ve çığ",
"m": "Heyelan: yağışla suya doymuş, eğimli ve bitki örtüsü zayıf yamaçta toprak kayar. Sel: kısa sürede çok yağış akarsu yatağını aşar. Çığ: dik yamaçta biriken kar kütlesi dengesini yitirip hızla kayar.",
"k": "Heyelan = toprak, sel = su, çığ = kar kütlesi.",
"steps": [
[
0,
9.0,
"Heyelan: yağışla suya doymuş, eğimli ve bitki örtüsü zayıf yamaçta toprak kayar."
],
[
9.0,
18.0,
"Sel: kısa sürede çok yağış, akarsu yatağına sığmaz ve taşkın alanını basar."
],
[
18.0,
28.5,
"Çığ: dik yamaçta biriken kar kütlesi dengesini yitirip hızla aşağı kayar."
]
],
"q": [
{
"q": "Heyelan için hangi koşul uygundur?",
"o": [
"Eğimli yamaç, aşırı yağış ve zayıf bitki örtüsü",
"Düz ova ve kurak iklim",
"Yoğun orman ve hafif eğim",
"Çöl ortamı"
],
"w": "Su, toprağı ağırlaştırıp kayma yüzeyini yağlar; bitki kökleri tutmazsa kütle kayar."
},
{
"q": "Dik yamaçta biriken kar kütlesinin kayması hangi afettir?",
"o": [
"Çığ",
"Sel",
"Heyelan",
"Kuraklık"
],
"w": "Çığ, kar kütlesinin dengesini yitirip aşağı akmasıdır."
}
]
},
{
"id": "afet-yonetimi",
"kaz": "9.6.3",
"b": "Animasyon: Bütünleşik afet yönetimi döngüsü",
"m": "Afet yönetimi dört aşamalı döngüdür: zarar azaltma, hazırlık, müdahale, iyileştirme. İlk ikisi afetten önce, müdahale afet sırasında, iyileştirme afetten sonra yapılır.",
"k": "Zarar azaltma → Hazırlık → Müdahale → İyileştirme.",
"steps": [
[
0,
7.0,
"Zarar azaltma (önlem): afet olmadan önce risk analizi, imar planı ve dayanıklı yapı."
],
[
7.0,
14.0,
"Hazırlık: acil durum planı, tatbikat, afet çantası ve toplanma alanları."
],
[
14.0,
21.0,
"Müdahale: arama-kurtarma, ilk yardım ve barınma afet sırasında ve hemen sonrasında yapılır."
],
[
21.0,
28.5,
"İyileştirme: yaralar sarılır, yapılar onarılır; süreç yeniden risk analiziyle başlar."
]
],
"q": [
{
"q": "Afet olmadan önce yapılan çalışmalar hangi aşamadadır?",
"o": [
"Zarar azaltma ve hazırlık",
"Müdahale",
"İyileştirme",
"Yeniden inşa"
],
"w": "Risk analizi, imar ve eğitim afetten önce yapılır."
},
{
"q": "Arama-kurtarma ve ilk yardım hangi aşamadır?",
"o": [
"Müdahale",
"Zarar azaltma",
"Hazırlık",
"İyileştirme"
],
"w": "Müdahale, afet sırasında ve hemen sonrasında yürütülür."
}
]
},
{
"id": "su-dongusu",
"kaz": "11.3.1",
"b": "Animasyon: Su döngüsü",
"m": "Güneş ısısıyla su buharlaşır, yükselen buhar yoğunlaşıp bulut olur, bulutlardan yağış düşer. Yağışın bir kısmı akışa geçer, bir kısmı sızarak yer altı suyuna karışır; sular denize ulaşır ve döngü sürer.",
"k": "Buharlaşma → yoğunlaşma → yağış → akış/sızma → deniz.",
"steps": [
[
0,
6.5,
"Güneş ısısıyla deniz, göl ve akarsulardan su buharlaşır; bitkilerden terleme olur."
],
[
6.5,
13.0,
"Yükselen su buharı soğuyarak yoğunlaşır ve bulutları oluşturur."
],
[
13.0,
19.5,
"Bulutlardaki su yağış olarak yeryüzüne düşer; bir kısmı akışa geçer, bir kısmı sızar."
],
[
19.5,
26.5,
"Akarsular denize ulaşır, yer altı suları da denize boşalır; döngü yeniden başlar."
]
],
"q": [
{
"q": "Su döngüsünü başlatan enerji kaynağı nedir?",
"o": [
"Güneş",
"Rüzgâr",
"Yer altı ısısı",
"Ay"
],
"w": "Güneş ısısı suyun buharlaşmasını sağlar."
},
{
"q": "Su buharının soğuyarak bulut oluşturmasına ne denir?",
"o": [
"Yoğunlaşma",
"Buharlaşma",
"Sızma",
"Terleme"
],
"w": "Gaz halindeki su, soğuyunca sıvı damlacıklara dönüşür."
}
]
},
{
"id": "yer-alti-suyu",
"kaz": "11.3.1",
"b": "Animasyon: Yer altı suyu, akifer ve artezyen",
"m": "Yağış geçirimli tabakadan sızar ve geçirimsiz tabakada birikir; suya doygun tabaka akiferdir. Akifer iki geçirimsiz tabaka arasında basınç altındaysa açılan kuyudan su kendiliğinden fışkırır: artezyen.",
"k": "Geçirimli + geçirimsiz tabaka = akifer. Basınçlı akifer = artezyen.",
"steps": [
[
0,
6.0,
"Yağmur ve kar suyu, geçirimli tabakadan (kum, çakıl) yer altına sızar."
],
[
6.0,
12.0,
"Su geçirimsiz tabakaya (kil) ulaşınca birikir; suya doygun tabaka akiferdir."
],
[
12.0,
18.0,
"Yer altı su seviyesine inen bir kuyudan su pompayla çıkarılır."
],
[
18.0,
25.5,
"Akifer iki geçirimsiz tabaka arasında kalırsa su basınç altındadır; kuyu açılınca fışkırır: artezyen."
]
],
"q": [
{
"q": "Suya doygun, su veren tabakaya ne ad verilir?",
"o": [
"Akifer",
"Moren",
"Lagün",
"Sirk"
],
"w": "Akifer, yer altı suyunu depolayan geçirimli tabakadır."
},
{
"q": "Artezyen kuyusunda su neden kendiliğinden fışkırır?",
"o": [
"Akifer iki geçirimsiz tabaka arasında basınç altındadır",
"Pompa çalışır",
"Su kaynar",
"Rüzgâr iter"
],
"w": "Basınç, suyu yüzeye doğru iter."
}
]
},
{
"id": "iklim-degisikligi",
"kaz": "9.3.4",
"b": "Animasyon: İklim değişikliği ve sonuçları",
"m": "Sera gazları arttıkça atmosfer daha çok ısı tutar ve sıcaklık yükselir. Buzullar erir, ısınan deniz suyu genleşir; deniz seviyesi yükselir. Kıyı yerleşmeleri risk altına girer, iklim kuşakları ve yağış düzeni değişir.",
"k": "Sera gazı ↑ → sıcaklık ↑ → buzul erir → deniz seviyesi ↑.",
"steps": [
[
0,
6,
"Sera gazları arttıkça atmosfer daha çok ısı tutar ve sıcaklık yükselir."
],
[
6,
13,
"Isınan havada dağ buzulları ve kutuplardaki kara buzulları erir."
],
[
13,
19,
"Erime suyu denize karışır ve ısınan su genleştiği için deniz seviyesi yükselir."
],
[
19,
24.5,
"Sonuç: kıyı alanları sular altında kalır, iklim kuşakları ve yağış düzeni değişir."
]
],
"q": [
{
"q": "Deniz seviyesinin yükselmesinin nedenlerinden biri hangisidir?",
"o": [
"Buzulların erimesi ve suyun ısınıp genleşmesi",
"Yağışın azalması",
"Rüzgârın şiddetlenmesi",
"Gelgitin durması"
],
"w": "Erime suyu denize karışır, ısınan su da hacmen genişler."
},
{
"q": "Sera gazlarının artması neye yol açar?",
"o": [
"Atmosferde daha fazla ısı tutulur",
"Sıcaklık düşer",
"Işık artar",
"Yağış kesilir"
],
"w": "Sera gazları yeryüzünden yayılan ısıyı tutar."
}
]
},
{
"id": "afet-siniflandirma",
"kaz": "9.6.2",
"b": "Animasyon: Afetleri nedenlerine göre sınıflandırma",
"m": "Afetler nedenlerine göre doğa kaynaklı ve insan kaynaklı olarak ayrılır. Doğa kaynaklılar jeolojik (deprem, volkan, heyelan, tsunami) ve meteorolojik-hidrolojik (sel, hortum, kuraklık, çığ) olarak sınıflanır. Sanayi kazası, kimyasal sızıntı ve ihmalle çıkan yangın insan kaynaklıdır.",
"k": "Doğa kaynaklı: jeolojik + meteorolojik/hidrolojik. İnsan kaynaklı: kazalar, ihmal.",
"steps": [
[
0,
6,
"Afetler nedenlerine göre sınıflandırılır: doğa kaynaklı ve insan kaynaklı."
],
[
6,
12,
"Jeolojik afetler: deprem, volkan patlaması, heyelan, tsunami."
],
[
12,
18,
"Meteorolojik ve hidrolojik afetler: sel, hortum, fırtına, kuraklık, çığ."
],
[
18,
24.5,
"İnsan kaynaklı afetler: sanayi kazası, kimyasal sızıntı, orman yangınının ihmalle çıkması."
]
],
"q": [
{
"q": "Aşağıdakilerden hangisi jeolojik kaynaklı afettir?",
"o": [
"Deprem",
"Sel",
"Kuraklık",
"Hortum"
],
"w": "Deprem, yer kabuğundaki hareketten kaynaklanır."
},
{
"q": "Kimyasal sızıntı hangi grupta yer alır?",
"o": [
"İnsan kaynaklı afet",
"Jeolojik afet",
"Meteorolojik afet",
"Hidrolojik afet"
],
"w": "Nedeni insan faaliyetleridir."
}
]
},
{
"id": "deprem-aninda-davranis",
"kaz": "10.6.4",
"b": "Animasyon: Deprem anında Çök – Kapan – Tutun",
"m": "Sarsıntı anında panik yapmadan çök, kapan, tutun uygulanır: yere çök, başını ve boynunu koru, sağlam bir eşyanın altında ayağından tut. Pencere ve devrilebilecek eşyalardan uzak durulur. Sarsıntı bitince asansör kullanmadan binadan çıkıp toplanma alanına gidilir.",
"k": "Çök – Kapan – Tutun, sonra toplanma alanı.",
"steps": [
[
0,
6.5,
"Sarsıntı başlayınca paniğe kapılma: önce ÇÖK, bir sağlam şeyin yanına çök."
],
[
6.5,
13,
"KAPAN: başını ve boynunu ellerinle koru, masa gibi sağlam bir eşyanın altına gir."
],
[
13,
18.5,
"TUTUN: sarsıntı bitene kadar eşyanın ayağından tut; pencere ve devrilecek eşyadan uzak dur."
],
[
18.5,
26.5,
"Sarsıntı bitince asansörü kullanmadan binadan çık ve açık alandaki toplanma alanına git."
]
],
"q": [
{
"q": "Deprem anında doğru davranış sırası hangisidir?",
"o": [
"Çök, kapan, tutun",
"Balkona koş",
"Asansöre bin",
"Pencereye yaklaş"
],
"w": "Sarsıntı bitene kadar korunaklı kalmak yaralanmayı azaltır."
},
{
"q": "Sarsıntı bittikten sonra ne yapılmalıdır?",
"o": [
"Asansör kullanmadan toplanma alanına gidilir",
"Binada beklenir",
"Asansörle inilir",
"Pencereden bakılır"
],
"w": "Binadan çıkış merdivenle yapılır ve açık alana gidilir."
}
]
},
{
"id": "yerlesme-yeri",
"kaz": "10.4.1",
"b": "Animasyon: Yerleşme yeri seçimi ve gelişimi",
"m": "Yerleşmeler su kaynağına yakın, düz ve verimli, sele karşı korunaklı yerlerde kurulur. Yol ve ulaşım kolaylığı büyümeyi hızlandırır. Zamanla nüfus, ticaret ve hizmetler artar; köy kasabaya, kasaba kente dönüşür.",
"k": "Su + düz-verimli alan + güvenlik + ulaşım = yerleşme.",
"steps": [
[
0,
6,
"Yerleşme yeri seçilirken önce su kaynağına yakınlık aranır."
],
[
6,
12,
"Düz, verimli ve sele karşı korunaklı alanlar (taraça) tercih edilir."
],
[
12,
18.5,
"Yol ve ulaşım kolaylığı yerleşmenin büyümesini sağlar."
],
[
18.5,
26.5,
"Zamanla köy gelişir; nüfus, ticaret ve hizmetler arttıkça kasaba ve kent oluşur."
]
],
"q": [
{
"q": "Yerleşme yeri seçiminde ilk aranan koşul genellikle nedir?",
"o": [
"Su kaynağına yakınlık",
"Yüksek dağ zirvesi",
"Yoğun orman",
"Çöl ortamı"
],
"w": "Su, hem içme hem tarım için vazgeçilmezdir."
},
{
"q": "Yerleşmenin büyümesini hızlandıran etken hangisidir?",
"o": [
"Ulaşım kolaylığı",
"Yolun olmaması",
"Dağın yüksekliği",
"Suyun azlığı"
],
"w": "Yol kavşakları ticaretin ve nüfusun artmasını sağlar."
}
]
},
{
"id": "kentin-islevleri",
"kaz": "10.4.2",
"b": "Animasyon: Kentin işlevsel bölgeleri",
"m": "Kentte merkezde ticaret ve hizmet alanları, çevresinde konut alanları, kenarda sanayi bölgesi ve yeşil alanlar bulunur. Yerleşmeler baskın işlevine göre ticaret, sanayi, turizm, liman gibi sınıflandırılır.",
"k": "Merkez: ticaret. Çevre: konut. Kenar: sanayi.",
"steps": [
[
0,
6,
"Kentler yalnızca konut değildir; farklı işlevler için ayrılmış alanlar içerir."
],
[
6,
12,
"Kent merkezi: ticaret, ofis ve hizmet binaları (çarşı, bankalar, kamu kurumları)."
],
[
12,
18,
"Sanayi bölgesi kent çevresindedir; konut alanları ise merkezle sanayi arasında yer alır."
],
[
18,
24.5,
"Yerleşmeler baskın işlevine göre sınıflanır: ticaret, sanayi, turizm, liman, tarım kenti gibi."
]
],
"q": [
{
"q": "Kent merkezinde en çok hangi işlev görülür?",
"o": [
"Ticaret ve hizmet",
"Tarım",
"Madencilik",
"Hayvancılık"
],
"w": "Çarşı, banka ve kamu kurumları merkezde toplanır."
},
{
"q": "Kentlerde sanayi bölgesi genellikle nerede kurulur?",
"o": [
"Merkezin dışında, kent kenarında",
"Tam merkezde",
"Konut alanının ortasında",
"Yoktur"
],
"w": "Hava ve ses kirliliğini azaltmak için kent kenarı seçilir."
}
]
},
{
"id": "yenilenebilir-enerji",
"kaz": "11.5.4",
"b": "Animasyon: Yenilenebilir enerji nasıl elektrik üretir?",
"m": "Hidroelektrikte suyun düşüşü türbini döndürür; rüzgârda kanatlar döner; güneşte paneller ışığı doğrudan elektriğe çevirir. Hidroelektrik, rüzgâr ve güneş yenilenebilir enerji kaynaklarıdır.",
"k": "Su, rüzgâr ve güneş: tükenmeyen enerji kaynakları.",
"steps": [
[
0,
9,
"Hidroelektrik: barajda biriken suyun düşüşü türbini döndürür, jeneratör elektrik üretir."
],
[
9,
18,
"Rüzgâr enerjisi: rüzgâr kanatları döndürür, dönme hareketi elektriğe çevrilir."
],
[
18,
27.5,
"Güneş enerjisi: güneş panelleri ışığı doğrudan elektriğe dönüştürür; üçü de yenilenebilir enerjidir."
]
],
"q": [
{
"q": "Hidroelektrik santralde türbini ne döndürür?",
"o": [
"Yüksekten düşen su",
"Rüzgâr",
"Güneş ışığı",
"Kömür"
],
"w": "Su türbini, türbin jeneratörü çalıştırır."
},
{
"q": "Güneş panelleri ışığı neye çevirir?",
"o": [
"Doğrudan elektriğe",
"Rüzgâra",
"Suya",
"Kömüre"
],
"w": "Fotovoltaik paneller ışık enerjisini elektrik enerjisine dönüştürür."
}
]
},
{
"id": "karbon-dongusu",
"kaz": "11.6.1",
"b": "Animasyon: Karbon döngüsü ve insan etkisi",
"m": "Bitkiler fotosentezle atmosferdeki CO₂'yi alır, canlılar solunum ve ayrışmayla geri verir. Fosil yakıt yakılınca yer altında depolanmış karbon atmosfere eklenir; döngü bozulur, sera etkisi güçlenir. Okyanus bir kısmını emer ama sınırsız değildir.",
"k": "Fosil yakıt yanması karbon döngüsünü dengesizleştirir.",
"steps": [
[
0,
6.5,
"Bitkiler fotosentezle atmosferdeki CO₂'yi alır ve karbonu bünyesinde depolar."
],
[
6.5,
13,
"Canlılar solunum ve ayrışmayla, karbonu tekrar atmosfere CO₂ olarak verir."
],
[
13,
19.5,
"Fosil yakıt yakan fabrika ve araçlar, yer altında depolanmış karbonu atmosfere ekler."
],
[
19.5,
26.5,
"Atmosferde biriken CO₂ sera etkisini güçlendirir; okyanus bir kısmını emer ama sınırsız değildir."
]
],
"q": [
{
"q": "Bitkiler atmosferdeki karbondioksiti hangi olayla alır?",
"o": [
"Fotosentez",
"Solunum",
"Ayrışma",
"Buharlaşma"
],
"w": "Fotosentezde bitkiler CO₂ alıp besin ve oksijen üretir."
},
{
"q": "İnsan faaliyetleri karbon döngüsünü nasıl bozar?",
"o": [
"Fosil yakıt yakarak atmosfere ek CO₂ verir",
"Ağaç dikerek",
"Rüzgâr santrali kurarak",
"Su biriktirerek"
],
"w": "Yer altında depolanmış karbon atmosfere salınır."
}
]
},
{
"id": "su-aritma",
"kaz": "11.6.3",
"b": "Animasyon: Su kirliliği ve arıtma",
"m": "Evsel ve sanayi atıkları suları kirletir. Arıtma tesisinde ızgara ve çökeltme ile katılar ayrılır, biyolojik arıtmada mikroorganizmalar organik atığı parçalar, klorlamayla mikroplar yok edilir. Su tasarrufu ve kirliliği kaynağında önlemek de gereklidir.",
"k": "Izgara → çökeltme → biyolojik arıtma → klorlama.",
"steps": [
[
0,
6,
"Evsel ve sanayi atıkları akarsuyu kirletir; kirli su içme ve sulamada kullanılamaz."
],
[
6,
12,
"Arıtma tesisinde önce ızgara ve çökeltme ile iri katı maddeler ayrılır."
],
[
12,
18.5,
"Biyolojik arıtmada mikroorganizmalar organik atıkları parçalar; sonra su klorlanır."
],
[
18.5,
25.5,
"Arıtılan su doğaya veya şebekeye verilir; su tasarrufu ve kirliliği önleme de aynı derecede önemlidir."
]
],
"q": [
{
"q": "Arıtma tesisinde iri katı maddeler hangi aşamada ayrılır?",
"o": [
"Izgara ve çökeltme",
"Klorlama",
"Biyolojik arıtma",
"Şebekeye verme"
],
"w": "İlk aşamada katı atıklar ayrılır."
},
{
"q": "Biyolojik arıtmada atığı ne parçalar?",
"o": [
"Mikroorganizmalar",
"Klor",
"Rüzgâr",
"Güneş"
],
"w": "Bakteri gibi mikroorganizmalar organik atığı ayrıştırır."
}
]
}
];
(function(){
"use strict";
const TTS="speechSynthesis" in window&&"SpeechSynthesisUtterance" in window;
const KAZ={};
const ses=()=>{const L=speechSynthesis.getVoices().filter(v=>v.lang&&v.lang.toLowerCase().replace("_","-").indexOf("tr")===0);return L.find(v=>/yelda|filiz|google|enhanced|premium/i.test(v.name))||L[0]||null};
const duz=t=>t.replace(/CO₂/g,"karbondioksit").replace(/CH₄/g,"metan").replace(/→/g,", ").replace(/%/g,"yüzde ").replace(/\s+/g," ");
function ac(box){return JSON.parse(decodeURIComponent(box.dataset.v))}
window.Vvideo=function(id){const v=VID.find(x=>x.id===id);if(!v)return"";
 const d=window.__vidD&&window.__vidD[id]||{};
 return `<div class="vid" data-id="${id}" data-v="${encodeURIComponent(JSON.stringify({id:v.id,steps:v.steps}))}">
 <div class="vid-on" style="position:relative;border-radius:14px;overflow:hidden;background:#10303B url(video/${v.id}.jpg) center/cover">
  <div style="background:linear-gradient(180deg,rgba(16,48,59,.55),rgba(16,48,59,.88));padding:18px 16px;color:#fff;display:flex;flex-direction:column;gap:10px">
   <span style="font:600 12px/1 'IBM Plex Mono',monospace;letter-spacing:.06em;opacity:.85">KAZANIM ${v.kaz}</span>
   <div style="font:700 19px/1.25 'Bricolage Grotesque',sans-serif">Senden istenen</div>
   <ol style="margin:0;padding-left:20px;font-size:15px;line-height:1.55">
    <li>Başlat'a bas ve videoyu izle.</li><li>${TTS?"Sesli anlatımı dinle (istersen kapatabilirsin).":"Altyazıları oku."}</li><li>Kartı oku ve 2 soruyu yanıtla.</li></ol>
   <button type="button" class="btn ana vid-bas" style="align-self:flex-start">▶ Başlat</button></div></div></div>`};
function baslat(box){const o=ac(box),v=VID.find(x=>x.id===o.id);let sesAcik=TTS;
 box.innerHTML=`<div style="border-radius:14px;overflow:hidden;background:#000"><video playsinline preload="auto" src="video/${v.id}.mp4" style="display:block;width:100%;height:auto" controls controlslist="nodownload"></video></div>
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">${TTS?`<button type="button" class="btn mini vid-ses">🔊 Sesli anlatım: Açık</button>`:""}<button type="button" class="btn mini vid-bas2">↻ Baştan izle</button></div>
 <div class="vid-nt soluk" style="font-size:12px;margin-top:6px">${TTS?"Ses gelmiyorsa telefonun ses düzeyini ve Metin okuma (Türkçe) ayarını kontrol et.":"Bu cihazda sesli anlatım desteklenmiyor; altyazıyı oku."}</div>`;
 const V=box.querySelector("video");let spoken=-1,rf=0,done=true,waiting=-1,wt=0,skip={},tm=0,resum=false;
 const sustur=()=>{try{speechSynthesis.cancel()}catch(e){}clearTimeout(tm)};
 const idx=t=>{for(let i=o.steps.length-1;i>=0;i--)if(t>=o.steps[i][0]-0.02)return i;return 0};
 const bekleBirak=()=>{clearInterval(wt);waiting=-1};
 const soyle=i=>{done=true;if(!sesAcik||!TTS)return;sustur();done=false;const m=duz(o.steps[i][2]);
  const u=new SpeechSynthesisUtterance(m);u.lang="tr-TR";u.rate=1.0;const s=ses();if(s)u.voice=s;
  u.onend=u.onerror=()=>{if(spoken===i)done=true};
  tm=setTimeout(()=>{if(spoken===i)done=true},Math.max(3500,m.length*115));
  setTimeout(()=>{try{speechSynthesis.speak(u)}catch(e){done=true}},60)};
 const dongu=()=>{if(V.paused){rf=0;return}const t=V.currentTime,i=idx(t);
  if(i!==spoken){spoken=i;soyle(i)}
  if(sesAcik&&TTS&&!done&&i<o.steps.length-1&&!skip[i]&&t>=o.steps[i][1]-0.05){
   waiting=i;V.pause();clearInterval(wt);wt=setInterval(()=>{if(done||!sesAcik){skip[waiting]=true;bekleBirak();resum=true;V.play().catch(()=>{resum=false})}},120);rf=0;return}
  rf=requestAnimationFrame(dongu)};
 const git=()=>{if(!rf)rf=requestAnimationFrame(dongu)};
 V.addEventListener("play",()=>{if(waiting>=0){skip[waiting]=true;bekleBirak()}else if(resum){resum=false}else{spoken=-1;skip={}}git()});
 V.addEventListener("pause",()=>{if(waiting<0){sustur();spoken=-1;done=true}});
 V.addEventListener("seeked",()=>{bekleBirak();sustur();spoken=-1;done=true;skip={}});
 V.addEventListener("ended",()=>{bekleBirak();sustur()});
 box.querySelector(".vid-bas2").onclick=()=>{bekleBirak();sustur();spoken=-1;skip={};V.currentTime=0;V.play().catch(()=>{})};
 const sb=box.querySelector(".vid-ses");if(sb)sb.onclick=()=>{sesAcik=!sesAcik;sb.textContent="🔊 Sesli anlatım: "+(sesAcik?"Açık":"Kapalı");if(!sesAcik)sustur();else spoken=-1};
 V.play().catch(()=>{})}
document.addEventListener("click",e=>{const b=e.target.closest(".vid-bas");if(!b)return;const box=b.closest(".vid");if(box)baslat(box)});
/* sayfadan çıkınca / kart değişince sesi sustur */
const susturHepsi=()=>{try{speechSynthesis.cancel()}catch(e){}};
window.addEventListener("pagehide",susturHepsi);
document.addEventListener("visibilitychange",()=>{if(document.hidden)susturHepsi()});
new MutationObserver(()=>{if(!document.querySelector(".vid video"))susturHepsi()}).observe(document.getElementById("ekran")||document.body,{childList:true});
/* kartları ve etkinlikleri ilgili duraklara ekle */
VID.forEach(v=>{
 Object.keys(DATA).forEach(g=>DATA[g].u.forEach(u=>u.d.forEach(d=>{if(d.id!==v.kaz)return;
  d.k.push({b:v.b,m:[v.m],k:v.k,g:()=>Vvideo(v.id)});
  d.d.push({t:"mc",ad:"Animasyonu yorumla: "+v.b.replace("Animasyon: ",""),g:"Az önce izlediğin animasyona göre cevapla.",q:v.q})
 })))});
})();

/* ===== Animasyonlu Videolar galerisi (ana ekran düğmesi) ===== */
(function(){
const ad=v=>v.b.replace("Animasyon: ","");
const sinif=v=>+v.kaz.split(".")[0];
function dur(v){let r=null;Object.keys(DATA).forEach(g=>DATA[g].u.forEach(u=>u.d.forEach(d=>{if(d.id===v.kaz)r={g:+g,n:u.n,d}})));return r}
const sirali=()=>VID.slice().sort((a,b)=>{const x=a.kaz.split(".").map(Number),y=b.kaz.split(".").map(Number);return x[0]-y[0]||x[1]-y[1]||x[2]-y[2]||a.b.localeCompare(b.b,"tr")});
let SF=0;
const RN={9:"#CFE8D5",10:"#F6DDB0",11:"#CFD9F2"};
window.videoGaleri=function(){yukari();bas(true);
 const L=sirali().filter(v=>!SF||sinif(v)===SF);
 E.innerHTML=`<button class="btn sol" id="geri">← Ana ekran</button><h1 class="bsl">🎬 Animasyonlu Videolar</h1>
 <div class="soluk">Tüm sınıfların animasyonları burada. Her video ayrıca kendi kazanımının bilgi kartları arasında da yer alır.</div>
 <div style="display:flex;gap:8px;flex-wrap:wrap;margin:12px 0">${[[0,"Tümü"],[9,"9. sınıf"],[10,"10. sınıf"],[11,"11. sınıf"]].map(([g,n])=>`<button type="button" class="btn mini vg-f" data-f="${g}" style="${SF===g?"outline:3px solid var(--isaret);font-weight:700":""}">${n}</button>`).join("")}</div>
 ${L.map(v=>{const q=dur(v);return`<button class="etk vg-v" data-id="${v.id}" style="--tn:${RN[sinif(v)]};gap:12px;align-items:center"><img src="video/${v.id}.jpg" alt="" loading="lazy" style="width:112px;height:63px;object-fit:cover;border-radius:10px;flex:none"><span class="g"><h3 style="font-size:16px;line-height:1.25">${ad(v)}</h3><span class="y">${sinif(v)}. SINIF · COĞ.${v.kaz}${q?" · "+q.d.ad:""}</span></span></button>`}).join("")}`;
 $("#geri").onclick=ana;
 E.querySelectorAll(".vg-f").forEach(b=>b.onclick=()=>{SF=+b.dataset.f;videoGaleri()});
 E.querySelectorAll(".vg-v").forEach(b=>b.onclick=()=>videoAc(b.dataset.id))};
function videoAc(id){yukari();bas(true);const v=VID.find(x=>x.id===id),q=dur(v);
 E.innerHTML=`<button class="btn sol" id="geri">← Videolar</button><h1 class="bsl" style="font-size:22px">${ad(v)}</h1>
 <div class="soluk mono">${sinif(v)}. SINIF · COĞ.${v.kaz}${q?" · "+q.d.ad:""}</div>
 <div style="margin:12px 0">${Vvideo(v.id)}</div>
 <section class="kart"><p style="margin:0 0 8px">${v.m}</p><p style="margin:0"><b>${v.k}</b></p></section>
 ${q?`<button class="btn ana" id="vg-git" style="margin-top:12px">Bu kazanımın durağına git →</button>`:""}`;
 $("#geri").onclick=videoGaleri;const gb=$("#vg-git");if(gb)gb.onclick=()=>unite(q.g,q.n)}
const _ana=window.ana;
window.ana=function(){_ana();if(!VID.length)return;
 const bt=[...E.querySelectorAll(".sinifk")].pop();if(!bt)return;
 const b=document.createElement("button");b.className="sinifk";b.style.setProperty("--tn","#E9C8F0");
 b.innerHTML=`<div class="gno mono">▶</div><div class="gg"><h3>Animasyonlu Videolar</h3><span class="soluk">${VID.length} video · tüm sınıflar · sesli anlatımlı</span></div>`;
 b.onclick=videoGaleri;bt.after(b)};
})();
