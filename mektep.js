"use strict";
/* ===== MEKTEP DEFTERİ görünümü: kâğıt, mürekkep, ebru, şemse, mühür ===== */
(function(){
const svg=s=>"url(\"data:image/svg+xml;utf8,"+encodeURIComponent(s)+"\")";
const GURULTU=svg('<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .36  0 0 0 0 .2  0 0 0 .07 0"/></filter><rect width="180" height="180" filter="url(#n)"/></svg>');
const EBRU=svg('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="10"><path d="M0 3 Q16 -1 32 3 T64 3" fill="none" stroke="#d9a93a" stroke-width="1.6"/><path d="M0 6 Q16 2 32 6 T64 6" fill="none" stroke="#c4553a" stroke-width="1.6"/><path d="M0 9 Q16 5 32 9 T64 9" fill="none" stroke="#3b8a8f" stroke-width="1.6"/></svg>');
const ELMAS=svg('<svg xmlns="http://www.w3.org/2000/svg" width="28" height="10"><path d="M14 1l5 4-5 4-5-4z" fill="#b9852a"/><circle cx="3" cy="5" r="1.6" fill="#c4553a"/><circle cx="25" cy="5" r="1.6" fill="#3b8a8f"/></svg>');
const SEMSE=svg('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><g fill="none" stroke="#f3d889" stroke-opacity=".28" stroke-width="1.4"><circle cx="60" cy="60" r="52"/><circle cx="60" cy="60" r="38"/><path d="M60 8l9 24 24-9-9 24 24 9-24 9 9 24-24-9-9 24-9-24-24 9 9-24-24-9 24-9-9-24 24 9z"/></g></svg>');
const KOSE=svg('<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22"><path d="M22 0v22H0z" fill="#e6d7ae"/><path d="M22 0L0 22" stroke="#cdbb8a" stroke-width="1"/></svg>');
const RENK={g0:["#b9852a","#e9c36a","#2e2a3d","#f3ead5"],g9:["#27767d","#7cc2c3","#1d4a52","#eef0e0"],g10:["#b4532a","#eba66e","#5a2e1b","#f6e8d0"],g11:["#7d3558","#d99ab5","#4a1f38","#f2e5e8"]};
const P=(sel,decl)=>sel.split(",").map(s=>"html:not(.dark) "+s.trim()).join(",")+"{"+decl+"}";
let css="";
Object.keys(RENK).forEach(k=>{const r=RENK[k];css+=P("body."+k,`--gc:${r[0]};--gc2:${r[1]};--ink-h:${r[2]};--kagit:${r[3]};background-color:${r[3]};background-image:${GURULTU},radial-gradient(ellipse at 50% -10%,rgba(255,255,255,.55),transparent 60%);background-attachment:scroll`)});
css+=P("body","--cizgi:#d8c79c;--cerceve:#c9b784");
/* başlık şeridi */
css+=P("header,body.g9 header,body.g10 header,body.g11 header","background:var(--ink-h,#2e2a3d);border-bottom:0;position:sticky;box-shadow:0 3px 0 #0002");
css+=P("header::after","content:'';position:absolute;left:0;right:0;bottom:-10px;height:10px;background:"+EBRU+" repeat-x;pointer-events:none");
css+=P("header h1","font-family:Georgia,'Noto Serif',Cambria,serif;letter-spacing:.3px");
css+=P(".pill","background:transparent;border:1.5px solid rgba(255,240,200,.55);border-radius:5px;color:#fbefcf;transform:rotate(-1.5deg)");
css+=P(".pill:nth-child(even)","transform:rotate(1.2deg)");
css+=P("main","padding-top:20px");
/* kartlar: defter sayfası */
css+=P(".card,body.g9 .card,body.g10 .card,body.g11 .card","position:relative;background-color:#fffbf1;background-image:"+GURULTU+";border:1px solid var(--cerceve);border-left:1px solid var(--cerceve);border-radius:4px 14px 4px 14px;box-shadow:3px 4px 0 rgba(120,95,40,.16)");
css+=P(".card::after","content:'';position:absolute;right:-1px;top:-1px;width:18px;height:18px;background:"+KOSE+" no-repeat;border-top-right-radius:14px;pointer-events:none;opacity:.9");
css+=P(".dash","background-color:#fffbf1;background-image:"+GURULTU+";border:1px solid var(--cerceve);border-radius:4px 14px 4px 14px;box-shadow:3px 4px 0 rgba(120,95,40,.16)");
css+=P(".dash .mini div","background:#f6ecd2;border:1.5px dashed #b79e62;border-radius:6px;color:#4a3f2a;transform:rotate(-1deg)");
css+=P(".dash .mini div:nth-child(2)","transform:rotate(1deg)");
css+=P(".halkad","background:conic-gradient(var(--gc) calc(var(--p)*1%),#e6dcc0 0)");
css+=P(".halkad i","background:#fffbf1;color:var(--ink-h)");
/* kapak: kitap kapağı */
css+=P(".hero","background-color:var(--ink-h);background-image:"+SEMSE+","+GURULTU+";background-repeat:no-repeat,repeat;background-position:right -26px center,0 0;border-radius:4px 18px 4px 18px;box-shadow:inset 0 0 0 3px var(--ink-h),inset 0 0 0 5px #e9c36a,4px 5px 0 rgba(60,40,10,.28);padding:20px 18px");
css+=P(".hero .no","color:#f3d889;font-family:Georgia,'Noto Serif',serif;text-shadow:2px 2px 0 rgba(0,0,0,.3)");
css+=P(".hero b","font-family:Georgia,'Noto Serif',serif;letter-spacing:.2px");
/* başlıklar */
css+=P("h2","font-family:Georgia,'Noto Serif',Cambria,serif;color:var(--ink-h,#2e2a3d);position:relative;padding-bottom:12px");
css+=P("h2::after","content:'';position:absolute;left:0;bottom:0;width:96px;height:10px;background:"+ELMAS+" repeat-x");
css+=P("h3","font-family:Georgia,'Noto Serif',Cambria,serif;color:var(--ink-h,#2e2a3d)");
css+=P(".muted","color:#6e6247");
/* düğmeler: mühür / baskı gölgesi, yumuşak renk */
css+=P(".btn,body.g9 .btn,body.g10 .btn,body.g11 .btn","background:color-mix(in srgb,var(--gc) 20%,#fffbf1);color:var(--ink-h,#2e2a3d);border:2px solid var(--gc);border-radius:5px 14px 5px 14px;font-weight:700;box-shadow:3px 3px 0 var(--gc);transition:transform .08s,box-shadow .08s");
css+=P(".btn:active","transform:translate(2px,2px);box-shadow:1px 1px 0 var(--gc)");
css+=P(".btn.gold,body.g9 .btn.gold,body.g10 .btn.gold,body.g11 .btn.gold","background:#f7dfa0;color:#4d3606;border:2px solid #b8862b;box-shadow:3px 3px 0 #b8862b");
css+=P(".btn.gold:active","box-shadow:1px 1px 0 #b8862b");
css+=P(".btn.ghost,body.g9 .btn.ghost,body.g10 .btn.ghost,body.g11 .btn.ghost","background:#fffbf1;color:#4a3f2a;border:2px dashed #8f7c52;box-shadow:none");
css+=P(".opt,body.g9 .opt,body.g10 .opt,body.g11 .opt","position:relative;padding-left:48px;background:#fffbf1;border:2px solid var(--cerceve);border-radius:5px 14px 5px 14px;box-shadow:2px 3px 0 rgba(120,95,40,.14)");
css+=P(".opt[data-h]::before","content:attr(data-h);position:absolute;left:10px;top:50%;transform:translateY(-50%);width:28px;height:28px;border-radius:50%;background:color-mix(in srgb,var(--gc) 22%,#fffbf1);border:2px solid var(--gc);color:var(--ink-h);display:grid;place-items:center;font-weight:800;font-size:14px;font-family:Georgia,serif");
css+=P(".opt.sel","background:#fbe9b8;border-color:#b8862b");
css+=P(".opt.ok","background:#dff0dc;border-color:#3f8a4d");
css+=P(".opt.no","background:#f8dcd6;border-color:#b5483a");
/* adımlar: ayraç */
css+=P(".adim span","border-radius:3px 3px 12px 12px;background:#eadfc1;color:#6e6247;border-bottom:3px solid #cdbb8a");
css+=P(".adim .y","background:#d6e8c8;color:#2e4d2a;border-bottom-color:#7bab6c");
css+=P(".adim .b","background:var(--gc);color:#fff;border-bottom-color:var(--ink-h)");
css+=P(".bar","background:#e6dcc0;border:1px solid #cdbf98;border-radius:3px;height:10px");
css+=P(".bar i","background:repeating-linear-gradient(135deg,var(--gc) 0 7px,var(--gc2) 7px 14px);border-radius:0");
css+=P(".tag","border-radius:4px;border:1.5px solid currentColor;background:transparent;transform:rotate(-1deg);font-weight:700");
/* kapılar, sınıf düğmeleri */
css+=P(".door,.y-door,body.g9 .door,body.g10 .door,body.g11 .door,body.g9 .y-door,body.g10 .y-door,body.g11 .y-door","background-color:#fffbf1;background-image:"+GURULTU+";border:2px solid var(--cerceve);border-radius:4px 18px 4px 18px;box-shadow:4px 5px 0 rgba(120,95,40,.2)");
css+=".y-door,.y-door b,.y-door span{color:#3a2a14!important}.y-door span{opacity:.85!important}\n";
css+=P(".sinifb.rk","background:var(--ink-h,#2e2a3d);background-image:"+SEMSE+";background-repeat:no-repeat;background-position:right -20px center;border-radius:4px 18px 4px 18px;box-shadow:inset 0 0 0 3px var(--k),4px 5px 0 rgba(60,40,10,.28)");
css+=P(".sinifb.rk::after","display:none");
css+=P(".gorev-cta,.sd-t","border-radius:4px 18px 4px 18px;box-shadow:4px 5px 0 rgba(60,40,10,.25)");
css+=P(".sahne,body.g9 .sahne,body.g10 .sahne,body.g11 .sahne","border-radius:4px 14px 4px 14px;box-shadow:3px 3px 0 rgba(0,0,0,.22)");
/* alt gezinti çubuğu */
css+=P("#nav","background:#fbf3df;border-top:3px double var(--cerceve);box-shadow:none");
css+=P("#nav button.a","background:color-mix(in srgb,var(--gc) 18%,#fffbf1);color:var(--ink-h);border-radius:4px 12px 4px 12px;box-shadow:inset 0 -3px 0 var(--gc)");
css+=P("footer.alt","border-top:3px double var(--cerceve);color:#6e6247");
/* bilgi kutuları (konu içerikleri) */
css+=P(".lesson","padding:0;overflow:hidden");
css+=P(".lesson>.muted","background:var(--ink-h);color:#f3d889;padding:6px 14px;font-weight:700;letter-spacing:.5px;font-size:12px;text-transform:uppercase");
css+=P(".lesson>h3,.lesson>p,.lesson>.exb{margin-left:14px;margin-right:14px}");
css+=P(".lesson>h3","margin-top:12px;font-size:20px");
css+=P(".lesson>p","font-size:18px;line-height:1.6;border-left:4px solid var(--gc);padding-left:12px;margin-top:6px;margin-bottom:14px");
css+=P(".lesson>.exb","margin-bottom:14px");
css+=P(".exb","background:#fff1bf;border:1.5px dashed #b8862b;border-radius:4px 12px 4px 12px;position:relative");
/* tür bilgisi kutusu */
css+=P(".tk{padding:0!important;overflow:hidden}.tk>summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:12px;padding:12px 14px}.tk>summary::-webkit-details-marker{display:none}");
css+=P(".tk .mhr{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-size:24px;background:var(--ink-h);box-shadow:inset 0 0 0 2px #e9c36a}");
css+=P(".tk .bs{flex:1;min-width:0}.tk .bs b{font-family:Georgia,'Noto Serif',serif;font-size:19px;color:var(--ink-h)}.tk .bs small{display:block;color:#6e6247}");
css+=P(".tk>summary::after","content:'▾';font-size:18px;color:var(--gc);transition:transform .15s");
css+=P(".tk[open]>summary::after","transform:rotate(180deg)");
css+=P(".tk .ic{padding:0 14px 14px;border-top:3px double var(--cerceve)}");
css+=P(".tk .tn{margin:12px 0 4px;background:color-mix(in srgb,var(--gc) 16%,#fffbf1);border:2px solid var(--gc);border-radius:4px 14px 4px 14px;padding:10px 12px}.tk .tn small{display:block;font-weight:800;letter-spacing:.6px;color:var(--gc);text-transform:uppercase;font-size:11px}.tk .tn b{font-size:18px;line-height:1.45;color:var(--ink-h)}");
css+=P(".tk .dt{margin:6px 2px;color:#4a3f2a;font-size:16px}");
css+=P(".tk .bh{margin:14px 0 6px;font-weight:800;color:var(--ink-h);font-size:14px;letter-spacing:.4px;text-transform:uppercase}");
css+=P(".tk .og{display:grid;gap:8px}.tk .og div{display:flex;gap:10px;align-items:flex-start;border-radius:4px 12px 4px 12px;padding:9px 11px;border:1.5px solid rgba(0,0,0,.12);font-size:16px;line-height:1.4}");
css+=P(".tk .og div i{flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:13px;color:#fff;font-family:Georgia,serif}");
const PAS=[["#e4f1f1","#2f7f86"],["#fbe8d6","#c0622e"],["#ece4f4","#7d4c9c"],["#e6f1dc","#4e8a37"],["#fbe4e8","#b8405a"],["#fff0c7","#a67b12"]];
PAS.forEach((c,i)=>{css+=P(".tk .og div:nth-child("+PAS.length+"n+"+(i+1)+")","background:"+c[0]+";border-color:"+c[1]+"55");css+=P(".tk .og div:nth-child("+PAS.length+"n+"+(i+1)+") i","background:"+c[1])});
css+=P(".tk .nt{margin-top:14px;background:#fff3a8;border-radius:2px;padding:12px 14px 12px 14px;box-shadow:3px 4px 0 rgba(120,95,40,.25);transform:rotate(-.6deg);font-size:16px}.tk .nt b{display:block;color:#7a4b00;margin-bottom:2px}");
/* çok uzun düzyazı paragrafı: okunur madde kutuları (ok.js ekler) */
css+=P(".okn{list-style:none;margin:8px 0;padding:0;display:grid;gap:7px}.okn li{display:flex;gap:9px;align-items:flex-start;border-radius:4px 12px 4px 12px;padding:8px 10px;border:1.5px solid rgba(0,0,0,.1);line-height:1.4}.okn li::before{content:'●';flex:none;font-size:11px;margin-top:5px}");
PAS.forEach((c,i)=>{css+=P(".okn li:nth-child("+PAS.length+"n+"+(i+1)+")","background:"+c[0]+";border-color:"+c[1]+"55");css+=P(".okn li:nth-child("+PAS.length+"n+"+(i+1)+")::before","color:"+c[1])});
css+=P(".okn li.lead","font-weight:700;font-size:1.04em");
const st=document.createElement("style");st.id="mektep-css";st.textContent="@media screen{"+css+"}";document.head.appendChild(st);
/* şık harfleri: ardışık .opt kardeşlerinde A, B, C … */
function harf(){document.querySelectorAll(".opt:not([data-h])").forEach(o=>{let n=0,e=o.previousElementSibling;while(e&&e.classList.contains("opt")){n++;e=e.previousElementSibling}
 o.setAttribute("data-h","ABCDEFGH"[n]||String(n+1))})}
let bekle=0;const mo=new MutationObserver(()=>{if(bekle)return;bekle=requestAnimationFrame(()=>{bekle=0;try{harf()}catch(e){}})});
mo.observe(document.getElementById("app")||document.body,{childList:true,subtree:true});harf();
})();
