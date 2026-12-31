# MH370: animated 2D map infographic cards (1920x1080, 24 fps) -> out/dninfo/<name>.mp4
# Original graphics drawn with PIL. Usage: python3 dninfo.py [name ...]   names: route turn ping arcs search drift
import sys, os, json, math, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
OUT = 'out/mhinfo'; os.makedirs(OUT, exist_ok=True)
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


# ---------------- maps (Natural Earth land, public domain) ----------------
LAND = json.load(open('/tmp/claude-0/s/574460277321/scratchpad/mh/land50.geojson'))
SEA, LANDC, COAST, CYAN = (16, 30, 48), (52, 62, 60), (96, 110, 104), (90, 210, 235)
class Map:
    def __init__(s, lon0, lon1, latc, box=(0, 0, W, H)):
        s.box = box; bw, bh = box[2] - box[0], box[3] - box[1]; s.k = bw / (lon1 - lon0); s.lon0 = lon0; s.kc = math.cos(math.radians(latc)); s.ky = s.k / s.kc
        s.lat1 = latc + bh / 2 / s.ky; s.base = None
    def xy(s, lon, lat): return (s.box[0] + (lon - s.lon0) * s.k, s.box[1] + (s.lat1 - lat) * s.ky)
    def image(s):
        if s.base is None:
            im = Image.new('RGB', (W, H), SEA); d = ImageDraw.Draw(im)
            y = np.linspace(0, 1, H)[:, None]; x = np.linspace(-1, 1, W)[None, :]; v = (1 - 0.5 * (x ** 2 * 0.6 + (y - 0.5) ** 2 * 1.2))[..., None]
            im = Image.fromarray((np.asarray(im, np.float32) * v).clip(0, 255).astype(np.uint8)); d = ImageDraw.Draw(im)
            for f in LAND['features']:
                g = f['geometry']; polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
                for p in polys:
                    r = p[0]; xs = [q[0] for q in r]
                    if max(xs) < s.lon0 - 5 or min(xs) > s.lon0 + W / s.k + 5: continue
                    pts = [s.xy(*q[:2]) for q in r]
                    if len(pts) > 2: d.polygon(pts, fill=LANDC, outline=COAST)
            lo = math.ceil(s.lon0 / 10) * 10
            while lo < s.lon0 + W / s.k: d.line([(s.xy(lo, 0)[0], 0), (s.xy(lo, 0)[0], H)], fill=(30, 46, 64)); lo += 10
            for la in range(-80, 81, 10): d.line([(0, s.xy(0, la)[1]), (W, s.xy(0, la)[1])], fill=(30, 46, 64))
            s.base = im
        return s.base
def paste(im, m): im.paste(m.image())
def path(d, m, pts, k, col, w=7, dash=0):
    P = [m.xy(*p) for p in pts]; L = [0]
    for i in range(1, len(P)): L.append(L[-1] + math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]))
    tot = L[-1] * min(1, max(0, k)); out = [P[0]]; head = P[0]
    for i in range(1, len(P)):
        if L[i] <= tot: out.append(P[i]); head = P[i]
        else:
            if L[i - 1] < tot: q = (tot - L[i - 1]) / (L[i] - L[i - 1]); head = (P[i - 1][0] + (P[i][0] - P[i - 1][0]) * q, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * q); out.append(head)
            break
    if len(out) > 1:
        if dash:
            acc = 0
            for i in range(1, len(out)):
                a, b = out[i - 1], out[i]; ln = math.hypot(b[0] - a[0], b[1] - a[1]); n = max(1, int(ln / dash))
                for j in range(n):
                    if (int(acc / dash) + j) % 2 == 0: d.line([(a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n), (a[0] + (b[0] - a[0]) * (j + 1) / n, a[1] + (b[1] - a[1]) * (j + 1) / n)], fill=col, width=w)
                acc += ln
        else: d.line(out, fill=col, width=w, joint='curve')
    return head
