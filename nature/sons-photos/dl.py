# Télécharge les photos choisies (960 px), les réduit à 640 px en WebP et écrit d-sons-photos.js (images intégrées)
import json,requests,io,time,re,base64,sys
from PIL import Image
S=requests.Session();S.headers['User-Agent']='PermisChasseRevision/1.2 (personal study app; https://claude.ai) python-requests'
st=json.load(open('state.json'))
PICK={'caille':6,'oie':0,'moyenduc':4,'petitduc':4,'coucou':1,'grive':3,'rossignol':3,'alouette':0,'pinson':4,'loriot':2,'hirondelle':1,'rainette':3,'grillon':1,'cigale':4,'grenouille':1}
def get(u):
    for i in range(10):
        r=S.get(u,timeout=60)
        if r.status_code==429:time.sleep(20);continue
        r.raise_for_status();return r.content
out={}
for k,i in PICK.items():
    c=st[k]['cand'][i];u=re.sub(r'/\d+px-','/960px-',c['thumb'])
    im=Image.open(io.BytesIO(get(u))).convert('RGB');im.thumbnail((640,640))
    b=io.BytesIO();im.save(b,'WEBP',quality=70,method=6);open(f'img/{k}.webp','wb').write(b.getvalue())
    out[k]={'f':'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode(),'w':im.size[0],'h':im.size[1],'cr':c['cr'],'t':c['title']}
    print(k,im.size,len(b.getvalue())//1024,'Ko',c['title'][:60],flush=True);time.sleep(1)
js='/* Photos des animaux à cris qui n’ont pas de photo ailleurs dans l’appli (Wikimedia Commons, licences libres) ; images intégrées pour tenir dans un seul fichier */\nwindow.SNDPH='+json.dumps({k:{x:v[x] for x in ('f','w','h','cr')} for k,v in out.items()},ensure_ascii=False,separators=(',',':'))+';\n'
open('d-sons-photos.js','w',encoding='utf8').write(js);print('total',len(js)//1024,'Ko')
