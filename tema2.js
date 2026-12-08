/* ===== Renkli ana sayfa: sınıf renkleri + renkli zemin ===== */
(function(){
const R={9:{c:"#1b8fa6",c2:"#4fc1d6",bg:"#d9f0f5",bg2:"#f2fafc",ik:"🌱",ad:"Keşfet"},10:{c:"#e2711d",c2:"#f6a65a",bg:"#ffe5cc",bg2:"#fff6ec",ik:"🔥",ad:"Derinleş"},11:{c:"#8a3fb0",c2:"#b97fd6",bg:"#ead9f6",bg2:"#f8f2fc",ik:"🚀",ad:"Ustalaş"}};
function govde(){const g=R[S.sinif];const b=document.body;b.classList.remove("g9","g10","g11","g0");b.classList.add(g?"g"+S.sinif:"g0");const r=document.documentElement.style;
 if(g){r.setProperty("--gc",g.c);r.setProperty("--gc2",g.c2)}else{r.setProperty("--gc","#c9922b");r.setProperty("--gc2","#e6b655")}}
const _at=applyTheme;applyTheme=function(){_at();govde()};
const _ss=sinifSec;
sinifSec=function(){_ss();govde();
 app.querySelectorAll(".sinifb").forEach(e=>{const g=+e.dataset.g,t=R[g];if(!t)return;e.classList.add("rk");e.style.setProperty("--k",t.c);e.style.setProperty("--k2",t.c2);
  e.querySelector("div:last-child").innerHTML=`<b>${g}. Sınıf</b> <span class="rk-et">${t.ik} ${t.ad}</span><div class="muted">Türk Dili ve Edebiyatı</div>`});
};
const _sh=sinifHome;sinifHome=function(){govde();_sh()};
govde();
const st=document.createElement("style");st.textContent=`
body.g0{background:radial-gradient(circle at 12% 8%,#d9f0f5 0,transparent 38%),radial-gradient(circle at 92% 30%,#ffe5cc 0,transparent 40%),radial-gradient(circle at 20% 95%,#ead9f6 0,transparent 42%),#fdf8ee;background-attachment:fixed}
body.g9{background:radial-gradient(circle at 90% 6%,#bfe6ef 0,transparent 45%),linear-gradient(#e6f5f8,#f4fbfc);background-attachment:fixed}
body.g10{background:radial-gradient(circle at 90% 6%,#ffd3a8 0,transparent 45%),linear-gradient(#fff0e0,#fff8f0);background-attachment:fixed}
body.g11{background:radial-gradient(circle at 90% 6%,#dcc0ef 0,transparent 45%),linear-gradient(#f3e8fa,#faf5fd);background-attachment:fixed}
main{background:transparent}
.sinifb.rk{position:relative;overflow:hidden;border:0;color:#fff;background:linear-gradient(120deg,var(--k),var(--k2));box-shadow:0 6px 16px rgba(0,0,0,.18);transition:transform .15s}
.sinifb.rk:active{transform:scale(.97)}
.sinifb.rk::after{content:"";position:absolute;right:-30px;top:-30px;width:120px;height:120px;border-radius:50%;background:rgba(255,255,255,.18)}
.sinifb.rk .no{color:#fff;background:rgba(255,255,255,.22);border-radius:16px;width:64px;height:64px;line-height:64px;font-size:38px;text-shadow:0 2px 4px rgba(0,0,0,.2)}
.sinifb.rk b{font-size:20px}.sinifb.rk .muted{color:rgba(255,255,255,.9)!important}
.rk-et{font-size:12px;background:rgba(255,255,255,.28);padding:2px 8px;border-radius:99px;font-weight:700;margin-left:4px;white-space:nowrap}
body.g9 .card,body.g10 .card,body.g11 .card{border-left:5px solid var(--gc)}
body.g9 .door,body.g10 .door,body.g11 .door,body.g9 .y-door,body.g10 .y-door,body.g11 .y-door{border-color:var(--gc)}
body.g9 header,body.g10 header,body.g11 header{background:linear-gradient(100deg,var(--navy),var(--gc))}
body.g9 .btn.gold,body.g10 .btn.gold,body.g11 .btn.gold{background:linear-gradient(120deg,var(--gc),var(--gc2));box-shadow:0 3px 8px rgba(0,0,0,.2)}
body.g9 .btn.ghost,body.g10 .btn.ghost,body.g11 .btn.ghost{color:var(--gc);border-color:var(--gc)}
body.g9 .sahne,body.g10 .sahne,body.g11 .sahne{background:linear-gradient(100deg,var(--gc),var(--gc2))!important}
body.g9 .y-door,body.g10 .y-door,body.g11 .y-door,body.g9 .door,body.g10 .door,body.g11 .door{box-shadow:0 4px 12px rgba(0,0,0,.1)}
body.g9 .opt.sel,body.g10 .opt.sel,body.g11 .opt.sel{border-color:var(--gc)}
body.g9 .kc.usta,body.g10 .kc.usta,body.g11 .kc.usta{background:var(--gc);color:#fff;border-color:var(--gc)}
body.g9 .zb i,body.g10 .zb i,body.g11 .zb i{background:var(--gc)}
.heroC{background:linear-gradient(120deg,#fff,#fff7e3)}
.dark body.g0,.dark body.g9,.dark body.g10,.dark body.g11{background:#14171f}
.dark .heroC{background:#1f2430}`;
document.head.appendChild(st);
if(!S.sinif)sinifSec();
})();