def dot(d, xy, r, col, a=1, ring=None):
    if a < 0.02: return
    if ring: d.ellipse((xy[0] - ring, xy[1] - ring, xy[0] + ring, xy[1] + ring), outline=dim(col, a), width=3)
    d.ellipse((xy[0] - r, xy[1] - r, xy[0] + r, xy[1] + r), fill=dim(col, a))
def plane(d, xy, ang, col, sc=1.0):
    c, s_ = math.cos(ang), math.sin(ang); P = [(26, 0), (6, 5), (-4, 26), (-10, 26), (-5, 5), (-20, 4), (-25, 12), (-29, 12), (-27, 0), (-29, -12), (-25, -12), (-20, -4), (-5, -5), (-10, -26), (-4, -26), (6, -5)]
    d.polygon([(xy[0] + (x * c - y * s_) * sc, xy[1] + (x * s_ + y * c) * sc) for x, y in P], fill=col, outline=(20, 20, 20))
def label(d, xy, txt, font, col, a, anchor='la', pad=10):
    if a < 0.02: return
    b = d.textbbox(xy, txt, font=font, anchor=anchor); d.rectangle((b[0] - pad, b[1] - pad, b[2] + pad, b[3] + pad), fill=dim((8, 12, 18), 0.86 * a)); d.text(xy, txt, font=font, fill=dim(col, a), anchor=anchor)
def title(d, t, big, sub):
    a = seg(t, 0.1, 0.8); d.rectangle((0, 0, W, 190), fill=(8, 12, 18)); d.rectangle((0, 190, W, 194), fill=dim(RED, a))
    d.text((70, 32), big, font=F(BK, 62), fill=dim(GOLD, a)); d.text((72, 112), sub, font=FH(42), fill=dim(WHITE, a))
def heading(a, b): return math.atan2(-(b[1] - a[1]), (b[0] - a[0]) * 0.99)   # screen angle between two lon/lat points (y flipped)
def ang_scr(m, a, b): A, B = m.xy(*a), m.xy(*b); return math.atan2(B[1] - A[1], B[0] - A[0])

KUL, PEK, IGARI = (101.71, 2.75), (116.6, 40.07), (103.59, 6.94)
# the track known from radar, then the path consistent with the satellite data (illustrative)
TURN = [KUL, (102.6, 4.9), IGARI, (103.75, 7.15), (103.55, 7.3), (103.2, 7.1), (102.2, 6.3), (101.0, 5.6), (100.25, 5.2), (99.6, 5.45), (98.7, 5.95), (97.7, 6.4), (96.5, 6.7), (96.0, 6.85)]
SOUTH = [(96.0, 6.85), (95.0, 6.9), (94.4, 6.3), (94.0, 4.0), (93.8, -2), (93.6, -10), (93.3, -18), (92.9, -26), (92.4, -32), (92.0, -36.6)]
SAT = (64.5, 0.0); ARCS = [31.1, 29.4, 30.5, 33.5, 37.8, 44.0, 44.6]; PTIME = ['02:25', '03:41', '04:41', '05:41', '06:41', '08:11', '08:19']
def ring(ang, b0, b1, n=120):   # points at angular distance ang from the sub-satellite point, bearings b0..b1 (deg, clockwise from north)
    out = []; la0, lo0 = math.radians(SAT[1]), math.radians(SAT[0]); a = math.radians(ang)
    for i in range(n + 1):
        b = math.radians(b0 + (b1 - b0) * i / n); la = math.asin(math.sin(la0) * math.cos(a) + math.cos(la0) * math.sin(a) * math.cos(b)); lo = lo0 + math.atan2(math.sin(b) * math.sin(a) * math.cos(la0), math.cos(a) - math.sin(la0) * math.sin(la))
        out.append((math.degrees(lo), math.degrees(la)))
    return out

