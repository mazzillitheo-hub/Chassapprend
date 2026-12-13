// Audit d’accessibilité (axe-core) des principaux écrans, en clair et en sombre
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const WWW=process.env.WWW||'/home/claude/apkbuild/src/site';
const AXE=fs.readFileSync('/home/claude/.npm-global/lib/node_modules/axe-core/axe.min.js','utf8');
const live=fs.readFileSync('/root/.claude/projects/-home-claude/147d1132-5572-558d-a433-54683563667f/tool-results/artifact-670aaaf8-1796659915-bee3.html','utf8');const head=live.slice(0,live.indexOf('<body>')+6);
const types={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.mp3':'audio/mpeg'};
(async()=>{const b=await chromium.launch();const all={};
 for(const cs of ['light','dark']){
 const ctx=await b.newContext({viewport:{width:412,height:900},isMobile:true,hasTouch:true,colorScheme:cs});
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!=='n.test')return r.abort();
   const f=path.join(WWW,decodeURIComponent(u.pathname==='/'?'index.html':u.pathname));if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
   let body=fs.readFileSync(f);if(f.endsWith('index.html'))body=head+body+'</body></html>';
   return r.fulfill({status:200,contentType:types[path.extname(f)]||'application/octet-stream',body})});
 const p=await ctx.newPage();await p.goto('https://n.test/');await p.waitForTimeout(500);
 // un peu de progression pour faire apparaître tous les blocs
 await p.click('.today [data-run=mix]');await p.waitForTimeout(300);for(let i=0;i<4;i++){if(!(await p.isVisible('.opt'))){await p.screenshot({path:'/tmp/a11y-stuck.png'});console.log('bloqué à',i);break}await p.locator('.opt').nth(0).click();await p.click('[data-next]');await p.waitForTimeout(120);if(i<3&&await p.isVisible('[data-next]')){await p.click('[data-next]');await p.waitForTimeout(120)}}
 const shots=[['quiz-corrige',null],['accueil',async()=>{await p.goto('https://n.test/');await p.waitForTimeout(300)}],['lecons',async()=>{await p.click('[data-tab=lessons]')}],['entrainer',async()=>{await p.click('[data-tab=train]')}],['plus',async()=>{await p.click('[data-tab=more]')}],
  ['lecon',async()=>{await p.click('[data-tab=lessons]');await p.click('.lr >> nth=0')}],['quiz',async()=>{await p.goto('https://n.test/');await p.waitForTimeout(300);await p.click('.today [data-run=mix]')}],['reco',async()=>{await p.goto('https://n.test/');await p.waitForTimeout(300);await p.click('[data-tab=train]');await p.click('.mode [data-run=reco]')}],
  ['profil',async()=>{await p.goto('https://n.test/');await p.waitForTimeout(300);await p.click('[data-tab=more]');await p.click('[data-view=profil]')}],['sync',async()=>{await p.goto('https://n.test/');await p.waitForTimeout(300);await p.click('[data-tab=more]');await p.click('[data-view=sync]')}],['lexique',async()=>{await p.goto('https://n.test/');await p.waitForTimeout(300);await p.click('[data-tab=more]');await p.click('[data-view=lexique]')}]];
 for(const [n,f] of shots){if(f){await f();await p.waitForTimeout(300)}
  await p.addScriptTag({content:AXE});
  const r=await p.evaluate(async()=>{const res=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','best-practice']},rules:{'region':{enabled:false}}});return res.violations.map(v=>({id:v.id,impact:v.impact,n:v.nodes.length,ex:v.nodes.slice(0,3).map(x=>x.target.join(' ')+' :: '+(x.failureSummary||'').split('\n').slice(1,2).join(' ').slice(0,160))}))});
  for(const v of r){const k=v.id;all[k]=all[k]||{impact:v.impact,where:[],ex:[]};all[k].where.push(cs+':'+n+'('+v.n+')');if(all[k].ex.length<4)all[k].ex.push(...v.ex.slice(0,2))}}
 await ctx.close()}
 for(const [k,v] of Object.entries(all))console.log(`\n## ${k} [${v.impact}] ${v.where.join(', ')}\n  `+v.ex.join('\n  '));
 if(!Object.keys(all).length)console.log('aucune violation');await b.close()})();
