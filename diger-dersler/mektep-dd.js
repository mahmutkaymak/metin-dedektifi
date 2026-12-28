"use strict";
/* ===== MEKTEP DEFTERİ görünümü — ders uygulamaları (kâğıt, mürekkep, ebru, mühür) ===== */
(function(){
const svg=s=>"url(\"data:image/svg+xml;utf8,"+encodeURIComponent(s)+"\")";
const GURULTU=svg('<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .36  0 0 0 0 .2  0 0 0 .07 0"/></filter><rect width="180" height="180" filter="url(#n)"/></svg>');
const EBRU=svg('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="10"><path d="M0 3 Q16 -1 32 3 T64 3" fill="none" stroke="#d9a93a" stroke-width="1.6"/><path d="M0 6 Q16 2 32 6 T64 6" fill="none" stroke="#c4553a" stroke-width="1.6"/><path d="M0 9 Q16 5 32 9 T64 9" fill="none" stroke="#3b8a8f" stroke-width="1.6"/></svg>');
const ELMAS=svg('<svg xmlns="http://www.w3.org/2000/svg" width="28" height="10"><path d="M14 1l5 4-5 4-5-4z" fill="#b9852a"/><circle cx="3" cy="5" r="1.6" fill="#c4553a"/><circle cx="25" cy="5" r="1.6" fill="#3b8a8f"/></svg>');
const KOSE=svg('<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22"><path d="M22 0v22H0z" fill="#e6d7ae"/><path d="M22 0L0 22" stroke="#cdbb8a" stroke-width="1"/></svg>');
/* ders → vurgu mürekkebi */
const RENK={biyoloji:"#3f7d3a",cografya:"#27767d",din:"#8a6a1f",felsefe:"#6a4c93",fizik:"#2f6fa3",ingilizce:"#b4532a",inkilap:"#a23a3a",kimya:"#7d3558",matematik:"#1f5f8b",tarih:"#8a5a2b",turkce:"#27767d",program:"#8a5a2b"};
const yol=location.pathname;let ak="#27767d";Object.keys(RENK).forEach(k=>{if(yol.indexOf(k)>-1)ak=RENK[k]});
const kok=!!document.getElementById("kok");
let css="@media screen and (prefers-color-scheme:light){";
css+=`:root{--kagit:#f1e9d3;--kart:#fffbf1;--murekkep:#2b2a3d;--soluk:#6e6247;--su:${ak};--izo:#d9ccaa;--cizgi:#cdbb8a;--gok:#efe3c3;--dag:#bfa970;--isaret:#b8432f}`;
css+=`body{background-image:${GURULTU};color:var(--murekkep)}`;
css+=`h1,h2,h3,.say,.bsl,.gno{font-family:Georgia,'Noto Serif',Cambria,serif!important;letter-spacing:.2px}`;
css+=`.kart,.sinifk,.unk{background-color:var(--kart);background-image:${GURULTU};border:1px solid var(--cizgi);border-radius:4px 16px 4px 16px;box-shadow:3px 4px 0 rgba(120,95,40,.17)}`;
css+=`.kart{position:relative}.kart::after{content:'';position:absolute;right:-1px;top:-1px;width:18px;height:18px;background:${KOSE} no-repeat;border-top-right-radius:16px;pointer-events:none}`;
css+=`.unk{overflow:hidden}.sinifk:not([disabled]):active,.unk:active{transform:translate(2px,2px);box-shadow:1px 2px 0 rgba(120,95,40,.17)}`;
css+=`.btn{background:color-mix(in srgb,var(--su) 16%,var(--kart));color:var(--murekkep);border:2px solid var(--su);border-radius:5px 14px 5px 14px;box-shadow:3px 3px 0 var(--su);font-weight:700;transition:transform .08s,box-shadow .08s}`;
css+=`.btn:active{transform:translate(2px,2px);box-shadow:1px 1px 0 var(--su)}`;
css+=`.btn.ana{background:#f7dfa0;color:#4d3606;border-color:#b8862b;box-shadow:3px 3px 0 #b8862b}.btn.ana:active{box-shadow:1px 1px 0 #b8862b}`;
css+=`.btn[disabled]{box-shadow:none}`;
css+=`.sol{border-radius:5px 14px 5px 14px;border:2px dashed #8f7c52;box-shadow:none;background:var(--kart)}`;
css+=`.kod{border-radius:3px;border:1.5px solid var(--su);transform:rotate(-1deg);font-weight:700}`;
css+=`.not{background:#fff3a8;border:0;border-radius:2px;box-shadow:3px 4px 0 rgba(120,95,40,.22);transform:rotate(-.5deg);color:#5a4a1c}`;
css+=`.gno{background:var(--murekkep);box-shadow:inset 0 0 0 2px #e9c36a;border-radius:50%}`;
css+=`.pb{height:10px;border-radius:3px;border:1px solid var(--cizgi);background:#e6dcc0}.pb i{border-radius:0;background:repeating-linear-gradient(135deg,var(--su) 0 7px,color-mix(in srgb,var(--su) 55%,#fff) 7px 14px)}`;
css+=`.izo{stroke:var(--izo);opacity:.55}`;
if(kok){css+=`#kok::before{content:'';display:block;height:10px;margin:-2px -14px 0;background:${EBRU} repeat-x;flex:none}`;
 css+=`.bsl::after,.unk h3::after{content:none}#ekran>h1::after,#ekran>.bsl::after{content:'';display:block;width:96px;height:10px;margin-top:8px;background:${ELMAS} repeat-x}`}
css+=`.etk{background-color:var(--kart);border:1px solid var(--cizgi);border-radius:4px 14px 4px 14px;box-shadow:2px 3px 0 rgba(120,95,40,.15)}.sahne{border-radius:4px 16px 4px 16px;box-shadow:3px 4px 0 rgba(120,95,40,.17)}`;

/* diğer şablonlar: LGS Bireysel Program (.w/.k) ve Diğer Dersler menüsü (a.k) */
const prog=!!document.querySelector(".w .k, .w .hero"),menu=!kok&&!prog&&!!document.querySelector("a.k");
if(prog){
 css+=`:root{--bg:#f1e9d3;--kart:#fffbf1;--m:#2b2a3d;--s:#6e6247;--c:#cdbb8a;--vur:#e3efe9;--vur2:#d4e6dd;--sari:#f7dfa0;--pem:#f6d9d3}`;
 css+=`body{background-image:${GURULTU}}h1,h2,h3{font-family:Georgia,'Noto Serif',Cambria,serif}`;
 css+=`.k{background-image:${GURULTU};border:1px solid var(--c);border-radius:4px 16px 4px 16px;box-shadow:3px 4px 0 rgba(120,95,40,.17)}`;
 css+=`.b{border:2px solid #7c8f7a;border-radius:5px 14px 5px 14px;box-shadow:3px 3px 0 #7c8f7a;font-weight:700}.b.y{border-color:#b8862b;box-shadow:3px 3px 0 #b8862b}.b.p{border-color:#b5483a;box-shadow:3px 3px 0 #b5483a}.b:active{transform:translate(2px,2px);box-shadow:1px 1px 0 #7c8f7a}`;
 css+=`.hero{background:#f7e9bd;border:2px solid #b8862b;border-radius:4px 20px 4px 20px;box-shadow:inset 0 0 0 4px #fffbf1,inset 0 0 0 5px #b8862b,4px 5px 0 rgba(120,95,40,.22)}`;
 css+=`.bar{height:12px;border:1px solid #cdbf98;border-radius:3px;background:#e6dcc0}.bar i{background:repeating-linear-gradient(135deg,#5b9a7e 0 7px,#8fc2a8 7px 14px);border-radius:0}`;
 css+=`.it{border-radius:4px 12px 4px 12px}.wk{border-radius:4px 12px 4px 12px}.uy{background:#fff3a8;border-radius:2px;box-shadow:3px 4px 0 rgba(120,95,40,.22)}`;
 css+=`.w::before{content:'';display:block;height:10px;margin:-14px -14px 10px;background:${EBRU} repeat-x}`}
if(menu){
 css+=`body{background:#f1e9d3 ${GURULTU}!important;color:#2b2a3d!important}h1,h2{font-family:Georgia,'Noto Serif',Cambria,serif}`;
 css+=`a.k{border:1px solid #cdbb8a!important;border-radius:4px 18px 4px 18px!important;box-shadow:3px 4px 0 rgba(120,95,40,.2);background-image:${GURULTU}}a.k:active{transform:translate(2px,2px)}a.k b{font-family:Georgia,'Noto Serif',serif}`;
 css+=`.geri{font-weight:700}h1::after{content:'';display:block;width:96px;height:10px;margin-top:8px;background:${ELMAS} repeat-x}`}
css+="}";
const st=document.createElement("style");st.id="mektep-dd";st.textContent=css;document.head.appendChild(st);
})();
