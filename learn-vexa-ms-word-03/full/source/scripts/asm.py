"""Assemble EP03 voice lines from per-chunk takes.
 - per chunk: energy islands; edge islands that carry no recognised word are dropped (model junk at chunk edges)
 - long inner silences are shortened, chunk level is matched, chunks are joined with clean pauses
 - same ffmpeg CHAIN as voice/make_voice.py -> clean/<id>.wav (48 kHz)
usage: python asm.py [ids...]      selection: sel.json {"id": ["S1","S2",...] per chunk}, default = best available
"""
import os, sys, json, re, subprocess, tempfile, numpy as np, soundfile as sf, librosa
SR = 24000
CHAIN = ('silenceremove=start_periods=1:start_threshold=-45dB,areverse,'
         'silenceremove=start_periods=1:start_threshold=-45dB,areverse,'
         'highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=2,'
         'aresample=48000')
man = json.load(open('chunks.json')); asr = json.load(open('asr_chunks.json'))
sel = json.load(open('sel.json')) if os.path.exists('sel.json') else {}
cuts = json.load(open('cuts.json')) if os.path.exists('cuts.json') else {}     # manual: {"S1/id_c0": {"a":..,"b":..,"mute":[[a,b]]}}

def islands(w, thr_db=-42, win=0.010, gap=0.10, minlen=0.0):
    n = int(SR * win); e = np.sqrt(np.convolve(w ** 2, np.ones(n) / n, 'same'))
    thr = max(np.abs(w).max(), 1e-4) * 10 ** (thr_db / 20)
    m = e > thr; out = []; st = None
    for i in np.flatnonzero(np.diff(np.concatenate([[0], m.astype(int), [0]]))):
        if st is None: st = i
        else: out.append([st, i]); st = None
    mg = []
    for a, b in out:
        if mg and a - mg[-1][1] < gap * SR: mg[-1][1] = b
        else: mg.append([a, b])
    return [(a / SR, b / SR) for a, b in mg if (b - a) / SR >= minlen]

