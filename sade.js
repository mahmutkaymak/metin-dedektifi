/* ===== Ana ekranı sadeleştirme: tek büyük görev düğmesi + 2 hub ===== */
(function(){
function aktifYol(){for(const t of ["tekrar","hizli"]){const z=S.yol&&S.yol[t+"|"+S.sinif];if(z){let a=0;while(a<z.plan.length&&z.bit[a])a++;if(a<z.plan.length)return{t,a,D:z.plan.length}}}return null}
function hub(ad,ik,acik,ogeler){
 S._nav="ana";
 app.innerHTML=`<button class="btn ghost" id="geri">← ${S.sinif}. Sınıf</button><div class="card"><h2 style="margin:0">${ik} ${ad}</h2><div class="muted">${acik}</div></div>`+ogeler.map((o,i)=>`<div class="y-door hb" data-i="${i}"><span class="ik">${o[0]}</span><div><b>${o[1]}</b><span>${o[2]}</span></div></div>`).join("");
 $("#geri").onclick=sinifHome;app.querySelectorAll(".hb").forEach(e=>e.onclick=()=>ogeler[+e.dataset.i][3]());toTop()}
const oynaHub=()=>hub("Oyna","🎮","Yarış, eğlen, rekor kır. Her oyun bir konuyu pekiştirir.",[
 ["🏆","Yarışma Salonu","Günün yarışması (3 tur), tema finali, hız turu, düello",()=>salon()],
 ["🎮","Oyun Parkı","Balon patlat, hırsızı yakala, eşleştirme, merdiven, boşluğu doldur",()=>park()]]);
const hazirHub=()=>hub("Sınava Hazırlan","📝","Yazılıya, konuşma ve dinleme sınavlarına hazırlan; müfredatı günlere yayarak tekrar et.",[
 ["📝","Yazılıya Hazırlık","Deneme sınavı, konuşma ve dinleme hazırlığı, ders notu hesaplama",()=>yazili()],
 ["🧭","Görev Yolu","Müfredat Tekrarı (30–40 gün) ya da 14 günde Hızlı Tekrar",()=>yolHome()],
 ["📚","Konu Rehberi","Bütün konular tek yerde: temalar, kavramlar, türler, arama",()=>rehber()]]);
const _sh=sinifHome;
sinifHome=function(){
 _sh();
 app.querySelectorAll('.y-door[id^="d"]').forEach(e=>e.remove());
 const d=app.querySelector(".doors");if(!d)return;
 const y=aktifYol();
 d.insertAdjacentHTML("afterend",
  (y?`<div class="gorev-cta" id="gc"><span>🧭</span><div><b>Bugünkü görevin</b><small>${y.t==="hizli"?"Hızlı Tekrar":"Müfredat Tekrarı"} · Gün ${y.a+1}/${y.D}</small></div><i>▶</i></div>`:`<div class="gorev-cta" id="gc"><span>🧭</span><div><b>Görev Yolunu başlat</b><small>Bütün müfredatı günlere yayarak tekrar et</small></div><i>▶</i></div>`)+
  `<div class="sd-grid"><div class="sd-t" id="sd1"><span>🎮</span><b>Oyna</b><small>Yarışma · Oyun Parkı</small></div><div class="sd-t" id="sd2"><span>📝</span><b>Sınava Hazırlan</b><small>Yazılı · Rehber · Yol</small></div></div>
   <details class="sd-ogr"><summary>👩‍🏫 Öğretmen araçları</summary><div class="y-door" id="sd3"><span class="ik">🎬</span><div><b>Sınıf Arenası</b><span>Tahtaya yansıt: bütün sınıf takımlarla oynar (öğretmen yönetir)</span></div></div></details>`);
 $("#gc").onclick=()=>y?yolGun(y.t):yolHome();$("#sd1").onclick=oynaHub;$("#sd2").onclick=hazirHub;
 const a=$("#sd3");if(a)a.onclick=()=>window.arenaKur&&window.arenaKur();
};
const st=document.createElement("style");st.textContent=`.gorev-cta{display:flex;align-items:center;gap:12px;margin:12px 0;padding:16px;border-radius:18px;background:linear-gradient(135deg,#c9922b,#e4572e);color:#fff;box-shadow:0 6px 16px rgba(201,146,43,.4);cursor:pointer}.gorev-cta span{font-size:34px}.gorev-cta div{flex:1}.gorev-cta b{display:block;font-size:19px}.gorev-cta small{opacity:.92}.gorev-cta i{font-style:normal;font-size:22px}
.sd-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0}.sd-t{background:linear-gradient(135deg,#1f3a68,#5a2a4a);color:#fff;border-radius:16px;padding:16px 10px;text-align:center;cursor:pointer;display:flex;flex-direction:column;gap:2px;box-shadow:0 4px 12px rgba(0,0,0,.2)}.sd-t span{font-size:34px}.sd-t b{font-size:17px}.sd-t small{opacity:.85;font-size:12px}
.sd-ogr{margin:10px 0}.sd-ogr summary{cursor:pointer;color:#6b7280;padding:8px 4px}`;
document.head.appendChild(st);
window.oynaHub=oynaHub;window.hazirHub=hazirHub;
if(S.sinif){try{sinifHome()}catch(e){}}
})();
