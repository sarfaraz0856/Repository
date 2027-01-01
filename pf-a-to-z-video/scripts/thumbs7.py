"""3 thumbnails (1280x720) in EPFO portal colours for the claim-reject video."""
import sys, numpy as np
sys.path.insert(0, '/root/pf7')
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
    c.rr((x + 30, y + 34, x + 190, y + 78), 10, TEAL); c.tx((x + 110, y + 56), 'PF', 800, 26, WHITE, 'mm')
    for k in range(5): c.rr((x + 30, y + 110 + k * 46, x + w - (40 if k % 2 == 0 else 100), y + 130 + k * 46), 8, (214, 222, 230))
def save(c, n):
    im = c.im.resize((TW, TH), Image.LANCZOS); im.save(f'/root/pf7/thumb/thumbnail_{n}.jpg', quality=93); return im

# ---- 1 ----
c = C(base((6, 60, 70), (13, 140, 134), (0.2, 0.3, 0.9, (20, 170, 160), 0.35)))
T(c, (60, 170), 'PF A to Z', 150, YEL, 'ls', 'Poppins', 900, 6, (4, 40, 46))
T(c, (60, 320), 'COMPLETE GUIDE', 96, WHITE, 'ls', 'Poppins', 900, 6, (4, 40, 46))
c.rr((60, 370, 900, 480), 26, NAVY); T(c, (480, 428), 'UAN | KYC | Withdrawal', 58, WHITE, 'mm', 'Poppins', 800)
c.rr((60, 510, 760, 610), 50, YEL); T(c, (410, 562), 'Employee + Employer', 58, NAVY, 'mm', 'Poppins', 800)
doc(c, 940, 130, 290, 420); c.tick(1200, 150, 56)
im1 = save(c, 1)
# ---- 2 ----
c = C(base((10, 16, 34), (16, 44, 70), (0.85, 0.5, 0.8, (200, 40, 40), 0.30)))
T(c, (640, 150), 'PF A to Z', 120, WHITE, 'ms', 'Poppins', 900, 5, (0, 0, 0))
stamp(c, 'FULL GUIDE 2027', 640, 290, 100, -3)
T(c, (640, 480), 'Everything in ONE video', 78, YEL, 'ms', 'Poppins', 900, 5, (0, 0, 0))
c.rr((290, 540, 990, 640), 50, WHITE); T(c, (640, 592), 'Employee + Employer', 46, INK, 'mm', 'Poppins', 800)
im2 = save(c, 2)
# ---- 3 ----
c = C(base((255, 206, 40), (255, 176, 0)))
c.d.polygon([(760 * S, 0), (TW * S, 0), (TW * S, TH * S), (640 * S, TH * S)], fill=TEAL_D)
T(c, (56, 170), 'PF', 130, NAVY, 'ls', 'Poppins', 900)
T(c, (56, 310), 'A to Z', 130, NAVY, 'ls', 'Poppins', 900)
c.rr((56, 360, 640, 490), 24, RED); T(c, (348, 428), 'ALL QUERIES', 80, WHITE, 'mm', 'Poppins', 900)
c.rr((56, 510, 640, 630), 24, NAVY); T(c, (348, 572), 'On Real Portal', 56, YEL, 'mm', 'Poppins', 800)
for k, t in enumerate(['UAN + KYC', 'Withdrawal', 'Pension + Tax', 'Employer PF']):
    y = 130 + k * 118; c.rr((800, y, 1220, y + 92), 18, WHITE); c.tick(850, y + 46, 30); c.tx((900, y + 46), t, 800, 40, INK, 'lm')
im3 = save(c, 3)
sheet = Image.new('RGB', (TW, TH * 3))
for k, im in enumerate((im1, im2, im3)): sheet.paste(im, (0, k * TH))
sheet.resize((853, 1440)).save('/root/pf7/thumb/all.jpg', quality=85)
