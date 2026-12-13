// Icônes Android (adaptative : premier plan, monochrome ; anciennes tailles) et iPhone (1024), d'après le dessin d'Hubert
const {chromium}=require('playwright');const {boarSVG}=require('./boar.js');
const BG='#7fae5b';
const head=boarSVG('idle').replace('viewBox="0 0 200 210"','viewBox="2 14 196 196"').replace('<ellipse class="shadow"','<ellipse class="shadow" visibility="hidden"');
const WHITE=['8C5333','6A3B22','4E2C18','3E2517','FF7417','D95A08','A9683F','2A1810','7B3A28'];const mono=head.replace(/(fill|stroke)="#([0-9A-Fa-f]{3,6})"/g,(m,a,c)=>`${a}="${WHITE.includes(c.toUpperCase())?'#ffffff':'#000000'}"`);
(async()=>{const b=await chromium.launch();const p=await b.newPage();
 const shot=async(inner,path,size,bg)=>{await p.setViewportSize({width:size,height:size});await p.setContent(`<html><body style="margin:0;width:${size}px;height:${size}px;overflow:hidden;position:relative;background:${bg||'transparent'}">${inner}</body></html>`);await p.screenshot({path,omitBackground:!bg})};
 const box=(l,t,w,svg)=>`<div style="position:absolute;left:${l}px;top:${t}px;width:${w}px;height:${w}px">${svg}</div>`;
 await shot(box(81,78,270,head),'out/fg-432.png',432);
 await shot(box(81,78,270,mono),'out/mono-raw-432.png',432);
 await shot(box(1024*.08,1024*.11,1024*.84,head),'out/ios-1024.png',1024,BG);
 await shot(box(192*.07,192*.10,192*.86,head),'out/legacy-192.png',192,BG);
 await b.close()})();
