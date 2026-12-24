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
(function(){
const A4W=794,A4H=1123,MG=53,CW=A4W-2*MG,CH=A4H-2*MG,SC=2;
const toast=(m,ms)=>{let t=document.getElementById("mdtoast");if(!t){t=document.createElement("div");t.id="mdtoast";t.style.cssText="position:fixed;left:12px;right:12px;bottom:90px;z-index:2147483647;background:#222;color:#fff;padding:12px 14px;border-radius:12px;font:600 14px/1.4 system-ui,sans-serif;text-align:center;box-shadow:0 4px 16px rgba(0,0,0,.4)";document.body.appendChild(t)}t.textContent=m;t.style.display="block";clearTimeout(t._h);if(ms)t._h=setTimeout(()=>{t.style.display="none"},ms)};
const rootVars=()=>{let v="";try{for(const sh of document.styleSheets){let rs;try{rs=sh.cssRules}catch(e){continue}for(const r of rs){if(r.selectorText&&/(^|,)\s*(:root|html|body)\s*(,|$)/.test(r.selectorText)){for(let k=0;k<r.style.length;k++){const n=r.style[k];if(n.startsWith("--"))v+=n+":"+r.style.getPropertyValue(n)+";"}}}}}catch(e){}return v};
const inl=(o,c)=>{const cs=getComputedStyle(o);let t="";for(let i=0;i<cs.length;i++){const n=cs[i];t+=n+":"+cs.getPropertyValue(n)+";"}c.setAttribute("style",t);const a=o.children,b=c.children;for(let i=0;i<a.length;i++)inl(a[i],b[i])};
const bytes=s=>{const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i)&255;return u};
const b64u8=d=>{const b=atob(d.split(",")[1]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
const mkPdf=jpgs=>{const parts=[],off=[];let len=0;const add=x=>{const u=typeof x==="string"?bytes(x):x;parts.push(u);len+=u.length};const obj=(n,fn)=>{off[n]=len;add(n+" 0 obj\n");fn();add("\nendobj\n")};
 const N=jpgs.length;add("%PDF-1.4\n");
 obj(1,()=>add("<</Type/Catalog/Pages 2 0 R>>"));
 obj(2,()=>add("<</Type/Pages/Count "+N+"/Kids["+jpgs.map((_,i)=>(3+i*3)+" 0 R").join(" ")+"]>>"));
 jpgs.forEach((j,i)=>{const p=3+i*3;
  obj(p,()=>add("<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Resources<</XObject<</Im0 "+(p+2)+" 0 R>>>>/Contents "+(p+1)+" 0 R>>"));
  const cs="q 595.28 0 0 841.89 0 0 cm /Im0 Do Q";
  obj(p+1,()=>add("<</Length "+cs.length+">>\nstream\n"+cs+"\nendstream"));
  obj(p+2,()=>{add("<</Type/XObject/Subtype/Image/Width "+j.w+"/Height "+j.h+"/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length "+j.d.length+">>\nstream\n");add(j.d);add("\nendstream")})});
 const xr=len,tot=3+N*3;add("xref\n0 "+tot+"\n0000000000 65535 f \n");for(let n=1;n<tot;n++)add(String(off[n]).padStart(10,"0")+" 00000 n \n");
 add("trailer\n<</Size "+tot+"/Root 1 0 R>>\nstartxref\n"+xr+"\n%%EOF");
 const out=new Uint8Array(len);let p=0;parts.forEach(u=>{out.set(u,p);p+=u.length});return new Blob([out],{type:"application/pdf"})};
const render=(html,vars)=>new Promise((res,rej)=>{const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+A4W+'" height="'+A4H+'"><foreignObject x="0" y="0" width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" style="width:'+A4W+'px;height:'+A4H+'px;background:#fff;position:relative;overflow:hidden;'+vars+'">'+html+'</div></foreignObject></svg>';
 const im=new Image();im.onload=()=>{const c=document.createElement("canvas");c.width=A4W*SC;c.height=A4H*SC;const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);
  x.save();x.translate(c.width/2,c.height/2);x.rotate(-32*Math.PI/180);x.fillStyle="rgba(110,110,110,.13)";x.textAlign="center";x.font="800 "+(50*SC)+"px system-ui,Arial,sans-serif";x.fillText("METİN DEDEKTİFİ",0,-10*SC);x.fillText("Mahmut Kaymak",0,50*SC);x.restore();
  try{const d=c.toDataURL("image/jpeg",.9);res({d:b64u8(d),w:c.width,h:c.height})}catch(e){rej(e)}};
 im.onerror=()=>rej(new Error("görsel"));im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg)});
window.mdPdfIndir=async(root,name)=>{
 const host=root.cloneNode(true);host.removeAttribute("id");host.style.cssText="position:absolute;left:-20000px;top:0;width:"+CW+"px;height:auto;overflow:visible;background:#fff";
 host.querySelectorAll(".pbar,.bar,.vbar").forEach(e=>e.remove());const fs=document.createElement("style");fs.textContent="#"+(root.id||"x")+" *{font-family:serif!important}";host.prepend(fs);
 const live=root.id;host.id=live;document.body.appendChild(host);
 try{
  const secs=[...host.children].filter(e=>e.tagName!=="STYLE"&&!/^(pbar|bar|vbar)$/.test(e.className));
  const pages=[];let cur=null,h0=0;const np=()=>{cur=[];h0=0;pages.push(cur)};
  secs.forEach(sec=>{sec.style.padding="0";sec.style.maxWidth="none";sec.style.width=CW+"px";const kids=[...sec.children];
   if(!kids.length)return;np();
   const sr=sec.getBoundingClientRect(),tops=kids.map(k=>k.getBoundingClientRect().top-sr.top);tops.push(sr.height);
   kids.forEach((k,i)=>{let h=tops[i+1]-tops[i];if(h<=0)return;
    if(h>CH){let y=0;while(y<h){const hh=Math.min(CH,h-y);if(cur.length||h0)np();cur.push({k,y,h:hh,yy:0});h0=hh;y+=hh}return}
    if(h0+h>CH&&h0>0)np();cur.push({k,y:0,h,yy:h0});h0+=h})});
  const vars=rootVars();const jp=[];
  for(let i=0;i<pages.length;i++){
   let html="";pages[i].forEach(e=>{const c=e.k.cloneNode(true);inl(e.k,c);c.style.margin="0";c.style.width=CW+"px";c.style.boxSizing="border-box";
    html+='<div style="position:absolute;left:'+MG+'px;top:'+(MG+e.yy)+'px;width:'+CW+'px;height:'+e.h+'px;overflow:hidden"><div style="margin-top:'+(-e.y)+'px">'+new XMLSerializer().serializeToString(c)+'</div></div>'});
   jp.push(await render(html,vars));
   toast("PDF hazırlanıyor… "+(i+1)+"/"+pages.length)}
  const blob=mkPdf(jp);const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name||"yazili.pdf";document.body.appendChild(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(a.href)},60000);
  toast("PDF indirildi: "+(name||"yazili.pdf")+" (İndirilenler klasörü)",5000);return true;
 }finally{host.remove()}};
window.mdPdf=(root,name)=>{if(root&&root.nodeType===1){toast("PDF hazırlanıyor…");return window.mdPdfIndir(root,name).catch(e=>{console.error(e);toast("PDF oluşturulamadı; yazdırma penceresinden “PDF olarak kaydet”i seç.",4000);setTimeout(()=>{try{window.print()}catch(_){}},1500)})}
 toast("PDF için: açılan pencerede yazıcı adına dokun → “PDF olarak kaydet” → PDF düğmesi.",4500);setTimeout(()=>{try{window.print()}catch(e){}},1500)};
})();
