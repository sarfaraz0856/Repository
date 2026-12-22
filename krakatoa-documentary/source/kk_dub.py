# Language-change demo inserted after the cold open: a computer monitor (mouse clicks) and a phone (taps) side by side,
# both going Settings > Audio track > language, in time with four short narration phrases (doc/G_kdub_0..3.wav).
# Writes out/kkcut/kdub.mp4 and dub.json (same format as the chapter cuts). Run from c/.
import os, json, math, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
from scipy.io import wavfile
S = '/tmp/claude-0/s/574460277321/scratchpad'; D = 'out/kkdub'; FR = f'{D}/fr'; os.makedirs(FR, exist_ok=True)
FPS, W, H = 24, 1920, 1080
IN = '/usr/share/fonts/opentype/inter/'; HI = '/usr/share/fonts/truetype/freefont/FreeSansBold.ttf'; HIR = '/usr/share/fonts/truetype/freefont/FreeSans.ttf'
DJ = '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'
F = {}
def f(p, s):
    k = (p, s)
    if k not in F: F[k] = ImageFont.truetype(p, s)
    return F[k]
# narration timing
TS = [0.45, 2.75, 4.5, 6.2]          # visual step timing (before the warp)
TSA = [0.45, 4.6, 6.35, 8.05]        # narration starts (the first Hindi phrase is longer)
HOLD0, SH = 2.6, 1.85
warp = lambda t: t if t < HOLD0 else max(HOLD0, t - SH)
DUR = [len(wavfile.read(f'{S}/doc/G_kdub_{i}.wav')[1]) / 48000 for i in range(4)]
LC = 12.65
# event times
PC_CLICK = [3.35, 5.35, 7.05]; PH_TAP = [1.25, 3.45, 5.45, 7.15]
CLOSE = 7.5
ease = lambda x: 0.5 - 0.5 * math.cos(math.pi * min(1, max(0, x)))
def ramp(t, a, b): return ease((t - a) / (b - a))
bg = Image.open(f'{D}/bg.png').convert('RGB')
bg = Image.blend(bg, Image.new('RGB', bg.size, (8, 8, 10)), 0.62)
src = sorted(os.listdir(f'{D}/src'))
# ---------- shapes ----------
def gear(d, cx, cy, r, col, hole=(25, 25, 25)):
    pts = []
    for k in range(48):
        a = k / 48 * 2 * math.pi; rr = r if (k // 3) % 2 == 0 else r * 0.76
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    d.polygon(pts, fill=col); d.ellipse((cx - r * 0.36, cy - r * 0.36, cx + r * 0.36, cy + r * 0.36), fill=hole)
def cursor(im, x, y, s=1.5, press=0.0):
    pts = [(0, 0), (0, 25), (6, 19), (10.5, 29), (14.5, 27.3), (10, 17.8), (18, 17.8)]
    s = s * (1 - 0.12 * press)
    P = [(x + px * s, y + py * s) for px, py in pts]
    sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).polygon([(a + 3, b + 4) for a, b in P], fill=(0, 0, 0, 120))
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(3)))
    d = ImageDraw.Draw(im); d.polygon(P, fill=(255, 255, 255, 255), outline=(0, 0, 0, 255), width=2)
def ripple(im, x, y, k, col=(255, 255, 255)):
    # k in 0..1 after a click / tap
    if not 0 <= k <= 1: return
    o = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(o); r = 14 + 40 * k; a = int(200 * (1 - k))
    d.ellipse((x - r, y - r, x + r, y + r), outline=col + (a,), width=4)
    if k < 0.35: rr = 22; d.ellipse((x - rr, y - rr, x + rr, y + rr), fill=col + (int(110 * (1 - k / 0.35)),))
    im.alpha_composite(o)
def finger(im, x, y, a):
    if a <= 0: return
    o = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(o)
    d.ellipse((x - 24, y - 24, x + 24, y + 24), fill=(255, 255, 255, int(120 * a)), outline=(255, 255, 255, int(230 * a)), width=3)
    im.alpha_composite(o)
