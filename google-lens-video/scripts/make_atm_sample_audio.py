"""ATM sample soundtrack: F major ~96 BPM late-night lounge (soft felt piano, round pizzicato bass, sparse vibraphone),
street / machine SFX palette (night air, card slide, soft keypad tones, note-counter rustle, approval stamp, rolling shutter),
voice with smooth ducking, -14 LUFS. Deliberately different from Wi-Fi (A minor e-piano + bells), Maps (G major plucked guitar)
and the UPI / FASTag / OTP pad + pluck loops."""
import json, os, subprocess, wave
import numpy as np

ROOT = os.path.join(os.path.dirname(__file__), '..')
SR = 48000
T = json.load(open(os.path.join(ROOT, 'src', 'atm', 'timeline.json')))
FPS = T['fps']; B = T['beats']; DUR = T['durationInFrames'] / FPS; N = int(DUR * SR)
fr = lambda x: x / FPS
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(11)
ta = lambda n: np.arange(n) / SR


def add(sig, start, gain=1.0, pan=0.0):
    i = int(start * SR)
    if i >= N or i + len(sig) <= 0: return
    if i < 0: sig = sig[-i:]; i = 0
    n = min(len(sig), N - i)
    L[i:i + n] += sig[:n] * gain * np.cos((pan + 1) * np.pi / 4) * np.sqrt(2)
    R[i:i + n] += sig[:n] * gain * np.sin((pan + 1) * np.pi / 4) * np.sqrt(2)


hz = lambda n: 440.0 * 2 ** ((n - 69) / 12)


def lowpass(x, fc):
    X = np.fft.rfft(x); fq = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(X / np.sqrt(1 + (fq / fc) ** 4), len(x))


def band(n, lo, hi):
    x = rng.standard_normal(n); X = np.fft.rfft(x); fq = np.fft.rfftfreq(n, 1 / SR); X[(fq < lo) | (fq > hi)] = 0
    y = np.fft.irfft(X, n); return y / (np.abs(y).max() + 1e-9)


def felt(f0, dur, vel=1.0):  # soft felt piano: few harmonics, quick soft attack, warm decay
    n = int(dur * SR); t = ta(n)
    s = sum(a * np.sin(2 * np.pi * f0 * k * t * (1 + 0.0004 * k)) * np.exp(-t * (1.2 + 1.3 * k)) for k, a in ((1, 1), (2, 0.35), (3, 0.12), (4, 0.05)))
    return s * vel * np.clip(t / 0.012, 0, 1) * np.clip((dur - t) / 0.25, 0, 1)


def pizz(f0, dur=0.9):
    n = int(dur * SR); t = ta(n)
    f = f0 * (1 + 0.02 * np.exp(-t * 40))
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.3 * np.sin(4 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)
    return s * np.exp(-t * 4.5) * np.clip(t / 0.004, 0, 1)


def vibe(f0, dur=2.2):
    n = int(dur * SR); t = ta(n)
    s = (np.sin(2 * np.pi * f0 * t) + 0.25 * np.sin(2 * np.pi * 4 * f0 * t) * np.exp(-t * 6)) * np.exp(-t * 1.6)
    return s * (1 + 0.25 * np.sin(2 * np.pi * 5.2 * t)) * np.clip(t / 0.003, 0, 1)


# ---------------- music: F – Dm – Bb – C (one chord per bar), 96 BPM, enters softly after the street ambience
BPM = 96; beat = 60 / BPM; bar = 4 * beat
CH = [[53, 57, 60, 64], [50, 53, 57, 60], [46, 50, 53, 57], [48, 52, 55, 58]]
ROOTS = [41, 38, 34, 36]
t0 = 1.2; k = 0
while t0 < DUR:
    ch = CH[k % 4]; v = 0.6 if k == 0 else 1.0
    for j, m in enumerate(ch):  # rolled chord on 1, light re-voice on the "and" of 3
        add(felt(hz(m + 12), bar + 0.5, v), t0 + j * 0.03, 0.045, pan=-0.35 + 0.22 * j)
    for j, m in enumerate(ch[1:]):
        add(felt(hz(m + 12), 1.2, 0.6 * v), t0 + 2.5 * beat + j * 0.02, 0.028, pan=0.2 - 0.2 * j)
    if k >= 1:  # walking pizzicato bass
        walk = [ROOTS[k % 4], ROOTS[k % 4] + 7, ROOTS[k % 4] + 12, ROOTS[(k + 1) % 4] - 1]
        for q, m in enumerate(walk):
            add(pizz(hz(m)), t0 + q * beat, 0.16)
    if k >= 2 and k % 2 == 0:  # sparse vibraphone answer
        for e, m in enumerate([ch[3] + 12, ch[2] + 12, ch[1] + 24]):
            add(vibe(hz(m)), t0 + 2 * beat + e * beat / 2, 0.02, pan=0.5 - 0.5 * e)
    t0 += bar; k += 1

# ---------------- SFX
def whoosh(t, dur, lo, hi, g, pan=0.0):
    n = int(dur * SR); add(band(n, lo, hi) * np.sin(np.pi * np.linspace(0, 1, n)) ** 1.6, t, g, pan)


def thump(t, g, f0=95):
    n = int(0.35 * SR); tt = ta(n)
    add(np.sin(2 * np.pi * f0 * tt * (1 - 0.3 * tt)) * np.exp(-tt * 14) + 0.2 * band(n, 100, 900) * np.exp(-tt * 30), t, g)


