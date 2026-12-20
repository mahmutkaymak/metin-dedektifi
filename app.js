"use strict";
/* ===== YARDIMCILAR ===== */
const $=s=>document.querySelector(s),app=$("#app");
const tr=s=>s.toLocaleLowerCase("tr");
function shuf(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function opts(list){return shuf(list.map((t,i)=>({t,ok:i===0})))}
function stars(n){return "★".repeat(n)+"☆".repeat(3-n)}
function toTop(){window.scrollTo(0,0)}

/* ===== DURUM ===== */
let S={pts:0,streak:0,done:{},sinif:null};
try{const j=localStorage.getItem("md2");if(j)S=Object.assign(S,JSON.parse(j));}catch(e){}
function save(){try{localStorage.setItem("md2",JSON.stringify(S))}catch(e){}}
function hud(){$("#pts").textContent=S.pts+" puan";$("#streak").textContent="🔥 "+S.streak;
 const b=$("#snf");if(S.sinif){b.style.display="";b.textContent="🎓 "+S.sinif+". Sınıf"}else b.style.display="none"}
function award(key,p){const old=S.done[key];const o=old===undefined?-1:old;if(p>o){S.pts+=p-Math.max(o,0);S.done[key]=p}save();hud()}
function isDone(key){return S.done[key]!==undefined}
function badge(){const n=Object.keys(S.done).length;return n>=105?"🏆 Baş Dedektif":n>=75?"🥇 Usta Dedektif":n>=45?"🥈 Kıdemli Dedektif":n>=18?"🥉 Çırak Dedektif":n>=4?"🔰 Acemi Dedektif":"🔰 Yeni Dedektif"}

/* ===== TANIMLAR ===== */
const TEMALAR_G={
 9:[{id:1,ad:"Sözün İnceliği",ikon:"💬",tur:"Şiir ve deneme"},{id:2,ad:"Anlam Arayışı",ikon:"🧭",tur:"Hikâye ve anı"},{id:3,ad:"Anlamın Yapı Taşları",ikon:"🧱",tur:"Hikâye ve gezi yazısı"},{id:4,ad:"Dilin Zenginliği",ikon:"🌸",tur:"Roman ve eleştiri"}],
 10:[{id:1,ad:"Sözün Ezgisi",ikon:"🎶",tur:"Koşuk, türkü ve masal"},{id:2,ad:"Kelimelerin Ritmi",ikon:"🥁",tur:"Gazel, saf şiir ve söyleşi"},{id:3,ad:"Dünden Bugüne",ikon:"🏺",tur:"Destan, mesnevi ve fabl"},{id:4,ad:"Nesillerin Mirası",ikon:"🧬",tur:"Dede Korkut, Tanzimat şiiri ve hikâye"}],
 11:[{id:1,ad:"Bir Diyeceğim Var!",ikon:"📣",tur:"Karagöz, mektup ve dilekçe"},{id:2,ad:"Kültür Yolculuğu",ikon:"🧳",tur:"Hikâye, anı, Orhun Abideleri ve Dîvânu Lugâti’t-Türk"},{id:3,ad:"Yaşamın İzinde",ikon:"👣",tur:"Roman, biyografi ve tezkire"},{id:4,ad:"Hayatın Aynası",ikon:"🪞",tur:"Tiyatro ve küçürek hikâye"}]};
const temalar=()=>TEMALAR_G[S.sinif]||[];
const TEMA_RENK={9:["#B23A3A","#2f7f86","#C98A1B","#7a4b9a"],10:["#2f7d5b","#c0572b","#8a6a1f","#2f6f8f"],11:["#6a2340","#a8552a","#4a5d8a","#7a6a2a"]};
const TEMALAR_THEME={9:{navy:"#1E3A64",gold:"#C78A1A",cream:"#FBF7EE"},10:{navy:"#1F5C4A",gold:"#C0572B",cream:"#F2F8F1"},11:{navy:"#6A2340",gold:"#B8860B",cream:"#FAF2F5"}};
function applyTheme(){const t=TEMALAR_THEME[S.sinif]||TEMALAR_THEME[9],r=document.documentElement.style;r.setProperty("--navy",t.navy);r.setProperty("--gold",t.gold);r.setProperty("--cream",t.cream)}
const TURIKON={"Tiyatro":"🎭","Mektup":"✉️","Dilekçe":"📄","Orhun Abideleri":"🗿","Sözlük":"📖","Biyografi":"👤","Tezkire":"📜","Küçürek Hikâye":"🪜","Şiir":"🎶","Deneme":"💭","Hikâye":"📖","Anı":"🕰️","Gezi yazısı":"🧳","Roman":"📚","Eleştiri":"🔍","Koşuk":"🏹","Türkü":"🪕","Masal":"🧚","Gazel":"🌹","Saf Şiir":"🌃","Söyleşi":"🎙️","Destan":"🏺","Mesnevi":"📜","Fabl":"🦁","Dede Korkut":"🏔️","Kaside":"🕌","Tanzimat Şiiri":"🕯️"};
const NAZIM=["Şiir","Koşuk","Türkü","Gazel","Saf Şiir","Mesnevi","Kaside","Tanzimat Şiiri"];;
const OYUNLAR=[
 {k:"kanit",ad:"Kanıt Avı",ikon:"🔦",seviye:1,acik:"Metinde istenen cümleyi büyüteçle bul."},
 {k:"ses",ad:"Kimin Sesi?",ikon:"🎙️",seviye:1,acik:"Anlatıcı, bakış açısı ve anlam soruları."},
 {k:"kural",ad:"Kural Atölyesi",ikon:"🛠️",seviye:2,acik:"Yazım ve noktalama hatalarını bul, düzelt."},
 {k:"yalan",ad:"Yalanı Bul",ikon:"🕵️",seviye:2,acik:"Sorgu odasında metne uymayan ifadeyi yakala."},
 {k:"ded",ad:"Suç Panosu",ikon:"🧩",seviye:2,acik:"Suç panosunda iddiaya kanıt bağla."},
 {k:"mer",ad:"Yorum Merdiveni",ikon:"🪜",seviye:3,acik:"Bulgu, çıkarım, yorum basamaklarını çık."},
 {k:"yap",ad:"Yorum Yapbozu",ikon:"🧱",seviye:3,acik:"Gönderme, çıkarım ve gerekçe parçalarını birleştir."},
 {k:"kisa",ad:"Kısa Yorum Kutusu",ikon:"✍️",seviye:3,acik:"Yorumunu deftere yaz, ölçütlere göre denetle."},
 {k:"hiz",ad:"Hız Avı",ikon:"⏱️",seviye:1,acik:"60 saniyede kanıt cümlelerini yakala."},
 {k:"dizme",ad:"Cümle Dizme",ikon:"🔀",seviye:2,acik:"Karışık cümleleri doğru sıraya diz."},
 {k:"yazim",ad:"Yazım Doktoru",ikon:"🩺",seviye:2,acik:"Hasta cümleyi muayene et, hatayı bul, tedavi et."},
 {k:"dava",ad:"Dava Dosyası",ikon:"📁",seviye:3,acik:"Kanıt topla, yorum yaz, Dedektif Raporunu indir."},
 {k:"sozcuk",g:[9],ad:"Sözcük Avcısı",ikon:"🔍",seviye:1,acik:"Metnin kilit sözcüklerini yakala, cümle kur."},
 {k:"zincir",g:[10],ad:"Neden-Sonuç Zinciri",ikon:"⛓️",seviye:2,acik:"Gözlemden yargıya halkaları sırala."},
 {k:"mimar",g:[10],ad:"Paragraf Mimarı",ikon:"🏗️",seviye:3,acik:"Analiz paragrafını parçalardan kur."},
 {k:"anlatici",g:[10],ad:"Anlatıcı Değiştir",ikon:"🎭",seviye:3,acik:"Metni başka bakış açısıyla yeniden yaz."},
 {k:"curut",g:[11],ad:"Çürüt ve Savun",ikon:"⚖️",seviye:3,acik:"Yanlış iddiayı kanıtla çürüt."},
 {k:"uslup",g:[11],ad:"Üslup Dedektifi",ikon:"🖋️",seviye:3,acik:"İpuçlarıyla yazarın üslubunu çöz."},
 {k:"kars",g:[11],ad:"İki Metin Karşılaştır",ikon:"🔀",seviye:3,acik:"İki metni benzerlik ve farklarıyla çözümle."},
 {k:"elestiri",g:[11],ad:"Eleştiri Yazısı",ikon:"📝",seviye:3,acik:"Tanıt, çözümle, değerlendir."}];
const oyl=m=>OYUNLAR.filter(o=>(!o.g||o.g.includes(m.sinif))&&!(o.k==="dizme"&&(m.kitap||m.sent.length<4)));
const dkey=(m,k)=>"m|"+m.id+"|"+k;
function metinler(){return METINLER.filter(m=>m.sinif===S.sinif)}
function metinBitti(m){return oyl(m).filter(o=>isDone(dkey(m,o.k))).length}

/* ===== SVG KAPILAR ===== */
const SVG_MEKTEP=`<svg aria-label="Mektep kapısı" viewBox="0 0 140 150"><defs><filter id="stoneL" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".07" numOctaves="4" seed="3" result="n"/><feDiffuseLighting in="n" surfaceScale="1.3" diffuseConstant="1.1" lighting-color="#fff6e0" result="l"><feDistantLight azimuth="235" elevation="50"/></feDiffuseLighting><feComponentTransfer in="l" result="l2"><feFuncR type="linear" slope=".45" intercept=".6"/><feFuncG type="linear" slope=".45" intercept=".6"/><feFuncB type="linear" slope=".45" intercept=".6"/></feComponentTransfer><feComposite in="l2" in2="SourceGraphic" operator="in" result="lit"/><feBlend in="SourceGraphic" in2="lit" mode="multiply"/></filter><filter id="woodL" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".035 .9" numOctaves="4" seed="8" result="n"/><feDiffuseLighting in="n" surfaceScale="1.0" diffuseConstant="1.2" lighting-color="#ffe9cc" result="l"><feDistantLight azimuth="240" elevation="55"/></feDiffuseLighting><feComponentTransfer in="l" result="l2"><feFuncR type="linear" slope=".5" intercept=".55"/><feFuncG type="linear" slope=".5" intercept=".55"/><feFuncB type="linear" slope=".5" intercept=".55"/></feComponentTransfer><feComposite in="l2" in2="SourceGraphic" operator="in" result="lit"/><feBlend in="SourceGraphic" in2="lit" mode="multiply"/></filter><linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".4" stop-color="#d9a52e"/><stop offset=".75" stop-color="#8d6213"/><stop offset="1" stop-color="#e8c25a"/></linearGradient><radialGradient id="brassR" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff6c0"/><stop offset=".5" stop-color="#d4a02a"/><stop offset="1" stop-color="#6e4a0c"/></radialGradient><linearGradient id="iron" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4d52"/><stop offset=".5" stop-color="#2b2d31"/><stop offset="1" stop-color="#17181a"/></linearGradient><linearGradient id="dome" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4c7cc0"/><stop offset=".45" stop-color="#244a82"/><stop offset="1" stop-color="#0f2749"/></linearGradient><linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d4eefb"/><stop offset=".5" stop-color="#7fb2d1"/><stop offset="1" stop-color="#3c6c8d"/></linearGradient><linearGradient id="archSh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".6"/><stop offset=".35" stop-color="#000" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient><linearGradient id="sideSh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".25" stop-color="#000" stop-opacity="0"/><stop offset=".75" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient><radialGradient id="gs"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><clipPath id="arch"><path d="M40 128V68Q40 44 70 28Q100 44 100 68V128Z"/></clipPath><linearGradient id="step" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d5c49a"/><stop offset="1" stop-color="#a99567"/></linearGradient></defs><ellipse cx="70" cy="145" rx="66" ry="5" fill="url(#gs)"/><g filter="url(#stoneL)"><path d="M6 144L13 132H127L134 144Z" fill="#b8a578"/><path d="M13 132L19 123H121L127 132Z" fill="url(#step)"/><path d="M19 124H121V127H19Z" fill="#9a8758"/></g><path d="M6 144H134V147H6Z" fill="#6f5f3d"/><path d="M13 132H127V134H13Z" fill="#000" opacity=".25"/><path d="M19 123H121V125H19Z" fill="#fff" opacity=".35"/><path d="M24 125V62Q24 28 70 10Q116 28 116 62V125Z" fill="#cdbb8e"/><g filter="url(#stoneL)"><polygon points="24.0,62.0 24.7,53.8 40.5,62.1 40.0,68.0" fill="#dac899" stroke="#7d6a40" stroke-width=".5"/><polygon points="24.7,53.8 26.9,46.0 41.9,56.5 40.5,62.1" fill="#cfbd91" stroke="#7d6a40" stroke-width=".5"/><polygon points="26.9,46.0 30.5,38.8 44.2,51.1 41.9,56.5" fill="#dfcd9d" stroke="#7d6a40" stroke-width=".5"/><polygon points="30.5,38.8 35.5,32.0 47.5,46.0 44.2,51.1" fill="#c9b78c" stroke="#7d6a40" stroke-width=".5"/><polygon points="35.5,32.0 42.0,25.8 51.7,41.1 47.5,46.0" fill="#cab88d" stroke="#7d6a40" stroke-width=".5"/><polygon points="42.0,25.8 49.9,20.0 56.9,36.5 51.7,41.1" fill="#ccba8e" stroke="#7d6a40" stroke-width=".5"/><polygon points="49.9,20.0 59.2,14.8 63.0,32.1 56.9,36.5" fill="#ddcb9b" stroke="#7d6a40" stroke-width=".5"/><polygon points="59.2,14.8 70.0,10.0 70.0,28.0 63.0,32.1" fill="#c9b78c" stroke="#7d6a40" stroke-width=".5"/><polygon points="116.0,62.0 115.3,53.8 99.5,62.1 100.0,68.0" fill="#e6d4a2" stroke="#7d6a40" stroke-width=".5"/><polygon points="115.3,53.8 113.1,46.0 98.1,56.5 99.5,62.1" fill="#d3c194" stroke="#7d6a40" stroke-width=".5"/><polygon points="113.1,46.0 109.5,38.8 95.8,51.1 98.1,56.5" fill="#c8b68b" stroke="#7d6a40" stroke-width=".5"/><polygon points="109.5,38.8 104.5,32.0 92.5,46.0 95.8,51.1" fill="#cbb98e" stroke="#7d6a40" stroke-width=".5"/><polygon points="104.5,32.0 98.0,25.8 88.3,41.1 92.5,46.0" fill="#e1cf9e" stroke="#7d6a40" stroke-width=".5"/><polygon points="98.0,25.8 90.1,20.0 83.1,36.5 88.3,41.1" fill="#e0ce9e" stroke="#7d6a40" stroke-width=".5"/><polygon points="90.1,20.0 80.8,14.8 77.0,32.1 83.1,36.5" fill="#cab88d" stroke="#7d6a40" stroke-width=".5"/><polygon points="80.8,14.8 70.0,10.0 70.0,28.0 77.0,32.1" fill="#d5c396" stroke="#7d6a40" stroke-width=".5"/><rect x="24" y="116" width="16" height="8" fill="#c9b78c" stroke="#7d6a40" stroke-width=".5"/><rect x="24" y="106" width="6" height="10" fill="#c9b78c" stroke="#7d6a40" stroke-width=".5"/><rect x="30" y="106" width="10" height="10" fill="#dfcd9d" stroke="#7d6a40" stroke-width=".5"/><rect x="24" y="98" width="6" height="8" fill="#cebc90" stroke="#7d6a40" stroke-width=".5"/><rect x="30" y="98" width="10" height="8" fill="#d8c697" stroke="#7d6a40" stroke-width=".5"/><rect x="24" y="89" width="6" height="9" fill="#d9c798" stroke="#7d6a40" stroke-width=".5"/><rect x="30" y="89" width="10" height="9" fill="#d1bf92" stroke="#7d6a40" stroke-width=".5"/><rect x="24" y="81" width="11" height="8" fill="#ddcb9b" stroke="#7d6a40" stroke-width=".5"/><rect x="35" y="81" width="5" height="8" fill="#ccba8e" stroke="#7d6a40" stroke-width=".5"/><rect x="24" y="71" width="11" height="10" fill="#c9b78c" stroke="#7d6a40" stroke-width=".5"/><rect x="35" y="71" width="5" height="10" fill="#d3c194" stroke="#7d6a40" stroke-width=".5"/><rect x="24" y="64" width="16" height="7" fill="#dac899" stroke="#7d6a40" stroke-width=".5"/><rect x="100" y="115" width="16" height="9" fill="#ddcb9b" stroke="#7d6a40" stroke-width=".5"/><rect x="100" y="106" width="6" height="9" fill="#d5c396" stroke="#7d6a40" stroke-width=".5"/><rect x="106" y="106" width="10" height="9" fill="#cbb98e" stroke="#7d6a40" stroke-width=".5"/><rect x="100" y="96" width="16" height="10" fill="#dbc99a" stroke="#7d6a40" stroke-width=".5"/><rect x="100" y="86" width="16" height="10" fill="#cab88d" stroke="#7d6a40" stroke-width=".5"/><rect x="100" y="78" width="16" height="8" fill="#d0be92" stroke="#7d6a40" stroke-width=".5"/><rect x="100" y="69" width="16" height="9" fill="#e0ce9e" stroke="#7d6a40" stroke-width=".5"/><rect x="100" y="64" width="11" height="5" fill="#dac899" stroke="#7d6a40" stroke-width=".5"/><rect x="111" y="64" width="5" height="5" fill="#dbc99a" stroke="#7d6a40" stroke-width=".5"/></g><path d="M24 124V62Q24 28 70 10Q116 28 116 62V124" fill="none" stroke="#6a5630" stroke-width="1.2"/><path d="M24 124V62Q24 28 70 10" fill="none" stroke="#fff3d0" stroke-width="1.1" opacity=".6"/><path d="M40 128V68Q40 44 70 28Q100 44 100 68V128Z" fill="#1d0f06"/><g clip-path="url(#arch)"><g filter="url(#woodL)"><rect x="40" y="28" width="10" height="100" fill="#6b4020" stroke="#2a160a" stroke-width=".7"/><ellipse cx="45.8" cy="108" rx="1.6" ry="2.6" fill="#3a2010" opacity=".7"/><ellipse cx="45.8" cy="108" rx="3" ry="5" fill="none" stroke="#3a2010" stroke-width=".4" opacity=".45"/><rect x="50" y="28" width="10" height="100" fill="#7a4a26" stroke="#2a160a" stroke-width=".7"/><ellipse cx="55.0" cy="99" rx="1.6" ry="2.6" fill="#3a2010" opacity=".7"/><ellipse cx="55.0" cy="99" rx="3" ry="5" fill="none" stroke="#3a2010" stroke-width=".4" opacity=".45"/><rect x="60" y="28" width="10" height="100" fill="#633a1c" stroke="#2a160a" stroke-width=".7"/><ellipse cx="63.3" cy="75" rx="1.6" ry="2.6" fill="#3a2010" opacity=".7"/><ellipse cx="63.3" cy="75" rx="3" ry="5" fill="none" stroke="#3a2010" stroke-width=".4" opacity=".45"/><rect x="70" y="28" width="10" height="100" fill="#7d4c27" stroke="#2a160a" stroke-width=".7"/><ellipse cx="76.8" cy="100" rx="1.6" ry="2.6" fill="#3a2010" opacity=".7"/><ellipse cx="76.8" cy="100" rx="3" ry="5" fill="none" stroke="#3a2010" stroke-width=".4" opacity=".45"/><rect x="80" y="28" width="10" height="100" fill="#704223" stroke="#2a160a" stroke-width=".7"/><ellipse cx="85.8" cy="74" rx="1.6" ry="2.6" fill="#3a2010" opacity=".7"/><ellipse cx="85.8" cy="74" rx="3" ry="5" fill="none" stroke="#3a2010" stroke-width=".4" opacity=".45"/><rect x="90" y="28" width="10" height="100" fill="#5f381b" stroke="#2a160a" stroke-width=".7"/><ellipse cx="93.2" cy="114" rx="1.6" ry="2.6" fill="#3a2010" opacity=".7"/><ellipse cx="93.2" cy="114" rx="3" ry="5" fill="none" stroke="#3a2010" stroke-width=".4" opacity=".45"/></g><!-- demir şeritler --><g><rect x="40" y="70" width="60" height="5.5" fill="url(#iron)"/><rect x="40" y="104" width="60" height="5.5" fill="url(#iron)"/><path d="M40 70H100" stroke="#8a8d92" stroke-width=".5" opacity=".7"/><path d="M40 104H100" stroke="#8a8d92" stroke-width=".5" opacity=".7"/></g><g fill="url(#brassR)" stroke="#3a2808" stroke-width=".3"><circle cx="43" cy="72.7" r="1.25"/><circle cx="50" cy="72.7" r="1.25"/><circle cx="57" cy="72.7" r="1.25"/><circle cx="64" cy="72.7" r="1.25"/><circle cx="76" cy="72.7" r="1.25"/><circle cx="83" cy="72.7" r="1.25"/><circle cx="90" cy="72.7" r="1.25"/><circle cx="97" cy="72.7" r="1.25"/><circle cx="43" cy="106.7" r="1.25"/><circle cx="50" cy="106.7" r="1.25"/><circle cx="57" cy="106.7" r="1.25"/><circle cx="64" cy="106.7" r="1.25"/><circle cx="76" cy="106.7" r="1.25"/><circle cx="83" cy="106.7" r="1.25"/><circle cx="90" cy="106.7" r="1.25"/><circle cx="97" cy="106.7" r="1.25"/></g><!-- üst pencere --><path d="M44 64Q44 50 70 36Q96 50 96 64V68H44Z" fill="#1d1208"/><path d="M46.5 65Q47 52 70 39.5Q93 52 93.5 65Z" fill="url(#glass)"/><path d="M70 40V65M58 46V65M82 46V65M46.5 56H93.5" stroke="#2a190a" stroke-width="1.3"/><path d="M50 62L60 46L64 47L55 63Z" fill="#fff" opacity=".35"/><!-- orta çizgi --><path d="M70 28V128" stroke="#170b04" stroke-width="1.8"/><path d="M71.2 70V128" stroke="#b07a46" stroke-width=".5" opacity=".6"/><!-- halkalar --><g><g fill="none" stroke="url(#brass)" stroke-width="1.9"><circle cx="63" cy="91" r="4"/><circle cx="77" cy="91" r="4"/></g><g fill="url(#brassR)" stroke="#3a2808" stroke-width=".3"><circle cx="63" cy="86" r="2"/><circle cx="77" cy="86" r="2"/></g><ellipse cx="63" cy="96.5" rx="3.6" ry="1" fill="#000" opacity=".3"/><ellipse cx="77" cy="96.5" rx="3.6" ry="1" fill="#000" opacity=".3"/></g><!-- ışık-gölge --><rect x="40" y="28" width="60" height="100" fill="url(#archSh)"/><rect x="40" y="28" width="60" height="100" fill="url(#sideSh)"/><rect x="40" y="123" width="60" height="5" fill="#000" opacity=".4"/></g><!-- yan pencereler --><g><rect x="26.5" y="68" width="11" height="17" rx="5.5" fill="#1c2a40"/><rect x="28" y="69.5" width="8" height="14" rx="4" fill="url(#glass)"/><path d="M32 69.5V83.5M28 76.5H36" stroke="#1c2a40" stroke-width=".9"/><path d="M29 71L31 70.5L31 76L29 77Z" fill="#fff" opacity=".4"/><rect x="26.5" y="85" width="11" height="2.2" fill="#8d7a50"/><rect x="102.5" y="68" width="11" height="17" rx="5.5" fill="#1c2a40"/><rect x="104" y="69.5" width="8" height="14" rx="4" fill="url(#glass)"/><path d="M108 69.5V83.5M104 76.5H112" stroke="#1c2a40" stroke-width=".9"/><rect x="102.5" y="85" width="11" height="2.2" fill="#8d7a50"/></g><!-- alınlık / kubbe --><path d="M50 21L70 2.5L90 21Z" fill="url(#dome)"/><path d="M70 2.5L90 21H70Z" fill="#000" opacity=".25"/><path d="M50 21L70 2.5L72 4L55 21Z" fill="#fff" opacity=".22"/><path d="M49 21H91V24H49Z" fill="#0e2547"/><path d="M49 21H91" stroke="#6d95c9" stroke-width=".6"/><circle cx="70" cy="2.8" r="2" fill="url(#brassR)"/><circle cx="70" cy="28.5" r="4.4" fill="url(#brassR)" stroke="#5a3f0c" stroke-width=".6"/><path d="M68 27.5L70 24.5L72 27.5L70 30.5Z" fill="#8a2a2a"/></svg>`;
const SVG_CARSI=`<svg aria-label="Çarşı tezgâhı" viewBox="0 0 140 150"><defs><filter id="wd" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".03 .8" numOctaves="4" seed="6" result="n"/><feDiffuseLighting in="n" surfaceScale="1.0" diffuseConstant="1.2" lighting-color="#ffe9cc" result="l"><feDistantLight azimuth="240" elevation="55"/></feDiffuseLighting><feComponentTransfer in="l" result="l2"><feFuncR type="linear" slope=".5" intercept=".55"/><feFuncG type="linear" slope=".5" intercept=".55"/><feFuncB type="linear" slope=".5" intercept=".55"/></feComponentTransfer><feComposite in="l2" in2="SourceGraphic" operator="in" result="lit"/><feBlend in="SourceGraphic" in2="lit" mode="multiply"/></filter><filter id="wdv" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".8 .03" numOctaves="4" seed="3" result="n"/><feDiffuseLighting in="n" surfaceScale="1.0" diffuseConstant="1.2" lighting-color="#ffe9cc" result="l"><feDistantLight azimuth="240" elevation="55"/></feDiffuseLighting><feComponentTransfer in="l" result="l2"><feFuncR type="linear" slope=".5" intercept=".55"/><feFuncG type="linear" slope=".5" intercept=".55"/><feFuncB type="linear" slope=".5" intercept=".55"/></feComponentTransfer><feComposite in="l2" in2="SourceGraphic" operator="in" result="lit"/><feBlend in="SourceGraphic" in2="lit" mode="multiply"/></filter><filter id="cl" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="5" result="n"/><feDiffuseLighting in="n" surfaceScale=".5" diffuseConstant="1.1" lighting-color="#fff" result="l"><feDistantLight azimuth="235" elevation="60"/></feDiffuseLighting><feComponentTransfer in="l" result="l2"><feFuncR type="linear" slope=".3" intercept=".74"/><feFuncG type="linear" slope=".3" intercept=".74"/><feFuncB type="linear" slope=".3" intercept=".74"/></feComponentTransfer><feComposite in="l2" in2="SourceGraphic" operator="in" result="lit"/><feBlend in="SourceGraphic" in2="lit" mode="multiply"/></filter><filter id="wall" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="3" seed="12" result="n"/><feDiffuseLighting in="n" surfaceScale="1.2" diffuseConstant="1" lighting-color="#fff0d8" result="l"><feDistantLight azimuth="230" elevation="55"/></feDiffuseLighting><feComponentTransfer in="l" result="l2"><feFuncR type="linear" slope=".5" intercept=".5"/><feFuncG type="linear" slope=".5" intercept=".5"/><feFuncB type="linear" slope=".5" intercept=".5"/></feComponentTransfer><feComposite in="l2" in2="SourceGraphic" operator="in" result="lit"/><feBlend in="SourceGraphic" in2="lit" mode="multiply"/></filter><linearGradient id="red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e05252"/><stop offset=".6" stop-color="#b92f2f"/><stop offset="1" stop-color="#8c1c1c"/></linearGradient><linearGradient id="cream" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset=".6" stop-color="#efe5cd"/><stop offset="1" stop-color="#d4c8a8"/></linearGradient><linearGradient id="post" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4b2d16"/><stop offset=".45" stop-color="#85552f"/><stop offset="1" stop-color="#40250f"/></linearGradient><linearGradient id="top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9824f"/><stop offset=".25" stop-color="#97612f"/><stop offset="1" stop-color="#74461f"/></linearGradient><linearGradient id="front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4223"/><stop offset="1" stop-color="#46280f"/></linearGradient><linearGradient id="room" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3624"/><stop offset=".6" stop-color="#6b5037"/><stop offset="1" stop-color="#3a2916"/></linearGradient><radialGradient id="ap" cx=".35" cy=".28" r=".85"><stop offset="0" stop-color="#ffb08e"/><stop offset=".35" stop-color="#e03e24"/><stop offset=".8" stop-color="#9a1c0c"/><stop offset="1" stop-color="#5e0e05"/></radialGradient><radialGradient id="or" cx=".35" cy=".28" r=".85"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".4" stop-color="#f5a21e"/><stop offset=".85" stop-color="#b85f08"/><stop offset="1" stop-color="#7a3a04"/></radialGradient><radialGradient id="pr" cx=".35" cy=".28" r=".85"><stop offset="0" stop-color="#e6f5ae"/><stop offset=".4" stop-color="#8dc443"/><stop offset=".85" stop-color="#4a8a1e"/><stop offset="1" stop-color="#2f5e10"/></radialGradient><radialGradient id="gr" cx=".35" cy=".28" r=".85"><stop offset="0" stop-color="#c9a0e0"/><stop offset=".45" stop-color="#6e2f9a"/><stop offset="1" stop-color="#2f0f4a"/></radialGradient><linearGradient id="vase" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6e3512"/><stop offset=".3" stop-color="#e09a4a"/><stop offset=".6" stop-color="#b8661f"/><stop offset="1" stop-color="#5a2a0c"/></linearGradient><linearGradient id="jar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2f5a6a"/><stop offset=".35" stop-color="#6fb0c4"/><stop offset=".7" stop-color="#3d7a8e"/><stop offset="1" stop-color="#1f4452"/></linearGradient><linearGradient id="lamp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9c6c14"/><stop offset=".5" stop-color="#ffe9a0"/><stop offset="1" stop-color="#8a5e10"/></linearGradient><radialGradient id="glow"><stop offset="0" stop-color="#ffd878" stop-opacity=".85"/><stop offset="1" stop-color="#ffd878" stop-opacity="0"/></radialGradient><radialGradient id="gs"><stop offset="0" stop-color="#000" stop-opacity=".4"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><linearGradient id="awSh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".18" stop-color="#000" stop-opacity="0"/><stop offset=".78" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient><clipPath id="awc"><path d="M8 36H132L125 68H15Z"/></clipPath><clipPath id="roomc"><rect x="18" y="38" width="104" height="70"/></clipPath></defs><ellipse cx="70" cy="145" rx="64" ry="5" fill="url(#gs)"/><!-- iç mekan --><g clip-path="url(#roomc)"><rect x="18" y="38" width="104" height="70" fill="url(#room)" filter="url(#wall)"/><rect x="18" y="38" width="104" height="70" fill="#000" opacity=".18"/></g><!-- direkler --><rect x="12.5" y="38" width="6" height="106" rx="1.5" fill="url(#post)" filter="url(#wdv)"/><rect x="121.5" y="38" width="6" height="106" rx="1.5" fill="url(#post)" filter="url(#wdv)"/><rect x="12.5" y="38" width="1.4" height="106" fill="#fff" opacity=".18"/><!-- tente --><path d="M8 36H132L125 68H15Z" fill="url(#red)"/><g clip-path="url(#awc)"><g fill="url(#cream)"><path d="M17 36H36L34 68H15Z"/><path d="M53 36H72L72 68H53Z"/><path d="M89 36H108L109 68H90Z"/><path d="M122 36H132V68H124Z"/></g><g filter="url(#cl)"><rect x="0" y="36" width="140" height="34" fill="#fff" opacity=".02"/></g><!-- kıvrım gölgeleri --><g fill="#000" opacity=".16"><path d="M30 36L36 36L34 68L29 68Z"/><path d="M66 36L72 36L72 68L66 68Z"/><path d="M102 36L108 36L109 68L103 68Z"/></g><g fill="#fff" opacity=".14"><path d="M12 36L17 36L15 68L11 68Z"/><path d="M45 36L50 36L50 68L45 68Z"/><path d="M81 36L86 36L87 68L82 68Z"/></g><rect x="0" y="36" width="140" height="32" fill="url(#awSh)"/></g><path d="M15 68Q21 80 27 68Q33 80 39 68Q45 80 51 68Q57 80 63 68Q69 80 75 68Q81 80 87 68Q93 80 99 68Q105 80 111 68Q117 80 123 68Z" fill="#b02b2b"/><g fill="url(#cream)"><path d="M27 68Q33 80 39 68ZM51 68Q57 80 63 68ZM75 68Q81 80 87 68ZM99 68Q105 80 111 68Z"/></g><path d="M15 68H125" stroke="#000" stroke-opacity=".25" stroke-width="1.2"/><path d="M17 69Q22 77 27 69M39 69Q44 77 51 69M63 69Q69 77 75 69M87 69Q93 77 99 69M111 69Q117 77 123 69" fill="none" stroke="#000" stroke-opacity=".18" stroke-width=".8"/><!-- tente gölgesi içeriye --><path d="M18 80Q70 92 122 80V108H18Z" fill="#000" opacity=".0"/><rect x="5" y="34" width="130" height="3.6" rx="1.8" fill="url(#top)" filter="url(#wd)"/><rect x="5" y="34" width="130" height="1" fill="#e6bd8a" opacity=".7"/><!-- fener --><path d="M70 16V35" stroke="#3a3a3a" stroke-width="1.1"/><circle cx="70" cy="30" r="15" fill="url(#glow)" opacity=".6"/><path d="M63.5 16.5H76.5L79 22.5H61Z" fill="#7d4f10"/><path d="M62 22.5H78L76 36Q70 38.5 64 36Z" fill="url(#lamp)" stroke="#5a3d0a" stroke-width=".6"/><path d="M66 24V35M70 22.5V37M74 24V35" stroke="#6a4610" stroke-width=".5" opacity=".6"/><ellipse cx="70" cy="30" rx="4" ry="5.5" fill="#fff6cc"/><!-- tezgah --><rect x="17" y="104" width="106" height="4" rx="1" fill="url(#top)" filter="url(#wd)"/><rect x="17" y="104" width="106" height="1.2" fill="#e8c498" opacity=".8"/><rect x="18" y="108" width="104" height="10" fill="url(#front)" filter="url(#wd)"/><path d="M18 108H122" stroke="#000" stroke-opacity=".4" stroke-width="1.2"/><path d="M50 108V118M90 108V118" stroke="#2a160a" stroke-opacity=".6" stroke-width=".9"/><rect x="24" y="118" width="6" height="26" fill="url(#post)" filter="url(#wdv)"/><rect x="110" y="118" width="6" height="26" fill="url(#post)" filter="url(#wdv)"/><rect x="30" y="120" width="80" height="23" fill="#2a170a"/><path d="M30 120H110" stroke="#000" stroke-width="2" opacity=".4"/><!-- çuval --><path d="M44 142Q40 130 46 124Q56 120 66 124Q72 130 68 142Z" fill="#c9a96a"/><path d="M44 142Q40 130 46 124Q56 120 66 124Q72 130 68 142Z" fill="#000" opacity=".12"/><path d="M47 124Q56 128 65 124" stroke="#6a5026" stroke-width="1.2" fill="none"/><path d="M50 130L49 140M57 128L57 141M63 130L64 140" stroke="#8a6c36" stroke-width=".6" opacity=".6"/><!-- sepet --><g><path d="M22 104Q24 90 42 90Q60 90 62 104Z" fill="#c99250"/><path d="M22 104Q24 90 42 90Q60 90 62 104Z" fill="url(#front)" opacity=".28"/><path d="M24 100H60M23 96H61M25 93H59" stroke="#7a5320" stroke-width=".8" opacity=".6"/><path d="M30 91L28 104M37 90L36 104M44 90L44 104M51 90L52 104M57 92L59 104" stroke="#7a5320" stroke-width=".7" opacity=".55"/></g><!-- meyveler --><circle cx="31" cy="90" r="7.6" fill="url(#ap)"/><path d="M31 83Q32 79.5 35 78.5" stroke="#3e2410" stroke-width="1.1" fill="none"/><path d="M32.5 82Q37 78.5 39.5 82Q36 84.5 32.5 82Z" fill="#4d8a28"/><ellipse cx="28.5" cy="87" rx="2.3" ry="1.4" fill="#fff" opacity=".6"/><circle cx="45" cy="90" r="7.6" fill="url(#or)"/><ellipse cx="42.4" cy="87" rx="2.3" ry="1.4" fill="#fff" opacity=".55"/><circle cx="45" cy="83" r=".9" fill="#5a3a0c"/><circle cx="55" cy="95" r="6.2" fill="url(#ap)"/><ellipse cx="53" cy="92.6" rx="1.8" ry="1.1" fill="#fff" opacity=".55"/><circle cx="38.5" cy="96" r="6" fill="url(#gr)"/><ellipse cx="36.6" cy="93.8" rx="1.7" ry="1" fill="#fff" opacity=".45"/><!-- armutlar --><g><path d="M76 103.5Q66 101 68 93Q70 85 76 81Q82 85 84 93Q86 101 76 103.5Z" fill="url(#pr)"/><path d="M76 81Q77 78 79.5 77" stroke="#3e2410" stroke-width="1.1" fill="none"/><ellipse cx="72.4" cy="91" rx="1.8" ry="3.6" fill="#fff" opacity=".4"/></g><g><path d="M91 103.5Q81 101 83 94Q85 87 91 84Q97 87 99 94Q101 101 91 103.5Z" fill="url(#pr)"/><ellipse cx="87.4" cy="93" rx="1.5" ry="3" fill="#fff" opacity=".35"/></g><!-- çömlek --><g><path d="M107 104Q99 102 100 93Q101 85 105 83V79H112V83Q117 85 118 93Q119 102 111 104Z" fill="url(#vase)"/><path d="M103 79H114" stroke="#4a2408" stroke-width="2.6" stroke-linecap="round"/><path d="M101 93Q109 96.5 118 93" stroke="#f7dca4" stroke-width="1.1" fill="none" opacity=".75"/><path d="M101.4 97Q109 100.5 117.6 97" stroke="#4a2408" stroke-width=".9" fill="none" opacity=".55"/><path d="M102.6 90Q103.4 86 106 85" stroke="#fff" stroke-width="1.3" fill="none" opacity=".5"/></g><!-- temas gölgeleri --><g fill="#000" opacity=".3"><ellipse cx="42" cy="104.5" rx="22" ry="1.5"/><ellipse cx="84" cy="104.5" rx="18" ry="1.3"/><ellipse cx="109" cy="104.5" rx="10" ry="1.3"/></g></svg>`;

/* ===== ANA EKRANLAR ===== */
const SVG_DEDEKTIF=`<img src="icon192.png" alt="M.K." style="width:100%;height:auto;display:block">`;
const IMZA=`<div class="imza"><div class="imzafig">${SVG_DEDEKTIF}</div><div><b>Metin Dedektifi</b><div class="muted">Hazırlayan: Mahmut Kaymak</div><div class="muted">Türk Dili ve Edebiyatı Öğretmeni · Araklı Mehmet Akif Ersoy Anadolu Lisesi</div></div></div>`;
function sunus(){
 const d=$("#dlg");
 d.innerHTML=`<h3>📖 Sunuş</h3><div style="text-align:center"><img src="icon192.png" alt="M.K." style="width:90px;height:90px"></div><p>Sevgili dedektif,</p><p>Bir metni okumak, ona dışarıdan bakmak değildir; satırların arasına girip ipuçlarını toplamaktır. Bir sözcüğün neden seçildiğini, bir dizenin neden orada durduğunu, bir cümlenin neyi gizleyip neyi gösterdiğini ancak dikkatle bakınca fark edersin.</p><p><b>Metin Dedektifi</b>, bunun için hazırlandı. Burada her yorumunu metinden bir kanıtla destekleyeceksin; çünkü iyi bir okur “bence” demekle yetinmez, “çünkü metinde şöyle diyor” der.</p><p><b>Maarif</b> kapısında kavramları öğrenip kendini sınayacak, <b>Amel Çarşısı</b>’nda ise öğrendiklerini metinler üzerinde uygulayacaksın. Yanlışların seni yıldırmasın; her yanlış, bir sonraki ipucuna giden yoldur.</p><p>Gözün keskin, merakın hiç eksik olmasın. İyi okumalar!</p><div style="text-align:right"><img src="imza.png" alt="Mahmut Kaymak imzası" style="width:150px;max-width:60%"><div class="muted">Mahmut Kaymak · Türk Dili ve Edebiyatı Öğretmeni</div></div><div class="row"><button class="btn" id="dk">Tamam</button></div>`;
 d.showModal();$("#dk").onclick=()=>d.close();
}
function sinifSec(){
 S.sinif=null;hud();
 app.innerHTML=`<div class="card heroC"><div class="herofig">${SVG_DEDEKTIF}</div><div><h2>Hoş geldin, dedektif!</h2><p>Metinleri incele, kanıtları bul, yorumunu temellendir. Önce sınıfını seç.</p><div class="muted">${badge()}</div></div></div>
 <div class="sinifg">${[9,10,11].map(g=>`<div class="sinifb " data-g="${g}"><div class="no">${g}</div><div><b>${g}. Sınıf</b><div class="muted">Türk Dili ve Edebiyatı</div></div></div>`).join("")}</div>
 <div class="row" style="margin-top:12px"><button class="btn ghost" id="sun">📖 Sunuş</button><button class="btn ghost" id="kay">📚 Kaynakça notu</button><button class="btn ghost" id="rst">↺ İlerlemeyi sıfırla</button></div>${IMZA}`;
 app.querySelectorAll(".sinifb:not(.off)").forEach(e=>e.onclick=()=>{S.sinif=+e.dataset.g;save();applyTheme();sinifHome()});
 $("#sun").onclick=sunus;
 $("#kay").onclick=kaynakca;
 $("#rst").onclick=()=>{const rb=$("#rst");if(!rb.dataset.s){rb.dataset.s=1;rb.dataset.t=rb.textContent;rb.textContent="Emin misin? Tekrar dokun";setTimeout(()=>{delete rb.dataset.s;rb.textContent=rb.dataset.t},3000);return}{S={pts:0,streak:0,done:{},sinif:null,hak:0,usta:{},konu:{},yar:{best:{},gun:{},gunler:[],duello:{}},tel:{id:S.tel&&S.tel.id,sure:{},oyun:{}},prof:S.prof||null};save();hud();sinifSec()}};
 toTop();
}
function kaynakca(){
 const d=$("#dlg");
 d.innerHTML=`<h3>📚 Kaynakça notu</h3><p>Bu uygulamadaki metinlerin çoğu (şiir, deneme, hikâye, anı) ders için <b>özgün olarak</b> yazılmıştır (Mahmut Kaymak). Ders kitabı metinlerine dayalı etkinlikler 📘 işaretlidir; bu etkinliklerde metnin tamamı alınmamış, yalnızca kısa alıntılar ve özgün sorular kullanılmıştır. Kaynaklar:</p><ul>${METINLER.filter(x=>x.kitap&&(!S.sinif||x.sinif===S.sinif)).map(x=>`<li class="muted">${x.kaynak}</li>`).join("")}</ul><p class="muted">Ders kitabındaki metin ve soruların hakları MEB’e aittir.</p><p class="muted">Etkinlikler, Türkiye Yüzyılı Maarif Modeli Türk Dili ve Edebiyatı dersi öğretim programının öğrenme çıktılarına (okuma, anlam oluşturma, yazma ve kural uygulama) göre tasarlanmıştır.</p><button class="btn" id="kp">Kapat</button>`;
 d.showModal();$("#kp").onclick=()=>d.close();
}
function sinifHome(){
 hud();
 app.innerHTML=`<div class="card"><h2>${S.sinif}. Sınıf</h2><div class="muted">Bir kapı seç:</div></div>
 <div class="doors"><div class="door" id="d1">${SVG_MEKTEP}<b>Maarif</b><span>Öğren: kavram kartları</span></div><div class="door" id="d2">${SVG_CARSI}<b>Amel Çarşısı</b><span>Uygula: oyunlar ve senaryolar</span></div></div>
 <div class="row" style="margin-top:12px"><button class="btn ghost" id="geri">← Sınıflar</button></div>`;
 $("#d1").onclick=maarif;$("#d2").onclick=carsi;$("#geri").onclick=sinifSec;toTop();
}

/* ===== MAARIF (ÖĞRENME) ===== */
const kartVar=k=>!k.sinif||k.sinif.includes(S.sinif);
function maarif(){
 const grup=[["📖 1. Kat · Okuma ve anlam oluşturma",KARTLAR.filter(k=>kartVar(k)&&k.cikti.startsWith("TDE2"))],["✍️ 2. Kat · Yazma ve kural uygulama",KARTLAR.filter(k=>kartVar(k)&&k.cikti.startsWith("TDE4"))]];
 let h=`<button class="btn ghost" id="geri">← ${S.sinif}. Sınıf</button><div class="kapi-ust"><div style="max-width:110px;margin:auto">${SVG_MEKTEP}</div><h2>Maarif</h2><div class="muted">Koridorda yürü, bir derslik seç: kavram kartını oku, kendini sına.</div><div class="row" style="justify-content:center;margin-top:8px"><button class="btn gold" id="hf">🎴 Eşleştirme Atölyesi</button>${S.sinif===9?`<button class="btn gold" id="ck">🎡 Kavram Çarkı</button>`:""}</div></div>`;
 let n=0;
 grup.forEach(([ad,list])=>{h+=`<div class="kat">${ad}</div><div class="koridor">`;list.forEach((k,i)=>{n++;const d=isDone("c|"+k.id);
  h+=`<div class="derslik ${i%2?"sag":"sol"} ${d?"bitti":""}" data-k="${k.id}"><span class="tahta-i">${k.ikon}</span><div class="kapi">${SVG_MEKTEP}</div><div class="met"><span class="plaka">Derslik ${n}${d?" ✔ "+S.done["c|"+k.id]:""}</span><div class="ad">${k.baslik}</div><div class="ic">${k.cikti.split(" · ")[0]}</div></div></div>`});
  h+=`</div>`});
 app.innerHTML=h;$("#geri").onclick=sinifHome;$("#hf").onclick=gHafiza;if($("#ck"))$("#ck").onclick=gCark;
 app.querySelectorAll("[data-k]").forEach(e=>e.onclick=()=>kart(e.dataset.k));toTop();
}
function kart(id){
 const k=KARTLAR.find(x=>x.id===id);
 app.innerHTML=`<button class="btn ghost" id="geri">← Maarif</button><h2>${k.ikon} ${k.baslik}</h2><div class="muted">${k.cikti}</div>
 <div class="card">${k.bilgi.map(b=>`<p>${b}</p>`).join("")}</div>
 <div class="card" style="background:#fff9e6"><b>Örnek</b><p>${k.ornek}</p></div>
 <button class="btn gold" id="sina">Kendini sına →</button>`;
 $("#geri").onclick=maarif;
 $("#sina").onclick=()=>{
  const items=k.sina.map(x=>({q:x[0],o:opts(x[1]),why:x[2]}));
  runMC({back:()=>kart(id),title:k.ikon+" "+k.baslik,cls:"s-kanit",items,cb:(pt,max)=>{award("c|"+k.id,pt);bitis({back:maarif,backLabel:"Maarif'e dön",pt,max,again:()=>kart(id)})}});
 };toTop();
}

/* ===== AMEL ÇARŞISI ===== */
function carsi(){
 const renk=TEMA_RENK[S.sinif]||TEMA_RENK[9],mal=temalar().map(t=>t.ikon);
 let h=`<button class="btn ghost" id="geri">← ${S.sinif}. Sınıf</button><div class="kapi-ust"><div style="max-width:110px;margin:auto">${SVG_CARSI}</div><h2>Amel Çarşısı</h2><div class="muted">Bilgiyi işe dök: sokağa gir, tezgâhları gez.</div></div><div class="sokak"><div class="yol"><span class="fener" style="top:4px">🏮</span><span class="fener" style="top:42%">🏮</span><span class="fener" style="bottom:4px">🏮</span></div>`;
 temalar().forEach((t,i)=>{
  const ms=metinler().filter(m=>m.tema===t.id),yon=i%2?"sag":"sol",st=`style="--c1:${renk[i]}"`;
  const dir=`<span class="direk ${yon==="sol"?"r":"l"}"></span>`;
  if(t.soon){h+=`<div class="tezgah ${yon} kapali" ${st}><div class="tente"></div><div class="govde"><span class="mal">${mal[i]}</span><div class="tabela">${t.id}. Tema<br>${t.ad}</div><div class="alt">Kepenk kapalı · yakında</div></div></div>`;return}
  const done=ms.reduce((s,m)=>s+metinBitti(m),0),tot=ms.reduce((s,m)=>s+oyl(m).length,0);
  h+=`<div class="tezgah ${yon}" data-t="${t.id}" ${st}><div class="tente"></div><div class="govde">${dir}<span class="mal">${mal[i]}</span><div class="tabela">${t.id}. Tema<br>${t.ad}</div><div class="alt">${t.tur}<br>${ms.length} metin · ${done}/${tot}</div><div class="tab"><i style="width:${tot?done/tot*100:0}%"></i></div></div></div>`});
 const ss=SENARYOLAR.filter(s=>s.sinif===S.sinif),sd=ss.filter(s=>isDone("s|"+s.id)).length;
 h+=`</div><div class="meydan" id="sen"><div class="kubbe"></div><div class="bina"><b>📜 Senaryo Meydanı · Senaryo Sınavı</b><div class="muted">Durum, metin ve sorular · ${sd}/${ss.length} senaryo</div><div class="bar"><i style="width:${ss.length?sd/ss.length*100:0}%"></i></div></div></div>`;
 app.innerHTML=h;$("#geri").onclick=sinifHome;
 app.querySelectorAll("[data-t]").forEach(e=>e.onclick=()=>tema(+e.dataset.t));
 $("#sen").onclick=senaryoListe;toTop();
}
function tema(id){
 const t=temalar().find(x=>x.id===id);
 const ms=metinler().filter(m=>m.tema===id).sort((a,b)=>a.seviye-b.seviye);
 let h=`<button class="btn ghost" id="geri">← Amel Çarşısı</button><h2>${t.ikon} ${t.ad}</h2>`;
 ms.forEach(m=>{h+=`<div class="card click" data-m="${m.id}"><h3>${TURIKON[m.tur]} ${m.baslik} <span class="star">${stars(m.seviye)}</span></h3><div class="muted">${m.kitap?"📘 Ders kitabı · ":""}${m.tur} · ${metinBitti(m)}/${oyl(m).length} etkinlik tamamlandı</div><div class="bar"><i style="width:${metinBitti(m)/oyl(m).length*100}%"></i></div></div>`});
 app.innerHTML=h;$("#geri").onclick=carsi;
 app.querySelectorAll("[data-m]").forEach(e=>e.onclick=()=>metin(e.dataset.m));toTop();
}
function sentHTML(arr,cls){return arr.map((s,i)=>`<span class="sent ${cls||""}" data-i="${i}"><sup>${i+1}</sup>${s}</span>`).join(" ")}
function metinHTML(m,cls){return `<div class="${NAZIM.includes(m.tur)?"poem ":""}txt">${sentHTML(m.sent,cls)}</div>`}
function kitapKutu(m){let v="";try{v=localStorage.getItem("kt|"+m.id)||""}catch(e){}
 return `<div class="card"><span class="tag">📘 Ders kitabı metni</span><div class="muted" style="margin:6px 0">Metnin tamamı kitapta. Etkinliklerde yalnızca aşağıdaki kısa alıntılar kullanılır.</div>${metinHTML(m)}<details style="margin-top:8px"><summary><b>Öğretmen/öğrenci notu: metni buraya yapıştır</b> (yalnızca bu cihazda saklanır)</summary><textarea id="kt" rows="6" style="width:100%;margin-top:6px" placeholder="Kitaptaki metni buraya yapıştırırsan okuma kolaylığı için aşağıda gösterilir.">${v.replace(/</g,"&lt;")}</textarea><button class="btn ghost" id="ktk">Kaydet</button></details>${v?`<div class="card ${NAZIM.includes(m.tur)?"poem":""}" style="margin-top:8px;white-space:pre-wrap">${v.replace(/</g,"&lt;")}</div>`:""}</div>`}
function metin(id){
 const m=METINLER.find(x=>x.id===id);
 let h=`<button class="btn ghost" id="geri">← ${temalar().find(t=>t.id===m.tema).ad}</button><h2>${TURIKON[m.tur]} ${m.baslik}</h2><div class="muted">${m.tur}</div>${m.kitap?kitapKutu(m):`<div class="card">${metinHTML(m)}</div>`}<div class="muted">${m.kaynak}</div><h3 style="margin-top:12px">Etkinlikler (kolaydan zora)</h3>`;
 oyl(m).forEach(o=>{const d=S.done[dkey(m,o.k)];h+=`<div class="card click" data-o="${o.k}"><div class="row"><span style="font-size:24px">${o.ikon}</span><div style="flex:1"><b>${o.ad}</b> <span class="star">${stars(o.seviye)}</span><div class="muted">${o.acik}</div></div>${d!==undefined?`<span class="tag g">✔ ${d}</span>`:""}</div></div>`});
 app.innerHTML=h;$("#geri").onclick=()=>tema(m.tema);
 app.querySelectorAll("[data-o]").forEach(e=>e.onclick=()=>oyun(m,e.dataset.o));
 const kk=$("#ktk");if(kk)kk.onclick=()=>{try{localStorage.setItem("kt|"+m.id,$("#kt").value)}catch(e){}metin(m.id)};toTop();
}
function ust(m,o,extra){return `<button class="btn ghost" id="geri">← ${m.baslik}</button><div class="sahne s-${o.k}"><span style="font-size:22px">${o.ikon}</span>${o.ad}${extra||""}</div>`}
function sonraki(m,o){const L=oyl(m),i=L.findIndex(x=>x.k===o.k);return i<L.length-1?()=>oyun(m,L[i+1].k):()=>metin(m.id)}
function bitis(c){
 app.innerHTML=`<div class="card"><h2>${c.pt>=c.max*0.6?"Harika iş! 🎉":"İyi deneme! 💪"}</h2><p>Bu etkinlikten <b>${c.pt}/${c.max}</b> puan aldın.</p>${c.extra||""}<div class="row"><button class="btn" id="tek">Tekrar dene</button>${c.next?'<button class="btn gold" id="sonra">Sıradaki etkinlik →</button>':""}<button class="btn ghost" id="don">${c.backLabel||"Geri dön"}</button></div></div>`;
 $("#tek").onclick=c.again;if(c.next)$("#sonra").onclick=c.next;$("#don").onclick=c.back;toTop();
}
function oyun(m,k){
 const o=OYUNLAR.find(x=>x.k===k);toTop();
 ({kanit:gKanit,ded:gDed,ses:gSes,yalan:gYalan,mer:gMer,yap:gYap,kisa:gKisa,kural:gKural,hiz:gHiz,dizme:gDizme,yazim:gYazim,dava:gDava,sozcuk:gSozcuk,zincir:gZincir,mimar:gMimar,anlatici:gAnlatici,curut:gCurut,uslup:gUslup,kars:gKars,elestiri:gElestiri})[k](m,o);
 const g=$("#geri");if(g)g.onclick=()=>metin(m.id);
}
function metinBit(m,o,key,pt,max,extra){award(key,pt);bitis({pt,max,extra,back:()=>metin(m.id),backLabel:"Metne dön",again:()=>oyun(m,o.k),next:sonraki(m,o)})}

/* ===== CÜMLE SEÇME TURU (Kanıt Avı, Dedektif, Kural 1. aşama) ===== */
function selRound(c){ // c:{m,o,sents,items:[{q(html),a:[],why,hint}],cls,box,cb,poem,counter}
 const items=c.items;let n=0,pt=0,tries=0,sel=new Set(),locked=false;
 function draw(){
  const it=items[n];
  app.innerHTML=ust(c.m,c.o,`<span class="torba">${c.counter?c.counter+" ":""}<span id="cnt">0</span>/${it.a.length}</span>`)+`<div class="muted">Soru ${n+1}/${items.length}</div>`+
   (c.box?`<div class="pano" id="pano"><div class="note">${it.q}</div><div class="dosya ${c.poem?"poem":""} txt ${c.cls||""}" id="mt">${sentHTML(c.sents)}</div></div>`
         :`<div class="card"><b>${it.q}</b></div><div class="card ${c.poem?"poem":""} txt ${c.cls||""}" id="mt">${sentHTML(c.sents)}</div>`)+
   `<div id="fb"></div><div class="row"><button class="btn" id="kon">Kontrol et</button></div>`;
  $("#geri").onclick=c.back||(()=>metin(c.m.id));
  app.querySelectorAll(".sent").forEach(e=>e.onclick=()=>{if(locked)return;const i=+e.dataset.i;sel.has(i)?sel.delete(i):sel.add(i);e.classList.toggle("sel");$("#cnt").textContent=sel.size});
  $("#kon").onclick=check;
 }
 function nextBtn(){$("#kon").outerHTML=`<button class="btn gold" id="ilr">${n<items.length-1?"Sonraki":"Devam"}</button>`;$("#ilr").onclick=()=>{n++;tries=0;sel=new Set();locked=false;if(n>=items.length)c.cb(pt,items.length*10);else draw()}}
 function check(){
  if(locked)return;const it=items[n];
  if(!sel.size){$("#fb").innerHTML=`<div class="fb bad">Önce en az bir cümle işaretle.</div>`;return}
  const ok=sel.size===it.a.length&&it.a.every(i=>sel.has(i));tries++;
  if(ok){const p=tries===1?10:5;pt+=p;locked=true;S.streak++;hud();
   app.querySelectorAll(".sent").forEach(e=>{e.classList.remove("sel");if(it.a.includes(+e.dataset.i))e.classList.add("ok")});
   if(c.box)$("#pano").classList.add("bagli");
   $("#fb").innerHTML=`<div class="fb good">✔ Doğru! +${p} puan<br>${it.why||""}</div>`;nextBtn()}
  else{S.streak=0;hud();
   if(tries>=2){locked=true;
    app.querySelectorAll(".sent").forEach(e=>{const i=+e.dataset.i;e.classList.remove("sel");if(it.a.includes(i))e.classList.add("miss");else if(sel.has(i))e.classList.add("no")});
    $("#fb").innerHTML=`<div class="fb bad">✘ Doğru cevap yeşil çerçeveyle gösterildi.<br>${it.why||""}</div>`;nextBtn()}
   else $("#fb").innerHTML=`<div class="fb bad">Tam değil. Bir hakkın daha var: seçimini değiştirip yeniden dene.</div>`}
 }
 draw();
}
function gKanit(m,o){selRound({m,o,sents:m.sent,poem:NAZIM.includes(m.tur),cls:"kanitmode",counter:"🎒 Kanıt torbası",items:m.kanit.map(x=>({q:x[0],a:x[1],why:"Doğru cümle(ler) yeşil çerçeveyle gösterildi."})),cb:(pt,max)=>metinBit(m,o,dkey(m,o.k),pt,max)})}
function gDed(m,o){selRound({m,o,sents:m.sent,poem:NAZIM.includes(m.tur),box:true,counter:"🧵",items:m.ded.map(x=>({q:"📌 İddia: “"+x[0]+"”<br><span class='muted'><b>Görevin:</b> Metinde bu iddiayı <b>doğrulayan</b> cümleyi bul ve dokun (kırmızı iple bağlarsın). Kendi yorumunu değil, metinde <b>açıkça yazan</b> cümleyi ara. Bir iddia için 1–2 cümle gerekebilir; seçince <b>Kontrol et</b>’e bas.</span>",a:x[1],why:x[2]})),cb:(pt,max)=>metinBit(m,o,dkey(m,o.k),pt,max)})}

/* ===== ÇOKTAN SEÇMELİ GENEL AKIŞ ===== */
function runMC(c){ // c:{back,title,cls,items:[{q,o:[{t,ok}],why,tag}],textHTML,timer,bubble,kart,cb}
 const items=c.items;let n=0,pt=0;
 function draw(){
  const it=items[n];let tries=0,done=false,tl=20,iv=null;
  app.innerHTML=`<button class="btn ghost" id="geri">←</button><div class="sahne ${c.cls||"s-kanit"}">${c.title||""}${c.wave?`<span class="wave"><i></i><i></i><i></i><i></i></span>`:""}</div><div class="muted">Soru ${n+1}/${items.length}${it.tag?` · <span class="tag">${it.tag}</span>`:""}</div>`+
   (c.textHTML?`<div class="card">${c.textHTML()}</div>`:"")+`<div class="card"><b>${it.q}</b><div class="muted" style="margin-top:4px">${c.ipucu||"👆 Tek bir cevap seç: doğru olduğunu düşündüğün seçeneğe dokun."}</div>${c.timer?`<div class="timer" id="tm">⏳ 20</div>`:""}</div><div id="ops"></div><div id="fb"></div>`;
  $("#geri").onclick=c.back;
  if(c.timer){iv=setInterval(()=>{tl--;const e=$("#tm");if(e)e.textContent="⏳ "+Math.max(tl,0);if(tl<=0)clearInterval(iv)},1000)}
  $("#ops").innerHTML=it.o.map((x,i)=>`<button class="opt ${c.bubble?"bubble":""} ${c.kart?"kart":""}" data-i="${i}">${x.t}</button>`).join("");
  $("#ops").querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
   if(done)return;const x=it.o[+b.dataset.i];tries++;
   if(x.ok){done=true;clearInterval(iv);b.classList.add("ok");if(c.kart)b.insertAdjacentHTML("beforeend",`<span class="stamp">YALAN</span>`);
    const bonus=(c.timer&&tl>0&&tries===1)?5:0;const p=(tries===1?10:5)+bonus;pt+=p;S.streak++;hud();
    $("#fb").innerHTML=`<div class="fb good">✔ Doğru! +${p} puan${bonus?" (süre bonusu dahil)":""}<br>${it.why||""}</div>`;nxt()}
   else{b.classList.add("no");b.disabled=true;S.streak=0;hud();if(c.kart)b.insertAdjacentHTML("beforeend",`<span class="stamp g">DOĞRU</span>`);
    if(tries>=2){done=true;clearInterval(iv);$("#ops").querySelectorAll(".opt").forEach((e,i)=>{if(it.o[i].ok)e.classList.add("ok")});$("#fb").innerHTML=`<div class="fb bad">✘ Doğru cevap yeşil ile gösterildi.<br>${it.why||""}</div>`;nxt()}
    else $("#fb").innerHTML=`<div class="fb bad">${c.kart?"Bu ifade metne uyuyor, yalan olan başkası.":"Tam değil"}, bir hakkın daha var.</div>`}});
  function nxt(){$("#fb").insertAdjacentHTML("afterend",`<div class="row" style="margin-top:8px"><button class="btn gold" id="ilr">${n<items.length-1?"Sonraki":"Bitir"}</button></div>`);$("#ilr").onclick=()=>{n++;if(n>=items.length){const max=items.length*(c.timer?15:10);c.cb(pt,max)}else draw()}}
 }
 draw();
}
function mcOf(m,o,items,extra){
 runMC(Object.assign({back:()=>metin(m.id),title:o.ikon+" "+o.ad,cls:"s-"+o.k,items,textHTML:()=>metinHTML(m),cb:(pt,max)=>metinBit(m,o,dkey(m,o.k),pt,max)},extra||{}));
}
function gSes(m,o){mcOf(m,o,m.ses.map(x=>({q:x[0],o:opts(x[1]),why:x[2]})),{bubble:true,wave:true})}
function gYalan(m,o){mcOf(m,o,m.yalan.map(x=>({q:"Dört ifadeden üçü metne uygundur, biri uygun değildir. <u>Metne UYMAYAN (yanlış olan)</u> ifadeyi bul.",o:opts(x[0]),why:x[1]})),{kart:true,timer:true})}

