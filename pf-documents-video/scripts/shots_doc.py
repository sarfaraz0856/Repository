import json, sys, os
sys.path.insert(0, '/root/pf')
from render import *
from layouts import PILL, PNAME, B_HOME, B_FORM0, dyn_form
SRC = '/root/pf3/src.mp4'            # Pi7 demo recording (1920x1080, 30 fps)
INTRA = '/root/pf/intra.mp4'         # previous EPFO recording, used only for context frames (blur layouts from layouts.py)
D = json.load(open(os.environ.get('DURS', '/root/pf3/durs.json')))
LB = (190, 240, 235)

SHOTS = []
_i = [0]
def S(src, cam, blur=(), hl=(), draw=None, badge=None, segs=None, dyn=None, hard=False, file=None):
    d = D[_i[0]]; _i[0] += 1
    if segs:
        tw = sum(w for _, _, w in segs); tm = []; acc = 0
        for a, b, w in segs:
            t0 = acc; acc += d * w / tw; tm += [(t0, a), (acc - 1e-4, b)]
    else:
        a, b = src
        if b - a > d:  tm = [(0, a), (d, b)]
        else:          tm = [(0, a), (b - a, b), (d, b)]
    cams = cam if isinstance(cam, list) else [cam]
    if len(cams) == 1:
        cx, cy, z = cams[0]; keys = [(0, cx, cy, max(1.0, z * 0.9)), (0.7, cx, cy, z), (d, cx, cy, z * 1.035)]
    else:
        n = len(cams); keys = [(0, *cams[0])]
        for k, c in enumerate(cams[1:], 1):
            t1 = d * k / (n - 1); keys += [(max(keys[-1][0] + 0.05, t1 - 0.7), *cams[k - 1][:3]), (t1, *c)]
    sh = dict(src=src or (segs[0][0], segs[-1][1]), dur=d, tmap=tm, cam=keys, blur=list(blur))
    sh['hl'] = [(h[0], h[1], h[2], h[3], h[4] * d, h[5] * d) + tuple(h[6:]) for h in hl]
    if draw: sh['draw'] = draw if isinstance(draw, list) else [draw]
    if badge: sh['badge'] = badge
    if dyn: sh['dyn'] = dyn
    if hard: sh['hardcut'] = True
    if file: sh['file'] = file
    SHOTS.append(sh); return sh

_b = [None]
def BG(num, label):
    if _b[0] != (num, label): _b[0] = (num, label); return (num, label, 0.15)
    return (num, label)
def card(title, items, n_prev, new_at=None, note=None, numbered=False, first=True, last=True, width=1180):
    return lambda L, t, dur: draw_card(L, title, items, n_prev, t, dur, new_at=new_at, note=note, numbered=numbered, fade_in=first, fade_out=last, width=width)
def pill(text, t_on=0.3, y=960, color=YEL):
    """small bottom pill (website link / key fact), slides up."""
    def fn(L, t, dur):
        tt = t - t_on
        if tt < 0: return
        a = eout(tt / 0.3); a *= 1 - ease((t - (dur - 0.2)) / 0.2)
        d = ImageDraw.Draw(L); f = F(44, 'ExtraBold'); w = text_w(d, text, f) + 90
        x = (W - w) / 2; yy = y + (1 - a) * 50
        tmp = Image.new('RGBA', L.size, (0, 0, 0, 0)); td = ImageDraw.Draw(tmp)
        rrect(td, (x, yy, x + w, yy + 86), 43, fill=DARK + (235,)); rrect(td, (x, yy, x + 86, yy + 86), 43, fill=color + (255,))
        td.ellipse([x + 28, yy + 28, x + 58, yy + 58], fill=DARK + (255,))
        td.text((x + 108, yy + 14), text, font=f, fill=WHITE + (255,))
        if a < 0.999: tmp.putalpha(tmp.getchannel('A').point(lambda v: int(v * a)))
        L.alpha_composite(tmp)
    return fn

