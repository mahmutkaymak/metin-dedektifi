"use strict";
/* Erişilebilirlik: yazı boyutu (A+), sesli okuma (🔊), klavye ile gezinme — tüm uygulamalarda ortak */
(function(){
 if(window.__erisim)return;window.__erisim=1;
 const K="md-yazi-boyut",ADIM=[1,1.12,1.25,1.4];let i=0;
 try{i=Math.min(ADIM.length-1,Math.max(0,+localStorage.getItem(K)||0))}catch(e){}
 const uygula=()=>{document.documentElement.style.zoom=ADIM[i]===1?"":ADIM[i]};
 const st=document.createElement("style");
 st.textContent=`.erisim-kutu{position:fixed;left:8px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:9999;display:flex;gap:6px;opacity:.88}
.erisim-kutu button{min-width:40px;height:40px;border-radius:20px;border:1px solid rgba(0,0,0,.15);background:#fff;color:#223;font:700 15px system-ui,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.18);cursor:pointer;padding:0 10px}
.erisim-kutu button:active{transform:scale(.95)}.erisim-kutu button.ac{background:#ffe9a8}
:focus-visible{outline:3px solid #2d6cdf!important;outline-offset:2px}
@media print{.erisim-kutu{display:none}body::after{content:"METİN DEDEKTİFİ\\A Mahmut Kaymak";white-space:pre;text-align:center;position:fixed;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-32deg);font:800 38pt/1.3 system-ui,Arial,sans-serif;color:rgba(110,110,110,.13);z-index:2147483647;pointer-events:none;-webkit-print-color-adjust:exact;print-color-adjust:exact}}`;
 document.head.appendChild(st);
 const kutu=document.createElement("div");kutu.className="erisim-kutu";
 const bA=document.createElement("button"),bS=document.createElement("button");
 bA.type=bS.type="button";bA.setAttribute("aria-label","Yazı boyutunu değiştir");bS.setAttribute("aria-label","Sayfayı sesli oku");
 const etA=()=>{bA.textContent=i?"A+".repeat(1)+(i>1?"+".repeat(i-1):""):"A";bA.title="Yazı boyutu: "+Math.round(ADIM[i]*100)+"%"};
 bS.textContent="🔊";bS.title="Sesli oku (seçili metni ya da sayfayı)";
 bA.onclick=()=>{i=(i+1)%ADIM.length;try{localStorage.setItem(K,i)}catch(e){}uygula();etA()};
 let okuyor=false;
 const dur=()=>{try{speechSynthesis.cancel()}catch(e){}okuyor=false;bS.classList.remove("ac");bS.textContent="🔊"};
 bS.onclick=()=>{
  if(!("speechSynthesis"in window)){alert("Bu tarayıcı sesli okumayı desteklemiyor.");return}
  if(okuyor){dur();return}
  let t=String(getSelection()||"").trim();
  if(!t){const r=document.querySelector("#ekran,#app,main")||document.body;const c=r.cloneNode(true);c.querySelectorAll("script,style,svg,.erisim-kutu,button,nav").forEach(x=>x.remove());t=(c.innerText||c.textContent||"").replace(/\s+/g," ").trim()}
  if(!t)return;t=t.slice(0,4000);
  const u=new SpeechSynthesisUtterance(t);u.lang="tr-TR";u.rate=.95;
  const v=speechSynthesis.getVoices().find(x=>/^tr/i.test(x.lang));if(v)u.voice=v;
  u.onend=u.onerror=dur;okuyor=true;bS.classList.add("ac");bS.textContent="⏹";speechSynthesis.speak(u)};
 kutu.append(bA,bS);etA();uygula();
 const ekle=()=>document.body&&document.body.appendChild(kutu);
 document.body?ekle():document.addEventListener("DOMContentLoaded",ekle);
 /* klavye: tıklanabilir ama odaklanamayan öğelere Tab + Enter/Boşluk desteği */
 const SEL=".btn,.k,.opt,.sec,.kart[onclick],[onclick],[data-id].tap,.rg.tap,.dgm,.kt";
 const odak=r=>{try{(r.querySelectorAll?r.querySelectorAll(SEL):[]).forEach(e=>{if(!/^(BUTTON|A|INPUT|SELECT|TEXTAREA|SUMMARY)$/.test(e.tagName)&&!e.hasAttribute("tabindex")&&!e.closest(".erisim-kutu")){e.setAttribute("tabindex","0");if(!e.getAttribute("role"))e.setAttribute("role","button")}})}catch(x){}};
 let tm=0;const mo=new MutationObserver(()=>{clearTimeout(tm);tm=setTimeout(()=>odak(document),250)});
 const basla=()=>{odak(document);mo.observe(document.body,{childList:true,subtree:true})};
 document.body?basla():document.addEventListener("DOMContentLoaded",basla);
 document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target&&e.target.getAttribute&&e.target.getAttribute("role")==="button"&&!/^(BUTTON|A|INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)){e.preventDefault();e.target.click()}});

 /* uygulama içi tarayıcı (WhatsApp/Instagram vb.) uyarısı: ilerleme kaybolabilir */
 try{const ua=navigator.userAgent||"";if(/FBAN|FBAV|Instagram|WhatsApp|Line\/|MicroMessenger|Snapchat|Twitter|; wv\)/i.test(ua)&&!sessionStorage.getItem("md-iab")){
  const b=document.createElement("div");b.style.cssText="position:fixed;top:0;left:0;right:0;z-index:99998;background:#fff3c4;border-bottom:2px solid #e0a800;padding:8px 12px;font:600 13px system-ui,sans-serif;color:#442";
  b.innerHTML="⚠️ Bu bağlantı uygulama içi tarayıcıda açık; ilerlemen kaybolabilir. Sağ üstteki ⋮ menüden <b>“Tarayıcıda aç”</b> ile Chrome/Safari'de aç. <button type=button style='margin-left:6px;padding:4px 10px'>Tamam</button>";
  b.querySelector("button").onclick=()=>{try{sessionStorage.setItem("md-iab","1")}catch(e){}b.remove()};
  const k=()=>document.body&&document.body.appendChild(b);document.body?k():document.addEventListener("DOMContentLoaded",k)}}catch(e){}
})();

window.mdYazdir=()=>{try{window.print()}catch(e){}};
window.mdPdf=()=>{const t=document.createElement("div");t.textContent="PDF için: açılan pencerede üstteki yazıcı adına dokun → “PDF olarak kaydet”i seç → sağdaki PDF düğmesine bas.";t.style.cssText="position:fixed;left:12px;right:12px;bottom:90px;z-index:2147483647;background:#222;color:#fff;padding:12px 14px;border-radius:12px;font:600 14px/1.4 system-ui,sans-serif;text-align:center;box-shadow:0 4px 16px rgba(0,0,0,.4)";document.body.appendChild(t);setTimeout(()=>t.remove(),4500);setTimeout(()=>{try{window.print()}catch(e){}},1500)};