def rr(d, box, r, fill=None, outline=None, width=1): d.rounded_rectangle(box, r, fill=fill, outline=outline, width=width)
def lerp(a, b, k): return a + (b - a) * k
# ---------- monitor ----------
SX0, SY0, SX1, SY1 = 110, 212, 1110, 774          # screen 1000 x 562
GEAR = (1030, 750); PCMENU = (780, 1092)            # menu x-range
ROWS1 = [('Subtitles/CC', 'Off'), ('Audio track', 'Hindi (original)  ›'), ('Playback speed', 'Normal  ›'), ('Quality', '1080p  ›')]
LANGS = ['Hindi (original)', 'English', 'Arabic', 'Tamil', 'Spanish']
def pc(im, t, fi):
    d = ImageDraw.Draw(im)
    rr(d, (92, 194, 1128, 792), 18, fill=(16, 16, 18), outline=(60, 60, 66), width=2)
    d.polygon([(575, 792), (645, 792), (668, 868), (552, 868)], fill=(40, 40, 44))
    rr(d, (470, 864, 750, 884), 8, fill=(52, 52, 58))
    im.paste(Image.open(f'{D}/src/{src[fi % len(src)]}').convert('RGB'), (SX0, SY0))
    # controls (visible once the mouse is on the player)
    ca = ramp(t, 0.9, 1.3)
    if ca > 0:
        o = Image.new('RGBA', im.size, (0, 0, 0, 0)); od = ImageDraw.Draw(o)
        g = np.clip((np.arange(110) / 110.0), 0, 1) ** 1.6 * 200 * ca
        for i, a in enumerate(g): od.line((SX0, SY1 - 110 + i, SX1, SY1 - 110 + i), fill=(0, 0, 0, int(a)))
        A = int(255 * ca); y = SY1 - 50
        od.rectangle((SX0 + 20, y - 4, SX1 - 20, y - 1), fill=(255, 255, 255, int(90 * ca)))
        px = SX0 + 20 + (SX1 - SX0 - 40) * (0.047 + t * 0.0012); od.rectangle((SX0 + 20, y - 4, px, y - 1), fill=(230, 33, 23, A)); od.ellipse((px - 6, y - 9, px + 6, y + 3), fill=(230, 33, 23, A))
        yc = SY1 - 24
        od.polygon([(SX0 + 26, yc - 10), (SX0 + 26, yc + 10), (SX0 + 42, yc)], fill=(255, 255, 255, A))
        od.polygon([(SX0 + 64, yc - 5), (SX0 + 71, yc - 5), (SX0 + 79, yc - 11), (SX0 + 79, yc + 11), (SX0 + 71, yc + 5), (SX0 + 64, yc + 5)], fill=(255, 255, 255, A))
        od.text((SX0 + 100, yc), f'{(58 + int(t)) // 60}:{(58 + int(t)) % 60:02d} / 18:57', font=f(IN + 'Inter-Medium.otf', 18), fill=(255, 255, 255, A), anchor='lm')
        rr(od, (SX1 - 132, yc - 10, SX1 - 104, yc + 10), 3, outline=(255, 255, 255, A), width=2); od.text((SX1 - 118, yc), 'CC', font=f(IN + 'Inter-Bold.otf', 11), fill=(255, 255, 255, A), anchor='mm')
        for (x0, y0, dx, dy) in [(SX1 - 46, yc - 10, 1, 1), (SX1 - 22, yc - 10, -1, 1), (SX1 - 46, yc + 10, 1, -1), (SX1 - 22, yc + 10, -1, -1)]:
            od.line((x0, y0, x0 + 7 * dx, y0), fill=(255, 255, 255, A), width=3); od.line((x0, y0, x0, y0 + 7 * dy), fill=(255, 255, 255, A), width=3)
        hl = ramp(t, 2.7, 3.0) * (1 - ramp(t, 3.3, 3.5))
        if hl > 0: od.ellipse((GEAR[0] - 22, GEAR[1] - 22, GEAR[0] + 22, GEAR[1] + 22), fill=(255, 255, 255, int(60 * hl)))
        gear(od, GEAR[0], GEAR[1], 12, (255, 255, 255, A), hole=(0, 0, 0, 0))
        im.alpha_composite(o)
    # menus
    m1 = ramp(t, PC_CLICK[0] + 0.03, PC_CLICK[0] + 0.18) * (1 - ramp(t, PC_CLICK[1] + 0.02, PC_CLICK[1] + 0.06))
    m2 = ramp(t, PC_CLICK[1] + 0.04, PC_CLICK[1] + 0.18) * (1 - ramp(t, CLOSE, CLOSE + 0.15))
    for m, rows in ((m1, 1), (m2, 2)):
        if m <= 0: continue
        o = Image.new('RGBA', im.size, (0, 0, 0, 0)); od = ImageDraw.Draw(o); A = int(255 * m)
        x0, x1 = PCMENU
        if rows == 1:
            top = SY1 - 64 - 4 * 50 - 16; rr(od, (x0, top, x1, SY1 - 64), 12, fill=(28, 28, 28, int(235 * m)))
            for i, (k, v) in enumerate(ROWS1):
                y = top + 8 + i * 50
                hov = i == 1 and t > 4.9
                if hov: od.rectangle((x0, y, x1, y + 50), fill=(255, 255, 255, int(40 * m)))
                od.text((x0 + 22, y + 25), k, font=f(IN + 'Inter-Medium.otf', 19), fill=(255, 255, 255, A), anchor='lm')
                od.text((x1 - 18, y + 25), v, font=f(IN + 'Inter-Regular.otf', 17), fill=(225, 225, 225, A), anchor='rm')
        else:
            top = SY1 - 64 - (len(LANGS) + 1) * 44 - 16; rr(od, (x0, top, x1, SY1 - 64), 12, fill=(28, 28, 28, int(235 * m)))
            od.text((x0 + 22, top + 30), '‹   Audio track', font=f(IN + 'Inter-SemiBold.otf', 19), fill=(255, 255, 255, A), anchor='lm')
            od.line((x0, top + 54, x1, top + 54), fill=(255, 255, 255, int(50 * m)))
            sel = 1 if t > PC_CLICK[2] + 0.05 else 0
            for i, L in enumerate(LANGS):
                y = top + 58 + i * 44
                if i == 1 and t > 6.7: od.rectangle((x0, y, x1, y + 44), fill=(255, 255, 255, int(40 * m)))
                if i == sel: od.text((x0 + 24, y + 22), '✓', font=f(DJ, 20), fill=(255, 255, 255, A), anchor='lm')
                od.text((x0 + 56, y + 22), L, font=f(IN + 'Inter-Medium.otf', 19), fill=(255, 255, 255, A), anchor='lm')
        im.alpha_composite(o)
    # toast
    ta = ramp(t, CLOSE + 0.1, CLOSE + 0.35) * (1 - ramp(t, 9.6, 9.9))
    if ta > 0:
        o = Image.new('RGBA', im.size, (0, 0, 0, 0)); od = ImageDraw.Draw(o); cx = (SX0 + SX1) // 2
        rr(od, (cx - 150, SY0 + 30, cx + 150, SY0 + 80), 25, fill=(20, 20, 20, int(220 * ta)))
        od.text((cx, SY0 + 55), 'Audio track: English', font=f(IN + 'Inter-SemiBold.otf', 20), fill=(255, 255, 255, int(255 * ta)), anchor='mm'); im.alpha_composite(o)
    # cursor path
    K = [(0.5, (700, 560)), (1.0, (760, 600)), (2.8, (800, 640)), (3.25, GEAR), (4.75, GEAR),
         (5.25, (PCMENU[0] + 150, SY1 - 64 - 4 * 50 - 16 + 8 + 75)), (6.45, (PCMENU[0] + 150, SY1 - 64 - 4 * 50 - 16 + 8 + 75)),
         (6.95, (PCMENU[0] + 120, SY1 - 64 - (len(LANGS) + 1) * 44 - 16 + 58 + 66)), (8.0, (PCMENU[0] + 120, SY1 - 64 - (len(LANGS) + 1) * 44 - 16 + 58 + 66)), (9.0, (900, 560))]
    if t < K[0][0]: p = K[0][1]
    else:
        p = K[-1][1]
        for (t0, a), (t1, b) in zip(K, K[1:]):
            if t0 <= t < t1: k = ease((t - t0) / (t1 - t0)); p = (lerp(a[0], b[0], k), lerp(a[1], b[1], k)); break
    press = max([max(0, 1 - abs(t - c) / 0.08) for c in PC_CLICK])
    for c in PC_CLICK: ripple(im, p[0], p[1], (t - c) / 0.45)
    if ramp(t, 0.3, 0.6) > 0: cursor(im, p[0] - 2, p[1] - 2, 1.5, press)
