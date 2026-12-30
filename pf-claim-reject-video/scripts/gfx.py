"""Drawing helpers for the card-style explainer video (1920x1080, drawn at 2x and downsampled)."""
import numpy as np
from PIL import Image, ImageDraw, ImageFont
S = 2; W, H = 1920, 1080
FD = '/root/pf5/fonts/'
NAVY = (9, 27, 46); TEAL = (14, 140, 134); TEAL_D = (8, 92, 90); YEL = (255, 196, 0); RED = (229, 57, 53); GRN = (30, 170, 80)
WHITE = (255, 255, 255); INK = (22, 34, 48); GREY = (120, 134, 148); PALE = (190, 232, 228); SOFT = (236, 244, 246)
_fc = {}
def F(w, size, fam='Poppins'):
    k = (fam, w, round(size * S))
    if k not in _fc: _fc[k] = ImageFont.truetype(f'{FD}{fam}-{w}.ttf', k[2])
    return _fc[k]
def tw(t, w, size, fam='Poppins'): return F(w, size, fam).getlength(t) / S
def wrap(t, w, size, maxw, fam='Poppins'):
    out = []; cur = ''
    for word in t.split(' '):
        nxt = (cur + ' ' + word).strip()
        if cur and tw(nxt, w, size, fam) > maxw: out.append(cur); cur = word
        else: cur = nxt
    if cur: out.append(cur)
    return out
def fit(t, w, size, maxw, maxlines=1, smin=30, fam='Poppins'):
    while size > smin:
        ls = wrap(t, w, size, maxw, fam)
        if len(ls) <= maxlines: return size, ls
        size -= 2
    return size, wrap(t, w, size, maxw, fam)

def make_base():
    y = np.linspace(0, 1, H * S)[:, None]; x = np.linspace(0, 1, W * S)[None, :]
    top = np.array([8, 22, 42], np.float32); bot = np.array([9, 70, 76], np.float32)
    g = top[None, None, :] * (1 - y[..., None]) + bot[None, None, :] * y[..., None]
    g = np.repeat(g, W * S, axis=1)
    for cx, cy, r, col, a in [(0.88, 0.12, 0.42, (20, 150, 140), 0.22), (0.05, 0.95, 0.5, (16, 110, 130), 0.25), (0.5, 0.5, 0.75, (12, 60, 80), 0.18)]:
        dd = np.sqrt(((x - cx) * W / H) ** 2 + (y - cy) ** 2) / r; m = np.clip(1 - dd, 0, 1) ** 2 * a
        g = g * (1 - m[..., None]) + np.array(col, np.float32)[None, None, :] * m[..., None]
    im = Image.fromarray(g.clip(0, 255).astype(np.uint8))
    d = ImageDraw.Draw(im, 'RGBA')
    for k in range(-20, 60):      # faint diagonal lines
        x0 = k * 90 * S; d.line([(x0, 0), (x0 + H * S * 0.6, H * S)], fill=(255, 255, 255, 5), width=2 * S)
    return im

