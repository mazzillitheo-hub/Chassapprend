# usage : python3 publication/img_pack.py chemin/vers/choix.webp
# Regroupe img/x/*.webp en un seul fichier pour l'artifact (limite de 512 fichiers) et window.IMGPACK
import json,re,os,glob,sys
S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','site');off=0;idx={};buf=bytearray()
for p in sorted(glob.glob(S+'/img/x/*')):
    b=open(p,'rb').read();idx['img/x/'+os.path.basename(p)]=[off,len(b)];buf+=b;off+=len(b)
open(sys.argv[1],'wb').write(buf)
f=S+'/d-photos-choix.js';js=re.sub(r'\n/\* pack \*/.*\Z','',open(f,encoding='utf8').read(),flags=re.S).rstrip()+'\n'
js+='/* pack */\nwindow.IMGPACK={f:"img/choix.webp",i:'+json.dumps(idx,separators=(',',':'))+'};\n'
open(f,'w',encoding='utf8').write(js);print(len(idx),'photos,',len(buf),'octets')