M_ROUTE = Map(57, 161, 19.5, (0, 194, W, H))
def d_route(im, d, t):   # the planned route
    paste(im, M_ROUTE); m = M_ROUTE; title(d, t, 'THE PLANNED ROUTE', 'कुआलालंपुर से बीजिंग')
    R = [KUL, IGARI, (106.5, 10.8), (109.5, 18.5), (112.5, 28), (114.8, 35), PEK]
    k = seg(t, 1.6, 8.5); h = path(d, m, R, 1, (120, 130, 140), 4, dash=18); h = path(d, m, R, k, GOLD, 7)
    dot(d, m.xy(*KUL), 11, WHITE, seg(t, 0.6, 1.2), 22); label(d, (m.xy(*KUL)[0] - 30, m.xy(*KUL)[1] - 60), 'KUALA LUMPUR', F(BD, 38), WHITE, seg(t, 0.8, 1.4), 'ra'); label(d, (m.xy(*KUL)[0] - 30, m.xy(*KUL)[1] - 6), '00:42 TAKE-OFF', F(BD, 32), GOLD, seg(t, 1.2, 1.8), 'ra')
    dot(d, m.xy(*PEK), 11, WHITE, seg(t, 2.5, 3.2), 22); label(d, (m.xy(*PEK)[0] + 30, m.xy(*PEK)[1] - 20), 'BEIJING', F(BD, 38), WHITE, seg(t, 2.6, 3.3)); label(d, (m.xy(*PEK)[0] + 30, m.xy(*PEK)[1] + 34), 'DUE 06:30', F(BD, 32), GOLD, seg(t, 3.0, 3.7))
    if 0.01 < k < 0.999:
        i = min(len(R) - 2, int(k * (len(R) - 1))); plane(d, h, ang_scr(m, R[i], R[i + 1]), WHITE, 1.3)
    a = seg(t, 9, 10); label(d, (1290, 560), '≈ 4,400 KM', F(BK, 60), GOLD, a); label(d, (1290, 650), 'ABOUT 5½ HOURS', F(BD, 44), WHITE, seg(t, 9.6, 10.6)); label(d, (1290, 730), '227 PASSENGERS · 12 CREW', F(BD, 40), WHITE, seg(t, 10.4, 11.4))
    for nm, p in [('INDIA', (78.5, 21)), ('CHINA', (103, 33)), ('SOUTH CHINA SEA', (114.5, 13.5))]: at(d, m.xy(*p), nm, F(MD, 28), (150, 165, 175), seg(t, 0.4, 1.2), 'ma')

