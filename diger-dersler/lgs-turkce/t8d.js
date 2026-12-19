"use strict";
/* LGS TÜRKÇE · Ünite 7-11 */
REG(8,7,0,[
{id:"8.4.18a",ad:"Cümlenin Ögeleri",ac:"T.8.4.18: Cümlenin ögelerini (yüklem, özne, nesne, dolaylı tümleç, zarf tümleci) belirler.",b:"dil",
 k:[
 {b:"Yüklem ve özne: cümlenin omurgası",m:["<b>Yüklem</b>, cümlenin yargısını bildiren ögedir; çoğunlukla sondadır. Bulmak için cümledeki eylemi ya da yargıyı ara: “Ali kitap okudu.” → okudu.","<b>Özne</b>, yüklemi yapan ya da yüklemdeki işten etkilenen varlıktır. Yükleme <b>“Kim?”</b> ya da <b>“Ne?”</b> sorusunu sorarak bulunur: “Kim okudu?” → Ali."],k:"Önce yüklemi, sonra özneyi bul.",g:()=>Vcum({t:"Ali dün kardeşine kitap aldı.",p:[["Ali","özne","var(--su)"],["dün","zarf tüm.","var(--gun)"],["kardeşine","dolaylı tüm.","var(--yes)"],["kitap","nesne","var(--isaret)"],["aldı","yüklem","var(--yanlis)"]]})},
 {b:"Nesne ve tümleçler",m:["<b>Nesne</b>, geçişli fiillerin etkilediği varlıktır. <b>“Neyi? Kimi? Ne?”</b> sorusuna cevap verir. Belirtili nesne -ı/-i/-u/-ü eki alır: “<u>Kitabı</u> okudu.” Belirtisiz nesne ek almaz: “<u>Kitap</u> okudu.”","<b>Dolaylı tümleç</b>, yüklemi yer-yön hâl ekleriyle (-e, -de, -den) tamamlar: “Okula gitti.” “Evde oturdu.” “Çarşıdan döndü.” <b>Zarf tümleci</b> ise yüklemi zaman, durum, miktar, nasıl bakımından tamamlar ve hâl eki almaz: “Dün geldi.” “Hızlı yürüdü.”"],k:"-e, -de, -den eki → dolaylı tümleç; nasıl/ne zaman → zarf tümleci.",g:()=>Vtablo({t:"Soru – öge",lw:90,h:["Soru"],r:[["Özne","Kim? Ne?"],["Nesne","Neyi? Kimi?"],["Dolaylı tümleç","Kime? Nerede? Nereden?"],["Zarf tümleci","Nasıl? Ne zaman?"]]})},
 {b:"Ögeleri bulma sırası",m:["Doğru sıra: 1) <b>Yüklem</b> 2) <b>Özne</b> (yükleme kim/ne?) 3) <b>Nesne</b> (neyi/kimi?) 4) <b>Dolaylı tümleç</b> (kime/nerede/nereden?) 5) Kalan zaman-durum anlatan söz: <b>zarf tümleci</b>.","Dikkat: Ögeler <b>bir sözcük</b> olmak zorunda değildir; “yeni aldığı kitap” gibi sözcük grubu tek öge olabilir."],k:"Yüklemden başla, soruları sor.",g:()=>Vzincir({t:"Öge bulma sırası",a:[["Yüklem","var(--yanlis)"],["Özne","var(--su)"],["Nesne","var(--isaret)"],["Tümleçler","var(--yes)"]]})}],
 d:[{t:"sinif",ad:"Hangi öge?",g:"Altı kalın söz hangi cümle ögesidir?",kat:[{id:"o",ad:"Özne",c:"var(--su)"},{id:"n",ad:"Nesne",c:"var(--isaret)"},{id:"d",ad:"Dolaylı tümleç",c:"var(--yes)"},{id:"z",ad:"Zarf tümleci",c:"var(--gun)"}],oge:[
   {t:"<b>Öğrenciler</b> sınıfa girdi.",k:"o",w:"Kim girdi? Öğrenciler."},
   {t:"Öğrenciler <b>sınıfa</b> girdi.",k:"d",w:"Nereye? -e eki."},
   {t:"Öğrenciler sınıfa <b>sessizce</b> girdi.",k:"z",w:"Nasıl girdi?"},
   {t:"Annem <b>yemeği</b> hazırladı.",k:"n",w:"Neyi hazırladı?"},
   {t:"Ali <b>dün</b> geldi.",k:"z",w:"Ne zaman?"},
   {t:"Kardeşim <b>okuldan</b> döndü.",k:"d",w:"Nereden? -den eki."},
   {t:"<b>Güneş</b> bulutların ardından çıktı.",k:"o",w:"Ne çıktı?"},
   {t:"Çocuk <b>kitap</b> okuyor.",k:"n",w:"Neyi okuyor? Kitabı (belirtisiz)."}]},
  {t:"esle",ad:"Soru – öge",g:"Soruyu cevapladığı ögeyle eşleştir.",cift:[["Kim? Ne?","Özne"],["Neyi? Kimi?","Nesne"],["Kime? Nerede? Nereden?","Dolaylı tümleç"],["Nasıl? Ne zaman?","Zarf tümleci"],["Ne yaptı?","Yüklem"]],w:"Her öge kendi soruyla bulunur."}],
 o:[
  Q("“Ali dün akşam kardeşine yeni bir kitap aldı.” cümlesinde <u>kardeşine</u> hangi ögedir?",["Dolaylı tümleç","Nesne","Özne","Zarf tümleci"],"“Kime aldı?” -e hâl eki: dolaylı tümleç."),
  Q("“Ali dün akşam kardeşine yeni bir kitap aldı.” cümlesinde <u>yeni bir kitap</u> hangi ögedir?",["Nesne","Özne","Zarf tümleci","Yüklem"],"“Neyi aldı?”"),
  Q("“Ali dün akşam kardeşine yeni bir kitap aldı.” cümlesinde <u>dün akşam</u> hangi ögedir?",["Zarf tümleci","Dolaylı tümleç","Nesne","Özne"],"“Ne zaman aldı?”"),
  Q("Aşağıdaki cümlelerin hangisinde altı çizili sözcük <b>zarf tümleci</b>dir?",["Öğrenciler sınıfa <u>sessizce</u> girdi.","<u>Sessiz</u> öğrenciler sınıfa girdi.","Öğrenciler <u>sınıfa</u> girdi.","<u>Öğrenciler</u> sınıfa girdi."],"“Nasıl girdi?”: sessizce."),
  Q("Aşağıdaki cümlelerden hangisinde <b>dolaylı tümleç yoktur</b>?",["Çocuk kitabı okudu.","Çocuk okula gitti.","Çocuk evden çıktı.","Çocuk bahçede oynadı."],"“Kitabı”: nesne; diğerlerinde -e, -den, -de ekli tümleç var."),
  Q("“Kütüphanedeki sessizlik, öğrencilere derin bir huzur verdi.” cümlesinin yüklemi hangisidir?",["verdi","kütüphanedeki","öğrencilere","sessizlik"],"Yargıyı bildiren eylem: verdi.")]},

{id:"8.4.19a",ad:"Cümle Türleri",ac:"T.8.4.19: Cümleleri yapısına, yüklemin türüne ve yerine, anlamına göre ayırt eder.",b:"dil",
 k:[
 {b:"Yapısına göre cümle",m:["<b>Basit cümle:</b> Tek yargılı, yan cümlecik içermeyen cümle. “Çocuklar bahçede oynadı.”","<b>Birleşik cümle:</b> Fiilimsi, ‘ki’ ya da yan yargı içeren cümle. “Gelen misafirler oturdu.” “Hava soğuk olduğu için dışarı çıkmadık.”","<b>Sıralı cümle:</b> Virgülle veya noktalı virgülle ayrılmış, birbirinden bağımsız yargılar. “Güneş doğdu, kuşlar öttü, sokak canlandı.”","<b>Bağlı cümle:</b> Bağlaçla (ve, ama, fakat, çünkü…) bağlanmış yargılar. “Geldi ve oturdu.”"],k:"Fiilimsi varsa birleşik; virgüllü bağımsız yargılar sıralı; bağlaçlıysa bağlı.",g:()=>Vtablo({t:"Yapıya göre",lw:88,h:["İpucu"],r:[["Basit","tek yargı"],["Birleşik","fiilimsi, ki"],["Sıralı","virgül, noktalı virgül"],["Bağlı","ve, ama, çünkü"]]})},
 {b:"Yüklemin türüne ve yerine göre",m:["<b>Yüklemin türüne göre:</b> Yüklemi <b>fiil</b> olan cümle <b>fiil cümlesidir</b>: “Çocuk koştu.” Yüklemi <b>isim</b> (ya da ek-fiil almış sözcük) olan cümle <b>isim cümlesidir</b>: “Hava güzeldir.” “Bu sınıf çok büyük.”","<b>Yüklemin yerine göre:</b> Yüklem sondaysa <b>kurallı</b>; sonda değilse <b>devrik</b> cümle: “Gelmiş misafirler.” “Çok güzeldi o akşam.”"],k:"Yüklem fiil mi isim mi? Sonda mı değil mi?",g:()=>Vcum({t:"Devrik cümle",p:[["Yoruldum","yüklem","var(--yanlis)"],["bugün","","var(--soluk)"],["çok","","var(--soluk)"]]})},
 {b:"Anlamına göre",m:["<b>Olumlu:</b> Yargı gerçekleşir. “Okula gitti.” <b>Olumsuz:</b> Yargı gerçekleşmez. “Okula gitmedi.” <b>Soru:</b> Yüklemi soru ekiyle ya da soru sözcüğüyle sorgular: “Okula gitti mi?” “Kim geldi?”","Yan anlamlı tuzaklar: Soru cümlesi bazen olumsuz anlam taşıyabilir: “Bu işi sen yapmayacaktın, değil mi?”"],k:"Anlam: olumlu, olumsuz, soru.",g:()=>Vparag({t:"Anlamca",b:[["Olumlu","Çocuk okula gitti.","var(--dogru)"],["Olumsuz","Çocuk okula gitmedi.","var(--yanlis)"],["Soru","Çocuk okula gitti mi?","var(--su)"]],rh:42})}],
 d:[{t:"sinif",ad:"Yapısına göre",g:"Cümle yapısına göre hangi türdür?",kat:[{id:"b",ad:"Basit",c:"var(--su)"},{id:"r",ad:"Birleşik",c:"var(--isaret)"},{id:"s",ad:"Sıralı",c:"var(--yes)"},{id:"l",ad:"Bağlı",c:"var(--gun)"}],oge:[
   {t:"Çocuklar bahçede oynadı.",k:"b",w:"Tek yargı."},
   {t:"Gelen misafirler hemen oturdu.",k:"r",w:"“Gelen”: fiilimsi."},
   {t:"Güneş doğdu, kuşlar öttü, sokak canlandı.",k:"s",w:"Virgülle ayrılmış bağımsız yargılar."},
   {t:"Okula gitti ve derslerini dinledi.",k:"l",w:"“ve” bağlacı."},
   {t:"Hava soğuk olduğu için dışarı çıkmadık.",k:"r",w:"“olduğu için”: fiilimsi."},
   {t:"Ders bitti; öğrenciler dışarı çıktı.",k:"s",w:"Noktalı virgül."}]},
  {t:"sinif",ad:"Yüklemin türü",g:"Cümle fiil cümlesi mi, isim cümlesi mi?",kat:[{id:"f",ad:"Fiil cümlesi",c:"var(--gun)"},{id:"i",ad:"İsim cümlesi",c:"var(--su)"}],oge:[
   {t:"Çocuk hızla koştu.",k:"f",w:"Yüklem: koştu."},
   {t:"Hava bugün çok güzeldir.",k:"i",w:"Yüklem: güzeldir (ek-fiil)."},
   {t:"Bu sınıf oldukça büyük.",k:"i",w:"Yüklem isim."},
   {t:"Annem akşam yemeği pişirdi.",k:"f",w:"Fiil yüklem."},
   {t:"Öğretmenimiz çok sabırlıydı.",k:"i",w:"İsim yüklem (ek-fiil)."}]}],
 o:[
  Q("Aşağıdaki cümlelerin hangisi <b>birleşik</b> cümledir?",["Gelen misafirler oturdu.","Çocuklar bahçede oynadı.","Güneş doğdu, kuşlar öttü.","Geldi ve oturdu."],"“Gelen” fiilimsi içeriyor: birleşik."),
  Q("“Güneş doğdu, kuşlar öttü, sokak canlandı.” cümlesi yapısına göre hangi türdür?",["Sıralı cümle","Basit cümle","Bağlı cümle","Birleşik cümle"],"Virgülle ayrılmış bağımsız yargılar."),
  Q("“Okula gitti ve derslerini dinledi.” cümlesi hangi türdür?",["Bağlı cümle","Sıralı cümle","Basit cümle","Birleşik cümle"],"“ve” ile bağlanmış."),
  Q("Aşağıdakilerden hangisi <b>isim cümlesi</b>dir?",["Hava bugün çok güzel.","Çocuk koştu.","Annem yemek yaptı.","Kardeşim uyudu."],"Yüklem isim (güzel)."),
  Q("“Yoruldum bugün, çok.” cümlesi yüklemin yerine göre hangi türdür?",["Devrik cümle","Kurallı cümle","Olumsuz cümle","Soru cümlesi"],"Yüklem sonda değil: devrik."),
  Q("Aşağıdaki cümlelerin hangisi <b>soru</b> anlamı taşır?",["Bu ödevi kim yaptı?","Bu ödevi sen yaptın.","Bu ödev yapıldı.","Bu ödevi yapmadı."],"Soru sözcüğü (kim) soru anlamı verir.")]}
]);

