# Sahara: animated 2D infographic cards (1920x1080, 24 fps) -> out/shinfo/<name>.mp4
# Original graphics drawn with PIL. Maps use Natural Earth land outlines (public domain).
# Usage: python3 shinfo.py [name ...]   names: map lake wobble monsoon timeline dust    (MODE=--still for test frames)
import sys, os, json, math, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
OUT = 'out/shinfo'; os.makedirs(OUT, exist_ok=True)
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
def dot(d, M, lon, lat, col, r=9):
    x, y = M.p(lon, lat); d.ellipse((x - r, y - r, x + r, y + r), fill=col); return x, y


GREEN, SAND, LBLUE = (96, 176, 84), (222, 168, 92), (110, 180, 230)
SAH = [(-17, 21), (-16, 27), (-10, 29.5), (-5, 32), (0, 33.5), (8, 33.5), (10, 31), (15, 31.5), (20, 30.5), (25, 31), (30, 30.5), (33, 29), (35, 25), (37, 20), (38, 17),
       (34, 15.5), (28, 14.5), (22, 15), (15, 15), (8, 16), (0, 16.5), (-8, 17), (-14, 16.5), (-17, 18)]
def overlay(im, M, land, pts, col, alpha):
    """fill a lon/lat polygon, only where there is land"""
    if alpha <= 0.01: return ImageDraw.Draw(im)
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(lay).polygon([tuple(map(float, M.p(lo, la))) for lo, la in pts], fill=col + (int(255 * alpha),))
    a = np.minimum(np.asarray(lay.getchannel('A')), np.asarray(land.getchannel('A'))); lay.putalpha(Image.fromarray(a))
    lay = lay.filter(ImageFilter.GaussianBlur(3)); im.paste(lay, (0, 0), lay); return ImageDraw.Draw(im)
_cache = {}
def landOf(key, M):
    if key not in _cache: _cache[key] = M.land()
    return _cache[key]

# ---------- MAP: the Sahara ----------
def d_map(im, d, t):
    M = Map((-28, 62, -2, 44), rect=(80, 260, 1300, 1040)); L = landOf('map', M); im.paste(L, (0, 0), L)
    d = overlay(im, M, L, SAH, SAND, 0.85 * seg(t, 1.0, 2.6)); d.rectangle(M.r, outline=(70, 80, 88), width=2)
    header(d, t, 'THE SAHARA', 'सहारा: दुनिया का सबसे बड़ा गर्म रेगिस्तान')
    at(d, M.p(9, 23.5), 'SAHARA', F(BK, 64), (60, 36, 14), seg(t, 2.0, 2.8), 'mm')
    C = [('MOROCCO', -7.5, 33.3), ('ALGERIA', 2.5, 28.5), ('TUNISIA', 9.6, 35.4), ('LIBYA', 17.5, 27.5), ('EGYPT', 29.5, 26.8), ('W. SAHARA', -13.5, 24.3), ('MAURITANIA', -10.5, 20),
         ('MALI', -2, 18.6), ('NIGER', 9.5, 18), ('CHAD', 18.5, 17.6), ('SUDAN', 30, 17.5)]
    for i, (nm, lo, la) in enumerate(C):
        a = seg(t, 3.2 + i * 0.3, 3.7 + i * 0.3); at(d, M.p(lo, la), nm, F(BD, 22), (235, 225, 205) if nm in ('MOROCCO', 'TUNISIA') else (40, 26, 12), a, 'mm')
    at(d, M.p(-22, 12), 'ATLANTIC', F(MD, 24), (110, 130, 150), seg(t, 0.6, 1.2), 'mm'); at(d, M.p(46, 20), 'ARABIA', F(MD, 24), (130, 140, 150), seg(t, 0.6, 1.2), 'mm')
    x = 1370
    at(d, (x, 300), '9.2 MILLION KM²', F(BK, 56), GOLD, seg(t, 2.4, 3.2)); at(d, (x, 372), '92 लाख वर्ग किलोमीटर', FH(36), WHITE, seg(t, 2.4, 3.2))
    at(d, (x, 470), '11 COUNTRIES', F(BK, 48), WHITE, seg(t, 3.6, 4.4)); at(d, (x, 532), '11 देशों में फैला', FH(34), (200, 200, 200), seg(t, 3.6, 4.4))
    for i, (nm, v, col, t0) in enumerate((('SAHARA', 9.2, SAND, 7.0), ('INDIA', 3.29, ORANGE, 7.8))):
        a = seg(t, t0, t0 + 1.0); y = 690 + i * 110
        at(d, (x, y - 44), f'{nm} · {v} M KM²', F(BD, 30), WHITE, seg(t, t0, t0 + 0.4)); d.rectangle((x, y, x + int(430 * v / 9.2 * a), y + 36), fill=col)
    at(d, (x, 920), 'ALMOST 3× INDIA', F(BK, 50), GOLD, seg(t, 9.0, 9.8)); at(d, (x, 982), 'भारत से लगभग 3 गुना', FH(34), WHITE, seg(t, 9.0, 9.8))

