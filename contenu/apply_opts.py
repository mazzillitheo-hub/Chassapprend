# Applique les nouvelles réponses (opts*.py) dans les fichiers de données, sans toucher à l’ordre ni à la bonne réponse
import re,sys,json,glob
import os
HERE=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,HERE)
R={}
for m in ['opts1','opts2','opts3']+sys.argv[1:]:
    R.update(__import__(m).R)
SITE=os.path.join(os.path.dirname(HERE),'site')+'/'
def js_arr(lst,q):
    for x in lst: assert q not in x and '\\' not in x,(x)
    return '['+','.join(q+x+q for x in lst)+']'
done=set()
for f in glob.glob(SITE+'d-*.js'):
    s=open(f,encoding='utf8').read();o=s
    for qid,new in R.items():
        # format permis : {id:"…",q:"…",o:[…],a:N
        m=re.search(r'\{id:"'+re.escape(qid)+r'",q:"(?:[^"\\]|\\.)*",o:(\[(?:"(?:[^"\\]|\\.)*",?)+\])',s)
        if m:
            old=json.loads(m.group(1));assert len(old)==len(new),(qid,old,new)
            s=s[:m.start(1)]+js_arr(new,'"')+s[m.end(1):];done.add(qid);continue
        # format Nature : t('sub',n,'…',[…],
        if qid.startswith('nat-') and '-p' not in qid:
            sub,n=qid.split('-')[1],int(qid.split('-')[2])
            m=re.search(r"t\('"+sub+r"',"+str(n)+r",'(?:[^'\\]|\\.)*',(\[(?:'(?:[^'\\]|\\.)*',?)+\])",s)
            if m:
                old=re.findall(r"'((?:[^'\\]|\\.)*)'",m.group(1));assert len(old)==len(new),(qid,old,new)
                s=s[:m.start(1)]+js_arr(new,"'")+s[m.end(1):];done.add(qid)
    if s!=o:open(f,'w',encoding='utf8').write(s);print('modifié',f.split('/')[-1])
miss=[k for k in R if k not in done];print(len(done),'appliquées ; introuvables :',miss)
