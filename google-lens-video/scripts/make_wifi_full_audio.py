"""Wi-Fi & Internet FULL soundtrack (scene 1 keeps the sample's SFX): A minor ~76 BPM ambient (FM electric piano, soft sub pulse, shimmering bell arps),
underwater SFX palette (sonar ping, bubbles, data blips, dive whoosh), voice with smooth ducking, -14 LUFS.
Deliberately different from the Maps (G major plucked guitar) / OTP / UPI / FASTag palettes."""
import json, os, subprocess, wave
import numpy as np

ROOT = os.path.join(os.path.dirname(__file__), '..')
SR = 48000
T = json.load(open(os.path.join(ROOT, 'src', 'wifi', 'full_timeline.json')))
B = json.load(open(os.path.join(ROOT, 'src', 'wifi', 'timeline.json')))['beats']
FPS = T['fps']; DUR = T['durationInFrames'] / FPS; N = int(DUR * SR)
CUES = [q for s in T['scenes'] for q in s['cues']]
fr = lambda x: x / FPS
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(7)
ta = lambda n: np.arange(n) / SR


def add(sig, start, gain=1.0, pan=0.0):
    i = int(start * SR)
    if i >= N: return
    n = min(len(sig), N - i)
    L[i:i + n] += sig[:n] * gain * np.cos((pan + 1) * np.pi / 4) * np.sqrt(2)
    R[i:i + n] += sig[:n] * gain * np.sin((pan + 1) * np.pi / 4) * np.sqrt(2)


def hz(n):  # midi -> Hz
    return 440.0 * 2 ** ((n - 69) / 12)


def epiano(f0, dur):  # 2-op FM electric piano
    n = int(dur * SR); t = ta(n)
    idx = 2.2 * np.exp(-t * 4.5)
    s = np.sin(2 * np.pi * f0 * t + idx * np.sin(2 * np.pi * f0 * t))
    s += 0.25 * np.sin(2 * np.pi * 2 * f0 * t) * np.exp(-t * 3)
    return s * np.exp(-t * 1.1) * np.clip(t / 0.006, 0, 1) * np.clip((dur - t) / 0.3, 0, 1)


def bell(f0, dur=2.5):
    n = int(dur * SR); t = ta(n)
    s = np.sin(2 * np.pi * f0 * t + 1.4 * np.exp(-t * 2) * np.sin(2 * np.pi * f0 * 3.5 * t))
    return s * np.exp(-t * 2.2) * np.clip(t / 0.003, 0, 1)


def lowpass(x, fc):
    X = np.fft.rfft(x); fq = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(X / np.sqrt(1 + (fq / fc) ** 4), len(x))


# ---------------- music bed: Am – F – C – G (one chord per bar), 76 BPM
BPM = 76; beat = 60 / BPM; bar = 4 * beat
PROGS = [([[57, 60, 64, 69], [53, 57, 60, 65], [48, 55, 60, 64], [55, 59, 62, 67]], [45, 41, 48, 43]),
         ([[53, 57, 60, 64], [55, 59, 62, 67], [57, 60, 64, 67], [52, 55, 59, 64]], [41, 43, 45, 40]),
         ([[50, 53, 57, 60], [57, 60, 64, 69], [53, 57, 60, 65], [55, 59, 62, 67]], [38, 45, 41, 43])]
