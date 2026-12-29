"use strict";
/* Ortak bulmaca motoru: çapraz bulmaca, kelime avı, harf karışık, adam asmaca, eksik harf.
   Kullanım: PZ.cfg({al:"abc…",lang:"en"|"tr",say:fn}) ; sonra durak adımlarında {t:"capraz|avla|harf|adam|eksik", id, w:[{e:"WORD",t:"ipucu"}]} */
(function(){
const PZ=window.PZ={C:{al:"ABCDEFGHIJKLMNOPQRSTUVWXYZ",lang:"en",say:null},cache:{}};
PZ.cfg=o=>Object.assign(PZ.C,o);
const up=s=>s.toLocaleUpperCase(PZ.C.lang==="tr"?"tr":"en");
function rng(seed){let a=0;for(const c of String(seed))a=(a*31+c.charCodeAt(0))>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
PZ.rng=rng;
const css=document.createElement("style");css.id="pz-css";
css.textContent=`
.pzg{display:grid;gap:2px;justify-content:center;margin:10px auto;user-select:none;touch-action:manipulation}
.pzc{width:var(--cw,30px);height:var(--cw,30px);position:relative;display:flex;align-items:center;justify-content:center;border-radius:5px;font-weight:700;font-size:calc(var(--cw,30px)*.5);color:var(--murekkep)}
.pzc.x{background:transparent}
.pzc.l{background:var(--kart);border:1.5px solid var(--cizgi)}
.pzc.l input{width:100%;height:100%;border:0;background:transparent;text-align:center;font:inherit;color:inherit;text-transform:uppercase;padding:0;border-radius:5px;outline:none}
.pzc.l input:focus{background:color-mix(in srgb,var(--gun) 35%,var(--kart));box-shadow:0 0 0 2px var(--gun)}
.pzc .no{position:absolute;top:0;left:2px;font-size:9px;font-weight:600;color:var(--soluk);pointer-events:none;line-height:1}
.pzc.ok{background:color-mix(in srgb,var(--dogru) 24%,var(--kart));border-color:var(--dogru)}
.pzc.no2{background:color-mix(in srgb,var(--yanlis) 20%,var(--kart));border-color:var(--yanlis)}
.pzc.rv{color:var(--dogru);opacity:.85}
.pzl{display:grid;gap:6px;margin:8px 0}
.pzl .it{border:1.5px solid var(--cizgi);border-radius:10px;padding:7px 10px;background:var(--kart);font-size:14px;line-height:1.35}
.pzl .it b{color:var(--su);margin-right:4px}.pzl .it.bit{border-color:var(--dogru);background:color-mix(in srgb,var(--dogru) 14%,var(--kart))}
.pzl .it.bit span.cz{text-decoration:line-through;opacity:.6}
.pzh{font-weight:800;font-size:12px;letter-spacing:.08em;color:var(--soluk);margin:12px 0 4px}
.pza{display:grid;gap:0;justify-content:center;margin:10px auto;user-select:none;touch-action:manipulation}
.pza button{width:var(--cw,30px);height:var(--cw,30px);border:0;border-radius:6px;background:transparent;font-weight:700;font-size:calc(var(--cw,30px)*.5);color:var(--murekkep);padding:0;margin:1px}
.pza button.sel{background:var(--gun);color:#10303B}
.pza button.f0{background:color-mix(in srgb,#2A7F9E 38%,transparent)}.pza button.f1{background:color-mix(in srgb,#D8452B 32%,transparent)}.pza button.f2{background:color-mix(in srgb,#4E8F5C 40%,transparent)}.pza button.f3{background:color-mix(in srgb,#8E6BBF 38%,transparent)}.pza button.f4{background:color-mix(in srgb,#D9822B 38%,transparent)}.pza button.f5{background:color-mix(in srgb,#2B8A8A 38%,transparent)}.pza button.f6{background:color-mix(in srgb,#B8892A 40%,transparent)}.pza button.f7{background:color-mix(in srgb,#C0507A 34%,transparent)}
.pzt{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:10px 0}
.pzt button,.pzt .s{min-width:40px;height:46px;border-radius:10px;border:1.5px solid var(--murekkep);background:var(--kart);font-weight:800;font-size:20px;color:var(--murekkep);padding:0 6px;box-shadow:2px 2px 0 var(--izo)}
.pzt .s{border-style:dashed;box-shadow:none;display:flex;align-items:center;justify-content:center;background:transparent}
.pzt .s.dolu{border-style:solid;background:color-mix(in srgb,var(--su) 16%,var(--kart))}
.pzt button:disabled{opacity:.25;box-shadow:none}
.pzk{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin:8px 0}
.pzk button{min-width:36px;height:42px;border-radius:9px;border:1.5px solid var(--cizgi);background:var(--kart);font-weight:700;font-size:16px;color:var(--murekkep);padding:0 4px}
.pzk button.d{background:color-mix(in srgb,var(--dogru) 25%,var(--kart));border-color:var(--dogru)}.pzk button.y{background:color-mix(in srgb,var(--yanlis) 22%,var(--kart));border-color:var(--yanlis);opacity:.6}
.pzw{text-align:center;font-weight:800;font-size:26px;letter-spacing:.18em;margin:8px 0;word-break:break-all}
.pzcl{background:color-mix(in srgb,var(--gun) 24%,var(--kart));border:1.5px dashed var(--gun);border-radius:12px;padding:9px 12px;margin:8px 0;font-size:15px;text-align:center}
.pzsal{animation:pzs .35s}@keyframes pzs{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.pzeks{display:grid;gap:9px;margin:8px 0}.pzeks .r{border:1.5px solid var(--cizgi);border-radius:12px;padding:8px 10px;background:var(--kart)}
.pzeks .bx{display:flex;gap:3px;flex-wrap:nowrap;margin-top:6px}
.pzeks .bx span,.pzeks .bx input{flex:1 1 0;min-width:0;max-width:32px;height:38px;border-radius:7px;border:1.5px solid var(--cizgi);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;text-align:center;background:var(--kart);color:var(--murekkep);padding:0;text-transform:uppercase}
.pzeks .bx input{border-color:var(--su);background:color-mix(in srgb,var(--gun) 16%,var(--kart))}
.pzeks .bx input.ok{border-color:var(--dogru);background:color-mix(in srgb,var(--dogru) 22%,var(--kart))}.pzeks .bx input.no2{border-color:var(--yanlis);background:color-mix(in srgb,var(--yanlis) 18%,var(--kart))}
.pzsp{border:0;background:transparent;font-size:16px;padding:0 4px;vertical-align:middle}
`;
document.head.appendChild(css);
const sayB=w=>PZ.C.say?` <button class="pzsp" data-say="${w}" aria-label="Dinle">🔊</button>`:"";
const bindSay=()=>{E.querySelectorAll("[data-say]").forEach(b=>b.onclick=ev=>{ev.stopPropagation();PZ.C.say(b.dataset.say)})};
const cwOf=(cols,max)=>Math.max(17,Math.min(max||34,Math.floor((Math.min(window.innerWidth,520)-44)/cols)));

/* ---------- çapraz bulmaca yerleşimi (deterministik) ---------- */
function layout(words){
 const N=27,g=Array.from({length:N},()=>Array(N).fill("")),dd=Array.from({length:N},()=>Array(N).fill(""));
 const placed=[];
 const test=(w,r,c,dr,dc,dch)=>{const L=w.length,er=r+dr*L,ec=c+dc*L;
  if(r<0||c<0||r+dr*(L-1)>=N||c+dc*(L-1)>=N)return -1;
  const pr=r-dr,pc=c-dc;if(pr>=0&&pc>=0&&g[pr][pc])return -1;
  if(er<N&&ec<N&&g[er][ec])return -1;
  let cr=0;
  for(let i=0;i<L;i++){const rr=r+dr*i,cc=c+dc*i,ch=g[rr][cc];
   if(ch){if(ch!==w[i]||dd[rr][cc].includes(dch))return -1;cr++}
   else{const ar=rr+dc,ac=cc+dr,br=rr-dc,bc=cc-dr;
    if((ar<N&&ac<N&&g[ar][ac])||(br>=0&&bc>=0&&g[br][bc]))return -1}}
  return cr};
 const put=(x,r,c,dir)=>{const dr=dir==="D"?1:0,dc=dir==="A"?1:0;
  for(let i=0;i<x.e.length;i++){g[r+dr*i][c+dc*i]=x.e[i];dd[r+dr*i][c+dc*i]+=dir}
  placed.push({...x,r,c,dir})};
 const ws=words.slice().sort((a,b)=>b.e.length-a.e.length);
 if(!ws.length)return{rows:0,cols:0,words:[],cells:[]};
 put(ws[0],Math.floor(N/2),Math.floor((N-ws[0].e.length)/2),"A");
 for(let k=1;k<ws.length;k++){const x=ws[k];let best=null;
  for(const p of placed)for(const dir of ["A","D"]){if(dir===p.dir)continue;
   const dr=dir==="D"?1:0,dc=dir==="A"?1:0;
   for(let i=0;i<p.e.length;i++){const pr=p.r+(p.dir==="D"?i:0),pc=p.c+(p.dir==="A"?i:0);
    for(let j=0;j<x.e.length;j++){if(x.e[j]!==p.e[i])continue;
     const r=pr-dr*j,c=pc-dc*j,s=test(x.e,r,c,dr,dc,dir);
     if(s>0&&(!best||s>best.s))best={s,r,c,dir}}}}
  if(best)put(x,best.r,best.c,best.dir)}
 let r0=N,r1=0,c0=N,c1=0;
 placed.forEach(p=>{const dr=p.dir==="D"?1:0,dc=p.dir==="A"?1:0;r0=Math.min(r0,p.r);c0=Math.min(c0,p.c);r1=Math.max(r1,p.r+dr*(p.e.length-1));c1=Math.max(c1,p.c+dc*(p.e.length-1))});
 const rows=r1-r0+1,cols=c1-c0+1,cells=Array.from({length:rows},(_,i)=>Array.from({length:cols},(_,j)=>g[r0+i][c0+j]));
 const ws2=placed.map(p=>({...p,r:p.r-r0,c:p.c-c0})).sort((a,b)=>a.r-b.r||a.c-b.c);
 let no=0;const starts={};
 ws2.forEach(p=>{const key=p.r+","+p.c;if(!starts[key])starts[key]=++no;p.n=starts[key]});
 return{rows,cols,words:ws2,cells,starts}}
const lay=st=>PZ.cache["c"+st.id]||(PZ.cache["c"+st.id]=layout(st.w.slice(0,9)));

/* ---------- kelime avı yerleşimi ---------- */
function avlaLay(st){const key="a"+st.id;if(PZ.cache[key])return PZ.cache[key];
 const R=rng(st.id),ws=st.w.slice(0,9).slice().sort((a,b)=>b.e.length-a.e.length);
 const size=Math.max(9,Math.min(12,Math.max(...ws.map(w=>w.e.length))));
 const g=Array.from({length:size},()=>Array(size).fill(""));
 const dirs=[[0,1],[1,0],[1,1],[-1,1]],pl=[];
 for(const w of ws){let ok=false;
  for(let t=0;t<300&&!ok;t++){const [dr,dc]=dirs[Math.floor(R()*dirs.length)],L=w.e.length;
   const r=Math.floor(R()*size),c=Math.floor(R()*size),er=r+dr*(L-1),ec=c+dc*(L-1);
   if(er<0||ec<0||er>=size||ec>=size)continue;
   let fit=true;for(let i=0;i<L;i++){const ch=g[r+dr*i][c+dc*i];if(ch&&ch!==w.e[i]){fit=false;break}}
   if(!fit)continue;
   for(let i=0;i<L;i++)g[r+dr*i][c+dc*i]=w.e[i];
   pl.push({...w,r,c,dr,dc,L});ok=true}}
 const al=PZ.C.al;
 for(let i=0;i<size;i++)for(let j=0;j<size;j++)if(!g[i][j])g[i][j]=al[Math.floor(R()*al.length)];
 return PZ.cache[key]={size,g,words:pl}}

PZ.max=st=>({capraz:()=>lay(st).words.length,avla:()=>avlaLay(st).words.length,harf:()=>st.w.length,adam:()=>st.w.length,eksik:()=>st.w.length})[st.t]();

const done=(cb,p,ilr)=>{const b=$("#ilr");if(b){b.onclick=()=>cb(p);b.scrollIntoView({block:"nearest"})}};

/* ---------- ÇAPRAZ BULMACA ---------- */
function caprazRun(d,st,cb){yukari();const L=lay(st),cw=cwOf(L.cols,36);
 const cellW=Array.from({length:L.rows},()=>Array.from({length:L.cols},()=>[]));
 L.words.forEach((w,wi)=>{for(let i=0;i<w.e.length;i++){const r=w.r+(w.dir==="D"?i:0),c=w.c+(w.dir==="A"?i:0);cellW[r][c].push(wi)}});
 let cd="A";
 const grid=`<div class="pzg" style="grid-template-columns:repeat(${L.cols},var(--cw));--cw:${cw}px">${L.cells.map((row,r)=>row.map((ch,c)=>ch?`<div class="pzc l">${L.starts[r+","+c]?`<span class="no">${L.starts[r+","+c]}</span>`:""}<input maxlength="1" autocomplete="off" autocapitalize="characters" spellcheck="false" data-r="${r}" data-c="${c}"></div>`:`<div class="pzc x"></div>`).join("")).join("")}</div>`;
 const cl=dir=>L.words.filter(w=>w.dir===dir).map(w=>`<div class="it"><b>${w.n}.</b>${w.t} <span class="soluk">(${w.e.length} harf)</span></div>`).join("");
 E.innerHTML=hdr(d,st.g,st.alt)+`<section class="kart">${grid}<div class="pzh">→ SOLDAN SAĞA</div><div class="pzl">${cl("A")}</div><div class="pzh">↓ YUKARIDAN AŞAĞIYA</div><div class="pzl">${cl("D")}</div><div id="geb"></div><div class="altb"><button class="btn ana" id="kt">Kontrol et</button></div></section>`;
 geriBagla(d);
 const inp=(r,c)=>E.querySelector(`input[data-r="${r}"][data-c="${c}"]`);
 const step=(r,c,dir,k)=>dir==="A"?inp(r,c+k):inp(r+k,c);
 E.querySelectorAll(".pzc.l input").forEach(i=>{
  i.onfocus=()=>{const r=+i.dataset.r,c=+i.dataset.c,ws=cellW[r][c].map(x=>L.words[x].dir);if(!ws.includes(cd))cd=ws[0];i.select()};
  i.onclick=()=>{const r=+i.dataset.r,c=+i.dataset.c,ws=cellW[r][c].map(x=>L.words[x].dir);if(ws.length>1&&document.activeElement===i&&i.dataset.t){cd=cd==="A"?"D":"A"}i.dataset.t="1"};
  i.oninput=()=>{const r=+i.dataset.r,c=+i.dataset.c;let v=up(i.value.replace(/[^\p{L}]/gu,"")).slice(-1);i.value=v;if(v){const n=step(r,c,cd,1);if(n)n.focus()}};
  i.onkeydown=ev=>{const r=+i.dataset.r,c=+i.dataset.c;if(ev.key==="Backspace"&&!i.value){const n=step(r,c,cd,-1);if(n){n.focus();n.value=""}}
   const mv={ArrowRight:[0,1],ArrowLeft:[0,-1],ArrowDown:[1,0],ArrowUp:[-1,0]}[ev.key];if(mv){const n=inp(r+mv[0],c+mv[1]);if(n){ev.preventDefault();n.focus()}}}});
 $("#kt").onclick=()=>{let pt=0;const bad=new Set();
  L.words.forEach(w=>{let ok=true;for(let i=0;i<w.e.length;i++){const r=w.r+(w.dir==="D"?i:0),c=w.c+(w.dir==="A"?i:0);if(up(inp(r,c).value)!==w.e[i])ok=false}
   if(ok)pt++;else for(let i=0;i<w.e.length;i++){bad.add((w.r+(w.dir==="D"?i:0))+","+(w.c+(w.dir==="A"?i:0)))}});
  E.querySelectorAll(".pzc.l input").forEach(i=>{const r=+i.dataset.r,c=+i.dataset.c,box=i.parentNode,right=up(i.value)===L.cells[r][c];
   i.disabled=true;if(right&&!bad.has(r+","+c))box.classList.add("ok");else if(right)box.classList.add("ok");else{box.classList.add("no2");if(!i.value||!right){i.value=L.cells[r][c];box.classList.add("rv")}}});
  $("#geb").innerHTML=geb(pt===L.words.length,`${pt}/${L.words.length} sözcük doğru.`,pt===L.words.length?"Bulmacayı tamamladın.":"Kırmızı kutularda doğru harfler gösterildi.")+L.words.map(w=>`<span class="soluk" style="font-size:13px">${w.e.toLowerCase()}${sayB(w.e.toLowerCase())} · </span>`).join("")+`<button class="btn ana" id="ilr" style="margin-top:10px">Devam</button>`;
  $("#kt").parentNode.remove();bindSay();done(cb,pt)};
 const f=E.querySelector(".pzc.l input");if(f&&innerWidth>700)f.focus()}

/* ---------- KELİME AVI ---------- */
function avlaRun(d,st,cb){yukari();const A=avlaLay(st),cw=cwOf(A.size,34);let first=null,bulundu=new Set(),sel=[];
 const cellHTML=A.g.map((row,r)=>row.map((ch,c)=>`<button data-r="${r}" data-c="${c}">${ch}</button>`).join("")).join("");
 const lst=()=>A.words.map((w,i)=>`<div class="it ${bulundu.has(i)?"bit":""}"><b>${bulundu.has(i)?"✓":(i+1)+"."}</b>${bulundu.has(i)?`<b style="color:var(--dogru)">${w.e.toLowerCase()}</b> · `:""}<span class="${bulundu.has(i)?"cz":""}">${w.t}</span> <span class="soluk">(${w.e.length} harf)</span></div>`).join("");
 E.innerHTML=hdr(d,st.g,st.alt)+`<section class="kart"><div class="not">Izgarada saklı sözcükleri bul: <b>önce ilk harfe, sonra son harfe</b> dokun. Sözcükler yatay, dikey veya çapraz olabilir.</div><div class="pza" style="grid-template-columns:repeat(${A.size},var(--cw));--cw:${cw}px">${cellHTML}</div><div class="pzh">BULUNACAK SÖZCÜKLER (ipucu)</div><div class="pzl" id="pl">${lst()}</div><div id="geb"></div><div class="altb"><span class="soluk mono" id="say">0/${A.words.length}</span><button class="btn ana" id="kt">Bitir</button></div></section>`;
 geriBagla(d);
 const btn=(r,c)=>E.querySelector(`.pza button[data-r="${r}"][data-c="${c}"]`);
 const bitir=()=>{const pt=bulundu.size;E.querySelectorAll(".pza button").forEach(b=>b.disabled=true);
  A.words.forEach((w,i)=>{if(!bulundu.has(i)){for(let k=0;k<w.L;k++)btn(w.r+w.dr*k,w.c+w.dc*k).style.outline="2px dashed var(--yanlis)"}});
  $("#geb").innerHTML=geb(pt===A.words.length,`${pt}/${A.words.length} sözcük bulundu.`,pt===A.words.length?"Hepsini buldun.":"Bulamadıkların kesik çizgiyle gösterildi: "+A.words.filter((w,i)=>!bulundu.has(i)).map(w=>w.e.toLowerCase()).join(", ")+".")+`<button class="btn ana" id="ilr" style="margin-top:10px">Devam</button>`;
  $("#kt").parentNode.remove();done(cb,pt)};
 E.querySelectorAll(".pza button").forEach(b=>b.onclick=()=>{const r=+b.dataset.r,c=+b.dataset.c;
  if(!first){first=[r,c];b.classList.add("sel");return}
  const [r0,c0]=first;E.querySelectorAll(".pza button.sel").forEach(x=>x.classList.remove("sel"));first=null;
  const dr=Math.sign(r-r0),dc=Math.sign(c-c0),n=Math.max(Math.abs(r-r0),Math.abs(c-c0))+1;
  if(n<2||!(r===r0||c===c0||Math.abs(r-r0)===Math.abs(c-c0))){b.classList.add("pzsal");setTimeout(()=>b.classList.remove("pzsal"),400);return}
  let s="";for(let k=0;k<n;k++)s+=A.g[r0+dr*k][c0+dc*k];
  const wi=A.words.findIndex((w,i)=>!bulundu.has(i)&&(w.e===s||w.e===[...s].reverse().join("")));
  if(wi<0){b.classList.add("pzsal");setTimeout(()=>b.classList.remove("pzsal"),400);return}
  bulundu.add(wi);for(let k=0;k<n;k++)btn(r0+dr*k,c0+dc*k).classList.add("f"+(wi%8));
  $("#pl").innerHTML=lst();$("#say").textContent=bulundu.size+"/"+A.words.length;if(PZ.C.say)PZ.C.say(A.words[wi].e.toLowerCase());
  if(bulundu.size===A.words.length)bitir()});
 $("#kt").onclick=bitir}

/* ---------- HARF KARIŞIK ---------- */
function harfRun(d,st,cb){let n=0,pt=0;const W=st.w,R=rng("h"+st.id);
 const scr=e=>{let a=[...e],t=0;do{for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}t++}while(a.join("")===e&&t<20);return a};
 const sor=()=>{yukari();const w=W[n],e=w.e,tl=scr(e);let cur=[],used=new Set(),hint=0,bitti=false;
  const ciz=()=>{$("#sl").innerHTML=[...e].map((_,i)=>`<div class="s ${cur[i]!==undefined?"dolu":""}">${cur[i]!==undefined?tl[cur[i]]:""}</div>`).join("");
   $("#tl").innerHTML=tl.map((ch,i)=>`<button data-i="${i}" ${used.has(i)?"disabled":""}>${ch}</button>`).join("");
   $("#tl").querySelectorAll("button").forEach(b=>b.onclick=()=>{if(bitti)return;const i=+b.dataset.i;cur.push(i);used.add(i);ciz();if(cur.length===e.length)kontrol()})};
  const kontrol=()=>{const s=cur.map(i=>tl[i]).join("");
   if(s===e){bitti=true;if(!hint)pt++;$("#geb").innerHTML=geb(true,"Doğru: "+e.toLowerCase()+sayB(e.toLowerCase()),hint?"İpucu kullandığın için puan yok.":"")+`<button class="btn ana" id="ilr" style="margin-top:10px">${n+1<W.length?"Sonraki":"Devam"}</button>`;bindSay();if(PZ.C.say)PZ.C.say(e.toLowerCase());$("#tl").style.display="none";$("#ac").style.display="none";$("#ilr").onclick=()=>{n++;n<W.length?sor():cb(pt)};$("#ilr").scrollIntoView({block:"nearest"})}
   else{const sl=$("#sl");sl.classList.add("pzsal");setTimeout(()=>{sl.classList.remove("pzsal");cur=[];used=new Set();ciz()},450)}};
  E.innerHTML=hdr(d,st.g,st.alt)+`<section class="kart"><div class="sat"><span class="soluk mono">SÖZCÜK ${n+1}/${W.length}</span>${dots(W.length,n)}</div><div class="pzcl">Harfleri doğru sıraya diz: <b>${w.t}</b> <span class="soluk">(${e.length} harf)</span></div><div class="pzt" id="sl"></div><div class="pzt" id="tl"></div><div id="geb"></div><div class="altb" id="ac"><button class="btn" id="gr">⌫ Geri al</button><button class="btn" id="ip">💡 İpucu</button><button class="btn" id="gc">Geç</button></div></section>`;
  geriBagla(d);ciz();
  $("#gr").onclick=()=>{if(bitti||!cur.length)return;used.delete(cur.pop());ciz()};
  $("#ip").onclick=()=>{if(bitti)return;hint++;cur=[];used=new Set();const k=Math.min(hint,e.length-1);for(let q=0;q<k;q++){const i=tl.findIndex((c,ix)=>c===e[q]&&!used.has(ix));cur.push(i);used.add(i)}ciz()};
  $("#gc").onclick=()=>{if(bitti)return;bitti=true;$("#sl").innerHTML=[...e].map(c=>`<div class="s dolu">${c}</div>`).join("");$("#tl").style.display="none";$("#ac").style.display="none";$("#geb").innerHTML=geb(false,"Doğrusu: "+e.toLowerCase()+sayB(e.toLowerCase()),"")+`<button class="btn ana" id="ilr" style="margin-top:10px">${n+1<W.length?"Sonraki":"Devam"}</button>`;bindSay();$("#ilr").onclick=()=>{n++;n<W.length?sor():cb(pt)}}};
 sor()}

/* ---------- ADAM ASMACA ---------- */
function adamSVG(k){const p=[
 `<line x1="14" y1="130" x2="86" y2="130" stroke="var(--murekkep)" stroke-width="4"/><line x1="30" y1="130" x2="30" y2="14" stroke="var(--murekkep)" stroke-width="4"/><line x1="30" y1="14" x2="82" y2="14" stroke="var(--murekkep)" stroke-width="4"/><line x1="82" y1="14" x2="82" y2="30" stroke="var(--soluk)" stroke-width="3"/>`,
 `<circle cx="82" cy="40" r="10" fill="none" stroke="var(--isaret)" stroke-width="3.5"/>`,
 `<line x1="82" y1="50" x2="82" y2="86" stroke="var(--isaret)" stroke-width="3.5"/>`,
 `<line x1="82" y1="58" x2="66" y2="76" stroke="var(--isaret)" stroke-width="3.5"/>`,
 `<line x1="82" y1="58" x2="98" y2="76" stroke="var(--isaret)" stroke-width="3.5"/>`,
 `<line x1="82" y1="86" x2="68" y2="112" stroke="var(--isaret)" stroke-width="3.5"/>`,
 `<line x1="82" y1="86" x2="96" y2="112" stroke="var(--isaret)" stroke-width="3.5"/>`];
 return`<svg viewBox="0 0 120 140" width="110" height="128" style="display:block;margin:0 auto">${p.slice(0,k+1).join("")}</svg>`}
function adamRun(d,st,cb){let n=0,pt=0;const W=st.w,al=[...PZ.C.al];
 const sor=()=>{yukari();const w=W[n],e=w.e;let hata=0,bulunan=new Set(),bitti=false;
  const ciz=()=>{$("#sv").innerHTML=adamSVG(hata);$("#kl").textContent=[...e].map(c=>bulunan.has(c)||bitti&&hata>=6?c:"_").join(" ");$("#ca").textContent="Kalan hak: "+(6-hata)};
  E.innerHTML=hdr(d,st.g,st.alt)+`<section class="kart"><div class="sat"><span class="soluk mono">SÖZCÜK ${n+1}/${W.length}</span>${dots(W.length,n)}</div><div class="pzcl">İpucu: <b>${w.t}</b> <span class="soluk">(${e.length} harf)</span></div><div id="sv"></div><div class="pzw" id="kl"></div><div class="soluk" id="ca" style="text-align:center"></div><div class="pzk" id="kb">${al.map(c=>`<button data-c="${c}">${c}</button>`).join("")}</div><div id="geb"></div></section>`;
  geriBagla(d);ciz();
  const son=ok=>{bitti=true;if(ok)pt++;E.querySelectorAll("#kb button").forEach(b=>b.disabled=true);$("#kl").textContent=[...e].join(" ");
   $("#geb").innerHTML=geb(ok,ok?"Kurtardın: "+e.toLowerCase()+sayB(e.toLowerCase()):"Doğrusu: "+e.toLowerCase()+sayB(e.toLowerCase()),"")+`<button class="btn ana" id="ilr" style="margin-top:10px">${n+1<W.length?"Sonraki":"Devam"}</button>`;bindSay();if(ok&&PZ.C.say)PZ.C.say(e.toLowerCase());$("#ilr").onclick=()=>{n++;n<W.length?sor():cb(pt)};$("#ilr").scrollIntoView({block:"nearest"})};
  E.querySelectorAll("#kb button").forEach(b=>b.onclick=()=>{if(bitti)return;const c=b.dataset.c;b.disabled=true;
   if(e.includes(c)){bulunan.add(c);b.classList.add("d");ciz();if([...e].every(x=>bulunan.has(x)))son(true)}
   else{b.classList.add("y");hata++;ciz();if(hata>=6)son(false)}})};
 sor()}

/* ---------- EKSİK HARF ---------- */
function eksikRun(d,st,cb){yukari();const W=st.w,R=rng("e"+st.id);
 const mask=W.map(w=>{const L=w.e.length,k=Math.max(2,Math.round(L*.4)),idx=[...Array(L).keys()].filter(i=>i>0||L<4);const s=new Set();while(s.size<Math.min(k,idx.length)){s.add(idx[Math.floor(R()*idx.length)])}return s});
 E.innerHTML=hdr(d,st.g,st.alt)+`<section class="kart"><div class="not">Boş kutulara eksik harfleri yaz. İpucu olarak anlamı verilmiştir.</div><div class="pzeks">${W.map((w,i)=>`<div class="r"><div><b>${i+1}.</b> ${w.t}</div><div class="bx">${[...w.e].map((c,j)=>mask[i].has(j)?`<input maxlength="1" autocomplete="off" autocapitalize="characters" spellcheck="false" data-i="${i}" data-j="${j}">`:`<span>${c}</span>`).join("")}</div></div>`).join("")}</div><div id="geb"></div><div class="altb"><button class="btn ana" id="kt">Kontrol et</button></div></section>`;
 geriBagla(d);
 const ins=[...E.querySelectorAll(".bx input")];
 ins.forEach((x,k)=>{x.oninput=()=>{x.value=up(x.value.replace(/[^\p{L}]/gu,"")).slice(-1);if(x.value&&ins[k+1])ins[k+1].focus()};x.onkeydown=ev=>{if(ev.key==="Backspace"&&!x.value&&ins[k-1])ins[k-1].focus()}});
 $("#kt").onclick=()=>{let pt=0;W.forEach((w,i)=>{let ok=true;ins.filter(x=>+x.dataset.i===i).forEach(x=>{const r=up(x.value)===w.e[+x.dataset.j];if(!r)ok=false;x.classList.add(r?"ok":"no2");if(!r)x.value=w.e[+x.dataset.j];x.disabled=true});if(ok)pt++});
  $("#geb").innerHTML=geb(pt===W.length,`${pt}/${W.length} sözcük doğru.`,"Hatalı kutulara doğru harfler yazıldı.")+W.map(w=>`<span class="soluk" style="font-size:13px">${w.e.toLowerCase()}${sayB(w.e.toLowerCase())} · </span>`).join("")+`<button class="btn ana" id="ilr" style="margin-top:10px">Devam</button>`;
  $("#kt").parentNode.remove();bindSay();done(cb,pt)}}

Object.assign(RUN,{capraz:caprazRun,avla:avlaRun,harf:harfRun,adam:adamRun,eksik:eksikRun});
Object.assign(GTIP,{
 capraz:["İpuçlarına bakarak çapraz bulmacayı doldurursun.","Bir kutuya dokun, harfi yaz; imleç ilerler. Aynı kutuya tekrar dokunursan yön değişir. Bitince Kontrol et’e bas."],
 avla:["Izgarada saklı sözcükleri bulursun.","Sözcüğün ilk harfine, sonra son harfine dokun. Yatay, dikey ve çapraz olabilir."],
 harf:["Karışık harflerden sözcüğü kurarsın.","Harflere sırayla dokun. Takılırsan İpucu ya da Geri al kullan; ipucu puanı düşürür."],
 adam:["Harf tahmin ederek sözcüğü bulursun.","Harflere dokun. 6 yanlışta adam asılır; doğru bildikçe sözcük açılır."],
 eksik:["Sözcüklerdeki eksik harfleri tamamlarsın.","Boş kutulara harf yaz. Anlamı ipucu olarak verilmiştir."]});
})();
