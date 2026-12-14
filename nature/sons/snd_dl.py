# télécharge les sons choisis, les coupe (max ~15 s), les normalise en mp3 mono, fait les spectrogrammes et écrit d-nature-sons.js
import requests,time,json,sys,os,re,subprocess
S=requests.Session();S.headers['User-Agent']='PermisChasseRevision/1.2 (personal study app; https://claude.ai) python-requests'
CM='https://commons.wikimedia.org/w/api.php'
OUT=sys.argv[1];os.makedirs(OUT+'/snd',exist_ok=True);os.makedirs('review/snd/raw',exist_ok=True);os.makedirs('review/snd/spec',exist_ok=True)
SEL=json.load(open('review/snd/sel.json'))  # key: [title, start, dur]
META=json.load(open('review/snd/meta.json'))  # key: [label, lat, group, desc]
ST=json.load(open('snd-state.json')) if os.path.exists('snd-state.json') else {}
def api(**p):
    p.update(format='json',formatversion='2')
    for i in range(30):
        r=S.get(CM,params=p,timeout=30)
        if r.status_code==429: print("429",r.headers.get("Retry-After"),flush=True);time.sleep(max(10,int(r.headers.get("Retry-After",0) or 0)));continue
        r.raise_for_status();time.sleep(0.6);return r.json()
def clean(h):
    h=re.sub(r'<[^>]+>','',h or '');h=re.sub(r'\s+',' ',h).strip();return h[:80] or 'Auteur inconnu'
need=[v[0] for k,v in SEL.items() if ST.get(k,{}).get('title')!=v[0] or not os.path.exists(f'review/snd/raw/{k}')]
info={}
for i in range(0,len(need),40):
    if not need[i:i+40]: break
    d=api(action='query',prop='imageinfo|videoinfo',iiprop='url|extmetadata',iiextmetadatafilter='LicenseShortName|LicenseUrl|Artist',viprop='derivatives',titles='|'.join(need[i:i+40]))
    norm={n['to']:n['from'] for n in d['query'].get('normalized',[])}
    for p in d['query']['pages']:
        if p.get('imageinfo'):
            ii=p['imageinfo'][0];ds=[x['src'] for x in (p.get('videoinfo') or [{}])[0].get('derivatives',[]) if x.get('type')=='audio/mpeg']
            ii['dl']=ds[0] if ds else ii['url'];info[norm.get(p['title'],p['title'])]=ii
for k,v in SEL.items():
    t,st,du=v[:3];hp=v[3] if len(v)>3 else 80
    raw=f'review/snd/raw/{k}'
    if ST.get(k,{}).get('title')!=t or not os.path.exists(raw):
        i=info.get(t)
        if not i: print('INTROUVABLE',k,t);continue
        r=S.get(i["dl"],timeout=120);time.sleep(25)
        if r.status_code!=200 and i['dl']!=i['url']:
            r=S.get(i["url"],timeout=120);time.sleep(25)
        if r.status_code!=200: print('PLUS TARD',k,r.status_code,flush=True);continue
        open(raw,'wb').write(r.content);em=i.get('extmetadata',{})
        ST[k]={'title':t,'cr':{'a':clean(em.get('Artist',{}).get('value')),'l':em.get('LicenseShortName',{}).get('value',''),'u':re.sub('^http://','https://',em.get('LicenseUrl',{}).get('value','') or ''),'p':i.get('descriptionurl','')}}
        json.dump(ST,open('snd-state.json','w'),ensure_ascii=False,indent=0)
    out=f'{OUT}/snd/{k}.mp3'
    if len(v)>4 and v[4].endswith('.sh'):  # montage particulier : script à côté de sel.json (ex. corbeau.sh)
        subprocess.run(['sh',os.path.join(os.path.dirname(os.path.abspath(__file__)),v[4]),raw,out],check=True)
    else:
      af=f"atrim=start={st}:duration={du},asetpts=PTS-STARTPTS,highpass=f={hp},dynaudnorm=f=150:g=15:m=8,afade=t=in:d=0.15,afade=t=out:st={max(0,du-0.6)}:d=0.6"
      if len(v)>4: af+=','+v[4]  # filtrage en plus (ex. coucou, tourterelle : on coupe les aigus où chantent les autres oiseaux)
      subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-af',af,'-ac','1','-ar','32000','-b:a','64k',out],check=True)
    subprocess.run(['ffmpeg','-v','error','-y','-i',out,'-lavfi','showspectrumpic=s=500x120:legend=0:color=intensity:scale=log',f'review/snd/spec/{k}.png'],check=True)
    dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',out],capture_output=True,text=True).stdout.strip() or 0)
    ST[k]['dur']=round(dur,1);json.dump(ST,open('snd-state.json','w'),ensure_ascii=False,indent=0)
    print('OK',k,round(dur,1),os.path.getsize(out)//1000,'ko',flush=True)
# fichier de données
SND={}
for k,(lab,lat,g,d) in META.items():
    if k in ST and os.path.exists(f'{OUT}/snd/{k}.mp3') and k in SEL:
        SND[k]={'n':lab,'lat':lat,'g':g,'d':d,'f':f'snd/{k}.mp3','cr':ST[k]['cr']}
groups={}
for k,v in SND.items(): groups.setdefault(v['g'],[]).append(k)
GN={'gibier':'Le gibier','pred':'Prédateurs et corvidés','nuit':'Rapaces nocturnes','bois':'Oiseaux des bois, des champs et des jardins','petit':'Amphibiens, insectes et petits mammifères'}
L=['## Apprendre à écouter','Beaucoup d’animaux s’entendent bien avant de se voir, surtout à l’aube, au crépuscule et la nuit. Écoute chaque son plusieurs fois, puis entraîne-toi avec les séries « Cris et chants » : on te fait écouter, tu trouves qui c’est.']
for g in GN:
    if g in groups: L+=['## '+GN[g],'@snd:'+','.join(groups[g])]
L.append('! Brame = cerf (mi-septembre à mi-octobre). Chuintement soufflé = effraie. Une seule note flûtée répétée la nuit = petit-duc. Rire sonore = pic vert.')
Q=[]
for g,ks in groups.items():
    for i,k in enumerate(ks):
        others=[x for x in ks if x!=k]
        if len(others)<3: others+= [x for gg,kk in groups.items() if gg!=g for x in kk][:3-len(others)]
        o=[SND[k]['n']]+[SND[x]['n'] for x in (others[i%len(others):]+others[:i%len(others)])[:3]]
        Q.append({'id':'nat-sons-'+k,'snd':k,'q':'Qui fait ce bruit ?','o':o,'a':0,'e':SND[k]['d']})
js='/* Cris et chants : sons de Wikimedia Commons (souvent xeno-canto), sous licence libre, raccourcis et normalisés (généré). */\nwindow.SOUNDS='+json.dumps(SND,ensure_ascii=False,indent=0)+';\n'
js+='(function(){const N=window.NATURE;if(!N||!Array.isArray(N.subs))return;N.subs.push({id:"sons",n:"Cris et chants",L:'+json.dumps(L,ensure_ascii=False)+',Q:'+json.dumps(Q,ensure_ascii=False)+'})})();\n'
open(f'{OUT}/d-nature-sons.js','w').write(js)
print(len(SND),'sons,',len(Q),'questions')
