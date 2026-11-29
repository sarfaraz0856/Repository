"""Full Google Maps documentary soundtrack: scene 1 = the approved sample's music + effects, then a different
progression / playing style per chapter (G / C / Em / D; arpeggio, sparse, pad) on the same plucked-guitar + bass + kalimba
palette, paper-wipe + chime at each chapter, narration with smooth ducking, -14 LUFS.
Output: public/maps/full_soundtrack.wav + narration_only.wav.  MAPS_DUB=en -> English dub (public/maps/vo_en/)."""
import json, os, subprocess, wave
import numpy as np

ROOT = os.path.join(os.path.dirname(__file__), '..')
SR = 48000
DUB = os.environ.get('MAPS_DUB', '')
VO_DIR = 'maps/vo_' + DUB + '/' if DUB else 'maps/vo/'
SUF = '_' + DUB if DUB else ''
FT = json.load(open(os.path.join(ROOT, 'src', 'maps', 'full_timeline.json')))
B = json.load(open(os.path.join(ROOT, 'src', 'maps', 'timeline.json')))['beats']
FPS = FT['fps']; DUR = FT['durationInFrames'] / FPS; N = int(SR * DUR)
SC = FT['scenes']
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


def pluck(freq, dur, bright=0.5, decay=0.996):
    n = int(dur * SR); L = max(2, int(SR / freq)); y = np.zeros(n + L)
    y[:L] = lowpass(rng.uniform(-1, 1, L * 8), 2000 + 6000 * bright)[:L]
    for s0 in range(L, n + L, L):
        prev = y[s0 - L:s0]; nxt = np.concatenate([prev[1:], prev[-1:]])
        m = min(L, n + L - s0); y[s0:s0 + m] = (decay * 0.5 * (prev + nxt))[:m]
    out = y[:n]; out *= np.clip(np.arange(n) / (0.003 * SR), 0, 1); return out / (np.abs(out).max() + 1e-9)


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
# ---------------- music: scene 1 = the approved sample bed; every chapter after it gets its own progression + style
BEAT = 60 / 92
PROGS = {
 'G':  [['G2', 'G3', 'B3', 'D4'], ['E2', 'E3', 'G3', 'B3'], ['C3', 'C3', 'E3', 'G3'], ['D3', 'D3', 'F#3', 'A3']],
 'C':  [['C3', 'C3', 'E3', 'G3'], ['G2', 'G3', 'B3', 'D4'], ['A2', 'A3', 'C4', 'E4'], ['F2', 'F3', 'A3', 'C4']],
 'Em': [['E2', 'E3', 'G3', 'B3'], ['C3', 'C3', 'E3', 'G3'], ['G2', 'G3', 'B3', 'D4'], ['D3', 'D3', 'F#3', 'A3']],
 'D':  [['D3', 'D3', 'F#3', 'A3'], ['A2', 'A3', 'C#4', 'E4'], ['B2', 'B3', 'D4', 'F#4'], ['G2', 'G3', 'B3', 'D4']],
}
STYLE = {'s1': ('G', 'arp'), 's2': ('C', 'arp'), 's3': ('G', 'sparse'), 's4': ('Em', 'pad'), 's5': ('D', 'sparse'), 's6': ('C', 'arp'),
         's7': ('Em', 'sparse'), 's8': ('D', 'arp'), 's9': ('G', 'pad'), 's10': ('C', 'sparse'), 's11': ('D', 'arp'), 's12': ('Em', 'pad'), 's13': ('G', 'arp')}
cache = {}
def pl(nm):
    if nm not in cache: cache[nm] = pluck(note(nm) * 2, 1.6, 0.45)
    return cache[nm]
