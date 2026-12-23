/* banc de prise de vue : le temps est joué à la main (minuteries, images, animations du navigateur), pour voir chaque instant d'un mouvement */
const S=require('./harness.js'),seed0={};
module.exports=(fn,o={})=>S(async({b,url})=>{const [W,H]=o.size||[412,860];const c=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:o.dsf||1.2,isMobile:W<700,hasTouch:true,colorScheme:o.dark?'dark':'light'});const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error'&&!/404/.test(m.text())||/^LIVE/.test(m.text()))console.log(m.text())});
 await p.clock.install({time:new Date(o.date||'2026-12-23T10:00:00')});
 await p.addInitScript(([s,n])=>{if(!localStorage.getItem('chasse-v3'))localStorage.setItem('chasse-v3',s);if(n)localStorage.setItem('chasse-noel','off');window.__liveErr=e=>console.log('LIVE',e.stack);
  const oa=Element.prototype.animate;Element.prototype.animate=function(k,x){const a=oa.call(this,k,x);if(window.__man){a.pause();a.currentTime=0}return a};
  window.__adv=ms=>{for(const a of document.getAnimations()){if(a.playState==='running'){a.pause()}const e=a.effect&&a.effect.getComputedTiming().endTime;const t=(+a.currentTime||0)+ms;if(isFinite(e)&&t>=e)try{a.finish()}catch(x){}else a.currentTime=t}}},[JSON.stringify(o.seed||seed0),!!o.off]);
 await p.route(u=>u.pathname==='/',async r=>{const x=await r.fetch();let h=await x.text();h=h.replace('let LASTM=null;','window.__LV=LIVE;window.__MO=MO;window.__render=()=>render();let LASTM=null;');await r.fulfill({response:x,body:h})});
 await p.goto(url);await p.waitForSelector('.home');await p.clock.pauseAt(new Date(new Date(o.date||'2026-12-23T10:00:00').getTime()+20000));/* le temps est arrêté : seul adv() le fait avancer */await p.clock.runFor(o.wait||900);await p.evaluate(()=>{window.__man=1});
 let n=0;const T={p,adv:async ms=>{for(let t=0;t<ms;t+=16){await p.evaluate(()=>__adv(16));await p.clock.runFor(16)}},
  shot:async(name)=>p.screenshot({path:`${process.env.OUT||'/tmp'}/${name}-${String(n++).padStart(3,'0')}.png`}),
  /* planche : images aux instants donnés (ms) après une action */
  strip:async(name,act,ts)=>{n=0;await act();let t=0;for(const x of ts){await T.adv(x-t);t=x;await T.shot(name)}},
  click:async s=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)throw new Error('absent '+s);e.click()},s)};
 await fn(T)},o.srv||{});
