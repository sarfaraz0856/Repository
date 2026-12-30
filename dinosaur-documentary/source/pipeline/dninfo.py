# Dinosaurs: animated 2D infographic cards (1920x1080, 24 fps) -> out/dninfo/<name>.mp4
# Original graphics drawn with PIL. Usage: python3 dninfo.py [name ...]   names: size crater chain layer deccan timeline
import sys, os, json, math, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
OUT = 'out/dninfo'; os.makedirs(OUT, exist_ok=True)
IN = '/usr/share/fonts/opentype/inter/'; HI = '/usr/share/fonts/truetype/freefont/FreeSansBold.ttf'
W, H, FPS = 1920, 1080, 24
GOLD, WHITE, RED, BLUE, GREY, ORANGE = (242, 196, 92), (240, 236, 226), (214, 58, 48), (70, 140, 200), (120, 132, 145), (240, 120, 40)
def F(n, s): return ImageFont.truetype(IN + n, s)
def FH(s): return ImageFont.truetype(HI, s)
BK, BD, MD = 'InterDisplay-Black.otf', 'InterDisplay-Bold.otf', 'InterDisplay-Medium.otf'
def ease(x): x = min(1, max(0, x)); return x * x * (3 - 2 * x)
def seg(t, a, b): return ease((t - a) / (b - a))
_bg = None
def bg():
    global _bg
    if _bg is None:
        y = np.linspace(0, 1, H)[:, None]; x = np.linspace(-1, 1, W)[None, :]
        v = 1 - 0.55 * (x ** 2 * 0.6 + (y - 0.45) ** 2 * 1.4)
        a = np.stack([14 + 10 * v, 16 + 12 * v, 22 + 16 * v], -1).clip(0, 255).astype(np.uint8)
        im = Image.fromarray(a, 'RGB'); d = ImageDraw.Draw(im)
        for gx in range(0, W, 60): d.line([(gx, 0), (gx, H)], fill=(28, 32, 40))
        for gy in range(0, H, 60): d.line([(0, gy), (W, gy)], fill=(28, 32, 40))
        _bg = im
    return _bg.copy()
def header(d, t, title, sub):
    a = seg(t, 0.1, 0.8)
    d.text((120, 88), title, font=F(BK, 64), fill=tuple(int(c * a) for c in GOLD))
    d.text((122, 170), sub, font=FH(40), fill=tuple(int(c * a) for c in WHITE))
    d.rectangle((120, 236, 120 + int(260 * a), 242), fill=RED)
def at(d, xy, txt, font, col, a, anchor='la'):
    if a < 0.02: return
    d.text(xy, txt, font=font, fill=tuple(int(c * a) for c in col), anchor=anchor)
