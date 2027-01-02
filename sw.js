const V="md-v136";
const FILES=["app.js", "erisim.js", "yaz2veri.js", "yazili2.js", "apple-touch-icon.png", "arena.js", "arena2.js", "ayar.js", "data1.js", "data10.js", "data11.js", "data2.js", "data3.js", "data4.js", "data5.js", "data6.js", "data7.js", "data8.js", "data9.js", "games2.js", "games3.js", "gorsel.js", "gorsel2.js", "gorus.js", "icon.png", "icon192.png","icon512.png", "imza.png", "index.html", "konu.js", "konu2.js", "konu3.js", "maarif2.js", "paylas.js","sira.js","rapor.js","qr.js","odev.js", "dkatalog.js","odperf.js", "ekcal.js", "mektep.js", "panelsade.js", "gbgonder.js", "gb.js", "devam.js", "tamam.js", "paket.js","tekrar.js","gunsoru.js","beceri.js","park.js", "park2.js", "rehber.js", "sade.js", "tel.js", "tema2.js", "yapici.js", "yarisma.js", "yol.js", "yonerge.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(["./"].concat(FILES))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||caches.match("./"))));
});
