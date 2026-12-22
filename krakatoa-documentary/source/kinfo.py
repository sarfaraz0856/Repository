# Krakatoa: animated 2D infographic cards (1920x1080, 24 fps) -> out/kinfo/<name>.mp4
# Original graphics drawn with PIL. Maps use Natural Earth land outlines (public domain).
# Usage: python3 kinfo.py [name ...]   names: map timeline sound pressure wave island    (MODE=--still for test frames)
import sys, os, json, math, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
OUT = 'out/kinfo'; os.makedirs(OUT, exist_ok=True)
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

# ---------- maps ----------
GEO = json.load(open('/tmp/claude-0/s/574460277321/scratchpad/tt/geo/land50.geojson'))
RINGS = []
for f in GEO['features']:
    g = f['geometry']; polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    for p in polys:
        r = np.array(p[0]); RINGS.append((r, r[:, 0].min(), r[:, 0].max(), r[:, 1].min(), r[:, 1].max()))
def mk(la): return np.log(np.tan(np.pi / 4 + np.radians(np.clip(la, -80, 84)) / 2))
class Map:
    def __init__(self, box, rect=(80, 260, 1840, 1040), merc=True): self.b, self.r, self.m = box, rect, merc
    def p(self, lon, lat):
        b, r = self.b, self.r; x = r[0] + (np.asarray(lon) - b[0]) / (b[1] - b[0]) * (r[2] - r[0])
        if self.m: y = r[3] - (mk(np.asarray(lat)) - mk(b[2])) / (mk(b[3]) - mk(b[2])) * (r[3] - r[1])
        else: y = r[3] - (np.asarray(lat) - b[2]) / (b[3] - b[2]) * (r[3] - r[1])
        return x, y
    def land(self, fill=(46, 54, 58), outline=(100, 112, 112), shift=(0,)):
        im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im); b = self.b
        for s in shift:
            for r, x0, x1, y0, y1 in RINGS:
                if x1 + s < b[0] or x0 + s > b[1] or y1 < b[2] or y0 > b[3]: continue
                xs, ys = self.p(r[:, 0] + s, r[:, 1]); d.polygon(list(zip(xs.tolist(), ys.tolist())), fill=fill + (255,), outline=outline + (255,))
        m = Image.new('L', (W, H), 0); ImageDraw.Draw(m).rectangle(self.r, fill=255)
        return Image.composite(im, Image.new('RGBA', (W, H), (0, 0, 0, 0)), m)
def dest(lon, lat, brg, ang):   # point at angular distance ang (rad) along bearing brg from (lon, lat)
    p1, l1 = math.radians(lat), math.radians(lon)
    p2 = math.asin(math.sin(p1) * math.cos(ang) + math.cos(p1) * math.sin(ang) * math.cos(brg))
    l2 = l1 + math.atan2(math.sin(brg) * math.sin(ang) * math.cos(p1), math.cos(ang) - math.sin(p1) * math.sin(p2))
    return (math.degrees(l2) + 540) % 360 - 180, math.degrees(p2)
def clipped(im, M, fn):
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); fn(ImageDraw.Draw(lay))
    m = Image.new('L', (W, H), 0); ImageDraw.Draw(m).rectangle(M.r, fill=255); a = lay.getchannel('A'); lay.putalpha(Image.composite(a, m, m))
    im.paste(lay, (0, 0), lay); return ImageDraw.Draw(im)
def ring(M, lon, lat, ang, d, col, w=3, lonmin=-180):
    pts = [dest(lon, lat, 2 * math.pi * k / 180, ang) for k in range(181)]
    segs = [[]]
    for i, (x, y) in enumerate(pts):
        x = x if x >= lonmin else x + 360
        if segs[-1] and abs(x - segs[-1][-1][0]) > 90: segs.append([])
        segs[-1].append((x, y))
    for s in segs:
        if len(s) > 1: d.line([tuple(map(float, M.p(x, y))) for x, y in s], fill=col, width=w)
KRAK = (105.42, -6.10)
def dot(d, M, lon, lat, col, r=9):
    x, y = M.p(lon, lat); d.ellipse((x - r, y - r, x + r, y + r), fill=col); return x, y