# ---------- LAKE: Mega-Chad ----------
MEGA = [(13.2, 10.8), (15.0, 10.2), (16.4, 11.0), (17.2, 12.6), (18.4, 14.2), (19.6, 15.8), (19.8, 17.4), (18.6, 18.3), (17.0, 18.0), (16.2, 16.6), (15.2, 15.4), (14.4, 15.6), (13.0, 15.0), (12.2, 13.6), (12.4, 12.0)]
def d_lake(im, d, t):
    M = Map((-20, 42, 0, 38), rect=(80, 260, 1300, 1040)); L = landOf('lake', M); im.paste(L, (0, 0), L)
    d = overlay(im, M, L, SAH, GREEN, 0.55 * seg(t, 0.8, 2.0))
    a = seg(t, 2.0, 4.5); c = (15.6, 14.4); pts = [(c[0] + (lo - c[0]) * a, c[1] + (la - c[1]) * a) for lo, la in MEGA]
    d = overlay(im, M, L, pts, LBLUE, 0.95 if a > 0 else 0); d.rectangle(M.r, outline=(70, 80, 88), width=2)
    header(d, t, 'LAKE MEGA-CHAD', 'मेगा-चाड: हरे सहारा की विशाल झील')
    at(d, M.p(22.5, 12.2), 'MEGA-CHAD', F(BK, 34), LBLUE, seg(t, 4.2, 5.0), 'la')
    at(d, M.p(9, 27), 'GREEN SAHARA', F(BD, 36), (20, 50, 16), seg(t, 1.6, 2.4), 'mm')
    b = seg(t, 8.2, 9.0)
    if b > 0:
        x, y = M.p(14.2, 13.1); d.ellipse((x - 9, y - 9, x + 9, y + 9), fill=tuple(int(q * b) for q in RED), outline=WHITE)
        d.line([(x - 12, y + 6), (x - 150, y + 150)], fill=tuple(int(q * b) for q in WHITE), width=2); at(d, (x - 156, y + 150), 'LAKE CHAD TODAY', F(BD, 28), WHITE, b, 'ra'); at(d, (x - 156, y + 186), 'आज की चाड झील', FH(28), (210, 210, 210), b, 'ra')
    x = 1370
    at(d, (x, 300), '~360,000 KM²', F(BK, 58), GOLD, seg(t, 4.6, 5.4)); at(d, (x, 374), 'लगभग 3,60,000 वर्ग किमी', FH(34), WHITE, seg(t, 4.6, 5.4))
    for i, (nm, v, col, t0) in enumerate((('MEGA-CHAD', 360, LBLUE, 5.8), ('CASPIAN SEA', 371, BLUE, 6.4), ('LAKE SUPERIOR', 82, GREY, 7.0))):
        y = 500 + i * 100; at(d, (x, y - 42), f'{nm} · ~{v},000 KM²', F(BD, 28), WHITE, seg(t, t0, t0 + 0.4)); d.rectangle((x, y, x + int(430 * v / 371 * seg(t, t0, t0 + 0.9)), y + 32), fill=col)
    at(d, (x, 800), 'ABOUT THE SIZE OF', F(BD, 34), WHITE, seg(t, 7.4, 8.2)); at(d, (x, 842), 'THE CASPIAN SEA', F(BK, 46), GOLD, seg(t, 7.4, 8.2))
    at(d, (x, 930), 'DEPTH · 160 M+', F(BK, 42), WHITE, seg(t, 9.4, 10.2)); at(d, (x, 986), 'गहराई 160 मीटर से ज़्यादा', FH(32), (210, 210, 210), seg(t, 9.4, 10.2))

