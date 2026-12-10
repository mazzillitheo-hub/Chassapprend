# écrit d-nature-photos.js à partir des photos téléchargées (nat-dl.json)
import json,sys,re
OUT=sys.argv[1];DL=json.load(open('nat-dl.json'))
P={}
for f,v in sorted(DL.items(),key=lambda x:(re.sub(r'(-\d+)?\.webp$','',x[0]),int((re.search(r'-(\d+)\.webp$',x[0]) or [0,1])[1]))):
    k=re.sub(r'^img/|(-\d+)?\.webp$','',f)
    P.setdefault(k,[]).append({'f':f,'w':v['w'],'h':v['h'],'cr':v['cr']})
js='/* Photos de la partie Nature : Wikimedia Commons, licences libres (généré). La première photo de chaque espèce est la principale. */\nwindow.NPHOTOS='+json.dumps(P,ensure_ascii=False,indent=0)+';\n'
js+='(function(){const S=window.SPECIES=window.SPECIES||{},M=window.NSPM||{},P=window.NPHOTOS||{};for(const k in P){const m=M[k],ps=P[k];if(!m||!ps.length)continue;S[k]=Object.assign({n:m[0],lat:m[1],st:m[2],tag:m[3],cues:m[4].join(" · ")},ps[0],{more:ps.slice(1)})}})();\n'
open(OUT+'/d-nature-photos.js','w').write(js);print(len(P),'espèces',sum(len(v) for v in P.values()),'photos')