# ---------- MAP: zoom from the region to the Sunda Strait ----------
def d_map(im, d, t):
    z = seg(t, 2.2, 5.2)
    B0, B1 = (92, 142, -14, 10), (104.3, 107.3, -6.95, -5.15)
    box = tuple(B0[i] + (B1[i] - B0[i]) * z for i in range(4))
    M = Map(box); L = M.land(); im.paste(L, (0, 0), L); d = ImageDraw.Draw(im)
    d.rectangle(M.r, outline=(70, 80, 88), width=2)
    header(d, t, 'THE SUNDA STRAIT', 'सुंडा स्ट्रेट: जावा और सुमात्रा के बीच')
    a0 = seg(t, 0.6, 1.4) * (1 - seg(t, 2.0, 2.6))
    at(d, M.p(100, -1), 'SUMATRA', F(BD, 34), WHITE, a0, 'ma'); at(d, M.p(110.5, -7.4), 'JAVA', F(BD, 34), WHITE, a0, 'ma')
    at(d, M.p(114, 1), 'BORNEO', F(BD, 34), WHITE, a0, 'ma'); at(d, (1800, 290), 'DUTCH EAST INDIES · TODAY INDONESIA', F(MD, 30), (170, 180, 190), a0, 'ra')
    x, y = dot(d, M, *KRAK, RED, 12)
    pr = (t * 0.9) % 1; rr = 14 + pr * 46; d.ellipse((x - rr, y - rr, x + rr, y + rr), outline=tuple(int(c * (1 - pr)) for c in RED), width=4)
    at(d, (x - 26, y + 18), 'KRAKATOA', F(BK, 40), RED, seg(t, 0.8, 1.4), 'ra'); at(d, (x - 26, y + 64), 'क्राकाटोआ', FH(34), (230, 200, 190), seg(t, 0.8, 1.4), 'ra')
    P = [('ANJER', 'अंजेर', 105.88, -6.06, 'r', 6.0), ('MERAK', 'मेराक', 106.00, -5.93, 'r', 6.6), ('TELOK BETONG', 'तेलोक बेतोंग', 105.26, -5.45, 'l', 7.2),
         ('KETIMBANG', 'केतिमबांग', 105.58, -5.80, 'r', 7.8), ('BATAVIA', 'बटाविया (जकार्ता)', 106.82, -6.17, 'l', 8.4)]
    for nm, hi, lo, la, side, t0 in P:
        a = seg(t, t0, t0 + 0.5)
        if a <= 0: continue
        x, y = dot(d, M, lo, la, GOLD, 8)
        dx, anc = (20, 'la') if side == 'r' else (-20, 'ra')
        at(d, (x + dx, y - 34), nm, F(BD, 32), WHITE, a, anc); at(d, (x + dx, y + 4), hi, FH(28), (200, 200, 200), a, anc)
    a = seg(t, 9.4, 10.2)
    if a > 0:
        x0, y0 = M.p(*KRAK); x1, y1 = M.p(105.88, -6.06)
        d.line([(x0, y0 + 30), (x0 + (x1 - x0) * a, y0 + 30 + (y1 - y0) * a)], fill=GOLD, width=3)
        at(d, ((x0 + x1) / 2, y0 + 60), 'ANJER ~50 KM', F(BD, 30), GOLD, a, 'ma')
    at(d, (1800, 990), 'KRAKATAU GROUP: RAKATA · DANAN · PERBOEWATAN', F(BD, 30), GOLD, seg(t, 10.6, 11.4), 'ra')

# ---------- TIMELINE ----------
def d_timeline(im, d, t):
    header(d, t, '1883: THE WARNINGS', 'चेतावनियाँ: मई से अगस्त')
    E = [('20 MAY', 'पहला धमाका', 'PERBOEWATAN WAKES', 0), ('27 MAY', 'लाउडन जहाज़', '~90 SIGHTSEERS', 7), ('11 AUG', '14 मुँह', 'FERZENAAR', 83),
         ('26 AUG · 13:00', 'बादल ~25 KM', 'THE BIG ERUPTION BEGINS', 98), ('27 AUG', '05:30 · 06:44 · 10:02', 'THE GREAT EXPLOSIONS', 99)]
    X0, X1, Y = 160, 1760, 600
    a = seg(t, 0.6, 2.4); d.line([(X0, Y), (X0 + (X1 - X0) * a, Y)], fill=GREY, width=6)
    xs = [X0 + (X1 - X0) * e[3] / 100 for e in E]; xs[3] = X1 - 260; xs[4] = X1 - 10; xs[2] = X0 + (X1 - X0) * 0.62
    for k, (dt, hi, en, _) in enumerate(E):
        b = seg(t, 1.6 + k * 1.5, 2.2 + k * 1.5)
        if b <= 0: continue
        x = xs[k]; col = RED if k == 4 else GOLD; up = k % 2 == 0
        d.ellipse((x - 14, Y - 14, x + 14, Y + 14), fill=col)
        y1 = Y - 70 if up else Y + 70; d.line([(x, Y), (x, y1)], fill=col, width=3)
        anc = 'ma' if 0 < k < 4 else ('la' if k == 0 else 'ra'); xx = x - 14 if k == 0 else x + 14 if k == 4 else x
        if up: at(d, (xx, y1 - 150), dt, F(BK, 46), col, b, anc); at(d, (xx, y1 - 94), hi, FH(32), WHITE, b, anc); at(d, (xx, y1 - 50), en, F(MD, 24), (170, 180, 190), b, anc)
        else: at(d, (xx, y1 + 10), dt, F(BK, 46), col, b, anc); at(d, (xx, y1 + 66), hi, FH(32), WHITE, b, anc); at(d, (xx, y1 + 110), en, F(MD, 24), (170, 180, 190), b, anc)
    at(d, (X0 + (X1 - X0) * 0.4, Y - 40), '— ~3 MONTHS —', F(BD, 28), (150, 160, 170), seg(t, 4.0, 5.0), 'ma')

