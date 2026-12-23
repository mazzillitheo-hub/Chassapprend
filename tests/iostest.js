require('./calm');/* Test de la page de l'APK : servie comme dans l'appli (https://appassets.androidplatform.net), écran de Pixel 9, sans aucun réseau */
const {chromium}=require('playwright');const N=require('./nav.js');const fs=require('fs'),path=require('path');
const WWW='/home/claude/ios/PermisChasse/PermisChasse/www';const SHOT='/home/claude/apkbuild/shots';fs.mkdirSync(SHOT,{recursive:true});
const types={'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.png':'image/png','.css':'text/css','.woff2':'font/woff2','.svg':'image/svg+xml'};
const T_=async(p,t)=>{const b=await p.$('[data-tab='+t+']');if(b){await b.click();await p.waitForTimeout(150)}};
(async()=>{const b=await chromium.launch();let fails=0;const ok=(c,m)=>{console.log((c?'OK  ':'ÉCHEC ')+m);if(!c)fails++};
 const ctx=await b.newContext({viewport:{width:412,height:841},deviceScaleFactor:2.625,isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (Linux; Android 15; Pixel 9; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0 Mobile Safari/537.36'});
 const outside=[];
 await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.host!=='appassets.androidplatform.net'){outside.push(u.host);return r.abort()}
   const f=path.join(WWW,decodeURIComponent(u.pathname==='/'?'index.html':u.pathname));if(!fs.existsSync(f))return r.fulfill({status:404,body:''});
   return r.fulfill({status:200,contentType:types[path.extname(f)]||'application/octet-stream',body:fs.readFileSync(f)})});
 const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
 await p.goto('https://appassets.androidplatform.net/index.html');await p.waitForTimeout(800);
 ok(await p.evaluate(()=>document.fonts.check('700 30px Rubik')&&document.fonts.check('400 16px Figtree')),'polices Rubik et Figtree chargées depuis l’appli');
 const fam=await p.evaluate(()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+' '+f.weight).join(', '));console.log('   polices chargées : '+fam);
 ok(outside.length===0,'aucune requête hors de l’appli ('+[...new Set(outside)].join(', ')+')');
 await N(p,'reglages');const pre=await p.textContent('#pre').catch(()=>'');ok(/Les (\d+) photos, schémas et sons sont dans l’application/.test(pre)&&+pre.match(/Les (\d+)/)[1]>490,'pied de page photos : '+pre);
 const sy=await p.textContent('#sync').catch(()=>'');ok(/sur ce téléphone/.test(sy),'pied de page sauvegarde : '+sy);
 const st=await p.evaluate(()=>{try{const s=JSON.parse(localStorage.getItem('chasse-v3'));return {p:Object.keys(s.p).length,log:s.log.length,streak:s.streak}}catch(e){return null}});
 ok(st&&st.p===441&&st.log===4,'progression reprise : '+JSON.stringify(st));
 await p.screenshot({path:SHOT+'/ios-1-accueil.png'});
 ok(await p.evaluate(()=>window.__back())===true&&await p.$eval('[data-tab=home]',e=>e.classList.contains('on')),'retour depuis les réglages : Accueil');
 ok(await p.evaluate(()=>window.__back())===false,'retour à l’accueil : l’appli se ferme');
 /* série de reconnaissance : photos affichées */
 await N(p,'home');await p.click('[data-run=reco]');await p.waitForTimeout(300);
 const im=await p.evaluate(()=>[...document.querySelectorAll('img')].filter(i=>i.offsetParent).map(i=>i.complete&&i.naturalWidth>0));
 ok(im.length>0&&im.every(Boolean),'photo de la série affichée ('+im.length+')');
 await p.screenshot({path:SHOT+'/ios-2-reco.png'});
 ok(await p.evaluate(()=>window.__back())===true&&!!(await p.$('.lbar [data-quit]')),'1er retour pendant la série : on reste dans la série');
 await p.waitForTimeout(200);ok(/Appuie encore/.test(await p.textContent('#apk-toast')),'message « appuie encore » affiché');
 await p.screenshot({path:SHOT+'/ios-3-retour.png'});
 await p.evaluate(()=>window.__back());await p.waitForTimeout(300);
 ok(!(await p.$('.lbar [data-quit]'))&&!!(await p.$('.tabbar')),'2e retour : retour à l’accueil');
 /* un thème : retour = accueil */
 await N(p,'lessons');const th=await p.$('[data-theme]:not([data-run])');
 if(th){await th.click();await p.waitForTimeout(200);const r=await p.evaluate(()=>window.__back());await p.waitForTimeout(200);ok(r===true&&!!(await p.$('.ths')),'retour depuis un thème : le programme')}
 /* série d'empreintes : schémas SVG servis par l'appli */
 await N(p,'home');await p.click('[data-run=trace]');await p.waitForTimeout(300);
 const sv=await p.$eval('.qimg img',i=>({src:i.getAttribute('src'),w:i.naturalWidth}));ok(/\.svg$/.test(sv.src)&&sv.w>0,'schéma d’empreinte affiché dans l’appli : '+JSON.stringify(sv));
 await p.click('.opt >> nth=0',{force:true});await p.waitForTimeout(80);await p.click('.opt >> nth=0',{force:true});await p.waitForTimeout(400);
 if(await p.$('.lexchip')){await p.click('.lexchip');await p.waitForTimeout(200);ok(await p.evaluate(()=>window.__back())===true&&!(await p.$('.lexsheet'))&&!!(await p.$('.lbar [data-quit]')),'retour Android : ferme d’abord le panneau des mots')}
 await p.evaluate(()=>{window.__back();window.__back()});await p.waitForTimeout(300);
 /* une réponse en double tap, puis relance de l'appli */
 const n0=await p.evaluate(()=>JSON.parse(localStorage.getItem('chasse-v3')).day.n);
 await N(p,'home');await p.click('[data-run=reco]');await p.waitForTimeout(250);
 await p.click('.opt >> nth=0',{force:true});await p.waitForTimeout(80);await p.click('.opt >> nth=0',{force:true});await p.waitForTimeout(700);
 ok(!!(await p.$('.fb, .fbk, [data-next]')),'double tap : réponse validée');await p.screenshot({path:SHOT+'/ios-4-correction.png'});
 ok(errs.length===0,'aucune erreur JS'+(errs.length?' : '+errs.slice(0,3).join(' | '):''));
 /* relance de l'appli : la progression et la série restent */
 const n1=await p.evaluate(()=>JSON.parse(localStorage.getItem('chasse-v3')).day.n);await p.reload();await p.waitForTimeout(500);
 const n2=await p.evaluate(()=>JSON.parse(localStorage.getItem('chasse-v3')).day.n);ok(n2===n1&&n1>n0,'progression conservée après relance ('+n1+' → '+n2+')');
 await b.close();console.log(fails?fails+' échec(s)':'tout est bon');process.exit(fails?1:0)})();