REG(8,8,0,[
{id:"8.4.20a",ad:"Fiilde Çatı: Özneye Göre",ac:"T.8.4.20: Fiillerde çatıyı (etken, edilgen, dönüşlü, işteş) belirler.",b:"dil",
 k:[
 {b:"Etken – edilgen",m:["<b>Etken çatı:</b> Özne, eylemi yapandır; özne belli. “Ali kapıyı açtı.” (Açan Ali.) <b>Edilgen çatı:</b> Özne eylemi yapan değil, eylemden etkilenendir; yapanın kim olduğu belli değil ya da önemsiz. “Kapı açıldı.” Edilgen eki: <b>-ıl/-il/-ul/-ül</b> (ünlüyle biten kökte -n).","İpucu: Yükleme “kim yaptı?” diye sor: cevap cümlede yoksa ya da özne yapılan şeyse edilgendir."],k:"Özne yapıyorsa etken, yapılıyorsa edilgen.",g:()=>Vparag({t:"Etken – edilgen",b:[["Etken","Ali kapıyı açtı.","var(--su)"],["Edilgen","Kapı açıldı.","var(--isaret)"]],rh:50})},
 {b:"Dönüşlü ve işteş",m:["<b>Dönüşlü:</b> Özne hem eylemi yapar hem etkilenir. Ek: <b>-ın/-in/-un/-ün</b>. “Ali yıkandı.” (kendini yıkadı) <b>İşteş:</b> Eylem, birden fazla özne tarafından karşılıklı ya da birlikte yapılır. Ek: <b>-ış/-iş/-uş/-üş</b>. “Çocuklar itişti.” “Kardeşler yarıştı.”","Karışıklık: <b>-ın</b> eki hem dönüşlü hem edilgen olabilir. “Ali yıkandı.” (dönüşlü) / “Bulaşıklar yıkandı.” (edilgen). Özne canlıysa ve kendisine yapıyorsa dönüşlü."],k:"-ın: canlı özne + kendi için → dönüşlü; yapılan şey → edilgen.",g:()=>Vtablo({t:"Özneye göre çatı",lw:70,h:["Ek","Örnek"],r:[["Etken","ek yok","Ali açtı."],["Edilgen","-ıl, -n","Kapı açıldı."],["Dönüşlü","-ın","Ali yıkandı."],["İşteş","-ış","Çocuklar itişti."]]})},
 {b:"Hangi çatı? Karar yolu",m:["1) Özne eylemi kendisi mi yapıyor? Evet ve nesne varsa → <b>etken</b>. 2) Özne yapılan şeyse (kapı, ev) → <b>edilgen</b>. 3) Canlı özne, işi kendine yapıyorsa → <b>dönüşlü</b>. 4) Birden çok özne karşılıklı yapıyorsa → <b>işteş</b>."],k:"Önce özneye bak, sonra eke.",g:()=>Vzincir({t:"Karar zinciri",a:[["Özne ne yapıyor?","var(--soluk)"],["Ek ve anlam","var(--su)"],["Çatı","var(--dogru)"]]})}],
 d:[{t:"sinif",ad:"Hangi çatı?",g:"Fiil hangi çatıdadır?",kat:[{id:"e",ad:"Etken",c:"var(--su)"},{id:"d",ad:"Edilgen",c:"var(--isaret)"},{id:"o",ad:"Dönüşlü",c:"var(--yes)"},{id:"i",ad:"İşteş",c:"var(--gun)"}],oge:[
   {t:"Ali kapıyı <b>açtı</b>.",k:"e",w:"Özne yapıyor."},
   {t:"Kapı <b>açıldı</b>.",k:"d",w:"-ıl eki, öznesi etkilenen."},
   {t:"Ali sabah erkenden <b>yıkandı</b>.",k:"o",w:"Kendini yıkadı."},
   {t:"Kardeşler sınıfta <b>itişti</b>.",k:"i",w:"Karşılıklı eylem."},
   {t:"Bulaşıklar <b>yıkandı</b>.",k:"d",w:"Özne yapılan şey."},
   {t:"Çocuklar bahçede <b>yarıştı</b>.",k:"i",w:"Birlikte/karşılıklı."},
   {t:"Kedi tüylerini <b>yaladı</b>.",k:"e",w:"Nesne var, özne yapıyor."},
   {t:"Evde bir ses <b>duyuldu</b>.",k:"d",w:"Yapan belli değil."}]},
  {t:"esle",ad:"Çatı – ek",g:"Çatıyı ekiyle eşleştir.",cift:[["Edilgen","-ıl / -n"],["Dönüşlü","-ın"],["İşteş","-ış"],["Ettirgen","-dır / -t"]],w:"Ek, ipucudur; anlama da bak."}],
 o:[
  Q("“Kapı rüzgârdan açıldı.” cümlesindeki fiil hangi çatıdadır?",["Edilgen","Etken","Dönüşlü","İşteş"],"Özne (kapı) eylemden etkilenen: edilgen."),
  Q("“Ali sabah erkenden yıkandı.” cümlesindeki fiil hangi çatıdadır?",["Dönüşlü","Edilgen","Etken","İşteş"],"Özne işi kendine yaptı."),
  Q("“Kardeşler sınıfta itişti.” cümlesindeki fiil hangi çatıdadır?",["İşteş","Dönüşlü","Edilgen","Etken"],"-ış eki; birden çok özne karşılıklı."),
  Q("Aşağıdaki cümlelerin hangisinde fiil <b>etken</b> çatıdadır?",["Çocuk topu attı.","Top atıldı.","Çocuk yıkandı.","Çocuklar itişti."],"Özne eylemi yapıyor ve nesne var."),
  Q("Aşağıdaki cümlelerden hangisi <b>çatı yönünden diğerlerinden farklıdır</b>?",["Odayı hemen temizledim.","Oda hemen temizlendi.","Ev boyandı.","Bahçe sulandı."],"İlki etken; diğerleri edilgen."),
  Q("“Bulaşıklar yıkandı.” cümlesinde çatı hangisidir?",["Edilgen","Dönüşlü","Etken","İşteş"],"Özne yıkanan şey; yapanın kim olduğu belli değil.")]},

{id:"8.4.20b",ad:"Geçişli – Geçişsiz ve Ettirgen Fiiller",ac:"T.8.4.20: Fiillerde çatıyı nesneye göre (geçişli, geçişsiz) ve ettirgen olarak belirler.",b:"dil",
 k:[
 {b:"Nesne alıyor mu?",m:["<b>Geçişli fiil:</b> Nesne alabilir; “Neyi? Kimi?” sorusuna cevap verir. “Kitabı okudu.” <b>Geçişsiz fiil:</b> Nesne almaz; “Çocuk koştu.” (Neyi koştu? diye sorulamaz.)","Bir fiil, aldığı eke göre geçişliliği değiştirebilir: “Uyudu” geçişsiz; “Uyuttu” geçişli."],k:"Neyi/kimi sorusu işe yaramıyorsa geçişsizdir.",g:()=>Vparag({t:"Geçişlilik",b:[["Geçişli","Kitabı okudu. (neyi?)","var(--su)"],["Geçişsiz","Çocuk koştu. (neyi? ✗)","var(--soluk)"]],rh:44})},
 {b:"Ettirgen çatı",m:["<b>Ettirgen:</b> Özne, eylemi kendisi yapmaz; <b>başkasına yaptırır</b>. Ek: <b>-dır/-dir/-dur/-dür, -t, -ır/-ir, -ar, -ıt</b>. “Anne terziye elbise <u>diktirdi</u>.” (Dikme işini terzi yaptı.) “Öğretmen öğrencilere ödev <u>yaptırdı</u>.”","Ettirgen çatılı cümle geçişlidir; yaptıran özne, yapan kişi ise yönlendirilen kişidir."],k:"Özne yaptırıyorsa ettirgen.",g:()=>Vzincir({t:"Ettirgen",a:[["Özne: Anne","var(--su)"],["Yaptırır","var(--isaret)"],["Terzi dikti","var(--dogru)"]]})},
 {b:"Karışık sorular",m:["Soru kökü: “Aşağıdakilerin hangisinde fiil <b>geçişsizdir</b>?” → Nesne almayan cümleyi seç. “Hangisinde fiil çatı bakımından diğerlerinden farklıdır?” → Üçü aynı, biri farklı: önce her cümlenin çatısını yaz.","Pratik yol: Her cümlenin fiilini sırayla etken/edilgen/dönüşlü/işteş/ettirgen etiketiyle yaz, farklı olanı bul."],k:"Önce etiketle, sonra seç.",g:()=>Vtablo({t:"Fiil etiketleme",lw:100,h:["Çatı"],r:[["Kapıyı açtı","Etken"],["Kapı açıldı","Edilgen"],["Elini yıkadı","Etken"],["Diktirdi","Ettirgen"]]})}],
 d:[{t:"sinif",ad:"Geçişli mi, geçişsiz mi?",g:"Fiil nesne alıyor mu?",kat:[{id:"g",ad:"Geçişli",c:"var(--su)"},{id:"s",ad:"Geçişsiz",c:"var(--soluk)"}],oge:[
   {t:"Çocuk kitabı <b>okudu</b>.",k:"g",w:"Neyi? Kitabı."},
   {t:"Çocuk sabaha kadar <b>uyudu</b>.",k:"s",w:"Neyi uyudu? ✗"},
   {t:"Anne çorbayı <b>ısıttı</b>.",k:"g",w:"Neyi ısıttı? Çorbayı."},
   {t:"Kuş dalda <b>öttü</b>.",k:"s",w:"Neyi öttü? ✗"},
   {t:"Ayşe mektubu <b>yazdı</b>.",k:"g",w:"Neyi yazdı?"},
   {t:"Güneş batıdan <b>doğmaz</b>.",k:"s",w:"Neyi doğmaz? ✗"}]},
  {t:"sec",ad:"Ettirgen fiiller",g:"Ettirgen çatılı cümleleri seç.",oge:[
   {t:"Anne terziye elbise diktirdi.",ok:true,w:"Dikme işi başkasına yaptırıldı."},
   {t:"Çocuk elbiseyi giydi.",ok:false,w:"Etken."},
   {t:"Öğretmen öğrencilere ödev yaptırdı.",ok:true,w:"“-dır”."},
   {t:"Baba, oğluna kapıyı açtırdı.",ok:true,w:"Açma işini oğul yapıyor."},
   {t:"Ali kapıyı açtı.",ok:false,w:"Ali kendi yaptı."},
   {t:"Kitap rafa konuldu.",ok:false,w:"Edilgen."}]}],
 o:[
  Q("Aşağıdaki cümlelerin hangisinde fiil <b>geçişsizdir</b>?",["Çocuk sabaha kadar uyudu.","Çocuk kitabı okudu.","Anne çorbayı ısıttı.","Ayşe mektubu yazdı."],"“Neyi uyudu?” denemez."),
  Q("“Anne, terziye elbise diktirdi.” cümlesindeki fiil hangi çatıdadır?",["Ettirgen","Etken","Edilgen","Dönüşlü"],"Dikme işi başkasına yaptırılıyor."),
  Q("Aşağıdaki cümlelerden hangisi <b>ettirgen</b> değildir?",["Kardeşim ödevini yaptı.","Öğretmen ödev yaptırdı.","Baba kapıyı açtırdı.","Anne çocuğa su içirdi."],"Ödevi kendisi yaptı: etken."),
  Q("Aşağıdaki cümlelerin hangisinde fiil <b>çatı bakımından diğerlerinden farklıdır</b>?",["Çocuklar sınıfta itişti.","Kapı rüzgârdan açıldı.","Bulaşıklar yıkandı.","Ev boyandı."],"Diğerleri edilgen; “itişti” işteş."),
  Q("“Öğretmen öğrenciye kitap okuttu.” cümlesindeki fiil hangi çatıdadır?",["Ettirgen","Dönüşlü","Edilgen","İşteş"],"Okuma işini öğrenci yapıyor; öğretmen yaptırıyor."),
  Q("Aşağıdakilerden hangisi <b>geçişli</b> bir fiildir?",["Kapıyı çaldı.","Ağladı.","Uyudu.","Koştu."],"“Neyi çaldı?” sorusuna cevap verir.")]}
]);

