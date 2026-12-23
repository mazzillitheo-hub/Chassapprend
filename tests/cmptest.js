require('./calm');// Erreur sur un cri : les deux sons à comparer ; erreur sur une photo Nature : les deux photos ; captures en clair et en sombre
const {chromium}=require('playwright');const N=require('./nav.js');const fs=require('fs'),path=require('path');
const WWW=process.env.WWW||'/home/claude/apkbuild/src/site',SH='/home/claude/apkbuild/shots';
const live=fs.readFileSync('/root/.claude/projects/-home-claude/147d1132-5572-558d-a433-54683563667f/tool-results/artifact-670aaaf8-1796659915-bee3.html','utf8');const head=live.slice(0,live.indexOf('<body>')+6);
const types={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.mp3':'audio/mpeg'};
const T_=async(p,t)=>{const b=await p.$('[data-tab='+t+']');if(b){await b.click();await p.waitForTimeout(150)}};
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});let fails=0;const ok=(c,m)=>{console.log((c?'OK  ':'ÉCHEC ')+m);if(!c)fails++};
 for(const cs of ['light','dark']){
 const ctx=await b.newContext({viewport:{width:412,height:841},isMobile:true,hasTouch:true,colorScheme:cs});
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!=='n.test')return r.abort();
   const f=path.join(WWW,decodeURIComponent(u.pathname==='/'?'index.html':u.pathname));if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
   let body=fs.readFileSync(f);if(f.endsWith('index.html'))body=head+body+'</body></html>';
   return r.fulfill({status:200,contentType:types[path.extname(f)]||'application/octet-stream',body})});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('https://n.test/');await p.waitForTimeout(700);
 const bg=await p.evaluate(()=>getComputedStyle(document.body).backgroundColor);
 ok(cs==='dark'?bg==='rgb(12, 23, 18)':bg==='rgb(255, 255, 255)','fond '+cs+' : '+bg);
 // cri raté
 await N(p,'nature');await p.click('[data-run=natSnd]');await p.waitForTimeout(300);
 let bad=false;for(let t=0;t<10&&!bad;t++){const i=t%4===0?1:2;await p.locator('.opt').nth(i).click();await p.click('[data-next]');await p.waitForTimeout(250);
   bad=await p.isVisible('.fb.bad');if(!bad&&await p.isVisible('.fb')){await p.click('[data-next]');await p.waitForTimeout(250)}}
 ok(bad,'une réponse fausse sur un cri');
 const n=await p.$$eval('.sndcmp .snd',a=>a.length);ok(n===2,'deux lecteurs : bonne réponse et ta réponse ('+n+')');
 const labs=await p.$$eval('.sndcmp .snd b',a=>a.map(x=>x.textContent));ok(/Bonne réponse/.test(labs[0])&&/Ta réponse/.test(labs[1]||''),'libellés : '+labs.join(' | '));
 await p.click('.sndcmp .snd.bad [data-play]');await p.waitForTimeout(500);
 ok(await p.evaluate(()=>!!document.querySelector('.sndcmp .snd.bad .play.on')),'le cri choisi se joue ; on reste sur le corrigé');
 ok(await p.isVisible('.fb.bad'),'toujours sur le corrigé après ▶');
 await p.screenshot({path:`${SH}/cmp-snd-${cs}.png`});
 await p.click('.sndcmp .snd.bad [data-play]');await p.click('[data-quit]');await p.waitForTimeout(300);
 if(await p.isVisible('[data-quit]'))await p.click('[data-quit]');await p.waitForTimeout(300);
 await p.goto('https://n.test/');await p.waitForTimeout(600);
 // photo Nature ratée
 await N(p,'nature');await p.click('[data-run=natPh]');await p.waitForTimeout(400);
 let duo=false;for(let t=0;t<10&&!duo;t++){if(!(await p.locator('.opt').count()))break;await p.locator('.opt').nth(1).click();await p.click('[data-next]');await p.waitForTimeout(300);
   duo=await p.isVisible('.duo');if(!duo&&await p.isVisible('.vhead')){await p.click('[data-next]');await p.waitForTimeout(300)}}
 ok(duo,'photo ratée : la photo de l’animal choisi à côté de la bonne');
 await p.screenshot({path:`${SH}/cmp-photo-${cs}.png`});
 ok(!errs.length,'aucune erreur JS '+errs.join(' '));await ctx.close()}
 await b.close();console.log(fails?fails+' échec(s)':'tout est bon');process.exit(fails?1:0)})();
