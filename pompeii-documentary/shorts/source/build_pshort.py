# Pompeii YouTube Short (from the Titanic build_tshort.py; shots read from the rendered chunks) (1080x1920): clips from the film cropped to 9:16, a new Hindi hook narration in the
# narrator's cloned voice, big Hindi subtitles, a title on top, a new score. Run from scratchpad/short.
import json, subprocess, os, sys
CFG = json.load(open(sys.argv[1])); SEC = CFG['sec']
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy.io import wavfile
S = "/tmp/claude-0/s/574460277321/scratchpad"
import glob
TQ = f'{S}/c/out/pq'
DURS = dict(PA5=10, PA1=16, PA2=16, PA3=16, PB1=16, PB2=14, PB3=14, PB4=14, PB5=16, PC1=16, PC2=14, PC3=14, PC4=12, PD1=16, PD2=16, PD3=16, PD4=16, PD5=16, PD7=16, PD8=14, PE1=16, PE2=14, PE3=16, PE4=16, PF1=16, PF2=16, PF3=14, PG1=16, PG2=16, PH1=14, PH2=16, PH3=12, PH4=16, PI1=14, PI2=16, PI3=12, PJ1=16, PJ2=16, PJ3=16, PJ4=16)
def CHF(s):
    fs = sorted(f for f in glob.glob(f'{TQ}/{s}_*.mov') if '.raw.' not in f); p = f'{TQ}/{s}.short.txt'
    open(p, 'w').write(''.join(f"file '{f}'\n" for f in fs)); return p
DOC = f'{S}/doc'; W = CFG['work']; os.makedirs(W, exist_ok=True); GAP = 0.3; T0 = 0.2; TAIL = 1.6
HI = '/usr/share/fonts/truetype/freefont/FreeSansBold.ttf'; IN = '/usr/share/fonts/opentype/inter/'
lines = json.load(open(f'{DOC}/lines.json'))[SEC]
dur = [len(wavfile.read(f'{DOC}/G_{SEC}_{i}.wav')[1]) / 48000 for i in range(len(lines))]
starts = []; s = T0
for d in dur: starts.append(round(s, 3)); s += d + GAP
TOTAL = round(starts[-1] + dur[-1] + TAIL, 2)
# narration placement for mix.py
L = json.load(open(f'{DOC}/lines.json')); L[SEC] = [[starts[i], lines[i][1]] for i in range(len(lines))]; json.dump(L, open(f'{DOC}/lines.json', 'w'), ensure_ascii=False, indent=0)
# shots per line: (film time at 1x, crop centre 0..1, share of the line)
SHOTS = CFG['shots']
segs = []; cuts = []
for i, shots in enumerate(SHOTS):
    a = 0 if i == 0 else starts[i] - 0.15
    b = (starts[i + 1] - 0.15) if i + 1 < len(SHOTS) else TOTAL
    t = a
    for j, (ch, ft, cx, share) in enumerate(shots):
        d = (b - a) * share if j < len(shots) - 1 else b - t
        if ft + d > DURS[ch] - 0.1: ft = max(0, DURS[ch] - 0.1 - d)
        segs.append((ch, ft, cx, round(d, 3))); cuts.append(round(t, 3)); t += d
cmd = ['ffmpeg', '-nostdin', '-v', 'error', '-y']
fc = []
for k, (ch, ft, cx, d) in enumerate(segs):
    src, st = CHF(ch), ft
    cmd += ['-f', 'concat', '-safe', '0', '-i', src]   # trimmed in the filter: input -ss/-t truncate concat inputs
    x = min(max(cx * 1920 - 303.75, 0), 1920 - 607.5)
    # a slow push-in on every shot
    fc.append(f'[{k}:v]trim=start={st:.3f}:duration={d + 0.05:.3f},setpts=PTS-STARTPTS,crop=608:1080:{x:.0f}:0,scale=1188:2112:flags=lanczos,crop=1080:1920:(iw-ow)/2+0*t:(ih-oh)/2,'
              f"scale=w='1080*(1+0.035*t/{d:.2f})':h=-1:eval=frame:flags=bicubic,crop=1080:1920,setsar=1,fps=24,trim=0:{d:.3f},setpts=PTS-STARTPTS[v{k}]")
