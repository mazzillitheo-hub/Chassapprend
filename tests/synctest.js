require('./calm');/* Synchronisation par code entre deux appareils (site <-> appli), sans réseau */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const WWW=process.env.WWW||'/home/claude/apkbuild/src/site',SH='/home/claude/apkbuild/shots';
const live=fs.readFileSync('/root/.claude/projects/-home-claude/147d1132-5572-558d-a433-54683563667f/tool-results/artifact-670aaaf8-1796659915-bee3.html','utf8');const head=live.slice(0,live.indexOf('<body>')+6);
const types={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.json':'application/json','.png':'image/png'};
const T0=1796700000000;
const stA={v:3,rz:0,xb:0,streak:2,last:'2026-12-08',day:{d:'2026-12-08',n:3},p:{'secu-tir-01':{b:3,n:3,k:3,l:1,t:T0+1,d:'2026-12-08'},'lois-temps-01':{b:0,n:2,k:1,l:0,t:T0+5,d:'2026-12-08'}},read:{},sess:null,ex:[],log:[]};
const stB={v:3,rz:0,xb:0,streak:1,last:'2026-12-07',day:{d:'2026-12-07',n:2},p:{'secu-tir-01':{b:1,n:1,k:1,l:1,t:T0,d:'2026-12-07'},'lois-temps-01':{b:1,n:3,k:2,l:1,t:T0+9,d:'2026-12-09'},'faune-grand-01':{b:1,n:1,k:1,l:1,t:T0+2,d:'2026-12-07'}},read:{'secu.manip':T0},sess:null,ex:[],log:[]};
(async()=>{const b=await chromium.launch();let fails=0;const ok=(c,m)=>{console.log((c?'OK  ':'ÉCHEC ')+m);if(!c)fails++};
 async function dev(host,st){const ctx=await b.newContext({viewport:{width:412,height:841},isMobile:true,hasTouch:true});
   await ctx.grantPermissions(['clipboard-read','clipboard-write'],{origin:'https://'+host});
   await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!==host)return r.abort();
     const f=path.join(WWW,decodeURIComponent(u.pathname==='/'?'index.html':u.pathname));if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
     let body=fs.readFileSync(f);if(f.endsWith('index.html'))body=head+body+'</body></html>';
     return r.fulfill({status:200,contentType:types[path.extname(f)]||'application/octet-stream',body})});
   await ctx.addInitScript(([s])=>{if(!localStorage.getItem('chasse-v3'))localStorage.setItem('chasse-v3',s)},[JSON.stringify(st)]);
   const p=await ctx.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));await p.goto('https://'+host+'/');await p.waitForTimeout(300);return p}
 const st=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('chasse-v3')));
 const A=await dev('a.test',stA),B=await dev('b.test',stB);
 await A.click('[data-tab=home]');await A.click('.gear');ok(!!(await A.$('[data-view=sync]')),'« Synchroniser » dans les réglages : '+await A.textContent('[data-view=sync]'));
 await A.click('[data-view=sync]');await A.waitForFunction(()=>/^CHASSE3Z\./.test(document.getElementById('sycode').value));
 await A.click('[data-sy=copy]');await A.waitForTimeout(200);
 const codeA=await A.evaluate(()=>navigator.clipboard.readText());ok(/^CHASSE3Z\.[A-Za-z0-9_-]+$/.test(codeA),'code copié dans le presse-papiers ('+codeA.length+' caractères)');
 ok(/Code copié/.test(await A.textContent('#symsg')),'message « Code copié »');
 await A.screenshot({path:SH+'/sync-1.png'});
 /* B : colle le code de A, avec des espaces et retours à la ligne comme après un copier-coller */
 await B.click('[data-tab=home]');await B.click('.gear');await B.click('[data-view=sync]');await B.fill('#syin','  '+codeA.slice(0,40)+'\n'+codeA.slice(40)+'  ');await B.click('[data-sy=merge]');await B.waitForTimeout(300);
 const sb=await st(B);
 ok(sb.p['secu-tir-01'].b===3&&sb.p['lois-temps-01'].t===T0+9&&!!sb.p['faune-grand-01']&&sb.read['secu.manip']===T0,'fusion sur B : la réponse la plus récente gagne pour chaque question, rien n’est perdu');
 ok(sb.streak===2&&sb.last==='2026-12-08','série de jours : la plus récente est gardée');
 ok(/Fusion faite/.test(await B.textContent('#symsg')),'message : '+(await B.textContent('#symsg')).slice(0,90));
 await B.screenshot({path:SH+'/sync-2.png',fullPage:true});
 /* retour : B -> A, les deux deviennent identiques */
 await B.waitForFunction(()=>document.getElementById('sycode').value.length>20);const codeB=await B.$eval('#sycode',e=>e.value);
 await A.fill('#syin',codeB);await A.click('[data-sy=merge]');await A.waitForTimeout(300);
 const canon=o=>JSON.stringify(o,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.keys(v).sort().reduce((a,x)=>(a[x]=v[x],a),{}):v);
 ok(canon(await st(A))===canon(await st(B)),'après l’aller-retour, les deux appareils ont exactement la même progression');
 await A.fill('#syin',codeB);await A.click('[data-sy=merge]');await A.waitForTimeout(200);ok(/Rien de nouveau/.test(await A.textContent('#symsg')),'recoller le même code : « Rien de nouveau »');
 /* codes invalides */
 await A.fill('#syin','bonjour');await A.click('[data-sy=merge]');await A.waitForTimeout(150);ok(/pas reconnu/.test(await A.textContent('#symsg')),'texte quelconque refusé');
 await A.fill('#syin',codeB.slice(0,60));await A.click('[data-sy=merge]');await A.waitForTimeout(150);ok(/incomplet/.test(await A.textContent('#symsg')),'code tronqué refusé : '+await A.textContent('#symsg'));
 ok(canon(await st(A))===canon(await st(B)),'les codes refusés n’ont rien changé');
 /* code venant d'un appareil remis à zéro : confirmation demandée */
 const rzT=T0+100;await B.evaluate(rz=>{const s=JSON.parse(localStorage.getItem('chasse-v3'));s.rz=rz;s.p={'armes-types-01':{b:1,n:1,k:1,l:1,t:rz+5,d:'2026-12-09'}};localStorage.setItem('chasse-v3',JSON.stringify(s))},rzT);
 await B.reload();await B.waitForTimeout(300);await B.click('[data-tab=home]');await B.click('.gear');await B.click('[data-view=sync]');await B.waitForFunction(()=>document.getElementById('sycode').value.length>20);const codeRz=await B.$eval('#sycode',e=>e.value);
 await A.fill('#syin',codeRz);await A.click('[data-sy=merge]');await A.waitForTimeout(200);
 ok(/remise à zéro/.test(await A.textContent('#symsg'))&&await A.isVisible('#syforce')&&Object.keys((await st(A)).p).length===3,'code d’un appareil remis à zéro : avertissement, rien n’est encore effacé');
 await A.screenshot({path:SH+'/sync-3.png',fullPage:true});
 await A.click('#syforce');await A.waitForTimeout(200);const sa=await st(A);ok(sa.rz===rzT&&Object.keys(sa.p).join()==='armes-types-01','« Fusionner quand même » applique la remise à zéro');
 ok(A.errs.length+B.errs.length===0,'aucune erreur JS '+A.errs.concat(B.errs).join(' | '));
 await b.close();console.log(fails?fails+' échec(s)':'tout est bon')})();
