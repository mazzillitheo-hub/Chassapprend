# iPhone : reprend le dossier www de l'APK (tout en local) et ajoute les réglages propres à iOS
import os,shutil
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC=R+'/android/projet/assets/www'; DST=R+'/ios/PermisChasse/PermisChasse/www'
shutil.rmtree(DST,ignore_errors=True); shutil.copytree(SRC,DST)
p=DST+'/index.html'; s=open(p).read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
rep('<meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover">','<meta name=viewport content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">')
rep('</head><body>\n<script>\nwindow.__APK=1;\n','</head><body>\n<style>html{touch-action:manipulation;-webkit-tap-highlight-color:transparent;-webkit-text-size-adjust:100%}</style>\n<script>\nwindow.__APK=1;window.__IOS=1;\n')
open(p,'w').write(s)
print('ok',sum(len(f) for _,_,f in os.walk(DST)),'fichiers')
