"use strict";
/* ===== ✍️ Yazarlık Atölyesi: Metin Tamamlama + Anlatıcı Atölyesi (9. sınıf) ===== */
(function(){
const E=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const KAZ="TDE4 · Yazma (yaratıcı yazma) · Metni türüne ve anlatıcı bakış açısına uygun tamamlama";

/* ---------- çizimli sahneler ---------- */
function sahne(gok,ogeler){
 const G={gece:["#0b1d3a","#2c5282"],gunduz:["#7cc6f2","#eaf7ff"],yagmur:["#56657a","#a3b0bf"],dogum:["#f59e42","#ffe8b0"],aksam:["#4d3270","#f4a261"]}[gok]||["#7cc6f2","#eaf7ff"];
 let s=`<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" style="width:100%;display:block;border-radius:14px"><defs><linearGradient id="gk${gok}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${G[0]}"/><stop offset="1" stop-color="${G[1]}"/></linearGradient><radialGradient id="isik"><stop offset="0" stop-color="#fff3b0" stop-opacity=".95"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient></defs><rect width="320" height="180" fill="url(#gk${gok})"/>`;
 if(gok==="gece"){for(let i=0;i<26;i++)s+=`<circle cx="${(i*47+13)%316}" cy="${(i*29+7)%90}" r="${i%4?0.9:1.5}" fill="#fff" opacity="${0.5+i%3*0.2}"/>`;s+=`<circle cx="45" cy="34" r="15" fill="#fdf3c8"/><circle cx="52" cy="30" r="13" fill="#0e2548" opacity=".85"/>`}
 if(gok==="gunduz")s+=`<circle cx="270" cy="34" r="17" fill="#ffd54a"/><circle cx="270" cy="34" r="24" fill="#ffd54a" opacity=".25"/><g fill="#fff" opacity=".9"><ellipse cx="70" cy="40" rx="26" ry="9"/><ellipse cx="88" cy="34" rx="18" ry="9"/><ellipse cx="200" cy="52" rx="22" ry="7"/></g>`;
 if(gok==="dogum")s+=`<circle cx="160" cy="118" r="34" fill="#fff1b8"/><circle cx="160" cy="118" r="50" fill="#fff1b8" opacity=".3"/>`;
 if(gok==="aksam")s+=`<circle cx="230" cy="104" r="26" fill="#ffd9a0" opacity=".95"/>`;
 if(gok==="yagmur"){s+=`<g fill="#e5ebf2" opacity=".85"><ellipse cx="80" cy="30" rx="50" ry="16"/><ellipse cx="190" cy="24" rx="60" ry="18"/><ellipse cx="270" cy="38" rx="40" ry="13"/></g>`}
 const P={
 deniz:()=>`<rect y="118" width="320" height="62" fill="#1e5a96"/><rect y="118" width="320" height="10" fill="#3f86c4" opacity=".7"/><g fill="none" stroke="#fff" stroke-width="1.6" opacity=".4"><path d="M10 136q12-7 24 0t24 0t24 0"/><path d="M180 150q12-7 24 0t24 0t24 0"/><path d="M80 166q12-7 24 0t24 0t24 0"/><path d="M250 132q12-7 24 0t24 0"/></g>`,
 kayalik:()=>`<path d="M200 130q10-22 36-24t52 8q12 6 32 4v54H190z" fill="#4a4e57"/><path d="M215 130q16-12 34-10" stroke="#666b76" stroke-width="3" fill="none"/>`,
 fener:()=>`<polygon points="250,44 0,18 0,72" fill="#fff3b0" opacity=".22"/><polygon points="238,52 262,52 270,126 230,126" fill="#f4f0e8"/><polygon points="234,80 266,80 268,96 232,96" fill="#c0392b"/><polygon points="231,108 269,108 270,126 230,126" fill="#c0392b"/><rect x="240" y="40" width="20" height="13" fill="#ffd54a"/><circle cx="250" cy="46" r="22" fill="url(#isik)"/><polygon points="236,40 264,40 250,26" fill="#8a2f2f"/><rect x="244" y="64" width="12" height="9" fill="#2c3e50"/>`,
 tekne:()=>`<path d="M62 131h94l-14 18H76z" fill="#7a4a24"/><rect x="108" y="82" width="3" height="50" fill="#4a2e17"/><polygon points="113,86 113,126 148,126" fill="#f6f0e4"/><polygon points="106,92 106,126 80,126" fill="#e8dfcd"/><polygon points="111,82 124,87 111,92" fill="#e4572e"/>`,
 sokak:()=>`<rect y="128" width="320" height="52" fill="#3a3f4a"/><path d="M0 180L110 128h100L320 180z" fill="#2f333d"/><g fill="#1f2430"><rect x="4" y="52" width="64" height="76"/><rect x="250" y="40" width="66" height="88"/><rect x="74" y="78" width="40" height="50"/></g><g fill="#ffcf5a"><rect x="12" y="62" width="10" height="12"/><rect x="30" y="62" width="10" height="12"/><rect x="48" y="92" width="10" height="12"/><rect x="12" y="92" width="10" height="12"/><rect x="262" y="52" width="10" height="12"/><rect x="284" y="82" width="10" height="12"/><rect x="262" y="82" width="10" height="12"/><rect x="84" y="90" width="9" height="11" opacity=".6"/></g><rect x="176" y="62" width="4" height="70" fill="#20242c"/><circle cx="178" cy="60" r="26" fill="url(#isik)"/><circle cx="178" cy="60" r="6" fill="#fff3b0"/>`,
 yagmur:()=>{let g='<g stroke="#d6e6f5" stroke-width="1.2" opacity=".7">';for(let i=0;i<46;i++)g+=`<line x1="${(i*37)%320}" y1="${(i*23)%150}" x2="${(i*37)%320-5}" y2="${(i*23)%150+12}"/>`;return g+"</g>"},
 insan:()=>`<g transform="translate(128 96)"><circle cx="0" cy="14" r="7" fill="#f2c9a0"/><rect x="-8" y="21" width="16" height="26" rx="5" fill="#2b4c7e"/><rect x="-7" y="46" width="5" height="16" fill="#222"/><rect x="2" y="46" width="5" height="16" fill="#222"/></g>`,
 semsiye:()=>`<g transform="translate(128 96)"><path d="M-24 6q24-34 48 0z" fill="#c0392b"/><line x1="0" y1="6" x2="0" y2="22" stroke="#444" stroke-width="2"/></g>`,
 dag:()=>`<polygon points="-10,126 90,36 190,126" fill="#6b7a8f"/><polygon points="120,126 220,22 330,126" fill="#58677c"/><polygon points="90,36 72,58 84,54 92,62 100,52 108,58" fill="#fff"/><polygon points="220,22 200,48 212,44 222,54 232,44 242,50" fill="#fff"/><rect y="124" width="320" height="56" fill="#4f7d3a"/><path d="M0 140q80-18 160 0t160-6v46H0z" fill="#5f9145"/>`,
 patika:()=>`<path d="M146 180q-16-28 22-42t46-30" stroke="#d9b77c" stroke-width="12" fill="none" stroke-linecap="round"/>`,
 yuruyen:()=>`<g transform="translate(176 104)"><circle cx="0" cy="12" r="6" fill="#f2c9a0"/><rect x="-6" y="18" width="12" height="20" rx="4" fill="#d35400"/><rect x="-14" y="19" width="8" height="16" rx="3" fill="#2c3e50"/><rect x="-5" y="37" width="4" height="13" fill="#222"/><rect x="1" y="37" width="4" height="13" fill="#222"/></g>`,
 agac:()=>`<rect x="70" y="80" width="14" height="60" fill="#6b4423"/><path d="M84 96q30-4 44-22" stroke="#6b4423" stroke-width="7" fill="none"/><g fill="#3f8f3a"><circle cx="77" cy="64" r="30"/><circle cx="54" cy="80" r="22"/><circle cx="102" cy="78" r="22"/></g><rect y="138" width="320" height="42" fill="#5a8f3d"/>`,
 karga:()=>`<g transform="translate(120 64)"><ellipse cx="0" cy="0" rx="14" ry="10" fill="#1c1c24"/><circle cx="12" cy="-8" r="7" fill="#1c1c24"/><polygon points="18,-9 28,-6 18,-4" fill="#f1c40f"/><circle cx="14" cy="-9" r="1.4" fill="#fff"/><polygon points="-14,0 -26,6 -14,6" fill="#1c1c24"/><rect x="26" y="-5" width="8" height="7" rx="1" fill="#f3d36b"/></g>`,
 tilki:()=>`<g transform="translate(206 128)"><ellipse cx="0" cy="0" rx="24" ry="12" fill="#e2701d"/><circle cx="-24" cy="-6" r="10" fill="#e2701d"/><polygon points="-30,-14 -27,-26 -21,-14" fill="#e2701d"/><polygon points="-22,-14 -16,-24 -14,-12" fill="#e2701d"/><ellipse cx="-31" cy="-3" rx="5" ry="3" fill="#fff"/><circle cx="-26" cy="-8" r="1.3" fill="#222"/><path d="M22 -2q26-16 34 6q-8 10-34 4z" fill="#e2701d"/><path d="M48 -4q8 2 8 6q-4 4-10 3z" fill="#fff"/><rect x="-14" y="8" width="5" height="12" fill="#a8480f"/><rect x="8" y="8" width="5" height="12" fill="#a8480f"/></g>`,
 okul:()=>`<rect x="50" y="64" width="220" height="86" fill="#c46a45"/><polygon points="40,64 160,24 280,64" fill="#7a3a2a"/><rect x="144" y="100" width="32" height="50" fill="#5a2c1e"/><g fill="#ffe9a8"><rect x="66" y="80" width="24" height="26"/><rect x="104" y="80" width="24" height="26"/><rect x="192" y="80" width="24" height="26"/><rect x="230" y="80" width="24" height="26"/></g><line x1="160" y1="24" x2="160" y2="4" stroke="#444" stroke-width="2"/><polygon points="160,4 184,10 160,16" fill="#d62828"/><rect y="150" width="320" height="30" fill="#7da35a"/>`,
 cerceve:()=>`<rect x="86" y="22" width="148" height="132" rx="4" fill="#6b4423"/><rect x="98" y="34" width="124" height="108" fill="#d9c7a1"/><g fill="#5b4630"><circle cx="140" cy="76" r="9"/><rect x="130" y="86" width="20" height="40" rx="6"/><circle cx="182" cy="86" r="7"/><rect x="174" y="94" width="16" height="32" rx="5"/></g><rect x="98" y="34" width="124" height="108" fill="none" stroke="#b79e72" stroke-width="2"/>`,
 cit:()=>{let g='<rect y="140" width="320" height="40" fill="#5a8f3d"/><rect y="118" width="320" height="4" fill="#c8a36a"/><rect y="132" width="320" height="4" fill="#c8a36a"/>';for(let i=0;i<22;i++)g+=`<polygon points="${i*15},146 ${i*15},112 ${i*15+5},106 ${i*15+10},112 ${i*15+10},146" fill="#e2c28e"/>`;return g},
 ev:()=>`<rect x="190" y="70" width="90" height="70" fill="#e8d8b4"/><polygon points="180,72 235,34 290,72" fill="#a8452b"/><rect x="224" y="100" width="22" height="40" fill="#6b4423"/><rect x="200" y="86" width="16" height="16" fill="#9ed0ee"/><rect x="254" y="86" width="16" height="16" fill="#9ed0ee"/><rect y="138" width="320" height="42" fill="#5a8f3d"/>`,
 cicek:()=>{let g="";[[30,160],[58,168],[92,158],[126,170],[150,160]].forEach((p,i)=>{g+=`<line x1="${p[0]}" y1="${p[1]}" x2="${p[0]}" y2="${p[1]+14}" stroke="#2e7d32" stroke-width="2"/><circle cx="${p[0]}" cy="${p[1]}" r="5" fill="${["#e84393","#f1c40f","#e74c3c","#9b59b6","#fd79a8"][i]}"/><circle cx="${p[0]}" cy="${p[1]}" r="2" fill="#fff3b0"/>`});return g},
 pencere:()=>`<rect x="100" y="20" width="120" height="140" rx="6" fill="#7b5a36"/><rect x="110" y="30" width="100" height="120" fill="#bfe3f7"/><line x1="160" y1="30" x2="160" y2="150" stroke="#7b5a36" stroke-width="4"/><line x1="110" y1="90" x2="210" y2="90" stroke="#7b5a36" stroke-width="4"/><circle cx="130" cy="58" r="5" fill="#fff" opacity=".8"/><path d="M180 64q4 9 0 14q-4-5 0-14" fill="#fff" opacity=".8"/>`,
 tren:()=>`<rect y="128" width="320" height="52" fill="#6a7b4d"/><rect y="146" width="320" height="4" fill="#555"/><rect y="156" width="320" height="4" fill="#555"/><g><rect x="30" y="94" width="190" height="42" rx="6" fill="#b83c32"/><g fill="#ffe9a8"><rect x="44" y="102" width="22" height="16"/><rect x="76" y="102" width="22" height="16"/><rect x="108" y="102" width="22" height="16"/><rect x="140" y="102" width="22" height="16"/><rect x="172" y="102" width="22" height="16"/></g><rect x="220" y="86" width="48" height="50" rx="5" fill="#8a2a22"/><rect x="232" y="96" width="22" height="16" fill="#ffe9a8"/><rect x="262" y="78" width="12" height="18" fill="#444"/><circle cx="52" cy="140" r="7" fill="#222"/><circle cx="110" cy="140" r="7" fill="#222"/><circle cx="170" cy="140" r="7" fill="#222"/><circle cx="244" cy="140" r="8" fill="#222"/></g><g fill="#e8e8e8" opacity=".8"><circle cx="270" cy="68" r="9"/><circle cx="284" cy="54" r="12"/><circle cx="304" cy="40" r="15"/></g>`
 };
 ogeler.forEach(o=>{if(P[o])s+=P[o]()});
 return s+"</svg>"}

/* ---------- etkinlikler ---------- */
const TAM=[
{id:"w1",tur:"Hikâye",tema:2,ip:{t:"gorsel",gok:"gece",o:["deniz","kayalik","fener","tekne"],alt:"Gece, denizde küçük bir tekne ve uzakta bir fener"},
 bas:"Fenerin ışığı o gece her zamankinden soluktu. Yaşlı Hasan, küçük teknesinin halatını çözerken içinde tuhaf bir huzursuzluk duydu. Karanlığa baktı ve …",min:45,anah:["fener","deniz","ışık","tekne","dalga","karanlık"],
 ornek:"… dalgaların arasında kısa bir çığlık duyduğunu sandı. Küreklere asıldı. Ay bulutların ardına saklanmış, yalnızca fenerin zayıf ışığı yolu gösteriyordu. Biraz sonra suda bir şeyin kıpırdadığını gördü: yolunu kaybetmiş genç bir balıkçıydı bu. Hasan elini uzattı, onu teknesine çekti. O gece fenerin neden solduğunu anladı: ışık, birine yol göstermek için hâlâ yanıyordu."},
{id:"w2",tur:"Anı",tema:2,ip:{t:"gorsel",gok:"yagmur",o:["sokak","yagmur","insan","semsiye"],alt:"Yağmurlu bir akşam, ışıklı sokakta şemsiyeli biri"},
 bas:"O yağmurlu akşamı hiç unutmam. Okuldan çıkmış, şemsiyem olmadığı için yağmurun altında eve yürüyordum. Tam köşeyi dönerken …",min:45,anah:["yağmur","şemsiye","sokak","ıslak","akşam"],
 ornek:"… karşıma yaşlı bir komşumuz çıktı. Elindeki büyük şemsiyeyi bana uzatıp “Islanma evladım,” dedi. Önce çekindim, sonra yan yana yürümeye başladık. Yol boyunca bana kendi çocukluğunu anlattı. Eve vardığımda üstüm hâlâ biraz ıslaktı ama içim sıcacıktı. O akşam, küçük bir iyiliğin insanı nasıl ısıttığını öğrendim."},
{id:"w3",tur:"Gezi yazısı",tema:3,ip:{t:"gorsel",gok:"dogum",o:["dag","patika","yuruyen"],alt:"Gün doğarken dağ patikasında yürüyen bir gezgin"},
 bas:"Sabahın ilk ışıklarıyla patikaya adım attığımda dağ henüz uykusundaydı. Çam kokusu ve uzaktan gelen bir su sesi eşliğinde yürümeye başladım. Yolun ilk dönemecinde …",min:45,anah:["dağ","patika","yürü","manzara","koku","ses"],
 ornek:"… bütün vadi önümde açıldı. Aşağıda sisin içinde küçük bir köy, yukarıda karlı doruklar vardı. Biraz soluklanıp çantamdan ekmek ve peynir çıkardım. Rüzgâr çam kokusunu yüzüme çarpıyor, kuşlar sanki yolculuğumu selamlıyordu. Gezmenin yalnızca yer görmek değil, yeri hissetmek olduğunu o dönemeçte anladım."},
{id:"w4",tur:"Fabl",tema:3,ip:{t:"gorsel",gok:"gunduz",o:["agac","karga","tilki"],alt:"Ağaç dalında bir karga, altında yukarı bakan bir tilki"},
 bas:"Bir gün ormanda aç bir tilki dolaşırken ağacın dalında oturan bir karga gördü. Kargayı gagasında bir parça ekmekle görünce gözleri parladı ve …",min:45,anah:["tilki","karga","ders","ekmek","kandır"],
 ornek:"… hemen ağacın altına geldi. “Ne güzel kanatların var, sesin de en az o kadar güzeldir,” diye seslendi. Karga övgüye kanıp ötmek için gagasını açınca ekmek yere düştü. Tilki ekmeği kapıp kaçtı. Karga pişman oldu. Ders: Boş övgülere kapılan, elindekini kaybeder."},
{id:"w5",tur:"Hikâye",tema:2,ip:{t:"atasozu",s:"Damlaya damlaya göl olur."},
 bas:"Ela, babasının eski kumbarasını rafta bulduğunda içinde yalnızca birkaç bozuk para vardı. Bu parayla ne alınabilirdi ki? Yine de kumbarayı yatağının yanına koydu ve …",min:45,anah:["damla","göl","biriktir","küçük","sabır","emek"],
 ornek:"… her gün harçlığından küçük bir miktar atmaya başladı. Arkadaşları dalga geçti ama o vazgeçmedi. Aylar geçti, kumbara ağırlaştı. Bir sabah kumbarayı açtığında yıllardır hayalini kurduğu teleskobu alabileceğini fark etti. Küçük adımların ne kadar büyük işler yaptığını o gün anladı."},
{id:"w6",tur:"Deneme",tema:1,ip:{t:"atasozu",s:"Söz gümüşse sükût altındır."},
 bas:"Bazen en doğru söz, hiç söylenmeyen sözdür. “Söz gümüşse sükût altındır” derler; ama susmak her zaman erdem midir? Bence …",min:45,anah:["söz","sus","sessiz","konuş","düşün","sükût"],
 ornek:"… susmanın da konuşmanın da yeri vardır. Öfkeliyken söylenen bir söz kalp kırar, düşünerek susmak ise hem bizi hem karşımızdakini korur. Ama haksızlık karşısında susmak altın değil, kayıtsızlıktır. Önemli olan, ne zaman konuşacağımızı ve ne zaman susacağımızı bilmektir. Sözün değeri, doğru zamanda söylenmesindedir."},
{id:"w7",tur:"Anı",tema:2,ip:{t:"atasozu",s:"Ağaç yaşken eğilir."},
 bas:"Dedemin bahçesindeki küçük elma ağacını hâlâ gözümün önüne getiririm. Her yaz dedem onun gövdesine bir ip bağlar, “Ağaç yaşken eğilir,” derdi. O zamanlar bunun ne demek olduğunu bilmezdim; ta ki …",min:45,anah:["ağaç","eğil","dede","öğren","küçük","alışkanlık"],
 ornek:"… bir gün bir dalın yamuk büyüdüğünü ve artık eğilmediğini görene kadar. Dedem gülümseyip “Alışkanlıklar da böyledir,” dedi. Küçükken kazandığımız doğrular ve yanlışlar bizimle büyür. O günden sonra her gün erken kalkmayı, kitap okumayı ve sözümde durmayı kendime ip gibi bağladım."},
{id:"w8",tur:"Hikâye",tema:2,ip:{t:"konu",s:"Kütüphanede unutulmuş bir mektup"},
 bas:"Okul kütüphanesinde ödevime kaynak ararken eski bir kitabın arasından sarı bir zarf düştü. Üzerinde yalnızca “Bunu bulana” yazıyordu. Zarfı açtığımda …",min:45,anah:["mektup","kütüphane","zarf","kitap","yaz"],
 ornek:"… içinde özenle katlanmış bir kâğıt vardı. “Bu kütüphaneyi seven herkese,” diye başlıyordu mektup. Yıllar önce buranın öğrencisi olan biri, en sevdiği kitabın raf numarasını yazmış ve ona ulaşan kişiye bir dilek bırakmıştı: “Okumayı hiç bırakma.” Mektubu cebime koydum, kitabı aldım ve ilk sayfayı açtım."},
{id:"w9",tur:"Deneme",tema:1,ip:{t:"konu",s:"Bir sözün gücü"},
 bas:"Bir söz, bir insanın bütün gününü değiştirebilir. Güzel bir söz insanı yüreklendirir, kırıcı bir söz uzun yıllar unutulmaz. Bunu en iyi, …",min:45,anah:["söz","güç","kalp","insan","dil","etki"],
 ornek:"… çocukluğumda öğretmenimin söylediği tek cümleyle anladım. Okumakta zorlanırken bana “Sen bunu yaparsın,” dedi. O gün bu cümle, bin ders kadar işe yaradı. Sözün gücü, onu söyleyenin niyetinde ve dinleyenin yüreğinde saklıdır. Bu yüzden sözü, kırmak için değil onarmak için kullanmalıyız."},
{id:"w10",tur:"Şiir",tema:1,ip:{t:"konu",s:"Pencere (Konu: bir pencereden görülen sabah)"},
 bas:"Pencerenin ardında sabah uyanır,\nCamda bir damla, yolunu arar.",min:14,satir:true,anah:["pencere","sabah","cam","ışık","damla"],
 ornek:"Gökyüzü gülümser, bulutlar dağılır,\nİçime bir sevinç, ışık gibi dolar.\nBir kuş konar saksıdaki çiçeğe,\nBen pencereden dünyaya bakarım."},
{id:"w11",tur:"Gezi yazısı",tema:3,ip:{t:"gorsel",gok:"aksam",o:["tren"],alt:"Akşam, Anadolu'da ilerleyen bir tren"},
 bas:"Tren, akşamın kızıllığına karışarak Anadolu’nun ortasında ilerliyordu. Cama yaslanmış, geçen tarlalara ve küçük istasyonlara bakıyordum. Bir istasyonda tren durduğunda …",min:45,anah:["tren","istasyon","yolculuk","pencere","Anadolu","manzara"],
 ornek:"… peronda simit satan bir çocuk koşarak yaklaştı. Cama uzanıp sıcak bir simit aldım; kokusu bütün vagona yayıldı. Karşımdaki teyze bana yanındaki bohçadan kuru üzüm uzattı. Tren yeniden hareket ederken anladım ki bir yeri gezmek, o yerin insanlarıyla birkaç dakika sofra paylaşmaktır."},
{id:"w12",tur:"Deneme",tema:4,ip:{t:"konu",s:"Kitap okumak neden önemlidir?"},
 bas:"Kitap okumak, yalnızca vakit geçirmek değildir; başka hayatlara, başka düşüncelere açılan bir kapıdır. Bir kitabı elimize aldığımızda …",min:45,anah:["kitap","oku","düşünce","hayal","bilgi","dil"],
 ornek:"… sanki yazarla sohbet etmeye başlarız. Kelime dağarcığımız genişler, hayal gücümüz gelişir, başkalarının yaşadıklarından ders alırız. Okuyan insan, anlatılanı daha iyi anlar ve düşüncelerini daha açık ifade eder. Bu yüzden her gün biraz da olsa kitap okumak, kendimize yapabileceğimiz en güzel yatırımdır."}
];

const ANL=[
{id:"a1",ad:"Kayıp Anahtar",ip:{t:"gorsel",gok:"gece",o:["sokak","insan"],alt:"Gece sokakta anahtarını arayan biri"},min:45,
 bas:{birinci:"Cebimi üçüncü kez yokladım ama anahtar yoktu. Sokak lambasının altında durup …",ilahi:"Selim cebini üçüncü kez yokladı ama anahtar yoktu. Sokak lambasının altında durdu; annesinin kızacağını düşünüp içinden korkuyordu. …",gozlemci:"Selim cebini üçüncü kez yokladı ama anahtar yoktu. Sokak lambasının altında durdu, çevresine baktı. …"},
 ornek:{birinci:"… yerdeki taşların arasına eğildim. Kalbim hızla çarpıyordu. Birden ayağımın dibinde bir parıltı gördüm. Anahtarı bulduğumda derin bir nefes aldım ve eve koştum.",ilahi:"… yerdeki taşların arasına eğildi. Kalbi hızla çarpıyor, kafasında annesinin yüz ifadesi dolaşıyordu. Birden ayağının dibinde bir parıltı gördü. Anahtarı bulduğunda içi rahatladı ve eve koştu.",gozlemci:"… yerdeki taşların arasına eğildi. Elleriyle toprağı yokladı, bir süre kıpırdamadan durdu. Sonra ayağının dibinden bir şey aldı, avucunda parladı. Anahtarı cebine koyup hızlı adımlarla eve doğru yürüdü."}},
{id:"a2",ad:"Sınav Sabahı",ip:{t:"gorsel",gok:"gunduz",o:["okul"],alt:"Sabah, okulun bahçesi ve bayrak"},min:45,
 bas:{birinci:"Okul kapısından girerken ellerimin titrediğini fark ettim. Sınıfa yaklaştıkça …",ilahi:"Elif okul kapısından girerken ellerinin titrediğini fark etti. Sınıfa yaklaştıkça sınavdan kötü not alacağı endişesi büyüyordu. …",gozlemci:"Elif okul kapısından girdi. Elleri hafifçe titriyordu. Sınıfa yaklaştıkça adımları yavaşladı. …"},
 ornek:{birinci:"… derin bir nefes aldım. Kendime “Hazırlandım, yapabilirim,” dedim. Sıramda oturup kâğıdı aldığımda korkum yavaş yavaş dağıldı. İlk soruyu okuyunca gülümsedim.",ilahi:"… derin bir nefes aldı. Kendine “Hazırlandım, yapabilirim,” diye düşündü. Sırasında oturup kâğıdı aldığında korkusu yavaş yavaş dağıldı. İlk soruyu okuyunca içi ısındı.",gozlemci:"… derin bir nefes aldı. Dudakları kıpırdadı, sanki kendi kendine bir şey söyledi. Sırasına oturup kâğıdı aldı. İlk soruyu okuyunca omuzları gevşedi."}},
{id:"a3",ad:"Eski Fotoğraf",ip:{t:"gorsel",gok:"aksam",o:["cerceve"],alt:"Duvarda asılı eski bir aile fotoğrafı"},min:45,
 bas:{birinci:"Büyükannemin odasında duvarda eski bir fotoğraf buldum. Yaklaşıp dikkatle baktım ve …",ilahi:"Zeynep, büyükannesinin odasında duvarda eski bir fotoğraf buldu. Yaklaşıp dikkatle baktı; fotoğraftaki genç kadının büyükannesi olduğunu fark edince içi burkuldu. …",gozlemci:"Zeynep, büyükannesinin odasında duvarda eski bir fotoğraf buldu. Yaklaşıp dikkatle baktı. Elini çerçevenin kenarına götürdü. …"},
 ornek:{birinci:"… fotoğraftaki genç kadının gülüşünü tanıdım. Büyükannem o kadar mutlu görünüyordu ki gözlerim doldu. Fotoğrafı iki elimle tutup uzun uzun baktım.",ilahi:"… fotoğraftaki genç kadının gülüşünü tanıdı. Büyükannesinin o kadar mutlu göründüğünü görünce gözleri doldu. Geçmişin ne kadar uzakta olduğunu düşündü.",gozlemci:"… çerçevenin tozunu parmağıyla sildi. Fotoğraftaki genç kadının yüzüne uzun uzun baktı. Sonra çerçeveyi yavaşça yerine astı ve odadan çıktı."}},
{id:"a4",ad:"Terk Edilmiş Bahçe",ip:{t:"gorsel",gok:"gunduz",o:["cit","ev","cicek"],alt:"Çitle çevrili, bakımsız bir bahçe ve ev"},min:45,
 bas:{birinci:"Mahallenin ucundaki eski bahçenin çitini aralayıp içeri girdim. İçeride …",ilahi:"Can, mahallenin ucundaki eski bahçenin çitini aralayıp içeri girdi. Burada küçükken oynadığı günleri hatırlıyor, içini bir hüzün kaplıyordu. …",gozlemci:"Can, mahallenin ucundaki eski bahçenin çitini aralayıp içeri girdi. Çevresine baktı, ayakları otlara dolandı. …"},
 ornek:{birinci:"… otların arasında hâlâ açan birkaç çiçek vardı. Eğilip birini kokladım. Çocukluğum bir anda gözümün önüne geldi. Bahçeyi tekrar toplayacağıma kendi kendime söz verdim.",ilahi:"… otların arasında hâlâ açan birkaç çiçek vardı. Eğilip birini kokladı; çocukluğu bir anda gözünün önüne geldi. Bahçeyi tekrar toplamaya karar verdi, içi bir umutla doldu.",gozlemci:"… otların arasında hâlâ açan birkaç çiçek vardı. Eğilip birini kopardı, sonra bıraktı. Çitin yanındaki eski tırmığı aldı ve otları temizlemeye başladı."}}
];
const DON=[
{id:"d1",ad:"Dönüştür: Üçüncü kişiden “ben”e",hedef:"birinci",
 par:"Mert, kapının önünde bir süre durdu. İçinden “Girmeli miyim?” diye geçirdi. Sonra elini koluna götürdü, derin bir nefes alıp kapıyı itti. Odadaki herkes ona döndü.",
 ornek:"Kapının önünde bir süre durdum. İçimden “Girmeli miyim?” diye geçirdim. Sonra elimi koluma götürdüm, derin bir nefes alıp kapıyı ittim. Odadaki herkes bana döndü.",min:25},
{id:"d2",ad:"Dönüştür: “Ben”den gözlemci anlatıcıya",hedef:"gozlemci",
 par:"Yağmur başlayınca koşarak durağa girdim. Üşüyordum ve çok yorgundum. Otobüsün gelmesini umutla bekledim. Cebimdeki son bozukluğu sıkıca tuttum.",
 ornek:"Yağmur başlayınca Aylin koşarak durağa girdi. Kollarını kendine doladı, omuzları titriyordu. Gözlerini yolun sonuna dikti. Cebindeki son bozukluğu sıkıca tuttu.",min:20}
];
const ANK={birinci:{ad:"Birinci kişi anlatıcı (kahraman)",ik:"🧍",renk:"#fdebd0",tn:"Olayı yaşayan kişi “ben” diyerek anlatır. Yalnızca kendi gördüğünü, duyduğunu ve düşündüğünü bilir."},
 ilahi:{ad:"İlahi (hâkim) bakış açısı",ik:"👁️",renk:"#e3f1e6",tn:"Anlatıcı olayın dışındadır ama her şeyi bilir: kahramanların içinden geçenleri, geçmişi ve geleceği anlatır. “O” der."},
 gozlemci:{ad:"Gözlemci bakış açısı",ik:"🔭",renk:"#e4ecf8",tn:"Anlatıcı olayın dışındadır ve yalnızca gözle görülen, kulakla duyulan davranışı anlatır. Kimsenin içini bilmez. “O” der."}};

/* ---------- yardımcılar ---------- */
const YK="w|";S.yazi=S.yazi||{};
const kelime=t=>(t.trim().match(/\S+/g)||[]).length;
const cumleler=t=>t.split(/(?<=[.!?…])\s+/).map(x=>x.trim()).filter(Boolean);
const ipHtml=ip=>ip.t==="gorsel"?`<div style="margin:0 0 10px">${sahne(ip.gok,ip.o)}<div class="muted" style="font-size:13px;margin-top:4px">🖼️ ${E(ip.alt)}</div></div>`:
 ip.t==="atasozu"?`<div style="margin:0 0 10px;padding:20px 14px;border-radius:14px;text-align:center;background:linear-gradient(135deg,#fff1c9,#ffe0a3);border:2px dashed #d4a017"><div style="font-size:13px;color:#8a6410">📜 Atasözü</div><div style="font:700 21px/1.4 Georgia,serif;color:#5a3d05;margin-top:4px">“${E(ip.s)}”</div></div>`:
 `<div style="margin:0 0 10px;padding:20px 14px;border-radius:14px;text-align:center;background:linear-gradient(135deg,#e1ecfb,#cfe0f7);border:2px dashed #4a76b5"><div style="font-size:13px;color:#2c4d7e">💭 Konu / tema</div><div style="font:700 21px/1.4 Georgia,serif;color:#1d3a66;margin-top:4px">${E(ip.s)}</div></div>`;
const basHtml=b=>`<div style="background:#fffdf6;border-left:5px solid #c9922b;border-radius:10px;padding:12px 14px;font:17px/1.6 Georgia,serif;color:#33261a;white-space:pre-line">${E(b)}</div>`;
const OLC={Hikâye:"Olay giriş–gelişme–sonuç sırasıyla ilerledi mi?",Fabl:"Hayvan kahramanlarla bir ders (öğüt) verdim mi?",Anı:"Yaşadığım bir olayı “ben” ağzından, duygularımla anlattım mı?","Gezi yazısı":"Gördüğüm yerleri duyu organlarıyla (görme, koku, ses) anlattım mı?",Şiir:"Dizelerim imge/benzetme taşıyor, uyum yakalıyor mu?",Deneme:"Düşüncemi örnek ya da gerekçeyle destekledim mi?"};
const ikT={Hikâye:"📖",Fabl:"🦊",Anı:"📸","Gezi yazısı":"🧭",Şiir:"🪶",Deneme:"💭"};
const tamBul=id=>TAM.find(x=>x.id===id);
let st=document.createElement("style");st.textContent=`.ya-t{margin:10px 0;padding:16px;border-radius:18px;background:linear-gradient(135deg,#f6e7c8,#e8d2f2);border:2px solid #d9b8e8;cursor:pointer;display:flex;gap:12px;align-items:center;box-shadow:0 4px 12px rgba(120,70,140,.18)}.ya-t span{font-size:36px}.ya-t b{display:block;font-size:19px;color:#4a2a63}.ya-t small{color:#6b5a78}.ya-k{background:#fff;border-radius:14px;padding:12px;margin:8px 0;box-shadow:0 2px 8px rgba(0,0,0,.08);display:flex;gap:10px;align-items:center;cursor:pointer}.ya-k i{font-size:28px;font-style:normal}.ya-k b{display:block}.ya-ch{display:inline-block;padding:3px 9px;border-radius:12px;font-size:12px;background:#efe6f8;color:#4a2a63;margin-right:4px}.ya-ta{width:100%;box-sizing:border-box;min-height:170px;margin-top:10px;padding:12px;border:2px solid #c9b8e0;border-radius:12px;font:17px/1.6 Georgia,serif;background:#fffefb}.ya-ol{display:flex;gap:8px;align-items:flex-start;margin:8px 0;padding:10px;border-radius:10px;background:#f4f0fa}.ya-ol input{margin-top:3px;transform:scale(1.3)}.ya-c{padding:8px 10px;border-radius:10px;margin:6px 0;background:#f7f2ea;cursor:pointer;border:2px solid transparent}.ya-c.on{border-color:#c9922b;background:#fff3d6}`;
document.head.appendChild(st);

/* ---------- ekranlar ---------- */
function hub(){
 const bs=TAM.filter(x=>isDone(YK+x.id)).length;
 const done=id=>isDone(YK+id),nA=ANL.length*3+DON.length,bA=[...ANL.flatMap(a=>["birinci","ilahi","gozlemci"].map(k=>a.id+"_"+k)),...DON.map(d=>d.id)].filter(done).length;
 app.innerHTML=`<button class="btn ghost" id="geri">← ${S.sinif}. Sınıf</button>
 <div class="card" style="background:linear-gradient(135deg,#f6e7c8,#e8d2f2)"><h2 style="margin:0">✍️ Yazarlık Atölyesi</h2><div class="muted">Başlangıcı verilen metni sen tamamla; sonra ölçütlerle kendi yazını denetle.</div></div>
 <div class="ya-k" id="h1"><i>🖼️</i><div><b>Metin Tamamlama</b><span class="muted">Görsel, atasözü veya konu cümlesine uygun metni tamamla · hikâye, fabl, anı, gezi yazısı, şiir, deneme</span><br><span class="ya-ch">${bs}/${TAM.length} tamamlandı</span></div></div>
 <div class="ya-k" id="h2"><i>🎭</i><div><b>Anlatıcı Atölyesi</b><span class="muted">Aynı olayı birinci kişi, ilahi (hâkim) ve gözlemci anlatıcıyla tamamla; anlatıcıyı dönüştür</span><br><span class="ya-ch">${bA}/${nA} tamamlandı</span></div></div>
 <div class="muted" style="font-size:13px;margin:8px 2px">Etkinlikler ve örnek tamamlamalar Claude tarafından yazılmıştır; kullanmadan önce alan öğretmeni tarafından kontrol edilmelidir.</div>`;
 $("#geri").onclick=sinifHome;$("#h1").onclick=listeTam;$("#h2").onclick=listeAnl;toTop()}
function listeTam(){
 app.innerHTML=`<button class="btn ghost" id="geri">← Yazarlık Atölyesi</button><div class="card"><h2 style="margin:0">🖼️ Metin Tamamlama</h2><div class="muted">Bir etkinlik seç.</div></div>`+
 TAM.map(x=>{const d=S.done[YK+x.id];const ik=x.ip.t==="gorsel"?"🖼️":x.ip.t==="atasozu"?"📜":"💭";return `<div class="ya-k" data-i="${x.id}"><i>${ik}</i><div><b>${ikT[x.tur]} ${E(x.tur)} tamamla${d!==undefined?" ✔ "+d:""}</b><span class="ya-ch">${x.ip.t==="gorsel"?"Görselden":x.ip.t==="atasozu"?"Atasözünden":"Konudan"}</span><span class="ya-ch">${E((TEMALAR_G[9].find(t=>t.id===x.tema)||{}).ad||"")}</span></div></div>`}).join("");
 $("#geri").onclick=hub;app.querySelectorAll("[data-i]").forEach(e=>e.onclick=()=>tamamEtkinlik(e.dataset.i));toTop()}
function listeAnl(){
 const done=id=>S.done[YK+id];
 app.innerHTML=`<button class="btn ghost" id="geri">← Yazarlık Atölyesi</button><div class="card"><h2 style="margin:0">🎭 Anlatıcı Atölyesi</h2><div class="muted">Önce üç bakış açısını öğren, sonra etkinlik seç.</div></div>
 ${Object.values(ANK).map(a=>`<div class="card" style="background:${a.renk}"><b>${a.ik} ${a.ad}</b><div style="margin-top:4px">${a.tn}</div></div>`).join("")}
 <h3 style="margin:14px 2px 4px">Aynı olay, üç farklı anlatıcı</h3>`+
 ANL.map(a=>`<div class="card"><b>${E(a.ad)}</b><div class="muted" style="margin-bottom:6px">Bir bakış açısı seç ve metni o anlatıcıyla tamamla.</div>${["birinci","ilahi","gozlemci"].map(k=>{const d=done(a.id+"_"+k);return `<button class="btn ghost" style="margin:3px 4px 3px 0" data-a="${a.id}|${k}">${ANK[k].ik} ${k==="birinci"?"Birinci kişi":k==="ilahi"?"İlahi":"Gözlemci"}${d!==undefined?" ✔":""}</button>`}).join("")}</div>`).join("")+
 `<h3 style="margin:14px 2px 4px">Anlatıcıyı dönüştür</h3>`+DON.map(d=>{const x=done(d.id);return `<div class="ya-k" data-d="${d.id}"><i>🔁</i><div><b>${E(d.ad)}${x!==undefined?" ✔ "+x:""}</b><span class="muted">Verilen paragrafı yeni anlatıcıyla yeniden yaz.</span></div></div>`}).join("");
 $("#geri").onclick=hub;
 app.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{const p=b.dataset.a.split("|");anlEtkinlik(p[0],p[1])});
 app.querySelectorAll("[data-d]").forEach(e=>e.onclick=()=>donEtkinlik(e.dataset.d));toTop()}

/* ortak yazma/kontrol akışı: c = {key,baslik,kaz,gorevHtml,adimlar,ipHtmlStr,basHtmlStr,min,satir,anah,ornek,olcut,ank,donBas,geri} */
function akis(c){
 const giris=()=>{app.innerHTML=`<button class="btn ghost" id="geri">← Geri</button><div class="card"><h2 style="margin:0">🎯 Görevin</h2><div style="margin-top:6px;font-size:17px">${c.gorev}</div></div>
  <div class="card"><b>📋 Ne yapacaksın?</b><ol style="margin:6px 0 0 18px;line-height:1.6">${c.adimlar.map(x=>`<li>${x}</li>`).join("")}</ol></div>
  <div class="card" style="background:#f4f0fa"><b>🎓 Kazanım:</b> ${E(c.kaz)}<br><span class="muted">En az <b>${c.min}</b> ${c.satir?"sözcük (en az 4 dize)":"sözcük"} yaz. Bu etkinlik <b>10 puan</b>dır.</span></div>
  <button class="btn gold" id="basla" style="width:100%;font-size:19px">▶ Başla</button>`;
  $("#geri").onclick=c.geri;$("#basla").onclick=yaz;toTop()};
 const yaz=()=>{const eski=S.yazi[c.key]||"";
  app.innerHTML=`<button class="btn ghost" id="geri">← Geri</button><div class="card">${c.ipHtml||""}${c.basHtml||""}<div style="margin-top:10px"><b>✍️ Şimdi sıra sende:</b> ${c.yaziGorev}</div><textarea class="ya-ta" id="yt" placeholder="Buraya yaz…">${E(eski)}</textarea><div class="row" style="justify-content:space-between;align-items:center;margin-top:6px"><span class="muted" id="sy"></span><button class="btn gold" id="kon">Kontrol et →</button></div><div id="fb"></div></div>`;
  const ta=$("#yt"),say=()=>{const n=kelime(ta.value);$("#sy").innerHTML=`<b>${n}</b> / ${c.min} sözcük`;$("#sy").style.color=n>=c.min?"#1b7f3a":"#6b7280"};ta.oninput=say;say();
  $("#geri").onclick=c.geri;
  $("#kon").onclick=()=>{const n=kelime(ta.value);if(n<c.min){$("#fb").innerHTML=`<div class="fb bad">Biraz daha yaz: en az ${c.min} sözcük gerekiyor (şu an ${n}).</div>`;return}if(c.satir&&ta.value.trim().split(/\n+/).length<4){$("#fb").innerHTML=`<div class="fb bad">Şiir için en az 4 dize yaz; her dizeyi yeni satıra yaz.</div>`;return}S.yazi[c.key]=ta.value;save();kontrol(ta.value)};toTop()};
 const kontrol=txt=>{
  const low=txt.toLocaleLowerCase("tr"),bul=(c.anah||[]).filter(k=>low.includes(k.toLocaleLowerCase("tr")));
  let oto=[`<div class="fb ok">✔ Uzunluk uygun: ${kelime(txt)} sözcük.</div>`];
  if(c.anah)oto.push(bul.length?`<div class="fb ok">✔ Konuyla ilgili sözcükler kullanmışsın: <b>${bul.slice(0,4).map(E).join(", ")}</b>.</div>`:`<div class="fb bad">Metninde konuyla doğrudan ilgili sözcük bulamadım. Görsele/atasözüne/konuya bağlandığından emin ol.</div>`);
  let ipu="";
  if(c.ank){const k=c.ank,bi=/\b(ben|bana|beni|benim|bende)\b|\w+(dım|dim|dum|düm|tım|tim|tum|tüm|ıyorum|iyorum|uyorum|üyorum)\b/i.test(txt),ic=/(düşün|hisset|aklından|içinden|içi |gözleri doldu|merak etti|korkuyor|umuyor|sevindi|üzüldü|endişe)/i.test(low);
   if(k==="birinci")oto.push(bi?`<div class="fb ok">✔ “Ben” anlatıcısına ait ifadeler görüyorum.</div>`:`<div class="fb bad">Birinci kişi anlatıcı için “ben” ve “-dım, -dim, -ıyorum” gibi ekler beklerdim. Kontrol et.</div>`);
   if(k==="ilahi")oto.push(bi?`<div class="fb bad">Metinde “ben” anlatımı var gibi görünüyor; ilahi anlatıcı “o” diye anlatır.</div>`:ic?`<div class="fb ok">✔ Kahramanın iç dünyasını anlatan ifadeler var; ilahi anlatıcıya uygun.</div>`:`<div class="fb bad">İlahi anlatıcı kahramanın içinden geçenleri bilir. Düşündüklerini veya hissettiklerini de ekle.</div>`);
   if(k==="gozlemci")oto.push(bi?`<div class="fb bad">Metinde “ben” anlatımı var gibi görünüyor; gözlemci “o” diye anlatır.</div>`:ic?`<div class="fb bad">Gözlemci anlatıcı kimsenin içini bilmez. “Düşündü, hissetti, korktu” gibi iç dünya ifadelerini davranışa çevir.</div>`:`<div class="fb ok">✔ İç dünya anlatımı görmüyorum; gözlemci anlatıcıya uygun.</div>`);
   ipu="Bu denetim yalnızca ipucudur; son karar senin ve öğretmeninindir."}
  const cs=cumleler(txt);
  app.innerHTML=`<button class="btn ghost" id="geri">← Yazıma dön</button><div class="card"><h2 style="margin:0">🔍 Kontrol</h2>${oto.join("")}<div class="muted">${ipu}</div></div>
  <div class="card"><b>✅ Kendini denetle</b><div class="muted">Dürüstçe işaretle (her biri 2 puan):</div>${c.olcut.map((o,i)=>`<label class="ya-ol"><input type="checkbox" class="olc"><span>${E(o)}</span></label>`).join("")}</div>
  ${c.ank?`<div class="card"><b>🔎 Kanıt cümlesi</b><div class="muted">${c.kanitSoru}</div>${cs.map((x,i)=>`<div class="ya-c" data-c="${i}">${E(x)}</div>`).join("")}</div>`:""}
  <div class="card"><b>🌟 Örnek tamamlama</b><div class="muted">Önce kendi yazını denetle; sonra örneğe bak ve karşılaştır. Örnek tek doğru değildir.</div><button class="btn ghost" id="orn">Örneği göster</button><div id="ob"></div></div>
  <button class="btn gold" id="bit" style="width:100%">✔ Bitir ve puanı al</button>`;
  let kn=false;$("#geri").onclick=yaz;app.querySelectorAll(".ya-c").forEach(e=>e.onclick=()=>{app.querySelectorAll(".ya-c").forEach(x=>x.classList.remove("on"));e.classList.add("on");kn=true});
  $("#orn").onclick=()=>{$("#ob").innerHTML=`<div style="margin-top:8px">${c.basHtml?"":""}<div style="background:#eef7ee;border-radius:10px;padding:12px;font:16px/1.6 Georgia,serif;white-space:pre-line">${E(c.ornek)}</div></div>`;$("#orn").style.display="none"};
  $("#bit").onclick=()=>{const ch=app.querySelectorAll(".olc:checked").length;let pt=3+ch*2;if(c.ank)pt=Math.min(10,pt+(kn?1:0)-0);else if(bul.length)pt=Math.min(10,pt+1);if(c.ank&&!kn)pt=Math.min(pt,9);pt=Math.min(10,pt);award(c.key,pt);
   bitis({pt,max:10,back:c.geri,backLabel:"Listeye dön",again:yaz,extra:`<div class="muted">Yazın cihazında saklandı. Sınıf kodunu girdiysen öğretmenine gönderebilirsin.</div><div class="row" style="margin:8px 0"><button class="btn gold" id="gon">📨 Öğretmenime gönder</button><button class="btn ghost" id="kop">📋 Kopyala</button></div><div id="gfb"></div>`});
   const gb=$("#gon");if(gb)gb.onclick=()=>gonder(c,gb);
   const kb=$("#kop");if(kb)kb.onclick=()=>{const t=c.baslik+"\n\n"+(c.kopBas||"")+"\n"+(S.yazi[c.key]||"");(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>kb.textContent="✔ Kopyalandı").catch(()=>{try{navigator.share&&navigator.share({text:t})}catch(e){}})}}
  toTop()};
 giris()}

function tamamEtkinlik(id){
 const x=tamBul(id);if(!x)return;
 const kind=x.ip.t==="gorsel"?"görseli incele":x.ip.t==="atasozu"?"atasözünü oku ve anlamını düşün":"konu cümlesini oku";
 akis({key:YK+id,baslik:`${x.tur} tamamlama`,kaz:KAZ,min:x.min,satir:!!x.satir,anah:x.anah,ornek:x.ornek,kopBas:x.bas,ipHtml:ipHtml(x.ip),basHtml:basHtml(x.bas),
  gorev:`Metnin başlangıcı verildi. ${x.ip.t==="gorsel"?"Üstteki görsele":x.ip.t==="atasozu"?"Atasözünün anlamına":"Konu cümlesine"} uygun olarak <b>${E(x.tur.toLocaleLowerCase("tr"))}</b> türündeki metni sen tamamlayacaksın.`,
  adimlar:[`Önce ${kind}.`,"Metnin başlangıcını dikkatle oku; kişi, yer ve zamanı not al.","Kutuya devamını yaz. Başlangıçla çelişme.","“Kontrol et”e bas; ölçütlerle kendi yazını denetle, sonra örnek tamamlamaya bak."],
  yaziGorev:x.satir?"Şiiri en az 4 dize olacak şekilde tamamla; her dizeyi yeni satıra yaz.":`Metni ${x.ip.t==="gorsel"?"görsele":x.ip.t==="atasozu"?"atasözünün anlamına":"konuya"} uygun olarak tamamla.`,
  olcut:[`Başlangıçla tutarlıyım: kişi, yer ve zaman değişmedi.`,`Metnim ${x.ip.t==="gorsel"?"görsele":x.ip.t==="atasozu"?"atasözünün anlamına":"konuya"} uygun.`,OLC[x.tur]||"Türün özelliklerini kullandım."],geri:listeTam})}

function anlEtkinlik(id,k){
 const a=ANL.find(z=>z.id===id),A=ANK[k];if(!a)return;
 akis({key:YK+id+"_"+k,baslik:`${a.ad} · ${A.ad}`,kaz:KAZ+" · Anlatıcı bakış açısı",min:a.min,ank:k,ornek:a.ornek[k],kopBas:a.bas[k],ipHtml:ipHtml(a.ip),basHtml:`<div class="card" style="background:${A.renk};margin:0 0 10px"><b>${A.ik} ${A.ad}</b><div>${A.tn}</div></div>`+basHtml(a.bas[k]),
  gorev:`Hikâyenin başlangıcı <b>${A.ad.toLocaleLowerCase("tr")}</b> ile yazıldı. Sen de metni <b>aynı anlatıcıyla</b> tamamlayacaksın.`,
  adimlar:["Anlatıcıyı tanı: kutudaki açıklamayı oku.","Başlangıçta anlatıcıyı gösteren sözcükleri bul (“ben”, “o”, “düşündü” gibi).","Devamını aynı anlatıcıyla yaz; yarıda anlatıcıyı değiştirme.","Kontrol ekranında anlatıcıyı gösteren bir cümleni seç."],
  yaziGorev:`Metni ${A.ad.toLocaleLowerCase("tr")} ile tamamla.`,kanitSoru:"Yazında anlatıcıyı en iyi gösteren cümleye dokun.",
  olcut:["Anlatıcıyı baştan sona değiştirmeden yazdım.",k==="birinci"?"Yalnızca “ben”in gördüğünü ve düşündüğünü anlattım.":k==="ilahi"?"Kahramanın iç dünyasını (düşünce, duygu) de anlattım.":"Yalnızca görülen ve duyulan davranışı anlattım; kimsenin içini yazmadım.","Başlangıçla ve görselle tutarlıyım."],geri:listeAnl})}

function donEtkinlik(id){
 const d=DON.find(z=>z.id===id);if(!d)return;const A=ANK[d.hedef];
 akis({key:YK+id,baslik:d.ad,kaz:KAZ+" · Anlatıcı bakış açısını dönüştürme",min:d.min,ank:d.hedef,ornek:d.ornek,kopBas:d.par,basHtml:basHtml(d.par),
  gorev:`Aşağıdaki paragrafı <b>${A.ad.toLocaleLowerCase("tr")}</b> ile yeniden yazacaksın. Olay aynı kalacak, yalnızca anlatıcı değişecek.`,
  adimlar:["Paragrafı oku ve şimdiki anlatıcıyı belirle.","Hedef anlatıcının özelliğini oku: "+A.tn,"Kişi eklerini ve zamirleri değiştirerek paragrafı yeniden yaz.","Kontrol ekranında yeni anlatıcıyı gösteren bir cümleni seç."],
  yaziGorev:`Paragrafı ${A.ad.toLocaleLowerCase("tr")} ile yeniden yaz.`,kanitSoru:"Yeni anlatıcıyı en iyi gösteren cümleye dokun.",
  olcut:["Olayı değiştirmeden yazdım.","Zamirleri ve kişi eklerini doğru değiştirdim.","Anlatıcıyı baştan sona korudum."],geri:listeAnl})}


/* ---------- öğretmene gönder ---------- */
const bekle=ms=>new Promise(r=>setTimeout(r,ms));
async function gonder(c,btn){
 const P=S.prof||{},cfg=window.MD_CFG||{},fb=h=>{const e=$("#gfb");if(e)e.innerHTML=h};
 if(!cfg.endpoint){fb('<div class="fb bad">Bağlantı ayarlı değil; şimdilik “Kopyala” düğmesini kullan.</div>');return}
 if(!P.takma||!P.grup){fb('<div class="fb bad">Öğretmenine göndermek için önce profilinde <b>öğretmenin sınıf kodunu</b> girmelisin.</div><button class="btn gold" id="pgit">👤 Profilime git</button>');$("#pgit").onclick=()=>profilForm(listeTam);return}
 const metin=S.yazi[c.key]||"";if(!metin.trim())return;
 btn.disabled=true;btn.textContent="Gönderiliyor…";
 const o={islem:"yazigonder",id:S.tel.id,grup:P.grup,takma:P.takma,adSoyad:P.adSoyad||"",sube:P.sube||"",etkinlik:c.key,baslik:c.baslik,bas:c.kopBas||"",metin:metin.slice(0,6000),kelime:kelime(metin),zaman:new Date().toISOString()};
 try{await fetch(cfg.endpoint,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(o)})}catch(e){btn.disabled=false;btn.textContent="📨 Öğretmenime gönder";fb('<div class="fb bad">Gönderilemedi. İnternet bağlantını kontrol edip tekrar dene.</div>');return}
 let ok=false;for(let i=0;i<3&&!ok;i++){await bekle(i?2500:1800);try{const v=await TEL.oku("islem=yazidurum&id="+encodeURIComponent(S.tel.id)+"&etkinlik="+encodeURIComponent(c.key)+"&grup="+encodeURIComponent(P.grup));ok=!!(v&&v.ok&&v.var)}catch(e){}}
 if(ok){S.yaziGon=S.yaziGon||{};S.yaziGon[c.key]=Date.now();save();btn.textContent="✔ Öğretmenine iletildi";fb('<div class="fb ok">✔ Yazın öğretmenine ulaştı. Düzeltip tekrar göndermek istersen yazını yeniden açıp gönderebilirsin.</div>')}
 else{btn.disabled=false;btn.textContent="📨 Tekrar dene";fb('<div class="fb bad">Gönderdim ama öğretmenine ulaştığını doğrulayamadım. Sınıf kodunu kontrol et ve biraz sonra tekrar dene.</div>')}}