pL = np.zeros(N); pR = np.zeros(N)
for s in SC:
    a, b = fr(s['from']), fr(s['from'] + s['dur'])
    key, style = STYLE[s['id']]; prog = PROGS[key]
    tt = a; k = 0
    night_end = fr(B['route']) if s['id'] == 's1' else -1
    while tt < b - 0.3:
        bar = int((tt - a) // (4 * BEAT)); ch = prog[bar % 4]; step = k % 8
        if step == 0:
            n = int(4 * BEAT * SR); t = t_arr(n); add(np.sin(2 * np.pi * note(ch[0]) * t) * env(n, 0.02, 0.3, 0.6, 0.5) * 0.9, tt, 0.08)
            if style == 'pad':
                d_ = 4 * BEAT + 0.8; n = int(d_ * SR); ev = env(n, 0.5, 0.4, 0.85, 0.9); i0 = int(tt * SR)
                for nm in ch[1:]:
                    l, r = pad_voice(note(nm), d_); m = min(n, N - i0); pL[i0:i0 + m] += (l * ev)[:m]; pR[i0:i0 + m] += (r * ev)[:m]
        g = (0.035 if tt < night_end else 0.05)
        if style == 'arp':
            nm = ch[[1, 2, 3, 2, 1, 3, 2, 3][step]]; add(pl(nm), tt, g * (1.0 if step % 2 == 0 else 0.75), pan=-0.3 if step % 2 else 0.3)
        elif style == 'sparse' and step % 2 == 0:
            nm = ch[[1, 3, 2, 3][step // 2]]; add(pl(nm), tt, g * 0.9, pan=-0.25 if step % 4 else 0.25)
        elif style == 'pad' and step in (0, 3, 6):
            add(pl(ch[3]), tt, g * 0.55, pan=0.2)
        tt += BEAT / 2; k += 1
add((lowpass(pL, 1500), lowpass(pR, 1500)), 0, 0.03)


# ---------------- scene 1: exactly the sample's effects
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


# ---------------- chapters: paper wipe + title chime; ending
for s in SC[1:]:
    t0 = fr(s['from'])
    paper(t0 - 0.55, 1.0, 0.07); whoosh(0.9, 400, 2600, 0.04, t0 - 0.45)
    kalimba(note('G5'), t0 + 0.15, 0.03); kalimba(note('D6'), t0 + 0.27, 0.028)
s13 = SC[-1]; s13c = lambda i: fr(s13['cues'][i - 1]['from'])
for k2 in range(3): pop(s13c(7) + 0.6 + k2 * 0.9, 0.04, 760)
fin = s13c(9)
for j, nm in enumerate(['G5', 'B5', 'D6', 'G6']): kalimba(note(nm), fin + j * 0.09, 0.035)
n = int(3.0 * SR); t = t_arr(n)
add(sum(np.sin(2 * np.pi * note(nm) * t + i) for i, nm in enumerate(['G3', 'D4', 'G4', 'B4'])) * np.exp(-t * 0.9) * np.clip(t / 0.05, 0, 1), fin + 0.5, 0.02)

# ---------------- master (same as the earlier documentaries: smooth ducking, -14 LUFS)
t_all = np.arange(N) / SR
fade = np.clip((DUR - t_all) / 1.6, 0, 1); fade[:int(0.02 * SR)] *= np.linspace(0, 1, int(0.02 * SR)); L *= fade; R *= fade
L = lowpass(L, 6500, 2); R = lowpass(R, 6500, 2)
pk = max(np.abs(L).max(), np.abs(R).max()); L /= pk; R /= pk
voice = np.zeros(N)
for s in SC:
    for q in s['cues']:
        with wave.open(os.path.join(ROOT, 'public', q['file'].replace('maps/vo/', VO_DIR)), 'rb') as wv:
            x = np.frombuffer(wv.readframes(wv.getnframes()), np.int16).astype(float) / 32768
        x /= np.abs(x).max() + 1e-9; i = int(fr(q['from']) * SR); m = min(len(x), N - i); voice[i:i + m] += x[:m]
hop = SR // 100; nf = N // hop
rms = np.sqrt((voice[:nf * hop] ** 2).reshape(nf, hop).mean(1))
gate = (np.convolve(rms, np.ones(5) / 5, 'same') > 0.02).astype(float)
HOLD = 320 if DUB == 'en' else 120; SMOOTH = 100 if DUB == 'en' else 60
gate = (np.convolve(gate, np.ones(HOLD), 'same') > 0).astype(float)
act = np.convolve(gate, np.hanning(SMOOTH) / np.hanning(SMOOTH).sum(), 'same')
act = np.interp(np.arange(N) / hop, np.arange(nf), act)
MUSIC = float(os.environ.get('MAPS_MUSIC', '0.17')); DEPTH = float(os.environ.get('MAPS_DUCK', '0.57'))  # was 0.42 / 0.45 (creator: music too loud)
duck = 1 - DEPTH * np.clip(act, 0, 1)
L *= duck * MUSIC; R *= duck * MUSIC
_sp = act > 0.9
print('music under speech vs voice: %.1f dB | music between lines vs voice: %.1f dB' % (20 * np.log10(np.sqrt((((L + R) / 2)[_sp] ** 2).mean()) / np.sqrt(((voice[_sp] * 0.9) ** 2).mean())), 20 * np.log10(np.sqrt((((L + R) / 2)[~_sp] ** 2).mean()) / np.sqrt(((voice[_sp] * 0.9) ** 2).mean()))))
L += voice * 0.9; R += voice * 0.9
pk = max(np.abs(L).max(), np.abs(R).max()); L /= pk; R /= pk; L *= 0.84; R *= 0.84


def write(path, l, r):
    with wave.open(path, 'wb') as wv:
        wv.setnchannels(2); wv.setsampwidth(2); wv.setframerate(SR); wv.writeframes((np.stack([l, r], 1) * 32767).astype(np.int16).tobytes())


tmp = os.path.join(ROOT, 'public', 'maps', '_pre.wav'); write(tmp, L, R)
out = os.path.join(ROOT, 'public', 'maps', f'full_soundtrack{SUF}.wav')
subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', tmp, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', str(SR), '-ac', '2', '-c:a', 'pcm_s16le', out], check=True)
os.remove(tmp)
v = voice / (np.abs(voice).max() + 1e-9) * 0.9
tmp2 = os.path.join(ROOT, 'public', 'maps', '_nar.wav'); write(tmp2, v, v)
subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', tmp2, '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', str(SR), '-ac', '1', '-c:a', 'pcm_s16le', os.path.join(ROOT, 'public', 'maps', f'narration_only{SUF}.wav')], check=True)
os.remove(tmp2)
print('wrote', out, f'{DUR:.1f}s')