/* ===== YORUM MERDİVENİ ===== */
function gMer(m,o){
 const names=["BULGU","ÇIKARIM","YORUM"];
 const qs=["Metinde açıkça yazan bilgiyi seç (metne bak, senin yorumun değil).","Bir önceki cümleden çıkan sonucu seç: bu bilgiden ne anlaşılır?","Genel değerlendirmeyi seç: bu sonuç bize ne öğretir ya da neyi gösterir?"];
 const whys=["Bulgu, metinde doğrudan yazan bilgidir.","Çıkarım, bulgudan yola çıkarak varılan sonuçtur.","Yorum, metnin ötesine geçip genel bir değerlendirme yapar."];
 let L=0,pt=0;const max=m.mer.length*30;
 function ladder(){
  const lad=m.mer[L].map(opts);let cur=0,tries=0,chosen=[],msg="",shake=-1;
  function draw(){
   let h=ust(m,o,`<span class="torba">Merdiven ${L+1}/${m.mer.length}</span>`)+`<div class="card">${metinHTML(m)}</div><div class="card" style="background:#fff8e1"><b>🪜 Görevin:</b> Üç basamağı sırayla çık. Her basamakta <b>tek bir doğru cümleye</b> dokun; doğru seçersen bir üst basamağa geçersin.</div><div class="stairs"><div class="flag">${cur>=3?"🚩🎉":"🚩"}</div>`;
   for(let i=2;i>=0;i--){
    const st=i<cur?"done":i===cur?"cur":"lock";
    h+=`<div class="step ${st} ${shake===i?"shake":""}" style="margin-left:${i*12}%"><b>${st==="cur"?"🧗 ":""}${i+1}. Basamak · ${names[i]}</b> ${st==="done"?"✔":st==="lock"?"🔒":""}`;
    if(st==="done")h+=`<div class="stepans">${lad[i][chosen[i]].t}</div>`;
    if(st==="cur"){h+=`<div class="muted">${qs[i]}</div>`+lad[i].map((x,j)=>`<button class="opt" data-j="${j}" ${x.off?"disabled":""}>${x.t}</button>`).join("")}
    h+=`</div>`;
   }
   h+=`</div><div id="fb">${msg}</div>`;
   if(cur>=3)h+=`<div class="row"><button class="btn gold" id="ilr">${L<m.mer.length-1?"Sonraki merdiven":"Bitir"}</button></div>`;
   app.innerHTML=h;$("#geri").onclick=()=>metin(m.id);shake=-1;
   app.querySelectorAll(".step.cur .opt").forEach(b=>b.onclick=()=>pick(+b.dataset.j));
   if(cur>=3)$("#ilr").onclick=()=>{L++;if(L>=m.mer.length)metinBit(m,o,dkey(m,o.k),pt,max);else ladder()};
  }
  function pick(j){
   const x=lad[cur][j];tries++;
   if(x.ok){const p=tries===1?10:5;pt+=p;S.streak++;hud();chosen[cur]=j;msg=`<div class="fb good">✔ Doğru! +${p} puan · ${whys[cur]}</div>`;cur++;tries=0;draw()}
   else{x.off=true;S.streak=0;hud();shake=cur;
    if(tries>=2){chosen[cur]=lad[cur].findIndex(y=>y.ok);msg=`<div class="fb bad">✘ Doğru seçenek basamağa yerleştirildi. ${whys[cur]}</div>`;cur++;tries=0}
    else msg=`<div class="fb bad">Basamak sallandı! Bir hakkın daha var.</div>`;
    draw()}
  }
  draw();
 }
 ladder();
}

