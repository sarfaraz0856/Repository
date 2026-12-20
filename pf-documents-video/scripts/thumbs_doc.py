import cv2, numpy as np, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter
FD='/root/pf/fonts/'; W,H=1280,720
def F(sz,w='ExtraBold'): return ImageFont.truetype(f'{FD}Poppins-{w}.ttf', sz, layout_engine=ImageFont.Layout.RAQM)
capP=cv2.VideoCapture('/root/pf3/src.mp4'); capE=cv2.VideoCapture('/root/pf/intra.mp4')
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
import os; os.chdir('/root/pf3')
# ---------- T1: size table ----------
im=base()
text(im,(56,52),'PF के लिए',F(110),DTEAL+(255,))
text(im,(56,180),'PHOTO SIZE?',F(118),TEAL+(255,))
pill(im,(60,372),'3.5 x 4.5 cm  •  100 KB',F(58),RED,WHITE)
pill(im,(60,498),'Aadhaar • Cheque • PDF भी',F(50),TEAL,WHITE)
shot=grab(50.0,(222,180,470,560),0.95)
card(im,shot,(1040,430),rot=-4,border=TEAL,bw=12)
pill(im,(1040,60),'FREE',F(60),GRN,WHITE,rot=4)
tick(im,(1190,620),66,GRN)
im.convert('RGB').save('thumb/thumbnail_1.jpg',quality=93)
# ---------- T2: 100 KB ----------
im=base()
text(im,(54,46),'Photo को',F(120),DTEAL+(255,))
text(im,(56,190),'100 KB',F(190),RED+(255,))
text(im,(60,410),'कैसे करें?',F(100),DTEAL+(255,))
shot=grab(79.0,(560,330,800,720),1.0)
card(im,shot,(1010,400),rot=3,border=TEAL,bw=12)
pill(im,(56,560),'PDF 1 MB  •  Cheque 300 KB',F(48),TEAL,WHITE)
pill(im,(820,52),'2 मिनट में',F(50),GRN,WHITE,rot=3)
im.convert('RGB').save('thumb/thumbnail_2.jpg',quality=93)
# ---------- T3: error ----------
im=base(dark=True); d=ImageDraw.Draw(im)
for i in range(10): d.ellipse([850-i*34,-320-i*34,1600+i*34,380+i*34],outline=TEAL+(40,),width=2)
text(im,(54,44),'PF Upload',F(110),WHITE+(255,),shadow=5)
text(im,(54,176),'ERROR?',F(170),RED+(255,),stroke=7,sfill=WHITE)
pill(im,(56,420),'File Size Too Large',F(54),WHITE,RED)
pill(im,(56,540),'Photo • Aadhaar • Cheque • PDF - सही साइज़',F(44),TEAL,WHITE)
shot=grab(192.0,(520,400,820,600),1.35)
card(im,shot,(990,400),rot=-3,border=RED,bw=12)
tick(im,(1170,580),66,GRN)
im.convert('RGB').save('thumb/thumbnail_3.jpg',quality=93)
print('thumbs ok')
