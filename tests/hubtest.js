require('./calm');// Hubert et les bonus : série sans faute, combos, coffre du jour, quêtes, badges, rang, garde-robe ; captures clair/sombre
const {chromium}=require('playwright');const N=require('./nav.js');const fs=require('fs'),path=require('path');
const WWW=process.env.WWW||'/home/claude/apkbuild/src/site',SH='/home/claude/apkbuild/shots/hub',CS=process.env.CS||'light';
const live=fs.readFileSync('/root/.claude/projects/-home-claude/147d1132-5572-558d-a433-54683563667f/tool-results/artifact-670aaaf8-1796659915-bee3.html','utf8');const head=live.slice(0,live.indexOf('<body>')+6);
const types={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.mp3':'audio/mpeg'};
(async()=>{const b=await chromium.launch();let fails=0;const ok=(c,m)=>{console.log((c?'OK  ':'ÉCHEC ')+m);if(!c)fails++};
 const ctx=await b.newContext({viewport:{width:412,height:900},isMobile:true,hasTouch:true,colorScheme:CS});
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!=='n.test')return r.abort();
   const f=path.join(WWW,decodeURIComponent(u.pathname==='/'?'index.html':u.pathname));if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
   let body=fs.readFileSync(f,f.endsWith('.html')?'utf8':undefined);if(f.endsWith('index.html'))body=head+body.replace('/* ---------- vues ---------- */','window.__L=()=>L;window.__BY=()=>BY;window.__S=()=>S;')+'</body></html>';
   return r.fulfill({status:200,contentType:types[path.extname(f)]||'application/octet-stream',body})});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('https://n.test/');await p.waitForTimeout(600);
 ok(await p.isVisible('.schub .hub svg'),'Hubert se présente au premier lancement');
 await p.screenshot({path:`${SH}/${CS}-1-accueil-vide.png`});
 // objectif à 10 pour atteindre l'objectif en une série
 await N(p,'reglages');await p.click('[data-goal="10"]');await N(p,'more');
 ok((await p.$$('.qst')).length===3,'3 quêtes du jour');await N(p,'home');
 await p.click('.rev');await p.waitForTimeout(250);
 const answer=async(good)=>{const j=await p.evaluate(g=>{const L=__L(),q=__BY()[L.ids[L.i]];return g?q.a:(q.a+1)%q.o.length},good);await p.click(`.opt[data-opt="${j}"]`);await p.click('[data-next]');await p.waitForTimeout(140)};
 for(let i=0;i<10;i++){await answer(true);
   if(i===0){ok(await p.isVisible('.fb .hub .b-happy, .vhead .hub .b-happy'),'Hubert content après une bonne réponse');await p.screenshot({path:`${SH}/${CS}-2-bonne.png`})}
   if(i===4){const c=await p.textContent('.combo').catch(()=>'');ok(/Combo ×5/.test(c),'combo ×5 annoncé : '+c.trim());await p.screenshot({path:`${SH}/${CS}-3-combo.png`})}
   await p.click('[data-next]');await p.waitForTimeout(160)}
 await p.waitForTimeout(500);
 const rt=(await p.textContent('.result')).replace(/\s+/g,' ');
 ok(/Sans faute/.test(rt),'bilan sans faute');
 ok(/\+140 XP|\+<b>140|140 XP/.test(rt)||/Combos \+20/.test(rt)&&/Sans faute \+20/.test(rt),'XP : 100 + combos 20 + sans faute 20 → '+(rt.match(/\+\d+ XP[^Q]{0,60}/)||[''])[0]);
 ok(!!(await p.waitForSelector('.confetti',{timeout:5000}).catch(()=>null)),'confettis');
 ok(/Premiers pas/.test(rt)&&/Sans faute/.test(rt),'badges Premiers pas et Sans faute gagnés');
 ok(await p.isVisible('.chestc [data-chest]'),'coffre du jour proposé (objectif atteint)');
 await p.waitForTimeout(1200);await p.screenshot({path:`${SH}/${CS}-4-bilan.png`,fullPage:true});
 const gl0=await p.evaluate(()=>{const g=__S().g;return g.gl.e-g.gl.s});
 await p.click('.chestc [data-chest]');await p.waitForTimeout(1300);ok(await p.isVisible('.ovl.open .prize'),'coffre ouvert : '+(await p.textContent('.prize')).replace(/\s+/g,' ').trim());
 await p.screenshot({path:`${SH}/${CS}-5-coffre.png`});
 await p.click('[data-ovclose]');await p.waitForTimeout(200);ok(!(await p.isVisible('.ovl')),'coffre refermé');
 const gl1=await p.evaluate(()=>{const g=__S().g;return g.gl.e-g.gl.s});ok(gl1>=gl0,'glands : '+gl0+' → '+gl1);
 ok(!(await p.isVisible('.chestc [data-chest]')),'le coffre ne se rouvre pas le même jour');
 // accueil après la série
 await p.click('[data-quit]');await p.waitForTimeout(300);
 ok(await p.isVisible('.schub .hub'),'Hubert sur l’accueil : '+(await p.textContent('.say')).trim());await p.screenshot({path:`${SH}/${CS}-6-accueil.png`,fullPage:true});
 // profil et garde-robe
 await p.click('.pill.gl');await p.waitForTimeout(250);ok(/Marcassin/.test(await p.textContent('.rk h1')),'profil : rang Marcassin');
 ok((await p.$$('.bdg.on')).length>=2,'au moins 2 badges obtenus');
 const can=await p.$('[data-buy="bonnet"]:not([disabled])');
 if(can){await can.click();await p.waitForTimeout(300);ok(await p.evaluate(()=>__S().g.wear.head==='bonnet'),'bonnet acheté et porté')}else console.log('  (pas assez de glands pour le bonnet : '+gl1+')');
 await p.screenshot({path:`${SH}/${CS}-7-profil.png`,fullPage:true});
 // une erreur : Hubert déçu, cœur perdu
 await N(p,'home');await p.click('.q4 [data-run=reco]').catch(()=>{});await p.click('[data-quit]');await N(p,'train');await p.click('[data-run=theme10][data-t=lois]');await p.waitForTimeout(250);await answer(false);
 ok(await p.isVisible('.fb .hub .b-sad, .vhead .hub .b-sad'),'Hubert déçu après une erreur');ok(await p.isVisible('.hearts.hit'),'cœur perdu animé');
 await p.screenshot({path:`${SH}/${CS}-8-erreur.png`});
 // la progression garde tout après rechargement
 await p.goto('https://n.test/');await p.waitForTimeout(500);
 const g=await p.evaluate(()=>{const g=__S().g;return {ns:g.ns,pf:g.pf,bc:g.bc,bd:Object.keys(g.bd).length,q:g.q.ids.length,ch:g.ch}});ok(g.ns>=1&&g.pf===1&&g.bc>=10&&g.bd>=2&&g.q===3&&!!g.ch,'état gardé : '+JSON.stringify(g));
 ok(!errs.length,'aucune erreur JS '+errs.join(' | '));
 await b.close();console.log(fails?fails+' échec(s)':'tout est bon');process.exit(fails?1:0)})();