HOME_E = (160.0, 168.0)          # EPFO member home (intra), blur B_HOME
FORM_E = (362.0, 368.0)          # EPFO Form 31 page (intra), blur B_FORM0
OK_E = (1092.5, 1096.0)          # EPFO claim submitted (intra), dyn_form
PI_HOME = (3.0, 5.5)            # Pi7 home, static
NAV_C = (975, 0, 1132, 60); NAV_R = (1132, 0, 1303, 60); NAV_P = (1303, 0, 1486, 60); NAV_PDF = (1740, 0, 1860, 60)
SEL = (150, 166, 1206, 307)
# ================= HOOK + INTRO =================
d = D[0]
S(HOME_E, [(960, 540, 1.0), (960, 560, 1.12)], blur=B_HOME, file=INTRA,
  draw=lambda L, t, dur: draw_title(L, [('UPLOAD ERROR!', 130, RED), ('File size too large  |  Invalid format', 62, WHITE)], t - 0.6, dur, y0=360, dim=175))
S(FORM_E, [(960, 420, 1.12), (1060, 380, 1.3)], blur=B_FORM0, file=INTRA,
  draw=lambda L, t, dur: draw_title(L, [('PF DOCUMENTS', 140, YEL), ('Size & Format Kaise Ready Karein', 74, WHITE), ('Photo  |  Aadhaar  |  Cheque  |  PDF', 50, LB)], t, dur, y0=300))
S(PI_HOME, [(960, 540, 1.0), (960, 520, 1.1)], draw=pill('FREE Website  |  Live Demo', 0.8))
# ================= WHERE DOCUMENTS ARE USED =================
WT = 'PF mein documents kahan lagte hain?'
WH = ['KYC: Aadhaar, PAN, Bank Account jodna', 'e-Nomination: aapki + nominee ki photo', 'Claim: Cheque / Passbook photo, Form 15G', 'Joint Declaration: Naam / DOB sudhaar ke proof (PDF)']
S(HOME_E, (960, 540, 1.04), blur=B_HOME, file=INTRA, draw=card(WT, WH, 0, new_at=[99] * 4, numbered=True, last=False))
for k in range(4):
    S(HOME_E, (960, 540, 1.06), blur=B_HOME, file=INTRA, draw=card(WT, WH, k, new_at=[0.25, 99, 99, 99][:4 - k], numbered=True, first=False, last=(k == 3)), hard=True)