class C:
    """canvas; all coordinates in 1x pixels"""
    def __init__(s, im): s.im = im.copy(); s.d = ImageDraw.Draw(s.im, 'RGBA')
    def rr(s, box, r, fill, outline=None, width=0):
        s.d.rounded_rectangle([v * S for v in box], r * S, fill=fill, outline=outline, width=int(width * S))
    def shadow(s, box, r, a=60, off=10):
        for k, al in ((off + 8, a // 4), (off + 4, a // 3), (off, a // 2)):
            s.d.rounded_rectangle([(box[0] - 4 + k * 0.2) * S, (box[1] + k * 0.6) * S, (box[2] + 4 - k * 0.2) * S, (box[3] + k) * S], r * S, fill=(0, 0, 0, al))
    def card(s, box, r=28, fill=WHITE, stripe=None, a=60):
        s.shadow(box, r, a); s.rr(box, r, fill)
        if stripe:
            s.d.rounded_rectangle([box[0] * S, box[1] * S, (box[0] + 40) * S, box[3] * S], r * S, fill=stripe)
            s.d.rectangle([(box[0] + 16) * S, box[1] * S, (box[0] + 42) * S, box[3] * S], fill=fill)
    def tx(s, xy, t, w=700, size=48, fill=WHITE, anchor='la', fam='Poppins', stroke=0, sfill=None):
        s.d.text((xy[0] * S, xy[1] * S), t, font=F(w, size, fam), fill=fill, anchor=anchor, stroke_width=int(stroke * S), stroke_fill=sfill)
    def lines(s, xy, ls, w=600, size=46, fill=INK, lh=1.28, anchor='la'):
        for i, l in enumerate(ls): s.tx((xy[0], xy[1] + i * size * lh), l, w, size, fill, anchor)
    def circle(s, cx, cy, r, fill, outline=None, width=0):
        s.d.ellipse([(cx - r) * S, (cy - r) * S, (cx + r) * S, (cy + r) * S], fill=fill, outline=outline, width=int(width * S))
    def cross(s, cx, cy, r, bg=RED):
        s.circle(cx, cy, r, bg); k = r * 0.42; wd = int(r * 0.26 * S)
        s.d.line([(cx - k) * S, (cy - k) * S, (cx + k) * S, (cy + k) * S], fill=WHITE, width=wd)
        s.d.line([(cx - k) * S, (cy + k) * S, (cx + k) * S, (cy - k) * S], fill=WHITE, width=wd)
        for px, py in ((cx - k, cy - k), (cx + k, cy + k), (cx - k, cy + k), (cx + k, cy - k)): s.circle(px, py, r * 0.13, WHITE)
    def tick(s, cx, cy, r, bg=GRN):
        s.circle(cx, cy, r, bg); wd = int(r * 0.26 * S)
        pts = [((cx - r * 0.46) * S, (cy + r * 0.02) * S), ((cx - r * 0.12) * S, (cy + r * 0.36) * S), ((cx + r * 0.48) * S, (cy - r * 0.32) * S)]
        s.d.line(pts, fill=WHITE, width=wd, joint='curve')
        for px, py in pts: s.d.ellipse([px - wd / 2, py - wd / 2, px + wd / 2, py + wd / 2], fill=WHITE)
    def arrow(s, x, cy, ln=34, col=YEL, wd=6):
        s.d.line([x * S, cy * S, (x + ln) * S, cy * S], fill=col, width=int(wd * S))
        s.d.polygon([((x + ln + 12) * S, cy * S), ((x + ln - 6) * S, (cy - 13) * S), ((x + ln - 6) * S, (cy + 13) * S)], fill=col)
        return x + ln + 12
    def chips(s, x, y, items, size=38, h=66, fill=NAVY, tcol=WHITE, gap=18, center=None):
        """row of pills joined by arrows; returns right edge. center=(x0,x1) centres the row."""
        ws = [tw(t, 700, size) + 56 for t in items]; total = sum(ws) + (len(items) - 1) * (gap * 2 + 46)
        if center: x = (center[0] + center[1]) / 2 - total / 2
        for i, (t, wd) in enumerate(zip(items, ws)):
            s.rr((x, y, x + wd, y + h), h / 2, fill); s.tx((x + wd / 2, y + h / 2), t, 700, size, tcol, 'mm'); x += wd
            if i < len(items) - 1: x = s.arrow(x + gap, y + h / 2) + gap
        return x
    def pill(s, cx, y, t, size=40, h=72, fill=YEL, tcol=NAVY, w=800, padx=40):
        wd = tw(t, w, size) + padx * 2; s.shadow((cx - wd / 2, y, cx + wd / 2, y + h), h / 2, 50, 6)
        s.rr((cx - wd / 2, y, cx + wd / 2, y + h), h / 2, fill); s.tx((cx, y + h / 2), t, w, size, tcol, 'mm')
    def img(s): return s.im.resize((W, H), Image.LANCZOS)
