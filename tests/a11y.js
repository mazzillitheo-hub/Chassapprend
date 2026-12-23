require('./calm');// Audit d’accessibilité (axe-core) de tous les écrans, en clair et en sombre, neuf et avec progression
const S=require('./harness.js'),N=require('./nav.js'),fs=require('fs');const AXE=fs.readFileSync('/home/claude/.npm-global/lib/node_modules/axe-core/axe.min.js','utf8');
const seed=JSON.parse(fs.readFileSync([__dirname+'/seed-test.json',__dirname+'/../android/seed.json'].find(f=>fs.existsSync(f)),'utf8')),all={};
S(async({mk})=>{for(const dark of [false,true]){const p=await mk(412,860,{seed,dark});const W=()=>p.waitForTimeout(250);
 const ax=async n=>{await p.addScriptTag({content:AXE});const r=await p.evaluate(async()=>{const res=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','best-practice']},rules:{region:{enabled:false}}});return res.violations.map(v=>({id:v.id,impact:v.impact,n:v.nodes.length,ex:v.nodes.slice(0,3).map(x=>x.target.join(' ')+' :: '+(x.failureSummary||'').split('\n').slice(1,2).join(' ').slice(0,170))}))});
  for(const v of r){const a=all[v.id]=all[v.id]||{impact:v.impact,where:[],ex:[]};a.where.push((dark?'sombre:':'clair:')+n+'('+v.n+')');if(a.ex.length<5)a.ex.push(...v.ex.slice(0,2))}};
 await ax('accueil');for(const v of ['niveau','train','lessons','secu','nature','more','reglages']){await N(p,v);await W();if(v==='more')await p.$$eval('details',a=>a.forEach(x=>x.open=true));await ax(v)}
 for(const v of ['sync','lexique','exam','bank','journal','credits','reset']){await p.evaluate(v=>__go({v}),v);await W();await ax(v)}
 for(const l of [['chasse','chiens'],['faune','petit'],['lois','police']]){await p.evaluate(([t,s])=>__go({v:'lesson',t,s}),l);await W();await ax('leçon '+l[1])}
 await p.evaluate(()=>__go({v:'home'}));
 const ans=async g=>{const j=await p.evaluate(g=>{const L=__L(),q=__BY()[L.ids[L.i]];return g?q.a:q.o.findIndex((_,j)=>j!==q.a)},g);await p.click(`[data-opt="${j}"]`);await W();if(g)await ax('réponse choisie');await p.click('[data-next]');await W()};
 for(const m of ['revise','reco','natSnd','exam']){await p.evaluate(m=>__start(m),m);await W();await ax('question '+m);await ans(false);await ax('raté '+m);if(m!=='exam'){await p.click('[data-next]');await W();await ans(true);await ax('juste '+m)}
  for(let i=0;i<30&&!(await p.$('.result'));i++){const o=await p.$('.opt:not(.dis)');if(o)await o.click();await p.click('[data-next]');await p.waitForTimeout(40)}await W();await ax('bilan '+m)}
 await p.context().close()}
 for(const [k,v] of Object.entries(all))console.log(`\n## ${k} [${v.impact}] ${v.where.join(', ')}\n  `+v.ex.join('\n  '));if(!Object.keys(all).length)console.log('aucune violation')})