# ---------- SOUND ----------
def d_sound(im, d, t):
    M = Map((40, 150, -42, 24)); L = M.land(); im.paste(L, (0, 0), L); d = ImageDraw.Draw(im); d.rectangle(M.r, outline=(70, 80, 88), width=2)
    header(d, t, 'HEARD 4,800 KM AWAY', 'आवाज़ जो 4,800 किलोमीटर दूर तक पहुँची')
    km = 4800 * seg(t, 1.0, 9.0)
    def rr(dd):
        for k in range(5):
            r = km - k * 600
            if r > 30: ring(M, *KRAK, r / 6371, dd, tuple(int(c * max(0.15, 1 - k * 0.2)) for c in ORANGE) + (255,), 4 if k == 0 else 2)
    d = clipped(im, M, rr)
    dot(d, M, *KRAK, RED, 11)
    P = [('BATAVIA', 'बटाविया', 106.82, -6.17, 160, 'r'), ('ALICE SPRINGS', 'ऑस्ट्रेलिया', 133.88, -23.70, 3500, 'l'), ('RODRIGUES', 'रॉड्रिग्स द्वीप', 63.42, -19.72, 4800, 'r')]
    for nm, hi, lo, la, dk, side in P:
        a = seg(t, 1.0 + dk / 4800 * 8, 1.4 + dk / 4800 * 8)
        x, y = dot(d, M, lo, la, GOLD if a > 0 else GREY, 9)
        dx, anc = (18, 'la') if side == 'r' else (-18, 'ra')
        at(d, (x + dx, y - 40), f'{nm} · {dk:,} KM' if dk != 3500 else f'{nm} · ~3,500 KM', F(BD, 30), WHITE, a, anc)
        at(d, (x + dx, y), hi, FH(28), (200, 200, 200), a, anc)
    at(d, (1800, 990), '"LIKE THE ROAR OF HEAVY GUNS"', F(BD, 34), GOLD, seg(t, 10.0, 11.0), 'ra')

# ---------- PRESSURE ----------
def d_pressure(im, d, t):
    M = Map((-180, 180, -62, 78), merc=False); L = M.land(); im.paste(L, (0, 0), L); d = ImageDraw.Draw(im); d.rectangle(M.r, outline=(70, 80, 88), width=2)
    header(d, t, 'AROUND THE WORLD 7 TIMES', 'हवा का दबाव: 5 दिनों में 7 बार पृथ्वी के चक्कर')
    T0, T1 = 1.0, 12.0; u = 7 * seg(t, T0, T1); n = min(7, int(u) + 1) if t > T0 else 0
    ph = u % 1 if u < 7 else 1.0
    # passes alternate: odd ones travel outward from Krakatoa, even ones from the antipode back
    out = (n % 2 == 1); ang = math.pi * (ph if out else 1 - ph)
    if t > T0: d = clipped(im, M, lambda dd: ring(M, *KRAK, max(0.01, min(math.pi - 0.01, ang)), dd, ORANGE + (255,), 4))
    dot(d, M, *KRAK, RED, 10); ax, ay = dot(d, M, KRAK[0] - 180, -KRAK[1], (150, 160, 170), 7)
    at(d, (ax, ay + 18), 'ANTIPODE', F(MD, 24), (170, 180, 190), seg(t, 1.5, 2.2), 'ma')
    at(d, (120, 960), f'PASS {n} / 7', F(BK, 56), GOLD, seg(t, T0, T0 + 0.4))
    at(d, (1800, 960), f'DAY {min(5, 1 + int(5 * seg(t, T0, T1) * 0.999))}', F(BK, 56), WHITE, seg(t, T0, T0 + 0.4), 'ra')
    at(d, (960, 975), 'BAROGRAPHS · ~1,000 KM/H', F(BD, 30), (190, 200, 210), seg(t, 2, 3), 'ma')

