# Regroupe les sons en un seul fichier pour l'artifact (limite de 512 fichiers par version).
# Écrit src/artifact-extra/sons.mp3 et la table window.SNDPACK à la fin de d-nature-sons.js.
import json,re,os
B='/home/claude/apkbuild'; SITE=B+'/src/site'
js=open(SITE+'/d-nature-sons.js',encoding='utf8').read()
js=re.sub(r'\n/\* pack \*/.*\Z','',js,flags=re.S).rstrip()+'\n'
fs=sorted(set(re.findall(r'"f": "(snd/[^"]+\.mp3)"',js)))
off=0;idx={};buf=bytearray()
for f in fs:
    b=open(SITE+'/'+f,'rb').read();idx[f]=[off,len(b)];buf+=b;off+=len(b)
open(B+'/src/artifact-extra/sons.mp3','wb').write(buf)
js+='/* pack */\nwindow.SNDPACK={f:"snd/sons.mp3",i:'+json.dumps(idx,separators=(',',':'))+'};\n'
open(SITE+'/d-nature-sons.js','w',encoding='utf8').write(js)
print(len(fs),'sons,',len(buf),'octets')
