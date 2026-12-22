"use strict";
/* LGS İnkılap Tarihi görselleri (harita sarmalayıcıları) */
const IP=(lat,lon,t,c,sd)=>({lat,lon,t,c,sd});
function Vkongre(){return Vmap({v:"tr",city:["Ankara","İstanbul","İzmir"],pins:[IP(41.29,36.33,"Samsun","var(--isaret)"),IP(40.65,35.83,"Amasya","var(--su)","l"),IP(39.9,41.27,"Erzurum","var(--yes)"),IP(39.75,37.02,"Sivas","var(--gun,#D9822B)")],lines:[{p:[[36.33,41.29],[35.83,40.65],[41.27,39.9],[37.02,39.75],[32.86,39.93]],c:"var(--isaret)",w:2.4,d:"6 4",ar:"okr"}]})}
function Vcepheler(){return Vmap({v:"tr",pins:[IP(37.07,37.38,"Güney (Antep)","var(--isaret)","l"),IP(40.9,41.3,"Doğu (Sarıkamış)","var(--su)"),IP(39.6,31.0,"Batı","var(--yes)","l")],city:["Ankara","İzmir"]})}
function Vbati(){return Vmap({v:"tr",city:["Ankara","İzmir","İstanbul"],pins:[IP(39.58,32.15,"Sakarya","var(--isaret)"),IP(38.75,30.54,"Afyon","var(--su)"),IP(38.42,27.14,"İzmir","var(--yes)","l")],lines:[{p:[[30.54,38.75],[28.5,38.6],[27.14,38.42]],c:"var(--isaret)",w:2.6,d:"6 4",ar:"okr"}]})}
function Vmondros(){return Vmap({v:"tr",pins:[IP(38.42,27.14,"İzmir","var(--isaret)"),IP(36.8,34.64,"Adana","var(--su)"),IP(37.07,37.9,"Antep","var(--gun,#D9822B)"),IP(41.01,28.97,"İstanbul: İtilaf","var(--yes)")]})}
function Vlozan(){return Vmap({v:"tr",city:["Ankara","İstanbul"],pins:[IP(41.3,27.2,"Doğu Trakya","var(--yes)"),IP(36.2,36.16,"Hatay (1939)","var(--soluk)"),IP(36.7,31.0,"Antalya","var(--su)")]})}
function Vbalkan(){return Vmap({v:"rum",pins:[IP(41.0,28.9,"Türkiye","var(--isaret)"),IP(37.98,23.73,"Yunanistan","var(--su)","l"),IP(42.7,23.3,"Bulgaristan","var(--yes)"),IP(44.8,20.46,"Yugoslavya","var(--soluk)","l")]})}
function Vbogaz(){return Vmap({v:"tr",pins:[IP(41.1,29.05,"İstanbul Boğazı","var(--isaret)"),IP(40.2,26.6,"Çanakkale Boğazı","var(--su)")]})}
const Q=(q,o,w,not,v)=>{const r={q,o,w};if(not)r.not=`<div class="par">${not}</div>`;if(v)r.v=v;return r};