/* ---------- öğretmen paneli: öğrenci yazıları ---------- */
function pdfYazi(list,baslik){
 let ov=document.getElementById("yzov");if(ov)ov.remove();ov=document.createElement("div");ov.id="yzov";
 const tr=t=>new Date(t).toLocaleDateString("tr-TR");
 ov.innerHTML=`<style>#yzov{position:fixed;inset:0;z-index:99999;background:#fff;overflow:auto;padding:14px;font-family:Georgia,serif;color:#222}#yzov .bar{height:auto;overflow:visible;border-radius:0;position:sticky;top:0;background:#fff;padding:6px 0;display:flex;gap:8px}#yzov .bar button{padding:10px 14px;font-size:15px;border-radius:10px;border:2px solid #4a2a63;background:#4a2a63;color:#fff}#yzov .bar button.g{background:#fff;color:#4a2a63}#yzov h1{font-size:20px;margin:4px 0;color:#4a2a63}#yzov .y{page-break-after:always;margin:0 0 18px;padding-bottom:12px;border-bottom:1px solid #ccc}#yzov .y:last-child{page-break-after:auto}#yzov .m{font:12px Arial;color:#555;margin:2px 0 8px}#yzov .b{background:#f6f1e6;border-left:4px solid #c9922b;padding:8px 10px;margin:6px 0;white-space:pre-wrap}#yzov .t{font-size:16px;line-height:1.7;white-space:pre-wrap;margin-top:8px}@media print{@page{size:A4 portrait;margin:15mm}body>*:not(#yzov){display:none!important}#yzov{position:static;overflow:visible;padding:0}#yzov .bar{display:none}}</style>
 <div class="bar"><button id="yzp">🖨️ Yazdır</button><button id="yzd">📥 PDF kaydet</button><button class="g" id="yzk">Kapat</button></div>
 ${list.map(r=>`<div class="y"><h1>${E(r.baslik||"Yazarlık etkinliği")}</h1><div class="m">${E(r.adSoyad||r.takma||"Öğrenci")}${r.sube?" · "+E(r.sube):""} · ${r.kelime||""} sözcük · ${tr(r.zaman||r.tarih)}</div>${r.bas?`<div class="b"><i>Verilen başlangıç:</i><br>${E(r.bas)}</div>`:""}<div class="t">${E(r.metin||"")}</div></div>`).join("")}
 <div class="m" style="margin-top:6px">${E(baslik||"")} · Metin Dedektifi · Yazarlık Atölyesi</div>`;
 document.body.appendChild(ov);ov.scrollTop=0;$("#yzk").onclick=()=>ov.remove();$("#yzp").onclick=()=>window.mdYazdir();$("#yzd").onclick=()=>window.mdPdf()}
