import cv2, numpy as np, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter
FD='/root/pf/fonts/'; W,H=1280,720
def F(sz,w='ExtraBold'): return ImageFont.truetype(f'{FD}Poppins-{w}.ttf', sz, layout_engine=ImageFont.Layout.RAQM)
def grab(t,box,scale=1.0,cap=None):
    cap=cap or capP
    cap.set(cv2.CAP_PROP_POS_FRAMES,int(t*30)); ok,f=cap.read(); x1,y1,x2,y2=box
    im=Image.fromarray(cv2.cvtColor(f[y1:y2,x1:x2],cv2.COLOR_BGR2RGB))
    return im.resize((int(im.width*scale),int(im.height*scale)),Image.LANCZOS)
def grad(c1,c2,ang=0):
    y,x=np.mgrid[0:H,0:W]; t=((x/W)*math.cos(ang)+(y/H)*math.sin(ang)); t=(t-t.min())/(t.max()-t.min())
    a=np.array(c1)[None,None,:]*(1-t[...,None])+np.array(c2)[None,None,:]*t[...,None]; return Image.fromarray(a.astype(np.uint8)).convert('RGBA')
def text(im,xy,s,f,fill,stroke=0,sfill=(0,0,0),shadow=None):
    d=ImageDraw.Draw(im)
    if shadow: d.text((xy[0]+shadow,xy[1]+shadow),s,font=f,fill=(0,0,0,150),stroke_width=stroke,stroke_fill=(0,0,0,150))
    d.text(xy,s,font=f,fill=fill,stroke_width=stroke,stroke_fill=sfill)
def tw(s,f): return ImageDraw.Draw(Image.new('RGB',(4,4))).textbbox((0,0),s,font=f)[2]
def card(im,shot,xy,rot=0,border=(255,255,255),bw=10,rad=26):
    c=Image.new('RGBA',(shot.width+2*bw,shot.height+2*bw),(0,0,0,0)); d=ImageDraw.Draw(c)
    d.rounded_rectangle([0,0,c.width-1,c.height-1],rad,fill=border+(255,)); 
    m=Image.new('L',shot.size,0); ImageDraw.Draw(m).rounded_rectangle([0,0,shot.width-1,shot.height-1],rad-8,fill=255); c.paste(shot,(bw,bw),m)
    sh=Image.new('RGBA',(c.width+80,c.height+80),(0,0,0,0)); ImageDraw.Draw(sh).rounded_rectangle([40,48,40+c.width,48+c.height],rad,fill=(0,0,0,150)); sh=sh.filter(ImageFilter.GaussianBlur(18))
    sh.alpha_composite(c,(40,40)); sh=sh.rotate(rot,expand=True,resample=Image.BICUBIC); im.alpha_composite(sh,(int(xy[0]-sh.width/2),int(xy[1]-sh.height/2)))
