/* Ana ekran: Uygulamayı yükle + Paylaş */
(function(){
 let dp=null;
 window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();dp=e;});
 window.addEventListener("appinstalled",()=>{dp=null;});
 const URL_=(location.origin+location.pathname).replace(/index\.html$/,"");
 const kurulu=()=>matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
 const ios=()=>/iphone|ipad|ipod/i.test(navigator.userAgent);
 function bilgi(h){
  const d=document.querySelector("#dlg");
  if(!d||!d.showModal){alert(h.replace(/<[^>]+>/g," "));return}
  d.innerHTML=`<h3>${h.split("|")[0]}</h3><p>${h.split("|")[1]}</p><button class="btn" id="pk">Tamam</button>`;
  d.showModal();d.querySelector("#pk").onclick=()=>d.close();
 }
 function yukle(){
  if(kurulu()){bilgi("📲 Zaten yüklü|Uygulama ana ekranından açılıyor.");return}
  if(dp){dp.prompt();dp.userChoice.finally(()=>{dp=null});return}
  if(ios())bilgi("📲 Ana ekrana ekle|Safari'de alttaki <b>Paylaş</b> düğmesine, sonra <b>Ana Ekrana Ekle</b>'ye dokun.");
  else bilgi("📲 Ana ekrana ekle|Tarayıcının <b>⋮</b> menüsünden <b>Uygulamayı yükle</b> (veya <b>Ana ekrana ekle</b>) seçeneğine dokun.");
 }
 async function paylas(){
  const veri={title:"Metin Dedektifi",text:"Metin Dedektifi – Türk Dili ve Edebiyatı (Maarif) metin inceleme uygulaması",url:URL_};
  if(navigator.share){try{await navigator.share(veri)}catch(e){}return}
  try{await navigator.clipboard.writeText(URL_);bilgi("🔗 Bağlantı kopyalandı|"+URL_)}
  catch(e){bilgi("🔗 Bağlantı|"+URL_)}
 }
 function ekle(){
  if(document.querySelector("#ypl"))return;
  const r=document.querySelector("#rst");if(!r||!r.parentNode)return;
  const w=document.createElement("div");w.className="row";w.id="ypl";w.style.marginTop="8px";
  w.innerHTML='<button class="btn" id="yk">📲 Uygulamayı yükle</button><button class="btn" id="pl">🔗 Paylaş</button>';
  r.parentNode.insertAdjacentElement("afterend",w);
  w.querySelector("#yk").onclick=yukle;w.querySelector("#pl").onclick=paylas;
 }
 if(typeof sinifSec==="function"){const _s=sinifSec;sinifSec=function(){_s.apply(this,arguments);ekle()}}
 try{if(!S.sinif||document.querySelector("#rst"))ekle()}catch(e){}
})();
