"use strict";
/* LGS TÜRKÇE · Ünite 6: Fiilimsiler */
REG(8,6,0,[
{id:"8.3.9a",ad:"Fiilimsi Nedir? İsim-fiil, Sıfat-fiil, Zarf-fiil",ac:"T.8.3.9: Fiilimsileri (isim-fiil, sıfat-fiil, zarf-fiil) tanır ve cümledeki işlevini belirler.",b:"dil",
 k:[
 {b:"Fiilimsi: fiilden doğan, ama fiil olmayan sözcük",m:["<b>Fiilimsi (eylemsi)</b>, fiil kökünden türeyen, <b>eylem anlamı taşıyan</b> ama <b>kip ve kişi eki almayan</b> sözcüktür. Cümlede fiil gibi değil, <b>isim, sıfat ya da zarf</b> görevinde kullanılır.","Üç türü vardır: <b>isim-fiil</b>, <b>sıfat-fiil</b>, <b>zarf-fiil</b>. “Okumak, okuyan, okuyarak” hepsi <i>oku-</i> kökünden türemiştir; ama üçünün görevi farklıdır."],k:"Fiilden türeyen ama çekimlenmeyen = fiilimsi.",g:()=>Vzincir({t:"Aynı kök, üç görev",a:[["okumak → isim-fiil","var(--su)"],["okuyan → sıfat-fiil","var(--yes)"],["okuyarak → zarf-fiil","var(--isaret)"]]})},
 {b:"Ekleri ezberle: hızlı tanı",m:["<b>İsim-fiil ekleri:</b> -mak/-mek, -ma/-me, -ış/-iş/-uş/-üş. (okumak, yürüyüş, gelme)","<b>Sıfat-fiil ekleri:</b> -an/-en, -dık/-dik/-duk/-dük, -ecek/-acak, -mez/-maz, -mış/-miş, -ası/-esi, -ar/-er. (gelen, okuduğum, gelecek, bitmez, pişmiş)","<b>Zarf-fiil ekleri:</b> -ıp/-ip/-up/-üp, -arak/-erek, -ınca/-ince, -dıkça/-dikçe, -ken, -madan/-meden, -alı/-eli, -casına. (koşarak, gelince, gülerken)"],k:"Önce eki yakala, sonra görevine bak.",g:()=>Vtablo({t:"Ek tablosu",lw:80,h:["Ekler","Örnek"],r:[["İsim-fiil","-mak -ma -ış","okumak, yürüyüş"],["Sıfat-fiil","-an -dık -ecek -mez","gelen, okuduğum"],["Zarf-fiil","-arak -ıp -ınca -ken","koşarak, gülünce"]]})},
 {b:"Görevi ne?",m:["<b>İsim-fiil</b> ad gibi kullanılır: özne, nesne olur. “<u>Okumak</u> güzeldir.” <b>Sıfat-fiil</b> bir ismi niteler: “<u>Gelen</u> misafir.” <b>Zarf-fiil</b> eylemi zaman, durum ya da tarz bakımından niteler: “<u>Koşarak</u> geldi.”","Hızlı ipucu: Sorulara cevap ver: “Ne?” → isim-fiil, “Nasıl bir?” → sıfat-fiil, “Nasıl/ne zaman?” → zarf-fiil."],k:"Ne? Nasıl bir? Nasıl / ne zaman?",g:()=>Vcum({t:"Üç görev",p:[["Okumak","isim-fiil","var(--su)"],["Gelen","sıfat-fiil","var(--yes)"],["Koşarak","zarf-fiil","var(--isaret)"]]})}],
 d:[{t:"sinif",ad:"Hangi fiilimsi?",g:"Altı kalın sözcük hangi fiilimsi türüdür?",kat:[{id:"i",ad:"İsim-fiil",c:"var(--su)"},{id:"s",ad:"Sıfat-fiil",c:"var(--yes)"},{id:"z",ad:"Zarf-fiil",c:"var(--isaret)"}],oge:[
   {t:"<b>Okumak</b> insanı geliştirir.",k:"i",w:"-mak: isim-fiil."},
   {t:"<b>Gelen</b> misafirleri karşıladı.",k:"s",w:"-en: sıfat-fiil."},
   {t:"Çocuk <b>koşarak</b> okula yetişti.",k:"z",w:"-arak: zarf-fiil."},
   {t:"Okulun <b>yürüyüş</b> yolu temizlendi.",k:"i",w:"-iş: isim-fiil."},
   {t:"<b>Okuduğum</b> kitap çok güzeldi.",k:"s",w:"-dık: sıfat-fiil."},
   {t:"Eve <b>gelince</b> ödevini yaptı.",k:"z",w:"-ince: zarf-fiil."},
   {t:"<b>Gelecek</b> hafta sınav var.",k:"s",w:"-ecek: sıfat-fiil."},
   {t:"<b>Gülerken</b> gözleri parladı.",k:"z",w:"-ken: zarf-fiil."},
   {t:"Onun <b>konuşması</b> beni etkiledi.",k:"i",w:"-ma: isim-fiil."}]},
  {t:"esle",ad:"Ek – tür",g:"Eki, fiilimsi türüyle eşleştir.",cift:[["-mak, -ma, -ış","İsim-fiil"],["-an, -dık, -ecek","Sıfat-fiil"],["-arak, -ıp, -ınca","Zarf-fiil"],["-di, -yor, -acağım","Çekimli fiil eki"]],w:"Kip ve kişi eki alırsa fiildir, fiilimsi değildir."}],
 o:[
  Q("Aşağıdaki cümlelerin hangisinde <b>isim-fiil</b> vardır?",["Okumak insanı geliştirir.","Çocuk koşarak okula gitti.","Gelen misafirleri karşıladı.","Eve gelince ödevini yaptı."],"“Okumak”, -mak ekiyle isim-fiil."),
  Q("“Koşan çocuk yorulmuştu.” cümlesindeki fiilimsi hangi türdendir?",["Sıfat-fiil","İsim-fiil","Zarf-fiil","Fiilimsi değildir"],"-an eki; “çocuğu” niteliyor."),
  Q("“Ali, kitabı okuyarak uyudu.” cümlesinde altı çizili sözcük hangi türdendir?",["Zarf-fiil","İsim-fiil","Sıfat-fiil","Çekimli fiil"],"-arak eki, eylemi nasıl yaptığını bildirir."),
  Q("Aşağıdaki cümlelerin hangisinde <b>fiilimsi yoktur</b>?",["Çocuklar bahçede oynadı.","Yazılı sınavı hatırlayınca heyecanlandı.","Gelen misafirler oturdu.","Yürümek sağlığa iyi gelir."],"“Oynadı” çekimli fiildir."),
  Q("Aşağıdakilerden hangisi <b>sıfat-fiildir</b>?",["Kırılan cam","Kırmak istemedim","Kırarak açtı","Camı kırdı"],"“Kırılan”: -an eki, camı niteliyor."),
  Q("Aşağıdaki eşleştirmelerden hangisi <b>yanlıştır</b>?",["okuyan – isim-fiil","gülerek – zarf-fiil","yazmak – isim-fiil","gelecek – sıfat-fiil"],"“Okuyan”, -an eki ile sıfat-fiildir.")]},

{id:"8.3.9b",ad:"Fiilimsinin Cümledeki İşlevi ve Fiilimsi Grubu",ac:"T.8.3.9: Fiilimsilerin cümledeki işlevini ve fiilimsi grubunu belirler.",b:"dil",
 k:[
 {b:"İsim görevli fiilimsiler",m:["<b>İsim-fiil</b> cümlede ad gibi davranır: özne, nesne, tamlayan olabilir. “<u>Okumak</u> güzeldir.” (özne) “Çocuk <u>koşmayı</u> sever.” (nesne).","<b>Sıfat-fiil</b> bir ismi niteler ya da adlaşır: “<u>Gelen</u> misafir.” “<u>Gelen</u> sevindi.” (adlaşmış sıfat-fiil)."],k:"İsim görevi: özne ve nesne olabilir.",g:()=>Vcum({t:"Özne olan isim-fiil",p:[["Okumak","özne","var(--su)"],["insanı","nesne","var(--yes)"],["geliştirir","yüklem","var(--isaret)"]]})},
 {b:"Zarf-fiil: eylemin zamanı ve tarzı",m:["<b>Zarf-fiiller</b> yüklemin <b>zamanını, durumunu, şeklini, sebebini</b> bildirir. “Eve <u>gelince</u> ara.” (zaman) “<u>Koşarak</u> geldi.” (durum) “<u>Yorulduğu için</u> uyudu.” (sebep)","Zarf-fiil, sadece bir sözcükle sınırlı değildir: “yorulduğu için” gibi bir yapı zarf görevinde olabilir."],k:"Yüklemi niteliyor mu? Zarf-fiildir.",g:()=>Vzincir({t:"Zarf-fiil görevleri",a:[["Zaman: gelince","var(--su)"],["Durum: koşarak","var(--yes)"],["Sebep: yorulup","var(--isaret)"]]})},
 {b:"Fiilimsi grubu",m:["<b>Fiilimsi grubu</b>, fiilimsi ile onunla ilgili sözcüklerden oluşan söz grubudur: “<u>kitap okumak</u>”, “<u>eve gelen</u> misafir”, “<u>hızla koşarak</u>”.","Soruda “fiilimsi grubunu bul” denirse fiilimsiyle <b>doğrudan ilgili</b> sözcükleri seç; cümlenin diğer parçalarını ekleme."],k:"Fiilimsi + onunla bağlı sözcükler = grup.",g:()=>Vcum({t:"Fiilimsi grubu",p:[["Kitap okumak","fiilimsi grubu","var(--su)"],["en sevdiği","","var(--soluk)"],["etkinliktir","yüklem","var(--isaret)"]]})}],
 d:[{t:"sec",ad:"Zarf-fiil avı",g:"Zarf-fiil içeren cümleleri seç.",oge:[
   {t:"Çocuk gülerek odaya girdi.",ok:true,w:"-erek: zarf-fiil."},
   {t:"Annem yemek yaptı.",ok:false,w:"Çekimli fiil."},
   {t:"Ders bitince dışarı çıktık.",ok:true,w:"-ince."},
   {t:"Okula yürüyerek gitti.",ok:true,w:"-erek."},
   {t:"Kitabı masaya koydu.",ok:false,w:"Çekimli fiil."},
   {t:"Ağlayarak odasına çıktı.",ok:true,w:"-arak."}]},
  {t:"esle",ad:"Tür – görev",g:"Fiilimsi türünü görevine eşleştir.",cift:[["İsim-fiil","Ad gibi kullanılır (özne, nesne)"],["Sıfat-fiil","İsmi niteler ya da adlaşır"],["Zarf-fiil","Eylemi zaman/durum yönünden niteler"],["Fiilimsi grubu","Fiilimsi + onunla ilgili sözcükler"]],w:"Görevi bil, türü çıkar."}],
 o:[
  Q("“Okumak insanı geliştirir.” cümlesinde altı çizili <u>okumak</u> fiilimsisi hangi görevdedir?",["Özne","Nesne","Yüklem","Zarf"],"“Ne geliştirir?” sorusunun cevabı: okumak; özne görevinde."),
  Q("“Gelen misafirleri kapıda karşıladı.” cümlesinde <u>gelen</u> sözcüğü hangi görevdedir?",["Misafirleri niteler (sıfat görevi)","Eylemi niteler","Cümlenin yüklemidir","Özne görevindedir"],"Misafirlerin nasıl olduğunu bildirir."),
  Q("“Koşarak okula yetişti.” cümlesindeki <u>koşarak</u> sözcüğü ne bildirir?",["Eylemin yapılış biçimini","Eylemin sebebini","Eylemin zamanını","Eylemin yerini"],"“Nasıl yetişti?” sorusuna yanıt: koşarak."),
  Q("“Eve gelince seni arayacağım.” cümlesinde <u>gelince</u> sözcüğü ne bildirir?",["Zamanı","Durumu","Sebebi","Karşılaştırmayı"],"“Ne zaman arayacağım?”"),
  Q("“Kitap okumak, en sevdiği etkinliktir.” cümlesindeki <b>fiilimsi grubu</b> hangisidir?",["Kitap okumak","En sevdiği etkinliktir","Okumak, en","Kitap"],"Fiilimsi + doğrudan bağlı sözcük: kitap okumak."),
  Q("“Gelmeyen öğrenci sınava giremedi.” cümlesinde <u>gelmeyen</u> sözcüğü nasıl bir görevdedir?",["Öğrenciyi niteleyen sıfat-fiil","Eylemi niteleyen zarf-fiil","İsim-fiil","Çekimli fiil"],"-yen: sıfat-fiil; öğrenciyi niteler.")]},

{id:"8.3.9c",ad:"Fiilimsi mi, Çekimli Fiil mi? Tuzaklar",ac:"T.8.3.9: Fiilimsileri çekimli fiillerden ayırt eder.",b:"dil",
 k:[
 {b:"Çekimli fiilin imzası",m:["<b>Çekimli fiil</b> kip ve kişi eki alır: “Okudum, geliyorsun, gidecekler.” Cümlede genellikle <b>yüklem</b> olur.","<b>Fiilimsi</b> kip ve kişi eki almaz: “okuyan, gelmek, gülerek.” Cümlenin yüklemi olamaz."],k:"Kişi eki varsa fiildir.",g:()=>Vtablo({t:"Ayırt etme",lw:96,h:["Çekimli fiil","Fiilimsi"],r:[["Kişi eki alır",1,0],["Yüklem olur",1,0],["İsim/sıfat/zarf görevi",0,1],["Kip eki",1,0]]})},
 {b:"Ek tuzakları",m:["Bazı ekler iki farklı görevde çıkar: <b>-ma/-me</b> hem olumsuzluk eki (“Gelme!”) hem isim-fiil eki (“Gelme isteği”). Olumsuzluk ekli “gelme”, yüklemdir; isim-fiil ekli “gelme”, bir ad gibi kullanılır.","<b>-mış/-miş</b> hem geçmiş zaman eki (“Yemek pişmiş.”) hem sıfat-fiil eki (“pişmiş yemek”) olabilir: yüklemse çekimli fiil, isim önündeyse sıfat-fiil."],k:"Aynı ek, cümledeki göreve göre ayrılır.",g:()=>Vparag({t:"Aynı ek, iki görev",b:[["-ma: olumsuz","Kapıyı açma! → yüklem","var(--yanlis)"],["-ma: isim-fiil","Açma isteği → ad gibi","var(--su)"],["-miş: çekimli","Yemek pişmiş. → yüklem","var(--gun)"],["-miş: sıfat-fiil","Pişmiş yemek → niteleme","var(--yes)"]],rh:42})},
 {b:"Hızlı kontrol",m:["Soruda fiilimsiyi bulmak için: 1) Eki yakala. 2) Cümleden çıkarınca cümlenin anlamı bozuluyor mu? 3) Yüklem mi, değil mi? Yüklem olan çekimli fiildir.","Bir cümlede birden çok fiilimsi bulunabilir: “Koşarak gelen çocuk, yorulunca oturdu.” → <i>koşarak</i> (zarf-fiil), <i>gelen</i> (sıfat-fiil), <i>yorulunca</i> (zarf-fiil)."],k:"Önce yüklemi bul, geri kalanı tara.",g:()=>Vzincir({t:"Kontrol listesi",a:[["Eki yakala","var(--soluk)"],["Yüklem mi?","var(--su)"],["Değilse: türünü belirle","var(--dogru)"]]})}],
 d:[{t:"sinif",ad:"Fiilimsi mi, çekimli fiil mi?",g:"Altı kalın sözcük hangi gruptan?",kat:[{id:"c",ad:"Çekimli fiil",c:"var(--gun)"},{id:"f",ad:"Fiilimsi",c:"var(--yes)"}],oge:[
   {t:"Çocuklar bahçede <b>oynadı</b>.",k:"c",w:"-dı: kip eki, yüklem."},
   {t:"<b>Oynayan</b> çocuklar çok mutluydu.",k:"f",w:"-an: sıfat-fiil."},
   {t:"Yemek çoktan <b>pişmiş</b>.",k:"c",w:"Yüklem, haber kipi."},
   {t:"<b>Pişmiş</b> yemeği sofraya koydu.",k:"f",w:"Yemeği niteliyor."},
   {t:"Okula <b>yürüyerek</b> gitti.",k:"f",w:"-erek: zarf-fiil."},
   {t:"<b>Gidiyorum</b>, merak etme.",k:"c",w:"-yor kip + -um kişi."},
   {t:"<b>Gülmek</b> sağlığa iyi gelir.",k:"f",w:"-mek: isim-fiil."},
   {t:"Kapıyı <b>açma</b>!",k:"c",w:"Olumsuz emir; yüklem."}]},
  {t:"sec",ad:"Fiilimsi içerenler",g:"Fiilimsi bulunan cümleleri seç.",oge:[
   {t:"Gelen misafirler hemen oturdu.",ok:true,w:"“Gelen”: sıfat-fiil."},
   {t:"Annem akşam yemeği hazırladı.",ok:false,w:"Fiilimsi yok."},
   {t:"Kitap okumak, dünyayı büyütür.",ok:true,w:"“Okumak”: isim-fiil."},
   {t:"Kardeşim sabah erken uyandı.",ok:false,w:"Çekimli fiil."},
   {t:"Gülünce yüzü aydınlandı.",ok:true,w:"“Gülünce”: zarf-fiil."},
   {t:"Öğretmen tahtaya yazı yazdı.",ok:false,w:"Fiilimsi yok."}]}],
 o:[
  Q("Aşağıdaki cümlelerin hangisinde altı çizili sözcük <b>fiilimsi değildir</b>?",["Misafirler akşam <u>geldi</u>.","<u>Gelen</u> misafirleri karşıladı.","Eve <u>gelince</u> ara.","<u>Gelmek</u> kolay, kalmak zor."],"“Geldi”: kip eki alan çekimli fiil, yüklem."),
  Q("Aşağıdaki cümlelerin hangisinde altı çizili <b>-ma</b> eki <b>isim-fiil</b> ekidir?",["Sınavı kazanma <u>isteği</u> onu çalıştırdı.","Kapıyı açma!","Ödevini yapmamış.","Bakma bana öyle."],"“Kazanma isteği”: eylemi ad yapan isim-fiil eki; diğerleri olumsuzluk eki."),
  Q("Hangi cümlede <u>pişmiş</u> sözcüğü <b>sıfat-fiildir</b>?",["Pişmiş yemeği sofraya koydu.","Yemek çoktan pişmiş.","Yemek çok güzel pişmiş.","Biz pişmişiz."],"“Pişmiş yemek”: isim niteleniyor; sıfat-fiil."),
  Q("Aşağıdaki cümlelerin hangisinde <b>birden fazla fiilimsi</b> vardır?",["Koşarak gelen çocuk, yorulunca oturdu.","Yürümek sağlıklıdır.","Gelen misafir oturdu.","Bahçede oynadılar."],"Koşarak, gelen, yorulunca: üç fiilimsi."),
  Q("Aşağıdakilerden hangisi <b>zarf-fiil eki değildir</b>?",["-an","-ıp","-arak","-ınca"],"“-an” sıfat-fiil ekidir."),
  Q("Aşağıdaki cümlelerin hangisinde <b>zarf-fiil</b> vardır?",["Çocuk koşarak geldi.","Okumak sağlıklıdır.","Gelen misafirler oturdu.","Biz parka gittik."],"“Koşarak”: eylemi niteleyen zarf-fiil.")]}
]);
