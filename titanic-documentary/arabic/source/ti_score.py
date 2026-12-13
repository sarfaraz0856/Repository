# Rebuild the Titanic per-chapter score beds (music + effects) without the picture: same spec as ti_cut.py.
import sys, os, json, subprocess
from scipy.io import wavfile
sys.argv = ['x']; exec(open('ti_cut.py').read().split('def shot_file')[0])
OUTD = sys.argv[0] if False else f'{S}/dub/tiw'; os.makedirs(OUTD, exist_ok=True)
L = json.load(open(f'{DOC}/lines.json')); res = {}
for k in range(16):
    sec = f'ti{k}'; c = C[sec]; lines = L[sec]
    dur = [len(wavfile.read(f'{DOC}/G_{sec}_{i}.wav')[1]) / 48000 for i in range(len(lines))]
    T0 = c.get('t0', 4.0); st = []; s = T0
    for d in dur: st.append(round(s, 3)); s += d + 1.1
    LC = round(st[-1] + dur[-1] + (6.0 if c.get('endcard') else 2.2), 2)
    if c['card'] is None: LC = max(LC, st[-1] + dur[-1] + 3.4)
    P = sum(b - a for _, a, b in c['shots']); r = min(1.25, max(0.72, P / LC))
    acc = 0.0; starts = {}
    for sh, a, b in c['shots']:
        d = (b - a) / r
        if acc + d > LC: d = LC - acc
        if d <= 0.05: break
        starts.setdefault(sh, (acc, a)); acc += d
    ev = []
    for kind, sh, ts, arg in c.get('ev', []):
        if sh in starts: t_sh, a = starts[sh]; ev.append([kind, round(t_sh + (ts - a) / r, 2), arg if kind != 'quake' and kind not in ('wave', 'heli', 'alarm', 'spray', 'tick', 'riser') else arg / r])
    ev.append(['hit', 0.3, 0]) if c['card'] else None
    spec = dict(dur=LC, key={'calm': 0, 'tense': 1, 'dark': -2, 'hope': 0}[c['mood']], mood=c['mood'], amb=c['amb'], events=ev)
    json.dump(spec, open(f'{OUTD}/spec_{sec}.json', 'w'))
    subprocess.run(['python3', 'fk_audio.py', f'{OUTD}/spec_{sec}.json', f'{OUTD}/score_{sec}.wav'], check=True)
    res[sec] = dict(LC=LC, starts=st, dur=dur); print(sec, LC, flush=True)
json.dump(res, open(f'{OUTD}/timing.json', 'w'))
print('TOTAL', round(sum(v['LC'] for v in res.values()), 3))
