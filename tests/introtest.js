// Animation d'ouverture : images clés (animations figées à des instants précis), fin automatique, passage au toucher, réduction des animations
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const WWW=process.env.WWW||'/home/claude/apkbuild/src/site',SH='/home/claude/apkbuild/shots/hub';
const live=fs.readFileSync('/root/.claude/projects/-home-claude/147d1132-5572-558d-a433-54683563667f/tool-results/artifact-670aaaf8-1796659915-bee3.html','utf8');const head=live.slice(0,live.indexOf('<body>')+6);
const types={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.mp3':'audio/mpeg'};
(async()=>{const b=await chromium.launch();let fails=0;const ok=(c,m)=>{console.log((c?'OK  ':'ÉCHEC ')+m);if(!c)fails++};
 const mk=async(opts={},init)=>{const ctx=await b.newContext(Object.assign({viewport:{width:390,height:844},isMobile:true,hasTouch:true},opts));
  await ctx.addInitScript(init||(()=>{try{localStorage.setItem('chasse-intro','force')}catch(e){}}));
  await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!=='n.test')return r.abort();
   const f=path.join(WWW,decodeURIComponent(u.pathname==='/'?'index.html':u.pathname));if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
   let body=fs.readFileSync(f,f.endsWith('.html')?'utf8':undefined);if(f.endsWith('index.html'))body=head+body+'</body></html>';
   return r.fulfill({status:200,contentType:types[path.extname(f)]||'application/octet-stream',body})});return ctx};
 // 1) images clés, animations figées (les minuteries de l'intro sont capturées pour être rejouées à la main)
 let ctx=await mk({},()=>{try{localStorage.setItem('chasse-intro','force')}catch(e){}const st=window.setTimeout;window.setTimeout=(f,ms,...a)=>{if(ms===1600){window.__push=f;return 0}if(ms===620)return 0;return st(f,ms,...a)}});
 let p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('https://n.test/');await p.waitForSelector('.intro');
 const frames=(process.env.FR?process.env.FR.split(',').map(Number):[0,250,420,620,820,1000,1200,1400,1550,1630,1710,1790,1870,1950,2050,2200]);const shots=[];
 for(const t of frames){await p.evaluate(t=>{if(t>=1600&&window.__push){window.__push();window.__push=null}
   document.getAnimations().forEach(a=>{a.pause();a.currentTime=(typeof CSSAnimation!=='undefined'&&a instanceof CSSAnimation)?t:Math.max(0,t-1600)})},t);await p.waitForTimeout(40);shots.push(await p.screenshot());}
 fs.writeFileSync('/tmp/intro-frames.json',JSON.stringify(shots.map(x=>x.toString('base64'))));
 ok(await p.isVisible('.intro .itl'),'titre présent');
 await ctx.close();
 // 2) fin automatique et vraie durée
 ctx=await mk();p=await ctx.newPage();p.on('pageerror',e=>errs.push(e.message));const t0=Date.now();await p.goto('https://n.test/');await p.waitForSelector('.intro');
 await p.waitForSelector('.intro',{state:'detached',timeout:4000});const dur=Date.now()-t0;ok(dur<3400,'l’intro se retire seule ('+dur+' ms après le chargement)');
 ok(await p.isVisible('.hello, .coach'),'l’accueil est là ensuite');await ctx.close();
 // 3) un toucher la passe
 ctx=await mk();p=await ctx.newPage();await p.goto('https://n.test/');await p.waitForSelector('.intro');await p.waitForTimeout(150);await p.tap('.intro');await p.waitForSelector('.intro',{state:'detached',timeout:900});ok(true,'un toucher passe l’intro');await ctx.close();
 // 4) moins d'animations demandé : pas d'intro
 ctx=await mk({reducedMotion:'reduce'},()=>{});p=await ctx.newPage();await p.goto('https://n.test/');await p.waitForTimeout(300);ok(!(await p.$('.intro')),'pas d’intro si l’appareil réduit les animations');await ctx.close();
 // 5) navigateur piloté sans forçage : pas d'intro (les autres tests ne la voient pas)
 ctx=await mk({},()=>{});p=await ctx.newPage();await p.goto('https://n.test/');await p.waitForTimeout(300);ok(!(await p.$('.intro')),'pas d’intro sous un navigateur piloté');await ctx.close();
 ok(!errs.length,'aucune erreur JS '+errs.join(' | '));
 await b.close();console.log(fails?fails+' échec(s)':'tout est bon');process.exit(fails?1:0)})();
