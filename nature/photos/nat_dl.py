# télécharge les photos choisies (pick) en 720 px webp et écrit d-nature-especes.js
import requests,time,io,json,sys,os
from PIL import Image
S=requests.Session();S.headers['User-Agent']='PermisChasseRevision/1.2 (personal study app; https://claude.ai) python-requests'
OUT=sys.argv[1];os.makedirs(OUT+'/img',exist_ok=True)
ST=json.load(open('nat-state.json'));DL=json.load(open('nat-dl.json')) if os.path.exists('nat-dl.json') else {}
for key,v in ST.items():
    cands={c['title']:c for c in v['cand']}
    for n,t in enumerate(v['pick']):
        c=cands.get(t)
        if not c: print('INTROUVABLE',key,t);continue
        f=f'img/{key}.webp' if n==0 else f'img/{key}-{n+1}.webp'
        if DL.get(f,{}).get('title')==t and os.path.exists(OUT+'/'+f): continue
        for a in range(12):
            r=S.get(c['thumb'],timeout=60)
            if r.status_code in (429,503): time.sleep(min(60,max(5,int(r.headers.get('Retry-After',0) or 5))));continue
            break
        if r.status_code!=200: print('ÉCHEC',key,t,r.status_code);continue
        im=Image.open(io.BytesIO(r.content)).convert('RGB');im.thumbnail((720,540),Image.LANCZOS);im.save(OUT+'/'+f,'WEBP',quality=70,method=6)
        DL[f]={'title':t,'w':im.width,'h':im.height,'cr':c['cr']};json.dump(DL,open('nat-dl.json','w'),ensure_ascii=False,indent=0)
        print('OK',f,im.size,flush=True)
# supprime de DL ce qui n'est plus choisi
keep={}
for key,v in ST.items():
    for n,t in enumerate(v['pick']):
        f=f'img/{key}.webp' if n==0 else f'img/{key}-{n+1}.webp'
        if f in DL and DL[f]['title']==t: keep[f]=DL[f]
json.dump(keep,open('nat-dl.json','w'),ensure_ascii=False,indent=0)
