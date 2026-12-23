require('./calm');// Refonte 3.0 : accueil sur un écran, « Réviser », date d’examen, niveau estimé, programme, bilan, relecture, Nature à part
const S=require('./harness.js'),fs=require('fs');let fails=0;const ok=(c,m)=>{console.log((c?'OK  ':'ÉCHEC ')+m);if(!c)fails++};
const seed=JSON.parse(fs.readFileSync(process.env.SEED||[__dirname+'/seed-test.json',__dirname+'/../android/seed.json'].find(f=>fs.existsSync(f)),'utf8'));
S(async({mk})=>{const W=(p,t=160)=>p.waitForTimeout(t);
 for(const [w,h] of [[360,640],[375,667],[390,844],[412,860],[430,932],[768,1024],[1280,800]])for(const sd of [null,seed]){const p=await mk(w,h,{seed:sd});
  const r=await p.evaluate(()=>({sh:document.documentElement.scrollHeight-innerHeight,sw:document.documentElement.scrollWidth-innerWidth,rv:document.querySelector('.rev').getBoundingClientRect().bottom,tb:document.querySelector('.tabbar').getBoundingClientRect().top,q:document.querySelector('.dayl').getBoundingClientRect().bottom,say:document.querySelector('.say').getBoundingClientRect().top-document.querySelector('.sctop').getBoundingClientRect().bottom}));
  ok(r.sh<=0&&r.sw<=0&&r.q<=r.tb+1&&r.say>=-1,`accueil ${w}×${h} ${sd?'avec progression':'neuf'} : tout sur un écran (dépasse de ${r.sh}, bulle ${Math.round(r.say)})`);await p.context().close()}
 const p=await mk(412,860,{seed});
 ok((await p.$$eval('.tabbar [data-tab]',a=>a.map(x=>x.textContent.trim()).join('|')))==='Réviser|Programme|Hubert','3 onglets');
 const R=await p.evaluate(()=>{const r=__rev(),B=__BY();return {n:r.ids.length,u:new Set(r.ids).size,why:r.ids.map(i=>r.why[i]),les:r.ids.map(i=>B[i].tid+'.'+B[i].sid)}});
 ok(R.n===10&&R.u===10&&R.why.includes('neu')&&R.why.includes('due'),'« Réviser » : 10 questions différentes, '+R.why.join(' '));
 ok(!R.les.some((x,i)=>i&&x===R.les[i-1]),'jamais deux fois de suite la même leçon');
 const txt=await p.textContent('.rev .rs');await p.click('.rev');await W(p);
 const ids=await p.evaluate(()=>__L().ids);ok(ids.length===10,'série lancée ; annoncé : '+txt);
 // une faute au 1er, tout juste ensuite
 const go=async good=>{const j=await p.evaluate(g=>{const L=__L(),q=__BY()[L.ids[L.i]];return g?q.a:q.o.findIndex((_,j)=>j!==q.a)},good);await p.click(`[data-opt="${j}"]`);await p.click('[data-next]');await W(p,90)};
 await go(false);ok(await p.isVisible('.fb.bad, .vhead.bad'),'corrigé d’une erreur');ok((await p.evaluate(()=>__L().ids.length))===11,'la question ratée revient à la fin');
 await p.click('[data-next]');await W(p,90);
 const q1=await p.textContent('#qtext');await p.click('.act .bk');await W(p,90);ok(/Relecture/.test(await p.textContent('.lbar')),'‹ : relecture du corrigé précédent');await p.click('[data-rv=cur]');await W(p,90);ok((await p.textContent('#qtext'))===q1,'« Reprendre la série »');
 for(let i=0;i<9;i++){await go(true);await p.click('[data-next]');await W(p,70)}
 ok(/2e essai/.test(await p.textContent('main')),'2e essai signalé');await go(true);await p.click('[data-next]');await W(p,200);
 ok((await p.textContent('.big')).trim()==='9/10','bilan au premier essai : '+(await p.textContent('.big')));ok((await p.evaluate(i=>__S().p[i].l,ids[0]))===1,'la question corrigée est enregistrée juste');
 ok(await p.isVisible('.act.dock [data-again]'),'bilan : « Continuer » à portée de pouce');await p.click('[data-again]');await W(p);const i2=await p.evaluate(()=>__L().ids);ok(i2.every(x=>!ids.includes(x)),'« Continuer » : dix autres questions');
 await p.click('[data-quit]');await W(p);ok(await p.isVisible('.home'),'quitter ramène à l’accueil');
 // date d’examen
 const d=new Date(Date.now()+12*864e5),iso=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
 await p.click('.lvl');await W(p);await p.fill('#exd',iso);await p.click('[data-exd=set]');await W(p);ok(/Dans 12 jours/.test(await p.textContent('main'))&&/réponses par jour/.test(await p.textContent('main')),'date d’examen : jours restants et rythme conseillé');
 await p.click('[data-tab=home]');await W(p);ok(/Examen dans 12 jours/.test(await p.textContent('.lvl')),'accueil : « Examen dans 12 jours »');
 await p.reload();await p.waitForSelector('.home');ok((await p.evaluate(()=>__S().cfg.ex))===iso,'date gardée après rechargement');
 // réglages
 await p.click('.gear');await W(p);await p.click('[data-goal="25"]');await W(p,60);ok((await p.evaluate(()=>[__S().cfg.goal,__S().cfg.ex].join()))==='25,'+iso,'changer l’objectif garde la date');
 await p.click('[data-len="5"]');await W(p,60);ok((await p.evaluate(()=>__rev().ids.length))===5,'séries de 5');await p.click('[data-len="10"]');
 await p.click('[data-exd=del]');await W(p,60);ok((await p.evaluate(()=>__S().cfg.ex))==='','retirer la date');
 // programme
 await p.click('[data-tab=lessons]');await W(p);ok((await p.$$('.thc')).length===6&&(await p.$$('.wk')).length>0,'programme : 5 thèmes + Nature, et « À travailler »');
 ok(/Reconnaître les empreintes/.test(await p.textContent('.wk >> nth=0')),'1re leçon à travailler : les empreintes');
 await p.click('.wk >> nth=0 >> .btn');await W(p);ok(await p.isVisible('.opt'),'« Travailler » lance la leçon');await p.click('[data-quit]');await W(p);
 await p.click('[data-tab=lessons]');await W(p);await p.click('[data-theme=armes]');await W(p);ok((await p.$$('.li[data-lesson]')).length===4,'page d’un thème : ses 4 leçons');
 await p.click('.li[data-lesson] >> nth=1');await W(p);ok(await p.isVisible('.lesson h1')&&!(await p.$('.tabbar')),'leçon en plein écran');await p.click('.lbar .x');await W(p);ok(await p.isVisible('.thh'),'← revient au thème');
 // Nature à part
 await p.click('[data-tab=lessons]');await W(p);await p.click('.nat');await W(p);await p.click('[data-run=natMix]');await W(p);const mx=await p.evaluate(()=>__L().ids);ok(mx.filter(x=>x.startsWith('nat-')).length===5,'mélange : 5 Nature, 5 permis');await p.click('[data-quit]');await W(p);
 ok(!(await p.evaluate(()=>__rev().ids.some(x=>x.startsWith('nat-')))),'« Réviser » ne prend jamais de question Nature');
 // Hubert
 await p.click('[data-tab=more]');await W(p);const ht=await p.textContent('main');ok(/Quêtes du jour/.test(ht)&&/Garde-robe/.test(ht)&&/Badges/.test(ht)&&/rangs/.test(ht),'onglet Hubert : quêtes, garde-robe, badges, rangs');
 // examen blanc
 await p.evaluate(()=>__go({v:'home'}));await p.click('.q4 [data-run=exam]');await W(p);for(let i=0;i<10;i++){const j=await p.evaluate(()=>{const L=__L();return __BY()[L.ids[L.i]].a});await p.click(`[data-opt="${j}"]`);await p.click('[data-next]');await W(p,50)}
 ok((await p.textContent('.big')).trim()==='10/10','examen blanc : 10/10');
 // fusion avec une ancienne version (sans date) : rien n’est perdu
 ok(!p.errs.length,'aucune erreur JS '+p.errs.join(' '));
 console.log(fails?fails+' échec(s)':'tout est bon');process.exitCode=fails?1:0});
