# Planches de candidates (8 par espèce) pour choisir à l'œil
import json,requests,io,time,sys,re
from PIL import Image,ImageDraw
S=requests.Session();S.headers['User-Agent']='PermisChasseRevision/1.2 (personal study app; https://claude.ai) python-requests'
st=json.load(open('state.json'));keys=sys.argv[1:] or list(st)
def get(u):
    for i in range(8):
        r=S.get(u,timeout=40)
        if r.status_code==429:time.sleep(15);continue
        r.raise_for_status();return r.content
for k in keys:
    c=st[k]['cand'][:8];W=330;H=250;sheet=Image.new('RGB',(W*4,(H+20)*2),'white');d=ImageDraw.Draw(sheet)
    for i,x in enumerate(c):
        u=re.sub(r'/\d+px-','/330px-',x['thumb'])
        try:im=Image.open(io.BytesIO(get(u))).convert('RGB')
        except Exception as e:print(k,i,'ERR',e);continue
        im.thumbnail((W,H));sheet.paste(im,((i%4)*W,(i//4)*(H+20)));d.text(((i%4)*W+4,(i//4)*(H+20)+H+4),f'{i} {x["title"][5:45]}',fill='black');time.sleep(0.4)
    sheet.save(f'sheet_{k}.jpg',quality=80);print(k,flush=True)
