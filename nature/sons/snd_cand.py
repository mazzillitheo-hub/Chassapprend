import requests,time,json,sys,os
S=requests.Session();S.headers['User-Agent']='PermisChasseRevision/1.2 (personal study app; https://claude.ai) python-requests'
CM='https://commons.wikimedia.org/w/api.php'
def api(**p):
    p.update(format='json',formatversion='2')
    for i in range(30):
        r=S.get(CM,params=p,timeout=30)
        if r.status_code==429: time.sleep(max(10,int(r.headers.get('Retry-After',0) or 0)));continue
        r.raise_for_status();time.sleep(1.0);return r.json()
Q=json.load(open(sys.argv[1]))
res=json.load(open('review/snd/cand.json')) if os.path.exists('review/snd/cand.json') else {}
for key,qs in Q.items():
    if key in res: continue
    ts=[]
    for q in qs:
        d=api(action='query',list='search',srnamespace=6,srlimit=15,srsearch=q+' filetype:audio')
        ts+=[h['title'] for h in d.get('query',{}).get('search',[]) if h['title'] not in ts]
    ts=ts[:20];out=[]
    if ts:
        d=api(action='query',prop='imageinfo',iiprop='url|size|mime|extmetadata|metadata',iiextmetadatafilter='LicenseShortName|Artist|ImageDescription',titles='|'.join(ts))
        for p in d['query']['pages']:
            if not p.get('imageinfo'):continue
            i=p['imageinfo'][0];md={m['name']:m['value'] for m in (i.get('metadata') or []) if isinstance(m,dict) and 'name' in m}
            lic=i.get('extmetadata',{}).get('LicenseShortName',{}).get('value','')
            desc=i.get('extmetadata',{}).get('ImageDescription',{}).get('value','')
            import re
            desc=re.sub('<[^>]+>','',desc)[:160]
            out.append({'t':p['title'],'lic':lic,'mime':i.get('mime'),'size':i.get('size'),'len':md.get('length') or md.get('playtime_seconds'),'desc':desc,'url':i.get('url')})
    res[key]=out;json.dump(res,open('review/snd/cand.json','w'),ensure_ascii=False,indent=0)
    print(key,len(out),flush=True)
