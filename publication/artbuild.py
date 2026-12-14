# Prépare le dossier du site publié en artifact : une version d'artifact est limitée à 512 fichiers,
# donc les fichiers de questions d-*.js sont réunis en un seul data-NN.js et les 33 sons en un seul snd/sons.mp3
# (table d'accès window.SNDPACK écrite par nature/sons/snd_pack.py à la fin de site/d-nature-sons.js).
# usage : python3 publication/artbuild.py 27 dossier_de_sortie chemin/vers/sons.mp3
import re,sys,os,shutil
SITE=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','site')
def page(src_html,data):
    out=[];put=False
    for l in src_html.split('\n'):
        if re.fullmatch(r'\s*<script src="d-[^"]+"></script>\s*',l):
            if not put:out.append(f'<script src="{data}"></script>');put=True
            continue
        out.append(l)
    return '\n'.join(out)
def names(src_html):return re.findall(r'<script src="(d-[^"]+)"></script>',src_html)
def bundle(ns):
    return ''.join(f'/* ---- {n} ---- */\n'+open(os.path.join(SITE,n),encoding='utf8').read().rstrip()+'\n;\n' for n in ns)
if __name__=='__main__':
    nn,out,pack=sys.argv[1],sys.argv[2],sys.argv[3];os.makedirs(out+'/snd',exist_ok=True)
    h=open(os.path.join(SITE,'index.html'),encoding='utf8').read()
    open(f'{out}/index.html','w',encoding='utf8').write(page(h,f'data-{nn}.js'))
    open(f'{out}/data-{nn}.js','w',encoding='utf8').write(bundle(names(h)))
    shutil.copy(pack,out+'/snd/sons.mp3')
    print(out,len(names(h)),'fichiers de données réunis')