def render(name, dur, draw):
    p = subprocess.Popen(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', f'{OUT}/{name}.mp4'], stdin=subprocess.PIPE)
    for i in range(int(dur * FPS)):
        t = i / FPS; im = bg(); draw(im, ImageDraw.Draw(im), t)
        f = min(1, t / 0.5, (dur - t) / 0.5); im = Image.eval(im, lambda v: int(v * f)) if f < 1 else im
        p.stdin.write(im.tobytes())
    p.stdin.close(); p.wait(); print(name, dur)

GREEN, DARK = (110, 190, 110), (40, 44, 52)
def mixc(a, b, k): return tuple(int(a[i] + (b[i] - a[i]) * k) for i in range(3))
def dim(c, a): return tuple(int(v * a) for v in c)
def arrow(d, a, b, col, w=6):
    d.line([a, b], fill=col, width=w); ang = math.atan2(b[1] - a[1], b[0] - a[0])
    d.polygon([b, (b[0] - 26 * math.cos(ang - 0.4), b[1] - 26 * math.sin(ang - 0.4)), (b[0] - 26 * math.cos(ang + 0.4), b[1] - 26 * math.sin(ang + 0.4))], fill=col)

def d_size(im, d, t):   # the asteroid against Mount Everest
    header(d, t, 'HOW BIG WAS IT?', 'एवरेस्ट से भी बड़ा पत्थर')
    gy, k = 900, 44; d.line([(120, gy), (1800, gy)], fill=GREY, width=4)
    a = seg(t, 0.8, 2.2); h = 8.85 * k * a
    if a > 0.01:
        d.polygon([(260, gy), (560, gy - h), (640, gy - h * 0.72), (760, gy - h * 0.8), (980, gy)], fill=dim((90, 100, 112), 1)); d.polygon([(500, gy - h * 0.8), (560, gy - h), (640, gy - h * 0.72), (600, gy - h * 0.7), (560, gy - h * 0.82)], fill=WHITE)
    at(d, (600, gy + 24), 'MOUNT EVEREST', F(BD, 40), WHITE, seg(t, 1.8, 2.6), 'ma'); at(d, (600, gy + 74), '8.85 KM', F(BK, 46), GOLD, seg(t, 2.0, 2.8), 'ma')
    b = seg(t, 3.2, 5.0); r = 6 * k * b
    if b > 0.01:
        cx, cy = 1320, gy - r; pts = [(cx + r * (1 + 0.08 * math.sin(3 * q) + 0.05 * math.sin(7 * q + 1)) * math.cos(q), cy + r * (1 + 0.08 * math.sin(3 * q) + 0.05 * math.sin(7 * q + 1)) * math.sin(q) * 0.96) for q in np.linspace(0, 2 * math.pi, 90)]
        d.polygon(pts, fill=(70, 66, 62), outline=(150, 140, 130))
        for (ox, oy, rr) in [(-0.35, -0.3, 0.16), (0.3, 0.1, 0.22), (-0.1, 0.45, 0.12), (0.4, -0.5, 0.1)]: d.ellipse((cx + ox * r - rr * r, cy + oy * r - rr * r * 0.8, cx + ox * r + rr * r, cy + oy * r + rr * r * 0.8), fill=(54, 51, 48))
    at(d, (1320, gy + 24), 'THE ASTEROID', F(BD, 40), WHITE, seg(t, 4.6, 5.4), 'ma'); at(d, (1320, gy + 74), '10 – 15 KM', F(BK, 46), ORANGE, seg(t, 4.8, 5.6), 'ma')
    c = seg(t, 6.0, 7.0); y10 = gy - 10 * k
    if c > 0.01:
        for x in range(120, int(120 + 1680 * c), 40): d.line([(x, y10), (x + 20, y10)], fill=dim(BLUE, 1), width=3)
    at(d, (130, y10 - 50), 'हवाई जहाज़ की ऊँचाई · 10 KM', FH(34), BLUE, seg(t, 6.6, 7.4))
    at(d, (1790, 300), '20 KM / SECOND', F(BK, 60), RED, seg(t, 8.0, 8.8), 'ra'); at(d, (1790, 376), 'बंदूक की गोली से 20 गुना तेज़', FH(38), WHITE, seg(t, 8.4, 9.2), 'ra')

def prof(d, x0, y0, w, fn, col, a):
    if a < 0.02: return
    pts = [(x0 + w * u, y0 - fn(u * 2 - 1)) for u in np.linspace(0, 1, 80)]
    d.polygon(pts + [(x0 + w, y0 + 110), (x0, y0 + 110)], fill=dim(col, a)); d.line(pts, fill=dim((230, 200, 160), a), width=4)
def d_crater(im, d, t):   # four steps of crater formation
    header(d, t, 'HOW THE CRATER FORMED', 'कुछ ही मिनटों में चार क़दम')
    W4 = 380; X = [120 + i * 430 for i in range(4)]; Y = 640
    bowl = lambda dp, wd: (lambda x: -dp * max(0, 1 - (x / wd) ** 2) + 18 * math.exp(-((abs(x) - wd) / 0.09) ** 2))
    fns = [lambda x: -40 * math.exp(-(x / 0.12) ** 2), bowl(150, 0.5),
           lambda x: bowl(60, 0.62)(x) + 190 * math.exp(-(x / 0.16) ** 2),
           lambda x: bowl(34, 0.86)(x) + 34 * math.exp(-((abs(x) - 0.38) / 0.09) ** 2)]
    lab = [('1 · टक्कर', 'IMPACT'), ('2 · गहरा गड्ढा', '~30 KM DEEP'), ('3 · बीच में पहाड़ उठा', 'HIGHER THAN THE HIMALAYA'), ('4 · पहाड़ बैठ गया', 'PEAK RING · 180 KM WIDE')]
    for i in range(4):
        a = seg(t, 0.8 + i * 2.3, 1.8 + i * 2.3); col = mixc((150, 60, 30), (86, 76, 66), seg(t, 2.6 + i * 2.3, 4.6 + i * 2.3))
        prof(d, X[i], Y, W4, fns[i], col, a)
        at(d, (X[i] + W4 / 2, Y + 140), lab[i][0], FH(38), WHITE, a, 'ma'); at(d, (X[i] + W4 / 2, Y + 196), lab[i][1], F(BD, 28), GOLD, a, 'ma')
        if i < 3 and a > 0.5: arrow(d, (X[i] + W4 + 8, Y - 20), (X[i] + W4 + 42, Y - 20), dim(GREY, a), 5)
    a0 = seg(t, 0.8, 1.4) * (1 - seg(t, 2.6, 3.4))
    if a0 > 0.02: d.ellipse((X[0] + W4 / 2 - 22, Y - 150 + 100 * seg(t, 0.8, 1.6) - 22, X[0] + W4 / 2 + 22, Y - 150 + 100 * seg(t, 0.8, 1.6) + 22), fill=dim((255, 190, 90), a0))
    at(d, (960, 960), 'पत्थर कुछ पलों के लिए पानी की तरह बहा', FH(40), WHITE, seg(t, 9.6, 10.4), 'ma')

def box(d, x, y, w, h, title, sub, col, a, dead):
    if a < 0.02: return
    c = mixc(col, (70, 72, 78), dead); d.rounded_rectangle((x, y, x + w, y + h), 18, fill=dim(mixc(c, (0, 0, 0), 0.72), a), outline=dim(c, a), width=5)
    at(d, (x + w / 2, y + 44), title, FH(46), mixc(WHITE, GREY, dead), a, 'ma'); at(d, (x + w / 2, y + 112), sub, F(BD, 26), c, a, 'ma')
    if dead > 0.5: d.line([(x + 30, y + 30), (x + w - 30, y + h - 30)], fill=dim(RED, a), width=8); d.line([(x + w - 30, y + 30), (x + 30, y + h - 30)], fill=dim(RED, a), width=8)
def d_chain(im, d, t):   # the broken food chain
    header(d, t, 'THE FOOD CHAIN BREAKS', 'धूप रुकी तो पूरी कड़ी टूट गई')
    Y, w, h = 520, 330, 180; X = [150, 580, 1010, 1440]
    names = [('सूरज', 'SUNLIGHT', GOLD), ('पौधे', 'PLANTS · PLANKTON', GREEN), ('शाकाहारी', 'PLANT-EATERS', BLUE), ('मांसाहारी', 'MEAT-EATERS', ORANGE)]
    for i, (n, s, c) in enumerate(names):
        a = seg(t, 0.8 + i * 0.7, 1.5 + i * 0.7); dead = seg(t, 5.6 + i * 1.3, 6.4 + i * 1.3)
        box(d, X[i], Y, w, h, n, s, c, a, dead)
        if i < 3: 
            a2 = seg(t, 1.3 + i * 0.7, 2.0 + i * 0.7)
            if a2 > 0.02: arrow(d, (X[i] + w + 14, Y + h / 2), (X[i + 1] - 14, Y + h / 2), dim(mixc(WHITE, DARK, dead), a2), 7)
    k = seg(t, 4.2, 5.6)
    if k > 0.02:
        for j, (ox, oy, r) in enumerate([(-90, 0, 90), (0, -30, 120), (100, 0, 95), (30, 40, 100), (-40, 40, 90)]):
            cx, cy = X[0] + w / 2 + ox, Y - 330 + 260 * k + oy; d.ellipse((cx - r, cy - r * 0.6, cx + r, cy + r * 0.6), fill=dim((66, 62, 60), k))
        at(d, (X[0] + w / 2, Y - 330 + 260 * k - 150), 'धूल · कालिख · सल्फ़र', FH(36), (200, 190, 180), k, 'ma')
    at(d, (960, 860), 'महीनों तक धूप नहीं  →  पौधे मरे  →  जानवर भूखे मरे', FH(44), WHITE, seg(t, 10.0, 10.8), 'ma')

def d_layer(im, d, t):   # the K-Pg boundary and the iridium spike
    header(d, t, 'THE THIN DARK LAYER', 'दुनिया भर की चट्टानों में एक ही लकीर')
    x0, x1 = 180, 760; a = seg(t, 0.8, 1.6)
    if a > 0.02:
        d.rectangle((x0, 560, x1, 940), fill=dim((196, 190, 176), a)); d.rectangle((x0, 300, x1, 540), fill=dim((190, 150, 136), a))
        for y in range(580, 940, 34): d.line([(x0, y), (x1, y)], fill=dim((160, 154, 140), a), width=2)
        for y in range(320, 540, 30): d.line([(x0, y), (x1, y)], fill=dim((160, 122, 110), a), width=2)
    b = seg(t, 2.6, 3.4)
    if b > 0.02: d.rectangle((x0, 540, x1, 560), fill=dim((40, 30, 26), 1)); d.rectangle((x0 - 8, 534, x1 + 8, 566), outline=dim(RED, b), width=4)
    at(d, (x0 + 24, 860), 'नीचे: डायनासोर के जीवाश्म', FH(36), (40, 40, 40), seg(t, 1.6, 2.4)); at(d, (x0 + 24, 340), 'ऊपर: एक भी डायनासोर नहीं', FH(36), (40, 30, 30), seg(t, 4.0, 4.8))
    at(d, (x1 + 30, 526), '66 MILLION YEARS', F(BK, 40), RED, b); at(d, (x1 + 30, 576), 'K–Pg BOUNDARY', F(BD, 28), WHITE, b)
    c = seg(t, 6.0, 6.8); bx, by = 1240, 900
    if c > 0.02:
        d.line([(bx - 40, by), (bx + 520, by)], fill=dim(GREY, c), width=4)
        h1 = 13; h2 = 390 * seg(t, 7.0, 9.0)
        d.rectangle((bx, by - h1, bx + 150, by), fill=dim(GREY, c)); d.rectangle((bx + 280, by - max(h2, 2), bx + 430, by), fill=dim(ORANGE, c))
        at(d, (bx + 75, by + 20), 'आम चट्टान', FH(34), WHITE, c, 'ma'); at(d, (bx + 355, by + 20), 'काली परत', FH(34), WHITE, c, 'ma')
        at(d, (bx + 75, by - h1 - 50), '1×', F(BK, 40), GREY, c, 'ma'); at(d, (bx + 355, by - h2 - 70), '30×', F(BK, 60), ORANGE, seg(t, 8.6, 9.2), 'ma')
        at(d, (bx + 215, 300), 'IRIDIUM', F(BK, 54), GOLD, c, 'ma'); at(d, (bx + 215, 366), 'धरती पर दुर्लभ · उल्कापिंडों में ज़्यादा', FH(32), WHITE, seg(t, 9.4, 10.2), 'ma')

def d_deccan(im, d, t):   # volcanoes versus the asteroid on one timeline
    header(d, t, 'VOLCANOES OR ASTEROID?', 'दो आफ़तें, लगभग एक ही समय')
    x0, x1, y = 200, 1720, 620; a = seg(t, 0.8, 1.6); X = lambda my: x0 + (66.6 - my) / 1.2 * (x1 - x0)
    if a > 0.02:
        d.line([(x0, y), (x1, y)], fill=dim(GREY, a), width=4)
        for my in (66.6, 66.4, 66.2, 66.0, 65.8, 65.6, 65.4): d.line([(X(my), y - 12), (X(my), y + 12)], fill=dim(GREY, a), width=3); at(d, (X(my), y + 26), f'{my:.1f}', F(BD, 28), GREY, a, 'ma')
        at(d, (x1, y + 70), 'MILLION YEARS AGO  →', F(BD, 26), GREY, a, 'ra')
    b = seg(t, 2.0, 5.0)
    if b > 0.02:
        xa, xb = X(66.35), X(66.35) + (X(65.55) - X(66.35)) * b; d.rounded_rectangle((xa, y - 150, max(xb, xa + 8), y - 70), 14, fill=(200, 96, 30))
    at(d, (X(66.35), y - 210), 'DECCAN TRAPS', F(BK, 40), ORANGE, seg(t, 2.0, 2.8)); at(d, (X(66.35) + 330, y - 212), '· भारत', FH(40), ORANGE, seg(t, 2.0, 2.8)); at(d, (X(66.35) + 20, y - 132), 'लाखों साल तक लावा', FH(36), (30, 16, 8), seg(t, 4.2, 5.0))
    c = seg(t, 6.0, 6.6)
    if c > 0.02: d.rectangle((X(66.0) - 5, y - 330 * c, X(66.0) + 5, y + 16), fill=RED); d.ellipse((X(66.0) - 20, y - 330 * c - 20, X(66.0) + 20, y - 330 * c + 20), fill=dim((255, 190, 90), c))
    at(d, (X(66.0) + 34, y - 360), 'ASTEROID', F(BK, 46), RED, seg(t, 6.4, 7.0)); at(d, (X(66.0) + 34, y - 304), 'एक ही दिन', FH(38), WHITE, seg(t, 6.8, 7.4))
    at(d, (960, 800), 'ज़्यादातर वैज्ञानिक: असली क़ातिल asteroid था', FH(46), WHITE, seg(t, 8.6, 9.4), 'ma')
    at(d, (960, 872), 'ज्वालामुखियों ने शायद हालात और बिगाड़े', FH(38), GOLD, seg(t, 9.6, 10.4), 'ma')

def d_timeline(im, d, t):   # the reign of the dinosaurs against our own time
    header(d, t, 'WHO RULED HOW LONG?', 'डायनासोर बनाम इंसान')
    x0, x1 = 200, 1720; X = lambda my: x0 + (230 - my) / 230 * (x1 - x0); a = seg(t, 0.8, 1.6); y = 880
    if a > 0.02:
        d.line([(x0, y), (x1, y)], fill=dim(GREY, a), width=4)
        for my in (230, 200, 150, 100, 66, 0): d.line([(X(my), y - 12), (X(my), y + 12)], fill=dim(GREY, a), width=3); at(d, (X(my), y + 26), 'TODAY' if my == 0 else f'{my}', F(BD, 28), GREY, a, 'ma')
        at(d, (x0, y + 74), 'MILLION YEARS AGO', F(BD, 26), GREY, a)
    b = seg(t, 1.8, 4.6)
    if b > 0.02: d.rounded_rectangle((X(230), 400, X(230) + (X(66) - X(230)) * b + 8, 490), 14, fill=(70, 150, 84))
    at(d, (X(230) + 24, 418), 'DINOSAURS', F(BK, 44), (16, 40, 20), seg(t, 2.4, 3.0)); at(d, (X(66) - 20, 340), '~165 MILLION YEARS', F(BK, 44), GREEN, seg(t, 4.4, 5.0), 'ra')
    c = seg(t, 5.2, 5.8)
    if c > 0.02: d.rectangle((X(66) - 4, 380, X(66) + 4, y), fill=dim(RED, c)); at(d, (X(66), 300), '66', F(BK, 40), RED, c, 'ma')
    e = seg(t, 6.0, 8.0)
    if e > 0.02: d.rounded_rectangle((X(66) + 10, 540, X(66) + 10 + (X(0) - X(66) - 10) * e, 630), 14, fill=(200, 160, 70))
    at(d, (X(66) + 30, 558), 'MAMMALS · BIRDS', F(BK, 40), (50, 36, 10), seg(t, 6.8, 7.4))
    g = seg(t, 8.6, 9.2)
    if g > 0.02: d.rectangle((X(0) - 3, 680, X(0) + 3, 770), fill=dim(RED, g)); arrow(d, (X(0) - 150, 725), (X(0) - 14, 725), dim(WHITE, g), 5)
    at(d, (X(0) - 165, 700), 'इंसान · सिर्फ़ 3 लाख साल', FH(40), WHITE, g, 'ra')

J = dict(size=(12, d_size), crater=(12, d_crater), chain=(12, d_chain), layer=(12, d_layer), deccan=(12, d_deccan), timeline=(12, d_timeline))
for nm in (sys.argv[1:] or list(J)):
    if os.environ.get('MODE') == '--still':
        im = bg(); J[nm][1](im, ImageDraw.Draw(im), 11.2); im.save(f'{OUT}/{nm}.png')
    else: render(nm, *J[nm])
