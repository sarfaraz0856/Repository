# Subtitles for a dub track: each line's text at the time it is actually heard (LANG/spans.json from mix_dub.sh). Usage: srt_lang.py LANG OUT.srt
import json, sys, re
lg, out = sys.argv[1], sys.argv[2]
D = '/tmp/claude-0/s/574460277321/scratchpad/kkdub'; C = '/tmp/claude-0/s/574460277321/scratchpad/c/out/kkcut'
SECS = ['kk0', 'kdub'] + [f'kk{i}' for i in range(1, 18)]
L = json.load(open(f'{D}/{lg}/lines.json')); SP = {k: [tuple(map(float, re.findall(r'[\d.]+', x))) for x in open(f'{D}/{lg}/w/sp_{k}.txt') if x.strip()] for k in SECS}
ts = lambda x: f'{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round((x % 1) * 1000)) % 1000:03d}'
cues = []; off = 0.0
for s in SECS:
    LC = len_ = json.load(open(f'{C}/{s}.json'))['LC']
    for (t0, txt), (a, b) in zip(L[s], SP[s]):
        ph = [p.strip() for p in txt.split('|') if p.strip()]; txt = ' '.join(ph)
        if lg == 'ar': txt = re.sub('[\u064B-\u0652\u0670]', '', txt)
        parts = [txt] if len(txt) <= 84 else [x.strip() for x in re.split(r'(?<=[.,،;:]) ', txt) if x.strip()]
        groups = []; cur = ''
        for p in parts:
            if cur and len(cur) + len(p) > 84: groups.append(cur); cur = p
            else: cur = (cur + ' ' + p).strip()
        groups.append(cur); tot = sum(len(g) for g in groups); t = off + a
        for g in groups: d = (b - a) * len(g) / tot; cues.append([t, t + d + 0.2, g]); t += d
    off += LC
for k in range(len(cues) - 1): cues[k][1] = min(cues[k][1], cues[k + 1][0] - 0.02)
open(out, 'w').write(''.join(f'{k + 1}\n{ts(a)} --> {ts(b)}\n{x}\n\n' for k, (a, b, x) in enumerate(cues)))
print(lg, len(cues))
