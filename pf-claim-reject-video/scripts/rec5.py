"""Screen-recording version: real portal footage (from the earlier, already-blurred recording) + small lower-third labels."""
import json, subprocess, os, sys
from PIL import Image, ImageDraw, ImageFont
SRC = '/root/pf5/adv/PF_Advance_Video_Kit/PF_Advance_Online_Apply_FINAL.mp4'
D = json.load(open('/root/pf5/durs.json')); FD = '/root/pf5/fonts/'
def F(w, s): return ImageFont.truetype(f'{FD}Poppins-{w}.ttf', s)
def ts(s): m, x = s.split(':'); return int(m) * 60 + float(x)
NAVY = (10, 22, 40); TEAL = (13, 140, 134); YEL = (255, 196, 0); RED = (226, 54, 54); GRN = (30, 170, 90); W = (255, 255, 255)
# line: (src start, src end, tag, tag colour, main text, sub text)
S = [
 ('3:20', '3:30', '', None, '', ''),
 ('1:30', '1:38', 'EPFO ANNUAL REPORT 2024-25', RED, 'Har 5 mein se lagbhag 1 claim REJECT', 'Zyada-tar baar wajah: koi chhoti si galti'),
 ('1:16', '1:22', '', None, '', ''),
 ('0:48', '0:52', 'SABSE PEHLE', TEAL, 'Pata karein: claim reject KYON hua', ''),
 ('4:45', '4:54', 'KAHAN DEKHEIN', TEAL, 'Online Services  >  Track Claim Status', 'Reject hone ka kaaran yahin likha hota hai'),
 ('1:22', '1:28', 'KAHAN DEKHEIN', TEAL, 'Kaaran dhyaan se padhein', 'Hal usi par nirbhar hai'),
 ('1:04', '1:10', 'KAARAN 1/10', RED, 'Naam / Janm-tareekh / Gender ka MISMATCH', ''),
 ('1:10', '1:15', 'KAARAN 1/10', RED, 'Naam / Janm-tareekh / Gender ka MISMATCH', 'Aadhaar aur PF record mein spelling ya tareekh alag'),
 ('1:15', '1:19', 'HAL', GRN, 'Manage  >  Joint Declaration', 'Apni details online theek karwayein'),
 ('1:11', '1:15', 'KAARAN 2/10', RED, 'KYC adhoori hai', 'Aadhaar, PAN ya Bank account VERIFIED nahi'),
 ('1:18', '1:21', 'HAL', GRN, 'Manage  >  KYC', "Teeno ke saamne 'Verified' dekhein - jo baaki hai, update karein"),
 ('1:36', '1:44', 'KAARAN 3/10', RED, 'Bank account ki galti', 'Account no. / IFSC galat  |  Merger ke baad IFSC badla  |  Account band'),
 ('1:50', '1:57', 'HAL', GRN, 'KYC mein sahi bank account jodein', 'Account aapke APNE naam par ho, naam PF record se mile'),
 ('1:19', '1:21.5', 'KAARAN 4/10', RED, 'Date of Exit update nahi hai', 'Record mein aap abhi bhi naukri par hain'),
 ('1:19.5', '1:21.5', 'HAL', GRN, 'Manage  >  Mark Exit', 'Aakhiri PF jama hone ke 2 mahine baad khulta hai'),
 ('1:20', '1:21.5', 'DHYAAN', YEL, 'Tareekh soch-samajhkar daalein', 'Baad mein badalna mushkil hota hai'),
 ('1:23', '1:28', 'KAARAN 5/10', RED, 'Joining / Exit tareekh galat (Service Overlap)', 'Do companies ki tareekhein aapas mein takra rahi hain'),
 ('1:27', '1:29.5', 'HAL', GRN, 'Service History mein tareekhein check karein', 'Galti ho to company ya Joint Declaration se theek karwayein'),
 ('1:24', '1:27', 'KAARAN 6/10', RED, 'Purana PF transfer nahi hua / 2 UAN', 'Purani company ka PF nayi company mein nahi aaya'),
 ('1:25', '1:29', 'HAL', GRN, 'Pehle purana PF TRANSFER karein', 'Online Services  >  One Member - One EPF Account'),
 ('1:58', '2:04', 'KAARAN 7/10', RED, 'Galat Form ya galat kaaran chunna', 'Advance chahiye tha, aur poore paise wala form bhar diya'),
 ('2:03', '2:14', 'YAAD RAKHEIN', GRN, 'Form 31 = Advance  |  Form 19 = Poora PF  |  Form 10C = Pension', ''),
 ('2:14', '2:22', 'KAARAN 8/10', RED, 'Abhi aap ELIGIBLE nahi hain', 'Service kam hai, ya naukri chhodne ke baad zaroori samay poora nahi hua'),
 ('2:22', '2:44', 'HAL', GRN, '2026 mein niyam badle hain', 'Claim se pehle portal par apni eligibility dekhein'),
 ('3:26', '3:36', 'KAARAN 9/10', RED, 'Galat ya dhundhle documents', 'Document saaf nahi, adhoora, ya galat document laga diya'),
 ('3:36', '3:48', 'HAL', GRN, 'Saaf scan karein, sahi size mein upload karein', 'Documents ready karne ka video: link description mein'),
 ('4:45', '4:50', 'KAARAN 10/10', RED, 'Pichhla claim abhi process mein hai', 'Wahi claim dobara daal diya, ya paisa pehle hi nikal chuka'),
 ('4:48', '4:54', 'HAL', GRN, 'Online Services  >  Track Claim Status', 'Naya claim daalne se pehle purana claim zaroor dekhein'),
 ('1:30', '1:36', 'EK AUR BAAT', TEAL, 'Passbook mein kisi mahine ka paisa nahi dikh raha?', 'Apni company se baat karein'),
 ('1:57', '2:02', 'EK AUR BAAT', TEAL, 'Company ka apna PF TRUST hai?', 'Claim EPFO mein nahi, company ke Trust mein lagta hai'),
 ('3:57', '4:05', 'AB SAWAAL', TEAL, 'Reject hone ke baad kya karein?', ''),
 ('4:46', '4:54', 'REJECT KE BAAD', TEAL, '1. Kaaran padhein   2. Galti theek karein   3. NAYA claim daalein', ''),
 ('1:25', '1:30', 'DHYAAN', YEL, 'Reject hua claim apne aap dobara nahi chalta', 'NAYA claim daalna padta hai'),
 ('0:48', '0:52', 'PHIR BHI REJECT?', TEAL, 'EPFO Shikayat Portal:  epfigms.gov.in', 'Link description mein hai'),
 ('1:04', '1:10', 'CHECKLIST', TEAL, 'Claim se pehle ye 5 cheezein CHECK karein', ''),
 ('1:10', '1:15', 'CHECKLIST', TEAL, '1. Naam + Janm-tareekh ek jaisi     2. KYC poori Verified', ''),
 ('1:36', '1:44', 'CHECKLIST', TEAL, '3. Bank account sahi     4. Date of Exit update     5. Sahi Form', ''),
 ('2:06', '2:14', 'YE VIDEOS BHI DEKHEIN', TEAL, 'PF Advance apply  |  Form 121 (purana 15G)', 'Dono videos ke link description mein hain'),
 ('3:28', '3:36', 'COMMENT KIJIYE', TEAL, 'Kisi aur kaaran se reject hua hai? Comment mein likhiye', 'Main reply zaroor dunga'),
 ('1:16', '1:22', '', None, 'LIKE  |  SHARE  |  SUBSCRIBE', 'Service Queries'),
]
E = [('', '', ''), ('EPFO ANNUAL REPORT 2024-25', 'About 1 in every 5 claims is REJECTED', 'Most of the time the reason is a small mistake'), ('', '', ''), ('FIRST STEP', 'Find out WHY your claim was rejected', ''), ('WHERE TO CHECK', 'Online Services  >  Track Claim Status', 'The rejection reason is written here'), ('WHERE TO CHECK', 'Read the reason carefully', 'The fix depends on it'), ('REASON 1/10', 'Name / Date of Birth / Gender MISMATCH', ''), ('REASON 1/10', 'Name / Date of Birth / Gender MISMATCH', 'Spelling or date differs between Aadhaar and PF record'), ('FIX', 'Manage  >  Joint Declaration', 'Get your details corrected online'), ('REASON 2/10', 'KYC is incomplete', 'Aadhaar, PAN or Bank account is not VERIFIED'), ('FIX', 'Manage  >  KYC', "All three should show 'Verified' - update whatever is pending"), ('REASON 3/10', 'Bank account error', 'Wrong account no. / IFSC  |  IFSC changed after merger  |  Account closed'), ('FIX', 'Add the correct bank account in KYC', 'Account must be in YOUR name and match the PF record'), ('REASON 4/10', 'Date of Exit is not updated', 'Record shows you are still employed'), ('FIX', 'Manage  >  Mark Exit', 'Opens 2 months after the last PF contribution'), ('CAUTION', 'Enter the date carefully', 'It is difficult to change later'), ('REASON 5/10', 'Wrong Joining / Exit date (Service Overlap)', 'Service dates of two companies overlap'), ('FIX', 'Check your dates in Service History', 'Get errors corrected via employer or Joint Declaration'), ('REASON 6/10', 'Old PF not transferred / 2 UANs', 'PF of the old company has not moved to the new company'), ('FIX', 'TRANSFER the old PF first', 'Online Services  >  One Member - One EPF Account'), ('REASON 7/10', 'Wrong Form or wrong reason selected', 'Needed an advance, but filled the full-withdrawal form'), ('REMEMBER', 'Form 31 = Advance  |  Form 19 = Full PF  |  Form 10C = Pension', ''), ('REASON 8/10', 'You are not ELIGIBLE yet', 'Service too short, or required time after leaving job not complete'), ('FIX', 'Rules changed in 2026', 'Check your eligibility on the portal before filing'), ('REASON 9/10', 'Wrong or blurry documents', 'Document unclear, incomplete, or wrong document attached'), ('FIX', 'Scan clearly and upload in the right size', 'Documents video: link in description'), ('REASON 10/10', 'Previous claim still under process', 'Same claim filed again, or money already withdrawn'), ('FIX', 'Online Services  >  Track Claim Status', 'Check the old claim before filing a new one'), ('ALSO NOTE', 'A month missing in your passbook?', 'Talk to your employer'), ('ALSO NOTE', 'Company has its own PF TRUST?', 'Claim goes to the company Trust, not EPFO'), ('NEXT', 'What to do after a claim is rejected?', ''), ('AFTER REJECTION', '1. Read the reason   2. Fix the mistake   3. File a NEW claim', ''), ('CAUTION', 'A rejected claim does not restart on its own', 'You must file a NEW claim'), ('STILL REJECTED?', 'EPFO Grievance Portal:  epfigms.gov.in', 'Link in description'), ('CHECKLIST', 'Check these 5 things before filing a claim', ''), ('CHECKLIST', '1. Name + Date of Birth match     2. KYC fully Verified', ''), ('CHECKLIST', '3. Bank account correct     4. Date of Exit updated     5. Right Form', ''), ('WATCH THESE TOO', 'PF Advance apply  |  Form 121 (old 15G)', 'Links to both videos in description'), ('COMMENT', 'Rejected for some other reason? Write it in the comments', 'I will definitely reply'), ('', 'LIKE  |  SHARE  |  SUBSCRIBE', 'Service Queries')]
S = [(a, b, e[0], c, e[1], e[2]) for (a, b, _, c, _, _), e in zip(S, E)]
assert len(S) == len(D) == 40
def fit(d, t, w, s, mx):
    while s > 20 and d.textlength(t, font=F(w, s)) > mx: s -= 2
    return F(w, s)