def pill(im,xy,s,f,bg,fg,pad=(26,10),rot=0):
    w=tw(s,f)+2*pad[0]; h=f.size+2*pad[1]+10; p=Image.new('RGBA',(w+8,h+8),(0,0,0,0)); d=ImageDraw.Draw(p)
    d.rounded_rectangle([0,0,w,h],h//2,fill=bg+(255,)); d.text((pad[0],pad[1]-2),s,font=f,fill=fg)
    p=p.rotate(rot,expand=True,resample=Image.BICUBIC); im.alpha_composite(p,(int(xy[0]),int(xy[1])))
def tick(im,c,r,col=(22,163,74)):
    d=ImageDraw.Draw(im); x,y=c; d.ellipse([x-r-8,y-r-8,x+r+8,y+r+8],fill=(255,255,255,255)); d.ellipse([x-r,y-r,x+r,y+r],fill=col+(255,))
    d.line([x-r*.45,y+r*.02,x-r*.1,y+r*.38,x+r*.5,y-r*.32],fill=(255,255,255,255),width=int(r*.22),joint='curve')
TEAL=(15,128,129); DTEAL=(27,59,60); MINT=(231,247,245); RED=(216,63,67); WHITE=(255,255,255); GRN=(22,163,74)
def base(dark=False):
    im=Image.new('RGBA',(W,H),(DTEAL if dark else (250,253,253))+(255,)); d=ImageDraw.Draw(im)
    if not dark:
        # soft mint panel like the portal page background
        d.rounded_rectangle([-40,108,W+40,H-58],0,fill=(240,250,249,255))
        for i in range(10): d.ellipse([900-i*34,-300-i*34,1600+i*34,400+i*34],outline=TEAL+(10,),width=2)
    # portal-style teal nav bar + dark teal footer
    d.rectangle([0,0,W,22],fill=DTEAL+(255,)); d.rectangle([0,22,W,30],fill=TEAL+(255,))
    d.rectangle([0,H-26,W,H],fill=(DTEAL if not dark else TEAL)+(255,))
    return im

import sys; sys.path.insert(0, '/root/pf4'); import plan as P
DOC = Image.open('/root/pf4/form/filled_doc.png')
def crop(p, x0, y0, x1, y1, scale):
    im = DOC.crop((int(P.X(x0)), int(P.Y(p, y0)), int(P.X(x1)), int(P.Y(p, y1)))); return im.resize((int(im.width * scale), int(im.height * scale)), Image.LANCZOS)
import os; os.chdir('/root/pf4')
# ---------- T1: 10% TDS ----------
im = base()
text(im, (56, 46), 'PF निकालने पर', F(96), DTEAL + (255,))
text(im, (52, 166), '10% TDS?', F(150), RED + (255,))
pill(im, (58, 392), 'Form 15G नहीं, अब', F(54), TEAL, WHITE)
text(im, (56, 480), 'FORM 121', F(150), DTEAL + (255,))
card(im, crop(0, 100, 128, 400, 300, 0.47), (1040, 270), rot=-4, border=TEAL, bw=12)
card(im, crop(1, 240, 150, 440, 232, 0.62), (1010, 560), rot=3, border=TEAL, bw=10)
pill(im, (900, 44), 'NEW 2026', F(46), GRN, WHITE, rot=3)
im.convert('RGB').save('thumb/thumbnail_1.jpg', quality=93)
# ---------- T2: 15G -> 121 ----------
im = base(); d = ImageDraw.Draw(im)
text(im, (56, 44), 'FORM 15G', F(120), (120, 135, 140, 255)); w = tw('FORM 15G', F(120))
d.line([46, 128, 66 + w, 112], fill=RED + (255,), width=14)
pill(im, (70 + w + 24, 76), 'बंद', F(60), RED, WHITE, rot=-4)
text(im, (52, 186), 'FORM 121', F(168), TEAL + (255,))
text(im, (58, 416), 'कैसे भरें?', F(104), DTEAL + (255,))
pill(im, (58, 566), 'PF  •  Line by Line', F(52), RED, WHITE)
card(im, crop(0, 100, 372, 480, 560, 0.42), (1010, 500), rot=3, border=TEAL, bw=12)
im.convert('RGB').save('thumb/thumbnail_2.jpg', quality=93)
# ---------- T3: save TDS (dark) ----------
im = base(dark=True); d = ImageDraw.Draw(im)
for i in range(10): d.ellipse([850 - i * 34, -320 - i * 34, 1600 + i * 34, 380 + i * 34], outline=TEAL + (40,), width=2)
text(im, (54, 40), 'PF का TDS', F(120), WHITE + (255,), shadow=5)
text(im, (54, 180), 'बचाएँ!', F(190), (255, 208, 0, 255), stroke=6, sfill=DTEAL)
pill(im, (56, 440), 'नया FORM 121 (पुराना 15G)', F(52), WHITE, RED)
pill(im, (56, 556), 'Sample के साथ  •  कौन भर सकता है', F(44), TEAL, WHITE)
card(im, crop(0, 100, 128, 400, 300, 0.5), (1000, 400), rot=-3, border=RED, bw=12)
tick(im, (1180, 590), 66, GRN)
im.convert('RGB').save('thumb/thumbnail_3.jpg', quality=93)
ims = [Image.open(f'thumb/thumbnail_{i}.jpg').resize((640, 360)) for i in (1, 2, 3)]; o = Image.new('RGB', (1920, 360))
for i, t in enumerate(ims): o.paste(t, (i * 640, 0))
o.save('thumb/all.jpg', quality=88); print('thumbs ok')
