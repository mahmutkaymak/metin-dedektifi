/* Diğer Dersler kartı: ana sayfaya eklenir */
(function(){
 const orj=window.sinifSec;
 if(typeof orj!=="function")return;
 window.sinifSec=function(){
  orj.apply(this,arguments);
  const g=document.querySelector(".sinifg");
  if(!g||document.getElementById("digerk"))return;
  /* 9-10-11. sınıf kartları tek "Türk Dili ve Edebiyatı" düğmesi içinde toplanır */
  if(!document.getElementById("tdek")){
   const b=document.createElement("button");
   b.id="tdek";b.type="button";
   b.style.cssText="display:flex;align-items:center;gap:14px;width:100%;margin-bottom:12px;padding:16px;border-radius:20px;border:0;cursor:pointer;text-align:left;color:#fff;font:inherit;background:linear-gradient(135deg,#7b2a4a,#b5446e);box-shadow:0 6px 16px rgba(123,42,74,.25)";
   b.innerHTML='<div style="font-size:34px">📚</div><div style="flex:1"><b style="font-size:20px">Türk Dili ve Edebiyatı</b><div style="opacity:.9;font-size:14px">9 · 10 · 11. sınıf</div></div><div id="tdeok" style="font-size:22px;transition:transform .2s">▾</div>';
   g.style.display="none";
   b.onclick=function(){const a=g.style.display==="none";g.style.display=a?"":"none";document.getElementById("tdeok").style.transform=a?"rotate(180deg)":""};
   g.insertAdjacentElement("beforebegin",b);
  }
  const k=document.createElement("a");
  k.id="digerk";k.href="diger-dersler/";
  k.style.cssText="display:flex;align-items:center;gap:12px;margin-top:12px;padding:14px;border-radius:16px;text-decoration:none;color:inherit;background:linear-gradient(135deg,#e3efe6,#f4ead2);border:1px solid #c9d8cc";
  k.innerHTML='<div style="font-size:30px">🧭</div><div><b>Diğer Dersler</b><div class="muted">Coğrafya, Tarih, Biyoloji, Fizik, Kimya, Matematik, İnkılap Tarihi, Din Kültürü ve Felsefe Dedektifi (9–10–11. sınıf)</div></div>';
  g.insertAdjacentElement("afterend",k);
 };
  if(typeof S!=="undefined"&&!S.sinif)window.sinifSec();
})();