# ---------- WOBBLE: axial precession ----------
def d_wobble(im, d, t):
    header(d, t, 'THE WOBBLE OF THE EARTH', 'पृथ्वी की धुरी: एक घूमते लट्टू की तरह')
    cx, cy, R = 700, 660, 250; a0 = seg(t, 0.5, 1.5)
    # sun rays from the left
    for i in range(7):
        y = cy - 240 + i * 80; x1 = 120 + int(260 * seg(t, 1.0 + i * 0.1, 2.2 + i * 0.1)); d.line([(120, y), (x1, y)], fill=tuple(int(q * 0.8) for q in GOLD), width=5)
        if x1 > 360: d.polygon([(x1 + 22, y), (x1, y - 11), (x1, y + 11)], fill=GOLD)
    at(d, (120, cy + 300), 'SUNLIGHT', F(BD, 30), GOLD, seg(t, 1.2, 2.0)); at(d, (290, cy + 298), '· धूप', FH(30), GOLD, seg(t, 1.2, 2.0))
    ph = 2 * math.pi * seg(t, 3.0, 10.5) * 1.0 + math.pi   # the axis goes once round its cone
    tilt = math.radians(23.5); ax = math.sin(tilt) * math.cos(ph); az = math.sin(tilt) * math.sin(ph); ay = math.cos(tilt)
    # globe
    d.ellipse((cx - R, cy - R, cx + R, cy + R), fill=(26, 60, 104), outline=(110, 170, 230), width=3)
    sh = Image.new('RGBA', (W, H), (0, 0, 0, 0)); sd = ImageDraw.Draw(sh); sd.pieslice((cx - R, cy - R, cx + R, cy + R), -90, 90, fill=(0, 0, 0, 120)); im.paste(sh, (0, 0), sh); d = ImageDraw.Draw(im)
    # latitude circles about the tilted axis (projected: x right, y up, z towards the viewer)
    e1 = np.array([ay, -ax, 0.0]); e1 /= np.linalg.norm(e1) + 1e-9; A = np.array([ax, ay, az]); e2 = np.cross(A, e1)
    for lat, col, w in ((0, (230, 210, 130), 3), (23.5, (120, 160, 200), 2), (-23.5, (120, 160, 200), 2), (50, (90, 130, 170), 1), (-50, (90, 130, 170), 1)):
        r = math.cos(math.radians(lat)) * R; h = math.sin(math.radians(lat)) * R; pts = []
        for k in range(121):
            u = 2 * math.pi * k / 120; P = A * h + r * (math.cos(u) * e1 + math.sin(u) * e2)
            if P[2] >= -2: pts.append((cx + P[0], cy - P[1]))
            else:
                if len(pts) > 1: d.line(pts, fill=col, width=w)
                pts = []
        if len(pts) > 1: d.line(pts, fill=col, width=w)
    # the axis and its cone
    top = (cx + A[0] * R * 1.55, cy - A[1] * R * 1.55); bot = (cx - A[0] * R * 1.35, cy + A[1] * R * 1.35)
    d.line([bot, top], fill=WHITE, width=5)
    ry = R * 1.55 * math.sin(tilt); ey = cy - R * 1.55 * math.cos(tilt)
    d.ellipse((cx - ry, ey - ry * 0.28, cx + ry, ey + ry * 0.28), outline=tuple(int(q * a0) for q in RED), width=3)
    d.ellipse((top[0] - 9, ey - az / math.sin(tilt) * ry * 0.28 - 9 + (top[1] - ey) * 0, top[0] + 9, ey - az / math.sin(tilt) * ry * 0.28 + 9), fill=RED)
    d.line([(cx, cy + R * 1.4), (cx, cy - R * 1.75)], fill=(90, 100, 110), width=2)
    at(d, (cx + ry + 24, ey - 20), 'AXIS', F(BD, 30), WHITE, a0); at(d, (cx + ry + 104, ey - 22), '· धुरी', FH(30), WHITE, a0)
    at(d, (cx - 20, cy + R * 1.4 + 14), 'TILT 23.5°', F(BD, 28), (170, 180, 190), a0, 'ma')
    x = 1180
    at(d, (x, 330), 'AXIAL PRECESSION', F(BK, 52), GOLD, seg(t, 2.0, 2.8)); at(d, (x, 398), 'धुरी का डगमगाना', FH(38), WHITE, seg(t, 2.0, 2.8))
    at(d, (x, 520), 'ONE CIRCLE', F(BD, 36), WHITE, seg(t, 4.0, 4.8)); at(d, (x, 566), '≈ 26,000 YEARS', F(BK, 64), RED, seg(t, 4.0, 4.8)); at(d, (x, 648), 'एक चक्कर ≈ 26,000 साल', FH(36), WHITE, seg(t, 4.0, 4.8))
    yrs = int(26000 * seg(t, 3.0, 10.5) / 100) * 100; at(d, (x, 740), f'{yrs:,} YEARS', F(BK, 44), (200, 210, 220), seg(t, 3.0, 3.4) * (1 - seg(t, 10.5, 10.9)))
    at(d, (x, 860), '11,000 YEARS AGO:', F(BD, 32), GOLD, seg(t, 8.0, 8.8)); at(d, (x, 904), 'MORE SUMMER SUN IN THE NORTH', F(BK, 36), WHITE, seg(t, 8.0, 8.8)); at(d, (x, 956), 'उत्तर में गर्मियों की ज़्यादा धूप', FH(34), (210, 210, 210), seg(t, 8.0, 8.8))

