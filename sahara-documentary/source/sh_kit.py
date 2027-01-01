# Sahara: join the cold open and 17 chapters into the film, write Hindi/English subtitles and the chapter timing.
# Usage: python3 sh_kit.py OUTDIR   (run from c/; needs out/shcut/*.mp4 + .json)
import sys, os, json, subprocess, re
S = '/tmp/claude-0/s/574460277321/scratchpad'
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
SECS = [f'sh{i}' for i in range(18)]
NAMES = ['Cold open', 'A Sea of Sand', 'Not Only Sand', 'The Swimmers on the Rock', 'The Green Sahara', 'Lake Mega-Chad', 'The People of Gobero',
         'The Wobble of the Earth', 'The Path of the Rain', 'When the Rain Stopped', 'Towards the Nile', 'Under the Sand', 'Whales in the Desert',
         'The Camel Caravans', 'The Dust That Feeds a Forest', 'Life in the Desert', 'The Growing Desert', 'The Sahara Will Be Green Again']
L = json.load(open(f'{S}/doc/lines.json')); EN = json.load(open(f'{S}/sh/sh_en.json'))
info = {s: json.load(open(f'out/shcut/{s}.json')) for s in SECS}
off = {}; t = 0.0
for s in SECS: off[s] = t; t += info[s]['LC']
TOTAL = t
M = f'{OUT}/Sahara-master-1080p.mp4'
lst = f'{OUT}/list.txt'; open(lst, 'w').write(''.join(f"file '{os.path.abspath(f'out/shcut/{s}.mp4')}'\n" for s in SECS))
subprocess.run(['ffmpeg', '-v', 'warning', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-map', '0:v', '-map', '0:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k',
                '-ar', '48000', '-movflags', '+faststart', '-metadata', 'title=Sahara (Hindi documentary)', M], check=True)
os.remove(lst)
def ts(x):
    x = max(0, x); return f'{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round((x % 1) * 1000)) % 1000:03d}'
NUM = [('चार हज़ार आठ सौ किलोमीटर', '4,800 किलोमीटर'), ('बानवे लाख वर्ग किलोमीटर', '92 लाख वर्ग किलोमीटर'), ('ग्यारह देशों', '11 देशों'), ('एक सौ अस्सी मीटर', '180 मीटर'),
       ('तीन हज़ार चार सौ पंद्रह मीटर', '3,415 मीटर'), ('पचास डिग्री', '50 डिग्री'), ('उन्नीस सौ तैंतीस', '1933'), ('पंद्रह हज़ार से ज़्यादा', '15,000 से ज़्यादा'),
       ('ग्यारह हज़ार साल', '11,000 साल'), ('पाँच हज़ार साल', '5,000 साल'), ('सात हज़ार साल', '7,000 साल'), ('तीन लाख साठ हज़ार वर्ग किलोमीटर', '3,60,000 वर्ग किलोमीटर'),
       ('एक सौ साठ मीटर', '160 मीटर'), ('साल दो हज़ार', 'साल 2000'), ('दो सौ कब्रें', '200 कब्रें'), ('दस हज़ार साल', '10,000 साल'), ('छब्बीस हज़ार साल', '26,000 साल'),
       ('अस्सी लाख सालों', '80 लाख सालों'), ('दो सौ से ज़्यादा', '200 से ज़्यादा'), ('साढ़े पाँच हज़ार साल', '5,500 साल'), ('इकतीस सौ ईसा पूर्व', '3100 ईसा पूर्व'),
       ('उन्नीस सौ इक्यासी', '1981'), ('चार करोड़ साल', '4 करोड़ साल'), ('अठारह मीटर', '18 मीटर'), ('दो हज़ार साल', '2,000 साल'), ('तेरह सौ चौबीस', '1324'),
       ('दो करोड़ अस्सी लाख टन', '2.8 करोड़ टन'), ('उन्नीस सौ बीस', '1920'), ('दस प्रतिशत', '10 प्रतिशत'), ('आठ हज़ार किलोमीटर', '8,000 किलोमीटर'),
       ('दस से पंद्रह हज़ार साल', '10 से 15 हज़ार साल')]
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
for cues in (hi, en):
    for k in range(len(cues) - 1): cues[k][1] = min(cues[k][1], cues[k + 1][0] - 0.02)
open(f'{OUT}/Sahara-Subtitles-Hindi.srt', 'w').write(''.join(f'{k + 1}\n{ts(a)} --> {ts(b)}\n{x}\n\n' for k, (a, b, x) in enumerate(hi)))
open(f'{OUT}/Sahara-Subtitles-English.srt', 'w').write(''.join(f'{k + 1}\n{ts(a)} --> {ts(b)}\n{x}\n\n' for k, (a, b, x) in enumerate(en)))
mmss = lambda x: f'{int(x // 60)}:{int(x % 60):02d}'
json.dump(dict(total=TOTAL, chapters=chap), open(f'{OUT}/timing.json', 'w'))
print('TOTAL', round(TOTAL, 2)); print('\n'.join(f'{mmss(o)} {n}' for o, n in chap))
