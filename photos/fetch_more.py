"""Photos supplémentaires : review/cand2/sel.json {clé:[indices dans review/cand2/<clé>.json]} (ou "File:..." directs)
→ site/img/<clé>-2.webp… et site/d-especes-plus.js (crédits complets). Reprend là où il s'est arrêté (more-state.json)."""
import requests,time,io,json,os,re,html,urllib.parse,sys
from PIL import Image
S=requests.Session();S.headers['User-Agent']='PermisChasseRevision/1.2 (personal study app; https://claude.ai) python-requests'
CM='https://commons.wikimedia.org/w/api.php'
OUT=sys.argv[1] if len(sys.argv)>1 else 'site'
IMG=os.path.join(OUT,'img');STATE='more-state.json'
def api(**p):
    p.update(format='json',formatversion='2')
    for a in range(60):
        r=S.get(CM,params=p,timeout=30)
        if r.status_code==429: time.sleep(max(10,int(r.headers.get('Retry-After',0) or 0)));continue
        r.raise_for_status();time.sleep(1.5);return r.json()
    r.raise_for_status()
def download(url):
    for a in range(12):
        r=S.get(url,timeout=60)
        if r.status_code==429 or r.status_code>=500: time.sleep(max(5,int(r.headers.get('Retry-After',0) or 0)));continue
        r.raise_for_status();return r.content
    r.raise_for_status()
def clean(h):
    t=re.sub(r'<[^>]+>',' ',h or '');t=html.unescape(t);t=re.sub(r'\s+',' ',t).strip();return t[:90]
sel=json.load(open('review/cand2/sel.json'))
state=json.load(open(STATE)) if os.path.exists(STATE) else {}
want={}
for k,idx in sel.items():
    lst=json.load(open(f'review/cand2/{k}.json')) if os.path.exists(f'review/cand2/{k}.json') else []
    ts=[]
    for i in idx:
        t=i if isinstance(i,str) else lst[i][0]
        if t not in ts: ts.append(t)
    want[k]=ts
todo=[t for k in want for t in want[k] if t not in state.get('_info',{})]
info=state.setdefault('_info',{})
for i in range(0,len(todo),40):
    d=api(action='query',prop='imageinfo',iiprop='url|size|mime|extmetadata',iiurlwidth=960,iiextmetadatafilter='Artist|LicenseShortName|LicenseUrl',titles='|'.join(todo[i:i+40]))
    norm={n['to']:n['from'] for n in d['query'].get('normalized',[])}
    for p in d['query']['pages']:
        if p.get('imageinfo'): info[norm.get(p['title'],p['title'])]=p['imageinfo'][0]
    json.dump(state,open(STATE,'w'),ensure_ascii=False)
more=state.setdefault('more',{})
for k,ts in want.items():
    got=more.get(k,[])
    keep=[g for g in got if g['title'] in ts]           # sélection modifiée : on garde ce qui reste choisi
    for n,t in enumerate(ts):
        if any(g['title']==t for g in keep): continue
        ii=info.get(t)
        if not ii: print('INTROUVABLE',k,t);continue
        used={g['f'] for g in keep};num=2
        while f'img/{k}-{num}.webp' in used: num+=1
        try: raw=download(ii.get('thumburl') or ii['url'])
        except Exception as ex: print('ÉCHEC',k,t,ex);continue
        im=Image.open(io.BytesIO(raw)).convert('RGB');im.thumbnail((800,600),Image.LANCZOS)
        f=f'img/{k}-{num}.webp';im.save(os.path.join(OUT,f),'WEBP',quality=70,method=6)
        md=ii.get('extmetadata',{})
        keep.append({'title':t,'f':f,'w':im.width,'h':im.height,'cr':{'a':clean(md.get('Artist',{}).get('value','')) or 'Auteur inconnu','l':md.get('LicenseShortName',{}).get('value',''),'u':md.get('LicenseUrl',{}).get('value',''),'p':'https://commons.wikimedia.org/wiki/'+urllib.parse.quote(t.replace(' ','_'))}})
        print('OK',k,f,'|',t,'|',os.path.getsize(os.path.join(OUT,f))//1024,'Ko',flush=True)
        more[k]=keep;json.dump(state,open(STATE,'w'),ensure_ascii=False)
        time.sleep(0.5)
    keep.sort(key=lambda g:ts.index(g['title']) if g['title'] in ts else 99);more[k]=keep
json.dump(state,open(STATE,'w'),ensure_ascii=False)
FIX={'This image was produced by me, David Castor':'David Castor'}
for v in more.values():
    for g in v:
        c=g['cr'];c['u']=re.sub(r'^http://','https://',c.get('u') or '')
        for bad,good in FIX.items():
            if c['a'].startswith(bad): c['a']=good
M={k:[{x:g[x] for x in ('f','w','h','cr')} for g in v] for k,v in more.items() if k in want and v}
js='/* Photos supplémentaires par espèce (Wikimedia Commons, licences libres), pour apprendre à reconnaître l’animal et pas une photo. Fichier généré. */\nwindow.SPECIES_MORE='+json.dumps(M,ensure_ascii=False,indent=0)+';\n(function(){const S=window.SPECIES||{},M=window.SPECIES_MORE||{};for(const k in M)if(S[k])S[k].more=M[k]})();\n'
open(os.path.join(OUT,'d-especes-plus.js'),'w').write(js)
print('espèces',len(M),'photos',sum(len(v) for v in M.values()))
