# Krakatoa: join the cold open, the language demo and 17 chapters into the film, make the 720p copy, subtitles and the upload text.
# Usage: python3 kk_kit.py OUTDIR   (run from c/; needs out/kkcut/*.mp4 + .json)
import sys, os, json, subprocess, re
S = '/tmp/claude-0/s/574460277321/scratchpad'
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
SECS = ['kk0', 'kdub'] + [f'kk{i}' for i in range(1, 18)]   # 'dub' = the language-change demo after the cold open
NAMES = ['Cold open', None, 'On the Ring of Fire', 'The Sleeping Mountain', 'The First Knock', 'A Summer of Warnings', 'Sunday, 26 August', 'The Night of Terror',
         'The Morning Explosions', '10:02 - The Loudest Sound', 'Seven Times Around the World', 'The Giant Waves', 'Fire Across the Sea', 'Darkness at Noon',
         'The Island That Vanished', 'Counting the Cost', 'The Red Skies', 'The First Global News', 'The Child of Krakatoa']
L = json.load(open(f'{S}/doc/lines.json')); EN = json.load(open(f'{S}/kk/kk_en.json'))
info = {s: json.load(open(f'out/kkcut/{s}.json')) for s in SECS}
off = {}; t = 0.0
for s in SECS: off[s] = t; t += info[s]['LC']
TOTAL = t
M = f'{OUT}/Krakatoa-Documentary-in-Hindi-1080p.mp4'; M7 = f'{OUT}/Krakatoa-Documentary-in-Hindi-720p.mp4'
lst = f'{OUT}/list.txt'; open(lst, 'w').write(''.join(f"file '{os.path.abspath(f'out/kkcut/{s}.mp4')}'\n" for s in SECS))
title = 'Krakatoa 1883 (Hindi documentary)'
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
NUM = [('अठारह सौ तिरासी', '1883'), ('सत्ताईस अगस्त', '27 अगस्त'), ('दस बजकर दो मिनट', '10:02'), ('चार हज़ार आठ सौ किलोमीटर', '4,800 किलोमीटर'),
       ('छत्तीस हज़ार से ज़्यादा', '36,000 से ज़्यादा'), ('तीस मीटर', '30 मीटर'), ('आठ सौ मीटर', '800 मीटर'), ('सोलह सौ अस्सी', '1680'),
       ('दो सौ साल', '200 साल'), ('बीस मई', '20 मई'), ('एक सौ साठ किलोमीटर', '160 किलोमीटर'), ('सत्ताईस मई', '27 मई'), ('नब्बे लोगों', '90 लोगों'),
       ('ग्यारह अगस्त', '11 अगस्त'), ('चौदह मुँहों', '14 मुँहों'), ('छब्बीस अगस्त', '26 अगस्त'), ('पच्चीस किलोमीटर', '25 किलोमीटर'),
       ('पाँच बजकर तीस मिनट', '5:30'), ('छह बजकर चौवालीस मिनट', '6:44'), ('एक सौ सत्तर डेसिबल', '170 डेसिबल'), ('एक हज़ार किलोमीटर', '1,000 किलोमीटर'),
       ('अट्ठाईस लोग', '28 लोग'), ('एक सौ पैंसठ', '165'), ('चालीस किलोमीटर', '40 किलोमीटर'), ('एक हज़ार लोग', '1,000 लोग'), ('बीस घन किलोमीटर', '20 घन किलोमीटर'),
       ('अस्सी किलोमीटर', '80 किलोमीटर'), ('अट्ठाईस अगस्त', '28 अगस्त'), ('छत्तीस हज़ार, चार सौ सत्रह', '36,417'), ('एक लाख बीस हज़ार', '1,20,000'),
       ('उन्नीस सौ सत्ताईस', '1927'), ('बाईस दिसंबर, दो हज़ार अठारह', '22 दिसंबर, 2018'), ('चार सौ से ज़्यादा', '400 से ज़्यादा'), ('तीन किलोमीटर', '3 किलोमीटर'),
       ('नौ किलोमीटर', '9 किलोमीटर')]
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
open(f'{OUT}/Krakatoa-Subtitles-Hindi.srt', 'w').write(''.join(f'{k + 1}\n{ts(a)} --> {ts(b)}\n{x}\n\n' for k, (a, b, x) in enumerate(hi)))
open(f'{OUT}/Krakatoa-Subtitles-English.srt', 'w').write(''.join(f'{k + 1}\n{ts(a)} --> {ts(b)}\n{x}\n\n' for k, (a, b, x) in enumerate(en)))
mmss = lambda x: f'{int(x // 60)}:{int(x % 60):02d}'
chap[0] = (0.0, 'Cold open')
CH = '\n'.join(f'{mmss(o)} {n}' for o, n in chap)
json.dump(dict(total=TOTAL, chapters=chap), open(f'{OUT}/timing.json', 'w'))
print('TOTAL', round(TOTAL, 2)); print(CH)
