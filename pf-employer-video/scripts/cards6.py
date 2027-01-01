"""English cards for the employer PF video. cards6.py -> card PNGs + sheet; cards6.py render -> video from durs.json"""
import sys, json, subprocess
from PIL import Image, ImageDraw, ImageFont
import numpy as np
FD = '/root/pf5/fonts/'
def F(w, s): return ImageFont.truetype(f'{FD}Poppins-{w}.ttf', s)
NAVY = (9, 22, 42); TEAL = (13, 140, 134); YEL = (255, 196, 0); RED = (226, 54, 54); GRN = (30, 170, 90); W = (255, 255, 255); INK = (20, 30, 48)
# each line: (section tag, title, [bullets shown], note)   bullet starting with '!' = red, '+' = green
def sec(tag, title, items, notes=None):
    return [(tag, title, items[:k], (notes or {}).get(i)) for i, k in enumerate(range(1, len(items) + 1))]
L = []
L += [('BIG', 'PF for EMPLOYERS', ['For HR, Accounts and Payroll teams'], None)]
L += [('BIG', 'Complete Employer Guide', ['Registration', 'Monthly Return (ECR)', 'Due Date', 'Interest & Penalty'], None)]
L += [('BIG', 'Who must register for PF?', [], None)]
L += sec('1. REGISTRATION', 'PF Registration', ['20 or more employees  =  registration is MANDATORY   |   Below 20  =  voluntary', 'Online on the Shram Suvidha Portal   |   No government fee',
      'Documents:  Company PAN  |  Address proof  |  Bank account  |  Digital Signature', 'You get a PF Code (Establishment Code)  ->  used for Employer Portal login'])
L += [('BIG', 'How much PF is deducted?', [], None)]
L += sec('2. CONTRIBUTION', 'PF Contribution Rates', ['Employee: 12%      +      Employer: 12%', "Employer's 12%   =   8.33% Pension (EPS)   +   3.67% PF (EPF)",
      'Extra from employer:  0.5% Insurance (EDLI)  +  0.5% Admin charges   (total about 13%)', 'Calculated on  BASIC + DA  -  not on full salary'])
L += sec('NEW RULE', 'PF Wage Ceiling Increased', ['From September 2026:   Rs 15,000   ->   Rs 25,000 per month', '+Basic up to Rs 25,000  =  PF deduction is mandatory.  Update your payroll software'])
L += [('BIG', 'When a new employee joins', [], None)]
L += sec('3. NEW JOINEE', 'New Employee Joining', ['Has an old UAN?   Link the SAME UAN  -  do not create a new one', 'First job?   Create a new UAN with Aadhaar.  Enter the correct Date of Joining',
      '!Aadhaar not linked with UAN  =  contribution cannot be filed in the return'])
L += [('BIG', 'Monthly PF Return  =  ECR', ['Electronic Challan-cum-Return'], None)]
L += sec('4. MONTHLY RETURN (ECR)', 'How to file the ECR', ['STEP 1:   Create the ECR file from payroll  (UAN, wages, PF amount)', 'STEP 2:   Login to Employer Portal and upload the file',
      'STEP 3:   Verify the statement shown by the portal, then Approve', 'STEP 4:   Generate Challan and pay by net banking', '+Employee missed?  Supplementary Return      |      Mistake?  Revised Return'])
L += sec('5. DUE DATE', 'PF Due Date', ['Payment + Return:   by the 15th of the NEXT month', '!Example:  January salary  ->  pay by 15 February.   No extra grace days'])
L += [('BIG', 'What if you are late?', [], None)]
L += sec('6. LATE PAYMENT', 'Interest and Penalty', ['!Interest: 12% per year     +     Damages: up to 1% per month', "!Employee's share deposited late  =  no Income Tax deduction for that expense",
      '+Tip:  Do not wait for the last day.  Deposit PF by the 10th of every month'])
