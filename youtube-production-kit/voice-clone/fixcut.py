"""Mute given intervals (sec) in line wavs, then trim and cap inner silence at 0.5 s.
usage: fixcut.py in_dir out_dir spec.json   spec: {"n": [[a,b],...]}  (b may be null=end)"""
import sys, json, numpy as np, soundfile as sf, os
src, dst, spec = sys.argv[1:4]; spec = json.load(open(spec)); os.makedirs(dst, exist_ok=True)
for n, ivs in spec.items():
    y, sr = sf.read(f"{src}/line_{int(n):03d}.wav"); y = y.astype(np.float32); g = np.ones(len(y), np.float32)
    for a, b in ivs:
        i0 = int(a * sr); i1 = len(y) if b is None else int(b * sr); g[i0:i1] = 0
    k = int(sr * .015); g = np.convolve(g, np.ones(k) / k, mode="same"); yc = y * g
    nz = np.where(np.abs(yc) > 1e-5)[0]; yc = yc[max(0, nz[0] - int(.04 * sr)): nz[-1] + int(.06 * sr)]
    sil = np.abs(yc) < 1e-6; o = []; i = 0; L = len(yc)
    while i < L:
        j = i
        while j < L and sil[j] == sil[i]: j += 1
        o.append(yc[i:i + min(j - i, int(.5 * sr))] if sil[i] else yc[i:j]); i = j
    yc = np.concatenate(o); sf.write(f"{dst}/line_{int(n):03d}.wav", yc, sr, subtype="PCM_16")
    print(n, round(len(y) / sr, 2), "->", round(len(yc) / sr, 2))
