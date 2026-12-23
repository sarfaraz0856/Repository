# Titanic v2: animated 2D infographic cards (1920x1080, 24 fps) -> out/tinfo/<name>.mp4
# Original graphics drawn from scratch with PIL. The map uses Natural Earth land outlines (public domain).
# Usage: python3 tinfo.py [name ...]   names: size route boats comp time class
import sys, os, json, math, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
OUT = 'out/tinfo'; os.makedirs(OUT, exist_ok=True)
IN = '/usr/share/fonts/opentype/inter/'; HI = '/usr/share/fonts/truetype/freefont/FreeSansBold.ttf'
W, H, FPS = 1920, 1080, 24
GOLD, WHITE, RED, BLUE, GREY = (242, 196, 92), (240, 236, 226), (214, 58, 48), (70, 140, 200), (120, 132, 145)
def F(n, s): return ImageFont.truetype(IN + n, s)
def FH(s): return ImageFont.truetype(HI, s)
def ease(x): x = min(1, max(0, x)); return x * x * (3 - 2 * x)
def seg(t, a, b): return ease((t - a) / (b - a))
_bg = None
def bg():
    global _bg
    if _bg is None:
        y = np.linspace(0, 1, H)[:, None]; x = np.linspace(-1, 1, W)[None, :]
        v = 1 - 0.55 * (x ** 2 * 0.6 + (y - 0.45) ** 2 * 1.4)
        a = np.stack([10 + 8 * v, 20 + 14 * v, 30 + 20 * v], -1).clip(0, 255).astype(np.uint8)
        im = Image.fromarray(a, 'RGB'); d = ImageDraw.Draw(im)
        for gx in range(0, W, 60): d.line([(gx, 0), (gx, H)], fill=(24, 38, 52))
        for gy in range(0, H, 60): d.line([(0, gy), (W, gy)], fill=(24, 38, 52))
        _bg = im
    return _bg.copy()
def header(d, t, title, sub):
    a = seg(t, 0.1, 0.8); col = tuple(int(c * a) for c in GOLD)
    d.text((120, 88), title, font=F('InterDisplay-Black.otf', 64), fill=col)
    d.text((122, 170), sub, font=FH(40), fill=tuple(int(c * a) for c in WHITE))
    d.rectangle((120, 236, 120 + int(260 * a), 242), fill=RED)
def alpha_text(d, xy, txt, font, col, a, anchor='la'):
    if a < 0.02: return
    d.text(xy, txt, font=font, fill=tuple(int(c * a) for c in col), anchor=anchor)
def ship(d, x0, y0, L, prog=1.0, col=WHITE):
    # simple side profile of a four-funnel liner, length L px, waterline at y0
    h = L * 0.075; s = L / 1000
    pts = [(x0, y0 - h * 0.95), (x0 + 30 * s, y0), (x0 + L - 60 * s, y0), (x0 + L, y0 - h * 1.05), (x0 + L, y0 - h * 1.2), (x0, y0 - h * 1.15)]
    d.polygon(pts, fill=(18, 20, 24), outline=col)
    d.rectangle((x0 + 170 * s, y0 - h * 1.75, x0 + 820 * s, y0 - h * 1.15), fill=(230, 226, 214))
    for k in range(4):
        fx = x0 + (300 + k * 150) * s
        d.polygon([(fx, y0 - h * 1.75), (fx + 50 * s, y0 - h * 1.75), (fx + 62 * s, y0 - h * 3.0), (fx + 12 * s, y0 - h * 3.0)], fill=(200, 150, 70))
        d.polygon([(fx + 10 * s, y0 - h * 2.75), (fx + 60 * s, y0 - h * 2.75), (fx + 62 * s, y0 - h * 3.0), (fx + 12 * s, y0 - h * 3.0)], fill=(20, 20, 20))
    for m in (110, 900): d.line([(x0 + m * s, y0 - h * 1.15), (x0 + m * s, y0 - h * 3.15)], fill=col, width=max(1, int(3 * s)))
    if prog < 1: d.rectangle((x0 + L * prog, y0 - h * 4.5, x0 + L + 5, y0 + 5), fill=None)