# ================= SIZE TABLE =================
TT = 'Document Size & Format (PF Portal)'
TB = ['Aadhaar / PAN: koi file nahi, sirf number (auto verify)', 'Photo: JPG / PNG, 3.5 x 4.5 cm, max 100 KB', 'Cheque / Passbook: JPG, 100 - 500 KB', 'Form 15G / 15H: PDF, max 1 MB', ('Joint Declaration proof: sirf PDF, max 2 MB (kahin 250 KB)', YEL)]
NOTE = 'Portal par upload button ke paas jo limit likhi ho, wahi final hai.'
S(HOME_E, (960, 540, 1.04), blur=B_HOME, file=INTRA, draw=card(TT, TB, 0, new_at=[99] * 5, last=False))
S(HOME_E, (960, 540, 1.06), blur=B_HOME, file=INTRA, draw=card(TT, TB, 0, new_at=[0.3, 99, 99, 99, 99], first=False, last=False), hard=True)   # 10 aadhaar/pan
S(HOME_E, (960, 540, 1.06), blur=B_HOME, file=INTRA, draw=card(TT, TB, 1, new_at=[0.3, 99, 99, 99], first=False, last=False), hard=True)       # 11 photo
PT = 'Photo kaisi ho?'
PH = ['Chehra saaf, seedha camera ki taraf', 'Dono kaan dikhein', 'Background saada (safed / halka)', 'Chashma, topi na ho to behtar']
d = D[_i[0]]; S(HOME_E, (960, 540, 1.06), blur=B_HOME, file=INTRA, draw=card(PT, PH, 0, new_at=[0.3, d * 0.3, d * 0.52, d * 0.72], width=980), hard=True)                  # 12 tips
S(HOME_E, (960, 540, 1.06), blur=B_HOME, file=INTRA, draw=card(TT, TB, 2, new_at=[0.3, 99, 99], last=False), hard=True)                       # 13 cheque
S(HOME_E, (960, 540, 1.06), blur=B_HOME, file=INTRA, draw=card(TT, TB, 3, new_at=[0.3, 99], first=False, last=False), hard=True)               # 14 15G
d = D[_i[0]]; S(HOME_E, (960, 540, 1.06), blur=B_HOME, file=INTRA, draw=card(TT, TB, 4, new_at=[0.3], note=NOTE, first=False), hard=True)   # 15 JD
# ================= PI7 INTRO =================
S(PI_HOME, [(960, 540, 1.0), (960, 500, 1.15)], draw=pill('image.pi7.org   (link description mein)', 0.9))
S(PI_HOME, [(960, 500, 1.15), (960, 540, 1.1)], draw=pill('No Login  |  Free  |  Mobile par bhi', 0.5))
S(PI_HOME, [(960, 300, 1.3), (1400, 120, 1.9), (1400, 120, 1.9)], hl=[(*NAV_C, 0.12, 0.32), (*NAV_R, 0.34, 0.52), (*NAV_P, 0.54, 0.74), (*NAV_PDF, 0.76, 1)])
# ================= PASSPORT PHOTO =================
PB = lambda: BG('STEP 1', 'Passport Photo')
S((17.0, 23.5), [(1300, 200, 1.4), (700, 260, 1.4)], badge=PB(), hl=[(*NAV_P, 0.05, 0.4), (*SEL, 0.45, 1)])
S((25.8, 31.2), (640, 360, 1.65), badge=PB(), hl=[(302, 254, 416, 396, 0.1, 0.6), (636, 442, 714, 480, 0.65, 1, GRN)])
S((33.7, 39.0), (720, 390, 1.6), badge=PB(), hl=[(416, 220, 636, 498, 0.08, 0.6), (903, 509, 1038, 554, 0.66, 1, GRN)])
S((41.2, 45.6), (700, 470, 1.65), badge=PB(), hl=[(560, 447, 773, 490, 0.1, 0.55), (734, 554, 848, 592, 0.6, 1, GRN)])
S((47.7, 53.5), (540, 380, 1.5), badge=PB(), hl=[(222, 182, 467, 216, 0.1, 0.5), (296, 514, 393, 549, 0.55, 1, GRN)])
# ================= COMPRESS PHOTO 100 KB =================
CB = lambda: BG('STEP 2', 'Photo 100 KB')
S((55.5, 64.6), [(1050, 250, 1.3), (700, 300, 1.4)], badge=CB(), hl=[(*NAV_C, 0.04, 0.3), (*SEL, 0.35, 0.72), (575, 312, 780, 340, 0.78, 1, GRN)])
S((64.6, 70.0), (700, 420, 1.9), badge=CB(), hl=[(552, 404, 628, 446, 0.1, 0.5), (732, 402, 853, 447, 0.56, 1, GRN)])
S((76.7, 82.5), [(960, 480, 1.3), (700, 560, 1.5)], badge=CB(), hl=[(560, 262, 700, 296, 0.1, 0.5, GRN), (586, 667, 764, 710, 0.56, 1, GRN)])
# ================= CHEQUE / AADHAAR PHOTO =================
QB = lambda: BG('STEP 3', 'Cheque / Aadhaar Photo')
S((84.3, 94.0), [(960, 300, 1.2), (700, 300, 1.4)], badge=QB(), hl=[(*SEL, 0.2, 0.62), (575, 312, 780, 340, 0.7, 1, GRN)])
S((93.4, 97.6), (690, 345, 2.3), badge=QB(), hl=[(575, 334, 700, 358, 0.15, 1, RED)])
S((97.8, 102.6), (700, 420, 1.9), badge=QB(), hl=[(552, 404, 628, 446, 0.05, 0.62), (732, 402, 853, 447, 0.68, 1, GRN)])
S((110.4, 115.6), (700, 560, 1.6), badge=QB(), hl=[(585, 488, 678, 525, 0.1, 0.5, GRN), (586, 598, 764, 641, 0.56, 1, GRN)])
KT = 'Document ki photo kheenchte samay'
KI = ['Poora document frame mein, bilkul seedha', 'Naam, A/c No., IFSC saaf padhne layak ho', ('Dhundhli photo = claim reject ho sakta hai', RED)]
d = D[_i[0]]; S((115.0, 116.0), (960, 540, 1.1), draw=card(KT, KI, 0, new_at=[0.3, d * 0.3, d * 0.62], width=1100))
# ================= IMAGE TO PDF =================
IB = lambda: BG('STEP 4', 'Image to PDF')
S(None, [(1500, 150, 1.5), (960, 400, 1.15)], badge=IB(), segs=[(119.0, 122.0, 4), (129.3, 134.0, 5)], hl=[(*NAV_PDF, 0.04, 0.4)])
S((135.0, 140.3), [(680, 250, 1.4), (420, 330, 1.7)], badge=IB(), hl=[(153, 147, 1203, 276, 0.04, 0.4), (88, 300, 560, 372, 0.6, 1, GRN)])
S((140.5, 147.2), (690, 500, 1.8), badge=IB(), hl=[(536, 426, 790, 455, 0.03, 0.33), (644, 491, 735, 533, 0.38, 0.68), (596, 550, 755, 595, 0.74, 1, GRN)])
S((148.3, 156.8), [(960, 540, 1.2), (680, 580, 1.7)], badge=IB(), hl=[(598, 510, 690, 547, 0.1, 0.5, GRN), (593, 620, 757, 663, 0.56, 1, GRN)])
# ================= COMPRESS PDF =================
DB = lambda: BG('STEP 5', 'Compress PDF')
S(None, [(1500, 150, 1.5), (960, 420, 1.15)], badge=DB(), segs=[(160.5, 164.5, 5), (165.0, 168.0, 4)], hl=[(*NAV_PDF, 0.04, 0.4)])
S((168.0, 176.5), [(960, 300, 1.2), (680, 230, 2.2)], badge=DB(), hl=[(150, 139, 1206, 276, 0.04, 0.4), (644, 208, 712, 236, 0.66, 1, RED)])
S((177.0, 181.8), (720, 345, 1.9), badge=DB(), hl=[(557, 322, 633, 364, 0.05, 0.6), (737, 320, 887, 365, 0.66, 1, GRN)])
S((182.4, 194.5), [(960, 540, 1.2), (690, 510, 1.7)], badge=DB(), hl=[(530, 420, 625, 455, 0.4, 0.7, GRN), (607, 525, 743, 567, 0.72, 1, GRN)])
# ================= TIPS =================
XT = 'Aakhri 4 Zaroori Tips'
XI = ['Upload button ke paas likha size / format pehle padhein', 'File ka naam simple: aadhaar.pdf (no space / symbol)', 'Original document ki photo, achhi roshni mein', ('Quality itni na giraayein ki likha padha na jaaye', YEL)]
d = D[_i[0]]; S(HOME_E, (960, 540, 1.04), blur=B_HOME, file=INTRA, draw=card(XT, XI, 0, new_at=[d * 0.3, 99, 99, 99], numbered=True, last=False))
S(HOME_E, (960, 540, 1.06), blur=B_HOME, file=INTRA, draw=card(XT, XI, 1, new_at=[0.3, 99, 99], numbered=True, first=False, last=False), hard=True)
S(HOME_E, (960, 540, 1.06), blur=B_HOME, file=INTRA, draw=card(XT, XI, 2, new_at=[0.3, 99], numbered=True, first=False, last=False), hard=True)
S(HOME_E, (960, 540, 1.06), blur=B_HOME, file=INTRA, draw=card(XT, XI, 3, new_at=[0.3], numbered=True, first=False), hard=True)
# ================= OUTRO =================
S((190.0, 194.5), [(690, 510, 1.5), (960, 540, 1.15)], draw=lambda L, t, dur: draw_title(L, [('Sab Documents Ready!', 110, YEL), ('Sahi size  |  Sahi format  |  Ghar baithe', 60, WHITE)], t - 0.5, dur, y0=380, dim=170))
S(OK_E, [(955, 640, 1.2), (955, 620, 1.25)], dyn=dyn_form, file=INTRA, hl=[(586, 834, 1322, 868, 0.15, 1, GRN)],
  draw=lambda L, t, dur: draw_title(L, [('PF ADVANCE Online Apply: Full Video', 72, YEL), ('Link description mein', 52, WHITE)], t - 0.4, dur, y0=90, dim=90))
S(OK_E, (955, 640, 1.2), dyn=dyn_form, file=INTRA, draw=lambda L, t, dur: draw_title(L, [('Koi query hai?', 110, YEL), ('Comment kijiye - reply zaroor dunga', 64, WHITE)], t, dur, y0=360, dim=190))
S(OK_E, (955, 640, 1.2), dyn=dyn_form, file=INTRA, draw=lambda L, t, dur: draw_title(L, [('LIKE  |  SHARE  |  SUBSCRIBE', 96, YEL), ('Service Queries', 84, WHITE), ('Dhanyavaad!', 64, WHITE)], t, 99, y0=370, dim=200))
assert _i[0] == len(D), (_i[0], len(D))
