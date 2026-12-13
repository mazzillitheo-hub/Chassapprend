import os, shutil, json, re, glob, sys
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B=R+'/android'
SITE=R+'/site'; WWW=B+'/projet/assets/www'
shutil.rmtree(WWW,ignore_errors=True); os.makedirs(WWW+'/fonts')
for f in os.listdir(SITE):
    if f=='index.html': continue
    p=SITE+'/'+f
    (shutil.copytree if os.path.isdir(p) else shutil.copy2)(p, WWW+'/'+f)
# polices locales (Barlow / Barlow Condensed) déjà extraites dans android/polices
for f in os.listdir(B+'/polices'): shutil.copy2(B+'/polices/'+f, WWW+'/fonts/')
# page : squelette de l'artifact + correctifs propres à l'appli
live=open(B+'/squelette-head.html').read()
head=live[:live.index('<body>')+len('<body>')]
page=open(SITE+'/index.html').read()
def rep(old,new,count=1):
    global page
    n=page.count(old)
    assert n==count, (old[:60], n)
    page=page.replace(old,new)
rep('<link rel="preconnect" href="https://fonts.googleapis.com">\n','')
rep('<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Barlow:wght@400;500;600;700&display=swap" rel="stylesheet">','<link rel="stylesheet" href="fonts/fonts.css">')
rep("async function preload(){\n  if(PRE.busy)return;","async function preload(){\n  if(window.__APK){PRE.done=PRE.total;PRE.run=false;paintPre();return}\n  if(PRE.busy)return;")
rep("`Photos et sons préchargés : ${PRE.done}/${PRE.total}, tout fonctionne sans réseau.`","(window.__APK?`Les ${PRE.total} photos, schémas et sons sont dans l’application, tout fonctionne sans réseau.`:`Photos et sons préchargés : ${PRE.done}/${PRE.total}, tout fonctionne sans réseau.`)")
rep("local:'Progression enregistrée dans ce navigateur.'","local:window.__APK?'Progression enregistrée sur ce téléphone.':'Progression enregistrée dans ce navigateur.'")
rep("let S=merge(merge(blank(),LEG),norm(lsGet(LS)));","let S=merge(merge(merge(blank(),LEG),norm(window.__SEED||null)),norm(lsGet(LS)));")
seed=json.load(open(B+'/seed.json'))
boot='''<script>
window.__APK=1;
window.__SEED=%s;
(function(){
  var last=0,tt=null;
  function toast(m){try{var el=document.getElementById('apk-toast');if(!el){el=document.createElement('div');el.id='apk-toast';
    el.style.cssText='position:fixed;left:50%%;bottom:calc(112px + env(safe-area-inset-bottom,0px));transform:translateX(-50%%);z-index:9999;max-width:86vw;padding:10px 16px;border-radius:12px;background:#143826;color:#fff;font:600 15px/1.3 Barlow,system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.25);text-align:center;pointer-events:none;transition:opacity .2s';
    document.body.appendChild(el)}el.textContent=m;el.style.opacity='1';clearTimeout(tt);tt=setTimeout(function(){el.style.opacity='0'},2300)}catch(e){}}
  /* bouton retour d'Android : ferme d'abord une photo agrandie, puis le panneau « mots à connaître » ; pendant une série, deux appuis pour la quitter ;
     sur une page secondaire (leçon, crédits…), sa flèche ← ; sur un onglet, retour à l'Accueil ; à l'accueil, l'appli se ferme */
  window.__back=function(){try{
    if(window.__closeZoom&&window.__closeZoom())return true;
    var sh=document.querySelector('.lexsheet');if(sh){sh.click();return true}
    var q=document.querySelector('.lbar [data-quit]');
    if(q){var n=Date.now();if(n-last<2500){last=0;q.click();return true}last=n;toast('Appuie encore sur retour pour quitter la série');return true}
    var x=document.querySelector('.lbar .x');if(x){x.click();return true}
    var on=document.querySelector('.tabbar [data-tab].on');
    if(on&&on.getAttribute('data-tab')!=='home'){var h=document.querySelector('.tabbar [data-tab=home]');if(h){h.click();return true}}
    var r=document.querySelector('[data-quit]')||document.querySelector('[data-home]');if(r){r.click();return true}
  }catch(e){}return false};
})();
</script>
''' % json.dumps(seed,ensure_ascii=False).replace('<','\\u003c')
out=head+'\n'+boot+page+'\n</body></html>\n'
open(WWW+'/index.html','w').write(out)
print('ok',len(out),sum(os.path.getsize(os.path.join(r,f)) for r,_,fs in os.walk(WWW) for f in fs))