/* ===== YORUM YAPBOZU ===== */
function gYap(m,o){
 const lab=["Metne gönderme","Çıkarım","Gerekçe"];let P=0,pt=0;const max=m.yap.length*30;
 function puzzle(){
  const sets=m.yap[P].map(opts);let pick=[null,null,null],tries=0,fb="",fin=false;
  function draw(){
   const prev=pick.map((p,i)=>p===null?`<i class="muted">(${lab[i]}…)</i>`:`<span class="p${i}">${sets[i][p].t}</span>`).join(" ");
   app.innerHTML=ust(m,o,`<span class="torba">Yapboz ${P+1}/${m.yap.length}</span>`)+`<div class="card">${metinHTML(m)}</div><div class="card"><b>Görevin: 3 parçadan birer tane seç, böylece metne dayanan bir yorum cümlesi kur.</b><div class="muted">1. parça metinden neyi gösterdiğini, 2. parça ondan ne anladığını, 3. parça nedenini söyler. Cümlen mantıklı çıkmalı; seçince <b>Kontrol et</b>’e bas.</div></div>`+
   sets.map((s,i)=>`<div class="card"><div class="muted">${i+1}. parça · ${lab[i]}</div>${s.map((x,j)=>`<button class="opt piece ${pick[i]===j?"sel":""}" data-s="${i}" data-j="${j}" ${fin?"disabled":""}>${x.t}</button>`).join("")}</div>`).join("")+
   `<div class="tahta ${fin?"snap":""}"><b>Cümlen:</b><br>${prev}</div><div id="fb">${fb}</div><div class="row" style="margin-top:8px">${fin?`<button class="btn gold" id="ilr">${P<m.yap.length-1?"Sonraki yapboz":"Bitir"}</button>`:`<button class="btn" id="kon" ${pick.includes(null)?"disabled":""}>Kontrol et</button>`}</div>`;
   $("#geri").onclick=()=>metin(m.id);
   app.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{if(fin)return;pick[+b.dataset.s]=+b.dataset.j;draw()});
   if(fin)$("#ilr").onclick=()=>{P++;if(P>=m.yap.length)metinBit(m,o,dkey(m,o.k),pt,max);else puzzle()};else $("#kon").onclick=check;
  }
  function check(){
   tries++;const okc=pick.map((p,i)=>sets[i][p].ok),n=okc.filter(Boolean).length;
   if(n===3){const p=tries===1?30:15;pt+=p;S.streak++;hud();fin=true;fb=`<div class="fb good">✔ Parçalar yerine oturdu! +${p} puan</div>`}
   else{S.streak=0;hud();
    if(tries>=2){const p=n*5;pt+=p;fin=true;pick=sets.map(s=>s.findIndex(x=>x.ok));fb=`<div class="fb bad">${n}/3 parça doğruydu (+${p} puan). Doğru kurgu yukarıda gösterildi.</div>`}
    else fb=`<div class="fb bad">${n}/3 parça doğru. Yanlış olan parça(lar): ${okc.map((x,i)=>x?"":lab[i]).filter(Boolean).join(", ")}. Değiştirip yeniden dene.</div>`}
   hud();draw();
  }
  draw();
 }
 puzzle();
}

