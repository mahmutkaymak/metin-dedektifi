"use strict";
/* ===== Uygulamayı kapatıp açınca olduğu yerden devam (öğretmen paneli / son metin) ===== */
(function(){
const KEY="md_son",SURE=24*36e5;
const oku=()=>{try{return JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){return null}};
const yaz=v=>{try{v?localStorage.setItem(KEY,JSON.stringify(Object.assign({t:Date.now()},v))):localStorage.removeItem(KEY)}catch(e){}};
const son=oku();
const sar=(ad,f)=>{try{const o=eval(ad);if(typeof o!=="function")return;eval(ad+"=function(){try{"+f+"}catch(e){}return o.apply(this,arguments)}")}catch(e){}};
sar("ogretmenPanel",'window.__yz({k:"panel"})');
sar("metin",'window.__yz({k:"metin",id:arguments[0]})');
sar("sinifHome",'window.__yz(null)');
sar("sinifSec",'window.__yz(null)');
window.__yz=yaz;
/* geri dönüşte (uygulama arka plandayken öldürüldüyse) kaldığı yere git */
if(son&&Date.now()-son.t<SURE){
 setTimeout(()=>{try{
  if(son.k==="panel"&&(localStorage.getItem("md_ok")||localStorage.getItem("md_ok2"))&&typeof ogretmenGiris==="function")ogretmenGiris();
  else if(son.k==="metin"&&S.sinif&&typeof metin==="function"&&METINLER.some(m=>m.id===son.id))metin(son.id);
 }catch(e){}},50);
}
/* görünürken zaman damgasını tazele: uzun süre açık kalan oturum süresi dolmasın */
addEventListener("visibilitychange",()=>{if(document.hidden){const o=oku();if(o)yaz(o)}});
})();
