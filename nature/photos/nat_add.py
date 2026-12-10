# ajoute des candidates à une espèce : nat_add.py key "requête" ["requête"...]
import json,sys,re,time,requests
S=requests.Session();S.headers['User-Agent']='PermisChasseRevision/1.2 (personal study app; https://claude.ai) python-requests'
CM='https://commons.wikimedia.org/w/api.php'
def api(**p):
    p.update(format='json',formatversion='2')
    for i in range(30):
        r=S.get(CM,params=p,timeout=30)
        if r.status_code==429: time.sleep(max(10,int(r.headers.get('Retry-After',0) or 0)));continue
        r.raise_for_status();time.sleep(0.6);return r.json()
def clean(h):
    h=re.sub(r'<[^>]+>','',h or '');h=re.sub(r'\s+',' ',h).strip();return h[:80] or 'Auteur inconnu'
ST=json.load(open('nat-state.json'));key=sys.argv[1];have={c['title'] for c in ST[key]['cand']}
ts=[]
for q in sys.argv[2:]:
    if q.startswith('File:'): ts.append(q);continue
    d=api(action='query',list='search',srnamespace=6,srlimit=12,srsearch=q+' filetype:bitmap')
    ts+=[h['title'] for h in d.get('query',{}).get('search',[]) if h['title'] not in ts]
ts=[t for t in ts if t not in have]
d=api(action='query',prop='imageinfo',iiprop='url|size|mime|extmetadata',iiurlwidth=960,iiextmetadatafilter='LicenseShortName|LicenseUrl|Artist',titles='|'.join(ts[:40])) if ts else {'query':{'pages':[]}}
info={p['title']:p['imageinfo'][0] for p in d['query']['pages'] if p.get('imageinfo')}
n=0
for t in ts:
    i=info.get(t)
    if not i or i.get('mime') not in ('image/jpeg','image/png') or i.get('width',0)<900 or '/thumb/' not in (i.get('thumburl') or ''): continue
    em=i.get('extmetadata',{});lic=em.get('LicenseShortName',{}).get('value','');l=lic.lower()
    if not (l.startswith('cc by') or l.startswith('cc0') or l.startswith('public domain')) or '-nc' in l or '-nd' in l: continue
    ST[key]['cand'].append({'title':t,'thumb':i['thumburl'],'w':i['width'],'cr':{'a':clean(em.get('Artist',{}).get('value')),'l':lic,'u':re.sub('^http://','https://',em.get('LicenseUrl',{}).get('value','') or ''),'p':i.get('descriptionurl','')}});n+=1
json.dump(ST,open('nat-state.json','w'),ensure_ascii=False,indent=0);print(key,'+',n,'candidates, total',len(ST[key]['cand']))
