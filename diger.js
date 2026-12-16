/* Diğer Dersler kartı: ana sayfaya eklenir */
(function(){
 const orj=window.sinifSec;
 if(typeof orj!=="function")return;
 window.sinifSec=function(){
  orj.apply(this,arguments);
  const g=document.querySelector(".sinifg");
  if(!g||document.getElementById("digerk"))return;
  const k=document.createElement("a");
  k.id="digerk";k.href="diger-dersler/";
  k.style.cssText="display:flex;align-items:center;gap:12px;margin-top:12px;padding:14px;border-radius:16px;text-decoration:none;color:inherit;background:linear-gradient(135deg,#e3efe6,#f4ead2);border:1px solid #c9d8cc";
  k.innerHTML='<div style="font-size:30px">🧭</div><div><b>Diğer Dersler</b><div class="muted">Coğrafya, Tarih, Biyoloji, Fizik, Kimya, Matematik, İnkılap Tarihi, Din Kültürü ve Felsefe Dedektifi (9–10–11. sınıf)</div></div>';
  g.insertAdjacentElement("afterend",k);
 };
  if(typeof S!=="undefined"&&!S.sinif)window.sinifSec();
})();
