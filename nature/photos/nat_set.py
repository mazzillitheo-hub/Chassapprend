# usage: nat_set.py key i,j,k  (indices dans la liste des candidates ; pN = photo actuelle N)
import json,sys
ST=json.load(open('nat-state.json'))
for arg in sys.argv[1:]:
    key,ix=arg.split('=');old=ST[key]['pick'][:];new=[]
    for x in ix.split(','):
        new.append(old[int(x[1:])] if x.startswith('p') else ST[key]['cand'][int(x)]['title'])
    ST[key]['pick']=new;print(key,new)
json.dump(ST,open('nat-state.json','w'),ensure_ascii=False,indent=0)
