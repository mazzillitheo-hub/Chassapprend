# Assemble les icônes à partir des rendus de mkicons.js : Android (premier plan, monochrome, anciennes tailles) et iPhone (1024)
import sys
from PIL import Image, ImageDraw
import numpy as np
O='/home/claude/mascotte/out';R=sys.argv[1] if len(sys.argv)>1 else '/home/claude/apkbuild/proj/res';IOS=sys.argv[2] if len(sys.argv)>2 else '/home/claude/ios/PermisChasse/PermisChasse/Assets.xcassets/AppIcon.appiconset/icon-1024.png'
im=np.array(Image.open(f'{O}/mono-raw-432.png').convert('RGBA')).astype(int)
lum=(im[...,0]+im[...,1]+im[...,2])//3;a=(im[...,3]*lum//255).astype('uint8')
mono=np.zeros(im.shape,dtype='uint8');mono[...,:3]=255;mono[...,3]=a;MONO=Image.fromarray(mono)
FG=Image.open(f'{O}/fg-432.png').convert('RGBA');LEG=Image.open(f'{O}/legacy-192.png').convert('RGBA')
for k,m in {'mdpi':1,'hdpi':1.5,'xhdpi':2,'xxhdpi':3,'xxxhdpi':4}.items():
    n=int(108*m);d=f'{R}/mipmap-{k}'
    FG.resize((n,n),Image.LANCZOS).save(f'{d}/ic_launcher_foreground.png')
    MONO.resize((n,n),Image.LANCZOS).save(f'{d}/ic_launcher_monochrome.png')
    L=int(48*m);big=LEG.resize((L*4,L*4),Image.LANCZOS)
    mask=Image.new('L',(L*4,L*4),0);ImageDraw.Draw(mask).rounded_rectangle([0,0,L*4-1,L*4-1],radius=int(L*4*.22),fill=255)
    out=Image.new('RGBA',(L*4,L*4),(0,0,0,0));out.paste(big,(0,0),mask);out.resize((L,L),Image.LANCZOS).save(f'{d}/ic_launcher.png')
Image.open(f'{O}/ios-1024.png').convert('RGB').save(IOS)
print('icônes ok')