REG(8,9,0,[
{id:"8.3.8a",ad:"Anlam Bozuklukları",ac:"T.8.3.8: Anlatım bozukluklarını (anlamsal) belirler ve düzeltir.",b:"dil",
 k:[
 {b:"Anlam bozukluğu nedir?",m:["<b>Anlatım bozukluğu</b>, cümlenin anlamını, mantığını ya da dil bilgisi yapısını bozan hatadır. İkiye ayrılır: <b>anlamca</b> ve <b>yapıca</b> bozukluk.","<b>Anlam bozuklukları:</b> gereksiz sözcük kullanımı (“birlikte beraber”), çelişkili ifade (“sevmediği yemeği severek yedi”), mantık hatası, anlam belirsizliği (“kimin eli?”), sözcüğü yanlış anlamda kullanma."],k:"Önce anlamı kontrol et.",g:()=>Vdal({t:"Anlam bozukluğu türleri",c:"Anlam bozukluğu",d:[["Gereksiz sözcük","birlikte beraber","var(--su)"],["Çelişki","sevmediği yemeği severek","var(--isaret)"],["Belirsizlik","kimin eli?","var(--yes)"],["Mantık hatası","yağdı → kurudu","var(--gun)"]],h:230})},
 {b:"Gereksiz sözcük ve çelişki",m:["<b>Gereksiz sözcük:</b> Aynı anlamı taşıyan iki sözcüğün gereksizce birlikte kullanılması. “Toplantıya hepimiz <b>birlikte beraber</b> gittik.” → “Birlikte” ya da “beraber” yeter. “Yukarı çıkıp <b>aşağıdan</b>…” gibi çelişkili ifadeler de buna girer.","<b>Çelişki:</b> Aynı cümlede birbirini yok sayan iki yargı bulunması. “Hiç sevmediği bu yemeği <b>çok severek</b> yedi.”"],k:"Aynı şeyi iki kez söyleyen ya da kendi söylediğini yalanlayan ifade hatalıdır.",g:()=>Vcum({t:"Gereksiz sözcük",p:[["Birlikte","","var(--yanlis)"],["beraber","","var(--yanlis)"],["gittik","","var(--su)"]]})},
 {b:"Belirsizlik ve mantık hatası",m:["<b>Anlam belirsizliği:</b> Cümle birden çok biçimde anlaşılabilir. “Öğretmen, öğrencisiyle konuşurken onun elini tuttu.” (Kimin eli?)","<b>Mantık hatası:</b> Neden–sonuç ilişkisi bozuk cümle. “Yağmur yağdığı için sokaklar <b>kurudu</b>.” Yağmurun sonucu ıslanmaktır, kurumak değil."],k:"Cümleyi gerçek hayata sor: mantıklı mı?",g:()=>Vzincir({t:"Mantık sınaması",a:[["Neden","var(--su)"],["Sonuç","var(--isaret)"],["Uyuyor mu?","var(--dogru)"]]})}],
 d:[{t:"sinif",ad:"Hangi bozukluk?",g:"Cümledeki anlam bozukluğunu bul.",kat:[{id:"g",ad:"Gereksiz sözcük",c:"var(--su)"},{id:"c",ad:"Çelişki",c:"var(--isaret)"},{id:"b",ad:"Belirsizlik",c:"var(--yes)"},{id:"m",ad:"Mantık hatası",c:"var(--gun)"}],oge:[
   {t:"Toplantıya hepimiz birlikte beraber gittik.",k:"g",w:"Aynı anlamı iki kez söylüyor."},
   {t:"Hiç sevmediği yemeği çok severek yedi.",k:"c",w:"Sevmemek ve severek yemek çelişir."},
   {t:"Öğretmen öğrencisiyle konuşurken onun elini tuttu.",k:"b",w:"Kimin eli belli değil."},
   {t:"Yağmur yağdığı için sokaklar kurudu.",k:"m",w:"Yağmur ıslatır."},
   {t:"Sessizce bağırarak odadan çıktı.",k:"c",w:"Sessiz olmak ve bağırmak çelişir."},
   {t:"Kardeşim abisiyle konuşurken ona selam verdi.",k:"b",w:"Selamı kim verdi?"}]},
  {t:"sec",ad:"Bozuk cümleleri bul",g:"Anlatım bozukluğu olan cümleleri seç.",oge:[
   {t:"Havanın güzel olmasına rağmen piknik iptal edildi.",ok:false,w:"“Rağmen” karşıtlığı doğru kullanılmış."},
   {t:"Yağmur yağdığı için maç ertelendi.",ok:false,w:"Doğru."},
   {t:"Sınavı kazanmak için hiç çalışmadı, bu yüzden kazandı.",ok:true,w:"Mantık hatası."},
   {t:"Dün, yarın kadar yağışlı geçti.",ok:true,w:"Zaman mantığı bozuk."},
   {t:"Okula erken geldi çünkü otobüsü kaçırmıştı.",ok:true,w:"Kaçırdıysa erken gelmez."},
   {t:"Hasta olduğu için doktora gitti.",ok:false,w:"Doğru."}]}],
 o:[
  Q("Aşağıdaki cümlelerin hangisinde <b>anlatım bozukluğu</b> vardır?",["Hiç sevmediği yemeği çok severek yedi.","Hava soğuk olduğu için kalın giyindik.","Sınavdan sonra arkadaşlarımla sinemaya gittik.","Ödevlerimi bitirdikten sonra dinlendim."],"“Hiç sevmediği … severek”: çelişki."),
  Q("“Toplantıya hepimiz birlikte beraber gittik.” cümlesindeki bozukluğun nedeni nedir?",["Gereksiz sözcük kullanılması","Özne-yüklem uyumsuzluğu","Anlam belirsizliği","Yanlış ek kullanılması"],"“Birlikte” ve “beraber” aynı anlamda."),
  Q("“Öğretmen, öğrencisiyle konuşurken onun elini tuttu.” cümlesindeki bozukluk nedir?",["Kimin eli olduğu belirsiz","Gereksiz sözcük","Özne eksikliği","Çelişki"],"“Onun” öğretmen mi öğrenci mi?"),
  Q("Aşağıdaki cümlelerin hangisinde <b>mantık hatası</b> vardır?",["Yağmur yağdığı için sokaklar kurudu.","Yorgun olduğu için erken yattı.","Çok çalıştığı için sınavı kazandı.","Soğuk olduğu için kalın giyindi."],"Yağmur yağınca sokak ıslanır."),
  Q("Aşağıdaki cümlelerin hangisinde anlatım bozukluğu <b>yoktur</b>?",["Ödevimi bitirince sana yardım edeceğim.","Hiç sevmediği yemeği çok severek yedi.","Dün, yarın kadar yağışlı geçti.","Pilot, uçakla yürüyerek geldi."],"Diğerlerinde çelişki ve mantık hatası var."),
  Q("“Sınıf başkanı, arkadaşıyla konuşurken ona kitabını verdi.” cümlesindeki belirsizlik hangi soruyla anlaşılır?",["Kitabı kim kime verdi?","Kitap nerede?","Sınıf başkanı kim?","Ne zaman verdi?"],"“Ona” kimi gösteriyor, belli değil.")]},

{id:"8.3.8b",ad:"Yapı Bozuklukları",ac:"T.8.3.8: Anlatım bozukluklarını (yapısal) belirler ve düzeltir.",b:"dil",
 k:[
 {b:"Yapı (dil bilgisi) bozuklukları",m:["Yapı bozuklukları cümlenin <b>dil bilgisi düzenindeki</b> hatalardır: <b>Özne–yüklem uyumsuzluğu</b> (“Ben ve arkadaşlarım sinemaya gitti.”), <b>özne eksikliği ya da özne uyumsuzluğu</b> (“Koşarak ayağım burkuldu.”), <b>yanlış ek kullanımı</b>, <b>tümleç ve nesne eksikliği</b>, <b>yanlış sözcük sırası</b>.","Bu hatalar anlamı anlaşılır bırakabilir; ama <b>dilin kurallarına</b> aykırıdır."],k:"Yüklem özneye uymalı, ögeler eksiksiz olmalı.",g:()=>Vcum({t:"Özne–yüklem uyumu",p:[["Ben ve arkadaşlarım","özne (biz)","var(--su)"],["sinemaya","","var(--soluk)"],["gittik ✓","yüklem","var(--dogru)"]]})},
 {b:"Zarf-fiilin öznesi",m:["Zarf-fiil (-ınca, -arak, -ken…) taşıyan cümlede <b>fiilimsinin öznesi ile yüklemin öznesi aynı olmalıdır</b>. “Koşarak ayağım burkuldu.” → Koşan ben, ama cümlenin öznesi ‘ayağım’: bozuk. “Koşarken ayağım burkuldu.” doğrudur çünkü özne belli.","Düzeltme: Özneyi ortak yap: “Koşarak giderken ayağımı burktum.”"],k:"Fiilimsiyi kim yapıyor? Yüklemi kim yapıyor?",g:()=>Vzincir({t:"Özne ortak mı?",a:[["Koşarak (ben)","var(--yanlis)"],["ayağım burkuldu","var(--yanlis)"],["Özne farklı → bozuk","var(--gun)"]]})},
 {b:"Ortak yüklem ve nesne",m:["Ortak yüklem kullanılırsa sözcükler yüklemin <b>aynı ek ve anlam</b> düzenine uymalıdır. “Çocuklar hem koştu hem zıpladı” doğrudur; “Çocuklar hem koştu hem de zıplayarak” bozuk olurdu.","<b>Nesne/tümleç eksikliği:</b> “Kitabı okudu ve getirdi.” (neyi getirdi?) bazen anlaşılır ama eksik. Çoğu soruda yüklem uyumsuzluğu ve ek hatası aranır."],k:"Ortak yüklemin ek ve anlamı herkes için uygun olmalı.",g:()=>Vtablo({t:"Yapı hataları",lw:110,h:["Örnek"],r:[["Özne–yüklem uyumsuz","Ben … gitti"],["Özne farklı","Koşarak ayağım…"],["Ek yanlış","Okulda gitti"]]})}],
 d:[{t:"sinif",ad:"Bozuk mu, doğru mu?",g:"Cümlede anlatım bozukluğu var mı?",kat:[{id:"b",ad:"Bozuk",c:"var(--yanlis)"},{id:"d",ad:"Doğru",c:"var(--dogru)"}],oge:[
   {t:"Ben ve arkadaşlarım sinemaya gitti.",k:"b",w:"Özne–yüklem uyumsuz: “gittik”."},
   {t:"Annem ve babam yarın geliyor.",k:"d",w:"Uyumlu."},
   {t:"Koşarak ayağım burkuldu.",k:"b",w:"Özneler farklı."},
   {t:"Koşarken ayağımı burktum.",k:"d",w:"Özne ortak."},
   {t:"Okulda eve gitmeden önce arkadaşıma uğradım.",k:"b",w:"“Okuldan” gelmeli."},
   {t:"Yarın okula gideceğim.",k:"d",w:"Doğru."}]},
  {t:"mc",ad:"Düzeltme",g:"Bozuk cümleyi düzelten seçeneği bul.",q:[
   Q("“Ben ve arkadaşlarım sinemaya gitti.” cümlesi nasıl düzeltilir?",["Ben ve arkadaşlarım sinemaya gittik.","Ben ve arkadaşlarım sinemadan gitti.","Ben ve arkadaşlarım sinemaya gitmiş.","Ben ve arkadaşlarım sinemaya gitmeyecek."],"Özne “biz”: yüklem “gittik”."),
   Q("“Koşarak ayağım burkuldu.” cümlesi nasıl düzeltilir?",["Koşarken ayağımı burktum.","Koşarak ayağı burkuldu.","Koşarak ayağımı burkuldu.","Koşarak ayağım ağrıdı."],"Özne ortak olmalı."),
   Q("“Okulda eve gelirken arkadaşıma rastladım.” cümlesi nasıl düzeltilir?",["Okuldan eve gelirken arkadaşıma rastladım.","Okulda eve gelirken arkadaşımı rastladım.","Okula eve gelirken arkadaşıma rastladım.","Okuldan eve geliyorken arkadaşımı rastladım."],"“Okuldan”: çıkış noktası.")]}],
 o:[
  Q("Aşağıdaki cümlelerin hangisinde <b>özne–yüklem uyumsuzluğu</b> vardır?",["Ben ve arkadaşlarım sinemaya gitti.","Biz ve arkadaşlarımız sinemaya gittik.","Annem ve babam yarın geliyor.","Sen ve kardeşin yarın gelirsiniz."],"“Ben ve arkadaşlarım” = biz; yüklem “gittik” olmalı."),
  Q("Aşağıdaki cümlelerin hangisinde <b>anlatım bozukluğu yoktur</b>?",["Koşarken ayağımı burktum.","Koşarak ayağım burkuldu.","Eve gelince yağmur başladı.","Ödevini bitirerek televizyon izlenir."],"Özne ortak ve uyumlu."),
  Q("“Okulda eve gitmeden önce arkadaşıma uğradım.” cümlesindeki bozukluk nedir?",["Yanlış ek kullanımı","Gereksiz sözcük","Mantık hatası","Özne belirsizliği"],"“Okuldan” yerine “Okulda” kullanılmış."),
  Q("Aşağıdaki cümlelerin hangisinde <b>fiilimsinin öznesi ile yüklemin öznesi aynıdır</b>?",["Eve gelince yemeğimi yedim.","Koşarak ayağım burkuldu.","Gülerek kalbim ısındı.","Yürüyerek ayakkabım eskidi."],"Gelen de yiyen de ben."),
  Q("Aşağıdaki cümlelerden hangisi <b>özne–yüklem uyumu</b> bakımından doğrudur?",["Sen ve kardeşin yarın gelirsiniz.","Ben ve kardeşim yarın gelir.","Siz ve arkadaşların yarın geldim.","Annem ve ben yarın geleceksiniz."],"Sen + kardeşin = siz."),
  Q("Aşağıdaki cümlelerin hangisinde <b>ek hatası</b> vardır?",["Okulda gittim.","Okula gittim.","Okuldan geldim.","Okulda çalıştım."],"“Gitmek” -e hâl eki ister: okula.")]}
]);

