"""Google Maps sample soundtrack – a NEW sound for this video (not the UPI/FASTag/OTP pad+pluck):
G major, 92 BPM, plucked-guitar (Karplus-Strong) arpeggio + warm sine bass + soft kalimba accents,
paper / pin-drop / typing SFX synced to src/maps/timeline.json, narration with smooth ducking, -14 LUFS.
Output: public/maps/sample_soundtrack.wav"""
import json, os, subprocess, wave
import numpy as np

ROOT = os.path.join(os.path.dirname(__file__), '..')
SR = 48000
TL = json.load(open(os.path.join(ROOT, 'src', 'maps', 'timeline.json')))
FPS = TL['fps']; DUR = TL['durationInFrames'] / FPS; N = int(SR * DUR); B = TL['beats']
fr = lambda x: x / FPS
rng = np.random.default_rng(33)
L = np.zeros(N); R = np.zeros(N)


def note(name):
    names = {'C': 0, 'C#': 1, 'D': 2, 'D#': 3, 'E': 4, 'F': 5, 'F#': 6, 'G': 7, 'G#': 8, 'A': 9, 'A#': 10, 'B': 11}
    return 440.0 * 2 ** ((names[name[:-1]] + (int(name[-1]) + 1) * 12 - 69) / 12)


t_arr = lambda n: np.arange(n) / SR
def fft_filter(x, H):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X * H(f), len(x))
lowpass = lambda x, fc, s=4: fft_filter(x, lambda f: 1 / np.sqrt(1 + (f / fc) ** (2 * s)))


