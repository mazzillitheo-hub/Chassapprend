/* chemins dans l’appli 3.0, comme les ferait un doigt */
const C=async(p,s)=>{await p.click(s,{timeout:4000});await p.waitForTimeout(160)};
const home=async p=>{for(let i=0;i<4;i++){if(await p.$('.tabbar')){if(!(await p.$('.home')))await C(p,'[data-tab=home]');return}const b=await p.$('.lbar .x');if(!b)return;await b.click();await p.waitForTimeout(160)}};
module.exports=async(p,to)=>{await home(p);
 if(to==='home')return;if(to==='reglages')return C(p,'.gear');if(to==='train')return C(p,'.dayl [data-view=train]');
 if(to==='niveau')return C(p,'.lvl');if(to==='more')return C(p,'[data-tab=more]');
 await C(p,'[data-tab=lessons]');if(to==='lessons')return;await C(p,`[data-theme=${to}]`)};
