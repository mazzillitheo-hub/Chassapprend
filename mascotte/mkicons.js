// Icônes Android (adaptative : premier plan, monochrome ; anciennes tailles) et iPhone (1024), d'après le dessin d'Hubert (hubert.js)
const {chromium}=require('playwright');const {boarSVG,HUBRK,hbPal}=require('./hubert.js');
const BG='#7fae5b';
const head=boarSVG('idle').replace('viewBox="0 0 200 210"','viewBox="2 14 196 196"').replace('<ellipse class="shadow"','<ellipse class="shadow" visibility="hidden"');
/* monochrome : silhouette blanche ; yeux, groin, intérieur des oreilles et défenses découpés ; pupilles et narines gardées */
const P=hbPal(HUBRK[2]),up=c=>c.toUpperCase().replace('#','');
const WHITE=new Set([P.fur,P.furD,P.furS,P.mane,P.maneH,P.hi,P.muz,P.muzD,P.hoof,P.hoofH,P.or,P.orD,P.orH,P.ink,P.nose,P.brow].map(up));
const mono=head.replace(/(fill|stroke)="#([0-9A-Fa-f]{6}|fff)"/g,(m,a,c)=>`${a}="${WHITE.has(c.toUpperCase())?'#ffffff':'#000000'}"`).replace(/opacity="\.[0-9]+"/g,'');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
 const shot=async(inner,path,size,bg)=>{await p.setViewportSize({width:size,height:size});await p.setContent(`<html><body style="margin:0;width:${size}px;height:${size}px;overflow:hidden;position:relative;background:${bg||'transparent'}">${inner}</body></html>`);await p.screenshot({path,omitBackground:!bg})};
 const box=(l,t,w,svg)=>`<div style="position:absolute;left:${l}px;top:${t}px;width:${w}px;height:${w}px">${svg}</div>`;
 await shot(box(81,78,270,head),'out/fg-432.png',432);
 await shot(box(81,78,270,mono),'out/mono-raw-432.png',432);
 await shot(box(1024*.08,1024*.11,1024*.84,head),'out/ios-1024.png',1024,BG);
 await shot(box(192*.07,192*.10,192*.86,head),'out/legacy-192.png',192,BG);
 await b.close()})();