def overlay(i):
    a, b, tag, col, main, sub = S[i]; im = Image.new('RGBA', (1920, 1080), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    def hdr():
        d.rounded_rectangle([0, 0, 610, 116], 0, fill=NAVY + (255,)); d.ellipse([48, 46, 72, 70], fill=YEL); d.text((88, 58), 'Service Queries', font=F(700, 34), fill=W, anchor='lm')
        d.text((396, 60), '| PF Claim Reject', font=F(500, 22), fill=(170, 200, 210), anchor='lm')
    if i == 39:
        d.rectangle([0, 0, 1920, 1080], fill=NAVY + (215,)); d.text((960, 470), main, font=F(900, 110), fill=YEL, anchor='mm'); d.text((960, 620), sub, font=F(800, 84), fill=W, anchor='mm'); d.text((960, 740), 'Thank you!', font=F(600, 50), fill=(150, 230, 220), anchor='mm')
    elif main:
        h = 190 if sub else 140; y0 = 1080 - h - 34
        d.rounded_rectangle([40, y0, 1880, 1080 - 34], 26, fill=NAVY + (240,)); d.rounded_rectangle([40, y0, 56, 1080 - 34], 8, fill=col + (255,))
        tw = d.textlength(tag, font=F(800, 24)) + 36; d.rounded_rectangle([84, y0 - 22, 84 + tw, y0 + 24], 23, fill=col + (255,)); d.text((84 + tw / 2, y0 + 1), tag, font=F(800, 24), fill=NAVY if col == YEL else W, anchor='mm')
        d.text((88, y0 + (70 if sub else 78)), main, font=fit(d, main, 800, 50, 1740), fill=W, anchor='lm')
        if sub: d.text((88, y0 + 136), sub, font=fit(d, sub, 600, 34, 1740), fill=(255, 214, 80), anchor='lm')
    if i in (13, 14, 15): d.rounded_rectangle([302, 583, 612, 656], 8, outline=GRN + (255,), width=6)
    im.save(f'/root/pf5/rec/ov{i:02d}.png')
def seg(i):
    a, b = ts(S[i][0]), ts(S[i][1]); n = round(D[i] * 30); f = min(2.5, max(1.0, D[i] / (b - a)))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a), '-t', str(b - a), '-i', SRC, '-loop', '1', '-i', f'/root/pf5/rec/ov{i:02d}.png', '-filter_complex',
        f'[0:v]setpts={f}*PTS,fps=30,scale=2170:1220:flags=lanczos,crop=1920:1080:125:140,tpad=stop_mode=clone:stop_duration=30[v];[v][1:v]overlay=shortest=0[o]', '-map', '[o]', '-frames:v', str(n), '-an',
        '-c:v', 'libx264', '-crf', '20', '-preset', 'medium', '-pix_fmt', 'yuv420p', f'/root/pf5/rec/s{i:02d}.mp4'], check=True)
ids = [int(x) for x in sys.argv[1].split(',')] if len(sys.argv) > 1 else range(40)
for i in ids: overlay(i); seg(i); print(i, flush=True)
open('/root/pf5/rec/list.txt', 'w').write(''.join(f"file 's{i:02d}.mp4'\n" for i in range(40)))
