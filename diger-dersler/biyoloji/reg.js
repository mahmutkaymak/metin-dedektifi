"use strict";
const REG=(g,n,saat,d)=>{(DATA[g]=DATA[g]||{u:[]}).u.push({n,saat,d});DATA[g].u.sort((a,b)=>a.n-b.n)};
const CH=(t,c)=>`<b style="color:${c||"var(--su)"}">${t}</b>`;
const DENEME_NOT="Değerler ve oranlar kısaltılmış örnek bilgidir.";
const TR_ISO=["TUR"];
