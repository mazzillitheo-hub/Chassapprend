const {chromium}=require('playwright');const fs=require('fs');const D=process.argv[2]||'/home/claude/apkbuild/schemas';const out=process.argv[3]||'/home/claude/apkbuild/shots/sheet.png';
const names=(process.argv[4]||'').split(',').filter(Boolean);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1236,height:400}});
 const files=fs.readdirSync(D).filter(f=>f.endsWith('.svg')&&(!names.length||names.some(n=>f==='t_'+n+'.svg')));
 const html=`<body style="margin:0;background:#888;display:grid;grid-template-columns:repeat(3,400px);gap:6px;padding:6px;font:14px sans-serif">${files.map(f=>`<div><img src="data:image/svg+xml;base64,${Buffer.from(fs.readFileSync(D+'/'+f)).toString('base64')}" width="400" height="300" style="display:block"><div style="background:#fff;padding:2px 6px">${f}</div></div>`).join('')}</body>`;
 await p.setContent(html);await p.screenshot({path:out,fullPage:true});await b.close()})();