M_TURN = Map(92.5, 108.5, 5.6, (0, 194, W, H))
def d_turn(im, d, t):   # the turn back, as seen by military radar
    paste(im, M_TURN); m = M_TURN; title(d, t, 'THE TURN BACK', 'सेना के रडार ने क्या देखा')
    A = TURN[:3]; B = TURN[2:]
    for nm, p in [('MALAYSIA', (102.0, 4.0)), ('THAILAND', (100.6, 7.5)), ('SUMATRA', (98.6, 2.3)), ('GULF OF THAILAND', (102.6, 8.6)), ('STRAIT OF MALACCA', (98.9, 4.25)), ('ANDAMAN SEA', (95.2, 8.3)), ('VIETNAM', (106.0, 10.4))]: at(d, m.xy(*p), nm, F(MD, 28), (150, 165, 175), seg(t, 0.4, 1.2), 'ma')
    k1 = seg(t, 1.2, 4.2); h = path(d, m, A, k1, GOLD, 7); k2 = seg(t, 5.8, 15.5)
    if k2 > 0: h = path(d, m, B, k2, RED, 7, dash=0)
    dot(d, m.xy(*KUL), 10, WHITE, seg(t, 0.6, 1.2), 20); label(d, (m.xy(*KUL)[0] + 26, m.xy(*KUL)[1] + 10), 'KUALA LUMPUR', F(BD, 34), WHITE, seg(t, 0.8, 1.4))
    a = seg(t, 4.0, 4.8); dot(d, m.xy(*IGARI), 10, CYAN, a, 22); label(d, (m.xy(*IGARI)[0] + 30, m.xy(*IGARI)[1] - 46), 'IGARI · 01:21', F(BD, 36), CYAN, a); label(d, (m.xy(*IGARI)[0] + 30, m.xy(*IGARI)[1] + 8), 'TRANSPONDER STOPS', F(BD, 30), WHITE, seg(t, 4.6, 5.4))
    pn = (100.25, 5.3); a = seg(t, 10.3, 11.1); dot(d, m.xy(*pn), 8, WHITE, a, 18); label(d, (m.xy(*pn)[0] - 10, m.xy(*pn)[1] + 30), 'PENANG', F(BD, 32), WHITE, a, 'ma')
    lr = TURN[-1]; a = seg(t, 15.3, 16.1); dot(d, m.xy(*lr), 11, RED, a, 26); label(d, (m.xy(*lr)[0] - 10, m.xy(*lr)[1] - 110), '02:22', F(BK, 50), RED, a, 'ma'); label(d, (m.xy(*lr)[0] - 10, m.xy(*lr)[1] - 52), 'LAST RADAR CONTACT', F(BD, 30), WHITE, a, 'ma')
    tr = A if k2 <= 0 else B; kk = k1 if k2 <= 0 else k2
    if 0.01 < kk < 0.999:
        P = [m.xy(*p) for p in tr]; best = 0; bd = 1e9
        for i in range(len(P) - 1):
            ax, ay = P[i]; bx, by = P[i + 1]; l2 = (bx - ax) ** 2 + (by - ay) ** 2; q = max(0, min(1, ((h[0] - ax) * (bx - ax) + (h[1] - ay) * (by - ay)) / l2)); dd = math.hypot(h[0] - ax - q * (bx - ax), h[1] - ay - q * (by - ay))
            if dd < bd: bd, best = dd, i
        plane(d, h, math.atan2(P[best + 1][1] - P[best][1], P[best + 1][0] - P[best][0]), WHITE, 1.2)
    x0 = 1330; a = seg(t, 6.5, 7.3); label(d, (x0 + 70, 880), 'CIVIL RADAR (TRANSPONDER)', F(BD, 28), GOLD, seg(t, 2, 3)); label(d, (x0 + 70, 940), 'MILITARY RADAR ONLY', F(BD, 28), RED, a)
    if t > 2.5: d.line([(x0, 897), (x0 + 50, 897)], fill=GOLD, width=7)
    if a > 0.5: d.line([(x0, 957), (x0 + 50, 957)], fill=RED, width=7)

