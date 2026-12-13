# Planches de choix : 3 espèces par image, 6 candidates par espèce (numérotées 0-5)
import json,requests,io,time,sys,re,os
from PIL import Image,ImageDraw
S=requests.Session();S.headers['User-Agent']='PermisChasseRevision/1.3 (personal study app; https://claude.ai) python-requests'
st=json.load(open('state.json'));keys=[k for k in st if not os.path.exists(f'th/{re.sub("[^a-z]","",k.lower())}_5.jpg') and not os.path.exists(f'th/{re.sub("[^a-z]","",k.lower())}.done')]
os.makedirs('th',exist_ok=True)
def get(u):
    for i in range(10):
        r=S.get(u,timeout=40)
        if r.status_code==429:time.sleep(12);continue
        r.raise_for_status();return r.content
for k in keys:
    sl=re.sub("[^a-z]","",k.lower())
    for i,x in enumerate(st[k]['cand'][:6]):
        f=f'th/{sl}_{i}.jpg'
        if os.path.exists(f):continue
        try:
            im=Image.open(io.BytesIO(get(re.sub(r'/\d+px-','/250px-',x['thumb'])))).convert('RGB');im.thumbnail((220,165));im.save(f,quality=80)
        except Exception as e:print(k,i,'ERR',e,flush=True)
        time.sleep(.3)
    open(f'th/{sl}.done','w').write('1');print('vignettes',k,flush=True)
# assembler
ks=list(st);n=0
for g in range(0,len(ks),3):
    grp=ks[g:g+3];W,H=220,165;sh=Image.new('RGB',(W*6+10,(H+22)*len(grp)),'white');d=ImageDraw.Draw(sh)
    for r,k in enumerate(grp):
        sl=re.sub("[^a-z]","",k.lower())
        for i in range(6):
            f=f'th/{sl}_{i}.jpg'
            if os.path.exists(f):im=Image.open(f);sh.paste(im,(i*W+(W-im.width)//2,r*(H+22)+(H-im.height)//2))
            d.text((i*W+4,r*(H+22)+H+4),f'{k} {i}',fill='black')
    sh.save(f'sheet{g//3:02d}.jpg',quality=82);n+=1
print('planches',n)
