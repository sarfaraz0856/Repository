"""PF A to Z: employee part = real portal footage + English lower-third; employer part = English cards (voice lines reused from pf6).
usage: rec7.py build  (make vf/ ordered lines)   |  rec7.py sheet  |  rec7.py render"""
import json, subprocess, os, sys, shutil
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, '/root/pf7'); from data7 import X
SRC = '/root/pf5/adv/PF_Advance_Video_Kit/PF_Advance_Online_Apply_FINAL.mp4'; FD = '/root/pf5/fonts/'
def F(w, s): return ImageFont.truetype(f'{FD}Poppins-{w}.ttf', s)
def ts(s): m, x = s.split(':'); return int(m) * 60 + float(x)
NAVY = (10, 22, 40); COL = {'T': (13, 140, 134), 'Y': (255, 196, 0), 'R': (226, 54, 54), 'G': (30, 170, 90), None: (13, 140, 134)}; W = (255, 255, 255)
NM = 51                                   # employee lines before the employer block
EMP = [3, 4, 5, 6, 7, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37]   # pf6 line numbers (1-based)
SEQ = [('m', i) for i in range(NM)] + [('m', 59)] + [('e', k) for k in EMP] + [('m', i) for i in range(NM, 59)]   # ('m', 59) = bridge line (60th line of script)
BR = ('0:48', '0:52', 'EMPLOYER SIDE', 'Y', 'Now the EMPLOYER side of PF', 'For HR, Accounts and Payroll teams')
def fit(d, t, w, s, mx):
    while s > 20 and d.textlength(t, font=F(w, s)) > mx: s -= 2
    return F(w, s)
def overlay(x, path):
    a, b, tag, ck, main, sub = x; col = COL[ck]; im = Image.new('RGBA', (1920, 1080), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    if tag == 'OUTRO':
        d.rectangle([0, 0, 1920, 1080], fill=NAVY + (215,)); d.text((960, 470), main, font=F(900, 110), fill=COL['Y'], anchor='mm'); d.text((960, 620), sub, font=F(800, 84), fill=W, anchor='mm'); d.text((960, 740), 'Thank you!', font=F(600, 50), fill=(150, 230, 220), anchor='mm')
    elif main:
        h = 190 if sub else 140; y0 = 1080 - h - 34
        d.rounded_rectangle([40, y0, 1880, 1080 - 34], 26, fill=NAVY + (240,)); d.rounded_rectangle([40, y0, 56, 1080 - 34], 8, fill=col + (255,))
        tw = d.textlength(tag, font=F(800, 24)) + 36; d.rounded_rectangle([84, y0 - 22, 84 + tw, y0 + 24], 23, fill=col + (255,)); d.text((84 + tw / 2, y0 + 1), tag, font=F(800, 24), fill=NAVY if ck == 'Y' else W, anchor='mm')
        d.text((88, y0 + (70 if sub else 78)), main, font=fit(d, main, 800, 50, 1740), fill=W, anchor='lm')
        if sub: d.text((88, y0 + 136), sub, font=fit(d, sub, 600, 34, 1740), fill=(255, 214, 80), anchor='lm')
    im.save(path)
def item(k):
    kind, i = SEQ[k]
    if kind == 'm': return X[i][1:] if i < 59 else BR
    return None
def seg(k, dur, acc, tot):
    kind, i = SEQ[k]; n = round(dur * 30); out = f'/root/pf7/rec/s{k:03d}.mp4'; bar = f"drawbox=x=0:y=1072:w={max(2, int(1920 * (acc + dur) / tot))}:h=8:color=0x0D8C86:t=fill"
    enc = ['-frames:v', str(n), '-an', '-r', '30', '-c:v', 'libx264', '-crf', '21', '-preset', 'medium', '-pix_fmt', 'yuv420p', out]
    if kind == 'm':
        x = item(k); a, b = ts(x[0]), ts(x[1]); f = min(2.5, max(1.0, dur / (b - a))); ov = f'/root/pf7/rec/ov{k:03d}.png'; overlay(x, ov)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a), '-t', str(b - a), '-i', SRC, '-loop', '1', '-i', ov, '-filter_complex',
            f'[0:v]setpts={f}*PTS,fps=30,scale=2170:1220:flags=lanczos,crop=1920:1080:125:140,tpad=stop_mode=clone:stop_duration=40[v];[v][1:v]overlay=shortest=0,{bar}[o]', '-map', '[o]'] + enc, check=True)
    else:
        png = f'/root/pf7/rec/c{k:03d}.png'; CARDS.card(i - 1).save(png)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-framerate', '30', '-i', png, '-vf', f'fade=in:0:8,{bar}'] + enc, check=True)
mode = sys.argv[1]
if mode == 'build':
    os.makedirs('/root/pf7/vf', exist_ok=True)
    for k, (kind, i) in enumerate(SEQ):
        shutil.copy(f'/root/pf7/v/line_{i + 1:03d}.wav' if kind == 'm' else f'/root/pf6/v/line_{i:03d}.wav', f'/root/pf7/vf/line_{k + 1:03d}.wav')
    hard = [k for k in range(1, len(SEQ)) if (SEQ[k][0] != SEQ[k - 1][0]) or (SEQ[k][0] == 'm' and item(k)[2] != item(k - 1)[2])]
    json.dump(hard, open('/root/pf7/hard.json', 'w')); print(len(SEQ), 'lines', hard)
else:
    sys.argv = sys.argv[:1] + ['noop']; import importlib.util
    sp = importlib.util.spec_from_file_location('cards6', '/root/pf6/cards6x.py'); CARDS = importlib.util.module_from_spec(sp); sp.loader.exec_module(CARDS)
    D = json.load(open('/root/pf7/durs.json' if mode == 'render' else '/root/pf7/durs_est.json')); tot = sum(D); acc = 0
    ids = [int(v) for v in sys.argv[2].split(',')] if len(sys.argv) > 2 and mode != 'render' else range(len(SEQ))
    for k in range(len(SEQ)):
        if k in ids: seg(k, D[k] if mode == 'render' else 3.0, acc, tot); print(k, flush=True)
        acc += D[k]
    if mode == 'render':
        open('/root/pf7/rec/list.txt', 'w').write(''.join(f"file 's{k:03d}.mp4'\n" for k in range(len(SEQ))))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', '/root/pf7/rec/list.txt', '-c', 'copy', '/root/pf7/video.mp4'], check=True); print('RENDERDONE')
