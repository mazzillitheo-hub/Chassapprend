import json,sys,os
from PIL import Image,ImageDraw,ImageFont
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',13)
SITE='/home/claude/apkbuild/src/site';ST=json.load(open('nat-state.json'))
ks=sys.argv[2].split(',') if len(sys.argv)>2 else list(ST.keys())
W,H=300,225
rows=[k for k in ks if os.path.exists(f'{SITE}/img/{k}.webp')]
sh=Image.new('RGB',(130+3*(W+6),len(rows)*(H+6)),'white');d=ImageDraw.Draw(sh)
for r,k in enumerate(rows):
    d.text((4,r*(H+6)+100),k,fill='black',font=F)
    for c,f in enumerate([f'img/{k}.webp',f'img/{k}-2.webp',f'img/{k}-3.webp']):
        if os.path.exists(f'{SITE}/{f}'):
            im=Image.open(f'{SITE}/{f}').convert('RGB');im.thumbnail((W,H));sh.paste(im,(130+c*(W+6),r*(H+6)))
sh.save(sys.argv[1],quality=78);print(len(rows))
