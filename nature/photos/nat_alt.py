import json,sys,io,time,requests
from PIL import Image,ImageDraw,ImageFont
S=requests.Session();S.headers['User-Agent']='PermisChasseRevision/1.2 (personal study app; https://claude.ai) python-requests'
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',12)
ST=json.load(open('nat-state.json'));key=sys.argv[1];n=int(sys.argv[2]) if len(sys.argv)>2 else 12
cs=[(i,c) for i,c in enumerate(ST[key]['cand']) if c['title'] not in ST[key]['pick']][:n]
tiles=[]
for i,c in cs:
    u=c['thumb'].replace('/960px-','/330px-')
    for a in range(6):
        r=S.get(u,timeout=30)
        if r.status_code in (429,503): time.sleep(5);continue
        break
    if r.status_code!=200: continue
    im=Image.open(io.BytesIO(r.content)).convert('RGB');im.thumbnail((300,220));tiles.append((i,c['title'],im))
cols=4;W,H=310,245
sh=Image.new('RGB',(cols*W,((len(tiles)+cols-1)//cols)*H),'white');d=ImageDraw.Draw(sh)
for n_,(i,t,im) in enumerate(tiles):
    x,y=(n_%cols)*W,(n_//cols)*H;sh.paste(im,(x+5,y));d.text((x+5,y+225),f'{i}: {t[5:45]}',fill='black',font=F)
sh.save(f'/tmp/alt_{key}.jpg',quality=78);print(key,len(tiles))