async function ogrYazilar(kod){
 app.innerHTML=`<button class="btn ghost" id="geri">← Panele dön</button><h2>✍️ Öğrenci yazıları</h2><div class="card">Yükleniyor…</div>`;
 $("#geri").onclick=()=>paneleDon(kod);
 let v=null;try{v=await TEL.oku(_pq(_pu,kod).replace("islem=panel","islem=yazilar"))}catch(e){}
 if(!v||!v.ok){app.querySelector(".card").innerHTML=`Yazılar alınamadı. ${v&&v.hata?E(v.hata):"Sunucuya yazı desteği eklenmemiş olabilir ya da bağlantı yok."}`;return}
 const R=(v.rows||[]).slice().sort((a,b)=>String(b.zaman||b.tarih).localeCompare(String(a.zaman||a.tarih)));
 const SN=(_pm.siniflar||[]),ad=g=>(SN.find(c=>c.grup===g)||{}).ad||"";
 let sf="";
 const ciz=()=>{const L=R.filter(r=>!sf||r.grup===sf);
  app.innerHTML=`<button class="btn ghost" id="geri">← Panele dön</button><h2>✍️ Öğrenci yazıları</h2>
  <div class="pf"><label>Sınıf</label><select id="ysf"><option value="">Tümü</option>${SN.map(c=>`<option value="${E(c.grup)}" ${sf===c.grup?"selected":""}>${E(c.ad)}</option>`).join("")}</select></div>
  ${L.length?`<button class="btn gold" id="yhep">🖨️ Listelenen ${L.length} yazıyı PDF yap</button>`:""}
  ${L.map((r,i)=>`<div class="ya-k" data-y="${i}"><i>📝</i><div><b>${E(r.adSoyad||r.takma||"Öğrenci")}${r.sube?" · "+E(r.sube):""}</b><span class="muted">${E(r.baslik||"")} · ${r.kelime||""} sözcük</span><br><span class="ya-ch">${E(new Date(r.zaman||r.tarih).toLocaleDateString("tr-TR"))}</span></div></div>`).join("")||`<div class="card">Henüz gönderilmiş yazı yok.</div>`}`;
  $("#geri").onclick=()=>paneleDon(kod);$("#ysf").onchange=e=>{sf=e.target.value;ciz()};
  const h=$("#yhep");if(h)h.onclick=()=>pdfYazi(L,sf?ad(sf):"Tüm sınıflar");
  app.querySelectorAll("[data-y]").forEach(e=>e.onclick=()=>detay(L[+e.dataset.y],ciz))};
 const detay=(r,geri)=>{app.innerHTML=`<button class="btn ghost" id="geri">← Listeye dön</button><div class="card"><h2 style="margin:0">${E(r.baslik||"")}</h2><div class="muted">${E(r.adSoyad||r.takma||"")} ${r.sube?"· "+E(r.sube):""} · ${r.kelime||""} sözcük</div>${r.bas?`<div style="margin-top:8px">${basHtml(r.bas)}</div>`:""}<div style="margin-top:10px;font:17px/1.7 Georgia,serif;white-space:pre-wrap">${E(r.metin||"")}</div></div><button class="btn gold" id="ypd">🖨️ PDF çıktısı al</button>`;$("#geri").onclick=geri;$("#ypd").onclick=()=>pdfYazi([r],ad(r.grup))};
 ciz()}
