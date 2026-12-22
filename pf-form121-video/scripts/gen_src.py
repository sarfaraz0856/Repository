"""Build the Form 121 fill demo (1920x1080, 30 fps) from the official PDF + plan.py."""
import sys, subprocess, numpy as np, fitz
from PIL import Image, ImageDraw, ImageFont, ImageFilter
sys.path.insert(0, '/root/pf4'); from plan import *
OUT = sys.argv[1]; W, H = 1920, 1080
BGC = (74, 78, 84); PEN = (22, 50, 168)
KB = lambda s: ImageFont.truetype('/root/pf4/fonts/Kalam-700.ttf', s); KR = lambda s: ImageFont.truetype('/root/pf4/fonts/Kalam-400.ttf', s)
PF = lambda s, w='SemiBold': ImageFont.truetype(f'/root/pf/fonts/Poppins-{w}.ttf', s)
doc = fitz.open('/root/pf4/form/form121.pdf')
def page_img(i, w):
    pm = doc[i].get_pixmap(matrix=fitz.Matrix(w / 596.04, w / 596.04), alpha=False); return Image.frombytes('RGB', (pm.width, pm.height), pm.samples)
pages = [page_img(i, PW) for i in range(3)]
def stamp(im):   # faint SAMPLE watermark
    lay = Image.new('RGBA', im.size, (0, 0, 0, 0)); t = Image.new('RGBA', (1500, 330), (0, 0, 0, 0)); ImageDraw.Draw(t).text((20, 0), 'SAMPLE', font=PF(300, 'ExtraBold'), fill=(220, 40, 40, 26))
    t = t.rotate(32, expand=True, resample=Image.BICUBIC); lay.alpha_composite(t, ((im.width - t.width) // 2, (im.height - t.height) // 2)); o = im.convert('RGBA'); o.alpha_composite(lay); return o.convert('RGB')
DH = TM + 3 * PH + 2 * GAP + 700
def blank_doc(mark=True):
    d = Image.new('RGB', (W, DH), BGC); dr = ImageDraw.Draw(d)
    for i, p in enumerate(pages):
        y = TM + i * (PH + GAP); dr.rectangle([PX + 8, y + 10, PX + PW + 8, y + PH + 10], fill=(48, 51, 56)); d.paste(stamp(p) if (mark and i < 2) else p, (PX, y))
    return d
docim = blank_doc()
def fill_layer(fid, frac):
    """returns (box, RGBA image) for the fill drawn up to frac of its characters; plus pen tip position."""
    p, x0, y0, x1, y1, lines, sz, st = FILL[fid]; f = (KR if st == 's' else KB)(sz)
    bx = (int(X(x0)), int(Y(p, y0)) - 14, int(X(x1)) + 30, int(Y(p, y1)) + 14); im = Image.new('RGBA', (bx[2] - bx[0], bx[3] - bx[1]), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    tot = sum(len(l) for l in lines); n = int(round(tot * frac)); lh = sz * 1.0; th = lh * len(lines); yy = 14 + ((y1 - y0) * SC - th) / 2 - sz * 0.12; tip = None
    for l in lines:
        k = min(len(l), n); n -= k
        if k > 0:
            d.text((16, yy), l[:k], font=f, fill=PEN + (255,)); tip = (bx[0] + 16 + d.textlength(l[:k], font=f), bx[1] + yy + sz * 0.95)
        yy += lh
    return bx, im, tip
def apply_fill(fid):
    bx, im, _ = fill_layer(fid, 1.0); reg = docim.crop(bx).convert('RGBA'); reg.alpha_composite(im); docim.paste(reg.convert('RGB'), bx[:2])
def pen(fr, tip, sy):
    x, y = tip[0], tip[1] - sy; d = ImageDraw.Draw(fr)
    d.polygon([(x, y), (x + 9, y - 26), (x + 23, y - 19)], fill=(40, 40, 46)); d.polygon([(x + 9, y - 26), (x + 23, y - 19), (x + 96, y - 150), (x + 82, y - 157)], fill=(235, 190, 40)); d.polygon([(x + 82, y - 157), (x + 96, y - 150), (x + 104, y - 165), (x + 90, y - 172)], fill=(200, 60, 60))
ease = lambda u: 0 if u <= 0 else 1 if u >= 1 else u * u * (3 - 2 * u)
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '14', '-pix_fmt', 'yuv420p', '-g', '15', OUT], stdin=subprocess.PIPE)
nfr = [0]
def emit(im): ff.stdin.write(im.tobytes()); nfr[0] += 1
def view(sy): return docim.crop((0, int(sy), W, int(sy) + H))
def overview(filled):
    o = Image.new('RGB', (W, H), BGC); dr = ImageDraw.Draw(o); src = docim
    for i in range(3):
        y = TM + i * (PH + GAP); p = src.crop((PX, y, PX + PW, y + PH)).resize((OVW, int(OVW * PH / PW)), Image.LANCZOS)
        dr.rectangle([OVX[i] + 6, OVY + 8, OVX[i] + OVW + 6, OVY + p.height + 8], fill=(48, 51, 56)); o.paste(p, (OVX[i], OVY))
        lab = ['Page 1', 'Page 2', 'Page 3  (Notes)'][i]; f = PF(34); dr.text((OVX[i] + (OVW - dr.textlength(lab, font=f)) / 2, OVY + p.height + 26), lab, font=f, fill=(235, 238, 242))
    return o
# ---- opening segments (blank form) ----
sy_top = TM - 60
fr = view(sy_top)
for _ in range(int(5 * FPS)): emit(fr)
for i in range(int(8 * FPS)): emit(view(sy_top + 1500 * ease(i / (8 * FPS - 1))))
fr = overview(False)
for _ in range(int(5 * FPS)): emit(fr)
assert abs(nfr[0] / FPS - T0) < 1e-6
# ---- form lines ----
segs = seg_times(); cur = Y(*FORM[16]['at']) - H / 2
for n in sorted(FORM):
    a, b = segs[n]; d = D[n - 1]; nf = int(round((b + 0.2) * FPS)) - nfr[0]; sp = FORM[n]
    evs = [(0.0, 'scroll', sp['at'])] + list(sp['ev']); scr = None; act = None; done = set()
    for i in range(nf):
        t = i / FPS
        for k, e in enumerate(evs):
            if k in done or t < e[0] * d: continue
            done.add(k)
            if e[1] == 'scroll': scr = (t, cur, Y(*e[2]) - H / 2)
            else:
                if act: apply_fill(act[1])
                act = (t, e[2], e[3])
        if scr:
            u = (t - scr[0]) / 0.8; cur = scr[1] + (scr[2] - scr[1]) * ease(u)
            if u >= 1: cur = scr[2]; scr = None
        tip = None
        if act:
            u = (t - act[0]) / act[2]
            if u >= 1: apply_fill(act[1]); act = None; fr = view(cur)
            else:
                bx, im, tip = fill_layer(act[1], u); save = docim.crop(bx); reg = save.convert('RGBA'); reg.alpha_composite(im); docim.paste(reg.convert('RGB'), bx[:2]); fr = view(cur); docim.paste(save, bx[:2])
        else: fr = view(cur)
        if tip: pen(fr, tip, int(cur))
        emit(fr)
    if act: apply_fill(act[1])
fr = overview(True)
for _ in range(int(5 * FPS) + 15): emit(fr)
ff.stdin.close(); ff.wait(); print('frames', nfr[0], 'sec', nfr[0] / FPS); docim.save('/root/pf4/form/filled_doc.png')
