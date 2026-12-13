// Thème de Noël : en-tête, neige, cadeau, bonnet offert, réglage ; captures clair et sombre
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const WWW=process.env.WWW||'/home/claude/apkbuild/src/site',SH='/home/claude/apkbuild/shots/hub';
const live=fs.readFileSync('/root/.claude/projects/-home-claude/147d1132-5572-558d-a433-54683563667f/tool-results/artifact-670aaaf8-1796659915-bee3.html','utf8');const head=live.slice(0,live.indexOf('<body>')+6);
const types={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.mp3':'audio/mpeg'};
(async()=>{const b=await chromium.launch();let fails=0;const ok=(c,m)=>{console.log((c?'OK  ':'ÉCHEC ')+m);if(!c)fails++};
 for(const cs of ['light','dark']){
 const ctx=await b.newContext({viewport:{width:412,height:900},isMobile:true,hasTouch:true,colorScheme:cs,deviceScaleFactor:2});
 await ctx.addInitScript(()=>{try{if(!localStorage.getItem('chasse-noel'))localStorage.setItem('chasse-noel','force')}catch(e){}});
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!=='n.test')return r.abort();
   const f=path.join(WWW,decodeURIComponent(u.pathname==='/'?'index.html':u.pathname));if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
   let body=fs.readFileSync(f,f.endsWith('.html')?'utf8':undefined);if(f.endsWith('index.html'))body=head+body.replace('/* ---------- vues ---------- */','window.__L=()=>L;window.__BY=()=>BY;window.__S=()=>S;')+'</body></html>';
   return r.fulfill({status:200,contentType:types[path.extname(f)]||'application/octet-stream',body})});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('https://n.test/');await p.waitForTimeout(700);
 ok(await p.isVisible('.forest.xm .star'),cs+' : sapins décorés avec étoile');ok(await p.isVisible('body>.snow'),cs+' : neige qui tombe');
 ok(await p.evaluate(()=>__S().g.own.bonnet&&__S().g.wear.head==='bonnet'),cs+' : bonnet de Noël offert et porté');ok(/Joyeux Noël|Bonne année/.test(await p.textContent('.banner.xmb')),cs+' : bannière de vœux');
 await p.screenshot({path:`${SH}/xmas-${cs}-accueil.png`});
 // une série pour atteindre l'objectif : cadeau du jour
 await p.click('[data-dismissgift]');await p.click('[data-tab=more]');await p.click('[data-goal="10"]');
 ok(await p.isVisible('[data-noel]'),cs+' : réglage « Décor de Noël »');await p.click('[data-tab=home]');
 await p.click('.today [data-run=mix]');await p.waitForTimeout(200);ok(!(await p.evaluate(()=>document.documentElement.classList.contains('snowing'))),cs+' : pas de neige pendant une série');
 for(let i=0;i<10;i++){const j=await p.evaluate(()=>{const L=__L();return __BY()[L.ids[L.i]].a});await p.click(`.opt[data-opt="${j}"]`);await p.click('[data-next]');await p.waitForTimeout(90);await p.click('[data-next]');await p.waitForTimeout(110)}
 await p.waitForTimeout(600);ok(/Ton cadeau du jour/.test(await p.textContent('.result')),cs+' : cadeau du jour au bilan');
 await p.click('.chestc [data-chest]');await p.waitForTimeout(1300);await p.screenshot({path:`${SH}/xmas-${cs}-cadeau.png`});await p.click('[data-ovclose]');
 // désactiver le décor
 await p.click('[data-quit]');await p.click('[data-tab=more]');await p.click('[data-noel="0"]');await p.click('[data-tab=home]');await p.waitForTimeout(200);
 ok(!(await p.$('.forest.xm'))&&!(await p.evaluate(()=>document.documentElement.classList.contains('snowing'))),cs+' : décor désactivable');
 ok(!errs.length,cs+' : aucune erreur JS '+errs.join(' | '));await ctx.close()}
 await b.close();console.log(fails?fails+' échec(s)':'tout est bon');process.exit(fails?1:0)})();
