require('./calm');// Commandes à portée de pouce : le bouton principal doit être visible sans défiler (question, corrigé, leçon)
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const WWW=process.env.WWW||'/home/claude/apkbuild/src/site',SH='/home/claude/apkbuild/shots/reach';fs.mkdirSync(SH,{recursive:true});
const live=fs.readFileSync('/root/.claude/projects/-home-claude/147d1132-5572-558d-a433-54683563667f/tool-results/artifact-670aaaf8-1796659915-bee3.html','utf8');const head=live.slice(0,live.indexOf('<body>')+6);
const types={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.mp3':'audio/mpeg'};
const VP=(process.env.VP||'375x667,390x844,412x860').split(',').map(s=>s.split('x').map(Number));
(async()=>{const b=await chromium.launch();let fails=0,n=0;const bad=[];
 for(const [w,h] of VP){
 const ctx=await b.newContext({viewport:{width:w,height:h},isMobile:true,hasTouch:true});
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!=='n.test')return r.abort();
   const f=path.join(WWW,decodeURIComponent(u.pathname==='/'?'index.html':u.pathname));if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
   let body=fs.readFileSync(f,f.endsWith('.html')?'utf8':undefined);if(f.endsWith('index.html'))body=head+body.replace('/* ---------- vues ---------- */','window.__L=()=>L;window.__BY=()=>BY;window.__R=()=>render();window.__A=()=>({ALL,NALL,phKey,T});')+'</body></html>';
   return r.fulfill({status:200,contentType:types[path.extname(f)]||'application/octet-stream',body})});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('https://n.test/');await p.waitForTimeout(500);
 const vis=async(sel)=>p.evaluate(s=>{const e=[...document.querySelectorAll(s)].filter(x=>x.offsetParent||getComputedStyle(x).position==='fixed').pop();if(!e)return {none:1};window.scrollTo(0,0);const r=e.getBoundingClientRect(),H=innerHeight;
   const top=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {ok:r.top>=0&&r.bottom<=H+0.5&&(top===e||e.contains(top)||(top&&top.contains(e)&&top.closest('.act'))),b:Math.round(r.bottom),H,sh:document.documentElement.scrollHeight}},sel);
 // un échantillon de questions de chaque sorte
 const ids=await p.evaluate(()=>{const A=__A(),pick=(f,k)=>A.ALL.concat(A.NALL).filter(f).sort((a,b)=>(a.id>b.id?1:-1)).filter((_,i,a)=>i%Math.max(1,Math.floor(a.length/k))===0).slice(0,k).map(q=>q.id);
   return [...pick(q=>!q.img&&!q.snd,40),...pick(q=>q.img&&!q.k,12),...pick(q=>q.k,12),...pick(q=>q.snd,10)]});
 await p.click('.rev');await p.waitForTimeout(300);
 for(const id of ids){for(const wrong of [false,true]){
   await p.evaluate(id=>{const L=__L();L.i=0;L.checked=false;L.pick=null;L.ans=[];L.rv=null;L.ids[0]=id;L.order[0]=__BY()[id].o.map((_,k)=>k);__R()},id);await p.waitForTimeout(60);
   let r=await vis('[data-next]');n++;if(!r.ok&&!wrong){bad.push(`${w}x${h} question ${id} : bouton à ${r.b}px / ${r.H}`)}
   const j=await p.evaluate(([id,wrong])=>{const q=__BY()[id],A=__A();if(!wrong)return q.a;for(let k=0;k<q.o.length;k++)if(k!==q.a&&A.phKey(q.o[k]))return k;return (q.a+1)%q.o.length},[id,wrong]);
   await p.evaluate(j=>document.querySelector(`.opt[data-opt="${j}"]`).click(),j);await p.evaluate(()=>document.querySelector('[data-next]').click());await p.waitForTimeout(80);
   r=await vis('[data-next]');n++;if(!r.ok){bad.push(`${w}x${h} corrigé ${wrong?'raté':'juste'} ${id} : bouton à ${r.b}px / ${r.H} (page ${r.sh})`);if(bad.length<8)await p.screenshot({path:`${SH}/${w}-${id}-${wrong?'ko':'ok'}.png`})}
 }}
 // leçons
 await p.goto('https://n.test/');await p.waitForTimeout(300);
 const ls=await p.evaluate(()=>__A().T.flatMap(t=>t.subs.map(s=>t.id+'.'+s.id)));
 for(const l of ls){await p.evaluate(l=>{const b=document.createElement('button');b.dataset.lesson=l;document.querySelector('#app,main').appendChild(b);b.click()},l);await p.waitForTimeout(60);await p.$('main');
   const r=await vis('[data-run="sub"]');n++;if(!r.ok)bad.push(`${w}x${h} leçon ${l} : bouton à ${r.b}px / ${r.H}`)}
 if(errs.length)bad.push('erreurs JS '+errs.join(' | '));
 await ctx.close()}
 console.log(bad.slice(0,60).join('\n'));console.log(`${bad.length} cas hors de portée sur ${n}`);
 await b.close();process.exit(bad.length?1:0)})();
