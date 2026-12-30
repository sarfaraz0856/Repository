"""3 thumbnails (1280x720) in EPFO portal colours for the claim-reject video."""
import sys, numpy as np
sys.path.insert(0, '/root/pf5')
from gfx import *
from PIL import Image, ImageDraw, ImageFont
TW, TH = 1280, 720
def FH(size, fam='Baloo2', w=800): return ImageFont.truetype(f'{FD}{fam}-{w}.ttf', int(size * S), layout_engine=ImageFont.Layout.RAQM)
def base(c1, c2, glow=None):
    y = np.linspace(0, 1, TH * S)[:, None, None]; x = np.linspace(0, 1, TW * S)[None, :, None]
    t = (x * 0.6 + y * 0.4); g = np.array(c1, np.float32) * (1 - t) + np.array(c2, np.float32) * t
    if glow:
        cx, cy, r, col, a = glow; dd = np.sqrt(((x[..., 0] - cx) * TW / TH) ** 2 + (y[..., 0] - cy) ** 2) / r; m = (np.clip(1 - dd, 0, 1) ** 2 * a)[..., None]
        g = g * (1 - m) + np.array(col, np.float32) * m
    return Image.fromarray(g.clip(0, 255).astype(np.uint8))
def T(c, xy, t, size, fill, anchor='la', fam='Baloo2', w=800, stroke=0, sfill=(0, 0, 0)):
    c.d.text((xy[0] * S, xy[1] * S), t, font=FH(size, fam, w), fill=fill, anchor=anchor, stroke_width=int(stroke * S), stroke_fill=sfill)
def TWd(t, size, fam='Baloo2', w=800): return FH(size, fam, w).getlength(t) / S
def stamp(c, t, cx, cy, size, ang, col=RED, fam='Poppins', w=900):
    f = FH(size, fam, w); wd = int(f.getlength(t) + 90 * S); ht = int(size * 1.45 * S)
    im = Image.new('RGBA', (wd, ht), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([5 * S, 5 * S, wd - 5 * S, ht - 5 * S], 18 * S, fill=(255, 255, 255, 245), outline=col + (255,), width=9 * S)
    d.text((wd / 2, ht / 2), t, font=f, fill=col + (255,), anchor='mm')
    im = im.rotate(ang, expand=True, resample=Image.BICUBIC); c.im.paste(im, (int(cx * S - im.width / 2), int(cy * S - im.height / 2)), im)
def doc(c, x, y, w, h, bad=True):
    c.shadow((x, y, x + w, y + h), 20, 90, 10); c.rr((x, y, x + w, y + h), 20, WHITE)
    c.d.polygon([((x + w - 70) * S, y * S), ((x + w) * S, (y + 70) * S), ((x + w - 70) * S, (y + 70) * S)], fill=(200, 210, 218))
    c.rr((x + 30, y + 34, x + 190, y + 78), 10, TEAL); c.tx((x + 110, y + 56), 'PF CLAIM', 800, 26, WHITE, 'mm')
    for k in range(5): c.rr((x + 30, y + 110 + k * 46, x + w - (40 if k % 2 == 0 else 100), y + 130 + k * 46), 8, (214, 222, 230))
def save(c, n):
    im = c.im.resize((TW, TH), Image.LANCZOS); im.save(f'/root/pf5/thumb/thumbnail_{n}.jpg', quality=93); return im

# ---- 1: teal, document with REJECTED stamp ----
c = C(base((6, 60, 70), (13, 140, 134), (0.2, 0.3, 0.9, (20, 170, 160), 0.35)))
doc(c, 850, 110, 350, 470); stamp(c, 'REJECTED', 1010, 400, 74, 14)
c.cross(1180, 130, 58)
T(c, (60, 150), 'PF Claim', 150, WHITE, 'ls', 'Poppins', 900, 6, (4, 40, 46))
T(c, (60, 300), 'रिजेक्ट क्यों?', 150, YEL, 'ls', 'Baloo2', 800, 6, (4, 40, 46))
c.rr((60, 360, 760, 480), 26, NAVY); T(c, (410, 424), '10 कारण + हल', 82, WHITE, 'mm')
c.rr((60, 520, 620, 610), 45, YEL); T(c, (340, 568), 'दोबारा अप्लाई कैसे करें', 50, NAVY, 'mm')
im1 = save(c, 1)

# ---- 2: dark navy, red alert ----
c = C(base((10, 16, 34), (16, 44, 70), (0.85, 0.5, 0.8, (200, 40, 40), 0.30)))
T(c, (640, 135), 'PF क्लेम बार-बार', 118, WHITE, 'ms', 'Baloo2', 800, 5, (0, 0, 0))
stamp(c, 'REJECT ?', 640, 270, 120, -4)
T(c, (640, 470), 'ये 10 ग़लतियाँ ठीक करें', 96, YEL, 'ms', 'Baloo2', 800, 5, (0, 0, 0))
its = ['KYC', 'Bank', 'Date of Exit', 'Form']; x = 96
for t in its:
    wd = TWd(t, 44, 'Poppins', 800) + 120; c.rr((x, 540, x + wd, 630), 45, WHITE); c.cross(x + 46, 585, 30); c.tx((x + 90, 585), t, 800, 44, INK, 'lm'); x += wd + 26
im2 = save(c, 2)

# ---- 3: yellow/teal split, money stuck ----
c = C(base((255, 206, 40), (255, 176, 0)))
c.d.polygon([(760 * S, 0), (TW * S, 0), (TW * S, TH * S), (640 * S, TH * S)], fill=TEAL_D)
T(c, (56, 160), 'PF का पैसा', 138, NAVY, 'ls')
T(c, (56, 310), 'अटका है?', 150, RED, 'ls', 'Baloo2', 800, 4, WHITE)
c.rr((56, 370, 640, 480), 24, NAVY); T(c, (348, 428), 'Claim Reject के', 64, WHITE, 'mm')
c.rr((56, 500, 640, 630), 24, TEAL_D); T(c, (348, 568), '10 कारण + हल', 84, YEL, 'mm')
doc(c, 850, 120, 330, 430); c.tick(1150, 150, 56); 
for k, t in enumerate(['KYC', 'Bank', 'Exit Date']):
    y = 258 + k * 92; c.rr((880, y, 1150, y + 74), 14, (236, 244, 246)); c.tick(920, y + 37, 26); c.tx((962, y + 37), t, 800, 38, INK, 'lm')
c.rr((800, 590, 1230, 670), 40, YEL); T(c, (1015, 632), 'सही तरीक़ा 2026', 50, NAVY, 'mm')
im3 = save(c, 3)
sheet = Image.new('RGB', (TW, TH * 3 // 1)); 
for k, im in enumerate((im1, im2, im3)): sheet.paste(im, (0, k * TH))
sheet.resize((853, 1440)).save('/root/pf5/thumb/all.jpg', quality=85)
