// Film de l'ouverture : chaque image est calculée à un instant précis (60 i/s), captures JPEG.  node introfilm.js [neige|feuilles] [largeur]x[hauteur]
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const WWW=process.env.WWW||'/home/claude/apkbuild/src/site',OUT=process.env.OUT||'/tmp/introfilm',FEU=process.argv[2]==='feuilles',[W,H]=(process.argv[3]||'412x860').split('x').map(Number);fs.mkdirSync(OUT,{recursive:true});
const HEAD='<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>body{margin:0}</style></head><body>';
const types={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.mp3':'audio/mpeg','.woff2':'font/woff2'};
(async()=>{const b=await chromium.launch(),ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1.5,isMobile:true,hasTouch:true});
 await ctx.addInitScript(f=>{try{if(f)localStorage.setItem('chasse-noel','off')}catch(e){}},FEU);
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!=='n.test')return r.abort();const f=path.join(WWW,decodeURIComponent(u.pathname==='/'?'index.html':u.pathname));if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
  let body=fs.readFileSync(f,f.endsWith('.html')?'utf8':undefined);if(f.endsWith('index.html'))body=HEAD+body.replace('let INTRO=null;','let INTRO=null;window.__stage=()=>introStage();')+'</body></html>';return r.fulfill({status:200,contentType:types[path.extname(f)]||'application/octet-stream',body})});
 const p=await ctx.newPage();await p.goto('https://n.test/');await p.waitForSelector('.home');await p.evaluate(()=>document.fonts.ready);await p.addStyleTag({content:'body>.snow{display:none!important}'});
 const T=await p.evaluate(()=>{window.ST=__stage();return ST.T});let n=0;for(let i=0;i<=Math.round(T*60);i++){await p.evaluate(t=>ST.seek(t),i/60);await p.screenshot({path:`${OUT}/f${String(n++).padStart(4,'0')}.jpg`,type:'jpeg',quality:90})}
 console.log(n,'images dans',OUT,'— ffmpeg -framerate 60 -i',OUT+'/f%04d.jpg','-pix_fmt yuv420p film.mp4');await b.close()})();
