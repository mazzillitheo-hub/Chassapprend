/* les tests cliquent plus vite qu'un doigt : avant chaque geste, on attend que l'ancien écran (calque .mog) ait fini de sortir */
const pw=require('playwright'),W=['click','tap','$','$$','isVisible','textContent','$eval','$$eval','fill','selectOption','innerText','getAttribute'];
if(!pw.__calm){pw.__calm=1;const L=pw.chromium.launch.bind(pw.chromium);
 const page=p=>{if(p.__calm)return p;p.__calm=1;const ev=p.evaluate.bind(p);for(const m of W){const f=p[m].bind(p);p[m]=async(...a)=>{for(let i=0;i<60;i++){let b=false;try{b=await ev(()=>!!document.querySelector('.mog'))}catch(e){break}if(!b)break;await new Promise(r=>setTimeout(r,25))}return f(...a)}}return p};
 const ctx=c=>{const n=c.newPage.bind(c);c.newPage=async()=>page(await n());return c};
 pw.chromium.launch=async o=>{const b=await L(o),n=b.newContext.bind(b),np=b.newPage.bind(b);b.newContext=async x=>ctx(await n(x));b.newPage=async x=>page(await np(x));return b}}
