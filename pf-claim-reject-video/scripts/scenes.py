"""All 40 shots of the 'PF claim reject: 10 kaaran' video. Each shot: pre (layers already on screen) + states [(fraction, layer_fn)]."""
from gfx import *
from PIL import Image, ImageDraw
L = [l.strip() for l in open('/root/pf5/script.txt') if l.strip()]
BASE = make_base()
def at(i, phrase, lead=0.03):
    t = L[i - 1]; k = t.find(phrase); assert k >= 0, (i, phrase); return max(0.0, k / len(t) - lead)

# ---------- chrome ----------
def chrome(c, reason=None):
    c.circle(74, 62, 11, YEL); c.tx((98, 62), 'Service Queries', 700, 30, WHITE, 'lm')
    if reason:
        for k in range(1, 11):
            x = 1840 - (10 - k) * 46
            if k < reason: c.circle(x, 62, 11, TEAL)
            elif k == reason: c.circle(x, 62, 16, YEL)
            else: c.circle(x, 62, 11, None, (255, 255, 255, 90), 3)
    else: c.tx((1860, 62), 'PF Claim Reject: 10 Kaaran + Hal', 600, 28, PALE, 'rm')

def heading(t, y=170, size=64, col=WHITE, label=None):
    def f(c):
        if label: c.tx((960, y - 52), label, 800, 30, YEL, 'mm')
        sz, ls = fit(t, 800, size, 1700, 2)
        for i, l in enumerate(ls): c.tx((960, y + i * sz * 1.15), l, 800, sz, col, 'mm')
    return f
def bigtitle(lines, y0=330, label=None):
    """lines: [(text, size, colour)] centred"""
    def f(c):
        y = y0
        if label: c.tx((960, y - 120), label, 800, 36, YEL, 'mm')
        for t, sz, col in lines:
            sz2, _ = fit(t, 900, sz, 1760, 1); c.tx((960, y), t, 900, sz2, col, 'mm', stroke=0); y += sz2 * 1.25
    return f
def pill(t, y=935, fill=YEL, tcol=NAVY, size=40):
    def f(c):
        sz, _ = fit(t, 800, size, 1640, 1); c.pill(960, y, t, sz, 76, fill, tcol)
    return f
def text(t, y, size=52, col=PALE, w=700):
    def f(c):
        sz, ls = fit(t, w, size, 1720, 2)
        for i, l in enumerate(ls): c.tx((960, y + i * sz * 1.25), l, w, sz, col, 'mm')
    return f
