(function(){"use strict";
const {BT}=window.YZH;
const LST=[];const CFG={ders:"FELSEFE",kisa:"Felsefe",sinif:11,kod:"FEL.11",sure:40};
(window.YZSET=window.YZSET||[]).push({cfg:CFG,list:LST});
const sum=a=>a.reduce((x,y)=>x+y.p,0);
const KR=(p,...l)=>{const n=l.length,b=Math.floor(p/n);return l.map((t,i)=>[t,i<n-1?b:p-b*(n-1)])};
const dist=(t,n)=>Array.from({length:n},(_,i)=>Math.floor(t/n)+(i<t%n?1:0));const pts=n=>dist(100,n);
const RENK=["#2A7F9E","#7A5BA8","#2E7A52","#C2603B","#B8860B","#C0506B"];
const Q=(k,b,c,s)=>[k,b,c,s];
const PUSH=(i,baslik,tema,giris,qs)=>{const P=pts(qs.length);
 const q=qs.map((x,j)=>{const sp=dist(P[j],x[3].length);const a=x[3].map((t,m)=>({s:t[0],p:sp[m],kr:KR(sp[m],...t.slice(2)),o:t[1]}));return{k:"FEL."+x[0],b:x[1],c:x[2],p:P[j],a}});
 q.forEach(x=>{if(sum(x.a)!==x.p)console.error("PUAN HATASI 11",baslik,x.k)});
 LST.push({id:"f11_"+i,no:i,baslik,tema,renk:RENK[i-1],giris,q})};
const R=t=>`<div style="border-left:4px solid #7A5BA8;background:rgba(122,91,168,.09);padding:8px 10px;border-radius:6px;margin:6px 0">${t}</div>`;
window.YZF11={PUSH,Q,BT,R,F:{}};
})();
(function(){"use strict";const {Q,BT,R,F}=window.YZF11;
/* 11.1.1 Çevre ile ilgili felsefi soru ve problemler */
F.C11=[
Q("11.1.1","Doğanın değeri",`${R("Bir orman, kereste sağladığı için mi yoksa var olduğu için mi değerlidir? Bazı düşünürlere göre doğa yalnızca insana yaradığı için değerlidir; bazılarına göre canlıların ve ekosistemin kendi başına bir değeri vardır.")}`,[
 ["Metinde geçen araçsal değer ve içsel değer kavramlarını örnekle açıklayınız.","Araçsal değer: bir şeyin başka bir amaca hizmet etmesiyle kazandığı değer (kereste için orman). İçsel değer: bir şeyin kendi varlığı nedeniyle taşıdığı değer (orman canlılarının yaşam hakkı).","Araçsal değer","İçsel değer"],
 ["Çevre sorunlarına bakışta bu iki değer anlayışı nasıl farklı sonuçlar doğurur?","Araçsal değer anlayışı doğayı kaynak olarak görüp kullanmayı öne çıkarır; içsel değer anlayışı korunmasını ve sınırlanmış kullanımı savunur.","Birinci yaklaşımın sonucu","İkinci yaklaşımın sonucu"]]),
Q("11.1.1","Çevre yaklaşımları",`${BT(["Yaklaşım","Temel görüş"],[["İnsan merkezli","Doğa insan yararı için değerlidir."],["Yaşam merkezli","Her canlı yaşam hakkına sahiptir."],["Ekosistem merkezli","Bütün ekosistemin dengesi önceliklidir."]])}`,[
 ["Her yaklaşımın bir çevre sorununa (örneğin bir ormanın tarla açmak için kesilmesi) nasıl yaklaşacağını yazınız.","İnsan merkezli: insana yarar sağlıyorsa kabul edilebilir; yaşam merkezli: canlıların yaşamını yok ettiği için sorunlu; ekosistem merkezli: ekosistemin dengesini bozduğu için sakıncalı.","İnsan merkezli","Yaşam ve ekosistem merkezli"],
 ["Bu üç yaklaşım arasındaki temel ayrımı tek cümleyle belirtiniz.","Ahlaki değerin kimde/neyde aranacağı: insan, bütün canlılar ya da ekosistem bütünü.","Ayrım","Gerekçe"]]),
Q("11.1.1","Gelecek kuşaklara karşı sorumluluk",`${R("Bir ülke, kullanımı bugün kâr getiren ama yirmi yıl sonra tükenecek bir su kaynağını aşırı kullanıyor. Gelecek nesiller henüz yaşamadığı için karara katılamıyor.")}`,[
 ["Bu durumda ortaya çıkan felsefi problemi belirtiniz.","Bugünkü insanların kararlarının henüz var olmayan insanlara karşı ahlaki sorumluluğu olup olmadığı problemi (nesiller arası adalet).","Problemi belirtme","Gerekçe"],
 ["Bu problem için karşıt iki görüşü yazınız.","Sorumluluğu savunan: gelecek kuşakların da hakları vardır; sorumluluğu reddeden: henüz var olmayanlara karşı yükümlülük olmaz, önce bugünün ihtiyaçları gelir.","Sorumluluk görüşü","Karşıt görüş"]]),
Q("11.1.1","İnsan doğanın neresindedir?",`${R("Bazı düşünürler insanı doğanın bir parçası sayar, bazıları ise insanı doğadan ayrı ve doğaya hükmeden bir varlık olarak görür.")}`,[
 ["İnsanın doğayla ilişkisine dair bu iki görüşü karşılaştırınız.","Parça görüşünde insan ekosisteme bağımlı ve sorumludur; ayrı görüşte insan doğayı kullanma hakkına sahip bir üstün varlık sayılır.","Parça görüşü","Ayrı görüş"],
 ["Bu görüşlerin çevre sorunlarına bakışı nasıl etkilediğini örnekle yazınız.","Parça görüşü korumayı, ayrı görüş kullanımı öne çıkarır; örneğin ormanlarda sınırlı kullanım mı yoksa serbest işletme mi tercih edileceği.","Etki","Örnek"]])];
/* 11.1.2 Çevre sorunlarıyla ilgili felsefi düşünce */
F.C12=[
Q("11.1.2","Plastik ve tüketim ahlakı",`${R("Bir market zinciri tek kullanımlık poşet vermeyi sürdürüyor; müşteriler kolaylık istediği için satışlar artıyor. Plastik atıklar denizlere ulaşıyor.")}`,[
 ["Tüketici, market ve devlet için ayrı birer sorumluluk belirtiniz.","Tüketici: bez çanta kullanmak; market: poşet yerine alternatifler sunmak ve geri dönüşümü desteklemek; devlet: düzenleme ve denetim.","Tüketici","Market ve devlet"],
 ["Bu sorun hakkındaki kendi felsefi görüşünüzü bir ahlaki ilkeye dayandırarak yazınız.","Doğaya zarar vermeme ilkesine dayanarak plastik kullanımının sınırlandırılması gerektiğini savunabilir; ya da özgürlük ilkesiyle bireysel tercihi öne çıkarıp eğitime vurgu yapabilir.","Görüş","Ahlaki ilke"]]),
Q("11.1.2","Kalkınma mı, doğa mı?",`${R("Bir ilçede kömür santrali kurulması planlanıyor: yeni iş imkânları doğacak ama hava ve su kirliliği riski artacak. Yöre halkı ikiye bölünmüş durumda.")}`,[
 ["İnsan merkezli ve ekosistem merkezli iki bakış açısıyla karara nasıl yaklaşılır?","İnsan merkezli: istihdam ve gelir öne çıkar ama insan sağlığı da hesaba katılır; ekosistem merkezli: ekosistem bütünlüğü ve biyoçeşitlilik zarar göreceğinden proje reddedilir.","İnsan merkezli","Ekosistem merkezli"],
 ["Sizce hangi ölçütle karar verilmelidir? Gerekçenizi yazınız.","Öğrencinin seçeceği bir ölçüt (kalıcı zarar, gelecek kuşaklar, toplumsal fayda) ile tutarlı gerekçe.","Ölçüt","Gerekçelendirme"]]),
Q("11.1.2","İklim değişikliği ve bireysel sorumluluk",`${R("“Tek başıma ne yapabilirim ki, sorun küresel!” diyen biri, iklim değişikliği karşısında bireysel çabaların anlamsız olduğunu düşünüyor.")}`,[
 ["Bu görüşe karşı bir felsefi gerekçe ileri sürünüz.","Ahlaki sorumluluk yalnızca sonuca değil eyleme de bağlıdır; bireysel davranışlar toplam etkiyi oluşturur ve başkalarına örnek olur.","Karşı gerekçe","Gerekçeyi açma"],
 ["Bireysel ve toplumsal sorumluluğu birbirinden ayırarak birer örnek veriniz.","Bireysel: enerji tasarrufu; toplumsal: yenilenebilir enerji yatırımı ve yasal düzenleme.","Bireysel örnek","Toplumsal örnek"]]),
Q("11.1.2","Baraj ve yöre halkı",`${R("Bir vadide baraj yapılması, elektrik üretimi sağlayacak ama köyleri ve yayla kültürünü sular altında bırakacak.")}`,[
 ["Karar sürecinde dikkate alınması gereken iki değeri belirtiniz.","Toplumsal fayda (enerji) ile doğa ve kültürel mirasın korunması.","Birinci değer","İkinci değer"],
 ["Kendi felsefi düşüncenizi bir ilke ile savununuz.","Örneğin “kalıcı ve geri dönüşsüz zarar vermeme ilkesi”ne dayanarak baraja karşı çıkma ya da alternatifleri araştırma görüşü.","Görüş","İlke ve tutarlılık"]])];
/* 11.2.1 Teknoloji ile ilgili felsefi soru ve problemler */
F.T21=[
Q("11.2.1","Teknoloji nedir? Araç mı, amaç mı?",`${R("Bir görüşe göre teknoloji insanın amaçlarına hizmet eden tarafsız bir araçtır; bir diğerine göre ise teknoloji toplumu ve düşünmeyi kendi mantığına göre biçimlendirir.")}`,[
 ["Metindeki iki görüşü adlandırarak kısaca açıklayınız.","Araçsalcı görüş: teknoloji kullanıcının amacına göre iyi ya da kötü olur; belirleyici görüş: teknoloji yaşamı ve değerleri dönüştürür.","Araçsalcı görüş","Belirleyici görüş"],
 ["Akıllı telefonları bu iki görüş açısından değerlendiriniz.","Araçsalcı: kullanıma bağlı olarak yararlı/zararlı; belirleyici: dikkat ve iletişim alışkanlıklarını herkes için değiştirmektedir.","Araçsalcı yorum","Belirleyici yorum"]]),
Q("11.2.1","Yapay zekâ ve sorumluluk",`${R("Bir hastanede yapay zekâ destekli bir yazılım yanlış teşhis önerdi ve hasta zarar gördü. Yazılımı geliştirenler, hastane ve doktor birbirini suçluyor.")}`,[
 ["Bu durumda ortaya çıkan felsefi soruyu belirtiniz.","Kararı insan değil bir yazılım yönlendirdiğinde ahlaki ve hukuki sorumluluğun kime ait olduğu sorusu.","Soru","Gerekçe"],
 ["Sorumluluğun paylaşılması gerektiğini savunan bir gerekçe yazınız.","Geliştiricinin güvenli tasarımı, hastanenin denetimi ve doktorun son kararı birlikte sonucu belirler.","Gerekçe","Örnekle ilişki"]]),
Q("11.2.1","Bilim ve teknoloji ilişkisi",`${BT(["Alan","Temel amaç"],[["Bilim","Doğayı anlamak ve açıklamak"],["Teknoloji","Bilgiyi insan ihtiyaçlarına uygulamak"]])}`,[
 ["Tablodaki bilgiye göre bilim ile teknoloji arasındaki ilişkiyi bir örnekle açıklayınız.","Bilimsel bilgi (elektrik bilgisi) teknolojik ürünün (ampul) temelini oluşturur; teknoloji de yeni araçlarla (mikroskop) bilimi geliştirir.","İlişkiyi belirtme","Örnek"],
 ["Teknolojinin her zaman bilimden sonra geldiğini söylemek doğru mudur? Tartışınız.","Hayır; çoğu zaman pratik buluşlar (buhar makinesi) bilimsel açıklamadan önce gelmiştir; ikisi karşılıklı etkileşir.","Yanıt","Gerekçe"]]),
Q("11.2.1","Teknoloji tarafsız mı?",`${R("Bir kimse, “Bıçak ya yemek yapmak ya da yaralamak için kullanılır; suç bıçağın değil kullananındır.” diyor. Bir başkası, “Gözetim kameraları var olduğu için gözetlenmeyi normal sayar hâle geldik.” diyor.")}`,[
 ["İki görüşün teknolojinin tarafsızlığı konusundaki farkını belirtiniz.","İlki teknolojiyi tarafsız araç sayar; ikincisi teknolojinin davranışı ve değerleri dönüştürdüğünü savunur.","Birinci görüş","İkinci görüş"],
 ["Bu soruyu tartışırken hangi örnek teknolojiyi seçerdiniz? Neden?","Sosyal medya algoritmaları gibi teknolojilerin hem araç olması hem de kullanıcının davranışlarını biçimlendirmesi.","Örnek","Gerekçe"]])];
/* 11.2.2 Teknoloji ve hayat ilişkisiyle ilgili felsefi düşünce */
F.T22=[
Q("11.2.2","Mahremiyet ve sosyal medya",`${R("Bir genç, sosyal medyada paylaştığı fotoğrafların bir reklam şirketi tarafından kişisel tercihlerini çıkarmak için kullanıldığını öğreniyor.")}`,[
 ["Bu durumda hangi değerler çatışıyor?","Bireyin mahremiyeti ve özerkliği ile şirketin ticari çıkarı/hizmetin ücretsizliği.","Birinci değer","Karşıt değer"],
 ["Kendi felsefi görüşünüzü bir ilkeyle savununuz.","Örneğin kişinin verisi üzerinde karar hakkı olduğu ilkesine dayanarak açık rıza ve şeffaflık gerektiğini savunma.","Görüş","İlke"]]),
Q("11.2.2","Otonom aracın ikilemi",`${R("Sürücüsüz bir araç, fren yapamazsa ya yolun karşısındaki iki yayaya ya da araçtaki bir yolcuya çarpacak. Programlamayı kim, hangi ilkeyle yapmalı?")}`,[
 ["Yararcılık (en çok kişinin yararı) ve ödev ahlakı (kişiyi araç olarak kullanmama) açısından iki farklı yanıtı yazınız.","Yararcılık: iki kişiyi kurtarmak için tek kişi feda edilir; ödev ahlakı: kimse başkasının kurtuluşu için araç yapılamaz, bu nedenle seçim ahlaken sorunludur.","Yararcı yanıt","Ödev ahlakı yanıtı"],
 ["Siz hangi çözümü savunurdunuz? Gerekçelendiriniz.","Tutarlı bir gerekçeyle (örneğin kazayı önleyecek güvenlik standartları, şeffaf kurallar) verilen görüş.","Görüş","Gerekçe"]]),
Q("11.2.2","Dijital bağımlılık ve özgürlük",`${R("Bir uygulama, kullanıcının dikkatini mümkün olduğunca uzun süre tutmak için tasarlanmıştır; bildirimler ve sonsuz kaydırma kullanır. Kullanıcı “kendi isteğimle kullanıyorum” diyor.")}`,[
 ["Bu durumda özgürlük kavramı nasıl sorgulanır?","Davranışın dış etkilerle yönlendirildiği durumda tercihin gerçekten özgür olup olmadığı sorgulanır; özgürlük sadece istemek değil, bilinçli seçmektir.","Özgürlük kavramı","Örnekle ilişki"],
 ["Teknolojiyi kendi yaşamınızda sınırlamak için bir ilke belirleyiniz.","Örneğin “ihtiyacıma hizmet ediyorsa kullanırım, beni yönlendiriyorsa sınırlarım” ilkesi ve uygulaması.","İlke","Uygulama"]]),
Q("11.2.2","Gen teknolojisinin sınırı",`${R("Bilim insanları, kalıtsal bir hastalığı önlemek için gen düzenleme teknolojisini kullanabiliyor. Bu teknolojinin insan embriyosunda kullanılması tartışılıyor.")}`,[
 ["Teknolojinin yararı ile ahlaki riskini belirtiniz.","Yarar: hastalıkların önlenmesi; risk: istenmeyen sonuçlar, eşitsizlik ve insan doğasının dönüştürülmesi.","Yarar","Risk"],
 ["Teknolojik imkânın var olması onun kullanılmasını meşrulaştırır mı? Düşüncenizi yazınız.","Her imkânın otomatik meşru olmadığı, ahlaki ve toplumsal tartışmanın gerekli olduğu gerekçesi.","Görüş","Gerekçe"]])];
/* 11.3.1 Akıl-inanç ilişkisiyle ilgili felsefi soru ve problemler */
F.A31=[
Q("11.3.1","Akıl ve inanç: üç model",`${BT(["Model","Temel görüş"],[["Çatışma","Akıl ve inanç birbirini dışlar."],["Uyum","Akıl ve inanç aynı hakikate ulaşmanın tamamlayıcı yollarıdır."],["Bağımsızlık","İkisi farklı alanlara ait olduğundan çatışmaz."]])}`,[
 ["Her modelin akıl–inanç ilişkisi konusundaki temel görüşünü kendi cümlelerinizle açıklayınız.","Çatışma: biri doğruysa diğeri yanlıştır; uyum: iki alan birbirini destekler; bağımsızlık: ikisi farklı sorulara cevap verir.","Çatışma","Uyum ve bağımsızlık"],
 ["Tablodaki modellerden her biri için bir tarihî ya da günlük örnek veriniz.","Örnek: çatışma — gezegenlerin hareketi tartışması; uyum — İbn Rüşd'ün felsefe–din uyumu; bağımsızlık — bilimin deneysel, inancın değer alanında konuşması.","Birinci örnek","İkinci/üçüncü örnek"]]),
Q("11.3.1","İbn Rüşd ve Gazali",`${R("İbn Rüşd, vahiy ile felsefenin aynı hakikate farklı yollardan ulaştığını savunur. Gazali ise felsefecilerin bazı görüşlerini dinî açıdan eleştirir ve aklın metafizik konulardaki gücünü sorgular.")}`,[
 ["İki düşünürün akıl–inanç ilişkisine bakışını karşılaştırınız.","İbn Rüşd uyumu savunur; Gazali akıl yoluyla bazı metafizik sorulara kesin cevap verilemeyeceğini ileri sürer.","İbn Rüşd","Gazali"],
 ["Bu tartışmanın felsefi problemini yazınız.","Aklın hakikate ulaşmadaki sınırı ve inancın bilgiyle ilişkisi problemi.","Problem","Gerekçe"]]),
Q("11.3.1","Delil ve güven",`${R("Bir hasta, doktoruna güvenerek bir ilaç kullanıyor. Bir başkası ise “Bir şeyi kanıtlayamıyorsam ona inanmam.” diyor.")}`,[
 ["Güvene dayalı inanç ile kanıta dayalı bilgi arasındaki farkı belirtiniz.","Güven, başkasının otoritesine ve tecrübesine dayanır; kanıta dayalı bilgi gözlem ve akıl yürütmeyle doğrulanır.","Güvene dayalı inanç","Kanıta dayalı bilgi"],
 ["“Kanıtlayamıyorsam inanmam.” ilkesi her zaman uygulanabilir mi? Tartışınız.","Günlük yaşamda her şeyi kanıtlamak mümkün değildir; bazı inançlar güvene dayanır, ancak güvenin de gerekçelendirilmesi gerekir.","Uygulanabilirlik","Gerekçe"]]),
Q("11.3.1","Bilim ve inanç",`${R("Bir fizikçi, evrenin başlangıcını bilimsel verilerle inceliyor; aynı kişi dinî inancına da sahip. Bazıları bunun çelişki olduğunu, bazıları ise iki alanın farklı sorulara yanıt verdiğini söylüyor.")}`,[
 ["Bu görüşler hangi akıl–inanç modeline karşılık gelir?","Çelişki diyenler çatışma modeline; farklı sorulara yanıt verdiğini söyleyenler bağımsızlık modeline karşılık gelir.","Çatışma","Bağımsızlık"],
 ["Bilimin yanıtlayamadığı bir soru örneği veriniz.","“Hayatın anlamı nedir?” gibi değer ve anlam soruları deneysel yöntemle cevaplanamaz.","Örnek","Gerekçe"]])];
/* 11.3.2 Akıl-inanç ilişkisiyle ilgili felsefi düşünce */
F.A32=[
Q("11.3.2","Her inanç akılla temellendirilebilir mi?",`${R("“Bir inancın değeri, onu akılla temellendirebilmemize bağlıdır.” diyen birine karşı, “İnanç aklın ulaşamadığı yerde başlar.” diyen biri var.")}`,[
 ["İki görüşü kendi cümlelerinizle özetleyiniz.","Birinci görüş inancın akılla gerekçelendirilmesi gerektiğini; ikincisi inancın aklın sınırının ötesinde işlediğini savunur.","Birinci görüş","İkinci görüş"],
 ["Kendi görüşünüzü gerekçesiyle yazınız.","Tutarlı bir gerekçe ve örnekle (örneğin akıl ve inancın birbirini tamamlaması) verilen görüş.","Görüş","Gerekçelendirme"]]),
Q("11.3.2","Zor zamanlarda inanç",`${R("Büyük bir doğal afetten sonra bazı insanlar inançlarına sarılırken bazıları inançlarını sorgulamaya başlıyor.")}`,[
 ["Her iki tutumun akıl–inanç ilişkisi açısından anlamını yorumlayınız.","İnanca sarılmak psikolojik güven ve anlam arayışıdır; sorgulamak aklın açıklama talebidir; ikisi de insanın anlam arayışını gösterir.","Birinci tutum","İkinci tutum"],
 ["Bu durumda aklın ve inancın hangi işlevleri yerine getirdiğini yazınız.","Akıl: olayı açıklama ve çözüm üretme; inanç: umut, dayanıklılık ve anlam sağlama.","Aklın işlevi","İnancın işlevi"]]),
Q("11.3.2","Aklın sınırları",`${R("İnsan aklı doğayı anlamada büyük başarılar kazanmıştır; yine de varoluşun anlamı, ölüm sonrası gibi sorulara kesin yanıt veremiyor.")}`,[
 ["Aklın bu sorulardaki sınırını nasıl yorumlarsınız?","Akıl deneye ve mantığa dayalı sorularda güçlüdür; deneyimin ötesindeki sorularda kesin sonuç vermeyebilir.","Sınırın tanımı","Örnek"],
 ["Bu sınırlar, inancın var olmasını haklı kılar mı? Gerekçenizi yazınız.","Tutarlı bir yanıt: inanç aklın boş bıraktığı alanı doldurabilir; ancak akla aykırı olmaması ve gerekçelendirilmesi gerekir ya da inancın akıl dışı bir tercih olduğu savunulabilir.","Görüş","Gerekçe"]]),
Q("11.3.2","İnanç çeşitliliği ve hoşgörü",`${R("Bir sınıfta öğrenciler farklı inanç ve düşüncelere sahip. Bir tartışmada herkes kendi inancının akılla desteklendiğini söylüyor.")}`,[
 ["Farklı inançlar karşısında akılcı bir tutum nedir?","Karşı görüşü dinlemek, gerekçelerini sorgulamak ve saygılı bir tartışma yürütmek.","Dinleme/sorgulama","Saygı"],
 ["Bu durumda ortak bir zemin aranırsa hangi ilkelere dayanılabilir?","Mantık kuralları, insan onuruna saygı ve zorlamadan arınmış tartışma gibi ortak ilkeler.","Birinci ilke","İkinci ilke"]])];
})();
(function(){"use strict";const {PUSH,F}=window.YZF11;
const P=(i,b,t,g,m)=>PUSH(i,b,t,g,m.map(([a,k])=>F[a][k]));
P(1,"Doğa ve Teknoloji Üzerine","Çevre ve teknolojiyle ilgili felsefi soru ve düşünceler","Felsefe kulübü, çevre ve teknoloji konusundaki temel soruları tartışıyor.",[["C11",0],["C11",1],["C12",0],["T21",0],["T21",1],["C12",1]]);
P(2,"Doğanın Değeri","Çevre sorunları ve çevre etiği","Bir seminer, doğaya ilişkin değer yargılarını ve çevre sorunlarına verilecek felsefi yanıtları işliyor.",[["C11",2],["C11",3],["C12",2],["C12",3],["T21",2],["T21",3]]);
P(3,"Teknolojinin Aynası","Teknoloji ve çevre sorunları","Okul dergisi teknoloji, çevre ve sorumluluk üzerine bir dosya hazırlıyor.",[["C11",0],["C12",0],["T21",2],["T21",0],["C12",3]]);
P(4,"Yapay Zekâdan Akıl-İnanca","Teknoloji, çevre, akıl ve inanç ünitelerinden karma","Bir felsefe atölyesi 21. yüzyılın felsefi sorularını inceliyor.",[["C12",0],["T21",1],["T22",0],["T22",1],["A31",0],["A32",0]]);
P(5,"Akıl, İnanç ve Teknoloji","Akıl–inanç ve teknolojiyle ilgili felsefi düşünce","Tartışma kulübü, akıl–inanç ilişkisi ile teknoloji etiğini karşılaştırıyor.",[["T21",3],["T22",2],["T22",3],["A31",1],["A31",2],["A32",1]]);
P(6,"Büyük Sorular","Çevre, teknoloji, akıl ve inanç","Üç ünitenin kilit sorularını kapsayan karma yazılı.",[["C11",1],["C12",1],["T22",0],["A31",3],["A32",2],["A32",3]]);
})();