fc.append(''.join(f'[v{k}]' for k in range(len(segs))) + f'concat=n={len(segs)}:v=1:a=0[base]')
# ---- overlays: gradients + title, subtitles, end card
def font(p, s): return ImageFont.truetype(p, s)
def stroke_text(d, xy, txt, f, fill, sw=7, anchor='ma'): d.text(xy, txt, font=f, fill=fill, anchor=anchor, stroke_width=sw, stroke_fill=(0, 0, 0))
g = Image.new('RGBA', (1080, 1920), (0, 0, 0, 0)); px = g.load()
for y in range(1920):
    a = 0
    if y < 430: a = int(200 * (1 - y / 430) ** 1.3)
    if y > 1150: a = max(a, int(min(1, (y - 1150) / 260) ** 1.2 * 175))
    for x in range(1080): px[x, y] = (0, 0, 0, a)
d = ImageDraw.Draw(g)
fs = 92
while ImageDraw.Draw(g).textlength(CFG['title'], font=font(IN + 'Inter-Black.otf', fs)) > 990: fs -= 4
stroke_text(d, (540, 150 + (92 - fs) // 2), CFG['title'], font(IN + 'Inter-Black.otf', fs), (255, 214, 0), 8)
stroke_text(d, (540, 268), CFG['sub'], font(HI, 64), (255, 255, 255), 6)
g.save(f'{W}/grad.png')
subs = []
for i, (t0, txt) in enumerate(L[SEC]):
    ph = [p.strip() for p in txt.split('|')]; tot = sum(len(p) for p in ph); t = t0
    for j, p in enumerate(ph):
        dd = dur[i] * len(p) / tot; end = t + dd + (GAP if j == len(ph) - 1 else 0.05)
        im = Image.new('RGBA', (1080, 1920), (0, 0, 0, 0)); dr = ImageDraw.Draw(im); f = font(HI, 76)
        words = p.split(); rows = ['']
        for w_ in words:
            test = (rows[-1] + ' ' + w_).strip()
            if dr.textlength(test, font=f) > 930 and rows[-1]: rows.append(w_)
            else: rows[-1] = test
        col = (255, 214, 0) if (i == 0 and j == 0) or i == len(L[SEC]) - 1 else (255, 255, 255)
        y0 = 1290 - (len(rows) - 1) * 50
        for r_, row in enumerate(rows): stroke_text(dr, (540, y0 + r_ * 100), row, f, col, 8)
        fn = f'{W}/sub_{i}_{j}.png'; im.save(fn); subs.append((fn, round(t - 0.05, 3), round(min(end, TOTAL), 3))); t += dd + 0.2
# name cards (channel notes: bold name of what is shown + a short detail)
cards = []
for k_, (nm, det) in sorted((int(a), b) for a, b in CFG.get('cards', {}).items()):
    im = Image.new('RGBA', (1080, 1920), (0, 0, 0, 0)); dr = ImageDraw.Draw(im)
    fsz = 84
    while dr.textlength(nm, font=font(IN + 'Inter-Black.otf', fsz)) > 940: fsz -= 4
    fn_ = font(IN + 'Inter-Black.otf', fsz); fd = font(HI, 52)
    w1 = dr.textlength(nm, font=fn_); w2 = dr.textlength(det, font=fd); bw = max(w1, w2) + 70
    dr.rounded_rectangle((540 - bw / 2, 372, 540 + bw / 2, 372 + fsz + 98), 18, fill=(0, 0, 0, 150))
    dr.rectangle((540 - bw / 2, 372, 540 + bw / 2, 380), fill=(214, 30, 30, 255))
    dr.text((540, 396), nm, font=fn_, fill=(255, 214, 0), anchor='ma')
    dr.text((540, 396 + fsz + 12), det, font=fd, fill=(255, 255, 255), anchor='ma')
    a_ = max(0, starts[k_] - 0.1); b_ = (starts[k_ + 1] - 0.2) if k_ + 1 < len(starts) else TOTAL - 5.2
    fn = f'{W}/card_{k_}.png'; im.save(fn); cards.append((fn, round(a_, 3), round(b_, 3)))
# end card: a red SUBSCRIBE button
im = Image.new('RGBA', (1080, 1920), (0, 0, 0, 0)); dr = ImageDraw.Draw(im); f = font(IN + 'Inter-Black.otf', 58)
if CFG.get('link'):
    f2 = font(HI, 64); dr.rounded_rectangle((150, 860, 930, 1060), 26, fill=(220, 20, 20, 255))
    dr.text((540, 912), 'पूरी वीडियो देखें', font=f2, fill='white', anchor='mm'); dr.text((540, 1004), '▼  नीचे लिंक पर क्लिक करें  ▼', font=font(HI, 46), fill=(255, 235, 120), anchor='mm')
else:
    dr.rounded_rectangle((300, 900, 780, 1020), 22, fill=(220, 20, 20, 255)); dr.text((540, 960), 'SUBSCRIBE', font=f, fill='white', anchor='mm')
im.save(f'{W}/sub_end.png'); END0 = round(TOTAL - (5.0 if CFG.get('link') else 2.6), 2)
subs = [(fn, a_, min(b_, subs[k + 1][1] - 0.02) if k + 1 < len(subs) else b_) for k, (fn, a_, b_) in enumerate(subs)]
n0 = len(segs)
cmd += ['-loop', '1', '-t', str(TOTAL), '-i', f'{W}/grad.png']
SUBS_ON = not CFG.get('nosubs')
for fn, a, b in (subs if SUBS_ON else []): cmd += ['-loop', '1', '-t', str(TOTAL), '-i', fn]
for fn, a, b in cards: cmd += ['-loop', '1', '-t', str(TOTAL), '-i', fn]
cmd += ['-loop', '1', '-t', str(TOTAL), '-i', f'{W}/sub_end.png']
fc.append(f'[base][{n0}:v]overlay=0:0[o0]')
last = 'o0'
for k, (fn, a, b) in enumerate(subs if SUBS_ON else []):
    fc.append(f"[{n0 + 1 + k}:v]fade=t=in:st={a}:d=0.08:alpha=1[s{k}];[{last}][s{k}]overlay=0:0:enable='between(t,{a},{b})'[o{k + 1}]"); last = f'o{k + 1}'
kc = n0 + 1 + (len(subs) if SUBS_ON else 0)
for k, (fn, a, b) in enumerate(cards):
    fc.append(f"[{kc + k}:v]fade=t=in:st={a}:d=0.2:alpha=1,fade=t=out:st={b - 0.2}:d=0.2:alpha=1[c{k}];[{last}][c{k}]overlay=0:0:enable='between(t,{a},{b})'[q{k}]"); last = f'q{k}'
ke = kc + len(cards)
fc.append(f"[{ke}:v]fade=t=in:st={END0}:d=0.25:alpha=1[se];[{last}][se]overlay=0:0:enable='gte(t,{END0})',fade=t=out:st={TOTAL - 0.4}:d=0.4,format=yuv420p[vout]")
cmd += ['-i', f'{W}/mix.wav', '-filter_complex', ';'.join(fc), '-map', '[vout]', '-map', f'{ke + 1}:a', '-t', str(TOTAL),
        '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-r', '24',
        '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709',
        '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', CFG['out']]
def ts(x):
    x = max(0, x); h = int(x // 3600); m = int(x % 3600 // 60); sec = x % 60
    return f'{h:02d}:{m:02d}:{int(sec):02d},{int(round((sec - int(sec)) * 1000)) % 1000:03d}'
OFF = 0.1
hp = []; t_ph = []
for i, (t0, txt) in enumerate(L[SEC]):
    ph = [p.strip() for p in txt.split('|')]; tot = sum(len(p) for p in ph); t = t0 + OFF
    for j, p in enumerate(ph):
        dd = dur[i] * len(p) / tot; hp.append((t, t + dd + (0.25 if j == len(ph) - 1 else 0.15), p)); t += dd + 0.2
open(f"{W}/hi.srt", 'w').write(''.join(f'{k + 1}\n{ts(a)} --> {ts(min(b, TOTAL))}\n{p}\n\n' for k, (a, b, p) in enumerate(hp)))
if CFG.get('en'):
    open(f"{W}/en.srt", 'w').write(''.join(f'{i + 1}\n{ts(L[SEC][i][0] + OFF)} --> {ts(min(L[SEC][i][0] + OFF + dur[i] + 0.25, TOTAL))}\n{e}\n\n' for i, e in enumerate(CFG['en'])))
json.dump({'TOTAL': TOTAL, 'starts': starts, 'cuts': cuts, 'boom': 0.55}, open(f'{W}/timeline.json', 'w'))
json.dump(cmd, open(f'{W}/cmd.json', 'w'))
print('TOTAL', TOTAL, 'segments', len(segs), 'subs', len(subs)); print('starts', starts)