def cut_chunk(key):
    w, sr = sf.read(f'chunks/{key}.wav'); assert sr == SR
    if w.ndim > 1: w = w[:, 0]
    w = w.copy(); isl = islands(w, minlen=0.0); ws = asr[key]['words']; info = {}
    r2 = lambda x: (round(float(x[0]), 2), round(float(x[1]), 2))
    hasword = lambda x: any(min(x[1], we + 0.05) - max(x[0], ws_ - 0.05) > 0.02 for _, ws_, we, _ in ws)
    tick = lambda x: x[1] - x[0] < 0.045
    c = cuts.get(key, {})
    keep = [x for x in isl if hasword(x) and not tick(x)] or isl
    a, b = keep[0][0], keep[-1][1]
    # hum guard: speech always has energy above 1 kHz; a low-frequency-only tail/lead-in is model hum -> trim it
    if b - a > 0.3:
        S = np.abs(librosa.stft(w, n_fft=1024, hop_length=240)) ** 2; fq = librosa.fft_frequencies(sr=SR, n_fft=1024)
        hi = 10 * np.log10(S[(fq > 1000) & (fq < 7000)].sum(0) + 1e-12); tt = np.arange(len(hi)) * 240 / SR
        ok = np.flatnonzero((hi > hi.max() - 38) & (tt >= a - 0.02) & (tt <= b + 0.02))
        if len(ok):
            b2 = min(b, tt[ok[-1]] + 0.07); a2 = max(a, tt[ok[0]] - 0.05)
            if b - b2 > 0.12: info['hum_tail'] = round(float(b - b2), 2); b = b2
            if a2 - a > 0.12: info['hum_head'] = round(float(a2 - a), 2); a = a2
    a, b = c.get('a', a), c.get('b', b)
    info['dropped'] = [r2(x) for x in isl if x[1] <= a + 1e-6 or x[0] >= b - 1e-6]
    mutes = [list(m) for m in c.get('mute', [])]
    for x in isl:                                   # inner junk: ticks and islands that carry no word
        if a < x[0] and x[1] < b and (tick(x) or not hasword(x)) and not c.get('keepall'):
            mutes.append([x[0] - 0.01, x[1] + 0.01]); info.setdefault('inner', []).append(r2(x))
    for m0, m1 in mutes:
        i0, i1 = max(0, int(m0 * SR)), min(len(w), int(m1 * SR)); f = min(96, (i1 - i0) // 3)
        w[i0:i0 + f] *= np.linspace(1, 0, f); w[i0 + f:i1 - f] = 0; w[i1 - f:i1] *= np.linspace(0, 1, f)
    i0, i1 = max(0, int((a - 0.015) * SR)), min(len(w), int((b + 0.05) * SR)); x = w[i0:i1].copy()
    # shorten inner silences > 0.42 s to 0.34 s
    parts = []; pos = 0
    for (s0, s1), (n0, n1) in zip(islands(x), islands(x)[1:]):
        g = n0 - s1
        if g > 0.42:
            mid = int((s1 + 0.17) * SR); mid2 = int((n0 - 0.17) * SR)
            seg = x[pos:mid].copy(); seg[-240:] *= np.linspace(1, 0, 240); parts.append(seg)
            pos = mid2; x[pos:pos + 240] *= np.linspace(0, 1, 240); info.setdefault('short', []).append(round(g, 2))
    parts.append(x[pos:]); x = np.concatenate(parts)
    f = min(len(x) // 4, 360); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    act = np.abs(x) > 0.02; info['rms'] = float(np.sqrt((x[act] ** 2).mean())) if act.any() else 0.0
    info['a'], info['b'], info['len'] = round(a, 2), round(b, 2), round(len(x) / SR, 2)
    return x, info

def best_take(i, k):
    c = [(asr[f'{s}/{i}_c{k}']['match'], s) for s in ('S1', 'S2', 'S3', 'S4', 'S5') if f'{s}/{i}_c{k}' in asr]
    return max(c)[1] if c else None

if __name__ == '__main__':
    os.makedirs('clean', exist_ok=True)
    rep = json.load(open('asm_report.json')) if os.path.exists('asm_report.json') else {}
    ids = sys.argv[1:] or list(man)
    for i in ids:
        if i == 'rc5' and 'rc5' not in sel: continue
        takes = sel.get(i) or [best_take(i, k) for k in range(len(man[i]))]
        if None in takes: print(i, 'MISSING chunk'); continue
        xs = [cut_chunk(f'{s}/{i}_c{k}') for k, s in enumerate(takes)]
        tgt = float(np.median([inf['rms'] for _, inf in xs])) if len(xs) > 1 else None
        pieces = []
        for k, (x, inf) in enumerate(xs):
            if tgt and inf['rms'] > 0: x = x * float(np.clip(tgt / inf['rms'], 0.71, 1.41))
            pieces.append(x)
            if k < len(xs) - 1:
                pieces.append(np.zeros(int((0.30 if re.search(r'[।?!]$', man[i][k]) else 0.17) * SR)))
        y = np.concatenate(pieces)
        with tempfile.NamedTemporaryFile(suffix='.wav') as raw:
            sf.write(raw.name, y, SR, subtype='FLOAT')
            subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', raw.name, '-af', CHAIN, '-ac', '1', f'clean/{i}.wav'], check=True)
        rep[i] = {'takes': takes, 'chunks': [inf for _, inf in xs], 'dur': round(len(y) / SR, 2)}
        print(i, takes, round(len(y) / SR, 2), 'drop', [inf['dropped'] for _, inf in xs], 'inner', [inf.get('inner', []) for _, inf in xs], 'hum', [(inf.get('hum_head', 0), inf.get('hum_tail', 0)) for _, inf in xs])
    json.dump(rep, open('asm_report.json', 'w'), ensure_ascii=False, indent=1)