def d_ping(im, d, t):   # the hourly handshake
    header(d, t, 'THE "HANDSHAKE"', 'सैटेलाइट हर घंटे पूछता है: क्या तुम वहाँ हो?')
    sx, sy = 960, 330; px, py = 420, 800; gx, gy = 1500, 860
    d.line([(120, 900), (1800, 900)], fill=GREY, width=3)
    a = seg(t, 0.6, 1.4)
    if a > 0.02:   # satellite
        d.rectangle((sx - 36, sy - 30, sx + 36, sy + 30), fill=dim(GOLD, a)); 
        for s_ in (-1, 1):
            for i in range(4): d.rectangle((sx + s_ * (52 + i * 46) - 20, sy - 24, sx + s_ * (52 + i * 46) + 20, sy + 24), fill=dim(BLUE, a), outline=dim(WHITE, a * 0.6))
        d.pieslice((sx - 30, sy + 22, sx + 30, sy + 82), 200, 340, fill=dim(WHITE, a))
        at(d, (sx, sy - 90), 'SATELLITE · 36,000 KM UP', F(BD, 36), WHITE, a, 'ma')
    a = seg(t, 1.2, 2.0)
    if a > 0.02: plane(d, (px, py), -0.12, dim(WHITE, a), 3.2); at(d, (px, py + 96), 'AIRCRAFT', F(BD, 34), WHITE, a, 'ma')
    a = seg(t, 1.8, 2.6)
    if a > 0.02:
        d.polygon([(gx - 14, 900), (gx + 14, 900), (gx + 6, gy - 20), (gx - 6, gy - 20)], fill=dim(GREY, a)); d.pieslice((gx - 60, gy - 110, gx + 60, gy + 10), 210, 330, fill=dim(WHITE, a)); at(d, (gx, 915), 'GROUND STATION', F(BD, 34), WHITE, a, 'ma')
    def pulse(x0, y0, x1, y1, k, col):
        if 0 < k < 1:
            x, y = x0 + (x1 - x0) * k, y0 + (y1 - y0) * k
            for r in (10, 20, 30): d.ellipse((x - r, y - r, x + r, y + r), outline=dim(col, 1 - r / 40), width=4)
    d.line([(sx, sy + 60), (px + 40, py - 40)], fill=(50, 60, 72), width=2); d.line([(sx, sy + 60), (gx, gy - 80)], fill=(50, 60, 72), width=2)
    n = 0
    for i in range(7):
        t0 = 3.2 + i * 2.0; c = (t - t0) / 1.8
        pulse(gx, gy - 80, sx, sy + 60, c * 4, CYAN); pulse(sx, sy + 60, px + 40, py - 40, c * 4 - 1, CYAN); pulse(px + 40, py - 40, sx, sy + 60, c * 4 - 2, GOLD); pulse(sx, sy + 60, gx, gy - 80, c * 4 - 3, GOLD)
        if c >= 1: n = i + 1
        if 0.25 < c < 0.5: at(d, (sx - 330, 560), 'ARE YOU THERE?', F(BD, 36), CYAN, 1, 'ma')
        if 0.5 < c < 0.78: at(d, (sx - 330, 610), 'YES.', F(BK, 44), GOLD, 1, 'ma')
    bx = 1180
    for i in range(7):
        a = 1 if i < n else 0.16; y = 250 + i * 0
    at(d, (120, 300), 'HANDSHAKES (MALAYSIA TIME)', F(BD, 30), GREY, seg(t, 2.6, 3.2))
    for i in range(7):
        on = i < n; col = GOLD if on else (60, 66, 76); y = 350 + i * 48
        d.text((120, y), f'{i + 1}', font=F(BD, 34), fill=col); d.text((170, y), PTIME[i], font=F(BK, 36), fill=WHITE if on else (60, 66, 76))
        if on: d.line([(300, y + 22), (310, y + 32), (330, y + 8)], fill=GREEN, width=6)
    a = seg(t, 17.6, 18.4); at(d, (1500, 330), 'NO POSITION', F(BK, 42), RED, a, 'ma'); at(d, (1500, 384), 'ONLY THE TIME', F(BD, 36), WHITE, seg(t, 18.0, 18.8), 'ma')

