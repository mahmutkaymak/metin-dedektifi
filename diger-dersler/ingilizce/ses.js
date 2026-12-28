"use strict";
/* ===== İngilizce telaffuz: kelimeye / örnek cümleye dokun → seslendir (cihazın İngilizce sesi) ===== */
(function(){
if(!("speechSynthesis" in window))return;
const E=document.getElementById("ekran");if(!E)return;
let aksan="en-GB",hiz=0.9,sira=0;
try{aksan=localStorage.getItem("ing_aksan")||"en-GB";hiz=+localStorage.getItem("ing_hiz")||0.9}catch(e){}
const SES=()=>speechSynthesis.getVoices();
function ses(dil){const v=SES().filter(x=>x.lang&&x.lang.replace("_","-").toLowerCase().indexOf(dil.toLowerCase().slice(0,2))===0);
 return v.find(x=>x.lang.replace("_","-").toLowerCase()===dil.toLowerCase())||v[0]||null}
function sustur(){try{speechSynthesis.cancel()}catch(e){}document.querySelectorAll(".spk.cal").forEach(e=>e.classList.remove("cal"))}
function oku(metin,el,bitince){sustur();const u=new SpeechSynthesisUtterance(metin);u.lang=aksan;u.rate=hiz;const v=ses(aksan);if(v)u.voice=v;
 if(!v&&!window.__sesUyari){window.__sesUyari=1;const k=document.createElement("div");k.className="not";k.style.cssText="position:fixed;left:12px;right:12px;bottom:80px;z-index:50";k.innerHTML="Telefonunda İngilizce ses görünmüyor. Ayarlar → Metin okuma (Text-to-speech) bölümünden İngilizce ses paketini yükleyebilirsin.";document.body.appendChild(k);setTimeout(()=>k.remove(),6000)}
 if(el)el.classList.add("cal");u.onend=u.onerror=()=>{if(el)el.classList.remove("cal");if(bitince)bitince()};speechSynthesis.speak(u)}
const temiz=t=>t.replace(/\s+/g," ").replace(/[“”]/g,'"').trim();
const TR=/[çğıöşüÇĞİÖŞÜ]/;
function uygula(){
 /* kelime kartları: <b>english</b> (Türkçe anlamı) */
 E.querySelectorAll(".kk p b:not(.spk), .kk p i:not(.spk)").forEach(b=>{
  if(b.closest(".spk"))return;const t=temiz(b.textContent);if(!t||TR.test(t)||t.length>90||/[:;]$/.test(t)||/^\d/.test(t))return;
  const ek=b.tagName==="B"?(b.nextSibling&&b.nextSibling.nodeType===3&&/^\s*\(/.test(b.nextSibling.textContent)):/[a-z]/i.test(t)&&t.split(" ").length>=3&&!b.querySelector("b");
  if(!ek)return;b.classList.add("spk");b.setAttribute("role","button");b.setAttribute("tabindex","0");b.dataset.s=t.replace(/[.]$/,"")});
 /* kart başlığı (İngilizce ise) */
 E.querySelectorAll(".kk h2:not(.spk)").forEach(h=>{const t=temiz(h.textContent);if(t&&!TR.test(t)&&t.length<60){h.classList.add("spk");h.dataset.s=t}});
 /* kontrol çubuğu: tümünü dinle, aksan, hız */
 const kk=E.querySelector(".kk");
 if(kk&&!kk.querySelector(".sesbar")){const lst=[...kk.querySelectorAll("p .spk")].filter(e=>e.tagName==="B");
  if(lst.length){const bar=document.createElement("div");bar.className="sesbar";
   bar.innerHTML=`<button type="button" class="btn mini" data-a="hepsi">🔊 Kelimeleri dinle (${lst.length})</button><button type="button" class="btn mini" data-a="aksan">${aksan==="en-GB"?"🇬🇧 UK":"🇺🇸 US"}</button><button type="button" class="btn mini" data-a="hiz">${hiz<0.8?"🐢 Yavaş":hiz<1?"🙂 Normal":"🐇 Hızlı"}</button><span class="soluk" style="font-size:12px">Kelimeye dokun, sesi dinle</span>`;
   const hat=kk.querySelector(".hat");hat?hat.parentNode.insertBefore(bar,hat):kk.appendChild(bar)}}}
document.addEventListener("click",e=>{
 const s=e.target.closest(".spk");if(s&&s.dataset.s){e.preventDefault();oku(s.dataset.s,s);return}
 const a=e.target.closest(".sesbar [data-a]");if(!a)return;const t=a.dataset.a;
 if(t==="aksan"){aksan=aksan==="en-GB"?"en-US":"en-GB";try{localStorage.setItem("ing_aksan",aksan)}catch(x){}a.textContent=aksan==="en-GB"?"🇬🇧 UK":"🇺🇸 US"}
 else if(t==="hiz"){hiz=hiz<0.8?0.9:hiz<1?1.1:0.7;try{localStorage.setItem("ing_hiz",hiz)}catch(x){}a.textContent=hiz<0.8?"🐢 Yavaş":hiz<1?"🙂 Normal":"🐇 Hızlı"}
 else if(t==="hepsi"){const L=[...document.querySelectorAll(".kk p b.spk")];if(a.classList.contains("cal")){sustur();a.classList.remove("cal");return}
  a.classList.add("cal");let i=0;const sn=()=>{if(i>=L.length||!a.classList.contains("cal")){a.classList.remove("cal");return}const el=L[i++];oku(el.dataset.s,el,()=>setTimeout(sn,350))};sn()}});

/* ===== her İngilizce sözcüğe dokun → telaffuzu dinle (kart metni, örnek cümle, soru, etkinlik yönergesi) ===== */
const TRSTOP=new Set("ve bir bu şu o ile için ne nasıl mi mı mu mü de da ki gibi daha çok en her ama fakat veya ya hem olarak olan olur yani sonra önce kadar şöyle böyle bunu şunu onu bana sana ona bize size onlar biz siz ben sen var yok değil evet hayır göre kez ise nın nin nun nün".split(" "));
const kokluk=(t,o)=>{ /* dokunulan sözcük ve çevresindeki cümle */
 const ayr=/[.!?;:()\n—–"“”]/;let a=o,b=o;while(a>0&&!ayr.test(t[a-1]))a--;while(b<t.length&&!ayr.test(t[b]))b++;return t.slice(a,b)};
const ing=(t,o,w)=>{ /* dokunulan sözcüğün ±3 komşusunda Türkçe kanıtı var mı? */
 const c=kokluk(t,o),ks=c.match(/[^\s,]+/g)||[],lw=w.toLowerCase();let i=ks.findIndex(x=>x.toLowerCase().replace(/[^a-z'’\-çğıöşüİ]/g,"").indexOf(lw)>-1);if(i<0)i=0;
 if(TR.test(w)||TRSTOP.has(lw))return false;
 for(let k=Math.max(0,i-3);k<=Math.min(ks.length-1,i+3);k++){const x=ks[k].replace(/[^A-Za-zçğıöşüÇĞİÖŞÜ'’\-]/g,"");if(!x)continue;
  if(/^[A-ZÇĞİÖŞÜ]/.test(x)&&k!==i)continue; /* özel ad: Atatürk, Türkiye */
  if(TR.test(x)||TRSTOP.has(x.toLowerCase()))return false}
 return true};
let balon=null,bt=0;
function goster(x,y,m){if(!balon){balon=document.createElement("div");balon.style.cssText="position:fixed;z-index:60;background:#2b2a3d;color:#fbefcf;font:700 15px Georgia,serif;padding:6px 12px;border-radius:4px 12px 4px 12px;box-shadow:3px 3px 0 rgba(0,0,0,.25);pointer-events:none;transform:translate(-50%,-130%)";document.body.appendChild(balon)}
 balon.textContent="🔊 "+m;balon.style.left=Math.min(Math.max(x,60),window.innerWidth-60)+"px";balon.style.top=y+"px";balon.style.display="block";clearTimeout(bt);bt=setTimeout(()=>{balon.style.display="none"},1300)}
document.addEventListener("click",e=>{
 if(e.target.closest(".spk,.sesbar,button,a,input,textarea,select,summary,label,.opt,.kod,.rozet,.mono,.dts,svg,#gerid"))return;
 if(!E.contains(e.target))return;
 let n,o;if(document.caretRangeFromPoint){const r=document.caretRangeFromPoint(e.clientX,e.clientY);if(!r)return;n=r.startContainer;o=r.startOffset}
 else if(document.caretPositionFromPoint){const r=document.caretPositionFromPoint(e.clientX,e.clientY);if(!r)return;n=r.offsetNode;o=r.offset}else return;
 if(!n||n.nodeType!==3)return;const t=n.textContent;if(o>=t.length)o=t.length-1;
 let a=o,b=o;const W=/[A-Za-z'’\-]/;if(!W.test(t[o])&&o>0&&W.test(t[o-1])){o--;a=b=o}
 if(!W.test(t[o]))return;while(a>0&&W.test(t[a-1]))a--;while(b<t.length-1&&W.test(t[b+1]))b++;
 let w=t.slice(a,b+1).replace(/^[-'’]+|[-'’]+$/g,"");if(w.length<2||/[\d._]/.test((t[a-1]||"")+(t[b+1]||"")))return;
 if(!ing(t,o,w))return;
 /* tıklanan konum sözcüğün üstünde mi? (boşluğa dokunmayı yoksay) */
 try{const rg=document.createRange();rg.setStart(n,a);rg.setEnd(n,b+1);const q=rg.getBoundingClientRect();if(e.clientX<q.left-6||e.clientX>q.right+6||e.clientY<q.top-6||e.clientY>q.bottom+6)return;goster(q.left+q.width/2,q.top,w)}catch(x){}
 oku(w.replace(/’/g,"'"),null)});
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.classList&&e.target.classList.contains("spk")){e.preventDefault();e.target.click()}});
let bk=0;new MutationObserver(()=>{if(bk)return;bk=requestAnimationFrame(()=>{bk=0;try{uygula()}catch(x){}})}).observe(E,{childList:true,subtree:true});
window.addEventListener("pagehide",sustur);uygula();
const st=document.createElement("style");st.textContent=".spk{cursor:pointer;border-bottom:2px dotted var(--isaret,#b4532a);background:color-mix(in srgb,var(--isaret,#b4532a) 9%,transparent);border-radius:3px;padding:0 2px}.spk::after{content:' 🔊';font-size:.7em;font-style:normal}.spk.cal{background:#fbe9b8;outline:2px solid #b8862b}h2.spk{border-bottom:0;background:none}.sesbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:12px 0}.sesbar .btn.cal{background:#fbe9b8}#ekran p,#ekran h1,#ekran h2,#ekran h3{-webkit-tap-highlight-color:transparent}";document.head.appendChild(st);
})();
