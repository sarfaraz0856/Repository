# Voice-over-bed check: rebuild the voice track exactly as mix.py does, subtract it from each chapter mix, and report the
# voice-to-background ratio per narration line (whole line and worst half second). Usage: python3 dn_snr.py OUT.json
import sys, json, numpy as np
from scipy import signal
from scipy.io import wavfile
SR = 48000; DOC = '/tmp/claude-0/s/574460277321/scratchpad/doc'; GAP = 0.3; HALL = 0.045
L = json.load(open(f'{DOC}/lines.json')); R = []
def ir(rng, t60, n, lp):
    h = rng.standard_normal(int(n * SR)) * np.exp(-6.9 * np.arange(int(n * SR)) / SR / t60)
    b, a = signal.butter(2, lp / (SR / 2)); h = signal.lfilter(b, a, h); return h / np.sqrt(np.sum(h ** 2))
db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
for c in (range(18) if len(sys.argv) < 4 else [int(sys.argv[3])]):
    sec = f'dn{c}'; _, mix = wavfile.read(f'out/dncut/{sec}/' + (sys.argv[2] if len(sys.argv) > 2 else 'mix.wav')); mix = mix.astype(np.float64); N = len(mix)
    voice = np.zeros(N); spans = []; prev = 0.0
    for i, (t0, _) in enumerate(L[sec]):
        _, x = wavfile.read(f'{DOC}/G_{sec}_{i}.wav'); x = x.astype(np.float64); s = max(t0, prev + GAP); i0 = int(s * SR)
        voice[i0:i0 + len(x)] += x[:N - i0]; prev = s + len(x) / SR; spans.append((s, prev))
    rng = np.random.default_rng(5)
    v = voice + signal.fftconvolve(voice, ir(rng, 0.25, 0.5, 5000))[:N] * 0.10 + signal.fftconvolve(voice, ir(rng, 1.6, 2.5, 3500))[:N] * HALL
    act = np.zeros(N)
    for s, e in spans: act[int(max(0, s - 0.3) * SR):int((e + 0.25) * SR)] = 1.0
    v *= 10 ** (-14.5 / 20) / np.sqrt(np.mean(voice[act > 0.5] ** 2))
    bed = mix.mean(axis=1) - v
    for i, (s, e) in enumerate(spans):
        a, b = int(s * SR), int(e * SR); w = SR // 2
        worst = min(db(v[k:k + w]) - db(bed[k:k + w]) for k in range(a, max(a + 1, b - w), w // 2) if db(v[k:k + w]) > -30) if b - a > w else db(v[a:b]) - db(bed[a:b])
        R.append(dict(sec=sec, line=i, t=round(s, 2), snr=round(db(v[a:b]) - db(bed[a:b]), 1), worst=round(float(worst), 1), bed=round(db(bed[a:b]), 1)))
json.dump(R, open(sys.argv[1], 'w'))
s = sorted(R, key=lambda r: r['worst']); print('lines', len(R), 'median snr', np.median([r['snr'] for r in R]), 'min snr', min(r['snr'] for r in R))
for r in s[:15]: print(r)
