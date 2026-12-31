# MH370: join the cold open and 16 chapters into the film, write Hindi/English subtitles and the chapter timing.
# Usage: python3 mh_kit.py OUTDIR   (run from c/; needs out/mhcut/*.mp4 + .json)
import sys, os, json, subprocess, re
S = '/tmp/claude-0/s/574460277321/scratchpad'
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
SECS = [f'mh{i}' for i in range(17)]
NAMES = ['Cold open', 'That Night', 'The Last Words', 'Vanished', 'The Turn Back', 'Hours of Confusion', 'A Clue from Space', 'Seven Arcs', 'The Final Hours',
         'The Biggest Search', 'The Sea Gives Something Back', 'What the Debris Tells Us', 'What Could Have Happened?', 'The Investigation Report',
         'The Search Resumes', 'How Flying Changed', 'The Wait']
L = json.load(open(f'{S}/doc/lines.json')); EN = json.load(open(f'{S}/mh/mh_en.json'))
info = {s: json.load(open(f'out/mhcut/{s}.json')) for s in SECS}
off = {}; t = 0.0
for s in SECS: off[s] = t; t += info[s]['LC']
TOTAL = t
M = f'{OUT}/MH370-master-1080p.mp4'
lst = f'{OUT}/list.txt'; open(lst, 'w').write(''.join(f"file '{os.path.abspath(f'out/mhcut/{s}.mp4')}'\n" for s in SECS))
if not os.environ.get('SRT_ONLY'): subprocess.run(['ffmpeg', '-v', 'warning', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-map', '0:v', '-map', '0:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
                '-ar', '48000', '-movflags', '+faststart', '-metadata', 'title=MH370: The Plane That Vanished (Hindi documentary)', M], check=True)
os.remove(lst)
def ts(x):
    m = int(round(max(0, x) * 1000)); return f'{m // 3600000:02d}:{m // 60000 % 60:02d}:{m // 1000 % 60:02d},{m % 1000:03d}'
NUM = [('छह करोड़ साठ लाख साल', '6.6 करोड़ साल'), ('सोलह करोड़ साल', '16 करोड़ साल'), ('तेईस करोड़ साल', '23 करोड़ साल'), ('तीन लाख साल', '3 लाख साल'), ('बारह मीटर', '12 मीटर'),
       ('आठ टन', '8 टन'), ('दस मीटर', '10 मीटर'), ('पंद्रह मीटर', '15 मीटर'), ('तीस करोड़ साल', '30 करोड़ साल'), ('दस से पंद्रह किलोमीटर', '10 से 15 किलोमीटर'),
       ('बीस किलोमीटर प्रति सेकंड', '20 किलोमीटर प्रति सेकंड'), ('बीस गुना', '20 गुना'), ('तीस किलोमीटर', '30 किलोमीटर'), ('दस मिनट', '10 मिनट'), ('एक सौ अस्सी किलोमीटर', '180 किलोमीटर'),
       ('एक हज़ार किलोमीटर प्रति घंटे', '1,000 किलोमीटर प्रति घंटे'), ('सौ मीटर', '100 मीटर'), ('पचहत्तर प्रतिशत', '75 प्रतिशत'), ('पच्चीस किलो', '25 किलो'), ('उन्नीस सौ सत्तर', '1970'),
       ('तीस गुना', '30 गुना'), ('उन्नीस सौ अस्सी', '1980'), ('उन्नीस सौ अठहत्तर', '1978'), ('उन्नीस सौ इक्यानवे', '1991'), ('दो हज़ार सोलह', '2016'), ('पाँच लाख वर्ग किलोमीटर', '5 लाख वर्ग किलोमीटर'),
       ('दो किलोमीटर', '2 किलोमीटर'), ('दस हज़ार से ज़्यादा', '10,000 से ज़्यादा'), ('दस करोड़ साल', '10 करोड़ साल'), ('नब्बे प्रतिशत', '90 प्रतिशत'), ('दो हज़ार बाईस', '2022')]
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
        e = EN[s][i]; parts = [e] if len(e) <= 84 else [x.strip() for x in re.split(r'(?<=[.,]) (?=[A-Za-z\"])', e, 1)]
        tt = o + st[i] + 0.05; tl = sum(len(p) for p in parts)
        for p in parts: d = du[i] * len(p) / tl; en.append([tt, tt + d + 0.2, p]); tt += d
k = 0
while k < len(hi) - 1:
    if hi[k][1] - hi[k][0] < 0.9 and hi[k + 1][0] - hi[k][1] < 0.3 and len(hi[k][2]) + len(hi[k + 1][2]) < 60: hi[k] = [hi[k][0], hi[k + 1][1], hi[k][2] + ' ' + hi[k + 1][2]]; del hi[k + 1]
    else: k += 1
for cues in (hi, en):
    for k in range(len(cues) - 1): cues[k][1] = min(cues[k][1], cues[k + 1][0] - 0.02)
open(f'{OUT}/MH370-Subtitles-Hindi.srt', 'w').write(''.join(f'{k + 1}\n{ts(a)} --> {ts(b)}\n{x}\n\n' for k, (a, b, x) in enumerate(hi)))
open(f'{OUT}/MH370-Subtitles-English.srt', 'w').write(''.join(f'{k + 1}\n{ts(a)} --> {ts(b)}\n{x}\n\n' for k, (a, b, x) in enumerate(en)))
mmss = lambda x: f'{int(x // 60)}:{int(x % 60):02d}'
json.dump(dict(total=TOTAL, chapters=chap), open(f'{OUT}/timing.json', 'w'))
print('TOTAL', round(TOTAL, 2)); print('\n'.join(f'{mmss(o)} {n}' for o, n in chap))