# ---------- MONSOON: the rain belt moves north ----------
def d_monsoon(im, d, t):
    M = Map((-28, 52, -8, 40), rect=(80, 260, 1300, 1040)); L = landOf('mon', M); im.paste(L, (0, 0), L)
    k = seg(t, 4.5, 8.5); lat0 = 9 + 12 * k   # centre of the rain belt
    d = overlay(im, M, L, SAH, GREEN, 0.6 * seg(t, 5.5, 9.5))
    band = [(-28, lat0 - 5), (52, lat0 - 5), (52, lat0 + 5), (-28, lat0 + 5)]
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ld = ImageDraw.Draw(lay); ld.polygon([tuple(map(float, M.p(lo, la))) for lo, la in band], fill=(80, 150, 230, int(120 * seg(t, 1.0, 2.0))))
    for i in range(70):   # rain streaks
        lo = -26 + (i * 37 % 77); la = lat0 - 4.5 + (i * 13 % 9); x, y = M.p(lo, la); o = (t * 60 + i * 17) % 26; ld.line([(x - o * 0.3, y + o), (x - o * 0.3 - 5, y + o + 16)], fill=(190, 220, 255, int(220 * seg(t, 1.0, 2.0))), width=2)
    m = Image.new('L', (W, H), 0); ImageDraw.Draw(m).rectangle(M.r, fill=255); lay.putalpha(Image.composite(lay.getchannel('A'), m, m).point(lambda v: v)); lay.putalpha(Image.fromarray(np.minimum(np.asarray(lay.getchannel('A')), np.asarray(m)))); im.paste(lay, (0, 0), lay); d = ImageDraw.Draw(im)
    d.rectangle(M.r, outline=(70, 80, 88), width=2)
    header(d, t, 'THE PATH OF THE RAIN', 'मानसून: बारिश की पट्टी उत्तर की ओर')
    for i, lo in enumerate((-12, 0, 12)):   # moist wind arrows from the Gulf of Guinea
        a = seg(t, 2.2 + i * 0.3, 3.2 + i * 0.3)
        if a <= 0: continue
        x0, y0 = M.p(lo - 4, -4); x1, y1 = M.p(lo + 2, lat0 - 5); x1 = x0 + (x1 - x0) * a; y1 = y0 + (y1 - y0) * a
        d.line([(x0, y0), (x1, y1)], fill=WHITE, width=6); ang = math.atan2(y1 - y0, x1 - x0); d.polygon([(x1 + 20 * math.cos(ang), y1 + 20 * math.sin(ang)), (x1 + 13 * math.cos(ang + 2.4), y1 + 13 * math.sin(ang + 2.4)), (x1 + 13 * math.cos(ang - 2.4), y1 + 13 * math.sin(ang - 2.4))], fill=WHITE)
    at(d, M.p(-8, -5.2), 'MOIST OCEAN AIR', F(BD, 28), WHITE, seg(t, 2.6, 3.4), 'la'); at(d, M.p(13, -5.0), '· नम हवा', FH(28), WHITE, seg(t, 2.6, 3.4), 'la')
    at(d, M.p(12, 24), 'SAHARA', F(BK, 44), (60, 40, 16) if k < 0.5 else (16, 46, 14), seg(t, 0.8, 1.6), 'mm')
    x = 1370
    at(d, (x, 300), 'WEST AFRICAN', F(BK, 44), GOLD, seg(t, 1.2, 2.0)); at(d, (x, 350), 'MONSOON', F(BK, 60), GOLD, seg(t, 1.2, 2.0))
    at(d, (x, 470), 'TODAY', F(BK, 40), WHITE, seg(t, 2.0, 2.8) * (1 - seg(t, 4.4, 5.0))); at(d, (x, 522), 'RAIN STOPS AT THE', F(BD, 30), (200, 200, 200), seg(t, 2.0, 2.8) * (1 - seg(t, 4.4, 5.0))); at(d, (x, 560), 'SOUTHERN EDGE', F(BD, 30), (200, 200, 200), seg(t, 2.0, 2.8) * (1 - seg(t, 4.4, 5.0)))
    at(d, (x, 470), '11,000 – 5,000', F(BK, 44), GREEN, seg(t, 5.0, 5.8)); at(d, (x, 522), 'YEARS AGO', F(BK, 40), GREEN, seg(t, 5.0, 5.8)); at(d, (x, 580), 'THE RAIN BELT', F(BD, 32), WHITE, seg(t, 5.4, 6.2)); at(d, (x, 620), 'MOVES NORTH', F(BK, 44), WHITE, seg(t, 5.4, 6.2))
    at(d, (x, 690), 'बारिश उत्तर तक पहुँची', FH(34), (210, 210, 210), seg(t, 5.8, 6.6))
    for i, (s, t0) in enumerate((('RAIN → GRASS', 8.0), ('DARKER LAND → MORE HEAT', 8.6), ('MORE HEAT → MORE RAIN', 9.2))):
        at(d, (x, 800 + i * 56), s, F(BD, 30), GOLD if i == 2 else WHITE, seg(t, t0, t0 + 0.5))
    at(d, (x, 986), 'हरियाली ख़ुद हरियाली लाई', FH(32), (210, 210, 210), seg(t, 9.8, 10.4))