M_ARCS = Map(18, 158, -9, (0, 194, W, H))
def d_arcs(im, d, t):   # seven handshakes, seven arcs
    paste(im, M_ARCS); m = M_ARCS; title(d, t, 'SEVEN ARCS', 'हर हैंडशेक = सैटेलाइट से दूरी का एक घेरा')
    s0 = m.xy(*SAT); a = seg(t, 0.6, 1.4); dot(d, s0, 9, WHITE, a, 20); label(d, (s0[0], s0[1] + 34), 'SATELLITE (ABOVE THIS POINT)', F(BD, 26), WHITE, a, 'ma')
    for nm, p in [('INDIA', (78.5, 21)), ('AUSTRALIA', (122, -25)), ('AFRICA', (42, 5)), ('CHINA', (104, 33)), ('INDIAN OCEAN', (72, -22))]: at(d, m.xy(*p), nm, F(MD, 28), (150, 165, 175), seg(t, 0.4, 1.2), 'ma')
    path(d, m, TURN, seg(t, 1.0, 2.6), GOLD, 5)
    fin = seg(t, 15.5, 16.5); so = seg(t, 20.5, 21.5)
    for i, an in enumerate(ARCS):
        k = seg(t, 3.0 + i * 1.6, 4.3 + i * 1.6)
        if k <= 0: continue
        last = i == 6; col = mixc(CYAN, (60, 90, 110), 0.0 if last else 0.75 * fin); 
        P = ring(an, 20, 160); path(d, m, P, k, GOLD if last and fin > 0.5 else col, 7 if last else 4)
    if fin > 0.02:
        P = ring(ARCS[6], 20, 160); n_ = min(P, key=lambda q: abs(q[1] - 16)); s_ = min(P, key=lambda q: abs(q[1] + 26))
        label(d, (m.xy(*n_)[0] + 30, m.xy(*n_)[1] - 10), 'NORTH ?', F(BK, 44), dim(WHITE, 1 - 0.75 * so), fin); label(d, (m.xy(*s_)[0] + 40, m.xy(*s_)[1] - 10), 'SOUTH ?' if so < 0.5 else 'SOUTH', F(BK, 44), mixc(WHITE, RED, so), fin)
    if so > 0:
        k = seg(t, 21.5, 26.5); h = path(d, m, SOUTH, k, RED, 6)
        if 0.01 < k < 0.999: plane(d, h, math.pi / 2, WHITE, 1.1)
        e = m.xy(*SOUTH[-1]); a = seg(t, 26.3, 27.1); dot(d, e, 10, RED, a, 26); label(d, (e[0] - 34, e[1] - 4), '7TH ARC · 08:19', F(BD, 32), GOLD, a, 'ra')
    f1 = min(ring(ARCS[0], 20, 160), key=lambda q: abs(q[1] - 2)); label(d, (m.xy(*f1)[0] - 150, m.xy(*f1)[1] + 150), '7 HANDSHAKES = 7 ARCS', F(BD, 30), CYAN, seg(t, 13.5, 14.3) * (1 - 0.7 * so), 'ra')

