const {chromium}=require('playwright');const fs=require('fs');
const WWW=process.env.WWW||'/home/claude/apkbuild/src/site',OUT=process.env.OUT||'/home/claude/apkbuild/shots';fs.mkdirSync(OUT,{recursive:true});
const http=require('http');const T={'.js':'text/javascript','.html':'text/html','.webp':'image/webp','.svg':'image/svg+xml','.mp3':'audio/mpeg','.woff2':'font/woff2','.png':'image/png'};
module.exports=async(fn,o={})=>{
 const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/'){r.setHeader('content-type','text/html');let h=fs.readFileSync(WWW+'/index.html','utf8');if(o.hook!==false)h=h.replace('/* ---------- vues ---------- */','window.__ALL=()=>ALL;window.__S=()=>S;window.__BY=()=>BY;window.__L=()=>L;window.__go=v=>go(v);window.__start=(m,x)=>start(m,x);window.__rev=()=>revPlan();window.__level=()=>level();');r.end('<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light}body{margin:0}img{max-width:100%}[hidden]{display:none!important}</style></head><body>'+h+'</body></html>');return}
  try{const b=fs.readFileSync(WWW+p);r.setHeader('content-type',T[p.slice(p.lastIndexOf('.'))]||'application/octet-stream');r.end(b)}catch(e){r.statusCode=404;r.end()}}).listen(0);
 const url='http://localhost:'+srv.address().port+'/';const b=await chromium.launch();
 const mk=async(w,h,x={})=>{const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:x.dsf||2,colorScheme:x.dark?'dark':'light',hasTouch:true,isMobile:w<700,reducedMotion:x.motion?'no-preference':'reduce'});const p=await c.newPage();p.errs=[];p.on('pageerror',e=>{p.errs.push(e.message);console.log('ERREUR',e.message)});
  if(x.seed)await p.addInitScript(s=>{if(!localStorage.getItem('chasse-v3'))localStorage.setItem('chasse-v3',s)},JSON.stringify(x.seed));if(x.init)await p.addInitScript(x.init);
  await p.goto(url);await p.waitForSelector('.home');await p.waitForTimeout(350);return p};
 try{await fn({mk,b,url,OUT})}finally{await b.close();srv.close()}}