REG(8,10,0,[
{id:"8.4.16a",ad:"Yazım Kuralları: de/da, ki, mi, ve Bitişik–Ayrı Yazım",ac:"T.8.4.16: Yazım kurallarını uygular.",b:"dil",
 k:[
 {b:"de/da ve ki, mi",m:["<b>de/da bağlaç</b> ayrı yazılır: “Ben <u>de</u> geldim.” <b>-de/-da hâl eki</b> bitişik yazılır ve ünsüz benzeşmesine uğrar: “evde, kitapta, sokakta.” Ayırt etmek için bağlaç “de”yi cümleden çıkar: anlam bozulmaz (“Ben geldim.”); ek çıkarılırsa bozulur.","<b>ki bağlaç</b> ayrı yazılır: “Biliyorum <u>ki</u> geç kalacak.” <b>-ki ek</b> bitişik yazılır: “bugünkü, evdeki, bendeki.” <b>mi/mı/mu/mü</b> soru eki her zaman ayrı yazılır: “Geldi <u>mi</u>?”"],k:"Bağlaç ayrı, ek bitişik; soru eki ayrı.",g:()=>Vtablo({t:"Bitişik – ayrı",lw:78,h:["Ayrı","Bitişik"],r:[["de/da","Ben de geldim.","evde"],["ki","Biliyorum ki …","bugünkü"],["mi","Geldi mi?","—"]]})},
 {b:"Sık yanlış yazılanlar",m:["<b>Ayrı yazılanlar:</b> ya da, her şey, hiç kimse, ne zaman, bu yüzden, pek çok.","<b>Bitişik yazılanlar:</b> hiçbir, birçok, birkaç, herhangi, herkes, yalnızca, belki, sanki, oysa, çünkü, ayrıca.","<b>Büyük harf:</b> özel adlar (Ankara, Atatürk), kurum adları (Millî Eğitim Bakanlığı), cümle başı; gün ve ay adları küçük harfle yazılır: pazartesi, ocak."],k:"Ayrıca, çünkü, belki bitişik; ya da, her şey ayrı.",g:()=>Vparag({t:"Hızlı hatırla",b:[["Ayrı","ya da · her şey · hiç kimse","var(--su)"],["Bitişik","hiçbir · birçok · çünkü","var(--yes)"],["Büyük harf","Özel ad, cümle başı","var(--isaret)"]],rh:44})},
 {b:"Kısa test yöntemi",m:["Soruda “yazım yanlışı olan cümle” istenirse her cümlede şu kontrolü yap: de/da → çıkar-yaz testi; ki → bağlaç mı ek mi; mi → ayrı mı; ayrı/bitişik sözcükler listesi."],k:"Her cümleye aynı kontrol listesini uygula.",g:()=>Vzincir({t:"Kontrol sırası",a:[["de/da","var(--su)"],["ki/mi","var(--yes)"],["ayrı/bitişik","var(--gun)"]]})}],
 d:[{t:"sinif",ad:"Yazım doğru mu?",g:"Cümlenin yazımı doğru mu, yanlış mı?",kat:[{id:"d",ad:"Doğru",c:"var(--dogru)"},{id:"y",ad:"Yanlış",c:"var(--yanlis)"}],oge:[
   {t:"Ben de seninle geleceğim.",k:"d",w:"Bağlaç de ayrı."},
   {t:"Evdede kimse yoktu.",k:"y",w:"“Evde de”."},
   {t:"Geldi mi acaba?",k:"d",w:"Soru eki ayrı."},
   {t:"Bu konuda hiç bir şey bilmiyorum.",k:"y",w:"“hiçbir” bitişik."},
   {t:"Yarın ya da öbür gün gelirim.",k:"d",w:"“ya da” ayrı."},
   {t:"Çünki hava soğuktu.",k:"y",w:"“çünkü”."}]},
  {t:"esle",ad:"Yazım – kural",g:"Yazımı kuralıyla eşleştir.",cift:[["ya da","Ayrı yazılır"],["hiçbir","Bitişik yazılır"],["evde","Hâl eki bitişik"],["Ben de geldim.","Bağlaç ayrı"]],w:"Kuralı bil, şaşırma."}],
 o:[
  Q("Aşağıdaki cümlelerin hangisinde <b>yazım yanlışı</b> vardır?",["Bu konuda hiç bir fikrim yok.","Ben de seninle gelirim.","Geldi mi acaba?","Yarın ya da öbür gün gelirim."],"“Hiçbir” bitişik yazılır."),
  Q("Aşağıdaki cümlelerin hangisinde “ki” doğru yazılmıştır?",["Biliyorum ki sınavı kazanacaksın.","Dünki konuşma çok güzeldi.","Bugün ki hava çok soğuk.","Akşam ki yemek çok güzeldi."],"“Ki” bağlaç; ayrı yazılmış."),
  Q("“Evdede kimse yoktu.” cümlesi nasıl düzeltilir?",["Evde de kimse yoktu.","Ev dede kimse yoktu.","Evdede kimse yoktu.","Evde, de kimse yoktu."],"“Evde” + bağlaç “de”."),
  Q("Aşağıdakilerden hangisi <b>doğru yazılmıştır</b>?",["Çünkü","Çünki","Çunkü","Çunki"],"TDK’ya göre “çünkü”."),
  Q("Aşağıdakilerin hangisinde büyük harf kullanımı <b>yanlıştır</b>?",["Ankara’ya Pazartesi günü gideceğiz.","Atatürk, Türkiye Cumhuriyeti’nin kurucusudur.","Millî Eğitim Bakanlığı yeni bir duyuru yaptı.","Karadeniz Bölgesi’nde yağış fazladır."],"Gün adı küçük harfle: pazartesi."),
  Q("“Okula gittim.” ile ilgili aşağıdakilerden hangisi <b>doğrudur</b>?",["“Okula”daki -a eki bitişik yazılır.","“Okula” ayrı yazılır.","“Gittim”de ek ayrı yazılır.","Yazım yanlışı vardır."],"Hâl ekleri sözcüğe bitişik.")]},

{id:"8.4.16b",ad:"Noktalama İşaretleri",ac:"T.8.4.17: Noktalama işaretlerini yerinde ve işlevine uygun kullanır.",b:"dil",
 k:[
 {b:"Nokta, virgül, noktalı virgül",m:["<b>Nokta:</b> Cümle sonunda; kısaltmalarda. <b>Virgül:</b> Sıralı sözcük ve cümleleri ayırır, hitap sözcüklerinden, ara sözlerden sonra gelir: “Ali, buraya gel.” <b>Noktalı virgül:</b> İçinde virgül bulunan ögeleri ya da sıralı yargıları ayırır: “Sabah geldi; öğleyin gitti.”"],k:"Sıralama: virgül. Güçlü ayırma: noktalı virgül.",g:()=>Vcum({t:"Virgül işlevleri",p:[["Elif,","hitap","var(--su)"],["elma,","sıralama","var(--yes)"],["armut,","sıralama","var(--yes)"],["muz","","var(--yes)"]]})},
 {b:"İki nokta, üç nokta, tırnak, kesme",m:["<b>İki nokta:</b> Açıklama, örnek veya alıntı öncesinde: “Üç şey gerekli: sabır, çalışma, plan.” <b>Üç nokta:</b> Cümle yarım bırakıldığında ya da duraksamada. <b>Tırnak:</b> Konuşma ve alıntıyı verir; özel vurgu için kullanılır. <b>Kesme işareti:</b> Özel adlara gelen ekleri ayırır: “Ankara’ya, Atatürk’ün”."],k:"Açıklama → iki nokta; alıntı → tırnak; özel ad + ek → kesme.",g:()=>Vtablo({t:"İşaretler",lw:76,h:["İşlev"],r:[["İki nokta","açıklama, örnek"],["Üç nokta","yarım bırakma"],["Tırnak","konuşma, alıntı"],["Kesme","özel ad + ek"]]})},
 {b:"Soru, ünlem, kısa çizgi, parantez",m:["<b>Soru işareti:</b> Soru cümlesi sonunda. <b>Ünlem:</b> Sevinç, şaşkınlık, seslenme anlatan cümle sonunda: “Ne güzel!” <b>Kısa çizgi:</b> Satır sonunda bölünen sözcükte ve karşılıklı konuşmalarda. <b>Ayraç (parantez):</b> Cümle içinde ek bilgi ya da açıklama verir: “Kitap (1998) yeniden basıldı.”"],k:"Her işaretin kendine özgü iş tanımı var.",g:()=>Vparag({t:"Hızlı tablo",b:[["Soru işareti","Soru cümlesi","var(--su)"],["Ünlem","Duygu, seslenme","var(--isaret)"],["Parantez","Ek bilgi","var(--yes)"]],rh:42})}],
 d:[{t:"esle",ad:"İşaret – işlev",g:"Noktalama işaretini görevine eşleştir.",cift:[["İki nokta (:)","Açıklama, örnek"],["Üç nokta (…)","Yarım bırakma"],["Kesme (’)","Özel ad + ek"],["Noktalı virgül (;)","Sıralı yargıları ayırma"],["Ünlem (!)","Duygu, seslenme"]],w:"İşlevi bil, işareti bul."},
  {t:"sinif",ad:"Doğru işaret mi?",g:"Noktalama doğru mu, yanlış mı?",kat:[{id:"d",ad:"Doğru",c:"var(--dogru)"},{id:"y",ad:"Yanlış",c:"var(--yanlis)"}],oge:[
   {t:"Ali, buraya gel.",k:"d",w:"Hitap sonrası virgül."},
   {t:"Ankaraya yarın gideceğiz.",k:"y",w:"“Ankara’ya”: kesme işareti."},
   {t:"Üç şey gerekli: sabır, çalışma, plan.",k:"d",w:"Açıklama öncesi iki nokta."},
   {t:"Bu ne güzel bir gün?",k:"y",w:"Ünlem gerekir."},
   {t:"Sabah geldi; öğleyin gitti.",k:"d",w:"Noktalı virgül."},
   {t:"Okuldan geldi, ödevlerini yaptı.",k:"d",w:"Sıralı yargı: virgül."}]}],
 o:[
  Q("Aşağıdaki cümlelerin hangisinde <b>noktalama yanlışı</b> vardır?",["Ankaraya yarın gideceğiz.","Ali, buraya gel.","Üç şey gerekli: sabır, çalışma, plan.","Sabah geldi; öğleyin gitti."],"“Ankara’ya”: kesme işareti eksik."),
  Q("Aşağıdaki cümlelerin hangisinde <b>iki nokta</b> yerinde kullanılmıştır?",["Sepete şunları koydu: elma, armut, muz.","Çocuk: evde kimse yoktu.","Ali: gitti.","Bu: harika bir fikir."],"Açıklama/örnek öncesinde iki nokta."),
  Q("“Ne güzel bir gün ___” cümlesinin sonuna hangi işaret gelmelidir?",["!","?",";","…"],"Duygu bildirir: ünlem."),
  Q("Aşağıdaki cümlelerin hangisinde <b>kesme işareti doğru</b> kullanılmıştır?",["Atatürk’ün sözleri çok değerlidir.","Atatürkün sözleri çok değerlidir.","Atatürkün’ sözleri çok değerlidir.","Atatürk’ ün sözleri çok değerlidir."],"Özel ad + ek: kesme."),
  Q("Aşağıdakilerden hangisinde <b>virgül</b> yanlış kullanılmıştır?",["Ali, buraya gel.","Elma, armut, muz aldım.","Ders bitti, çıktık.","Ali dün, geldi."],"“Dün,” sonrası virgül gereksiz."),
  Q("“Sabah kalktı, kahvaltı yaptı ___ öğlen uyudu.” cümlesindeki boşluğa hangi işaret gelebilir?",[";","!","?",":"],"Ayrı yargılar: noktalı virgül.")]}
]);

