# Nature : pour chaque espèce, cherche sur Commons, garde les candidates sous licence libre (largeur >= 1000),
# choisit les 3 premières (images de qualité d'abord), télécharge en 720 px, et note les suivantes comme remplaçantes.
import requests,time,io,json,sys,os,re
from PIL import Image
S=requests.Session();S.headers['User-Agent']='PermisChasseRevision/1.2 (personal study app; https://claude.ai) python-requests'
CM='https://commons.wikimedia.org/w/api.php'
OUT=sys.argv[2]; os.makedirs(OUT+'/img',exist_ok=True)
def api(**p):
    p.update(format='json',formatversion='2')
    for i in range(30):
        r=S.get(CM,params=p,timeout=30)
        if r.status_code==429: time.sleep(max(10,int(r.headers.get('Retry-After',0) or 0)));continue
        r.raise_for_status();time.sleep(0.6);return r.json()
def clean(h):
    h=re.sub(r'<[^>]+>','',h or '');h=re.sub(r'\s+',' ',h).strip();return h[:80] or 'Auteur inconnu'
Q=json.load(open(sys.argv[1]))
ST=json.load(open('nat-state.json')) if os.path.exists('nat-state.json') else {}
for key,qs in Q.items():
    if key in ST: continue
    ts=[]
    for q in qs:
        d=api(action='query',list='search',srnamespace=6,srlimit=12,srsearch=q+' filetype:bitmap')
        ts+=[h['title'] for h in d.get('query',{}).get('search',[]) if h['title'] not in ts]
    info={}
    for i in range(0,len(ts),40):
        d=api(action='query',prop='imageinfo',iiprop='url|size|mime|extmetadata',iiurlwidth=960,iiextmetadatafilter='LicenseShortName|LicenseUrl|Artist',titles='|'.join(ts[i:i+40]))
        for p in d['query']['pages']:
            if p.get('imageinfo'): info[p['title']]=p['imageinfo'][0]
    ok=[]
    for t in ts:
        i=info.get(t)
        if not i or i.get('mime') not in ('image/jpeg','image/png') or i.get('width',0)<1000 or '/thumb/' not in (i.get('thumburl') or ''): continue
        em=i.get('extmetadata',{});lic=em.get('LicenseShortName',{}).get('value','');l=lic.lower()
        if not (l.startswith('cc by') or l.startswith('cc0') or l.startswith('public domain')) or '-nc' in l or '-nd' in l: continue
        ok.append({'title':t,'thumb':i['thumburl'],'w':i['width'],'cr':{'a':clean(em.get('Artist',{}).get('value')),'l':lic,'u':re.sub('^http://','https://',em.get('LicenseUrl',{}).get('value','') or ''),'p':i.get('descriptionurl','')}})
    cur=json.load(open('nat-state.json')) if os.path.exists('nat-state.json') else {}
    cur[key]={'cand':ok,'pick':[c['title'] for c in ok[:3]],'done':1}
    json.dump(cur,open('nat-state.json','w'),ensure_ascii=False,indent=0)
    print(key,len(ok),flush=True)
