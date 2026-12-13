# Télécharge les photos choisies (choices.json), 640 px en WebP, et écrit d-photos-choix.js (images intégrées, crédits)
import json,requests,io,time,re,base64,os
from PIL import Image
S=requests.Session();S.headers['User-Agent']='PermisChasseRevision/1.3 (personal study app; https://claude.ai) python-requests'
st=json.load(open('state.json'));ch=json.load(open('choices.json'));os.makedirs('img',exist_ok=True)
cache=json.load(open('dl_cache.json')) if os.path.exists('dl_cache.json') else {}
def get(u):
    for i in range(12):
        r=S.get(u,timeout=60)
        if r.status_code==429:time.sleep(15);continue
        r.raise_for_status();return r.content
for lab,(src,i) in ch.items():
    c=st[src]['cand'][i];key=c['title']
    if cache.get(lab,{}).get('t')==key:continue
    im=Image.open(io.BytesIO(get(re.sub(r'/\d+px-','/960px-',c['thumb'])))).convert('RGB');im.thumbnail((640,640))
    q=68
    while True:
        b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6)
        if len(b.getvalue())<=46000 or q<=38:break
        q-=6
    sl=re.sub('[^a-z]','',lab.lower());open(f'img/{sl}.webp','wb').write(b.getvalue())
    cache[lab]={'f':'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode(),'w':im.size[0],'h':im.size[1],'cr':c['cr'],'t':key}
    json.dump(cache,open('dl_cache.json','w'),ensure_ascii=False);print(lab,im.size,len(b.getvalue())//1024,'Ko',flush=True);time.sleep(.8)
out={k:cache[k] for k in ch if k in cache}
js='/* Photos des animaux et plantes qu’on peut choisir par erreur et qui n’avaient pas de photo dans l’appli (Wikimedia Commons, licences libres).\n   Elles servent à comparer sa réponse avec la bonne dans les corrigés. Images intégrées pour tenir dans un seul fichier. */\nwindow.XPH='+json.dumps(out,ensure_ascii=False)+';\n'
open('d-photos-choix.js','w',encoding='utf8').write(js);print('total',len(out),'photos',len(js)//1024,'Ko')