try{const p0=ogretmenPanel;ogretmenPanel=function(rows,kod,sube,sirala){p0.apply(this,arguments);try{
 const kart=[...app.querySelectorAll(".card")].find(c=>c.querySelector("b")&&/Performans Notu/.test(c.querySelector("b").textContent))||[...app.querySelectorAll(".card")].find(c=>c.querySelector("b")&&/Ödevler/.test(c.querySelector("b").textContent));if(!kart||app.querySelector("#yzb"))return;
 kart.insertAdjacentHTML("afterend",`<div class="card"><div class="row" style="justify-content:space-between;align-items:center;gap:8px"><span style="flex:1;min-width:0"><b>✍️ Öğrenci yazıları</b><div class="muted" style="font-size:13px">Yazarlık Atölyesi’nden gönderilen metinler · PDF çıktısı</div></span><button class="btn gold" id="yzb">Aç</button></div></div>`);
 $("#yzb").onclick=()=>ogrYazilar(kod)}catch(e){}}}catch(e){}

window.yazarlikAtolyesi=hub;window.ogrYazilar=ogrYazilar;window.tamamIp=ipHtml;window.tamamEtkinlik=tamamEtkinlik;window.TAMAM_VERI={TAM,ANL,DON};

/* ---------- ana ekrana yeni başlık ---------- */
function ekle(){
 if(S.sinif!==9||!app.querySelector(".sd-grid")||app.querySelector("#yat"))return;
 const g=app.querySelector(".sd-grid");
 g.insertAdjacentHTML("afterend",`<div class="ya-t" id="yat"><span>✍️</span><div><b>Yazarlık Atölyesi</b><small>Metin tamamlama · Anlatıcı bakış açıları</small></div></div>`);
 $("#yat").onclick=hub}
const _s=sinifHome;sinifHome=function(){_s();ekle()};
if(S.sinif&&app.querySelector(".sd-grid"))ekle();
})();
