# Build Arabic overlay PNGs covering the burned-in English text, plus ffmpeg command.
import json, os, sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
S='/tmp/claude-0/-home-user-Repository/b4b3560f-6a95-5352-8f12-41136e99024b/scratchpad'
D=S+'/ar_hd'; OV=D+'/ov'; FK=D+'/fonts/NotoKufiArabic-Bold.ttf'; FS=D+'/fonts/NotoSansArabic-Bold.ttf'
W,H=1920,1080
LC=[36.7,49.72,57.18,51.9,57.9,52.32,51.64,50.0,45.12,48.8,51.2,55.98,48.2,48.16,54.24]
OFF=[sum(LC[:i]) for i in range(15)]
KMISS=set(':,-.%$()')
def font(s,size,kufi):
    p=FK if kufi and not (set(s)&KMISS) else FS
    return ImageFont.truetype(p,size,layout_engine=ImageFont.Layout.RAQM)
def tw(d,s,f): b=d.textbbox((0,0),s,font=f,direction='rtl',language='ar'); return b[2]-b[0]
def panel(rows,cy,path,gold_first=True):
    im=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(im)
    fonts=[font(t,sz,k) for t,sz,k in rows]
    hs=[int(sz*1.55) for _,sz,_ in rows]; th=sum(hs)
    wmax=max(tw(d,t,f) for (t,_,_),f in zip(rows,fonts))
    bw=W+40; bh=th+70
    y0=int(cy*H-bh/2)
    m=Image.new('L',(W,H),0); ImageDraw.Draw(m).rounded_rectangle([(W-bw)//2,y0,(W+bw)//2,y0+bh],0,fill=255)
    m=m.filter(ImageFilter.GaussianBlur(10))
    bg=Image.new('RGBA',(W,H),(10,10,14,255)); bg.putalpha(m); im=Image.alpha_composite(im,bg); d=ImageDraw.Draw(im)
    # gold accent line
    d.rectangle([W//2-60,y0+8,W//2+60,y0+12],fill=(212,170,80,255))
    y=y0+35
    for i,((t,sz,k),f,h) in enumerate(zip(rows,fonts,hs)):
        col=(240,200,110,255) if (i==0 and gold_first) else (245,245,245,255)
        d.text((W//2,y+h//2),t,font=f,fill=col,anchor='mm',direction='rtl',language='ar',stroke_width=2,stroke_fill=(0,0,0,255))
        y+=h
    im.save(path)
CH=['حلم الكونت زبلن','عملاق السماء','الغاز','فندق في السماء','علامة على الذيل','عبر الأطلسي','الرحلة الأخيرة','التأخير','العاصفة','34 ثانية','النجاة','«يا للإنسانية!»','لماذا اشتعلت النار؟','نهاية عصر']
CAP={0:[('6 مايو 1937، ليكهرست، نيوجيرسي','19:25',.06)],
1:[('1900، أول منطاد زبلن','بحيرة كونستانس',.15),('1929، غراف زبلن','تطير حول العالم',.75)],
2:[('المنطاد هيندنبورغ','طولها 245 مترًا، و200 ألف متر مكعب من الغاز',.25),('الرحلة الأولى','4 مارس 1936',.8)],
3:[('الهيدروجين يشتعل','والهيليوم لا يشتعل',.3),('1927، أمريكا','تقييد تصدير الهيليوم',.62)],
4:[('الصالون','بيانو من الألومنيوم',.2),('غرفة التدخين','ولاعة كهربائية واحدة',.8)],
5:[('1936','أداة للدعاية',.15),('1 أغسطس 1936','أولمبياد برلين',.45),('هوغو إكنر','رئيس شركة زبلن',.7)],
6:[('من فرانكفورت إلى نيويورك','نحو يومين ونصف',.3),('تذكرة ذهاب فقط','400 دولار',.55)],
7:[('3 مايو 1937، فرانكفورت','36 راكبًا، و61 من الطاقم',.12),('القبطان ماكس بروس','وعلى متنها القبطان إرنست ليمان',.75)],
8:[('رياح معاكسة','تأخير نحو 12 ساعة',.25),('6 مايو، نيويورك','قرب مبنى إمباير ستيت',.7)],
9:[('ليكهرست','عواصف رعدية',.12),('19:21','إلقاء حبال الهبوط',.78)],
10:[('19:25','الحريق',.12),('34 ثانية','',.82)],
11:[('فيرنر فرانتس','فتى الخدمة، 14 عامًا، نجا',.35),('نجا 62، وتوفي 36','',.78)],
12:[('هيربرت موريسون','إذاعة شيكاغو',.12),('الجرائد السينمائية','عُرضت في دور السينما خلال أيام',.7)],
13:[('التحقيقات','أمريكا وألمانيا',.1),('السبب الأرجح','شرارة أشعلت هيدروجين متسربًا',.72)],
14:[('1940','تفكيك آخر سفن الزبلن',.3)]}
ev=[]  # (global_start, dur, png)
n=0
def add(path,t,d):
    ev.append((round(t-0.45,3),d+0.9,path))
for c in range(15):
    if c>0:
        p=f'{OV}/card{c}.png'; panel([(f'الفصل {c}',44,True),(CH[c-1],96,True)],.46,p); add(p,OFF[c]+0.5,3.6)
    for j,(t,s,at) in enumerate(CAP[c]):
        a0=max(4.0 if c>0 else 0.5, at*LC[c])
        rows=[(t,54,True)]+([(s,36,False)] if s else [])
        p=f'{OV}/cap{c}_{j}.png'; panel(rows,.82,p); add(p,OFF[c]+a0,5.0)
p=f'{OV}/title.png'; panel([('هيندنبورغ',120,True),('القصة الحقيقية، فيلم وثائقي',44,False)],.46,p); add(p,OFF[0]+LC[0]-3.6,3.2)
p=f'{OV}/end.png'; panel([('هيندنبورغ',120,True),('6 مايو 1937',52,False)],.46,p); add(p,OFF[14]+LC[14]-5.6,5.0)
ev.sort(); json.dump(ev,open(D+'/ov_events.json','w'),indent=0)
# ffmpeg filter script
lines=[];inp=[]
last='[0:v]'
for i,(t,d,pth) in enumerate(ev):
    k=i+2
    inp+=['-loop','1','-framerate','24','-t',str(d),'-i',pth]
    lines.append(f'[{k}:v]format=rgba,fade=in:st=0:d=0.5:alpha=1,fade=out:st={d-0.5:.2f}:d=0.5:alpha=1,setpts=PTS+{t}/TB[o{i}]')
    out=f'[v{i}]' if i<len(ev)-1 else '[vout]'
    lines.append(f'{last}[o{i}]overlay=0:0:eof_action=pass:format=auto{out}')
    last=out
open(D+'/ov_filter.txt','w').write(';\n'.join(lines))
json.dump(inp,open(D+'/ov_inputs.json','w'))
print(len(ev),'overlays')
