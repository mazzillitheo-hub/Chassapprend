import sys, os
from PIL import Image, ImageDraw
OUT=sys.argv[1]
S=4; W=432*S
GREEN=(29,77,52,255); DARK=(17,48,32,255); MID=(47,107,69,255); ORANGE=(255,95,15,255)
def tree(d,cx,base,h,w,col,grow=0,trunk=True):
    g=grow
    for yb,yt,ww in [(0,0.56,1.0),(0.30,0.80,0.78),(0.56,1.0,0.55)]:
        d.polygon([(cx,base-h*yt-g*1.6),(cx-w*ww/2-g,base-h*yb+g*0.6),(cx+w*ww/2+g,base-h*yb+g*0.6)],fill=col)
    if trunk: d.rectangle([cx-w*0.07-g,base-g,cx+w*0.07+g,base+h*0.08+g],fill=col)
def fg(mono=False):
    im=Image.new('RGBA',(W,W),(0,0,0,0)); d=ImageDraw.Draw(im)
    c=lambda v:v*S
    o=(255,255,255,255) if mono else ORANGE
    dk=(255,255,255,255) if mono else DARK
    md=(255,255,255,150) if mono else MID
    r=c(44); cx,cy=c(246),c(176)
    d.ellipse([cx-r,cy-r,cx+r,cy+r],fill=o)
    base=c(290)
    tree(d,c(178),base,c(124),c(84),md,trunk=False)
    tree(d,c(258),base,c(96),c(66),md,trunk=False)
    # knock out a thin gap around the front tree so it reads against the sun
    gap=Image.new('L',(W,W),0); tree(ImageDraw.Draw(gap),c(216),base+c(4),c(148),c(100),255,grow=c(5))
    a=im.getchannel('A'); a.paste(0,(0,0),gap); im.putalpha(a)
    tree(d,c(216),base+c(4),c(148),c(100),dk)
    return im.resize((432,432),Image.LANCZOS)
def save(im,path):
    os.makedirs(os.path.dirname(path),exist_ok=True); im.save(path)
F=fg(); M=fg(True)
dens={'mdpi':1,'hdpi':1.5,'xhdpi':2,'xxhdpi':3,'xxxhdpi':4}
for k,m in dens.items():
    n=int(108*m)
    save(F.resize((n,n),Image.LANCZOS),f'{OUT}/res/mipmap-{k}/ic_launcher_foreground.png')
    save(M.resize((n,n),Image.LANCZOS),f'{OUT}/res/mipmap-{k}/ic_launcher_monochrome.png')
    # legacy: green rounded square with art cropped to the 72dp visible area
    full=Image.new('RGBA',(432,432),GREEN); full.alpha_composite(F)
    crop=full.crop((72,72,360,360))
    L=int(48*m); leg=crop.resize((L*4,L*4),Image.LANCZOS)
    mask=Image.new('L',(L*4,L*4),0); ImageDraw.Draw(mask).rounded_rectangle([0,0,L*4-1,L*4-1],radius=L*4*0.22,fill=255)
    out=Image.new('RGBA',(L*4,L*4),(0,0,0,0)); out.paste(leg,(0,0),mask)
    save(out.resize((L,L),Image.LANCZOS),f'{OUT}/res/mipmap-{k}/ic_launcher.png')
# preview: circle mask like Pixel launcher
full=Image.new('RGBA',(432,432),GREEN); full.alpha_composite(F)
crop=full.crop((72,72,360,360)).resize((288,288))
mask=Image.new('L',(288,288),0); ImageDraw.Draw(mask).ellipse([0,0,287,287],fill=255)
pv=Image.new('RGBA',(600,300),(240,240,240,255)); pv.paste(crop,(6,6),mask)
mono=Image.new('RGBA',(432,432),(60,70,64,255)); mono.alpha_composite(M); mc=mono.crop((72,72,360,360)).resize((288,288))
pv.paste(mc,(306,6),mask); pv.save(f'{OUT}/../icon_preview.png')
