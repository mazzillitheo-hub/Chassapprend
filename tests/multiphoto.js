require('./calm');const {chromium}=require('playwright');const N=require('./nav.js');const fs=require('fs'),path=require('path');
const WWW='/home/claude/apkbuild/src/site',HOST='app.test';
const live=fs.readFileSync('/root/.claude/projects/-home-claude/147d1132-5572-558d-a433-54683563667f/tool-results/artifact-670aaaf8-1796659915-bee3.html','utf8');
const head=live.slice(0,live.indexOf('<body>')+6);
const types={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.css':'text/css','.woff2':'font/woff2'};
const T_=async(p,t)=>{const b=await p.$('[data-tab='+t+']');if(b){await b.click();await p.waitForTimeout(150)}};
(async()=>{const b=await chromium.launch();let fails=0;const ok=(c,m)=>{console.log((c?'OK  ':'ÉCHEC ')+m);if(!c)fails++};
 const ctx=await b.newContext({viewport:{width:412,height:841},isMobile:true,hasTouch:true});
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!==HOST)return r.abort();
   const f=path.join(WWW,decodeURIComponent(u.pathname==='/'?'index.html':u.pathname));if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
   let body=fs.readFileSync(f);if(f.endsWith('index.html'))body=head+body+'</body></html>';
   return r.fulfill({status:200,contentType:types[path.extname(f)]||'application/octet-stream',body})});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('http://app.test/');await p.waitForTimeout(400);await N(p,'reglages');
 const t0=Date.now();await p.waitForFunction(()=>/\b(\d+)\/\1\b/.test(document.getElementById('pre')?.textContent||''),null,{timeout:120000}).catch(()=>{});
 const pre=await p.textContent('#pre');ok(/\b(\d+)\/\1\b/.test(pre)&&+pre.match(/(\d+)\//)[1]>490,'préchargement : '+pre+' en '+(Date.now()-t0)+' ms');
 /* leçon photos : vignettes + échange */
 await N(p,'faune');await p.click('[data-lesson="faune.photos"]').catch(async()=>{});
 await p.waitForTimeout(300);
 const nm=await p.$$eval('.sp .mini img',x=>x.length);ok(nm>0,'vignettes dans la leçon : '+nm);
 await p.screenshot({path:'/tmp/m1.png'});
 const before=await p.$eval('.sp',f=>[f.querySelector(':scope>img').src,f.querySelector('.cr').textContent]);
 await p.click('.sp .mini img >> nth=1');
 const after=await p.$eval('.sp',f=>[f.querySelector(':scope>img').src,f.querySelector('.cr').textContent,f.querySelectorAll('.mini img')[1].src]);
 ok(before[0]!==after[0]&&after[2]===before[0]&&before[1]!==after[1],'échange vignette ↔ grande photo, crédit : '+after[1].slice(0,60));
 await p.goto('http://app.test/');await p.waitForTimeout(400);
 /* coupure réseau pour les photos */ await ctx.route('**/img/**',r=>r.abort('internetdisconnected'));
 /* série reconnaissance : les photos varient d'une série à l'autre */
 const seen={};
 for(let run=0;run<6;run++){await p.click('[data-run=reco]');
   for(let k=0;k<12;k++){if(await p.$('.result'))break;await p.waitForTimeout(40);
     const im=await p.$eval('.qimg img',i=>[i.dataset.k,i.src,i.complete&&i.naturalWidth>0]).catch(()=>null);
     if(im){(seen[im[0]]=seen[im[0]]||new Set()).add(im[1]);if(!im[2]||!im[1].startsWith('blob:'))ok(false,'photo non chargée ou pas locale '+im[0]+' '+im[1].slice(0,30))}
     if(run===0&&k===1)await p.screenshot({path:'/tmp/m2.png'});
     if(!(await p.$('.fb, .vhead'))){await p.click('.opt >> nth=0');await p.click('[data-next]').catch(()=>{})}
     if(run===0&&k===1)await p.screenshot({path:'/tmp/m3.png'});
     await p.click('[data-next]').catch(()=>{})}
   await p.click('[data-quit]').catch(()=>{});await p.waitForTimeout(150);if(await p.$('[data-quit]'))await p.click('[data-quit]').catch(()=>{});await p.goto('http://app.test/');await p.waitForTimeout(300)}
 const multi=Object.values(seen).filter(s=>s.size>1).length;ok(multi>0,`espèces vues avec plusieurs photos : ${multi}/${Object.keys(seen).length}`);
 await N(p,'reglages');await p.click('[data-view=credits]');await p.waitForTimeout(200);ok(/Les \d+ photos/.test(await p.textContent('body')),'crédits : '+(await p.textContent('body')).match(/Les \d+ photos/));
 ok(errs.length===0,'aucune erreur JS '+errs.join(' | '));await b.close();console.log(fails?fails+' échec(s)':'Tout est bon')})();
