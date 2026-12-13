# Titanic v2: join the cold open, the language demo and 17 chapters into the film, make the 720p copy, subtitles and the upload text.
# Usage: python3 tt_kit.py OUTDIR   (run from c/; needs out/ttcut/*.mp4 + .json)
import sys, os, json, subprocess, re
S = '/tmp/claude-0/s/574460277321/scratchpad'
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
SECS = ['tt0', 'tdub'] + [f'tt{i}' for i in range(1, 18)]   # 'dub' = the language-change demo after the cold open
NAMES = ['Cold open', None, 'The Ship of Dreams', 'A Floating Palace', 'The Passengers', 'The Maiden Voyage', 'The Warnings', 'The Iceberg', 'The Water Comes In',
         'The Lifeboats', 'The Call for Help', 'The Last Moments on Deck', 'The Ship Breaks', 'The Freezing Water', 'The Rescue', 'The Heroes of That Night',
         'The Inquiries and the Lesson', 'Little-Known Facts', 'The Wreck']
L = json.load(open(f'{S}/doc/lines.json')); EN = json.load(open(f'{S}/tt/tt_en.json'))
info = {s: json.load(open(f'out/ttcut/{s}.json')) for s in SECS}
off = {}; t = 0.0
for s in SECS: off[s] = t; t += info[s]['LC']
TOTAL = t
M = f'{OUT}/Titanic-Documentary-in-Hindi-1080p.mp4'; M7 = f'{OUT}/Titanic-Documentary-in-Hindi-720p.mp4'
lst = f'{OUT}/list.txt'; open(lst, 'w').write(''.join(f"file '{os.path.abspath(f'out/ttcut/{s}.mp4')}'\n" for s in SECS))
title = 'Titanic 1912 (Hindi documentary)'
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
NUM = [('बाईस सौ से ज़्यादा', '2,200 से ज़्यादा'), ('चार किलोमीटर', '4 किलोमीटर'), ('पंद्रह सौ से', '1,500 से'), ('उन्नीस सौ नौ', '1909'),
       ('इकतीस मई, उन्नीस सौ ग्यारह', '31 मई, 1911'), ('दो सौ उनहत्तर मीटर', '269 मीटर'), ('क़रीब बाईस सौ लोग', 'क़रीब 2,200 लोग'), ('सौ से ज़्यादा बच्चे', '100 से ज़्यादा बच्चे'),
       ('दस अप्रैल, उन्नीस सौ बारह', '10 अप्रैल, 1912'), ('ग्यारह सौ अठहत्तर', '1,178'), ('चौदह अप्रैल', '14 अप्रैल'), ('लगभग बाईस नॉट', 'लगभग 22 नॉट'),
       ('लगभग इकतालीस किलोमीटर', 'लगभग 41 किलोमीटर'), ('ग्यारह बजकर चालीस मिनट', '11:40'), ('पचास हज़ार टन', '50,000 टन'), ('सैंतीस सेकंड', '37 सेकंड'),
       ('लगभग नब्बे मीटर', 'लगभग 90 मीटर'), ('बारह बजकर पैंतालीस मिनट', '12:45'), ('लगभग सौ किलोमीटर', 'लगभग 100 किलोमीटर'), ('दो बजकर पाँच मिनट', '2:05'),
       ('डेढ़ हज़ार', '1,500'), ('पंद्रह अप्रैल', '15 अप्रैल'), ('दो बजकर क़रीब बीस मिनट', 'क़रीब 2:20'), ('दो डिग्री', '2 डिग्री'), ('सात सौ के क़रीब', '700 के क़रीब'),
       ('साठ प्रतिशत', '60%'), ('पच्चीस प्रतिशत', '25%'), ('अठारह अप्रैल', '18 अप्रैल'), ('उन्नीस सौ चौदह', '1914'), ('दो हज़ार सात', '2007'),
       ('लगभग नब्बे हज़ार पाउंड', 'लगभग 90,000 पाउंड'), ('उन्नीस सौ अट्ठानवे', '1898'), ('चौदह साल', '14 साल'), ('दो हज़ार नौ', '2009'),
       ('एक सितंबर, उन्नीस सौ पचासी', '1 सितंबर, 1985'), ('छह सौ मीटर', '600 मीटर')]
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
open(f'{OUT}/Titanic-Subtitles-Hindi.srt', 'w').write(''.join(f'{k + 1}\n{ts(a)} --> {ts(b)}\n{x}\n\n' for k, (a, b, x) in enumerate(hi)))
open(f'{OUT}/Titanic-Subtitles-English.srt', 'w').write(''.join(f'{k + 1}\n{ts(a)} --> {ts(b)}\n{x}\n\n' for k, (a, b, x) in enumerate(en)))
mmss = lambda x: f'{int(x // 60)}:{int(x % 60):02d}'
chap[0] = (0.0, 'Cold open')
CH = '\n'.join(f'{mmss(o)} {n}' for o, n in chap)
json.dump(dict(total=TOTAL, chapters=chap), open(f'{OUT}/timing.json', 'w'))
print('TOTAL', round(TOTAL, 2)); print(CH)
