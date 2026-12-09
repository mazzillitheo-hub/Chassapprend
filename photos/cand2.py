import requests,time,io,json,sys
from PIL import Image,ImageDraw,ImageFont
S=requests.Session();S.headers['User-Agent']='PermisChasseRevision/1.1 (personal study app; https://claude.ai) python-requests'
CM='https://commons.wikimedia.org/w/api.php';WP='https://fr.wikipedia.org/w/api.php'
def api(u,**p):
    p.update(format='json',formatversion='2')
    for i in range(30):
        r=S.get(u,params=p,timeout=30)
        if r.status_code==429: time.sleep(max(10,int(r.headers.get('Retry-After',0) or 0)));continue
        r.raise_for_status();time.sleep(1.2);return r.json()
try: F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',12)
except: F=ImageFont.load_default()
QS=json.loads(open(sys.argv[1]).read()) if sys.argv[1].endswith('.json') else json.loads(sys.argv[1])
out={}
for key,queries in QS.items():
    if __import__('os').path.exists(f'review/cand2/{key}.json'): continue
    ts=[]
    for q in queries:
        if q.startswith('File:'):
            ts.append(q) if q not in ts else None
        elif q.startswith('cat:'):
            d=api(CM,action='query',list='categorymembers',cmtitle=q[4:],cmtype='file',cmlimit=50)
            ts+=[h['title'] for h in d.get('query',{}).get('categorymembers',[]) if h['title'] not in ts]
        else:
            d=api(CM,action='query',list='search',srnamespace=6,srlimit=12,srsearch=q+' filetype:bitmap')
            ts+=[h['title'] for h in d.get('query',{}).get('search',[]) if h['title'] not in ts]
    ts=ts[:int(__import__('os').environ.get('MAXN','24'))]
    d=api(WP,action='query',prop='imageinfo',iiprop='url|size|mime|extmetadata',iiurlwidth=400,iiextmetadatafilter='LicenseShortName',titles='|'.join(ts))
    norm={n['to']:n['from'] for n in d['query'].get('normalized',[])}
    info={norm.get(p['title'],p['title']):p['imageinfo'][0] for p in d['query']['pages'] if p.get('imageinfo')}
    tiles=[]
    for t in ts:
        i=info.get(t)
        if not i or not i.get('thumburl') or i.get('mime') not in ('image/jpeg','image/png'): continue
        lic=i.get('extmetadata',{}).get('LicenseShortName',{}).get('value','')
        l=lic.lower()
        if not (l.startswith('cc by') or l.startswith('cc0') or l.startswith('public domain')) or '-nc' in l or '-nd' in l: continue
        if i.get('width',0)<int(__import__('os').environ.get('MINW','800')): continue
        for a in range(5):
            r=S.get(i['thumburl'],timeout=30)
            if r.status_code in (429,503): time.sleep(5);continue
            break
        if r.status_code!=200: continue
        try: im=Image.open(io.BytesIO(r.content)).convert('RGB')
        except Exception: continue
        im.thumbnail((390,300));tiles.append((t,im,i.get('width'),lic))
    cols=3;W=400;H=330
    sh=Image.new('RGB',(cols*W,max(1,(len(tiles)+cols-1)//cols)*H),'white');dr=ImageDraw.Draw(sh)
    for n,(t,im,w,l) in enumerate(tiles):
        x,y=(n%cols)*W,(n//cols)*H;sh.paste(im,(x+5,y+3));dr.text((x+5,y+305),f'{n}: {t[5:55]}',fill='black',font=F);dr.text((x+5,y+318),f'w={w} {l}',fill='black',font=F)
    sh.save(f'review/cand2/{key}.jpg',quality=82);out[key]=[t for t,*_ in tiles];print(key,len(tiles),flush=True);json.dump([[t,w,l] for t,im,w,l in tiles],open(f'review/cand2/{key}.json','w'),ensure_ascii=False)
json.dump(out,open('review/cand2/list.json','w'),ensure_ascii=False,indent=1)
