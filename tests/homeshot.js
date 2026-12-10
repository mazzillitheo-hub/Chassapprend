// Captures de l'accueil (et d'autres vues) en clair et en sombre, téléphone et ordinateur
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const WWW=process.env.WWW||'/home/claude/apkbuild/src/site',OUT=process.env.OUT||'/home/claude/apkbuild/shots/home';
const live=fs.readFileSync('/root/.claude/projects/-home-claude/147d1132-5572-558d-a433-54683563667f/tool-results/artifact-670aaaf8-1796659915-bee3.html','utf8');const head=live.slice(0,live.indexOf('<body>')+6);
const types={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.mp3':'audio/mpeg'};
const seed=process.env.SEED?fs.readFileSync(process.env.SEED,'utf8'):null;
(async()=>{const b=await chromium.launch();
 for(const [nm,vp,mob] of [['tel',{width:412,height:900},true],['pc',{width:1280,height:900},false]])for(const cs of ['light','dark']){
  const ctx=await b.newContext({viewport:vp,isMobile:mob,hasTouch:mob,colorScheme:cs});
  await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!=='n.test')return r.abort();
   const f=path.join(WWW,decodeURIComponent(u.pathname==='/'?'index.html':u.pathname));if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
   let body=fs.readFileSync(f);if(f.endsWith('index.html'))body=head+body+'</body></html>';
   return r.fulfill({status:200,contentType:types[path.extname(f)]||'application/octet-stream',body})});
  if(seed)await ctx.addInitScript(s=>{try{if(!localStorage.getItem('chasse-v3'))localStorage.setItem('chasse-v3',s)}catch(e){}},seed);
  const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto('https://n.test/');await p.waitForTimeout(1200);
  await p.screenshot({path:`${OUT}/${nm}-${cs}.png`,fullPage:true});
  if(errs.length)console.log('erreurs',errs);await ctx.close()}
 await b.close();console.log('ok')})();
