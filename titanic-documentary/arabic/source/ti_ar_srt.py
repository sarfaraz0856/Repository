# Arabic subtitles from the dub's line timings (diacritics removed for reading)
import json, re
from scipy.io import wavfile
D = '/tmp/claude-0/-home-user-Repository/b4b3560f-6a95-5352-8f12-41136e99024b/scratchpad'
L = json.load(open(f'{D}/dub/lines.json')); off = 0.0; cues = []
strip = lambda s: re.sub('[ً-ْٰ]', '', s)
for n in range(16):
    LC = json.load(open(f'{D}/dub/tiw/timing.json'))[f'ti{n}']['LC']; LC = round(LC * 24) / 24
    for i, (t, x) in enumerate(L[f'at{n}']):
        sr, a = wavfile.read(f'{D}/dub/G_at{n}_{i}.wav'); d = len(a) / sr
        ph = [strip(p.strip()) for p in x.split('|')]; tot = sum(len(p) for p in ph); tt = off + t + 0.05
        groups = []; cur = ''
        for p in ph:
            if cur and len(cur) + len(p) > 48: groups.append(cur); cur = p
            else: cur = (cur + ' ' + p).strip()
        groups.append(cur); gl = sum(len(g) for g in groups)
        for g in groups: dd = d * len(g) / gl; cues.append([tt, tt + dd + 0.2, g]); tt += dd
    off += LC
for k in range(len(cues) - 1): cues[k][1] = min(cues[k][1], cues[k + 1][0] - 0.02)
ts = lambda x: f'{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round((x % 1) * 1000)) % 1000:03d}'
open(f'{D}/ar_ti/Titanic-Subtitles-Arabic.srt', 'w').write(''.join(f'{k + 1}\n{ts(a)} --> {ts(b)}\n{x}\n\n' for k, (a, b, x) in enumerate(cues)))
print(len(cues), round(off, 2))