def render(name, dur, draw):
    p = subprocess.Popen(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p', f'{OUT}/{name}.mp4'], stdin=subprocess.PIPE)
    n = int(dur * FPS)
    for i in range(n):
        t = i / FPS; im = bg(); draw(im, ImageDraw.Draw(im), t)
        f = min(1, t / 0.5, (dur - t) / 0.5); im = Image.eval(im, lambda v: int(v * f)) if f < 1 else im
        p.stdin.write(im.tobytes())
    p.stdin.close(); p.wait(); print(name, dur)

def d_size(im, d, t):
    header(d, t, 'HOW BIG WAS TITANIC?', 'टाइटैनिक कितना बड़ा था?')
    L = 1500; x0 = 210; y0 = 600; a = seg(t, 0.6, 2.6)
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ship(ImageDraw.Draw(lay), x0, y0, L)
    al = np.asarray(lay)[..., 3].copy(); al[:, int(x0 + L * a + 4):] = 0; lay.putalpha(Image.fromarray(al)); im.paste(lay, (0, 0), lay)
    d = ImageDraw.Draw(im)
    if a > 0.98:
        b = seg(t, 2.6, 3.4); y = y0 + 40
        d.line([(x0, y), (x0 + L * b, y)], fill=GOLD, width=4); d.line([(x0, y - 14), (x0, y + 14)], fill=GOLD, width=4)
        if b > 0.98: d.line([(x0 + L, y - 14), (x0 + L, y + 14)], fill=GOLD, width=4)
        alpha_text(d, (x0 + L / 2, y + 22), '269 M', F('InterDisplay-Black.otf', 60), GOLD, b, 'ma')
    # Qutub Minar towers laid along the ship, 72.5 m each
    tl = L * 72.5 / 269; ty = 820
    for k in range(4):
        c = seg(t, 4.2 + k * 0.9, 4.9 + k * 0.9)
        if c <= 0: continue
        frac = 1.0 if k < 3 else 0.71; xa = x0 + k * tl; ln = tl * frac * c; xb = xa + ln
        # a tapered tower lying on its side (base on the left), with its balcony rings
        d.polygon([(xa, ty - 34), (xb, ty - 34 + 20 * ln / tl), (xb, ty + 34 - 20 * ln / tl), (xa, ty + 34)], fill=(176, 92, 62), outline=(230, 170, 120))
        for r in (0.3, 0.52, 0.7, 0.85):
            if tl * r < ln: rx = xa + tl * r; d.line([(rx, ty - 34 + 20 * r), (rx, ty + 34 - 20 * r)], fill=(240, 210, 160), width=3)
        alpha_text(d, (xa + tl * frac / 2, ty + 48), f'×{k + 1}' if k < 3 else '×3.7', F('InterDisplay-Bold.otf', 40), WHITE, c, 'ma')
    c = seg(t, 8.2, 9.0)
    alpha_text(d, (x0, 940), 'QUTUB MINAR · 72.5 M', F('InterDisplay-Bold.otf', 44), WHITE, c)
    alpha_text(d, (x0, 996), 'क़ुतुब मीनार से लगभग 4 गुना लंबा', FH(44), GOLD, c)

def proj(lon, lat, box=(-80, 14, 36, 60), rect=(80, 260, 1840, 1040)):
    x = rect[0] + (lon - box[0]) / (box[1] - box[0]) * (rect[2] - rect[0])
    k = lambda la: math.log(math.tan(math.pi / 4 + math.radians(la) / 2))
    y = rect[3] - (k(lat) - k(box[2])) / (k(box[3]) - k(box[2])) * (rect[3] - rect[1]); return x, y
_land = None
def land():
    global _land
    if _land is None:
        g = json.load(open('/tmp/claude-0/s/574460277321/scratchpad/tt/geo/land50.geojson'))
        im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
        for f in g['features']:
            geo = f['geometry']; polys = geo['coordinates'] if geo['type'] == 'MultiPolygon' else [geo['coordinates']]
            for poly in polys:
                ring = poly[0]
                if max(p[0] for p in ring) < -90 or min(p[0] for p in ring) > 15 or max(p[1] for p in ring) < 30 or min(p[1] for p in ring) > 66: continue
                d.polygon([proj(*p) for p in ring], fill=(44, 58, 66, 255), outline=(96, 120, 128, 255))
        m = Image.new('L', (W, H), 0); ImageDraw.Draw(m).rectangle((80, 260, 1840, 1040), fill=255)
        _land = Image.composite(im, Image.new('RGBA', (W, H), (0, 0, 0, 0)), m)
    return _land
def d_route(im, d, t):
    im.paste(land(), (0, 0), land()); d = ImageDraw.Draw(im)
    d.rectangle((80, 260, 1840, 1040), outline=(60, 80, 96), width=2)
    header(d, t, 'THE MAIDEN VOYAGE', 'पहला और आख़िरी सफ़र')
    P = [('SOUTHAMPTON', 'साउथैम्प्टन · 10 APR', -1.40, 50.90, 'r'), ('CHERBOURG', 'शेरबर्ग · 10 APR', -1.62, 49.65, 'r'),
         ('QUEENSTOWN', 'क्वीन्सटाउन · 11 APR', -8.30, 51.85, 'l'), ('SANK · 15 APR 02:20', 'यहाँ डूबा', -49.95, 41.73, 'b'), ('NEW YORK', 'न्यूयॉर्क · never reached', -74.0, 40.7, 'b')]
    pts = [proj(p[2], p[3]) for p in P]; times = [1.0, 2.6, 4.2, 8.6]
    for k in range(4):
        a = seg(t, times[k], times[k] + (1.4 if k < 2 else 4.2 if k == 2 else 2.4)); (x1, y1), (x2, y2) = pts[k], pts[k + 1]
        if a <= 0: continue
        xe, ye = x1 + (x2 - x1) * a, y1 + (y2 - y1) * a
        if k < 3: d.line([(x1, y1), (xe, ye)], fill=GOLD, width=6)
        else:
            n = int(math.hypot(x2 - x1, y2 - y1) * a / 26)
            for j in range(n):
                u0, u1 = j * 26 / math.hypot(x2 - x1, y2 - y1), (j * 26 + 13) / math.hypot(x2 - x1, y2 - y1)
                d.line([(x1 + (x2 - x1) * u0, y1 + (y2 - y1) * u0), (x1 + (x2 - x1) * u1, y1 + (y2 - y1) * u1)], fill=GREY, width=4)
    for k, (nm, sub, lon, lat, side) in enumerate(P):
        at = [0.6, 2.4, 4.0, 8.4, 10.6][k]; a = seg(t, at, at + 0.6)
        if a <= 0: continue
        x, y = pts[k]; col = RED if k == 3 else GOLD if k < 3 else GREY; r = 12 if k == 3 else 9
        d.ellipse((x - r, y - r, x + r, y + r), fill=col)
        if k == 3:
            pr = (t * 1.2) % 1; rr = 14 + pr * 40; d.ellipse((x - rr, y - rr, x + rr, y + rr), outline=tuple(int(c * (1 - pr)) for c in RED), width=4)
        dx = {'r': 26, 'l': -26, 'b': 0}[side]; anc = {'r': 'la', 'l': 'ra', 'b': 'ma'}[side]; dy = {'r': -40, 'l': -40, 'b': 28}[side]
        if k == 1: dy = 8
        alpha_text(d, (x + dx, y + dy), nm, F('InterDisplay-Bold.otf', 34), WHITE if k != 3 else RED, a, anc)
        alpha_text(d, (x + dx, y + dy + 42), sub, FH(30), (200, 200, 200), a, anc)
    a = seg(t, 11.2, 12.0)
    alpha_text(d, (1800, 290), 'NORTH ATLANTIC', F('InterDisplay-Medium.otf', 30), (150, 170, 185), seg(t, 1, 2), 'ra')
    alpha_text(d, (1800, 960), 'SOUTHAMPTON → NEW YORK: ~5,600 KM', F('InterDisplay-Bold.otf', 36), GOLD, a, 'ra')

def people(d, x0, y0, n, col, cols=60, sz=16):
    for i in range(n):
        x = x0 + (i % cols) * (sz + 6); y = y0 + (i // cols) * (sz + 14)
        d.ellipse((x + sz * 0.3, y, x + sz * 0.7, y + sz * 0.4), fill=col); d.rectangle((x + sz * 0.22, y + sz * 0.45, x + sz * 0.78, y + sz * 1.1), fill=col)
def d_boats(im, d, t):
    header(d, t, 'NOT ENOUGH LIFEBOATS', 'लोग ज़्यादा, नावें कम')
    rows = [('PEOPLE ON BOARD', 'जहाज़ पर लोग', 2224, WHITE, 0.8), ('LIFEBOAT SEATS', 'लाइफ़बोट में सीटें · 20 नावें', 1178, GOLD, 3.4), ('SAVED', 'बचे', 710, (110, 200, 140), 6.4)]
    X0, X1 = 520, 1780
    for k, (nm, sub, v, col, at) in enumerate(rows):
        y = 330 + k * 230; a = seg(t, at, at + 2.0); w = (X1 - X0) * v / 2224 * a
        alpha_text(d, (120, y + 6), nm, F('InterDisplay-Bold.otf', 40), col, seg(t, at, at + 0.5))
        alpha_text(d, (120, y + 62), sub, FH(32), (200, 200, 200), seg(t, at, at + 0.5))
        d.rectangle((X0, y, X1, y + 110), outline=(50, 64, 78), width=2)
        if w > 1: d.rectangle((X0, y, X0 + w, y + 110), fill=tuple(int(c * 0.85) for c in col))
        n = int(v * a); alpha_text(d, (X0 + max(w, 10) + 20 if v < 2000 else X0 + w - 20, y + 26), f'{n:,}', F('InterDisplay-Black.otf', 60), col if v < 2000 else (20, 24, 30), seg(t, at, at + 0.3), 'la' if v < 2000 else 'ra')
    a = seg(t, 9.4, 10.2)
    alpha_text(d, (X0, 1000), 'SEATS FOR ONLY 53% OF THOSE ON BOARD', F('InterDisplay-Bold.otf', 38), RED, a)

def d_comp(im, d, t):
    header(d, t, '16 WATERTIGHT COMPARTMENTS', '4 भरें तो तैरता · 5 भरें तो डूबता')
    x0, x1, yt, yb = 160, 1760, 430, 760; n = 16; cw = (x1 - x0) / n
    tilt = seg(t, 7.0, 11.0) * 5.0; c = math.cos(math.radians(tilt)); s = math.sin(math.radians(tilt))
    def R(x, y):
        cx, cy = 960, 600; dx, dy = x - cx, y - cy; return (cx + dx * c - dy * s, cy + dx * s + dy * c)
    # the bow is on the right; it goes down as the ship tilts
    sea = 650; d.rectangle((0, sea, W, H), fill=(14, 36, 58))
    hull = [R(x0, yt), R(x1 + 60, yt - 10), R(x1, yb), R(x0 + 30, yb)]
    d.polygon(hull, fill=(26, 30, 36), outline=WHITE)
    for k in range(5):
        a = seg(t, 2.0 + k * 1.0, 3.0 + k * 1.0); cxr = x1 - k * cw
        lvl = yb - (yb - (yt + 40)) * a
        poly = [R(cxr - cw, max(lvl, yt + 30)), R(cxr, max(lvl, yt + 30)), R(cxr, yb), R(cxr - cw, yb)]
        if a > 0: d.polygon(poly, fill=(46, 110, 170))
    for k in range(1, n):
        bx = x0 + k * cw; top = yt + (yb - yt) * 0.38
        d.line([R(bx, top), R(bx, yb)], fill=GOLD, width=4)
    for k in range(n): p = R(x0 + (k + 0.5) * cw, yb + 30); alpha_text(d, p, str(n - k), F('InterDisplay-Medium.otf', 24), (170, 180, 190), 1, 'ma')
    alpha_text(d, R(x0 + 40, yt + 20), 'STERN', F('InterDisplay-Bold.otf', 28), WHITE, 1)
    alpha_text(d, R(x1 - 110, yt + 20), 'BOW', F('InterDisplay-Bold.otf', 28), WHITE, 1)
    a = seg(t, 5.0, 5.6); alpha_text(d, (x1, 300), 'WALLS (BULKHEADS) DID NOT REACH THE TOP', F('InterDisplay-Bold.otf', 32), GOLD, a, 'ra')
    a = seg(t, 7.4, 8.2); alpha_text(d, (x1, 860), '5 FLOODED → WATER SPILLS OVER → SHE SINKS', F('InterDisplay-Black.otf', 44), RED, a, 'ra')
    alpha_text(d, (x1, 920), 'पानी, एक हिस्से से दूसरे में भरता गया', FH(38), WHITE, a, 'ra')

def d_time(im, d, t):
    header(d, t, '2 HOURS 40 MINUTES', 'टक्कर से डूबने तक')
    E = [('23:40', 'ICEBERG', 'हिमखंड से टक्कर', 0), ('00:05', 'BOATS UNCOVERED', 'नावें तैयार', 25), ('00:45', 'FIRST LIFEBOAT', 'पहली नाव', 65),
         ('01:15', 'ROCKETS · SOS', 'रॉकेट और SOS', 95), ('02:05', 'LAST LIFEBOAT', 'आख़िरी नाव', 145), ('02:20', 'TITANIC SINKS', 'टाइटैनिक डूबा', 160)]
    X0, X1, Y = 180, 1740, 600; a = seg(t, 0.6, 9.5)
    d.line([(X0, Y), (X0 + (X1 - X0) * a, Y)], fill=(80, 96, 110), width=8)
    for k, (tm, en, hi, m) in enumerate(E):
        x = X0 + (X1 - X0) * m / 160; b = seg(t, 0.6 + 8.9 * m / 160, 1.2 + 8.9 * m / 160)
        if b <= 0: continue
        col = RED if k in (0, 5) else GOLD; r = 16 if k in (0, 5) else 12
        d.ellipse((x - r, Y - r, x + r, Y + r), fill=col); up = k % 2 == 0
        y1 = Y - 70 if up else Y + 40
        alpha_text(d, (x, y1 - (80 if up else 0)), tm, F('InterDisplay-Black.otf', 50), col, b, 'ma')
        alpha_text(d, (x, y1 - (20 if up else -62)), en, F('InterDisplay-Bold.otf', 26), WHITE, b, 'ma')
        alpha_text(d, (x, y1 + (14 if up else 98)), hi, FH(28), (200, 200, 200), b, 'ma')
    a = seg(t, 10.0, 10.8); alpha_text(d, (960, 900), '14 – 15 APRIL 1912', F('InterDisplay-Bold.otf', 40), GOLD, a, 'ma')

def d_class(im, d, t):
    header(d, t, 'WHO SURVIVED?', 'कौन बचा? (प्रतिशत, लगभग)')
    R_ = [('FIRST CLASS', 'पहली क्लास', 62, GOLD), ('SECOND CLASS', 'दूसरी क्लास', 41, (190, 200, 210)), ('THIRD CLASS', 'तीसरी क्लास', 25, RED), ('CREW', 'कर्मचारी', 24, BLUE)]
    X0, X1 = 560, 1700
    for k, (nm, hi, v, col) in enumerate(R_):
        y = 320 + k * 170; at = 0.8 + k * 1.6; a = seg(t, at, at + 1.6)
        alpha_text(d, (120, y + 4), nm, F('InterDisplay-Bold.otf', 40), col, seg(t, at, at + 0.4))
        alpha_text(d, (120, y + 56), hi, FH(32), (200, 200, 200), seg(t, at, at + 0.4))
        d.rectangle((X0, y, X1, y + 96), fill=(28, 38, 48)); w = (X1 - X0) * v / 100 * a
        if w > 1: d.rectangle((X0, y, X0 + w, y + 96), fill=col)
        alpha_text(d, (X0 + w + 24, y + 16), f'{int(v * a)}%', F('InterDisplay-Black.otf', 56), col, seg(t, at, at + 0.3))
    a = seg(t, 8.4, 9.2); alpha_text(d, (X0, 1000), 'ABOUT 710 SURVIVED · MORE THAN 1,500 DIED', F('InterDisplay-Bold.otf', 36), WHITE, a)

J = {'size': (12.0, d_size), 'route': (13.0, d_route), 'boats': (12.0, d_boats), 'comp': (12.0, d_comp), 'time': (12.0, d_time), 'class': (11.0, d_class)}
for nm in (sys.argv[1:] or list(J)):
    du, fn = J[nm]
    if '--still' in os.environ.get('MODE', ''):
        for ts in (2, 6, du - 1): im = bg(); fn(im, ImageDraw.Draw(im), ts); im.save(f'{OUT}/{nm}_{ts}.png')
    else: render(nm, du, fn)