def tone(t, f0, g, dur=0.16):
    n = int(dur * SR); tt = ta(n)
    add((np.sin(2 * np.pi * f0 * tt) + 0.3 * np.sin(2 * np.pi * 1.5 * f0 * tt)) * np.exp(-tt * 22) * np.clip(tt / 0.003, 0, 1), t, g)


def rustle(t, count, g, gap=0.055):
    for i in range(count):
        n = int(0.05 * SR); tt = ta(n)
        add(band(n, 700, 3200) * np.exp(-tt * 60), t + i * gap + rng.random() * 0.01, g * (0.7 + 0.3 * rng.random()), pan=rng.uniform(-0.2, 0.2))


def chime(t, g):
    for j, m in enumerate([84, 91]): add(vibe(hz(m), 1.2), t + j * 0.08, g)


# night air under the street scene
n = int(fr(B['zoom']) * SR) + SR
air = band(n, 120, 900) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.13 * ta(n))); air *= np.clip(ta(n) / 1.5, 0, 1) * np.clip((n / SR - ta(n)) / 1.0, 0, 1)
add(air, 0, 0.035)
whoosh(fr(B['street']) - 0.4, 1.6, 150, 1400, 0.07, pan=-0.6)               # passing car
for j, m in enumerate([77, 81, 84]): add(vibe(hz(m), 1.6), fr(B['glow']) + j * 0.07, 0.02)  # ATM sign glows
whoosh(fr(B['zoom']) - 0.2, 1.0, 300, 4000, 0.05)                            # push-in
whoosh(fr(B['card']) - 0.25, 0.45, 1500, 6000, 0.04, pan=0.4); thump(fr(B['card']) + 0.25, 0.08, 140)  # card slides in, latch
for i in range(4): tone(fr(B['pin']) + i * 7 / FPS, 1046 if i % 2 else 932, 0.03)                    # soft keypad
rustle(fr(B['cash']) - 0.45, 9, 0.05); thump(fr(B['cash']) + 0.1, 0.05, 180)                         # note counter + slot
whoosh(fr(B['net']) - 0.1, 0.8, 600, 6000, 0.05)                              # diagonal wipe
n = int(1.3 * SR); tt = ta(n)
add(np.sin(2 * np.pi * np.cumsum(500 + 700 * tt / 1.3) / SR) * np.sin(np.pi * tt / 1.3) ** 2, fr(B['net']) + 1.0, 0.025, pan=-0.4)  # request out
add(np.sin(2 * np.pi * np.cumsum(1200 - 700 * tt / 1.3) / SR) * np.sin(np.pi * tt / 1.3) ** 2, fr(B['back']), 0.025, pan=0.4)       # reply back
chime(fr(B['chkPin']), 0.02); chime(fr(B['chkBal']), 0.02)
thump(fr(B['yes']), 0.11, 80)                                                 # APPROVED stamp
rustle(fr(B['count']), 8, 0.035)
# rolling shutter: low rumble with soft slat clicks (low-passed, no harsh ticks)
n = int(1.1 * SR); tt = ta(n)
rum = band(n, 60, 500) * np.sin(np.pi * tt / 1.1) ** 1.2
clk = np.zeros(n)
for i in range(14):
    j = int((0.04 + i * 0.075) * SR); m = min(int(0.02 * SR), n - j)
    clk[j:j + m] += band(m, 300, 1500) * np.exp(-ta(m) * 120)
add(lowpass(rum + 0.6 * clk, 2500), fr(B['title']) + 0.1, 0.09)
for j, m in enumerate([65, 69, 72, 76, 81]): add(vibe(hz(m), 3.0), fr(B['title']) + 1.1 + j * 0.1, 0.028, pan=-0.4 + 0.2 * j)

# ---------------- master: fade, lowpass bed, voice + ducking, -14 LUFS
t_all = np.arange(N) / SR
fade = np.clip((DUR - t_all) / 1.6, 0, 1) * np.clip(t_all / 0.4, 0, 1); L *= fade; R *= fade
L = lowpass(L, 7500); R = lowpass(R, 7500)
pk = max(np.abs(L).max(), np.abs(R).max()); L /= pk; R /= pk
voice = np.zeros(N)
for q in T['cues']:
    p = os.path.join(ROOT, 'public', q['file'])
    if not os.path.exists(p): continue
    with wave.open(p, 'rb') as wv:
        x = np.frombuffer(wv.readframes(wv.getnframes()), np.int16).astype(float) / 32768
        if wv.getframerate() != SR: x = np.interp(np.arange(int(len(x) * SR / wv.getframerate())) * wv.getframerate() / SR, np.arange(len(x)), x)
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
MUSIC, DEPTH = 0.17, 0.57
duck = 1 - DEPTH * np.clip(act, 0, 1)
L *= duck * MUSIC; R *= duck * MUSIC; L += voice * 0.9; R += voice * 0.9
pk = max(np.abs(L).max(), np.abs(R).max()); L /= pk; R /= pk; L *= 0.84; R *= 0.84
os.makedirs(os.path.join(ROOT, 'public', 'atm'), exist_ok=True)
tmp = os.path.join(ROOT, 'public', 'atm', '_pre.wav')
with wave.open(tmp, 'wb') as wv:
    wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(SR); wv.writeframes((np.stack([L, R], 1) * 32767).astype(np.int16).tobytes())
out = os.path.join(ROOT, 'public', 'atm', 'sample_soundtrack.wav')
subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', tmp, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), '-ac', '2', '-c:a', 'pcm_s16le', out], check=True)
os.remove(tmp); print('wrote', out, round(DUR, 1), 's')
