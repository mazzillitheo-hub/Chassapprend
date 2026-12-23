require('./calm');/* Remise à zéro : double confirmation, rien n'est effacé par erreur, et rien ne revient ensuite (compte en ligne, anciennes versions, progression intégrée à l'APK) */
const {chromium}=require('playwright');const N=require('./nav.js');const fs=require('fs'),path=require('path');
const MODE=process.argv[2]||'web';const B='/home/claude/apkbuild';
const WWW=MODE==='apk'?B+'/proj/assets/www':B+'/src/site';const HOST=MODE==='apk'?'appassets.androidplatform.net':'app.test';
const live=fs.readFileSync('/root/.claude/projects/-home-claude/147d1132-5572-558d-a433-54683563667f/tool-results/artifact-670aaaf8-1796659915-bee3.html','utf8');
const head=live.slice(0,live.indexOf('<body>')+6);
const seed=fs.readFileSync(B+'/seed.json','utf8');
const types={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.png':'image/png','.css':'text/css','.woff2':'font/woff2'};
const T_=async(p,t)=>{const b=await p.$('[data-tab='+t+']');if(b){await b.click();await p.waitForTimeout(150)}};
(async()=>{const b=await chromium.launch();let fails=0;const ok=(c,m)=>{console.log((c?'OK  ':'ÉCHEC ')+m);if(!c)fails++};
 const ctx=await b.newContext({viewport:{width:412,height:841},isMobile:true,hasTouch:true});
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!==HOST)return r.abort();
   const f=path.join(WWW,decodeURIComponent(u.pathname==='/'?'index.html':u.pathname));if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
   let body=fs.readFileSync(f);if(MODE==='web'&&f.endsWith('index.html'))body=head+body+'</body></html>';
   return r.fulfill({status:200,contentType:types[path.extname(f)]||'application/octet-stream',body})});
 /* web : faux compte en ligne qui contient l'ancienne progression (sans date de remise à zéro) + vieille sauvegarde v2 dans le navigateur */
 if(MODE==='web')await ctx.addInitScript(seedTxt=>{
   if(!sessionStorage.getItem('init')){sessionStorage.setItem('init','1');localStorage.setItem('chasse-v3',seedTxt);localStorage.setItem('chasse-v2',JSON.stringify({m:{'secu.tir.0':3},last:'2026-11-30',streak:2,xp:300}))}
   const store=window.__store=JSON.parse(localStorage.getItem('fake-remote')||seedTxt);window.__writes=0;
   const subs=[];const snap=()=>({exists:true,data:()=>JSON.parse(JSON.stringify(window.__store)),metadata:{fromCache:false,hasPendingWrites:false}});
   const doc={set:async v=>{window.__writes++;window.__store=v;localStorage.setItem('fake-remote',JSON.stringify(v));setTimeout(()=>subs.forEach(f=>f(snap())),30)},onSnapshot:(f)=>{subs.push(f);setTimeout(()=>f(snap()),50);return ()=>{}}};
   window.claude={use:async n=>n==='db'?{doc:()=>doc}:n==='user'?{id:async()=>'u1'}:null};
 },seed);
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 const url=`https://${HOST}/index.html`;await p.goto(url);await p.waitForTimeout(700);
 const stat=async()=>{await N(p,'more');const x=(await p.textContent('.rk small')).match(/^(\d+) XP/)[1];await N(p,'home');const j=(await p.textContent('.sctop .pill')).trim();await N(p,'lessons');const m=(await p.textContent('.ph .ps')).match(/(\d+)\/\d+ questions/)[1];return `${x} | ${j} j | ${m}`};
 const s0=await stat();ok(/\| 415$/.test(s0),'avant : '+s0);
 await N(p,'reglages');await p.click('[data-view=reset]');await p.waitForTimeout(150);
 const t1=await p.textContent('main');ok(/415 questions maîtrisées/.test(t1)&&/étape 1 sur 2/.test(t1),'étape 1 : le détail de ce qui sera effacé est affiché');
 if(MODE==='web')ok(/sur ton compte/.test(t1),'étape 1 : précise que le compte en ligne sera aussi effacé');else ok(/sur ce téléphone/.test(t1),'étape 1 : précise « sur ce téléphone »');
 await p.screenshot({path:B+`/shots/rz1-${MODE}.png`});
 await p.click('.rzb [data-home]');await p.waitForTimeout(150);ok(/\| 415$/.test(await stat()),'« Annuler » : rien n’est effacé');
 /* double tap rapide sur « Oui, tout effacer » : ne doit pas tout effacer */
 await N(p,'reglages');await p.click('[data-view=reset]');await p.waitForTimeout(150);
 const box=await (await p.$('[data-rz="1"]')).boundingBox();const cx=box.x+box.width/2,cy=box.y+box.height/2;
 await p.mouse.click(cx,cy);await p.waitForTimeout(80);await p.mouse.click(cx,cy);await p.waitForTimeout(80);await p.mouse.click(cx,cy);await p.waitForTimeout(200);
 const t2=await p.textContent('main');ok(/Dernière confirmation/.test(t2)&&!(await p.$('.home')),'triple tap au même endroit : on reste à l’étape 2, rien d’effacé');
 ok(await p.$eval('[data-rz="2"]',e=>e.disabled),'étape 2 : le bouton final est inactif pendant 1,2 s');
 await p.screenshot({path:B+`/shots/rz2-${MODE}.png`});
 if(MODE==='apk'){ok(await p.evaluate(()=>window.__back())===true&&!!(await p.$('.home')),'retour Android à l’étape 2 : accueil, rien d’effacé');ok(/\| 415$/.test(await stat()),'progression intacte');await N(p,'reglages');await p.click('[data-view=reset]');await p.click('[data-rz="1"]')}
 await p.waitForTimeout(1300);ok(!(await p.$eval('[data-rz="2"]',e=>e.disabled)),'après 1,2 s : le bouton final devient actif');
 await p.click('[data-rz="2"]');await p.waitForTimeout(400);
 const s1=await stat();ok(/^0 \| 0 j \| 0$/.test(s1),'après : '+s1);
 await T_(p,'home');ok(/Progression remise à zéro/.test(await p.textContent('main')),'bandeau « Progression remise à zéro »');
 await p.screenshot({path:B+`/shots/rz3-${MODE}.png`});
 const ls=await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('chasse-v3'));return {rz:s.rz>0,p:Object.keys(s.p).length,log:s.log.length,ex:s.ex.length,sess:s.sess}});
 ok(ls.rz&&ls.p===0&&ls.log===0&&ls.ex===0&&!ls.sess,'stockage local vidé : '+JSON.stringify(ls));
 if(MODE==='web'){await p.waitForTimeout(600);const r=await p.evaluate(()=>({rz:window.__store.rz>0,p:Object.keys(window.__store.p).length,w:window.__writes}));ok(r.rz&&r.p===0,'compte en ligne vidé : '+JSON.stringify(r))}
 /* on rejoue : une réponse après la remise à zéro est bien gardée */
 await N(p,'home');await p.click('[data-run=reco]');await p.waitForTimeout(250);await p.click('.opt >> nth=0',{force:true});await p.waitForTimeout(80);await p.click('.opt >> nth=0',{force:true});await p.waitForTimeout(400);
 await p.click('[data-quit]').catch(()=>{});await p.waitForTimeout(300);
 /* relance : ni le compte, ni la sauvegarde v2, ni la progression intégrée à l'APK ne reviennent */
 await p.reload();await p.waitForTimeout(900);
 const after=await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('chasse-v3'));return {p:Object.keys(s.p).length,day:s.day.n,log:s.log.length}});
 ok(after.p===1&&after.day===1&&after.log===0,'après relance : seule la réponse donnée après la remise à zéro est là '+JSON.stringify(after));
 ok(/\| [01]$/.test(await stat()),'après relance : '+await stat());
 if(MODE==='web'){/* un autre appareil resté sur l'ancienne progression se synchronise : il est remis à zéro lui aussi */
   const p2=await ctx.newPage();await p2.addInitScript(sd=>{localStorage.setItem('chasse-v3',sd)},seed);
   await p2.goto(url);await p2.waitForTimeout(900);const s2=await p2.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem('chasse-v3')).p).length+' questions');
   ok(/^[01] questions/.test(s2),'autre appareil avec l’ancienne progression : remis à zéro à la synchro ('+s2+')');await p2.close()}
 ok(errs.length===0,'aucune erreur JS'+(errs.length?' : '+errs.join(' | '):''));
 await b.close();console.log(fails?fails+' échec(s)':'tout est bon');process.exit(fails?1:0)})();
