"""Narration timeline + soft music bed + light transition sounds.
usage: mix5.py lines_dir out.wav durs.json [hard.json]
writes durs.json (per-line shot length, rounded to frames) and durs.json.timing.json (starts, lens)."""
import sys, glob, json, subprocess, os
import numpy as np, soundfile as sf
SR = 48000
d, out, dj = sys.argv[1:4]
HARD = set(json.load(open(sys.argv[4]))) if len(sys.argv) > 4 else set()
GAP = 0.42; LEAD = 0.25; TAIL = 0.6
rng = np.random.default_rng(7)

lines = []
for f in sorted(glob.glob(f'{d}/line_*.wav')):
    t = f + '.t.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f, '-ar', str(SR), '-ac', '1', t], check=True)
    w, _ = sf.read(t); os.remove(t); lines.append(w.astype(np.float32))
durs = []; starts = []; lens = []
for i, w in enumerate(lines):
    off = LEAD if i == 0 else 0.04
    starts.append(sum(durs) + off); L = len(w) / SR; lens.append(L)
    sd = off + L + GAP + (TAIL if i == len(lines) - 1 else 0)
    durs.append(round(sd * 30) / 30)
total = sum(durs); N = int(total * SR) + SR // 10
voice = np.zeros(N, np.float32)
for s, w in zip(starts, lines):
    a = int(s * SR); voice[a:a + len(w)] += w[:N - a]
voice *= 0.9 / max(1e-6, np.abs(voice).max())

# ---- music: soft pad + pluck arpeggio, 96 bpm, Fmaj7 - Dm7 - Bbmaj7 - C ----
bpm = 96; beat = 60 / bpm; bar = 4 * beat
def hz(m): return 440 * 2 ** ((m - 69) / 12)
CH = [[53, 57, 60, 64], [50, 53, 57, 60], [46, 50, 53, 57], [48, 52, 55, 60]]
music = np.zeros(N, np.float32); t_all = np.arange(N) / SR
nb = int(total / bar) + 2
for b in range(nb):
    ch = CH[b % 4]; a = int(b * bar * SR); L = int(bar * SR) + SR // 2
    if a >= N: break
    L = min(L, N - a); x = np.arange(L) / SR
    env = np.minimum(1, x / 0.6) * np.minimum(1, (L / SR - x) / 0.6).clip(0, 1)
    pad = sum(np.sin(2 * np.pi * hz(n) * x + rng.uniform(0, 6)) + 0.35 * np.sin(2 * np.pi * hz(n) * 2 * x) for n in ch) / len(ch)
    music[a:a + L] += (0.5 * pad * env).astype(np.float32)
    bass = np.sin(2 * np.pi * hz(ch[0] - 12) * x) * env * 0.45
    music[a:a + L] += bass.astype(np.float32)
    for k in range(8):            # eighth-note plucks
        n = ch[[0, 2, 1, 3, 2, 1, 3, 2][k]] + 12; pa = a + int(k * beat / 2 * SR); PL = min(int(0.45 * SR), N - pa)
        if PL <= 0: continue
        px = np.arange(PL) / SR
        music[pa:pa + PL] += (0.22 * np.sin(2 * np.pi * hz(n) * px) * np.exp(-px * 7) * np.minimum(1, px / 0.004)).astype(np.float32)
# gentle low-pass (one-pole) to keep it warm
al = 0.12; lp = np.empty_like(music); acc = 0.0
from scipy.signal import lfilter
lp = lfilter([al], [1, -(1 - al)], music).astype(np.float32)
music = lp / max(1e-6, np.abs(lp).max())
fade = np.minimum(1, t_all / 1.5) * np.minimum(1, (total - t_all).clip(0, None) / 2.5)
music *= fade

# ---- transition sounds on hard cuts: short soft whoosh ----
sfx = np.zeros(N, np.float32); acc = 0
for i, dd in enumerate(durs):
    if i in HARD and i > 0:
        a = int((acc - 0.12) * SR); L = int(0.3 * SR); x = np.arange(L) / SR
        n = rng.standard_normal(L).astype(np.float32); n = lfilter([0.06], [1, -0.94], n)
        env = np.sin(np.pi * x / 0.3) ** 2
        sfx[a:a + L] += (n * env).astype(np.float32)[:max(0, N - a)]
    acc += dd
sfx *= 1 / max(1e-6, np.abs(sfx).max()) if np.abs(sfx).max() > 0 else 0

def rms(x): return float(np.sqrt(np.mean(x ** 2)) + 1e-9)
vr = rms(voice[np.abs(voice) > 0.02])
mix = voice + music * (vr * 10 ** (-27 / 20) / rms(music)) + sfx * (vr * 10 ** (-24 / 20))
import pyloudnorm as pyln
m = pyln.Meter(SR); lu = m.integrated_loudness(np.stack([mix, mix], 1).astype(np.float64)); mix = mix * 10 ** ((-16.0 - lu) / 20)
pk = np.abs(mix).max()
if pk > 0.89: mix = np.tanh(mix / 0.89 * 1.0) * 0.89 if pk > 1.2 else mix * (0.89 / pk)
sf.write(out, np.stack([mix, mix], 1).astype(np.float32), SR)
json.dump(durs, open(dj, 'w')); json.dump(dict(starts=starts, lens=lens), open(dj + '.timing.json', 'w'))
print('total', round(total, 2), 'lines', len(lines), 'loudness in', round(lu, 1), 'peak', round(float(np.abs(mix).max()), 2))
