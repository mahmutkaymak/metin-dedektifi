"use strict";
/* ===== Öğretmen: tüm öğrencilere kişiye özel geri bildirim gönder ===== */
(function(){
function ilkAd(x){return String(x.adSoyad||x.takma||"").trim().split(/\s+/)[0]||"Merhaba"}
function metin(x,imza){
 let o={};try{o=typeof x.oyun==="string"?JSON.parse(x.oyun||"{}"):(x.oyun||{})}catch(e){}
 const L=[];Object.keys(o).forEach(k=>{if(k[0]==="_"||k.indexOf("Yarışma")===0)return;const v=o[k],d=+v.d||0,y=+v.y||0;if(d+y>=3)L.push([k,Math.round(d/(d+y)*100)])});
 L.sort((a,b)=>b[1]-a[1]);
 const b=+x.basariPct||0,dk=+x.sure7Dk||0,ad=ilkAd(x),S=[];
 if(!dk)S.push(ad+", son 7 günde uygulamaya hiç çalışmamışsın. Küçük başlamak yeter: bugün 10 dakikanı ayır.");
 else S.push(ad+", son 7 günde toplam "+dk+" dakika çalıştın.");
 if(L.length||b){
  if(b>=80)S.push("Doğru oranın %"+b+" — çok iyi gidiyorsun, böyle devam et.");
  else if(b>=60)S.push("Doğru oranın %"+b+" — iyi gidiyorsun; biraz daha tekrarla yukarı çıkarsın.");
  else S.push("Doğru oranın %"+b+". Zorlandığın yerlerde kavram kartlarına dönüp tekrar etmek çok işine yarar.");}
 if(L.length>=2){const e=L[0],z=L[L.length-1];S.push("En iyi olduğun etkinlik: "+e[0]+" (%"+e[1]+").");if(z[1]<70&&z[0]!==e[0])S.push("Biraz daha çalışılabilecek etkinlik: "+z[0]+" (%"+z[1]+").")}
 const OD=(_pm.odevler||[]).filter(v=>v.grup===x.grup);
 if(OD.length){const l=odList(x),yap=OD.filter(v=>l.includes(v.id)).length;S.push("Ödevlerden "+yap+"/"+OD.length+" tanesini yaptın."+(yap<OD.length?" Kalanları tamamlamayı unutma.":" Hepsini tamamladın, tebrikler!"))}
 try{const ek=window.EKCAL?EKCAL.n7(x):0;if(ek)S.push("Bu hafta paketlerin dışında "+ek+" ek etkinlik de yaptın, tebrikler!")}catch(er){}
 S.push("— "+imza);
 return S.join(" ")}
function kur(rows,kod,sube){
 const kart=document.getElementById("gbo")&&document.getElementById("gbo").closest(".card");if(!kart||kart.querySelector("#gbt_hepsi"))return;
 const R=birlestirSatir(rows).filter(x=>(!sube||x.sube===sube)&&(!_pg||(_pg==="-"?!x.grup:x.grup===_pg)));
 const imza=(_pm.ogretmen&&_pm.ogretmen.ad)||"Öğretmenin";
 const kt=document.createElement("div");kt.style.cssText="margin-top:12px;padding-top:10px;border-top:2px dashed #d9c9a8";
 kt.innerHTML=`<b>📣 Tüm öğrencilere gönder</b><div class="muted" style="margin:2px 0 8px">Her öğrencinin kendi çalışmasına göre (süre, doğru oranı, güçlü/zayıf etkinlik, ödev) ayrı bir mesaj hazırlanır ve öğrencinin uygulamasında görünür. Seçili liste: <b>${R.length}</b> öğrenci.</div><button class="btn gold" id="gbt_hepsi">📣 Herkese kendi geri bildirimini gönder</button><div id="gbt_s" style="margin-top:8px"></div>`;
 kart.appendChild(kt);
 document.getElementById("gbt_hepsi").onclick=()=>{
  const H=R.filter(x=>x.grup),s=document.getElementById("gbt_s");
  if(!H.length){s.innerHTML=`<div class="fb bad">Sınıf kodu olan öğrenci yok; geri bildirim yalnızca sınıfa bağlı öğrencilere gider.</div>`;return}
  const items=H.map(x=>({ids:x._ids||[String(x.id)],g:x.grup,m:metin(x,imza)}));
  const e=a=>String(a).replace(/&/g,"&amp;").replace(/</g,"&lt;");
  s.innerHTML=`<div class="card" style="background:#fff4e0;border:2px solid #e0a030"><b>${H.length} öğrenciye gönderilsin mi?</b><div class="muted" style="margin:4px 0">Örnek mesaj (${e(ilkAd(H[0]))}):</div><div style="white-space:pre-wrap;background:#fff;border-radius:10px;padding:8px;font-size:14px">${e(items[0].m)}</div><div class="muted" style="margin:6px 0">Mesajlar kural tabanlı hazırlanır; öğrencinin önceki geri bildirimi yenisiyle değişir.</div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn gold" id="gbt_ev">Evet, gönder</button><button class="btn ghost" id="gbt_vz">Vazgeç</button></div><div id="gbt_m" class="muted" style="margin-top:6px"></div></div>`;
  document.getElementById("gbt_vz").onclick=()=>{s.innerHTML=""};
  document.getElementById("gbt_ev").onclick=()=>gonder(items,kod,document.getElementById("gbt_m"),H.length)}
 /* kendi notunu yaz + listeden öğrenci seç */
 const nt=document.createElement("div");nt.style.cssText="margin-top:14px;padding-top:10px;border-top:2px dashed #d9c9a8";
 const e2=a=>String(a).replace(/&/g,"&amp;").replace(/</g,"&lt;");
 nt.innerHTML=`<b>✍️ Kendi notunu yaz, seçtiklerine gönder</b><div class="muted" style="margin:2px 0 6px">Yazdığın not seçtiğin öğrencilerin uygulamasında görünür. İstersen <b>{ad}</b> yaz; her öğrencinin adıyla değişir.</div>
 <textarea id="gbn_t" rows="4" style="width:100%;box-sizing:border-box;border-radius:10px;border:1px solid #ccd;padding:8px;font:inherit" placeholder="Örn. {ad}, bu hafta çok güzel çalıştın; yarınki yazılıdan önce kartları bir daha gözden geçir."></textarea>
 <label style="display:flex;gap:8px;align-items:center;margin:6px 0"><input type="checkbox" id="gbn_o" style="width:auto;margin:0"> Notumun altına kişiye özel çalışma özetini de ekle</label>
 <div class="row" style="margin:6px 0;flex-wrap:wrap"><button class="btn ghost" id="gbn_h">Hepsini seç</button><button class="btn ghost" id="gbn_k">Seçimi temizle</button><span class="muted" id="gbn_n" style="align-self:center">0 seçili</span></div>
 <div style="max-height:260px;overflow:auto;border:1px solid #e3dccb;border-radius:10px;padding:4px 8px">${R.filter(x=>x.grup).map((x,i)=>`<label style="display:flex;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid #f0eadb"><input type="checkbox" class="gbn_c" data-i="${i}" style="width:auto;margin:0"> <span>${e2(x.adSoyad||x.takma||"?")}${x.sube?` <small class="muted">· ${e2(x.sube)}</small>`:""}</span></label>`).join("")||'<div class="muted" style="padding:8px">Sınıfa bağlı öğrenci yok.</div>'}</div>
 <button class="btn gold" id="gbn_g" style="margin-top:8px">✉️ Seçilenlere gönder</button><div id="gbn_m" class="muted" style="margin-top:6px"></div>`;
 kart.appendChild(nt);
 const HL=R.filter(x=>x.grup),sec=()=>[...nt.querySelectorAll(".gbn_c")],say=()=>{nt.querySelector("#gbn_n").textContent=sec().filter(c=>c.checked).length+" seçili"};
 nt.addEventListener("change",say);
 nt.querySelector("#gbn_h").onclick=()=>{sec().forEach(c=>c.checked=true);say()};nt.querySelector("#gbn_k").onclick=()=>{sec().forEach(c=>c.checked=false);say()};
 nt.querySelector("#gbn_g").onclick=()=>{const m=nt.querySelector("#gbn_m"),t=nt.querySelector("#gbn_t").value.trim(),sc=sec().filter(c=>c.checked).map(c=>HL[+c.dataset.i]);
  if(t.length<3){m.innerHTML=`<div class="fb bad">Önce notunu yaz.</div>`;return}
  if(!sc.length){m.innerHTML=`<div class="fb bad">Listeden en az bir öğrenci seç.</div>`;return}
  const ek=nt.querySelector("#gbn_o").checked;
  const items=sc.map(x=>({ids:x._ids||[String(x.id)],g:x.grup,m:t.replace(/\{ad\}/gi,ilkAd(x))+(ek?"\n\n"+metin(x,imza):"\n— "+imza)}));
  gonder(items,kod,m,sc.length)}}
async function gonder(items,kod,m,n){m.textContent="Gönderiliyor…";const e=a=>String(a).replace(/&/g,"&amp;").replace(/</g,"&lt;");
 try{const c=CFG();const r=await fetch(c.endpoint,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({islem:"gbgonder",u:_pu,kod:kod,as:_pas||"",items})});
  const v=await r.json();
  if(v&&v.ok)m.innerHTML=`<div class="fb ok">✔ ${n} öğrenci için geri bildirim kaydedildi. Öğrenciler uygulamayı açınca görecek.</div>`;
  else m.innerHTML=`<div class="fb bad">${e((v&&v.hata)||"Gönderilemedi.")}${v&&v.hata?"":" (Sunucu güncel olmayabilir.)"}</div>`}
 catch(er){m.innerHTML=`<div class="fb bad">Gönderilemedi. Sunucu kodunun (Apps Script) yeni sürümü yayınlanmış olmalı.</div>`}}
const _p=window.ogretmenPanel;
try{ogretmenPanel=function(rows,kod,sube){_p.apply(this,arguments);try{kur(rows,kod,sube||"")}catch(e){console.error(e)}}}catch(e){}
})();
