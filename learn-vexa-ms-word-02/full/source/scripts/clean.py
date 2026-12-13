# Final voice-line cleanup: explicit mutes of non-speech junk (clicks / static / buzz in pauses),
# trim leading/trailing silence, shorten over-long pauses, smooth edges.  src -> clean/<id>.wav
# usage: clean.py [ids...]   (default: all beats)   reads edits.json, src.json
import os, sys, json, numpy as np, soundfile as sf
D = os.path.dirname(os.path.abspath(__file__))
beats = [b['id'] for b in json.load(open(f'{D}/beats.json'))]
edits = json.load(open(f'{D}/edits.json'))
srcs = json.load(open(f'{D}/src.json')) if os.path.exists(f'{D}/src.json') else {}
MAXP, KEEP, LEAD, TAIL, THR = 0.60, 0.50, 0.02, 0.09, 10 ** (-52 / 20)
os.makedirs(f'{D}/clean', exist_ok=True)
def env(y, sr, win=0.010, hop=0.0025):
    w, h = int(win * sr), int(hop * sr)
    c = np.concatenate([[0], np.cumsum(y.astype(np.float64) ** 2)])
    idx = np.arange(0, max(1, len(y) - w), h)
    return np.sqrt((c[idx + w] - c[idx]) / w), h, w
def snap(t, e, h, w, sr, rad=0.06):
    i0 = max(0, int((t - rad) * sr / h)); i1 = min(len(e), int((t + rad) * sr / h) + 1)
    if i1 <= i0: return t
    seg = e[i0:i1]; m = seg.min()
    cand = np.where(seg <= m * 1.5 + 1e-6)[0]            # widest quiet stretch -> take its point nearest to t
    j = cand[np.argmin(np.abs(cand + i0 - t * sr / h))]
    return ((i0 + j) * h + w / 2) / sr
def mute(y, sr, a, b, f=0.008):
    ia, ib, n = int(a * sr), int(b * sr), int(f * sr)
    ia = max(0, ia); ib = min(len(y), ib)
    if ia - n > 0: y[ia - n:ia] *= np.linspace(1, 0, n)
    y[ia:ib] = 0
    if ib + n < len(y): y[ib:ib + n] *= np.linspace(0, 1, n)
rep = {}
for bid in (sys.argv[1:] or beats):
    src = srcs.get(bid, f'fixed/{bid}.wav'); y, sr = sf.read(f'{D}/{src}'); y = y.astype(np.float64)
    if y.ndim > 1: y = y.mean(1)
    d0 = len(y) / sr; ed = edits.get(bid, {}); e, h, w = env(y, sr); log = []
    for mm in ed.get('mute', []):
        a, b = mm[0], mm[1]
        a2, b2 = (a, b) if len(mm) > 2 else (snap(a, e, h, w, sr), snap(b, e, h, w, sr)); mute(y, sr, a2, b2); log.append([float(round(a2, 3)), float(round(b2, 3))])
    if 'end' in ed:
        a2 = snap(ed['end'], e, h, w, sr); mute(y, sr, a2, d0 + 1); log.append([float(round(a2, 3)), "end"])
    if 'start' in ed:
        b2 = snap(ed['start'], e, h, w, sr); mute(y, sr, 0, b2); log.append([0, float(round(b2, 3))])
    # silence map (after mutes)
    e, h, w = env(y, sr); on = e > THR
    # ignore tiny isolated blips (<12 ms) when locating speech edges
    idx = np.where(on)[0]
    if len(idx) == 0: raise SystemExit(f'{bid}: empty')
    s0 = max(0, idx[0] * h - int(LEAD * sr)); s1 = min(len(y), idx[-1] * h + w + int(TAIL * sr))
    # long internal silences -> KEEP seconds
    runs = []; i = idx[0]
    while i < idx[-1]:
        if not on[i]:
            j = i
            while j < idx[-1] and not on[j]: j += 1
            if (j - i) * h / sr > MAXP: runs.append((i * h + w, j * h))
            i = j
        else: i += 1
    parts = []; pos = s0; cut = 0.0
    for ra, rb in runs:
        L = rb - ra; keep = int(KEEP * sr)
        if L <= keep: continue
        ka = ra + keep // 2; kb = rb - (keep - keep // 2)
        seg = y[pos:ka].copy(); n = int(0.004 * sr); seg[-n:] *= np.linspace(1, 0, n); parts.append(seg)
        nxt = y[kb:kb + n] * np.linspace(0, 1, n); y[kb:kb + n] = nxt; pos = kb; cut += (kb - ka) / sr
    parts.append(y[pos:s1].copy()); out = np.concatenate(parts)
    n = int(0.004 * sr); out[:n] *= np.linspace(0, 1, n)
    m = int(0.03 * sr); out[-m:] *= np.linspace(1, 0, m) ** 0.7 if np.abs(out[-m:]).max() > 0.01 else 1
    sf.write(f'{D}/clean/{bid}.wav', out.astype(np.float32), sr, subtype='PCM_16')
    rep[bid] = dict(src=src, d0=round(d0, 2), d1=round(len(out) / sr, 2), mutes=log, pause_cut=round(cut, 2))
    print(f"{bid:5s} {d0:5.2f} -> {len(out) / sr:5.2f}  mutes={log} pause_cut={cut:.2f}")
old = json.load(open(f'{D}/clean_report.json')) if os.path.exists(f'{D}/clean_report.json') else {}
old.update(rep); json.dump(old, open(f'{D}/clean_report.json', 'w'), indent=0)
print('total', round(sum(v['d0'] for v in old.values()), 1), '->', round(sum(v['d1'] for v in old.values()), 1))
