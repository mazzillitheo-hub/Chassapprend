const {chromium}=require('playwright');const fs=require('fs');
// Planche de contrôle : toutes les humeurs, les 7 rangs, la garde-robe et le profil. usage : node planche.js [./hubert.js] [planche.png]
const lib=process.argv[2]||'./hubert.js',out=process.argv[3]||'planche.png';const {boarSVG,boarSide}=require(lib);
const M=['idle','happy','cheer','sad','wow','sleep','wink','run'];
const W=[{neck:'bandana'},{head:'bonnet',neck:'bandana'},{head:'casquette',eyes:'lunettes',neck:'noeud'},{head:'couronne',neck:'bandana'}];
const cell=(svg,l,w=150)=>`<div style="width:${w}px;text-align:center"><div style="height:${w}px">${svg}</div><div style="font:600 12px system-ui;margin-top:2px">${l}</div></div>`;
const row=(t,cs)=>`<div style="font:800 16px system-ui;margin:10px 16px 4px">${t}</div><div style="display:flex;gap:8px;padding:0 12px;flex-wrap:wrap">${cs.join('')}</div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1300,height:1000},deviceScaleFactor:1.4});
await p.setContent(`<body style="margin:0;background:#f3f1ea">
${row('Humeurs (rang 3)',M.map(m=>cell(boarSVG(m,{rk:3}),m)))}
${row('Rangs 0 à 6',[0,1,2,3,4,5,6].map(r=>cell(boarSVG('idle',{rk:r}),'rang '+r)))}
${row('Garde-robe',W.map((w,i)=>cell(boarSVG('happy',{rk:3,wear:w}),JSON.stringify(w).replace(/[{}"]/g,''))))}
${row('Profil',[0,3,6].map(r=>cell(boarSide({rk:r}),'rang '+r,220)).concat([cell(boarSide({rk:3,wear:W[1]}),'bonnet',220),cell(boarSide({rk:3,wear:W[2]}),'casquette',220)]))}
<div style="background:#1d4d34;display:flex;gap:10px;padding:10px;margin-top:10px">${['idle','happy','sad'].map(m=>cell(boarSVG(m,{rk:3}),'',110)).join('')}${cell(boarSVG('idle',{rk:3,head:1}),'tête',110)}</div>
</body>`);
await p.screenshot({path:out,fullPage:true});await b.close()})();