def bandpass_sweep(x, f0, f1, q=3.0, block=1024):
    out = np.zeros(len(x) + block); win = np.hanning(block); hop = block // 2
    freqs = np.fft.rfftfreq(block, 1 / SR); xp = np.concatenate([x, np.zeros(block)])
    for b in range(max(1, (len(x) - block) // hop + 1) + 1):
        s = b * hop; p = min(1.0, s / max(1, len(x))); fc = f0 * (f1 / f0) ** p
        out[s:s + block] += np.fft.irfft(np.fft.rfft(xp[s:s + block] * win) * np.exp(-0.5 * ((freqs - fc) / (fc / q)) ** 2), block)
    return out[:len(x)]


def env(n, a, d, s, r):
    e = np.ones(n) * s; ai, di, ri = min(int(a * SR), n), int(d * SR), min(int(r * SR), n)
    e[:ai] = np.linspace(0, 1, ai, endpoint=False)
    if di and ai + di <= n: e[ai:ai + di] = np.linspace(1, s, di)
    if ri: e[n - ri:] *= np.linspace(1, 0, ri) ** 1.5
    return e


def add(sig, start, gain=1.0, pan=0.0):
    i = int(start * SR)
    if i >= N or i < 0: return
    l, r = sig if isinstance(sig, tuple) else (sig, sig)
    n = min(len(l), N - i)
    L[i:i + n] += l[:n] * gain * np.cos((pan + 1) * np.pi / 4) * np.sqrt(2)
    R[i:i + n] += r[:n] * gain * np.sin((pan + 1) * np.pi / 4) * np.sqrt(2)


def pad_voice(freq, dur, detune=0.006):
    n = int(dur * SR); t = t_arr(n); l = np.zeros(n); r = np.zeros(n)
    for k, amp in [(1, 1.0), (2, 0.35), (3, 0.16), (4, 0.08), (5, 0.04)]:
        ph = rng.uniform(0, 2 * np.pi)
        l += amp * np.sin(2 * np.pi * freq * k * (1 - detune) * t + ph); r += amp * np.sin(2 * np.pi * freq * k * (1 + detune) * t + ph * 0.7)
    return l, r


# ---------------- music bed: plucked guitar (Karplus-Strong), bass, kalimba
def pluck(freq, dur, bright=0.5, decay=0.996):
    n = int(dur * SR); L = max(2, int(SR / freq)); y = np.zeros(n + L)
    y[:L] = lowpass(rng.uniform(-1, 1, L * 8), 2000 + 6000 * bright)[:L]
    for s0 in range(L, n + L, L):
        prev = y[s0 - L:s0]; nxt = np.concatenate([prev[1:], prev[-1:]])
        m = min(L, n + L - s0); y[s0:s0 + m] = (decay * 0.5 * (prev + nxt))[:m]
    out = y[:n]; out *= np.clip(np.arange(n) / (0.003 * SR), 0, 1); return out / (np.abs(out).max() + 1e-9)


BEAT = 60 / 92
PROG = [['G2', 'G3', 'B3', 'D4'], ['E2', 'E3', 'G3', 'B3'], ['C3', 'C3', 'E3', 'G3'], ['D3', 'D3', 'F#3', 'A3']]
t_night_end = fr(B['route'])
tt = 0.0; k = 0; cache = {}
while tt < DUR - 0.8:
    bar = int(tt // (4 * BEAT)); ch = PROG[bar % 4]; step = k % 8
    nm = ch[[1, 2, 3, 2, 1, 3, 2, 3][step]]
    if nm not in cache: cache[nm] = pluck(note(nm) * 2, 1.6, 0.45)
    g = 0.05 if tt > t_night_end else 0.035
    add(cache[nm], tt, g * (1.0 if step % 2 == 0 else 0.75), pan=-0.3 if step % 2 else 0.3)
    if step == 0:                                   # bass on every bar
        n = int(4 * BEAT * SR); t = t_arr(n); fb = note(ch[0])
        add(np.sin(2 * np.pi * fb * t) * env(n, 0.02, 0.3, 0.6, 0.5) * 0.9, tt, 0.08)
    tt += BEAT / 2; k += 1


def kalimba(freq, start, g=0.04, pan=0.0):
    n = int(1.4 * SR); t = t_arr(n)
    s_ = (np.sin(2 * np.pi * freq * t) + 0.3 * np.sin(2 * np.pi * freq * 5.4 * t) * np.exp(-t * 25)) * np.exp(-t * 3.5) * np.clip(t / 0.002, 0, 1)
    add(s_, start, g, pan)


# ---------------- effects
def whoosh(dur, f0, f1, gain, start, pan=0.0):
    n = int(dur * SR); add(bandpass_sweep(rng.standard_normal(n), f0, f1, q=2.2) * np.sin(np.pi * np.linspace(0, 1, n)) ** 1.6, start, gain, pan)
def ping(freq, start, gain, decay=6.0, dur=1.2, pan=0.0):
    n = int(dur * SR); t = t_arr(n)
    s = np.sin(2 * np.pi * freq * t) + 0.4 * np.sin(2 * np.pi * freq * 2.01 * t) * np.exp(-t * 4)
    add(s * np.exp(-t * decay) * np.clip(t / 0.004, 0, 1), start, gain, pan)
def pop(start, gain=0.05, freq=900, pan=0.0):
    n = int(0.16 * SR); t = t_arr(n); f = freq * (1 + 0.6 * np.exp(-t * 40)); add(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 28), start, gain, pan)
def chime(start, g=0.05):
    for j, nm in enumerate(['C5', 'E5', 'G5', 'C6']): ping(note(nm), start + j * 0.07, g * 0.7, decay=4)


def paper(start, dur=0.5, g=0.05, pan=0.0):            # paper rustle / slide
    n = int(dur * SR); add(bandpass_sweep(rng.standard_normal(n), 1800, 4200, q=1.5) * np.sin(np.pi * np.linspace(0, 1, n)) ** 2, start, g, pan)
def tick(start, g=0.03):                               # soft typing (wood, not hi-hat)
    n = int(0.04 * SR); t = t_arr(n); add(np.sin(2 * np.pi * 820 * t) * np.exp(-t * 140), start, g)
def thud(start, g=0.12):                               # pin drop
    n = int(0.5 * SR); t = t_arr(n); f0 = 90 * (1 + 0.8 * np.exp(-t * 25)); add(np.sin(2 * np.pi * np.cumsum(f0) / SR) * np.exp(-t * 9), start, g)
f = fr
paper(0.1, 1.2, 0.06)
pop(f(B['dot']), 0.04, 980); kalimba(note('B5'), f(B['dot']) + 0.05, 0.03)
thud(f(B['dest']) + 0.45); kalimba(note('D6'), f(B['dest']) + 0.5, 0.03)
paper(f(B['open']) - 0.1, 0.5, 0.05)
for j in range(0, 26, 2): tick(f(B['search']) + j * 40 / 26 / 30)
whoosh(1.6, 300, 2200, 0.06, f(B['route']))
for j, nm in enumerate(['G5', 'B5', 'D6']): kalimba(note(nm), f(B['route']) + 1.7 + j * 0.09, 0.03)
pop(f(B['traffic']), 0.04, 620)
for j, nm in enumerate(['D6', 'G6']): kalimba(note(nm), f(B['eta']) + j * 0.1, 0.035)
paper(f(B['q1']) - 0.6, 0.4, 0.025)
for k2 in ('q1', 'q2', 'q3'): pop(f(B[k2]), 0.022, 700)
thud(f(B['title']) + 0.55, 0.16); paper(f(B['title']) + 0.3, 0.9, 0.07)
for j, nm in enumerate(['G5', 'B5', 'D6', 'G6']): kalimba(note(nm), f(B['title']) + 1.1 + j * 0.08, 0.035)

# ---------------- master (same as the UPI documentary: gentle low-pass on the bed, smooth ducking)
t_all = np.arange(N) / SR
fade = np.clip((DUR - t_all) / 1.2, 0, 1); L *= fade; R *= fade
L = lowpass(L, 6500, 2); R = lowpass(R, 6500, 2)
pk = max(np.abs(L).max(), np.abs(R).max()); L /= pk; R /= pk
voice = np.zeros(N)
for q in TL['cues']:
    with wave.open(os.path.join(ROOT, 'public', q['file']), 'rb') as wv:
        x = np.frombuffer(wv.readframes(wv.getnframes()), np.int16).astype(float) / 32768
    x /= np.abs(x).max() + 1e-9; i = int(fr(q['from']) * SR); m = min(len(x), N - i); voice[i:i + m] += x[:m]
hop = SR // 100; nf = N // hop
rms = np.sqrt((voice[:nf * hop] ** 2).reshape(nf, hop).mean(1))
gate = (np.convolve(rms, np.ones(5) / 5, 'same') > 0.02).astype(float)
gate = (np.convolve(gate, np.ones(120), 'same') > 0).astype(float)
act = np.convolve(gate, np.hanning(60) / np.hanning(60).sum(), 'same')
act = np.interp(np.arange(N) / hop, np.arange(nf), act)
duck = 1 - 0.45 * np.clip(act, 0, 1)
L *= duck * 0.42; R *= duck * 0.42; L += voice * 0.9; R += voice * 0.9
pk = max(np.abs(L).max(), np.abs(R).max()); L /= pk; R /= pk; L *= 0.84; R *= 0.84
os.makedirs(os.path.join(ROOT, 'public', 'maps'), exist_ok=True)
tmp = os.path.join(ROOT, 'public', 'maps', '_pre.wav')
with wave.open(tmp, 'wb') as wv:
    wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(SR); wv.writeframes((np.stack([L, R], 1) * 32767).astype(np.int16).tobytes())
out = os.path.join(ROOT, 'public', 'maps', 'sample_soundtrack.wav')
subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', tmp, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), '-ac', '2', '-c:a', 'pcm_s16le', out], check=True)
os.remove(tmp); print('wrote', out)
