// Accueil : « Aujourd’hui » suit la progression (série du jour, leçon suivante), sections dans l’ordre, aucun bouton mort
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const WWW=process.env.WWW||'/home/claude/apkbuild/src/site',SH='/home/claude/apkbuild/shots';
const live=fs.readFileSync('/root/.claude/projects/-home-claude/147d1132-5572-558d-a433-54683563667f/tool-results/artifact-670aaaf8-1796659915-bee3.html','utf8');const head=live.slice(0,live.indexOf('<body>')+6);
const types={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.mp3':'audio/mpeg'};
(async()=>{const b=await chromium.launch();let fails=0;const ok=(c,m)=>{console.log((c?'OK  ':'ÉCHEC ')+m);if(!c)fails++};
 const ctx=await b.newContext({viewport:{width:412,height:900},isMobile:true,hasTouch:true});
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!=='n.test')return r.abort();
   const f=path.join(WWW,decodeURIComponent(u.pathname==='/'?'index.html':u.pathname));if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
   let body=fs.readFileSync(f);if(f.endsWith('index.html'))body=head+body+'</body></html>';
   return r.fulfill({status:200,contentType:types[path.extname(f)]||'application/octet-stream',body})});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('https://n.test/');await p.waitForTimeout(600);
 const h2=await p.$$eval('main h2',a=>a.map(x=>x.textContent.trim()));
 ok(JSON.stringify(h2)===JSON.stringify(['Aujourd’hui','Le programme','S’entraîner','Nature','Outils']),'sections dans l’ordre : '+h2.join(' › '));
 ok(/Manipuler son arme/.test(await p.textContent('.today [data-lesson]')),'leçon suivante au départ : la 1re leçon de Sécurité');
 // lire la 1re leçon : la suivante devient la 2e
 await p.click('.today [data-lesson]');await p.waitForTimeout(300);ok(await p.isVisible('.lesson h2'),'la tuile ouvre la leçon');
 await p.goto('https://n.test/');await p.waitForTimeout(400);
 const nx=await p.textContent('.today [data-lesson] span:last-child');ok(/leçon 2 sur 6/.test(nx),'après lecture, leçon suivante : '+nx);
 ok(/Leçon suivante/.test(await p.textContent('.th >> nth=0')),'carte Sécurité : bouton « Leçon suivante »');
 // une série du jour avec des erreurs
 await p.click('.today [data-run=mix]');await p.waitForTimeout(300);
 for(let i=0;i<10;i++){if(!(await p.isVisible('.opt')))break;await p.locator('.opt').nth(0).click();await p.click('[data-next]');await p.waitForTimeout(120);if(await p.isVisible('[data-next]'))await p.click('[data-next]');await p.waitForTimeout(150)}
 await p.goto('https://n.test/');await p.waitForTimeout(500);
 const plan=await p.textContent('.today [data-run=mix] span:last-child');ok(/erreurs? à corriger/.test(plan),'série du jour annonce les erreurs : '+plan);
 const sub=await p.textContent('#h-auj + .h2s');ok(/objectif|Objectif/.test(sub),'rappel de l’objectif : '+sub);
 ok(!(await p.isDisabled('.mode [data-run=miss]')),'« Mes erreurs » actif après des erreurs');
 await p.screenshot({path:SH+'/home-progress.png'});
 // chaque bouton de l’accueil mène quelque part
 const btns=await p.$$eval('main button',a=>a.map(x=>({t:x.textContent.trim().slice(0,30),d:Object.keys(x.dataset)})));
 ok(btns.every(x=>x.d.length),'tous les boutons ont une action ('+btns.length+')');
 ok(!errs.length,'aucune erreur JS '+errs.join(' '));
 await b.close();console.log(fails?fails+' échec(s)':'tout est bon');process.exit(fails?1:0)})();