L += [('BIG', 'Other Employer Duties', [], None)]
L += sec('7. OTHER DUTIES', 'Other Employer Duties', ['Employee leaves?   Update the Date of Exit on the portal', 'Approve KYC and name-correction requests on time', 'Update any change in owner, address or bank details'])
L += [('BIG', '4 Common Mistakes', ['Avoid these'], None)]
L += sec('8. COMMON MISTAKES', '4 Common Mistakes', ['!1. Wrong UAN or wrong name          2. Wrong wages or leave (NCP) days', '!3. Showing ex-employees in the return          4. Paying on the last day'])[0:1]
L += [('8. COMMON MISTAKES', '4 Common Mistakes', ['!1. Wrong UAN or wrong name', '!2. Wrong wages or leave (NCP) days', '!3. Showing ex-employees in the return', '!4. Paying on the last day (bank / portal slow)'], None)]
L += [('REMEMBER', 'Quick Recap', ['Registration:   Shram Suvidha Portal', 'Return:   ECR every month', '+Due date:   15th of the next month'], None)]
L += [('BIG', 'Any question on Employer PF?', ['Write it in the comments  -  I will definitely reply'], None)]
L += [('BIG', 'LIKE  |  SHARE  |  SUBSCRIBE', ['Service Queries', 'Thank you!'], None)]
L[35] = ('8. COMMON MISTAKES', '4 Common Mistakes', ['!1. Wrong UAN or wrong name', '!2. Wrong wages or leave (NCP) days'], None)
assert len(L) == 40, len(L)
def bg():
    y = np.linspace(0, 1, 1080)[:, None, None]; x = np.linspace(0, 1, 1920)[None, :, None]; t = x * 0.5 + y * 0.5
    return Image.fromarray((np.array(NAVY) * (1 - t) + np.array((8, 70, 78)) * t).astype(np.uint8))
BG = bg()
def fit(d, t, w, s, mx):
    while s > 22 and d.textlength(t, font=F(w, s)) > mx: s -= 2
    return F(w, s)
def card(i):
    tag, title, items, _ = L[i]; im = BG.copy(); d = ImageDraw.Draw(im)
    if tag == 'BIG':
        last = i == 39; d.text((960, 430 if items else 520), title, font=fit(d, title, 900, 108, 1760), fill=YEL, anchor='mm')
        if len(items) > 2:
            x = 960 - sum(d.textlength(t, font=F(700, 40)) + 70 for t in items) / 2 - 12
            for t in items:
                w_ = d.textlength(t, font=F(700, 40)) + 46; d.rounded_rectangle([x, 560, x + w_, 640], 40, fill=TEAL); d.text((x + w_ / 2, 600), t, font=F(700, 40), fill=W, anchor='mm'); x += w_ + 24
        else:
            for k, t in enumerate(items): d.text((960, 580 + k * 100), t, font=fit(d, t, 800 if last and k == 0 else 600, 84 if last and k == 0 else 48, 1700), fill=W if k == 0 else (150, 230, 220), anchor='mm')
    else:
        tw = d.textlength(tag, font=F(800, 30)) + 48; d.rounded_rectangle([90, 80, 90 + tw, 138], 29, fill=YEL); d.text((90 + tw / 2, 110), tag, font=F(800, 30), fill=NAVY, anchor='mm')
        d.text((90, 215), title, font=F(900, 84), fill=W, anchor='lm'); y = 320; h = 128 if len(items) <= 4 else 112
        for t in items:
            col = RED if t[0] == '!' else GRN if t[0] == '+' else TEAL; t = t.lstrip('!+')
            d.rounded_rectangle([90, y, 1830, y + h - 22], 22, fill=W); d.rounded_rectangle([90, y, 108, y + h - 22], 9, fill=col)
            d.text((146, y + (h - 22) / 2), t, font=fit(d, t, 700, 42, 1640), fill=INK, anchor='lm'); y += h
    return im
if len(sys.argv) == 1:
    ims = [card(i).resize((480, 270)) for i in range(40)]
    for p in range(2):
        s = Image.new('RGB', (1920, 1350))
        for k in range(20): s.paste(ims[p * 20 + k], ((k % 4) * 480, (k // 4) * 270))
        s.save(f'/root/pf6/fr/cards{p}.jpg', quality=80)
else:
    D = json.load(open('/root/pf6/durs.json')); tot = sum(D); acc = 0; lst = []
    for i in range(40):
        c = card(i); n = round(D[i] * 30); c.save(f'/root/pf6/rec/c{i:02d}.png')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-framerate', '30', '-i', f'/root/pf6/rec/c{i:02d}.png', '-vf', f"fade=in:0:8,drawbox=x=0:y=1072:w={max(2, int(1920 * (acc + D[i]) / tot))}:h=8:color=0x0D8C86:t=fill", '-frames:v', str(n), '-r', '30',
                        '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', f'/root/pf6/rec/s{i:02d}.mp4'], check=True); acc += D[i]; lst.append(f"file 's{i:02d}.mp4'\n")
    open('/root/pf6/rec/list.txt', 'w').write(''.join(lst)); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', '/root/pf6/rec/list.txt', '-c', 'copy', '/root/pf6/video.mp4'], check=True); print('RENDERDONE')