/* ===== KISA YORUM KUTUSU ===== */
function gKisa(m,o){
 let i=0,pt=0;const max=m.kisa.length*30;
 function item(){
  const [istem,cr]=m.kisa[i];
  app.innerHTML=ust(m,o,`<span class="torba">${i+1}/${m.kisa.length}</span>`)+`<div class="card">${metinHTML(m)}</div><div class="card"><b>${istem}</b></div><div class="defter"><textarea id="ta" placeholder="Yorumunu deftere yaz..."></textarea></div><div class="muted">İpucu: Metinden bir örnek ver, bundan ne anladığını söyle ve nedenini açıkla.</div><div class="lamps" id="lamps"><span>💡</span><span>💡</span><span>💡</span></div><div id="fb"></div><div class="row"><button class="btn" id="kon">Denetle</button></div>`;
  $("#geri").onclick=()=>metin(m.id);
  $("#kon").onclick=()=>{
   const v=tr($("#ta").value);
   if(v.trim().split(/\s+/).length<8){$("#fb").innerHTML=`<div class="fb bad">Biraz daha uzun yaz (en az 2 cümle).</div>`;return}
   const r=cr.map(c=>({l:c[0],ok:c[1].some(w=>v.includes(tr(w)))}));
   const n=r.filter(x=>x.ok).length,p=n*10;pt+=p;n>=2?S.streak++:(S.streak=0);hud();
   document.querySelectorAll("#lamps span").forEach((e,k)=>{if(k<n)e.classList.add("on")});
   $("#fb").innerHTML=`<div class="fb ${n>=2?"good":"bad"}"><b>${n}/3 ölçüt karşılandı (+${p} puan)</b>${r.map(x=>`<div class="crit ${x.ok?"y":"n"}">${x.ok?"✔":"✘"} ${x.l}</div>`).join("")}<div class="muted">Bu denetim anahtar kavramlara bakar; yorumunun kalitesini öğretmenin değerlendirir.</div></div><div class="row" style="margin-top:8px"><button class="btn gold" id="ilr">${i<m.kisa.length-1?"Sonraki":"Bitir"}</button></div>`;
   $("#kon").disabled=true;$("#ilr").onclick=()=>{i++;if(i>=m.kisa.length)metinBit(m,o,dkey(m,o.k),pt,max);else item()};
  };
 }
 item();
}