M_SEARCH = Map(57, 119, -33, (0, 194, W, H))
def d_search(im, d, t):   # the sea-floor search
    paste(im, M_SEARCH); m = M_SEARCH; title(d, t, 'THE SEARCH', 'दक्षिणी हिंद महासागर · ऑस्ट्रेलिया से क़रीब 2,000 किमी')
    P = ring(ARCS[6], 118, 165); path(d, m, P, seg(t, 0.8, 2.6), GOLD, 5); q = P[10]; label(d, (m.xy(*q)[0] - 20, m.xy(*q)[1]), '7TH ARC', F(BD, 30), GOLD, seg(t, 2.2, 3.0), 'ra')
    per = (115.86, -31.95); a = seg(t, 1.0, 1.8); dot(d, m.xy(*per), 9, WHITE, a, 20); label(d, (m.xy(*per)[0] - 26, m.xy(*per)[1] + 30), 'PERTH', F(BD, 34), WHITE, a, 'ra'); at(d, m.xy(116.5, -27), 'AUSTRALIA', F(MD, 30), (150, 165, 175), a, 'ma')
    def band(b0, b1, wdeg, col, a):   # a strip along the arc
        if a < 0.02: return
        out_ = ring(ARCS[6] + wdeg / 2, b0, b1, 40); in_ = ring(ARCS[6] - wdeg / 2, b0, b1, 40); pts = [m.xy(*p) for p in out_] + [m.xy(*p) for p in reversed(in_)]
        ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(ov).polygon(pts, fill=col + (int(150 * a),), outline=col + (int(255 * a),)); im.paste(ov, (0, 0), ov)
    a1 = seg(t, 4.0, 6.0); band(147.5 - 7.5 * a1, 147.5 + 7.5 * a1, 1.0, RED, min(1, a1 * 3))
    a2 = seg(t, 10.0, 12.0); band(140 - 13 * a2, 140, 0.9, CYAN, min(1, a2 * 3))
    a3 = seg(t, 15.0, 16.5); band(144 - 3 * a3, 144 + 3 * a3, 0.45, GOLD, min(1, a3 * 3))
    d2 = ImageDraw.Draw(im)
    e = m.xy(*ring(ARCS[6], 147, 147, 1)[0]); k = seg(t, 2.8, 3.8)
    if k > 0.02: p0 = m.xy(*per); d2.line([p0, (p0[0] + (e[0] - p0[0]) * k, p0[1] + (e[1] - p0[1]) * k)], fill=(170, 180, 190), width=3); at(d2, ((p0[0] + e[0]) / 2, (p0[1] + e[1]) / 2 - 44), '≈ 2,000 KM', F(BD, 30), WHITE, seg(t, 3.4, 4.2), 'ma')
    x0, y0 = 70, 540
    rows = [(4.6, RED, '2014–2017', '120,000 KM²', 'AUSTRALIA · MALAYSIA · CHINA'), (10.6, CYAN, '2018', '112,000 KM²', 'OCEAN INFINITY'), (15.4, GOLD, '2025–2026', '≈ 7,500 KM²', 'OCEAN INFINITY · NEW ZONE 15,000 KM²')]
    for i, (tt, col, yr, ar, who) in enumerate(rows):
        a = seg(t, tt, tt + 0.8); y = y0 + i * 132
        if a < 0.02: continue
        d2.rectangle((x0, y, x0 + 600, y + 116), fill=dim((8, 12, 18), 0.9 * a)); d2.rectangle((x0, y, x0 + 10, y + 116), fill=dim(col, a))
        d2.text((x0 + 30, y + 8), yr, font=F(BD, 30), fill=dim(col, a)); d2.text((x0 + 30, y + 42), ar, font=F(BK, 42), fill=dim(WHITE, a)); d2.text((x0 + 320, y + 16), 'NOT FOUND', font=F(BD, 28), fill=dim(RED, seg(t, tt + 1.4, tt + 2.0))); d2.text((x0 + 30, y + 88), who, font=F(MD, 20), fill=dim((170, 180, 190), a))
    at(d2, (1480, 990), 'SEA DEPTH: UP TO 4 KM', F(BD, 34), WHITE, seg(t, 7.5, 8.3), 'ma')

M_DRIFT = Map(22, 126, -17, (0, 194, W, H))
FINDS = [('RÉUNION · JULY 2015', (55.6, -20.9), 'la', (30, -64)), ('MOZAMBIQUE', (35.4, -22.0), 'la', (-10, -70)), ('TANZANIA', (39.7, -5.2), 'la', (24, -40)), ('MADAGASCAR', (50.0, -17.0), 'la', (-200, -78)), ('MAURITIUS', (57.6, -20.3), 'la', (34, -6)), ('SOUTH AFRICA', (22.2, -34.1), 'la', (0, 30))]
_rs = np.random.RandomState(7); _N = 260
_drift = None
def drift_tracks():
    global _drift
    if _drift is None:
        tr = []
        for i in range(_N):
            b = 136 + _rs.rand() * 18; p0 = ring(ARCS[6] + (_rs.rand() - 0.5) * 1.5, b, b, 1)[0]; tgt_lat = -34 + _rs.rand() * 30 + (8 if _rs.rand() < 0.3 else 0); tgt_lon = 30 + _rs.rand() * 32; wob = _rs.rand(3) * 6.28; sp = 0.55 + _rs.rand() * 0.6
            P = []
            for j in range(60):
                q = j / 59; lon = p0[0] + (tgt_lon - p0[0]) * q; arc = math.sin(math.pi * q); lat = p0[1] + (tgt_lat - p0[1]) * q + 7 * arc * (1 - 0.5 * q) + 1.6 * math.sin(q * 9 + wob[0]) + 0.9 * math.sin(q * 21 + wob[1]); lon += 1.3 * math.sin(q * 13 + wob[2])
                P.append((lon, lat))
            tr.append((P, sp))
        _drift = tr
    return _drift