start = 0.4
t0 = start; k = 0
while t0 < DUR:
    sec = (k // 16) % 3; prog, roots = PROGS[sec]; ch = prog[k % 4]
    for j, m in enumerate(ch):
        add(epiano(hz(m), bar + 0.4), t0 + j * 0.02, 0.05, pan=-0.3 + 0.2 * j)
    # sub pulse on beats 1 and 3
    for q in (0, 2):
        n = int(beat * 1.6 * SR); t = ta(n)
        add(np.sin(2 * np.pi * hz(roots[k % 4] - 12) * t) * np.exp(-t * 2.2) * np.clip(t / 0.02, 0, 1), t0 + q * beat, 0.16)
    # bell arpeggio in 8ths (soft), sparser in the first bar
    if k >= 1 and (k // 8) % 3 != 2:
        for e in range(8):
            if rng.random() < (0.7 if k < 12 else 0.4):
                m = ch[(e * 2 + k) % 4] + 12
                add(bell(hz(m), 1.8), t0 + e * beat / 2, 0.018, pan=np.sin(e) * 0.6)
    t0 += bar; k += 1

# ---------------- SFX
def sonar(t, g=0.06, f0=1180):
    n = int(2.2 * SR); tt = ta(n)
    s = np.sin(2 * np.pi * f0 * tt) * np.exp(-tt * 2.4) * np.clip(tt / 0.004, 0, 1)
    echo = np.zeros(n); d = int(0.32 * SR); echo[d:] = s[:-d] * 0.35
    add(s + echo, t, g)


def bubbles(t, count=10, g=0.03):
    for i in range(count):
        n = int(0.09 * SR); tt = ta(n); f = 500 + rng.random() * 900
        s = np.sin(2 * np.pi * np.cumsum(f * (1 + 1.5 * tt / 0.09)) / SR) * np.sin(np.pi * tt / 0.09)
        add(s, t + rng.random() * 0.9, g * (0.5 + rng.random()), pan=rng.uniform(-0.7, 0.7))


def blip(t, f0=1600, g=0.03):
    n = int(0.06 * SR); tt = ta(n); add(np.sin(2 * np.pi * f0 * tt) * np.exp(-tt * 70), t, g)


def whoosh(t, dur, f_lo, f_hi, g):
    n = int(dur * SR); x = rng.standard_normal(n)
    X = np.fft.rfft(x); fq = np.fft.rfftfreq(n, 1 / SR); X[(fq < f_lo) | (fq > f_hi)] = 0
    add(np.fft.irfft(X, n) * np.sin(np.pi * np.linspace(0, 1, n)) ** 1.5, t, g)


blip(fr(B['click']), 1300, 0.05); blip(fr(B['click']) + 0.07, 1700, 0.04)
whoosh(fr(B['zoom']), 1.6, 200, 2500, 0.05)
sonar(fr(B['server']) - 0.1, 0.05, 990)
for i in range(6): blip(fr(B['km']) + i * 0.09, 1200 + i * 90, 0.018)
whoosh(fr(B['dive']), 1.4, 80, 900, 0.09); bubbles(fr(B['dive']) + 0.3, 14, 0.03)
sonar(fr(B['cable']), 0.045)
for i in range(5): blip(fr(B['light']) + i * 0.12, 2100, 0.015)
whoosh(fr(B['router']) - 0.55, 0.7, 1500, 7000, 0.035)
for i in range(3): sonar(fr(B['waves']) + i * 0.5, 0.02, 1500 + i * 120)
blip(fr(B['device']) + 0.4, 1760, 0.04); blip(fr(B['device']) + 0.52, 2350, 0.035)
whoosh(fr(B['title']) - 0.5, 0.9, 1500, 7000, 0.04)
# title swell: Am add9 bells
for j, m in enumerate([69, 72, 76, 71, 81]): add(bell(hz(m), 3.0), fr(B['title']) + 0.9 + j * 0.11, 0.03, pan=-0.4 + 0.2 * j)

for sc in T['scenes'][1:]:
    t = fr(sc['from'])
    whoosh(t - 0.35, 0.8, 600, 5000, 0.035)
    for j, m in enumerate([69, 76, 81]): add(bell(hz(m), 2.6), t + 0.25 + j * 0.1, 0.022, pan=-0.3 + 0.3 * j)

# ---------------- master: fade, lowpass bed, voice + ducking, -14 LUFS
t_all = np.arange(N) / SR
fade = np.clip((DUR - t_all) / 1.4, 0, 1) * np.clip(t_all / 0.5, 0, 1); L *= fade; R *= fade
L = lowpass(L, 7000); R = lowpass(R, 7000)
pk = max(np.abs(L).max(), np.abs(R).max()); L /= pk; R /= pk
voice = np.zeros(N)
for q in CUES:
    p = os.path.join(ROOT, 'public', q['file'])
    if not os.path.exists(p): continue
    with wave.open(p, 'rb') as wv:
        x = np.frombuffer(wv.readframes(wv.getnframes()), np.int16).astype(float) / 32768
        if wv.getframerate() != SR: x = np.interp(np.arange(int(len(x) * SR / wv.getframerate())) * wv.getframerate() / SR, np.arange(len(x)), x)
    # level-match every line on its speech loudness (median of voiced 10 ms frames), not on its peak,
    # so no line sounds louder or softer than its neighbours; then a soft knee keeps rare peaks below 1
    h = SR // 100; fdb = 20 * np.log10(np.sqrt((x[:len(x) // h * h].reshape(-1, h) ** 2).mean(1)) + 1e-9)
    x *= 10 ** ((-15.0 - np.median(fdb[fdb > fdb.max() - 25])) / 20)
    ax = np.abs(x); x = np.where(ax < 0.8, x, np.sign(x) * (0.8 + 0.2 * np.tanh((ax - 0.8) / 0.2)))
    i = int(fr(q['from']) * SR); m = min(len(x), N - i); voice[i:i + m] += x[:m]
hop = SR // 100; nf = N // hop
rms = np.sqrt((voice[:nf * hop] ** 2).reshape(nf, hop).mean(1))
gate = (np.convolve(rms, np.ones(5) / 5, 'same') > 0.02).astype(float)
gate = (np.convolve(gate, np.ones(120), 'same') > 0).astype(float)
act = np.convolve(gate, np.hanning(60) / np.hanning(60).sum(), 'same')
act = np.interp(np.arange(N) / hop, np.arange(nf), act)
MUSIC, DEPTH = 0.17, 0.57  # same quiet level the creator approved on the Maps video
duck = 1 - DEPTH * np.clip(act, 0, 1)
L *= duck * MUSIC; R *= duck * MUSIC; L += voice * 0.9; R += voice * 0.9
pk = max(np.abs(L).max(), np.abs(R).max()); L /= pk; R /= pk; L *= 0.84; R *= 0.84
tmp = os.path.join(ROOT, 'public', 'wifi', '_pre.wav')
with wave.open(tmp, 'wb') as wv:
    wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(SR); wv.writeframes((np.stack([L, R], 1) * 32767).astype(np.int16).tobytes())
out = os.path.join(ROOT, 'public', 'wifi', 'full_soundtrack.wav')
subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', tmp, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), '-ac', '2', '-c:a', 'pcm_s16le', out], check=True)
os.remove(tmp); print('wrote', out, round(DUR, 1), 's')