# ---------- TIMELINE ----------
def d_timeline(im, d, t):
    header(d, t, 'FROM GREEN SAHARA TO THE PYRAMIDS', 'हरे सहारा से पिरामिड तक')
    X0, X1, Y = 170, 1750, 640; T0, T1 = 11500, 4000
    def X(y): return X0 + (T0 - y) / (T0 - T1) * (X1 - X0)
    a = seg(t, 0.6, 3.0); xe = X0 + (X1 - X0) * a
    for x in range(X0, int(xe), 4):   # the bar: green, then fading to sand after 5,500 years ago
        yr = T0 - (x - X0) / (X1 - X0) * (T0 - T1); k = min(1, max(0, (6200 - yr) / 1200)); col = tuple(int(GREEN[i] + (SAND[i] - GREEN[i]) * k) for i in range(3)); d.rectangle((x, Y - 16, x + 4, Y + 16), fill=col)
    at(d, (X0, Y + 30), 'GREEN SAHARA', F(BD, 30), GREEN, seg(t, 1.0, 1.8)); at(d, (X0, Y + 70), 'हरा सहारा', FH(30), GREEN, seg(t, 1.0, 1.8)); at(d, (X1, Y + 30), 'DESERT', F(BD, 30), SAND, seg(t, 2.6, 3.4), 'ra'); at(d, (X1, Y + 70), 'रेगिस्तान', FH(30), SAND, seg(t, 2.6, 3.4), 'ra')
    E = [(11000, '11,000 YEARS AGO', 'THE RAINS RETURN', 'बारिश लौटी', 3.0, -1, 150, 'la'), (7000, '~7,000 YEARS AGO', 'CATTLE HERDERS · ROCK ART', 'चरवाहे और चित्र', 4.4, 1, 150, 'ma'),
         (5500, '~5,500 YEARS AGO', 'THE RAIN RETREATS', 'बारिश रुक गई', 5.8, -1, 130, 'ra'), (5100, '~3100 BCE', 'EGYPT UNITED', 'मिस्र का पहला राज्य', 7.4, 1, 150, 'ma'), (4560, '~2560 BCE', 'THE GREAT PYRAMID', 'महान पिरामिड', 9.0, -1, 290, 'ra')]
    for yr, a1, a2, hi, t0, side, ln, anc in E:
        b = seg(t, t0, t0 + 0.6)
        if b <= 0: continue
        x = X(yr); col = RED if yr in (5500,) else GOLD
        d.ellipse((x - 13, Y - 13, x + 13, Y + 13), fill=tuple(int(q * b) for q in col), outline=WHITE, width=2)
        y1 = Y + side * ln; d.line([(x, Y + side * 18), (x, y1)], fill=tuple(int(q * b) for q in GREY), width=3)
        xx = x if anc == 'ma' else (x + 14 if anc == 'la' else x - 14)
        yy = y1 + (14 if side > 0 else (-4 if anc != 'ma' else -130))
        at(d, (xx, yy), a1, F(BK, 34), col, b, anc); at(d, (xx, yy + 44), a2, F(BD, 28), WHITE, b, anc); at(d, (xx, yy + 82), hi, FH(28), (200, 200, 200), b, anc)
    at(d, (960, 990), 'PEOPLE FOLLOW THE WATER  ·  लोग पानी के पीछे चले', FH(36), GOLD, seg(t, 10.2, 11.0), 'ma')

