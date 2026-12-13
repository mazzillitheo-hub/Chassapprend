// Photos : agrandissement au toucher (question et corrigé) sans passer à la suite ; photo de l'animal choisi par erreur
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const WWW=process.env.WWW||'/home/claude/apkbuild/src/site',SH='/home/claude/apkbuild/shots/hub';
const live=fs.readFileSync('/root/.claude/projects/-home-claude/147d1132-5572-558d-a433-54683563667f/tool-results/artifact-670aaaf8-1796659915-bee3.html','utf8');const head=live.slice(0,live.indexOf('<body>')+6);
const types={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.mp3':'audio/mpeg'};
(async()=>{const b=await chromium.launch();let fails=0;const ok=(c,m)=>{console.log((c?'OK  ':'ÉCHEC ')+m);if(!c)fails++};
 const ctx=await b.newContext({viewport:{width:412,height:860},isMobile:true,hasTouch:true});
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!=='n.test')return r.abort();
   const f=path.join(WWW,decodeURIComponent(u.pathname==='/'?'index.html':u.pathname));if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
   let body=fs.readFileSync(f,f.endsWith('.html')?'utf8':undefined);if(f.endsWith('index.html'))body=head+body.replace('/* ---------- vues ---------- */','window.__L=()=>L;window.__BY=()=>BY;window.__R=()=>render();window.__A=()=>({ALL,NALL,phKey});')+'</body></html>';
   return r.fulfill({status:200,contentType:types[path.extname(f)]||'application/octet-stream',body})});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('https://n.test/');await p.waitForTimeout(500);
 // série « reconnaître les animaux »
 await p.click('[data-tab=train]');await p.click('.mode [data-run=reco]');await p.waitForTimeout(300);
 const i0=await p.evaluate(()=>__L().i);
 await p.tap('.fitcard .qimg img');await p.waitForTimeout(250);ok(await p.isVisible('.zoom img')&&!(await p.$('.zoom.multi')),'question : la photo s’agrandit (seule)');
 await p.tap('.zoom .zimg img');await p.waitForTimeout(200);ok(await p.evaluate(()=>document.querySelector('.zoom').classList.contains('z2')),'toucher la photo agrandie : zoom ×2');
 await p.screenshot({path:`${SH}/zoom-z2.png`});
 await p.tap('.zoom .zx');await p.waitForTimeout(300);ok(!(await p.$('.zoom')),'la croix referme');
 // mauvaise réponse
 const j=await p.evaluate(()=>{const L=__L(),q=__BY()[L.ids[L.i]],A=__A();for(let k=0;k<q.o.length;k++)if(k!==q.a&&A.phKey(q.o[k]))return k;return (q.a+1)%q.o.length});
 await p.click(`.opt[data-opt="${j}"]`);await p.click('[data-next]');await p.waitForTimeout(400);
 ok(await p.isVisible('.duo .ko img'),'corrigé : photo de l’animal choisi par erreur');
 await p.waitForTimeout(600);await p.tap('.duo .ko img');await p.waitForTimeout(300);
 ok((await p.$$('.zoom.multi .zpane')).length===2&&/Bonne réponse/.test(await p.textContent('.zoom .zpane.ok'))&&/Ta réponse/.test(await p.textContent('.zoom .zpane.ko')),'corrigé : les deux photos agrandies pour comparer');
 await p.screenshot({path:`${SH}/zoom-compare.png`});
 await p.tap('.zoom .zpane.ko img');await p.waitForTimeout(200);ok(await p.evaluate(()=>{const z=document.querySelector('.zoom');return z.classList.contains('solo')&&getComputedStyle(z.querySelector('.zpane.ok')).display==='none'}),'toucher une photo l’affiche seule');
 await p.tap('.zoom .zpane.ko img');await p.waitForTimeout(200);ok(await p.evaluate(()=>document.querySelector('.zoom').classList.contains('z2')),'… puis zoome');
 await p.evaluate(()=>window.__closeZoom());await p.evaluate(()=>window.__closeZoom());await p.waitForTimeout(150);ok(await p.evaluate(()=>{const z=document.querySelector('.zoom');return z&&!z.classList.contains('solo')&&!z.classList.contains('z2')}),'retour : d’abord le zoom, puis la comparaison');ok((await p.evaluate(()=>__L().i))===i0,'… sans passer à la question suivante');
 await p.screenshot({path:`${SH}/zoom-corrige.png`});
 await p.evaluate(()=>window.__closeZoom());await p.waitForTimeout(250);ok(!(await p.$('.zoom')),'le retour Android referme ensuite la photo');
 await p.tap('.vhead');await p.waitForTimeout(400);ok((await p.evaluate(()=>__L().i))!==i0,'un toucher ailleurs passe bien à la suite');
 // question écrite ratée : photo de l'animal choisi
 await p.click('[data-quit]');await p.waitForTimeout(200);if(await p.isVisible('[data-quit]'))await p.click('[data-quit]');
 const tq=await p.evaluate(()=>{const A=__A();for(const q of A.ALL){if(q.img||q.snd)continue;for(let j=0;j<q.o.length;j++)if(j!==q.a&&A.phKey(q.o[j])&&A.phKey(q.o[q.a]))return {id:q.id,j}}return null});
 ok(!!tq,'question écrite avec des animaux trouvée : '+(tq&&tq.id));
 await p.goto('https://n.test/');await p.waitForTimeout(400);await p.click('.today [data-run=mix]');await p.waitForTimeout(300);
 await p.evaluate(id=>{const L=__L();L.ids[L.i]=id;L.order[L.i]=__BY()[id].o.map((_,k)=>k);__R()},tq.id);await p.waitForTimeout(200);
 await p.click(`.opt[data-opt="${tq.j}"]`);await p.click('[data-next]');await p.waitForTimeout(400);
 ok((await p.$$('.fbduo img')).length===2,'question écrite : bonne réponse et réponse choisie en photo');
 await p.screenshot({path:`${SH}/duo-ecrit.png`,fullPage:true});
 await p.waitForTimeout(600);await p.tap('.fbduo .ko img');await p.waitForTimeout(300);ok((await p.$$('.zoom.multi .zpane')).length===2,'question écrite : les deux photos agrandies pour comparer');
 ok(!errs.length,'aucune erreur JS '+errs.join(' | '));
 await b.close();console.log(fails?fails+' échec(s)':'tout est bon');process.exit(fails?1:0)})();
