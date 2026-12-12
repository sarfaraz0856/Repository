# Pompeii: join the cold open and 14 chapters into the film, make the 720p copy, subtitles and the upload text.
# Usage: python3 pm_kit.py OUTDIR   (run from chernobyl/; needs out/pmcut/pm0..pm14.mp4 + .json)
import sys, os, json, subprocess, re
S = '/tmp/claude-0/s/574460277321/scratchpad'
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
SECS = ['pm0', 'dub'] + [f'pm{i}' for i in range(1, 15)]   # 'dub' = the language-change demo after the cold open
NAMES = ['Cold open', None, 'A Roman City', 'Daily Life', 'The Mountain', 'The Warnings', 'The Eruption', 'Stones from the Sky', 'Pliny the Elder', 'The Night',
         'Herculaneum', 'The Last Morning', 'The Buried City', 'The Discovery', 'The Plaster Casts', 'Vesuvius Today']
L = json.load(open(f'{S}/doc/lines.json')); EN = json.load(open('pm_en.json'))
info = {s: json.load(open(f'out/pmcut/{s}.json')) for s in SECS}
off = {}; t = 0.0
for s in SECS: off[s] = t; t += info[s]['LC']
TOTAL = t
M = f'{OUT}/Pompeii-Documentary-in-Hindi-1080p.mp4'; M7 = f'{OUT}/Pompeii-Documentary-in-Hindi-720p.mp4'
lst = f'{OUT}/list.txt'; open(lst, 'w').write(''.join(f"file '{os.path.abspath(f'out/pmcut/{s}.mp4')}'\n" for s in SECS))
title = 'Pompeii 79 AD (Hindi documentary)'
subprocess.run(['ffmpeg', '-v', 'warning', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-map', '0:v', '-map', '0:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
                '-ar', '48000', '-movflags', '+faststart', '-metadata', f'title={title}', M], check=True)
os.remove(lst)
for p in (1, 2):
    c = ['nice', 'ffmpeg', '-v', 'warning', '-y', '-i', M, '-vf', 'scale=1280:720:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-b:v', '1500k',
         '-maxrate', '3M', '-bufsize', '6M', '-pass', str(p), '-passlogfile', f'{OUT}/p720', '-profile:v', 'high']
    c += (['-an', '-f', 'mp4', '/dev/null'] if p == 1 else ['-c:a', 'aac', '-b:a', '128k', '-ar', '48000', '-movflags', '+faststart', '-metadata', f'title={title}', M7])
    subprocess.run(c, check=True)
for f in os.listdir(OUT):
    if f.startswith('p720'): os.remove(f'{OUT}/{f}')
def ts(x):
    x = max(0, x); return f'{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round((x % 1) * 1000)) % 1000:03d}'
NUM = [('लगभग दो हज़ार साल', 'लगभग 2,000 साल'), ('दस से बारह हज़ार', '10 से 12 हज़ार'), ('तीस से ज़्यादा', '30 से ज़्यादा'), ('लगभग बीस हज़ार', 'लगभग 20,000'),
       ('लगभग दस किलोमीटर', 'लगभग 10 किलोमीटर'), ('सन बासठ', 'सन 62'), ('सन उन्यासी', 'सन 79'), ('चौबीस अगस्त', '24 अगस्त'), ('लगभग एक बजे', 'लगभग 1 बजे'),
       ('लगभग तीस किलोमीटर', 'लगभग 30 किलोमीटर'), ('लगभग पंद्रह सेंटीमीटर', 'लगभग 15 सेंटीमीटर'), ('पाँच सौ डिग्री', '500 डिग्री'), ('उन्नीस सौ अस्सी', '1980'),
       ('लगभग तीन सौ कंकाल', 'लगभग 300 कंकाल'), ('लगभग साढ़े छह बजे', 'लगभग 6:30 बजे'), ('लगभग ग्यारह सौ', 'लगभग 1,100'), ('चार से छह मीटर', '4 से 6 मीटर'),
       ('लगभग सत्रह सौ सालों', 'लगभग 1,700 सालों'), ('सत्रह सौ अड़तीस', '1738'), ('सत्रह सौ अड़तालीस', '1748'), ('सत्रह सौ तिरसठ', '1763'), ('अठारह सौ तिरसठ', '1863'),
       ('सत्रह साल', '17 साल'), ('तेरह लोग', '13 लोग'), ('उन्नीस सौ चौवालीस', '1944'), ('लगभग सात लाख', 'लगभग 7 लाख'), ('लगभग चालीस लाख', 'लगभग 40 लाख'), ('सोलहवीं सदी', '16वीं सदी')]
hi = []; en = []; chap = []
for s, name in zip(SECS, NAMES):
    o = off[s]; st = info[s]['starts']; du = info[s]['dur']
    if name: chap.append((o, name))
    for i, (t0, txt) in enumerate(L[s]):
        for a, b in NUM: txt = txt.replace(a, b)
        ph = [p.strip() for p in txt.split('|')]; tot = sum(len(p) for p in ph); tt = o + st[i] + 0.05
        groups = []; cur = ''
        for p in ph:
            if cur and len(cur) + len(p) > 46: groups.append(cur); cur = p
            else: cur = (cur + ' ' + p).strip()
        groups.append(cur)
        for g in groups:
            d = du[i] * len(g) / max(1, tot); hi.append([tt, tt + d + 0.2, g]); tt += d
        e = EN[s][i]; parts = [e] if len(e) <= 84 else [x.strip() for x in re.split(r'(?<=[.,]) (?=[A-Z\"])', e, 1)]
        tt = o + st[i] + 0.05; tl = sum(len(p) for p in parts)
        for p in parts: d = du[i] * len(p) / tl; en.append([tt, tt + d + 0.2, p]); tt += d
for cues in (hi, en):
    for k in range(len(cues) - 1): cues[k][1] = min(cues[k][1], cues[k + 1][0] - 0.02)
open(f'{OUT}/Pompeii-Subtitles-Hindi.srt', 'w').write(''.join(f'{k + 1}\n{ts(a)} --> {ts(b)}\n{x}\n\n' for k, (a, b, x) in enumerate(hi)))
open(f'{OUT}/Pompeii-Subtitles-English.srt', 'w').write(''.join(f'{k + 1}\n{ts(a)} --> {ts(b)}\n{x}\n\n' for k, (a, b, x) in enumerate(en)))
mmss = lambda x: f'{int(x // 60)}:{int(x % 60):02d}'
chap[0] = (0.0, 'Cold open')
CH = '\n'.join(f'{mmss(o)} {n}' for o, n in chap)
json.dump(dict(total=TOTAL, chapters=chap), open(f'{OUT}/timing.json', 'w'))
print('TOTAL', round(TOTAL, 2)); print(CH)
