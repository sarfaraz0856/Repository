# Builds the voice-clone kit: clean narration samples (no music) per language + transcripts.
import json, os, sys, numpy as np, csv
from scipy.io import wavfile
from scipy.signal import resample_poly
S = '/tmp/claude-0/s/574460277321/scratchpad'; K = f'{S}/vckit/Titanic-Voice-Clone-Kit'
SR = 44100; GAP = 0.4
LANGS = [('hi', 'Hindi', f'{S}/doc', f'{S}/doc/lines.json'),
         ('en', 'English', f'{S}/tdub/en', f'{S}/tdub/en/lines.json'),
         ('ar', 'Arabic', f'{S}/tdub/ar', f'{S}/tdub/ar/lines.json'),
         ('ta', 'Tamil', f'{S}/tdub/ta', f'{S}/tdub/ta/lines.json'),
         ('es', 'Spanish', f'{S}/tdub/es', f'{S}/tdub/es/lines.json')]
def load(p):
    sr, x = wavfile.read(p); x = x.astype(np.float32)
    if x.ndim > 1: x = x.mean(1)
    if sr != SR: x = resample_poly(x, SR // 100, sr // 100).astype(np.float32)
    return x
def save(p, x, peak=0.89):
    x = x / max(1e-6, np.abs(x).max()) * peak
    wavfile.write(p, SR, (np.clip(x, -1, 1) * 32767).astype(np.int16))
def clean(t): return ' '.join(p.strip() for p in t.split('|') if p.strip())
for code, name, d, lj in LANGS:
    L = json.load(open(lj)); items = []
    for s in range(18):
        for i, (t0, txt) in enumerate(L[f'tt{s}']):
            f = f'{d}/G_tt{s}_{i}.wav'
            if os.path.exists(f): items.append((f'tt{s}_{i}', f, clean(txt)))
    out = f'{K}/{["01","02","03","04","05"][[l[0] for l in LANGS].index(code)]}-{name}'; os.makedirs(out, exist_ok=True)
    gap = np.zeros(int(GAP * SR), np.float32); xs = [(n, load(f), t) for n, f, t in items]
    # reference normalisation over all lines (keeps relative loudness of lines)
    pk = max(np.abs(x).max() for _, x, _ in xs); xs = [(n, x / pk * 0.89, t) for n, x, t in xs]
    for mins in ([1, 3, 10] if code == 'hi' else [1, 3]):
        acc, txt, tot = [], [], 0
        for n, x, t in xs:
            if tot >= mins * 60: break
            acc += [x, gap]; txt.append(t); tot += (len(x) + len(gap)) / SR
        y = np.concatenate(acc[:-1]); fn = f'{out}/{name}-Voice-Sample-{mins}min'
        wavfile.write(fn + '.wav', SR, (np.clip(y, -1, 1) * 32767).astype(np.int16))
        open(fn + '-transcript.txt', 'w', encoding='utf-8').write('\n'.join(txt) + '\n')
        print(name, mins, 'min ->', round(len(y) / SR, 1), 's')
    if code == 'hi':
        cd = f'{out}/All-Lines-Clips'; os.makedirs(f'{cd}/wavs', exist_ok=True)
        with open(f'{cd}/metadata.csv', 'w', encoding='utf-8', newline='') as m:
            w = csv.writer(m, delimiter='|', quoting=csv.QUOTE_NONE, escapechar='\\')
            tot = 0
            for n, x, t in xs:
                wavfile.write(f'{cd}/wavs/hi_{n}.wav', SR, (np.clip(x, -1, 1) * 32767).astype(np.int16)); w.writerow([f'hi_{n}', t]); tot += len(x) / SR
        print('Hindi clips', len(xs), round(tot / 60, 1), 'min')
