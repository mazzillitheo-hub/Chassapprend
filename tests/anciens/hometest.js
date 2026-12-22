// Onglets, accueil guidé, « À travailler », relecture en arrière pendant une série, photo de l’animal après un cri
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
 const tabs=await p.$$eval('.tabbar [data-tab]',a=>a.map(x=>x.textContent.trim()));ok(tabs.join('|')==='Accueil|Leçons|S’entraîner|Plus','4 onglets : '+tabs.join(' · '));
 ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&innerWidth===412),'pas de débordement horizontal');
 const h2=await p.$$eval('main h2',a=>a.map(x=>x.textContent.trim()));ok(h2[0]==='Aujourd’hui'&&h2.includes('Ta progression')&&!h2.includes('À travailler'),'accueil neuf : '+h2.join(' › '));
 ok(/Manipuler son arme/.test(await p.textContent('.today [data-lesson]')),'leçon suivante : la 1re leçon de Sécurité');
 await p.click('.today [data-lesson]');await p.waitForTimeout(250);ok(await p.isVisible('.lesson h1')&&!(await p.$('.tabbar')),'la leçon s’ouvre en plein écran, sans onglets');
 await p.click('.lbar .x');await p.waitForTimeout(250);ok(await p.isVisible('#t-secu[open]')&&(await p.$eval('[data-tab=lessons]',e=>e.classList.contains('on'))),'← depuis la leçon : onglet Leçons, thème Sécurité ouvert');
 ok(/^✓/.test((await p.textContent('#t-secu .lr >> nth=0')).trim()),'leçon lue cochée');
 ok(/Rien pour l’instant/.test(await p.textContent('main')),'« À travailler » vide au départ');
 // série de 10 (Lois, questions en texte) : retour en arrière pour relire
 await p.click('[data-tab=train]');await p.click('.mode [data-run=theme10][data-t=lois]');await p.waitForTimeout(250);
 ok(!(await p.$('.prevq')),'pas de ‹ sur la 1re question');
 const q1=await p.textContent('#qtext');
 await p.locator('.opt').nth(0).click();await p.click('[data-next]');await p.waitForTimeout(120);const fb1=await p.textContent('.fb p:not(.you)');await p.click('[data-next]');await p.waitForTimeout(150);
 ok(await p.isVisible('.prevq'),'‹ visible dès la 2e question');
 await p.locator('.opt').nth(2).click();ok(await p.$eval('.opt >> nth=2',e=>e.classList.contains('sel')),'réponse sélectionnée (2e question)');
 await p.click('.prevq');await p.waitForTimeout(150);
 const fbR=await p.textContent('.fb p:not(.you)');ok((await p.textContent('#qtext'))===q1&&fbR.includes(fb1.split('.')[0])&&(await p.$$('.opt.good')).length===1,'‹ : la 1re question revient avec son corrigé');
 ok(/Relecture/.test(await p.textContent('.lbar')),'bandeau « Relecture »');
 await p.locator('.opt').nth(1).click();await p.waitForTimeout(100);ok((await p.textContent('.fb p:not(.you)'))===fbR&&/Relecture/.test(await p.textContent('.lbar')),'en relecture, toucher une réponse ne change rien');
 await p.click('[data-rv=cur]');await p.waitForTimeout(150);
 ok(await p.$eval('.opt >> nth=2',e=>e.classList.contains('sel'))&&!(await p.isVisible('.fb')),'« Reprendre la série » : retour à la 2e question, sélection gardée');
 for(let i=0;i<12;i++){if(!(await p.isVisible('.opt')))break;if(!(await p.$('.opt.sel')))await p.locator('.opt').nth(0).click();await p.click('[data-next]');await p.waitForTimeout(100);if(await p.isVisible('[data-next]'))await p.click('[data-next]');await p.waitForTimeout(120)}
 ok(await p.isVisible('.result'),'bilan affiché');
 {const rt=(await p.textContent('.result')).replace(/\s+/g,' ');ok(/XP/.test(rt)||/(^|\D)0 bonne réponse/.test(rt),'bilan : XP gagnés (ou aucune bonne réponse) — '+rt.slice(0,140))}
 const nMiss=await p.$$eval('.miss [data-lesson]',a=>a.length);ok(nMiss>0,'bilan : « Relire la leçon » sur chaque erreur ('+nMiss+')');
 await p.click('.result [data-rv]');await p.waitForTimeout(150);ok(/Relecture/.test(await p.textContent('.lbar')),'bilan → revoir les questions');
 for(let i=0;i<12&&!(await p.$('[data-rv=end]'));i++){await p.click('.act [data-rv]:last-child');await p.waitForTimeout(80)}
 await p.click('[data-rv=end]');await p.waitForTimeout(150);ok(await p.isVisible('.result'),'dernière question relue → retour au bilan');
 await p.click('.result [data-quit]');await p.waitForTimeout(200);ok(await p.$eval('[data-tab=train]',e=>e.classList.contains('on')),'« Terminer » ramène là où la série a été lancée (S’entraîner)');await p.click('[data-tab=home]');await p.waitForTimeout(150);
 const h2b=await p.$$eval('main h2',a=>a.map(x=>x.textContent.trim()));ok(h2b.includes('À travailler'),'après des erreurs, « À travailler » apparaît sur l’accueil');
 const wk=await p.textContent('.wk >> nth=0');ok(/erreur/.test(wk),'leçon à travailler : '+wk.replace(/\s+/g,' ').trim());
 await p.click('.wk >> nth=0 >> [data-run=sub10]');await p.waitForTimeout(200);ok(await p.isVisible('.opt'),'« Corriger » lance une série sur la leçon');
 await p.click('[data-quit]');await p.waitForTimeout(200);if(await p.isVisible('[data-quit]'))await p.click('[data-quit]');await p.waitForTimeout(200);
 await p.click('[data-tab=lessons]');await p.waitForTimeout(150);ok((await p.$$('main .wk')).length>0,'onglet Leçons : catégorie « À travailler » remplie');
 // cri : photo de l’animal une fois la réponse donnée
 await p.click('[data-tab=train]');await p.click('.natm [data-run=natSnd]');await p.waitForTimeout(250);
 ok(!(await p.$('.sndcard img')),'pas de photo avant de répondre (sinon la réponse serait donnée)');
 let ph=0;for(let i=0;i<6&&!ph;i++){await p.locator('.opt').nth(1).click();await p.click('[data-next]');await p.waitForTimeout(150);ph=(await p.$$('.sndcard img')).length;if(!ph){await p.click('[data-next]');await p.waitForTimeout(150)}}
 ok(ph>0,'photo de l’animal dans le corrigé du cri ('+ph+')');
 await p.screenshot({path:SH+'/snd-photo.png'});
 await p.click('[data-quit]');await p.waitForTimeout(150);if(await p.isVisible('[data-quit]'))await p.click('[data-quit]');
 await p.click('[data-tab=more]');ok(await p.isVisible('#sync')&&await p.isVisible('[data-view=sync]'),'onglet Plus : synchroniser et état de la sauvegarde');
 ok(!errs.length,'aucune erreur JS '+errs.join(' '));
 await b.close();console.log(fails?fails+' échec(s)':'tout est bon');process.exit(fails?1:0)})();