# ---------- DUST: Sahara -> Amazon ----------
def d_dust(im, d, t):
    M = Map((-95, 45, -30, 42), rect=(80, 260, 1840, 1040)); L = landOf('dust', M); im.paste(L, (0, 0), L); d = ImageDraw.Draw(im)
    d = overlay(im, M, L, SAH, SAND, 0.7 * seg(t, 0.6, 1.6))
    AMZ = [(-78, -3), (-74, 3), (-65, 5), (-55, 4), (-50, 0), (-50, -6), (-56, -12), (-66, -13), (-74, -10)]
    d = overlay(im, M, L, AMZ, GREEN, 0.7 * seg(t, 0.6, 1.6)); d.rectangle(M.r, outline=(70, 80, 88), width=2)
    header(d, t, 'THE DUST THAT FEEDS A FOREST', 'सहारा की धूल, अमेज़न का खाद')
    B, A = (17.5, 17.0), (-60, -3)
    x0, y0 = M.p(*B); x1, y1 = M.p(*A); k = seg(t, 2.4, 6.5)
    def P(u, off=0): return x0 + (x1 - x0) * u, y0 + (y1 - y0) * u - math.sin(u * math.pi) * (120 + off)
    lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ld = ImageDraw.Draw(lay)
    for i in range(520):
        u = ((i * 0.618) % 1) * k if k < 1 else ((i * 0.618 + t * 0.06) % 1); off = ((i * 37) % 100) - 50; x, y = P(u, off * 0.9); r = 3 + (i % 4)
        ld.ellipse((x - r, y - r + off * 0.5 * (1 - abs(2 * u - 1)), x + r, y + r + off * 0.5 * (1 - abs(2 * u - 1))), fill=(232, 190, 120, 70))
    lay = lay.filter(ImageFilter.GaussianBlur(4)); im.paste(lay, (0, 0), lay); d = ImageDraw.Draw(im)
    if k > 0.02:
        pts = [P(u * k) for u in np.linspace(0, 1, 60)]; d.line(pts, fill=GOLD, width=4)
        if k >= 1: d.polygon([(x1 - 6, y1 + 22), (x1 + 20, y1 - 6), (x1 - 16, y1 - 12)], fill=GOLD)
    d.ellipse((x0 - 10, y0 - 10, x0 + 10, y0 + 10), fill=RED, outline=WHITE)
    at(d, (x0 + 18, y0 - 44), 'BODÉLÉ DEPRESSION', F(BK, 32), WHITE, seg(t, 1.4, 2.2)); at(d, (x0 + 18, y0 - 4), 'बोडेले · चाड', FH(30), (220, 220, 220), seg(t, 1.4, 2.2))
    at(d, M.p(-63, -5), 'AMAZON', F(BK, 40), (14, 44, 12), seg(t, 1.4, 2.2), 'mm')
    at(d, M.p(-28, 20), 'ATLANTIC OCEAN', F(MD, 28), (110, 130, 150), seg(t, 0.8, 1.6), 'mm')
    at(d, M.p(-30, -14), '~28 MILLION TONNES OF DUST A YEAR', F(BK, 44), GOLD, seg(t, 6.6, 7.4), 'mm'); at(d, M.p(-30, -19.5), 'हर साल लगभग 2.8 करोड़ टन धूल', FH(38), WHITE, seg(t, 6.6, 7.4), 'mm')
    at(d, M.p(-30, -25), 'PHOSPHORUS · ~22,000 TONNES · NATURAL FERTILISER', F(BD, 30), (200, 220, 200), seg(t, 8.4, 9.2), 'mm')
    at(d, (1800, 290), 'SOURCE: NASA CALIPSO, 2015', F(MD, 24), (150, 160, 170), seg(t, 6.6, 7.4), 'ra')

J = {'map': (12.0, d_map), 'lake': (12.0, d_lake), 'wobble': (12.5, d_wobble), 'monsoon': (12.0, d_monsoon), 'timeline': (12.5, d_timeline), 'dust': (12.0, d_dust)}
for nm in (sys.argv[1:] or list(J)):
    du, fn = J[nm]
    if '--still' in os.environ.get('MODE', ''):
        for ts in (5, du - 1): im = bg(); fn(im, ImageDraw.Draw(im), ts); im.save(f'{OUT}/{nm}_{int(ts)}.png')
    else: render(nm, du, fn)
