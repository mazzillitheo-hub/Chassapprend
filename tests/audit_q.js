// Audit de la banque de questions : biais de longueur, doublons, options répétées, explications, lien avec les leçons
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const WWW='/home/claude/apkbuild/src/site';
const live=fs.readFileSync('/root/.claude/projects/-home-claude/147d1132-5572-558d-a433-54683563667f/tool-results/artifact-670aaaf8-1796659915-bee3.html','utf8');const head=live.slice(0,live.indexOf('<body>')+6);
const types={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.mp3':'audio/mpeg'};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext();
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!=='n.test')return r.abort();
   const f=path.join(WWW,decodeURIComponent(u.pathname==='/'?'index.html':u.pathname));if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
   let body=fs.readFileSync(f);if(f.endsWith('index.html'))body=head+String(body).replace('/* ---------- vues ---------- */','window.__dbg=()=>({POOL,ALL,NALL,T,NT,expl,qText,sOf});/* ---------- vues ---------- */')+'</body></html>';
   return r.fulfill({status:200,contentType:types[path.extname(f)]||'application/octet-stream',body})});
 const p=await ctx.newPage();await p.goto('https://n.test/');await p.waitForTimeout(800);
 const r=await p.evaluate(()=>{const {POOL,ALL,NALL,T,NT,expl,qText,sOf}=window.__dbg();
  const out={n:POOL.length,permis:ALL.length,nat:NALL.length};
  // biais de longueur : la bonne réponse est-elle la plus longue ?
  const txt=POOL.filter(q=>!q.img&&!q.snd&&q.o.length>=3);let longest=0,strict=0,shortest=0;const lb=[];
  txt.forEach(q=>{const L=q.o.map(o=>o.length),m=Math.max(...L),a=L[q.a];if(a===m)longest++;if(a===m&&L.filter(x=>x===m).length===1&&a>1.25*Math.max(...L.filter((x,i)=>i!==q.a)))strict++,lb.push(q.id);if(a===Math.min(...L))shortest++});
  out.len={txt:txt.length,longest,strictLongest:strict,shortest,expectedIfRandom:(txt.length/(txt[0]?txt[0].o.length:4)).toFixed(0),strictIds:lb};
  // position de la bonne réponse dans les données (affichage mélangé ?)
  const pos=[0,0,0,0,0];POOL.forEach(q=>pos[q.a]++);out.pos=pos;
  // doublons de libellé
  const seen={},dup=[];POOL.forEach(q=>{const k=qText(q).toLowerCase().replace(/\W+/g,' ').trim();if(seen[k]&&!q.img&&!q.snd)dup.push([seen[k],q.id]);else seen[k]=q.id});out.dupQ=dup;
  // options en double dans une question
  out.dupOpt=POOL.filter(q=>new Set(q.o.map(o=>o.toLowerCase().trim())).size<q.o.length).map(q=>q.id);
  // explications manquantes ou très courtes
  out.noExpl=POOL.filter(q=>!expl(q)||expl(q).length<25).map(q=>q.id+':'+(expl(q)||'').slice(0,30));
  // « toutes / aucune des réponses »
  out.allNone=POOL.filter(q=>q.o.some(o=>/^(toutes|aucune) (les|des) réponses|^les deux/i.test(o))).map(q=>q.id);
  // négations dans la question
  out.neg=POOL.filter(q=>/\b(ne|n’|n')\s?\w+ pas\b|\bfaux\b|\bsauf\b/i.test(qText(q))).length;
  // questions par leçon
  const per={};POOL.forEach(q=>{const k=q.tid+'.'+q.sid;per[k]=(per[k]||0)+1});out.perLesson=Object.entries(per).sort((a,b)=>a[1]-b[1]).slice(0,8);
  out.nOpts=[...new Set(POOL.map(q=>q.o.length))];
  out.sample=lb.slice(0,6).map(id=>{const q=POOL.find(x=>x.id===id);return {id,q:qText(q),o:q.o,a:q.a}});
  return out});
 fs.writeFileSync('/tmp/audit_q.json',JSON.stringify(r,null,1));
 console.log(JSON.stringify({n:r.n,permis:r.permis,nat:r.nat,len:{...r.len,strictIds:r.len.strictIds.length},pos:r.pos,dupQ:r.dupQ.length,dupOpt:r.dupOpt,noExpl:r.noExpl.length,allNone:r.allNone.length,neg:r.neg,perLesson:r.perLesson,nOpts:r.nOpts},null,0));
 console.log(JSON.stringify(r.sample,null,0).slice(0,2500));
 await b.close()})();