# ---------- phone ----------
PX0, PY0, PX1, PY1 = 1376, 196, 1744, 884
VY0 = PY0 + 44; VY1 = VY0 + 207; PGEAR = (PX1 - 28, VY0 + 24)
PROWS1 = [('Quality', '1080p'), ('Captions', 'Off'), ('Audio track', 'Hindi'), ('Playback speed', 'Normal')]
def phone(im, t, fi):
    d = ImageDraw.Draw(im)
    rr(d, (PX0 - 16, PY0 - 16, PX1 + 16, PY1 + 16), 54, fill=(14, 14, 16), outline=(70, 70, 76), width=3)
    rr(d, (PX0, PY0, PX1, PY1), 42, fill=(15, 15, 15))
    rr(d, ((PX0 + PX1) // 2 - 50, PY0 + 12, (PX0 + PX1) // 2 + 50, PY0 + 34), 11, fill=(0, 0, 0))
    d.text((PX0 + 34, PY0 + 23), '9:41', font=f(IN + 'Inter-SemiBold.otf', 15), fill='white', anchor='lm')
    fr = Image.open(f'{D}/src/{src[fi % len(src)]}').convert('RGB').resize((PX1 - PX0, VY1 - VY0), Image.LANCZOS); im.paste(fr, (PX0, VY0))
    d.text((PX0 + 16, VY1 + 30), 'Krakatoa 1883 | Hindi Documentary', font=f(IN + 'Inter-SemiBold.otf', 17), fill='white', anchor='lm')
    d.text((PX0 + 16, VY1 + 56), 'Itihaas Ke Saaye  •  18:57', font=f(IN + 'Inter-Regular.otf', 14), fill=(170, 170, 170), anchor='lm')
    for i, w in enumerate([300, 250, 320, 200, 280]):
        rr(d, (PX0 + 16, VY1 + 100 + i * 70, PX0 + 16 + 110, VY1 + 100 + i * 70 + 58), 8, fill=(40, 40, 40))
        rr(d, (PX0 + 140, VY1 + 108 + i * 70, PX0 + 140 + w * 0.65, VY1 + 120 + i * 70), 5, fill=(48, 48, 48))
        rr(d, (PX0 + 140, VY1 + 132 + i * 70, PX0 + 140 + w * 0.4, VY1 + 142 + i * 70), 5, fill=(40, 40, 40))
    ca = ramp(t, PH_TAP[0] + 0.05, PH_TAP[0] + 0.25)
    if ca > 0:
        o = Image.new('RGBA', im.size, (0, 0, 0, 0)); od = ImageDraw.Draw(o); A = int(255 * ca)
        od.rectangle((PX0, VY0, PX1, VY1), fill=(0, 0, 0, int(110 * ca)))
        cx, cy = (PX0 + PX1) // 2, (VY0 + VY1) // 2
        od.rectangle((cx - 12, cy - 16, cx - 4, cy + 16), fill=(255, 255, 255, A)); od.rectangle((cx + 4, cy - 16, cx + 12, cy + 16), fill=(255, 255, 255, A))
        hl = ramp(t, 2.7, 3.0) * (1 - ramp(t, 3.4, 3.6))
        if hl > 0: od.ellipse((PGEAR[0] - 20, PGEAR[1] - 20, PGEAR[0] + 20, PGEAR[1] + 20), fill=(255, 255, 255, int(60 * hl)))
        gear(od, PGEAR[0], PGEAR[1], 11, (255, 255, 255, A), hole=(0, 0, 0, 0))
        od.rectangle((PX0, VY1 - 3, PX1, VY1), fill=(255, 255, 255, int(80 * ca))); od.rectangle((PX0, VY1 - 3, PX0 + (PX1 - PX0) * (0.047 + t * 0.0012), VY1), fill=(230, 33, 23, A))
        im.alpha_composite(o)
    # bottom sheets
    s1 = ramp(t, PH_TAP[1] + 0.03, PH_TAP[1] + 0.3); s1 = s1 if t < PH_TAP[2] + 0.05 else 0
    s2 = ramp(t, PH_TAP[2] + 0.05, PH_TAP[2] + 0.3) * (1 - ramp(t, CLOSE + 0.05, CLOSE + 0.3))
    for s, n in ((s1, 1), (s2, 2)):
        if s <= 0: continue
        o = Image.new('RGBA', im.size, (0, 0, 0, 0)); od = ImageDraw.Draw(o)
        od.rounded_rectangle((PX0, PY0, PX1, PY1), 42, fill=(0, 0, 0, int(120 * s)))
        hgt = 4 * 56 + 40 if n == 1 else (len(LANGS) + 1) * 50 + 30
        top = PY1 - hgt * s
        od.rounded_rectangle((PX0, top, PX1, PY1 + 40), 24, fill=(36, 36, 36, 255))
        rr(od, ((PX0 + PX1) // 2 - 20, top + 10, (PX0 + PX1) // 2 + 20, top + 15), 3, fill=(120, 120, 120, 255))
        if n == 1:
            for i, (k, v) in enumerate(PROWS1):
                y = top + 30 + i * 56
                if i == 2 and t > PH_TAP[2] - 0.05: od.rectangle((PX0, y, PX1, y + 56), fill=(255, 255, 255, 40))
                od.text((PX0 + 24, y + 28), k, font=f(IN + 'Inter-Medium.otf', 18), fill='white', anchor='lm')
                od.text((PX1 - 22, y + 28), v + '  ›', font=f(IN + 'Inter-Regular.otf', 16), fill=(180, 180, 180), anchor='rm')
        else:
            od.text((PX0 + 24, top + 40), 'Audio track', font=f(IN + 'Inter-SemiBold.otf', 18), fill='white', anchor='lm')
            sel = 1 if t > PH_TAP[3] + 0.05 else 0
            for i, L in enumerate(LANGS):
                y = top + 64 + i * 50
                if i == 1 and t > PH_TAP[3] - 0.05: od.rectangle((PX0, y, PX1, y + 50), fill=(255, 255, 255, 40))
                cx, cy = PX0 + 36, y + 25
                od.ellipse((cx - 10, cy - 10, cx + 10, cy + 10), outline=(200, 200, 200), width=2)
                if i == sel: od.ellipse((cx - 5, cy - 5, cx + 5, cy + 5), fill=(62, 166, 255))
                od.text((PX0 + 62, y + 25), L, font=f(IN + 'Inter-Medium.otf', 18), fill='white', anchor='lm')
        mask = Image.new('L', im.size, 0); ImageDraw.Draw(mask).rounded_rectangle((PX0, PY0, PX1, PY1), 42, fill=255)
        o.putalpha(ImageChops.multiply(o.getchannel('A'), mask)); im.alpha_composite(o)
    ta = ramp(t, CLOSE + 0.2, CLOSE + 0.45) * (1 - ramp(t, 9.6, 9.9))
    if ta > 0:
        o = Image.new('RGBA', im.size, (0, 0, 0, 0)); od = ImageDraw.Draw(o); cx = (PX0 + PX1) // 2
        rr(od, (cx - 130, PY1 - 90, cx + 130, PY1 - 48), 21, fill=(50, 50, 50, int(235 * ta)))
        od.text((cx, PY1 - 69), 'Audio track: English', font=f(IN + 'Inter-SemiBold.otf', 17), fill=(255, 255, 255, int(255 * ta)), anchor='mm'); im.alpha_composite(o)
    # finger taps
    tp = [(PH_TAP[0], ((PX0 + PX1) // 2 + 40, (VY0 + VY1) // 2 + 30)), (PH_TAP[1], PGEAR),
          (PH_TAP[2], ((PX0 + PX1) // 2, PY1 - (4 * 56 + 40) + 30 + 2 * 56 + 28)), (PH_TAP[3], ((PX0 + PX1) // 2 - 20, PY1 - ((len(LANGS) + 1) * 50 + 30) + 64 + 50 + 25))]
    for c, (x, y) in tp:
        a = ramp(t, c - 0.35, c - 0.1) * (1 - ramp(t, c + 0.15, c + 0.35)); finger(im, x, y, a); ripple(im, x, y, (t - c) / 0.45)
# ---------- titles and steps ----------
STEPS = [('⚙', 'Settings', 'सेटिंग्स'), ('', 'Audio track', 'ऑडियो ट्रैक'), ('', 'Language', 'अपनी Language')]
def chrome(im, t):
    o = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(o)
    d.text((W // 2, 80), 'Language कैसे बदलें?', font=f(HI, 66), fill=(255, 205, 80, 255), anchor='mm')
    d.text((W // 2, 142), 'HOW TO CHANGE THE AUDIO LANGUAGE', font=f(IN + 'Inter-SemiBold.otf', 22), fill=(220, 220, 220, 255), anchor='mm')
    d.text((610, 918), 'COMPUTER', font=f(IN + 'Inter-SemiBold.otf', 20), fill=(190, 190, 190, 255), anchor='mm')
    d.text((1560, 930), 'MOBILE', font=f(IN + 'Inter-SemiBold.otf', 20), fill=(190, 190, 190, 255), anchor='mm')
    xs = [W // 2 - 420, W // 2, W // 2 + 420]; on = [TS[1], TS[2], TS[3]]
    for i, ((ic, en, hi), x) in enumerate(zip(STEPS, xs)):
        a = ramp(t, on[i] - 0.1, on[i] + 0.15); done = t > [PC_CLICK[0], PC_CLICK[1], PC_CLICK[2]][i] + 0.2
        box = (x - 185, 978, x + 185, 1040)
        if a > 0.01: rr(d, box, 31, fill=(255, 205, 80, int(235 * a)))
        rr(d, box, 31, outline=(255, 205, 80, 255) if a > 0.5 else (120, 120, 120, 255), width=2)
        col = (20, 20, 20, 255) if a > 0.5 else (200, 200, 200, 255)
        d.ellipse((x - 170, 988, x - 128, 1030), fill=(214, 30, 30, 255)); d.text((x - 149, 1009), '✓' if done else str(i + 1), font=f(DJ if done else IN + 'Inter-Black.otf', 22), fill='white', anchor='mm')
        d.text((x - 110, 999), en, font=f(IN + 'Inter-Bold.otf', 22), fill=col, anchor='lm')
        d.text((x - 110, 1024), hi, font=f(HI, 19), fill=col, anchor='lm')
    if i == 0: pass
    im.alpha_composite(o)
N = int(round(LC * FPS))
for n in range(N):
    t = n / FPS
    tw = warp(t); im = bg.copy().convert('RGBA'); pc(im, tw, n); phone(im, tw, n); chrome(im, tw)
    k = min(1, t / 0.5, (LC - t) / 0.6); im = Image.blend(Image.new('RGBA', im.size, (0, 0, 0, 255)), im, max(0, k))
    im.convert('RGB').save(f'{FR}/{n:04d}.png')
# ---------- audio ----------
SR = 48000; A = np.zeros(int(LC * SR) + SR)
for i, t0 in enumerate(TSA):
    r, v = wavfile.read(f'{S}/doc/G_kdub_{i}.wav'); v = v.astype(np.float64)
    if v.ndim > 1: v = v.mean(1)
    v *= 10 ** (-14.5 / 20) / np.sqrt(np.mean(v ** 2)); a = int(t0 * SR); A[a:a + len(v)] += v
rng = np.random.default_rng(3)
def click(t0, gain, f0):
    n = int(0.03 * SR); e = np.exp(-np.arange(n) / (0.003 * SR)); s = (rng.standard_normal(n) * 0.4 + np.sin(2 * np.pi * f0 * np.arange(n) / SR)) * e * gain
    a = int(t0 * SR); A[a:a + n] += s
for c in PC_CLICK: click(c + SH, 0.09, 2400)
for c in PH_TAP: click(c if c < HOLD0 else c + SH, 0.05, 1200)
tt = np.arange(len(A)) / SR; pad = sum(np.sin(2 * np.pi * fr * tt) * g for fr, g in [(110, 1), (164.8, 0.6), (220, 0.5), (329.6, 0.25)])
env = np.clip(tt / 1.0, 0, 1) * np.clip((LC - tt) / 1.2, 0, 1); A += pad * env * 10 ** (-34 / 20) * (1 + 0.15 * np.sin(2 * np.pi * 0.2 * tt))
A = A[:int(LC * SR)]; A = np.clip(A, -0.98, 0.98)
wavfile.write(f'{D}/dub.wav', SR, np.stack([A, A], 1).astype(np.float32))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', f'{FR}/%04d.png', '-i', f'{D}/dub.wav', '-c:v', 'libx264', '-preset', 'slow', '-crf', '18',
                '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-ac', '2', '-shortest', 'out/kkcut/kdub.mp4'], check=True)
json.dump({'LC': LC, 'starts': TSA, 'dur': DUR, 'rate': 1.0, 'hold': 0.0}, open('out/kkcut/kdub.json', 'w'))
print("kdub", LC, [round(x, 2) for x in DUR])
