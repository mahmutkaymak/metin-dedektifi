"use strict";
/* ===== GÖRSEL 2: alt gezinme çubuğu, karşılama bandı, etiket okunurluğu, karanlık mod ===== */
S.mod=S.mod||"";
(function(){const st=document.createElement("style");st.textContent=`
.pill{background:rgba(255,255,255,.2)!important;font-weight:700;color:#fff}
#nav{position:fixed;left:0;right:0;bottom:0;z-index:20;display:none;background:#fff;border-top:1px solid #e3dccb;box-shadow:0 -4px 14px rgba(0,0,0,.08);padding:4px 6px calc(4px + env(safe-area-inset-bottom))}
#nav.on{display:flex}#nav button{flex:1;border:0;background:none;padding:6px 2px;font:inherit;font-size:11px;color:#777;display:flex;flex-direction:column;align-items:center;gap:1px;cursor:pointer;border-radius:12px}
#nav button i{font-style:normal;font-size:22px;line-height:1}#nav button.a{color:var(--navy);font-weight:700;background:rgba(0,0,0,.05)}
body.nv{padding-bottom:70px}
.hero{border-radius:18px;padding:16px;margin:10px 0;color:#fff;background:linear-gradient(135deg,var(--navy),var(--gold));display:flex;align-items:center;gap:14px;box-shadow:0 4px 14px rgba(0,0,0,.18)}
.hero .no{font-family:Cambria,Caladea,serif;font-size:56px;font-weight:700;line-height:1;opacity:.95;min-width:64px;text-align:center}
.hero b{font-size:18px;display:block}.hero span{font-size:13px;opacity:.92}
#tema{background:rgba(255,255,255,.2);border:0;border-radius:99px;padding:3px 9px;font-size:15px;cursor:pointer;color:#fff}
.dark{--cream:#14171f}
.dark body,.dark main{background:#14171f;color:#e8e6df}
.dark .card,.dark .mod,.dark .dash,.dark .pf,.dark .sir,.dark .opt,.dark .door,.dark .sinifb,.dark .tbw,.dark .ozet div,.dark .derslik,.dark .tezgah .govde,.dark .bina{background:#1f2430!important;color:#e8e6df!important;border-color:#343b4b!important}
.dark .muted,.dark small,.dark .dash .t span{color:#a7adbb!important}
.dark h1,.dark h2,.dark h3{color:#f0ede4}.dark .dash .t b,.dark .dash .mini b,.dark .halkad i,.dark .ozet b{color:#f0ede4}
.dark .dash .mini div{background:#2a3040;color:#cfd3dd}.dark .halkad i{background:#1f2430}
.dark .fb.good{background:#16352a!important;color:#d6f5e4!important}.dark .fb.bad{background:#3a1d1d!important;color:#ffd9d9!important}
.dark .opt.ok{background:#1c4a35!important}.dark .opt.no{background:#4a2020!important}
.dark #nav{background:#1a1e29;border-color:#2d3444}.dark #nav button{color:#9aa0ae}.dark #nav button.a{color:#ffd25e;background:rgba(255,255,255,.08)}
.dark .btn.ghost{background:transparent;color:#e8e6df;border-color:#4a5266}
.dark footer.alt{background:transparent;color:#8d93a1}.dark footer.alt img{filter:invert(1) brightness(1.2)}
.dark .txt,.dark .dosya,.dark .pano{background:#1f2430!important;color:#e8e6df!important}
.dark .sema{filter:brightness(.92)}

/* --- genel tasarım cilası --- */
body{font-family:system-ui,Roboto,"Segoe UI",Calibri,sans-serif;background:linear-gradient(180deg,var(--cream),#fff 70%) fixed;font-size:16.5px;line-height:1.55}
main{max-width:660px;margin:0 auto}
header{background:linear-gradient(135deg,var(--navy),#12233f);box-shadow:0 2px 12px rgba(0,0,0,.18)}
.card{border:0;border-radius:18px;padding:16px;box-shadow:0 2px 12px rgba(30,40,60,.08)}
h2{font-size:25px;line-height:1.25}
.btn{min-height:46px;border-radius:14px;font-weight:600;box-shadow:0 2px 6px rgba(0,0,0,.14);transition:transform .08s}
.btn.gold{background:linear-gradient(135deg,var(--gold),#e0a63a)}.btn.ghost{box-shadow:none}
.row>#nx,.row>#ilr,.row>#kon,.row>#bas,.row>#kyd{flex:1;min-height:54px;font-size:17px}
.opt{border-radius:14px;padding:14px;box-shadow:0 1px 4px rgba(0,0,0,.06);transition:transform .08s,border-color .15s}
.opt:active{transform:scale(.985)}
.adim span{padding:7px 2px;font-size:11.5px}
.exb{border-radius:12px}
.dark body{background:#14171f}.dark .exb{background:#3a3320!important;color:#f5e9c0!important}.dark .exb b{color:#ffd25e}
.dark .card[style*="background"]{background:#232a38!important}
.dark .tok,.dark .sent{color:#e8e6df}.dark .chip{background:#232a38;color:#e8e6df;border-color:#3b4356}
.dark input,.dark select{background:#232a38!important;color:#e8e6df!important;border-color:#3b4356!important}
.dark .adim span{background:#2a3040;color:#8d93a1}.dark .adim .y{background:#1c4a35;color:#cdeedd}.dark .adim .b{background:#3b5fa0;color:#fff}
.dark .yw{background:#3a1d1d;color:#ffd9d9}.dark .lig,.dark .hero{filter:brightness(.95)}
`;document.head.appendChild(st)})();