REG(8,11,0,[
{id:"8.3.M1",ad:"Sözel Mantık: Sıralama, Yer-Yön, Eşleştirme",ac:"T.8.3: Verilenlerden mantıksal çıkarım yapar.",b:"muh",
 k:[
 {b:"Sözel mantık nedir?",m:["Sözel mantık sorularında <b>bir senaryo</b> ve <b>birkaç ipucu</b> verilir; sen ipuçlarını birleştirerek kesin sonuca ulaşırsın. Bilgiyi yazıyla düzenlemek (tablo, sıra, çizgi) hata yapmanı engeller.","İpucu: Önce kesin olanı yaz (örneğin “C ilk sırada”), sonra elemeyle ilerle."],k:"Kesin bilgiden başla, ele ele ilerle.",g:()=>Vzincir({t:"Mantık yöntemi",a:[["Bilgiyi yaz","var(--soluk)"],["Kesin olanı işle","var(--su)"],["Elemeyle bul","var(--dogru)"]]})},
 {b:"Sıralama ve yer-yön",m:["“A, B’den hızlı; C, A’dan yavaş ama B’den hızlı” → sırala: A &gt; C &gt; B. “Soldan sağa”, “önünde”, “hemen sağında” gibi ifadelerde bir çizgi çizip ögeleri yerleştir.","“Hemen” kelimesi yan yana demektir; “solunda” yan yana olmayabilir."],k:"“Hemen” = bitişik; “solunda” = herhangi bir yerde solda.",g:()=>Vcum({t:"Sıralama",p:[["Ayşe","1","var(--su)"],["Can","2","var(--yes)"],["Burak","3","var(--isaret)"],["Dila","4","var(--gun)"]]})},
 {b:"Eşleştirme tablosu",m:["Kişi–meslek, kişi–renk gibi sorularda küçük bir tablo çiz. Verilen “değildir” ipuçlarını çarpı koyarak işle; geriye kalan tek seçenek kesin cevaptır.","Örnek: Elif doktor değil, Mert doktor değil → doktor Ece’dir."],k:"“Değil” bilgisi bir eleme demektir.",g:()=>Vtablo({t:"Eşleştirme tablosu",lw:60,h:["Doktor","Öğretmen","Mühendis"],r:[["Elif","✗","✗","✓"],["Mert","✗","✓","✗"],["Ece","✓","✗","✗"]]})}],
 d:[{t:"mc",ad:"Mantık bulmacaları",g:"Verilenlerden kesin sonucu bul.",q:[
   Q("Ayşe, Burak’tan hızlı koşuyor. Can, Ayşe’den yavaş ama Burak’tan hızlı. Dila en yavaş koşuyor. <b>En hızlı ikinci</b> kişi kimdir?",["Can","Burak","Ayşe","Dila"],"Sıra: Ayşe – Can – Burak – Dila."),
   Q("Bir rafta soldan sağa beş kitap var: Roman, Şiir, Tarih, Fen, Sözlük. Şiir, Roman’ın hemen sağında. Tarih en sağda. Fen, Sözlük’ün solunda ama Şiir’in sağında. <b>Soldan üçüncü</b> kitap hangisidir?",["Fen","Şiir","Sözlük","Roman"],"Sıra: Roman, Şiir, Fen, Sözlük, Tarih."),
   Q("Elif doktor değil. Mert doktor değil. Elif öğretmen değil. Üç arkadaş (Elif, Mert, Ece) doktor, öğretmen, mühendis. <b>Mert’in mesleği</b> nedir?",["Öğretmen","Doktor","Mühendis","Belirlenemez"],"Ece doktor; Elif mühendis; Mert öğretmen.")]},
  {t:"sec",ad:"Kesin sonuçlar",g:"Ayşe > Can > Burak sırasında hız. Hangileri kesinlikle doğrudur?",oge:[
   {t:"Ayşe, Burak’tan hızlıdır.",ok:true,w:"Sıra gereği."},
   {t:"Can en yavaştır.",ok:false,w:"Burak ondan yavaş."},
   {t:"Burak, Can’dan yavaştır.",ok:true,w:"Sıra gereği."},
   {t:"Can en hızlıdır.",ok:false,w:"Ayşe daha hızlı."}]}],
 o:[
  Q("A, B, C, D, E sıraya giriyor. C ilk. B, A’nın hemen önünde. D, B’den sonra. E, D’den sonra. <b>Üçüncü sırada</b> kim vardır?",["A","B","D","E"],"Sıra: C, B, A, D, E."),
  Q("Bir kutuda yalnız kırmızı, mavi ve yeşil bilye var. Kırmızılar mavilerden, maviler yeşillerden fazla. <b>Kesin</b> olan hangisidir?",["Kırmızı bilyeler en çoktur.","Yeşil bilyeler en çoktur.","Mavi bilyeler en çoktur.","Mavi ve yeşil eşittir."],"Kırmızı > mavi > yeşil."),
  Q("Dünden önceki gün Cuma ise bugünden sonraki gün hangisidir?",["Pazartesi","Pazar","Salı","Cumartesi"],"Bugün Pazar; sonraki gün Pazartesi."),
  Q("“Yağmur yağarsa maç ertelenir.” ve “Maç ertelenmedi.” bilgilerine göre aşağıdakilerden hangisi kesindir?",["Yağmur yağmamıştır.","Yağmur yağmıştır.","Yağmur yağabilir.","Maç iptal edilmiştir."],"Koşul gerçekleşseydi maç ertelenirdi."),
  Q("Ali, Veli’den uzun. Veli, Can’dan uzun. Ayşe, Ali’den uzun. <b>En kısa</b> kim?",["Can","Veli","Ali","Ayşe"],"Ayşe > Ali > Veli > Can."),
  Q("Üç kutu (kırmızı, mavi, yeşil) üst üste duruyor. Mavi, yeşilin altında. Kırmızı ne en üstte ne en altta. <b>En alttaki</b> kutu hangisidir?",["Mavi","Kırmızı","Yeşil","Belirlenemez"],"Yeşil en üstte; kırmızı ortada; mavi en altta.")]},

{id:"8.3.M2",ad:"Sözel Mantık: Koşul, Çıkarım ve Tablo",ac:"T.8.3: Koşullu ve niceleyici önermelerden çıkarım yapar.",b:"muh",
 k:[
 {b:"Koşullu önerme",m:["“Eğer P ise Q” biçimindeki yargıda P doğruysa Q kesin doğrudur. <b>Q yanlışsa P de yanlıştır</b>. Ama Q doğruysa P hakkında kesin hüküm veremeyiz.","Örnek: “Yağmur yağarsa yer ıslanır.” Yer ıslanmadıysa, yağmur yağmamıştır. Yer ıslandıysa yağmur yağmış olabilir ama başka nedenler de olabilir."],k:"Sonuç yoksa neden de yoktur.",g:()=>Vzincir({t:"Koşul zinciri",a:[["P: Yağmur yağar","var(--su)"],["Q: Yer ıslanır","var(--isaret)"],["Q yok → P yok","var(--dogru)"]]})},
 {b:"Hepsi, bazı, hiçbiri",m:["<b>Hepsi</b> = tamamı; <b>bazı</b> = en az biri (hepsi olabilir de olmayabilir); <b>hiçbiri</b> = tam değil. “Tüm kediler hayvandır.” “Bazı hayvanlar kedidir” çıkarılabilir; “Bazı hayvanlar kedi değildir” çıkarılamaz.","Dikkat: “Bazı” bir ifade doğrulanamıyorsa genellikle yanlış sayılmaz; sadece <b>kesin bilgi</b> sayılmaz."],k:"Kesin bilgi arıyorsan “bazı”ya yaslanma.",g:()=>Vtablo({t:"Niceleyiciler",lw:80,h:["Anlamı"],r:[["Hepsi","tümü"],["Bazı","en az biri"],["Hiçbiri","hiç yok"]]})},
 {b:"Tablo ve veri mantığı",m:["Tabloda verilen sayılardan toplam, fark veya sıralama çıkar. “En çok”, “en az”, “toplamları” sorularında doğru satır ve sütunu seç.","Çok adımlı sorularda ara sonuçları yaz; hızlı hesap yerine dikkatli işlem yap."],k:"Ara sonuçları not al.",g:()=>Vtablo({t:"Puan tablosu",lw:70,h:["1. oyun","2. oyun","Toplam"],r:[["Ali","20","25","45"],["Ayşe","30","10","40"],["Can","15","35","50"]]})}],
 d:[{t:"mc",ad:"Koşullu önermeler",g:"Verilenlere göre kesin sonucu bul.",q:[
   Q("“Ödevini yaparsa oyun oynar.” Ali oyun oynamadı. Bu bilgiye göre <b>kesin</b> olan hangisidir?",["Ödevini yapmamıştır.","Ödevini yapmıştır.","Oyun oynamak istememiştir.","Ödevi yoktur."],"Oyun oynamadıysa ödevi yapmamıştır."),
   Q("“Tüm kuşlar uçar.” “Serçe bir kuştur.” Buna göre kesin olan hangisidir?",["Serçe uçar.","Serçe uçmaz.","Bazı kuşlar uçmaz.","Serçe uçamaz."],"Tüm kuşlar uçar; serçe de kuş."),
   Q("Tabloya göre en yüksek toplam puanı kim almıştır?",["Can","Ali","Ayşe","Eşit"],"Can: 15 + 35 = 50.")]},
  {t:"sec",ad:"Doğru çıkarımlar",g:"“Bazı öğrenciler spor yapar. Spor yapanlar sağlıklıdır.” bilgilerine göre doğru olanları seç.",oge:[
   {t:"Bazı öğrenciler sağlıklıdır.",ok:true,w:"Spor yapanlar sağlıklı."},
   {t:"Tüm öğrenciler sağlıklıdır.",ok:false,w:"“Bazı” bilgisi var."},
   {t:"Spor yapan öğrenci vardır.",ok:true,w:"Bazı öğrenciler spor yapar."},
   {t:"Hiçbir öğrenci spor yapmaz.",ok:false,w:"Bazıları yapar."}]}],
 o:[
  Q("“Eğer kar yağarsa okul tatil olur.” Okul tatil oldu. Bu durumda <b>kesin</b> olan hangisidir?",["Kar yağmış olabilir; ancak başka nedenler de olabilir.","Kesinlikle kar yağmıştır.","Kar yağmamıştır.","Hava çok soğuktu."],"Tatil için başka nedenler de olabilir."),
  Q("“Bütün öğrenciler kitap okur.” “Selin bir öğrencidir.” Buna göre hangisi kesindir?",["Selin kitap okur.","Selin kitap okumaz.","Bazı öğrenciler kitap okumaz.","Selin öğretmendir."],"Kural bütün öğrencileri kapsıyor."),
  Q("Bir sınıftaki 30 öğrencinin %40’ı kız ise erkek öğrenci sayısı kaçtır?",["18","12","15","20"],"Erkek %60: 30 × 60 / 100 = 18."),
  Q("“Bazı kediler siyahtır. Tüm siyah hayvanlar gecede görünmez.” bilgilerine göre aşağıdakilerden hangisi <b>çıkarılabilir</b>?",["Bazı kediler gecede görünmez.","Tüm kediler gecede görünmez.","Hiçbir kedi siyah değildir.","Tüm siyahlar kedidir."],"Siyah kediler gecede görünmez."),
  Q("Aşağıdaki tabloya göre <b>en az toplam puan</b> kimdedir?",["Ayşe","Ali","Can","Eşit"],"Ali 45, Ayşe 40, Can 50; en az Ayşe."),
  Q("“Yağmur yağarsa piknik ertelenir.” ve “Piknik ertelendi.” bilgilerinden hangisi <b>kesin değildir</b>?",["Yağmur yağmıştır.","Piknik ertelenmiştir.","Bir piknik planlanmıştır.","Piknik, ertelendiği sırada gerçekleşmemiştir."],"Erteleme başka nedenle de olabilir.")]}
]);
