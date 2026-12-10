/* Schémas d'empreintes + mots à connaître : vérification visuelle et fonctionnelle (site, écran de téléphone) */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const B='/home/claude/apkbuild',WWW=B+'/src/site',SH=B+'/shots';
const live=fs.readFileSync('/root/.claude/projects/-home-claude/147d1132-5572-558d-a433-54683563667f/tool-results/artifact-670aaaf8-1796659915-bee3.html','utf8');const head=live.slice(0,live.indexOf('<body>')+6);
const types={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const T_=async(p,t)=>{const b=await p.$('[data-tab='+t+']');if(b){await b.click();await p.waitForTimeout(150)}};
(async()=>{const b=await chromium.launch();let fails=0;const ok=(c,m)=>{console.log((c?'OK  ':'ÉCHEC ')+m);if(!c)fails++};
 const W=+process.argv[2]||412,Hh=+process.argv[3]||841;
 const ctx=await b.newContext({viewport:{width:W,height:Hh},isMobile:W<600,hasTouch:W<600});
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!=='app.test')return r.abort();
   const f=path.join(WWW,decodeURIComponent(u.pathname==='/'?'index.html':u.pathname));if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
   let body=fs.readFileSync(f);if(f.endsWith('index.html'))body=head+body+'</body></html>';
   return r.fulfill({status:200,contentType:types[path.extname(f)]||'application/octet-stream',body})});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.goto('http://app.test/');await p.waitForTimeout(600);
 const tap2=async sel=>{await p.click(sel);await p.waitForTimeout(70);await p.click(sel);await p.waitForTimeout(250)};
 /* 1. série « Empreintes » : schémas affichés */
 await T_(p,'train');await p.click('.mode [data-run=trace]');await p.waitForTimeout(400);
 const im=await p.$eval('.qimg img',i=>({src:i.getAttribute('src')||'',k:i.dataset.k,sch:i.classList.contains('sch'),w:i.naturalWidth,alt:i.alt}));
 ok(/\.svg|blob:/.test(im.src)&&im.sch&&im.w>0&&/Schéma/.test(im.alt),'empreinte affichée en schéma : '+JSON.stringify(im));
 ok(/Schéma à l’échelle/.test(await p.textContent('.qimg .cr')),'légende « schéma à l’échelle »');
 await p.screenshot({path:SH+`/s1-question-${W}.png`});
 /* mauvaise réponse : les deux schémas côte à côte + fiche + mots à connaître repliés */
 const good=await p.evaluate(()=>{const o=[...document.querySelectorAll('.opt')];return o.length});
 // on choisit une réponse fausse : on essaie les options jusqu'à tomber sur un raté
 await tap2('.opt >> nth=1');
 let bad=await p.$('.vhead.bad');
 if(!bad){ /* c'était la bonne : on continue et on rate la suivante */
   await p.waitForTimeout(600);await p.click('[data-next]');await p.waitForTimeout(300);
   for(let k=0;k<4&&!(await p.$('.qimg img.sch'));k++){await tap2('.opt >> nth=0');await p.waitForTimeout(600);await p.click('[data-next]');await p.waitForTimeout(300)}
   await tap2('.opt >> nth=3');bad=await p.$('.vhead.bad')}
 if(bad){const duo=await p.$$eval('.duo img',a=>a.map(i=>i.classList.contains('sch')&&i.naturalWidth>0));ok(duo.length===2&&duo.every(Boolean),'raté : les deux schémas côte à côte ('+duo.length+')');}
 const det=await p.$('.lexchip');ok(!!det,'bouton « Mots à connaître » dans la barre du haut');
 await p.screenshot({path:SH+`/s2-rate-${W}.png`});
 if(det){await p.click('.lexchip');await p.waitForTimeout(250);ok(!!(await p.$('.lexsheet'))&&!!(await p.$('.vhead')),'un tap ouvre le lexique sans passer à la suite');await p.screenshot({path:SH+`/s3-lexique-ouvert-${W}.png`});await p.click('.lexpanel');await p.waitForTimeout(250);ok(!(await p.$('.lexsheet'))&&!!(await p.$('.vhead')),'un tap sur le panneau le ferme, sans passer à la suite')}
 await p.click('[data-quit]');await p.waitForTimeout(300);
 /* 2. leçon « Reconnaître les empreintes » : galerie de schémas (avec chien et castor) */
 await T_(p,'home');await p.click('[data-theme=faune]');await p.waitForTimeout(250);await p.click('[data-lesson="faune.traces"]');await p.waitForTimeout(400);
 const gal=await p.$$eval('.gal img',a=>a.map(i=>i.naturalWidth>0&&i.classList.contains('sch')));ok(gal.length===18&&gal.every(Boolean),'leçon : '+gal.length+' schémas dans les galeries');
 await p.screenshot({path:SH+`/s4-lecon-${W}.png`,fullPage:false});await (await p.$('.gal'))?.scrollIntoViewIfNeeded();await p.screenshot({path:SH+`/s5-galerie-${W}.png`});
 /* 3. question texte : mots à connaître dépliés (banc national d’épreuve) */
 await p.goto('http://app.test/');await p.waitForTimeout(500);await p.click('[data-theme=armes]');await p.waitForTimeout(200);await p.click('[data-lesson="armes.balist"]');await p.waitForTimeout(300);
 await p.click('[data-run=sub]');await p.waitForTimeout(300);let shot=false,seen=[];
 for(let k=0;k<14&&!(await p.$('.result'));k++){
   const qt=await p.textContent('#qtext');await tap2('.opt >> nth=0');await p.waitForTimeout(150);
   const lx=await p.$$eval('.lex p b',a=>a.map(x=>x.textContent));seen.push(qt.slice(0,40)+' → '+lx.join(', '));
   if(!shot&&lx.some(t=>/Banc national/.test(t))){shot=true;await p.screenshot({path:SH+`/s6-banc-${W}.png`,fullPage:true})}
   await p.waitForTimeout(550);await p.click('[data-next]').catch(()=>{});await p.waitForTimeout(250)}
 console.log(seen.join('\n'));ok(shot,'« Banc national d’épreuve » expliqué dans le corrigé');
 /* 4. page Lexique */
 await p.goto('http://app.test/');await p.waitForTimeout(500);await T_(p,'more');await p.click('[data-view=lexique]');await p.waitForTimeout(200);
 const nlex=await p.$$eval('.lexall p',a=>a.length);ok(nlex>150,'page Lexique : '+nlex+' mots');await p.screenshot({path:SH+`/s7-page-lexique-${W}.png`});
 /* 5. crédits : uniquement les photos */
 await p.click('.lbar [data-home]');await T_(p,'more');await p.click('[data-view=credits]');await p.waitForTimeout(200);const ncr=await p.$$eval('.crow',a=>a.length);ok(ncr>=236+240,'crédits : '+ncr+' photos (sans les schémas)');
 ok(errs.length===0,'aucune erreur JS'+(errs.length?' : '+errs.join(' | '):''));
 await b.close();console.log(fails?fails+' échec(s)':'tout est bon');process.exit(fails?1:0)})();