/* --- alt gezinme --- */
const nav=document.createElement("nav");nav.id="nav";
nav.innerHTML=[["ana","🏠","Ana"],["maarif","🏫","Maarif"],["rehber","📚","Rehber"],["carsi","🧺","Çarşı"],["salon","🏆","Yarışma"]].map(([k,i,t])=>`<button data-n="${k}"><i>${i}</i>${t}</button>`).join("");
document.body.appendChild(nav);
const gitNav={ana:()=>sinifHome(),maarif:()=>maarif(),rehber:()=>window.rehber&&window.rehber(),carsi:()=>carsi(),salon:()=>salon()};
nav.querySelectorAll("button").forEach(b=>b.onclick=()=>gitNav[b.dataset.n]());
function navGuncelle(){const goster=!!S.sinif&&!app.querySelector("#ops,.sahne,.stairs");nav.classList.toggle("on",goster);document.body.classList.toggle("nv",goster);
 nav.querySelectorAll("button").forEach(b=>b.classList.toggle("a",b.dataset.n===(S._nav||"ana")))}
[["sinifHome","ana"],["maarif","maarif"],["carsi","carsi"],["salon","salon"]].forEach(([fn,k])=>{const o=window[fn]||eval(fn);
 eval(`${fn}=function(){S._nav="${k}";return o.apply(this,arguments)}`)});
new MutationObserver(navGuncelle).observe(app,{childList:true});

/* --- sınıf karşılama bandı --- */
const BANT={9:"Sözün inceliğinden dilin zenginliğine",10:"Ezgiden mirasa: halk ve divan edebiyatı",11:"Kültür yolculuğu: Karagöz'den küçürek hikâyeye"};
const _sh3=sinifHome;
sinifHome=function(){_sh3();try{const f=app.querySelector(".card");if(f&&!f.classList.contains("hero")){const rozet=(typeof badge==="function")?badge():"";
 f.outerHTML=`<div class="hero"><div class="no">${S.sinif}</div><div><b>${S.sinif}. Sınıf · Türk Dili ve Edebiyatı</b><span>${BANT[S.sinif]||""}</span><br><span>${rozet}</span></div></div>`}}catch(e){}};

/* --- karanlık mod --- */
const tb=document.createElement("button");tb.id="tema";tb.title="Karanlık / aydınlık mod";
function modUygula(){document.documentElement.classList.toggle("dark",S.mod==="dark");tb.textContent=S.mod==="dark"?"☀️":"🌙"}
tb.onclick=()=>{S.mod=S.mod==="dark"?"":"dark";save();modUygula()};
document.querySelector("header").appendChild(tb);modUygula();
$("#home").onclick=()=>{S.sinif?sinifHome():sinifSec()};
S.sinif?sinifHome():sinifSec();navGuncelle();
