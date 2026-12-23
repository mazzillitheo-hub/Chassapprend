require('./calm');// Retour haptique : bon motif pour chaque action (via la passerelle Android simulée), Hubert qui grandit au passage de rang
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const WWW=process.env.WWW||'/home/claude/apkbuild/src/site',SH='/home/claude/apkbuild/shots/hub';
const live=fs.readFileSync('/root/.claude/projects/-home-claude/147d1132-5572-558d-a433-54683563667f/tool-results/artifact-670aaaf8-1796659915-bee3.html','utf8');const head=live.slice(0,live.indexOf('<body>')+6);
const types={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.mp3':'audio/mpeg'};
(async()=>{const b=await chromium.launch();let fails=0;const ok=(c,m)=>{console.log((c?'OK  ':'ÉCHEC ')+m);if(!c)fails++};
 const ctx=await b.newContext({viewport:{width:412,height:900},isMobile:true,hasTouch:true});
 await ctx.addInitScript(()=>{window.HapticAndroid={hap:s=>(window.__H=window.__H||[]).push(s)}});
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!=='n.test')return r.abort();
   const f=path.join(WWW,decodeURIComponent(u.pathname==='/'?'index.html':u.pathname));if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
   let body=fs.readFileSync(f,f.endsWith('.html')?'utf8':undefined);if(f.endsWith('index.html'))body=head+body.replace('/* ---------- vues ---------- */','window.__L=()=>L;window.__BY=()=>BY;window.__S=()=>S;window.__HAP=()=>HAP;')+'</body></html>';
   return r.fulfill({status:200,contentType:types[path.extname(f)]||'application/octet-stream',body})});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('https://n.test/');await p.waitForTimeout(500);
 const kinds=async()=>p.evaluate(()=>{const H=__HAP(),inv={};for(const k in H)inv[H[k][0].join(',')+';'+H[k][1].join(',')]=k;const out=(window.__H||[]).map(s=>inv[s]||'?'+s);window.__H=[];return out});
 // Hubert marcassin au départ
 ok(await p.evaluate(()=>!!document.querySelector('.schub .hub svg path[stroke="#F3D7AC"], .schub .hub svg g[stroke="#F3D7AC"]')),'au départ, Hubert est un marcassin rayé');
 await p.click('.gear');await kinds();await p.click('[data-goal="10"]');ok((await kinds()).join()==='sel','réglage : petite sélection');
 await p.click('[data-tab=home]');ok((await kinds()).join()==='sel','onglet : petite sélection');
 // presque Bête rousse (300 XP) : la série va faire passer le rang
 await p.evaluate(()=>{__S().xb=250});
 await p.click('.rev');await p.waitForTimeout(250);ok((await kinds()).join()==='tap','lancer une série : action');
 const answer=async good=>{const j=await p.evaluate(g=>{const L=__L(),q=__BY()[L.ids[L.i]];return g?q.a:(q.a+1)%q.o.length},good);await p.click(`.opt[data-opt="${j}"]`);await p.click('[data-next]');await p.waitForTimeout(450)};
 await answer(false);let k=await kinds();ok(k[0]==='sel'&&k[1]==='ko','mauvaise réponse : sélection puis erreur ('+k+')');await p.click('[data-next]');await p.waitForTimeout(150);await kinds();
 const seq=[];for(let i=1;i<11;i++){await answer(true);seq.push((await kinds()).filter(x=>x!=='sel'));await p.click('[data-next]');await p.waitForTimeout(150)}
 ok(seq.slice(0,4).every(x=>x[0]==='ok'),'bonnes réponses : motif « bonne réponse »');
 ok(seq[4][0]==='combo','5e bonne réponse d’affilée : motif combo ('+seq[4]+')');
 console.log('  motifs pendant la série : '+seq.map(x=>x.join('+')).join(' '));
 await p.waitForSelector('.evo.open',{timeout:8000}).catch(()=>{});k=await kinds();ok(k.includes('level'),'passage de rang : motif « niveau » ('+k+')');await p.click('.evo [data-ovclose]');await p.waitForTimeout(350);ok(!(await p.$('.evo')),'la grande scène du nouveau rang se referme');
 ok(await p.isVisible('.rkup .grow .old')&&/Hubert a grandi/.test(await p.textContent('.rkup')),'Hubert grandit : ancien et nouveau dessin côte à côte');
 ok(/Bête rousse/.test(await p.textContent('.rkup')),'nouveau rang : Bête rousse');
 await p.waitForTimeout(1500);await p.screenshot({path:`${SH}/rang-passe.png`});
 if(await p.isVisible('.chestc [data-chest]')){await p.click('.chestc [data-chest]');await p.waitForTimeout(1200);k=await kinds();ok(k[0]==='shake'&&k.includes('open'),'coffre : secousses puis ouverture ('+k+')');await p.click('[data-ovclose]')}
 // garde-robe : achat
 await p.goto('https://n.test/');await p.waitForTimeout(400);await p.evaluate(()=>{__S().g.gl.e+=200});await p.click('[data-tab=more]');await p.$$eval('details.moredt',a=>a.forEach(x=>x.open=true));await kinds();
 await p.click('[data-buy="lunettes"]');await p.waitForTimeout(200);ok((await kinds()).includes('gain'),'achat : motif gain');
 ok((await p.$$('.ranks .rmini')).length===7&&(await p.$$('.ranks .rmini.hid')).length===5,'profil : un Hubert par rang, les rangs à venir en silhouette');
 await p.screenshot({path:`${SH}/profil-rangs.png`,fullPage:true});
 // vibrations coupées : plus rien
 await p.click('.gear');await p.click('[data-vib="0"]');await kinds();await p.click('[data-tab=home]');ok((await kinds()).length===0,'vibrations désactivées : aucun motif');
 // iPhone : la page envoie le nom du motif à l'appli
 const p2=await ctx.newPage();await p2.addInitScript(()=>{window.webkit={messageHandlers:{haptic:{postMessage:k=>(window.__I=window.__I||[]).push(k)}}}});await p2.goto('https://n.test/');await p2.waitForTimeout(400);
 await p2.evaluate(()=>{try{localStorage.setItem('chasse-vib','1')}catch(e){}});await p2.reload();await p2.waitForTimeout(400);
 await p2.click('[data-tab=lessons]');ok((await p2.evaluate(()=>window.__I||[])).join()==='sel','iPhone : le nom du motif est envoyé à l’appli');
 ok(!errs.length,'aucune erreur JS '+errs.join(' | '));
 await b.close();console.log(fails?fails+' échec(s)':'tout est bon');process.exit(fails?1:0)})();
