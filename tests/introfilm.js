// Film de l'intro : animations figées image par image (25 i/s), captures JPEG
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const WWW='/home/claude/apkbuild/src/site',OUT='/tmp/introfilm';fs.rmSync(OUT,{recursive:true,force:true});fs.mkdirSync(OUT);
const live=fs.readFileSync('/root/.claude/projects/-home-claude/147d1132-5572-558d-a433-54683563667f/tool-results/artifact-670aaaf8-1796659915-bee3.html','utf8');const head=live.slice(0,live.indexOf('<body>')+6);
const types={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.mp3':'audio/mpeg'};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
 await ctx.addInitScript(()=>{try{localStorage.setItem('chasse-intro','force')}catch(e){}const st=window.setTimeout;window.setTimeout=(f,ms,...a)=>{if(ms===1600){window.__push=f;return 0}if(ms===670)return 0;return st(f,ms,...a)}});
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!=='n.test')return r.abort();
   const f=path.join(WWW,decodeURIComponent(u.pathname==='/'?'index.html':u.pathname));if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
   let body=fs.readFileSync(f,f.endsWith('.html')?'utf8':undefined);if(f.endsWith('index.html'))body=head+body+'</body></html>';
   return r.fulfill({status:200,contentType:types[path.extname(f)]||'application/octet-stream',body})});
 const p=await ctx.newPage();await p.goto('https://n.test/');await p.waitForSelector('.intro');await p.waitForTimeout(300);
 let n=0;for(let t=0;t<=2440;t+=40){await p.evaluate(t=>{if(t>=1600&&window.__push){window.__push();window.__push=null}
   document.getAnimations().forEach(a=>{a.pause();a.currentTime=(typeof CSSAnimation!=='undefined'&&a instanceof CSSAnimation)?t:Math.max(0,t-1600)})},t);
   await p.screenshot({path:`${OUT}/f${String(n++).padStart(3,'0')}.jpg`,type:'jpeg',quality:88})}
 // dernière image tenue un instant
 for(let k=0;k<12;k++)fs.copyFileSync(`${OUT}/f${String(n-1).padStart(3,'0')}.jpg`,`${OUT}/f${String(n+k).padStart(3,'0')}.jpg`);
 await b.close();console.log('images',n+12)})();