def stamp(t, cx, cy, size=120, ang=-7, col=RED):
    def f(c):
        wd = int((tw(t, 900, size) + 110) * S); ht = int((size * 1.5) * S)
        im = Image.new('RGBA', (wd, ht), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
        d.rounded_rectangle([6 * S, 6 * S, wd - 6 * S, ht - 6 * S], 22 * S, fill=(255, 255, 255, 235), outline=col + (255,), width=10 * S)
        d.text((wd / 2, ht / 2), t, font=F(900, size), fill=col + (255,), anchor='mm')
        im = im.rotate(ang, expand=True, resample=Image.BICUBIC)
        c.im.paste(im, (int(cx * S - im.width / 2), int(cy * S - im.height / 2)), im)
    return f

# ---------- reason cards ----------
R = {
 1: dict(title='Naam / Janm-tareekh / Gender ka MISMATCH', prob='Aadhaar aur PF record mein naam ki spelling ya janm-tareekh alag hai', fix='Apni details ONLINE theek karwayein', chips=['Manage', 'Joint Declaration']),
 2: dict(title='KYC adhoori hai', prob='Aadhaar, PAN ya Bank account portal par VERIFIED nahi hai', fix="Teeno ke saamne 'Verified' dekhein - jo baaki hai, update karein", chips=['Manage', 'KYC']),
 3: dict(title='Bank account ki galti', prob='Account no. ya IFSC galat  |  Merger ke baad IFSC badla  |  Account band', fix='Apne NAAM ka sahi aur chaalu bank account jodein', chips=['Manage', 'KYC', 'Bank']),
 4: dict(title='Date of Exit update nahi hai', prob='Record mein aap abhi bhi naukri par hain - isliye poora paisa nahi nikalta', fix='Khud tareekh daalein (aakhiri PF jama hone ke 2 mahine baad)', chips=['Manage', 'Mark Exit']),
 5: dict(title='Joining / Exit tareekh galat  (Service Overlap)', prob='Do companies ki naukri ki tareekhein aapas mein takra rahi hain', fix='Tareekhein check karein - company ya Joint Declaration se theek karwayein', chips=['View', 'Service History']),
 6: dict(title='Purana PF transfer nahi hua  /  2 UAN', prob='Purani company ka PF nayi company mein nahi aaya, ya aapke naam par 2 UAN hain', fix='Pehle purana PF TRANSFER karein, uske baad claim daalein', chips=['Online Services', 'One Member - One EPF Account']),
 7: dict(title='Galat Form ya galat kaaran chunna', prob='Advance chahiye tha, aur poore paise wala form bhar diya', fix='', chips=None),
 8: dict(title='Abhi aap ELIGIBLE nahi hain', prob='Service kam hai, ya naukri chhodne ke baad zaroori samay poora nahi hua', fix='2026 mein niyam badle hain - claim se pehle portal par eligibility dekhein', chips=None),
 9: dict(title='Galat ya dhundhle documents', prob='Document saaf nahi hai, adhoora hai, ya galat document laga diya', fix='Saaf scan karein aur sahi size mein upload karein', chips=None),
 10: dict(title='Pichhla claim abhi process mein hai', prob='Wahi claim dobara daal diya, ya wo paisa pehle hi nikal chuka hai', fix='Naya claim daalne se pehle purana claim zaroor dekhein', chips=['Online Services', 'Track Claim Status']),
}
def r_title(n):
    def f(c):
        c.shadow((98, 158, 282, 342), 92, 70, 8); c.circle(190, 250, 92, YEL); c.tx((190, 254), str(n), 900, 104 if n < 10 else 88, NAVY, 'mm')
        c.tx((330, 176), f'KAARAN  {n} / 10', 800, 32, YEL, 'lm')
        sz, ls = fit(R[n]['title'], 800, 70, 1480, 2, 46)
        y = 262 if len(ls) == 1 else 246
        for i, l in enumerate(ls): c.tx((330, y + i * sz * 1.16), l, 800, sz, WHITE, 'lm')
    return f
def r_prob(n):
    def f(c):
        c.card((110, 400, 1810, 610), 28, WHITE, RED); c.cross(206, 505, 40)
        c.tx((284, 440), 'PROBLEM', 800, 28, RED, 'lm')
        sz, ls = fit(R[n]['prob'], 600, 46, 1470, 2, 34)
        y = 525 if len(ls) == 1 else 498
        for i, l in enumerate(ls): c.tx((284, y + i * sz * 1.26), l, 600, sz, INK, 'lm')
    return f
def r_fix(n):
    def f(c):
        ch = R[n]['chips']; sz, ls = fit(R[n]['fix'], 700, 46, 1470, 2, 34); two = len(ls) > 1
        b = (950 if two else 910) if ch else (880 if two else 860)
        c.card((110, 650, 1810, b), 28, WHITE, GRN); c.tick(206, 760, 40)
        c.tx((284, 690), 'HAL  (Solution)', 800, 28, GRN, 'lm')
        y = 744 if two else (762 if ch else 772)
        for i, l in enumerate(ls): c.tx((284, y + i * sz * 1.26), l, 700, sz, INK, 'lm')
        if ch: c.chips(284, 866 if two else 826, ch, 34, 60, NAVY, WHITE)
    return f
FORMS = [('Form 31', 'Advance ke liye  (beech mein paisa)'), ('Form 19', 'Poore PF ke liye  (Final Settlement)'), ('Form 10C', 'Pension ke paise ke liye')]
def r_forms_card(c):
    c.card((110, 650, 1810, 990), 28, WHITE, GRN); c.tx((284, 690), 'YAAD RAKHEIN', 800, 28, GRN, 'lm')
def r_form(k):
    def f(c):
        y = 722 + k * 86; c.rr((284, y, 544, y + 70), 35, TEAL); c.tx((414, y + 35), FORMS[k][0], 800, 40, WHITE, 'mm')
        c.tx((578, y + 35), '=', 800, 44, GREY, 'lm'); c.tx((640, y + 35), FORMS[k][1], 700, 42, INK, 'lm')
    return f
def reason_shots():
    o = {}
    def S_(n, pre, states): return dict(reason=n, pre=pre, states=states)
    o[7] = S_(1, [], [(0, r_title(1))]); o[8] = S_(1, [r_title(1)], [(0, r_prob(1))]); o[9] = S_(1, [r_title(1), r_prob(1)], [(0, r_fix(1))])
    o[10] = S_(2, [], [(0, r_title(2)), (at(10, 'यानी'), r_prob(2))]); o[11] = S_(2, [r_title(2), r_prob(2)], [(0, r_fix(2))])
    o[12] = S_(3, [], [(0, r_title(3)), (at(12, 'अकाउंट नंबर या'), r_prob(3))])
    o[13] = S_(3, [r_title(3), r_prob(3)], [(0, pill('Account aapke APNE naam par ho  |  Naam PF record se mile', 950)), (at(13, 'हल ये है'), r_fix(3))])
    o[14] = S_(4, [], [(0, r_title(4)), (at(14, 'रिकॉर्ड में आप'), r_prob(4))]); o[15] = S_(4, [r_title(4), r_prob(4)], [(0, r_fix(4))])
    o[16] = S_(4, [r_title(4), r_prob(4), r_fix(4)], [(0, pill('Tareekh soch-samajhkar daalein - baad mein badalna mushkil', 972, RED, WHITE))])
    o[17] = S_(5, [], [(0, r_title(5)), (at(17, 'या दो कंपनियों'), r_prob(5))]); o[18] = S_(5, [r_title(5), r_prob(5)], [(0, r_fix(5))])
    o[19] = S_(6, [], [(0, r_title(6)), (at(19, 'पुरानी कंपनी'), r_prob(6))]); o[20] = S_(6, [r_title(6), r_prob(6)], [(0, r_fix(6))])
    o[21] = S_(7, [], [(0, r_title(7)), (at(21, 'जैसे एडवांस'), r_prob(7))])
    o[22] = S_(7, [r_title(7), r_prob(7)], [(0, r_forms_card), (at(22, 'फ़ॉर्म इकतीस'), r_form(0)), (at(22, 'फ़ॉर्म उन्नीस'), r_form(1)), (at(22, 'और फ़ॉर्म दस सी'), r_form(2))])
    o[23] = S_(8, [], [(0, r_title(8)), (at(23, 'जैसे आपकी'), r_prob(8))]); o[24] = S_(8, [r_title(8), r_prob(8)], [(0, r_fix(8))])
    o[25] = S_(9, [], [(0, r_title(9)), (at(25, 'अपलोड किया'), r_prob(9))])
    o[26] = S_(9, [r_title(9), r_prob(9)], [(0, r_fix(9)), (at(26, 'डॉक्यूमेंट तैयार'), pill('Documents ready karne ka video: link description mein', 905))])
    o[27] = S_(10, [], [(0, r_title(10)), (at(27, 'आपका पिछला'), r_prob(10))]); o[28] = S_(10, [r_title(10), r_prob(10)], [(0, r_fix(10))])
    return o

# ---------- other shots ----------
def docs5(c):
    c.tx((960, 190), 'EPFO ki salana report ke aankde', 700, 36, PALE, 'mm')
    for i in range(5):
        x = 330 + i * 270; bad = i == 4; col = (255, 235, 233) if bad else WHITE
        c.shadow((x, 270, x + 180, 500), 18, 60, 8); c.rr((x, 270, x + 180, 500), 18, col)
        c.d.polygon([((x + 130) * S, 270 * S), ((x + 180) * S, 320 * S), ((x + 130) * S, 320 * S)], fill=(200, 210, 218))
        for k in range(4): c.rr((x + 26, 340 + k * 32, x + (150 if k < 3 else 110), 352 + k * 32), 6, (255, 190, 186) if bad else (206, 216, 224))
        c.tx((x + 90, 302), 'CLAIM', 800, 22, RED if bad else TEAL, 'mm')
        (c.cross if bad else c.tick)(x + 150, 482, 36)
def stat_line(c):
    parts = [('Har ', WHITE), ('5', YEL), (' mein se lagbhag ', WHITE), ('1', YEL), (' claim ', WHITE), ('REJECT', RED)]
    size = 78; tot = sum(tw(t, 900, size) for t, _ in parts); x = 960 - tot / 2
    c.rr((x - 50, 596, x + tot + 50, 716), 26, (0, 0, 0, 90))
    for t, col in parts: c.tx((x, 656), t, 900, size, col, 'lm'); x += tw(t, 900, size)
    c.tx((960, 762), '2024-25: lagbhag 796 lakh claims mein se ~174 lakh reject  (EPFO Annual Report, media reports)', 600, 28, PALE, 'mm')
PATH = ['Member Portal Login', 'Online Services', 'Track Claim Status']
def path_chips(k):
    def f(c):
        ws = [tw(t, 700, 40) + 56 for t in PATH]; total = sum(ws) + 2 * (18 * 2 + 46); x = 960 - total / 2
        for i in range(k):
            if i > 0: x = c.arrow(x + 18, 345) + 18
            if i == k - 1 or True: c.rr((x, 310, x + ws[i], 380), 35, YEL if i == k - 1 else TEAL); c.tx((x + ws[i] / 2, 345), PATH[i], 700, 40, NAVY if i == k - 1 else WHITE, 'mm')
            x += ws[i]
    return f
def status_card(c):
    c.card((330, 450, 1590, 880), 26, WHITE)
    c.d.rounded_rectangle([330 * S, 450 * S, 1590 * S, 530 * S], 26 * S, fill=TEAL); c.d.rectangle([330 * S, 500 * S, 1590 * S, 530 * S], fill=TEAL)
    c.tx((370, 490), 'Claim Status  (udaharan)', 700, 36, WHITE, 'lm')
    c.tx((380, 600), 'Status:', 600, 40, GREY, 'lm'); c.rr((560, 566, 830, 634), 34, RED); c.tx((695, 600), 'REJECTED', 800, 38, WHITE, 'mm')
    c.tx((380, 706), 'Reject hone ka kaaran / Remarks:', 600, 40, GREY, 'lm')
    c.rr((380, 744, 1540, 832), 16, (255, 244, 200), YEL, 4); c.tx((410, 788), 'yahan likha hota hai ki claim kyon reject hua', 700, 38, INK, 'lm')
    c.tx((960, 908), 'Sirf samjhane ke liye - asli screen alag dikh sakti hai', 500, 26, PALE, 'mm')
def more_card(k):
    T = [('Passbook mein kisi mahine ka paisa JAMA nahi dikh raha?', 'Apni company se baat karein'), ('Company ka apna PF TRUST hai?', 'Claim EPFO mein nahi, company ke Trust mein lagta hai')][k]
    def f(c):
        y = 300 + k * 330; c.card((110, y, 1810, y + 280), 28, WHITE, YEL)
        c.circle(210, y + 140, 48, NAVY); c.tx((210, y + 142), str(k + 1), 900, 56, YEL, 'mm')
        sz, _ = fit(T[0], 800, 48, 1440, 1, 34); c.tx((300, y + 100), T[0], 800, sz, INK, 'lm')
        ax = c.arrow(300, y + 190, 40, TEAL, 7); sz, _ = fit(T[1], 700, 44, 1360, 1, 32); c.tx((ax + 24, y + 190), T[1], 700, sz, TEAL_D, 'lm')
    return f
STEPS = ['Reject hone ka KAARAN padhein', 'Us GALTI ko theek karein', 'NAYA claim dobara daalein']
def step(k):
    def f(c):
        y = 300 + k * 200; c.card((260, y, 1660, y + 160), 28, WHITE)
        c.circle(360, y + 80, 52, TEAL); c.tx((360, y + 82), str(k + 1), 900, 60, WHITE, 'mm'); c.tx((450, y + 80), STEPS[k], 800, 52, INK, 'lm')
    return f
def griev(c):
    c.card((260, 380, 1660, 760), 28, WHITE, TEAL)
    c.tx((960, 470), 'EPFO ka Shikayat Portal', 800, 58, INK, 'mm'); c.tx((960, 548), '(EPFiGMS - Grievance Management System)', 600, 34, GREY, 'mm')
    c.rr((640, 620, 1280, 708), 44, NAVY); c.tx((960, 664), 'epfigms.gov.in', 800, 46, YEL, 'mm')
CHK = ['Aadhaar aur PF record mein naam + janm-tareekh EK JAISI', 'KYC poori VERIFIED', 'Bank account sahi aur chaalu', 'Naukri chhodne ki tareekh (Date of Exit) update', 'Sahi FORM chuna']
def chk_row(k, on):
    def f(c):
        y = 268 + k * 146; c.card((200, y, 1720, y + 122), 24, WHITE if on else (226, 236, 240), None, 60 if on else 30)
        if on: c.tick(280, y + 61, 38)
        else: c.rr((246, y + 27, 314, y + 95), 14, None, (150, 163, 175), 5)
        sz, _ = fit(CHK[k], 800 if on else 600, 44, 1330, 1, 30); c.tx((350, y + 61), CHK[k], 800 if on else 600, sz, INK if on else (140, 152, 164), 'lm')
    return f
def tile(k):
    T = [('PF Advance', 'Online apply ka poora process'), ('Form 121  (purana 15G)', 'PF par TDS kaise bachayein')][k]
    def f(c):
        x = 150 + k * 830; c.card((x, 320, x + 790, 780), 30, WHITE)
        c.d.rounded_rectangle([x * S, 320 * S, (x + 790) * S, 580 * S], 30 * S, fill=TEAL); c.d.rectangle([x * S, 540 * S, (x + 790) * S, 580 * S], fill=TEAL)
        c.circle(x + 395, 450, 70, WHITE); c.d.polygon([((x + 375) * S, 412 * S), ((x + 375) * S, 488 * S), ((x + 438) * S, 450 * S)], fill=RED)
        sz, _ = fit(T[0], 800, 54, 720, 1, 36); c.tx((x + 395, 650), T[0], 800, sz, INK, 'mm'); c.tx((x + 395, 722), T[1], 600, 36, GREY, 'mm')
    return f

def build():
    rs = reason_shots(); o = {}
    def S_(pre, states): return dict(reason=None, pre=pre, states=states)
    o[1] = S_([], [(0, bigtitle([('PF CLAIM', 170, WHITE)], 330)), (0.12, stamp('REJECTED?', 960, 580, 130)), (at(1, 'पैसा आपका'), text('Paisa aapka hai, phir bhi account mein nahi aa raha?', 830, 56))])
    o[2] = S_([], [(0, docs5), (at(2, 'हर पाँच'), stat_line), (at(2, 'और ज़्यादातर'), pill('Zyada-tar baar wajah: koi CHHOTI si galti', 850, YEL, NAVY, 46))])
    o[3] = S_([], [(0, bigtitle([('10 KAARAN', 200, YEL)], 370)), (at(3, 'और हर कारण'), text('+  har kaaran ka HAL', 590, 92, WHITE, 800)), (at(3, 'वीडियो को'), pill('Video aakhir tak zaroor dekhein', 800, TEAL, WHITE, 44))])
    o[4] = S_([], [(0, bigtitle([('Claim REJECT', 130, WHITE), ('kyon hua?', 130, YEL)], 440, 'SABSE PEHLE YE PATA KAREIN'))])
    h5 = heading('Reject hone ka kaaran kahan dikhega?', 190, 64)
    o[5] = S_([], [(0, h5), (0.04, path_chips(1)), (at(5, 'ऑनलाइन सर्विसेज़'), path_chips(2)), (at(5, 'ट्रैक क्लेम'), path_chips(3)), (at(5, 'वहाँ रिजेक्ट'), status_card)])
    o[6] = S_([h5, path_chips(3), status_card], [(0, pill('Kaaran dhyaan se padhein - hal usi par nirbhar hai', 950, YEL, NAVY, 42))])
    o.update(rs)
    h29 = heading('Do baatein aur', 190, 72, YEL)
    o[29] = S_([], [(0, h29), (at(29, 'अगर पासबुक'), more_card(0))]); o[30] = S_([h29, more_card(0)], [(0, more_card(1))])
    o[31] = S_([], [(0, bigtitle([('Reject hone ke baad', 120, WHITE), ('kya karein?', 130, YEL)], 440, 'AB SAWAAL YE HAI'))])
    h32 = heading('Reject ke baad: 3 kaam', 190, 68)
    o[32] = S_([], [(0, h32), (0.03, step(0)), (at(32, 'दूसरा'), step(1)), (at(32, 'तीसरा'), step(2))])
    o[33] = S_([h32, step(0), step(1), step(2)], [(0, pill('Reject hua claim apne aap dobara nahi chalta - NAYA claim daalein', 925, RED, WHITE, 40))])
    o[34] = S_([], [(0, heading('Sab kuch sahi hai, phir bhi reject?', 200, 68)), (at(34, 'तो ईपीएफओ'), griev), (at(34, 'इसका लिंक'), pill('Link description mein hai', 840, YEL, NAVY, 44))])
    o[35] = S_([], [(0, bigtitle([('Claim se pehle', 110, WHITE), ('ye 5 cheezein CHECK karein', 110, YEL)], 440, 'REJECT HONE KA CHANCE KAM KAREIN'))])
    h36 = heading('Claim se pehle: 5-point Checklist', 180, 62)
    off = [chk_row(k, False) for k in range(5)]
    o[36] = S_([h36] + off, [(0.02, chk_row(0, True)), (at(36, 'दो,'), chk_row(1, True))])
    o[37] = S_([h36] + off + [chk_row(0, True), chk_row(1, True)], [(0.02, chk_row(2, True)), (at(37, 'चार,'), chk_row(3, True)), (at(37, 'और पाँच'), chk_row(4, True))])
    h38 = heading('Ye videos bhi dekhein', 190, 68)
    o[38] = S_([], [(0, h38), (0.03, tile(0)), (at(38, 'और टैक्स'), tile(1)), (at(38, 'इन दोनों'), pill('Dono videos ke link description mein hain', 860, YEL, NAVY, 44))])
    o[39] = S_([], [(0, bigtitle([('Kisi aur kaaran se', 110, WHITE), ('reject hua hai?', 120, YEL)], 330)), (at(39, 'तो वो कारण'), text('Wo kaaran COMMENT mein likhiye', 640, 68, WHITE, 800)), (at(39, 'मैं इसका'), pill('Main reply zaroor dunga', 780, TEAL, WHITE, 50))])
    o[40] = S_([], [(0, bigtitle([('LIKE  |  SHARE  |  SUBSCRIBE', 110, YEL)], 380)), (at(40, 'और चैनल'), text('Service Queries', 570, 120, WHITE, 900)), (at(40, 'धन्यवाद', 0.0), text('Dhanyavaad!', 790, 72, PALE, 700))])
    return [o[i] for i in range(1, len(L) + 1)]
SHOTS = build()
HARD = [3, 6, 9, 11, 13, 16, 18, 20, 22, 24, 26, 28, 30, 34, 37]     # 0-based shots that start a new section (soft whoosh)
if __name__ == '__main__':
    import json; json.dump(HARD, open('/root/pf5/hard.json', 'w')); print(len(SHOTS), 'shots')