def d_drift(im, d, t):   # how the currents carried the debris
    paste(im, M_DRIFT); m = M_DRIFT; title(d, t, 'CARRIED BY THE OCEAN', 'समंदर की धाराएँ मलबे को 4,000 किमी दूर ले गईं')
    for nm, p in [('AFRICA', (30, -8)), ('AUSTRALIA', (121, -25)), ('INDIA', (78.5, 19)), ('INDIAN OCEAN', (76, -6))]: at(d, m.xy(*p), nm, F(MD, 30), (150, 165, 175), seg(t, 0.4, 1.2), 'ma')
    P = ring(ARCS[6], 110, 160); path(d, m, P, seg(t, 0.8, 2.4), GOLD, 5); q = P[40]; label(d, (m.xy(*q)[0] + 24, m.xy(*q)[1]), '7TH ARC', F(BD, 30), GOLD, seg(t, 2.0, 2.8))
    ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); o = ImageDraw.Draw(ov); g = seg(t, 3.0, 15.0) if t < 15 else 1
    for P_, sp in drift_tracks():
        k = min(1, max(0, (t - 3.0) / 11.0 * sp * 1.25)); n = int(k * 59)
        if n < 1: continue
        pts = [m.xy(*p) for p in P_[max(0, n - 14):n + 1]]
        for j in range(1, len(pts)): o.line([pts[j - 1], pts[j]], fill=(110, 215, 235, int(30 + 150 * j / len(pts))), width=2)
        o.ellipse((pts[-1][0] - 3, pts[-1][1] - 3, pts[-1][0] + 3, pts[-1][1] + 3), fill=(220, 245, 255, 230))
    im.paste(ov, (0, 0), ov); d2 = ImageDraw.Draw(im)
    for i, (nm, p, an, off) in enumerate(FINDS):
        a = seg(t, 12.0 + i * 1.1, 12.8 + i * 1.1); xy = m.xy(*p); dot(d2, xy, 9, RED, a, 20); label(d2, (xy[0] + off[0], xy[1] + off[1]), nm, F(BD, 28 if i else 32), GOLD if i == 0 else WHITE, a)
    a = seg(t, 19.0, 19.8); label(d2, (1150, 300), '30+ PIECES FOUND · 3 CONFIRMED', F(BD, 34), WHITE, a)
    e0 = m.xy(*ring(ARCS[6], 147, 147, 1)[0]); e1 = m.xy(55.6, -20.9); a = seg(t, 15.5, 16.5)
    if a > 0.02: d2.line([e0, (e0[0] + (e1[0] - e0[0]) * a, e0[1] + (e1[1] - e0[1]) * a)], fill=(200, 205, 210), width=2); at(d2, ((e0[0] + e1[0]) / 2, (e0[1] + e1[1]) / 2 + 16), '≈ 4,000 KM', F(BD, 30), WHITE, seg(t, 16.3, 17.1), 'ma')

CARDS = {'route': (16, d_route), 'turn': (20, d_turn), 'ping': (22, d_ping), 'arcs': (30, d_arcs), 'search': (22, d_search), 'drift': (22, d_drift)}
if __name__ == '__main__':
    still = os.environ.get('STILL')
    for n in (sys.argv[1:] or list(CARDS)):
        dur, fn = CARDS[n]
        if still:
            for tt in [float(x) for x in still.split(',')]:
                tt = min(tt, dur - 0.6); im = bg(); fn(im, ImageDraw.Draw(im), tt); im.save(f'{OUT}/{n}_{tt:.0f}.png')
        else: render(n, dur, fn)
