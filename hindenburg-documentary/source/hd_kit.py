# Hindenburg: join the cold open and 15 chapters into the film, make the 720p copy, subtitles and the upload text.
# Usage: python3 ti_kit.py OUTDIR   (run from chernobyl/; needs out/hdcut/ti0..ti15.mp4 + .json)
import sys, os, json, subprocess, re
S = '/tmp/claude-0/-home-user-Repository/b4b3560f-6a95-5352-8f12-41136e99024b/scratchpad'
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
SECS = [f'hd{i}' for i in range(15)]
NAMES = ['Cold open', "Count Zeppelin's Dream", 'The Giant of the Sky', 'The Gas', 'A Hotel in the Sky', 'The Mark on the Tail', 'Across the Atlantic',
         'The Last Voyage', 'The Delay', 'The Storm', '34 Seconds', 'The Escape', '"Oh, the Humanity"', 'Why Did It Burn?', 'The End of an Era']
L = json.load(open(f'{S}/doc/lines.json')); EN = json.load(open('hd_en.json'))
info = {s: json.load(open(f'out/hdcut/{s}.json')) for s in SECS}
off = {}; t = 0.0
for s in SECS: off[s] = t; t += info[s]['LC']
TOTAL = t
M = f'{OUT}/Hindenburg-Documentary-in-Hindi-1080p.mp4'; M7 = f'{OUT}/Hindenburg-Documentary-in-Hindi-720p.mp4'
lst = f'{OUT}/list.txt'; open(lst, 'w').write(''.join(f"file '{os.path.abspath(f'out/hdcut/{s}.mp4')}'\n" for s in SECS))
title = 'Hindenburg 1937 (Hindi documentary)'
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
NUM = [('छह मई, उन्नीस सौ सैंतीस', '6 मई, 1937'), ('सात बजकर पच्चीस मिनट', '7:25'), ('सात बजकर इक्कीस मिनट', '7:21'), ('चौंतीस सेकंड', '34 सेकंड'),
       ('सन उन्नीस सौ में', 'सन 1900 में'), ('उन्नीस सौ उनतीस', '1929'), ('दो सौ पैंतालीस मीटर', '245 मीटर'), ('दो लाख घन मीटर', '2 लाख घन मीटर'),
       ('एक सौ तीस किलोमीटर', '130 किलोमीटर'), ('चार मार्च, उन्नीस सौ छत्तीस', '4 मार्च, 1936'), ('उन्नीस सौ छत्तीस', '1936'), ('चार सौ डॉलर', '400 डॉलर'),
       ('तीन मई, उन्नीस सौ सैंतीस', '3 मई, 1937'), ('छत्तीस यात्री', '36 यात्री'), ('इकसठ कर्मचारी', '61 कर्मचारी'), ('सत्तानवे', '97'), ('बारह घंटे', '12 घंटे'),
       ('दो सौ से ज़्यादा', '200 से ज़्यादा'), ('चौदह साल', '14 साल'), ('बासठ लोग', '62 लोग'), ('पैंतीस लोग', '35 लोग'), ('छह मई', '6 मई')]
hi = []; en = []; chap = []
for s, name in zip(SECS, NAMES):
    o = off[s]; st = info[s]['starts']; du = info[s]['dur']; chap.append((o, name))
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
open(f'{OUT}/Hindenburg-Subtitles-Hindi.srt', 'w').write(''.join(f'{k + 1}\n{ts(a)} --> {ts(b)}\n{x}\n\n' for k, (a, b, x) in enumerate(hi)))
open(f'{OUT}/Hindenburg-Subtitles-English.srt', 'w').write(''.join(f'{k + 1}\n{ts(a)} --> {ts(b)}\n{x}\n\n' for k, (a, b, x) in enumerate(en)))
mmss = lambda x: f'{int(x // 60)}:{int(x % 60):02d}'
chap[0] = (0.0, 'Cold open')
CH = '\n'.join(f'{mmss(o)} {n}' for o, n in chap)
json.dump(dict(total=TOTAL, chapters=chap), open(f'{OUT}/timing.json', 'w'))
print('TOTAL', round(TOTAL, 2)); print(CH)
