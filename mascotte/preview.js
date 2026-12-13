const {chromium}=require('playwright');const {boarSVG}=require('./boar.js');
const head=boarSVG('idle').replace('viewBox="0 0 200 210"','viewBox="2 14 196 196"').replace('<ellipse class="shadow"','<ellipse class="shadow" visibility="hidden"');
const ic=s=>`<div style="width:${s}px;height:${s}px;border-radius:${s*.225}px;background:#7fae5b;position:relative;overflow:hidden;flex:none"><div style="position:absolute;left:8%;top:11%;width:84%;height:84%">${head}</div></div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1100,height:460},deviceScaleFactor:1.5});
const M=[['idle','Au repos'],['happy','Bonne réponse'],['cheer','Série terminée'],['sad','Erreur'],['wow','Combo !'],['sleep','Série en danger']];
await p.setContent(`<body style="margin:0;font:600 15px system-ui;color:#14201a;background:#fff">
<div style="padding:22px 28px 6px;font:800 26px system-ui">Le sanglier : mascotte et icône</div>
<div style="display:flex;gap:14px;padding:6px 22px">${M.map(([m,l])=>`<div style="width:160px;text-align:center"><div style="height:168px">${boarSVG(m)}</div><div style="margin-top:6px">${l}</div></div>`).join('')}</div>
<div style="display:flex;gap:26px;align-items:end;padding:22px 28px">${ic(150)}${ic(96)}${ic(60)}${ic(40)}<div style="font-weight:500;color:#55655c;max-width:420px;line-height:1.4">Icône de l’appli, au vert de l’appli. Le bandana orange fluo est un clin d’œil à la tenue de sécurité des chasseurs.</div></div></body>`);
await p.screenshot({path:'/mnt/user-data/outputs/Sanglier mascotte.png'});await b.close()})();
