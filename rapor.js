"use strict";
/* ===== ÖĞRETMEN RAPORU: Excel (.xlsx), Word (.docx), PDF (yazdır) — kütüphanesiz, tarayıcıda üretilir ===== */
const RAPOR=(function(){
 const enc=new TextEncoder();
 /* --- minimal ZIP (sıkıştırmasız) --- */
 const CT=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
 const crc=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CT[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
 function zip(files){
  const parts=[],cen=[];let off=0;
  const u16=v=>[v&255,(v>>8)&255],u32=v=>[v&255,(v>>8)&255,(v>>16)&255,(v>>>24)&255];
  files.forEach(([ad,ic])=>{
   const nb=enc.encode(ad),db=typeof ic==="string"?enc.encode(ic):ic,c=crc(db);
   const lh=new Uint8Array([0x50,0x4b,3,4,20,0,0,8,0,0,0,0,0x21,0,...u32(c),...u32(db.length),...u32(db.length),...u16(nb.length),0,0]);
   parts.push(lh,nb,db);
   cen.push(new Uint8Array([0x50,0x4b,1,2,20,0,20,0,0,8,0,0,0,0,0x21,0,...u32(c),...u32(db.length),...u32(db.length),...u16(nb.length),0,0,0,0,0,0,0,0,0,0,0,0,...u32(off)]),nb);
   off+=lh.length+nb.length+db.length;
  });
  const cs=cen.reduce((a,b)=>a+b.length,0);
  const end=new Uint8Array([0x50,0x4b,5,6,0,0,0,0,...u16(files.length),...u16(files.length),...u32(cs),...u32(off),0,0]);
  return new Blob([...parts,...cen,end]);
 }
 const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,"");

 /* --- veri: öğrenci özeti + etkinlik ayrıntısı --- */
 function veri(rows,odevler){
  const OV=odevler&&odevler.length?odevler:null;
  const fark=x=>{const s=new Date(x.sonGorulme);return isNaN(s)?null:Math.floor((Date.now()-s)/864e5)};
  const sonTxt=x=>{const f=fark(x);return f===null?"-":f===0?"bugün":f+" gün önce"};
  const oz=[["Öğrenci","Takma ad","Şube","Sınıf","Doğru","Yanlış","Başarı %","Tamamlama %","Bugün dk","7 gün dk","En zayıf etkinlik","Son giriş"].concat(OV?["Ödev"]:[])];
  const det=[["Öğrenci","Şube","Etkinlik","Deneme","Doğru","Yanlış","Başarı %"]];
  rows.forEach(x=>{
   let o={};try{o=typeof x.oyun==="string"?JSON.parse(x.oyun||"{}"):(x.oyun||{})}catch(e){}
   let td=0,ty=0,zay="",zp=101;const ad=x.adSoyad||x.takma||"?";const liste=[];
   Object.keys(o).forEach(k=>{if(k[0]==="_")return;const v=o[k],d=+v.d||0,y=+v.y||0,pct=(d+y)?Math.round(d/(d+y)*100):(+v.pct||0);
    const yar=k.indexOf("Yarışma")===0;if(!yar){td+=d;ty+=y}
    liste.push([ad,x.sube||"",k,+v.n||0,d,y,pct]);
    if(!yar&&(d+y)>=5&&pct<zp){zp=pct;zay=k+" (%"+pct+")"}});
   liste.sort((a,b)=>a[6]-b[6]).forEach(r=>det.push(r));
   let odv=[];if(OV){let yl=[];try{yl=typeof x.odev==="string"?JSON.parse(x.odev||"[]"):(x.odev||[])}catch(e){}const og=OV.filter(o=>o.grup===x.grup);odv=[og.length?og.filter(o=>yl.includes(o.id)).length+"/"+og.length:""]}
   oz.push([ad,x.takma||"",x.sube||"",x.sinif||"",td,ty,(td+ty)?Math.round(td/(td+ty)*100):0,+x.genelPct||0,+x.sureBugunDk||0,+x.sure7Dk||0,zay,sonTxt(x)].concat(odv));
  });
  const g=oz.slice(1),topD=g.reduce((a,r)=>a+r[4],0),topY=g.reduce((a,r)=>a+r[5],0);
  return{oz,det,n:g.length,ort:(topD+topY)?Math.round(topD/(topD+topY)*100):0};
 }
 const tarih=()=>{const d=new Date();return String(d.getDate()).padStart(2,"0")+"."+String(d.getMonth()+1).padStart(2,"0")+"."+d.getFullYear()};
 const dosyaAd=(meta,uz)=>{const t=s=>String(s||"").replace(/ı/g,"i").replace(/İ/g,"I").replace(/ş/g,"s").replace(/Ş/g,"S").replace(/ğ/g,"g").replace(/Ğ/g,"G").replace(/ü/g,"u").replace(/Ü/g,"U").replace(/ö/g,"o").replace(/Ö/g,"O").replace(/ç/g,"c").replace(/Ç/g,"C").replace(/[^A-Za-z0-9]+/g,"_").replace(/^_|_$/g,"");
  const d=new Date();return["Metin_Dedektifi",t(meta.etiket),t(meta.sube),d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")].filter(Boolean).join("_")+"."+uz};
 function indir(blob,ad){
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=ad;document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);
 }
 const renk=p=>p<50?"F8C9C9":p<80?"FDE9B8":"C8ECC8";

 /* --- Excel --- */
 function xlsx(rows,meta){
  const V=veri(rows,meta.odevler),col=n=>{let s="";n++;while(n>0){const m=(n-1)%26;s=String.fromCharCode(65+m)+s;n=Math.floor((n-1)/26)}return s};
  const sayfa=(tablo,pctK,gen)=>{
   const satir=tablo.map((r,i)=>`<row r="${i+1}">`+r.map((v,j)=>{const ref=col(j)+(i+1);
    if(i===0)return`<c r="${ref}" t="inlineStr" s="1"><is><t>${esc(v)}</t></is></c>`;
    if(typeof v==="number"){const s=pctK.includes(j)&&j===pctK[0]?(v<50?2:v<80?3:4):0;return`<c r="${ref}"${s?` s="${s}"`:""}><v>${v}</v></c>`}
    return`<c r="${ref}" t="inlineStr"><is><t>${esc(v)}</t></is></c>`}).join("")+"</row>").join("");
   return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${gen.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join("")}</cols><sheetData>${satir}</sheetData></worksheet>`};
  const styles=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="6"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF7A2B4A"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FF${renk(0)}"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FF${renk(60)}"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FF${renk(90)}"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="5"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/><xf numFmtId="0" fontId="0" fillId="3" borderId="0" xfId="0" applyFill="1"/><xf numFmtId="0" fontId="0" fillId="4" borderId="0" xfId="0" applyFill="1"/><xf numFmtId="0" fontId="0" fillId="5" borderId="0" xfId="0" applyFill="1"/></cellXfs></styleSheet>`;
  const f=[
   ["[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`],
   ["_rels/.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
   ["xl/workbook.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Özet" sheetId="1" r:id="rId1"/><sheet name="Etkinlik ayrıntısı" sheetId="2" r:id="rId2"/></sheets></workbook>`],
   ["xl/_rels/workbook.xml.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
   ["xl/styles.xml",styles],
   ["xl/worksheets/sheet1.xml",sayfa(V.oz,[6],[24,16,8,7,8,8,10,13,10,10,34,14,9])],
   ["xl/worksheets/sheet2.xml",sayfa(V.det,[6],[24,8,40,9,8,8,10])]
  ];
  const b=zip(f);return new Blob([b],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
 }

 /* --- Genel çok sayfalı Excel: sayfalar=[{ad,t:[[başlık..],[satır..]],w:[genişlikler],pk:renkli sütun}] --- */
 function xlsxGenel(sayfalar){
  const col=n=>{let s="";n++;while(n>0){const m=(n-1)%26;s=String.fromCharCode(65+m)+s;n=Math.floor((n-1)/26)}return s};
  const sayfa=(S)=>{const tablo=S.t,pk=S.pk;
   const satir=tablo.map((r,i)=>`<row r="${i+1}">`+r.map((v,j)=>{const ref=col(j)+(i+1);
    if(i===0)return`<c r="${ref}" t="inlineStr" s="1"><is><t>${esc(v)}</t></is></c>`;
    if(typeof v==="number"){const st=j===pk?(v<50?2:v<80?3:4):0;return`<c r="${ref}"${st?` s="${st}"`:""}><v>${v}</v></c>`}
    return`<c r="${ref}" t="inlineStr"><is><t>${esc(v)}</t></is></c>`}).join("")+"</row>").join("");
   return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane xSplit="2" ySplit="1" topLeftCell="C2" activePane="bottomRight" state="frozen"/></sheetView></sheetViews><cols>${S.w.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join("")}</cols><sheetData>${satir}</sheetData></worksheet>`};
  const styles=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="6"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF7A2B4A"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FF${renk(0)}"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FF${renk(60)}"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FF${renk(90)}"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="5"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf><xf numFmtId="0" fontId="0" fillId="3" borderId="0" xfId="0" applyFill="1"/><xf numFmtId="0" fontId="0" fillId="4" borderId="0" xfId="0" applyFill="1"/><xf numFmtId="0" fontId="0" fillId="5" borderId="0" xfId="0" applyFill="1"/></cellXfs></styleSheet>`;
  const n=sayfalar.length,idx=sayfalar.map((_,i)=>i+1);
  const f=[
   ["[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${idx.map(i=>`<Override PartName="/xl/worksheets/sheet${i}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("")}<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`],
   ["_rels/.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
   ["xl/workbook.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sayfalar.map((S,i)=>`<sheet name="${esc(S.ad)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join("")}</sheets></workbook>`],
   ["xl/_rels/workbook.xml.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${idx.map(i=>`<Relationship Id="rId${i}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i}.xml"/>`).join("")}<Relationship Id="rId${n+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
   ["xl/styles.xml",styles]].concat(sayfalar.map((S,i)=>["xl/worksheets/sheet"+(i+1)+".xml",sayfa(S)]));
  return new Blob([zip(f)],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
 }

 /* --- Word --- */
 function docx(rows,meta){
  const V=veri(rows,meta.odevler);
  const run=(t,o={})=>`<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>${o.b?"<w:b/>":""}${o.c?`<w:color w:val="${o.c}"/>`:""}<w:sz w:val="${o.z||18}"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r>`;
  const par=(t,o={})=>`<w:p><w:pPr><w:spacing w:before="${o.sb||0}" w:after="${o.sa||60}"/></w:pPr>${run(t,o)}</w:p>`;
  const tablo=(T,w,pctK)=>{
   const kenar=`<w:tblBorders>${["top","left","bottom","right","insideH","insideV"].map(k=>`<w:${k} w:val="single" w:sz="4" w:space="0" w:color="BFBFBF"/>`).join("")}</w:tblBorders>`;
   const top=w.reduce((a,b)=>a+b,0);
   return`<w:tbl><w:tblPr><w:tblW w:w="${top}" w:type="dxa"/>${kenar}<w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="70" w:type="dxa"/><w:right w:w="70" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${w.map(x=>`<w:gridCol w:w="${x}"/>`).join("")}</w:tblGrid>`+
   T.map((r,i)=>`<w:tr>${i===0?"<w:trPr><w:tblHeader/></w:trPr>":""}`+r.map((v,j)=>{
     const bg=i===0?"7A2B4A":(j===pctK?renk(+v):"");
     return`<w:tc><w:tcPr><w:tcW w:w="${w[j]}" w:type="dxa"/>${bg?`<w:shd w:val="clear" w:color="auto" w:fill="${bg}"/>`:""}</w:tcPr><w:p><w:pPr><w:spacing w:before="20" w:after="20"/></w:pPr>${run(v,{b:i===0,c:i===0?"FFFFFF":"",z:17})}</w:p></w:tc>`}).join("")+"</w:tr>").join("")+"</w:tbl>";
  };
  const body=par("Metin Dedektifi — Öğrenci Raporu",{b:1,z:36,c:"7A2B4A"})+par([meta.etiket,meta.okul,meta.sube?meta.sube+" şubesi":"",tarih()].filter(Boolean).join("  ·  "),{z:20,sa:40})+
   par(V.n+" öğrenci  ·  genel doğru oranı %"+V.ort,{z:20,b:1,sa:160})+
   par("1. Öğrenci özeti",{b:1,z:26,sb:120})+tablo(V.oz,[2300,1400,800,700,800,800,950,1150,850,850,2500,1300].concat(V.oz[0].length>12?[900]:[]),6)+
   `<w:p><w:r><w:br w:type="page"/></w:r></w:p>`+par("2. Etkinliklere göre doğru / yanlış (en zayıf önce)",{b:1,z:26})+tablo(V.det,[2800,900,4500,1000,900,900,1100],6)+
   par("Renkler: kırmızı %50 altı, sarı %50–79, yeşil %80 ve üzeri. Yarışma etkinlikleri başarı toplamına dahil edilmez.",{z:16,c:"666666",sb:120});
  const f=[
   ["[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`],
   ["_rels/.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`],
   ["word/document.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${body}<w:sectPr><w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/><w:pgMar w:top="720" w:right="720" w:bottom="720" w:left="720" w:header="400" w:footer="400" w:gutter="0"/></w:sectPr></w:body></w:document>`]
  ];
  return new Blob([zip(f)],{type:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"});
 }

 /* --- Genel Word raporu: başlık, özet satırları, tek tablo (ödev raporu vb.) --- */
 function docxGenel(baslik,alt,ozet,T,w,pctK,not){
  const run=(t,o={})=>`<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/>${o.b?"<w:b/>":""}${o.c?`<w:color w:val="${o.c}"/>`:""}<w:sz w:val="${o.z||18}"/></w:rPr><w:t xml:space="preserve">${esc(t)}</w:t></w:r>`;
  const par=(t,o={})=>`<w:p><w:pPr><w:spacing w:before="${o.sb||0}" w:after="${o.sa||60}"/></w:pPr>${run(t,o)}</w:p>`;
  const kenar=`<w:tblBorders>${["top","left","bottom","right","insideH","insideV"].map(k=>`<w:${k} w:val="single" w:sz="4" w:space="0" w:color="BFBFBF"/>`).join("")}</w:tblBorders>`;
  const top=w.reduce((a,b)=>a+b,0);
  const tablo=`<w:tbl><w:tblPr><w:tblW w:w="${top}" w:type="dxa"/>${kenar}<w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="70" w:type="dxa"/><w:right w:w="70" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${w.map(x=>`<w:gridCol w:w="${x}"/>`).join("")}</w:tblGrid>`+
   T.map((r,i)=>`<w:tr>${i===0?"<w:trPr><w:tblHeader/></w:trPr>":""}`+r.map((v,j)=>{
    const bg=i===0?"7A2B4A":(j===pctK&&v!==""&&!isNaN(+v)?renk(+v*(pctK===3?1:1)):"");
    return`<w:tc><w:tcPr><w:tcW w:w="${w[j]}" w:type="dxa"/>${bg?`<w:shd w:val="clear" w:color="auto" w:fill="${bg}"/>`:""}</w:tcPr><w:p><w:pPr><w:spacing w:before="20" w:after="20"/></w:pPr>${run(v,{b:i===0,c:i===0?"FFFFFF":"",z:17})}</w:p></w:tc>`}).join("")+"</w:tr>").join("")+"</w:tbl>";
  const body=par(baslik,{b:1,z:36,c:"7A2B4A"})+par(alt,{z:22,b:1,sa:40})+ozet.map(t=>par(t,{z:20})).join("")+par("",{sa:80})+tablo+(not?par(not,{z:16,c:"666666",sb:120}):"");
  const f=[
   ["[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>`],
   ["_rels/.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`],
   ["word/document.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${body}<w:sectPr><w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/><w:pgMar w:top="720" w:right="720" w:bottom="720" w:left="720" w:header="400" w:footer="400" w:gutter="0"/></w:sectPr></w:body></w:document>`]
  ];
  return new Blob([zip(f)],{type:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"});
 }

 /* --- PDF: tam ekran rapor + yazdır (PDF olarak kaydet) --- */
 function pdf(rows,meta){
  const V=veri(rows,meta.odevler),t=(T,pk)=>`<table class="rt"><thead><tr>${T[0].map(h=>`<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${T.slice(1).map(r=>`<tr>${r.map((v,j)=>`<td${j===pk?` style="background:#${renk(+v)}"`:""}>${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  let ov=document.getElementById("raporov");if(ov)ov.remove();
  ov=document.createElement("div");ov.id="raporov";
  ov.innerHTML=`<style>
  #raporov{position:fixed;inset:0;z-index:99999;background:#fff;overflow:auto;padding:72px 14px 14px;font-family:Calibri,Arial,sans-serif;color:#222}
  #raporov h1{margin:0 0 4px;font-size:22px;color:#7A2B4A}#raporov h2{font-size:16px;margin:18px 0 6px}#raporov .alt{color:#555;margin-bottom:8px}
  #raporov .rt{border-collapse:collapse;width:100%;font-size:12px}#raporov .rt th{background:#7A2B4A;color:#fff;text-align:left;padding:5px}#raporov .rt td{border:1px solid #ccc;padding:4px 5px}
  #raporov .tw{overflow-x:auto}#raporov .bar{height:auto;overflow:visible;border-radius:0;position:fixed;top:0;left:0;right:0;background:#fff;padding:10px 14px;display:flex;gap:8px;z-index:5;box-shadow:0 2px 8px rgba(0,0,0,.2)}
  #raporov .bar button{padding:10px 14px;font-size:15px;border-radius:10px;border:2px solid #7A2B4A;background:#7A2B4A;color:#fff}#raporov .bar button.g{background:#fff;color:#7A2B4A}
  #raporov .not{font-size:11px;color:#666;margin-top:8px}
  @media print{html,body{background:#fff!important}@page{size:A4 landscape;margin:10mm}body>*:not(#raporov){display:none!important}#raporov{position:static;overflow:visible;padding:0!important}#raporov .bar{display:none}#raporov .tw{overflow:visible}#raporov .rt{font-size:10px}#raporov tr{page-break-inside:avoid}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
  </style>
  <div class="bar"><button id="rpr">🖨️ Yazdır</button><button id="rpd">📥 PDF kaydet</button><button class="g" id="rpk">Kapat</button></div>
  <h1>Metin Dedektifi — Öğrenci Raporu</h1><div class="alt">${esc([meta.etiket,meta.okul,meta.sube?meta.sube+" şubesi":"",tarih()].filter(Boolean).join(" · "))}<br><b>${V.n}</b> öğrenci · genel doğru oranı <b>%${V.ort}</b></div>
  <h2>1. Öğrenci özeti</h2><div class="tw">${t(V.oz,6)}</div>
  <h2>2. Etkinliklere göre doğru / yanlış (en zayıf önce)</h2><div class="tw">${t(V.det,6)}</div>
  <div class="not">Renkler: kırmızı %50 altı, sarı %50–79, yeşil %80 ve üzeri. Yarışma etkinlikleri başarı toplamına dahil edilmez.</div>`;
  document.body.appendChild(ov);ov.scrollTop=0;
  document.getElementById("rpk").onclick=()=>ov.remove();
  document.getElementById("rpr").onclick=()=>window.mdYazdir();document.getElementById("rpd").onclick=()=>window.mdPdf();
 }
 /* --- Veli özeti: tek öğrenci, tek sayfa (yazdır / PDF) --- */
 function veli(x,meta,yorum){
  let o={};try{o=typeof x.oyun==="string"?JSON.parse(x.oyun||"{}"):(x.oyun||{})}catch(e){}
  const L=[];Object.keys(o).forEach(k=>{if(k[0]==="_"||k.indexOf("Yarışma")===0)return;const v=o[k],d=+v.d||0,y=+v.y||0;if(d+y>=3)L.push([k,Math.round(d/(d+y)*100),d+y])});
  L.sort((a,b)=>b[1]-a[1]);const iyi=L.slice(0,3),zay=L.slice(-3).reverse().filter(a=>!iyi.includes(a)||L.length<4);
  const s7=Array.isArray(x.sure7)?x.sure7.slice(0,7).reverse():[],mx=Math.max(10,...s7),gun=["Pzt","Sal","Çar","Per","Cum","Cmt","Paz"];
  const bugunG=new Date().getDay(),etk=i=>{const g=(bugunG+6-(s7.length-1-i)+7*2)%7;return gun[g]};
  const bar=s7.length?`<svg viewBox="0 0 280 110" style="width:100%;max-width:420px">${s7.map((v,i)=>{const h=Math.round(v/mx*70);return `<rect x="${10+i*38}" y="${85-h}" width="26" height="${h}" rx="4" fill="#7A2B4A" opacity=".85"/><text x="${23+i*38}" y="${80-h}" font-size="10" text-anchor="middle" fill="#333">${v}</text><text x="${23+i*38}" y="100" font-size="10" text-anchor="middle" fill="#666">${etk(i)}</text>`}).join("")}</svg>`:"";
  const ad=x.adSoyad||x.takma||"Öğrenci",b=+x.basariPct||0;
  let ov=document.getElementById("raporov");if(ov)ov.remove();ov=document.createElement("div");ov.id="raporov";
  const li=a=>a.length?a.map(z=>`<li>${esc(z[0])} — %${z[1]} <span style="color:#777">(${z[2]} soru)</span></li>`).join(""):"<li style='color:#777'>Henüz yeterli veri yok</li>";
  ov.innerHTML=`<style>#raporov{position:fixed;inset:0;z-index:99999;background:#fff;overflow:auto;padding:16px;font-family:Calibri,Arial,sans-serif;color:#222;max-width:760px;margin:auto}
  #raporov h1{margin:0;font-size:22px;color:#7A2B4A}#raporov .alt{color:#555;margin:2px 0 12px}#raporov .kt{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}#raporov .kt div{flex:1;min-width:110px;background:#f6eef2;border-radius:12px;padding:10px;text-align:center}#raporov .kt b{display:block;font-size:24px;color:#7A2B4A}
  #raporov h2{font-size:15px;margin:14px 0 4px;color:#7A2B4A}#raporov .yr{background:#fff7e0;border-left:4px solid #e0a800;padding:10px;border-radius:8px;white-space:pre-wrap}#raporov .vbar{display:flex;gap:8px;margin-bottom:8px}#raporov .vbar button{padding:10px 14px;font-size:15px;border-radius:10px;border:2px solid #7A2B4A;background:#7A2B4A;color:#fff}#raporov .vbar button.g{background:#fff;color:#7A2B4A}
  @media print{html,body{background:#fff!important}@page{size:A4 portrait;margin:12mm}body>*:not(#raporov){display:none!important}#raporov{position:static;overflow:visible;padding:0}#raporov .vbar{display:none}}</style>
  <div class="vbar"><button id="vpr">🖨️ Yazdır</button><button id="vpd">📥 PDF kaydet</button><button class="g" id="vpk">Kapat</button></div>
  <h1>Veli Bilgilendirme Özeti</h1><div class="alt">${esc([ad,x.sube?x.sube+" şubesi":"",meta&&meta.okul,tarih()].filter(Boolean).join(" · "))}</div>
  <div class="kt"><div><b>%${b}</b>doğru oranı</div><div><b>%${+x.genelPct||0}</b>tamamlama</div><div><b>${+x.sure7Dk||0} dk</b>son 7 gün çalışma</div></div>
  <h2>Günlük çalışma süresi (dakika)</h2>${bar||"<div style='color:#777'>Süre verisi yok.</div>"}
  <h2>En güçlü olduğu alanlar</h2><ul>${li(iyi)}</ul><h2>Üzerinde çalışılacak alanlar</h2><ul>${li(zay)}</ul>
  <h2>Öğretmen yorumu</h2><div class="yr">${esc(yorum||"—")}</div>
  <div style="font-size:11px;color:#777;margin-top:12px">Bu özet Metin Dedektifi uygulamasındaki etkinlik verilerinden otomatik hazırlanmıştır.</div>`;
  document.body.appendChild(ov);ov.scrollTop=0;
  document.getElementById("vpk").onclick=()=>ov.remove();document.getElementById("vpr").onclick=()=>window.mdYazdir();document.getElementById("vpd").onclick=()=>window.mdPdf();
 }
 return{veri,xlsx,xlsxGenel,docx,docxGenel,pdf,veli,indir,dosyaAd};
})();
window.RAPOR=RAPOR;
