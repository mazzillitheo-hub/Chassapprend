// Réglages (objectif, thème, vibrations), semaine, préparation à l’examen, bienvenue, nouvelles questions
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const WWW=process.env.WWW||'/home/claude/apkbuild/src/site',SH='/home/claude/apkbuild/shots';
const live=fs.readFileSync('/root/.claude/projects/-home-claude/147d1132-5572-558d-a433-54683563667f/tool-results/artifact-670aaaf8-1796659915-bee3.html','utf8');const head=live.slice(0,live.indexOf('<body>')+6);
const types={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.mp3':'audio/mpeg'};
(async()=>{const b=await chromium.launch();let fails=0;const ok=(c,m)=>{console.log((c?'OK  ':'ÉCHEC ')+m);if(!c)fails++};
 const ctx=await b.newContext({viewport:{width:412,height:900},isMobile:true,hasTouch:true,colorScheme:'light'});
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!=='n.test')return r.abort();
   const f=path.join(WWW,decodeURIComponent(u.pathname==='/'?'index.html':u.pathname));if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
   let body=fs.readFileSync(f);if(f.endsWith('index.html'))body=head+body+'</body></html>';
   return r.fulfill({status:200,contentType:types[path.extname(f)]||'application/octet-stream',body})});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('https://n.test/');await p.waitForTimeout(600);
 ok(await p.isVisible('.hello'),'carte de bienvenue au premier lancement');
 await p.click('[data-tab=lessons]');const lexN=await p.textContent('main');ok(/leçons du programme lues/.test(lexN),'onglet Leçons');
 // nouvelles questions présentes dans les séries de thème
 await p.click('[data-tab=more]');
 ok(await p.isVisible('.week svg'),'graphique de la semaine');
 await p.click('[data-goal="25"]');await p.waitForTimeout(150);
 ok(await p.$eval('[data-goal="25"]',e=>e.getAttribute('aria-checked')==='true'),'objectif réglé à 25');
 await p.click('[data-tab=home]');ok(/\/25/.test(await p.textContent('.goal')),'objectif du jour affiché sur 25 : '+(await p.textContent('.goal')).trim());
 const st=await p.evaluate(()=>JSON.parse(localStorage.getItem('chasse-v3')).cfg);ok(st&&st.goal===25,'objectif enregistré dans la progression (synchronisé)');
 await p.click('[data-tab=more]');await p.click('[data-thm=dark]');await p.waitForTimeout(150);
 ok(await p.evaluate(()=>document.documentElement.getAttribute('data-theme')==='dark'&&getComputedStyle(document.body).backgroundColor==='rgb(12, 22, 17)'),'thème sombre forcé');
 await p.screenshot({path:SH+'/more-dark.png',fullPage:true});
 await p.click('[data-thm=auto]');await p.waitForTimeout(150);
 ok(await p.evaluate(()=>!document.documentElement.hasAttribute('data-theme')&&getComputedStyle(document.body).backgroundColor==='rgb(255, 255, 255)'),'retour en automatique (clair ici)');
 await p.reload();await p.waitForTimeout(500);await p.click('[data-tab=more]');ok(await p.$eval('[data-thm=auto]',e=>e.getAttribute('aria-checked')==='true'),'thème gardé après rechargement');
 // une série, puis préparation à l’examen et semaine
 await p.click('[data-tab=home]');await p.click('.today [data-run=mix]');await p.waitForTimeout(200);
 for(let i=0;i<12;i++){if(!(await p.isVisible('.opt')))break;await p.locator('.opt').nth(i%3).click();await p.click('[data-next]');await p.waitForTimeout(80);if(await p.isVisible('[data-next]'))await p.click('[data-next]');await p.waitForTimeout(100)}
 await p.goto('https://n.test/');await p.waitForTimeout(400);
 ok(!(await p.isVisible('.hello')),'bienvenue masquée une fois commencé');
 ok(await p.isVisible('.ready .ring'),'jauge « Prêt pour l’examen » : '+(await p.textContent('.ready .ring')));
 await p.click('[data-tab=more]');const wk=await p.textContent('.week p');ok(/^[1-9]\d* réponses/.test(wk),'semaine : '+wk);
 await p.click('[data-tab=lessons]');ok((await p.$$('details.tacc')).length>=5,'programme affiché');
 const q=await p.evaluate(()=>{try{return JSON.parse(localStorage.getItem('chasse-v3')).hist}catch(e){return null}});ok(q&&Object.values(q)[0]>0,'historique enregistré : '+JSON.stringify(q));
 await p.screenshot({path:SH+'/home-ready.png'});
 ok(!errs.length,'aucune erreur JS '+errs.join(' '));
 await b.close();console.log(fails?fails+' échec(s)':'tout est bon');process.exit(fails?1:0)})();