/* ===== KURAL ATÖLYESİ ===== */
function gKural(m,o){
 const K=m.kural,errs=Object.keys(K.err).map(Number).sort((a,b)=>a-b);
 const max=10+errs.length*10;
 selRound({m,o,sents:K.par,cls:"atolye",counter:"✏️ Hatalı cümle",
  items:[{q:`Bu paragrafta <b>${errs.length}</b> cümlede yazım ya da noktalama hatası var. Hatalı cümleleri işaretle.`,a:errs,why:"Hatalı cümleler yeşil çerçeveyle gösterildi."}],
  cb:(pt1)=>{
   const items=errs.map(i=>({q:`<span class="muted">${i+1}. cümle:</span><br>“${K.par[i]}”<br>Bu cümlenin doğru yazılmış biçimi hangisidir?`,o:opts(K.err[i][0]),why:K.err[i][1]}));
   runMC({back:()=>metin(m.id),title:o.ikon+" "+o.ad,cls:"s-kural",items,textHTML:()=>`<div class="txt">${sentHTML(K.par)}</div>`,
    cb:(pt2)=>metinBit(m,o,dkey(m,o.k),pt1+pt2,max)});
  }});
}

/* ===== SENARYO SINAVI ===== */
function senaryoListe(){
 const ss=SENARYOLAR.filter(s=>s.sinif===S.sinif);
 let h=`<button class="btn ghost" id="geri">← Amel Çarşısı</button><h2>📜 Senaryo Sınavı</h2><div class="muted">Her senaryoda bir durum, bir metin ve 5 soru var: 4 anlam oluşturma, 1 kural uygulama.</div>`;
 ss.forEach(s=>{const d=S.done["s|"+s.id];h+=`<div class="card click" data-s="${s.id}"><div class="row"><span style="font-size:26px">${TURIKON[s.tur]}</span><div style="flex:1"><b>${s.baslik}</b><div class="muted">${((temalar().find(t=>t.id===s.tema)||{}).ad||"")} · ${s.tur}</div></div>${d!==undefined?`<span class="tag g">✔ ${d}/50</span>`:""}</div></div>`});
 app.innerHTML=h;$("#geri").onclick=carsi;app.querySelectorAll("[data-s]").forEach(e=>e.onclick=()=>senaryo(e.dataset.s));toTop();
}
function senaryo(id){
 const s=SENARYOLAR.find(x=>x.id===id);
 const poem=NAZIM.includes(s.tur);
 const txt=()=>`<div style="background:#fff9e6;border-radius:10px;padding:8px;margin-bottom:8px"><b>Durum:</b> ${s.durum}</div><div class="txt ${poem?"poem":""}">${s.metin.map((x,i)=>poem?`<span class="sent"><sup>${i+1}</sup>${x}</span>`:`<span class="sent" style="cursor:default"><sup>${i+1}</sup>${x}</span> `).join("")}</div>`;
 app.innerHTML=`<button class="btn ghost" id="geri">← Senaryolar</button><h2>📜 ${s.baslik}</h2><div class="card">${txt()}</div><button class="btn gold" id="bas">Sorulara başla →</button>`;
 $("#geri").onclick=senaryoListe;
 $("#bas").onclick=()=>{
  const items=s.q.map(x=>({q:x.q,o:opts(x.o),why:x.why,tag:x.t==="Anlam"?"Anlam oluşturma":"Kural uygulama"}));
  runMC({back:senaryoListe,title:"📜 "+s.baslik,cls:"s-kisa",items,textHTML:txt,cb:(pt,max)=>{
   award("s|"+s.id,pt);bitis({pt,max,back:senaryoListe,backLabel:"Senaryolara dön",again:()=>senaryo(id)})}});
 };toTop();
}

/* ===== BAŞLAT ===== */
$("#home").onclick=()=>{S.sinif?sinifHome():sinifSec()};
$("#snf").onclick=sinifSec;
hud();
applyTheme();S.sinif?sinifHome():sinifSec();