# ---------- WAVE ----------
def d_wave(im, d, t):
    header(d, t, 'WAVES OVER 30 METRES', '30 मीटर से भी ऊँची लहरें')
    G, S = 960, 22.0                 # ground line y, px per metre
    x0 = 1060
    # a ten-storey building (~31 m), a coconut palm (~20 m), a person (1.7 m)
    bx = 760; d.rectangle((bx, G - 31 * S, bx + 200, G), fill=(70, 78, 88), outline=(140, 150, 160))
    for fl in range(10):
        y = G - (fl + 1) * 3.1 * S
        for wx in range(4): d.rectangle((bx + 18 + wx * 46, y + 14, bx + 46 + wx * 46, y + 50), fill=(150, 170, 190) if (fl + wx) % 3 else (110, 120, 130))
    at(d, (bx + 100, G + 14), '10-STOREY BUILDING', F(BD, 26), WHITE, 1, 'ma'); at(d, (bx + 100, G + 46), '10 मंज़िला इमारत', FH(26), (200, 200, 200), 1, 'ma')
    px = 560; d.line([(px, G), (px + 30, G - 20 * S)], fill=(150, 120, 80), width=10)
    for k in range(9):
        a = k / 9 * 2 * math.pi; d.line([(px + 30, G - 20 * S), (px + 30 + 90 * math.cos(a), G - 20 * S + 40 * math.sin(a) + 30)], fill=(80, 140, 70), width=8)
    at(d, (px + 10, G + 14), 'PALM ~20 M', F(BD, 26), WHITE, 1, 'ma')
    mx = 420; d.ellipse((mx - 7, G - 1.7 * S - 2, mx + 7, G - 1.7 * S + 12), fill=WHITE); d.rectangle((mx - 6, G - 1.7 * S + 12, mx + 6, G), fill=WHITE)
    at(d, (mx, G + 14), '1.7 M', F(BD, 26), WHITE, 1, 'ma')
    # the wave rises and comes in from the right
    h = 34 * seg(t, 1.5, 6.0); xf = 1840 - 520 * seg(t, 1.5, 6.0)
    hp = h * S; pts = [(1840, G), (xf + 40, G)]
    for k in range(21):           # the face, curving up and over into a lip
        u = k / 20; pts.append((xf + 40 - 30 * u + 10 * math.sin(u * math.pi), G - hp * math.sin(u * math.pi / 2)))
    pts += [(xf - 30, G - hp * 0.97), (xf - 60, G - hp * 0.86), (xf - 20, G - hp * 0.9), (xf + 30, G - hp * 1.04)]
    for k in range(12): x = xf + 30 + (1840 - xf - 30) * k / 11; pts.append((x, G - hp * 1.04 - 8 * math.sin(k * 1.7 + t * 3)))
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(lay).polygon(pts, fill=(40, 110, 150, 215), outline=(200, 230, 240, 255))
    im.paste(lay, (0, 0), lay); d = ImageDraw.Draw(im)
    d.line([(80, G), (1840, G)], fill=(180, 170, 150), width=3)
    if h > 1:
        y = G - h * S; d.line([(1860, G), (1860, y)], fill=GOLD, width=4); d.line([(1845, y), (1875, y)], fill=GOLD, width=4)
        at(d, (1830, y - 70), f'{int(h)} M' if h < 30 else '30+ M', F(BK, 60), GOLD, seg(t, 1.5, 2.0), 'ra')
    at(d, (120, 300), 'ANJER · MERAK · TELOK BETONG', F(BD, 32), WHITE, seg(t, 6.5, 7.3))
    at(d, (120, 344), '165 गाँव तबाह', FH(36), RED, seg(t, 7.2, 8.0))

# ---------- ISLAND before / after ----------
_GR = None
def grid():
    global _GR
    if _GR is None:
        g = json.load(open('out/kk_grid.json')); N = g['N']
        _GR = {k: np.array(g[k], np.float32).reshape(N, N) for k in ('pre', 'post')}; _GR['meta'] = g
    return _GR
def mask_img(a, col, rect):
    m = Image.fromarray(((a > 0) * 255).astype(np.uint8), 'L').resize((rect[2] - rect[0], rect[3] - rect[1]), Image.BILINEAR)
    m = m.point(lambda v: 255 if v > 127 else 0)
    return m
def d_island(im, d, t):
    header(d, t, 'TWO-THIRDS OF THE ISLAND GONE', 'द्वीप का दो-तिहाई हिस्सा गायब')
    G = grid(); rect = (560, 270, 1360, 1070)
    pre = mask_img(G['pre'], None, rect); post = mask_img(G['post'], None, rect)
    edge = pre.filter(ImageFilter.FIND_EDGES)
    a = seg(t, 0.6, 1.6); b = seg(t, 4.0, 7.0)
    lay = Image.new('RGBA', (rect[2] - rect[0], rect[3] - rect[1]), (60, 120, 70, 0))
    # before: green; during the morph the removed part turns red and fades
    pa = np.asarray(pre, np.float32) / 255; qa = np.asarray(post, np.float32) / 255
    gone = np.clip(pa - qa, 0, 1)
    rgb = np.zeros(pa.shape + (4,), np.float32)
    keep = qa * pa
    rgb[..., :3] = np.where(gone[..., None] > 0, np.array([60, 120, 70]) * (1 - b) + np.array([214, 58, 48]) * b, np.array([60, 120, 70]) * (1 - 0.5 * b) + np.array([120, 112, 100]) * 0.5 * b)
    rgb[..., 3] = (keep + gone * (1 - seg(t, 7.5, 9.0) * 0.75)) * 255 * a
    lay = Image.fromarray(rgb.astype(np.uint8), 'RGBA'); im.paste(lay, rect[:2], lay)
    e = np.asarray(edge, np.float32); eo = Image.fromarray(np.dstack([np.full_like(e, 240), np.full_like(e, 236), np.full_like(e, 226), (e > 40) * 255 * a * seg(t, 7.5, 9.0)]).astype(np.uint8), 'RGBA')
    im.paste(eo, rect[:2], eo); d = ImageDraw.Draw(im)
    at(d, (1420, 420), 'BEFORE', F(BK, 48), (110, 190, 120), seg(t, 1.0, 1.6)); at(d, (1420, 476), '1883 से पहले', FH(32), WHITE, seg(t, 1.0, 1.6))
    at(d, (1420, 600), 'AFTER', F(BK, 48), (200, 190, 180), seg(t, 7.0, 7.6)); at(d, (1420, 656), 'धमाके के बाद', FH(32), WHITE, seg(t, 7.0, 7.6))
    at(d, (1420, 780), '~2/3 GONE', F(BK, 56), RED, seg(t, 8.0, 8.8)); at(d, (1420, 846), '~20 KM³ ROCK & ASH', F(BD, 32), GOLD, seg(t, 9.0, 9.8))
    # labels of the old peaks (grid coordinates -> px)
    m = G['meta']
    def gp(x, z): return rect[0] + (x - m['X0']) / (m['X1'] - m['X0']) * (rect[2] - rect[0]), rect[1] + (z - m['Z0']) / (m['Z1'] - m['Z0']) * (rect[3] - rect[1])
    for nm, x, z, t0, gone_ in (('RAKATA', 150, 2300, 1.6, False), ('DANAN', -450, -200, 2.0, True), ('PERBOEWATAN', -250, -2650, 2.4, True)):
        x, y = gp(x, z); al = seg(t, t0, t0 + 0.5) * (1 - (0.7 * b if gone_ else 0))
        d.ellipse((x - 6, y - 6, x + 6, y + 6), fill=tuple(int(c * al) for c in WHITE)); at(d, (x + 14, y - 16), nm, F(BD, 26), WHITE, al)
    at(d, (120, 990), 'NORTH ↑', F(MD, 26), (150, 160, 170), a)

J = {'map': (12.0, d_map), 'timeline': (12.0, d_timeline), 'sound': (12.0, d_sound), 'pressure': (13.0, d_pressure), 'wave': (11.0, d_wave), 'island': (11.0, d_island)}
for nm in (sys.argv[1:] or list(J)):
    du, fn = J[nm]
    if '--still' in os.environ.get('MODE', ''):
        for ts in (2, 6, du - 1): im = bg(); fn(im, ImageDraw.Draw(im), ts); im.save(f'{OUT}/{nm}_{ts}.png')
    else: render(nm, du, fn)
