import json, numpy as np, soundfile as sf, librosa, os
D = os.path.dirname(os.path.abspath(__file__))
SR = 48000
TL = json.load(open(f'{D}/timeline.json')); FX = json.load(open(f'{D}/sfx.json'))
TOTAL = TL['total']; n = int(np.ceil(TOTAL * SR)) + SR
def mavg(x, k):
    k = max(1, int(k)); c = np.cumsum(np.concatenate([[0], x])); y = (c[k:] - c[:-k]) / k
    return np.concatenate([np.full(k // 2, y[0]), y, np.full(len(x) - len(y) - k // 2, y[-1])])
voice = np.zeros(n)
for bid, b in TL['beats'].items():
    w = librosa.load(f'{D}/clean/{bid}.wav', sr=SR)[0]
    a = int(b['s'] * SR); voice[a:a + len(w)] += w[:n - a]
# ---- music: warm pad, 8-chord progression, soft pluck arpeggio, all lowpassed
tt = np.arange(n) / SR
prog = [[261.63, 329.63, 392.0, 493.88], [220.0, 261.63, 329.63, 392.0], [174.61, 220.0, 261.63, 329.63], [196.0, 246.94, 293.66, 392.0],
        [164.81, 196.0, 246.94, 329.63], [220.0, 261.63, 329.63, 440.0], [174.61, 220.0, 293.66, 349.23], [196.0, 246.94, 293.66, 349.23]]
BAR = 4.0; pad = np.zeros(n); arp = np.zeros(n); seg = int(BAR * SR)
for k in range(0, n, seg):
    ch = prog[(k // seg) % 8]; m = min(seg + SR, n - k); x = np.arange(m) / SR
    env = np.minimum(1, x / 1.0) * np.clip((BAR + 0.8 - x) / 1.0, 0, 1)
    s = sum(np.sin(2 * np.pi * f * x + 0.3 * np.sin(2 * np.pi * 0.2 * x)) + 0.18 * np.sin(2 * np.pi * 2 * f * x) for f in ch) + 0.6 * np.sin(2 * np.pi * ch[0] / 2 * x)
    pad[k:k + m] += s * env
    for j in range(8):  # eighth-note arpeggio
        a = k + int(j * BAR / 8 * SR); mm = min(int(0.45 * SR), n - a)
        if mm <= 0: continue
        xx = np.arange(mm) / SR; f = ch[[0, 1, 2, 3, 2, 1, 2, 3][j]] * 2
        arp[a:a + mm] += np.sin(2 * np.pi * f * xx) * np.exp(-xx * 7) * (0.9 if j % 4 == 0 else 0.6)
music = pad / np.abs(pad).max() * 0.8 + arp / np.abs(arp).max() * 0.35
# one-pole lowpass ~1.8kHz
al = np.exp(-2 * np.pi * 1800 / SR)
from scipy.signal import lfilter
music = lfilter([1 - al], [1, -al], music)
music /= np.abs(music).max()
fade = np.minimum(1, tt / 1.5) * np.clip((TOTAL - tt) / 2.5, 0, 1)
env = mavg(np.abs(voice), 0.25 * SR)
duck = mavg(np.where(env > 0.008, 0.5, 1.0), 0.4 * SR)
music *= fade * duck * 10 ** (-26 / 20)
# ---- sfx
sfx = np.zeros(n); rng = np.random.default_rng(7)
def put(at, sig):
    a = int(at * SR)
    if a < 0 or a >= n: return
    sfx[a:a + len(sig)] += sig[:n - a]
from scipy.signal import butter, sosfilt
def bp(x, lo, hi): return sosfilt(butter(2, [lo, hi], btype='band', fs=SR, output='sos'), x)
def shape(sig, peak): return sig / np.abs(sig).max() * peak
GAIN = 10 ** (15 / 20)   # stem gain applied in the master; peaks below are given as FINAL levels
def mclick(final_peak=0.08):   # soft mouse click: short band-limited tick, no hiss (about -22 dBFS)
    m = int(0.04 * SR); x = np.arange(m) / SR
    c = bp(rng.standard_normal(m), 700, 3200) * np.exp(-x * 260) + 0.5 * np.sin(2 * np.pi * 1900 * x) * np.exp(-x * 320)
    return shape(c * np.minimum(1, x / 0.0008), final_peak / GAIN)
def key(final_peak=0.05):      # soft, dull key "thock" (about -26 dBFS in pauses)
    m = int(0.06 * SR); x = np.arange(m) / SR; f = rng.uniform(900, 1500)
    c = bp(rng.standard_normal(m), 350, 2400) * np.exp(-x * 170) + 0.6 * np.sin(2 * np.pi * f * x) * np.exp(-x * 200)
    return shape(c * np.minimum(1, x / 0.001), final_peak / GAIN * rng.uniform(0.75, 1.0))
# keys: at most ~6 per second. Scroll-wheel ratchet removed (it was a burst of 6 clicks at 16 per second).
keys_kept = []; last = -9; clicks = np.zeros(n)
def put2(buf, at, sig):
    a = int(at * SR)
    if 0 <= a < n: buf[a:a + len(sig)] += sig[:n - a]
keyb = np.zeros(n)
for t, k in sorted(FX['sfx']):
    if k == 'key':
        if t - last >= 0.16: keys_kept.append(t); last = t
    elif k == 'click': put2(clicks, t, mclick())
    elif k == 'release': put2(clicks, t, mclick(0.045))
for t in keys_kept: put2(keyb, t, key())
# real ducking under the voice (applies to the final level, nothing is pushed into a limiter any more)
vact = mavg(np.where(env > 0.008, 1.0, 0.0), 0.2 * SR)
sfx += keyb * (1 - 0.6 * vact) + clicks * (1 - 0.35 * vact)
# soft whoosh on topic chips
WH = 0.45
for c in FX['chips']:
    m = int(0.6 * SR); x = np.arange(m) / SR
    nz = mavg(rng.standard_normal(m), 12)
    al3 = np.exp(-2 * np.pi * 1500 / SR); put(c['t'] - 0.15, lfilter([1 - al3], [1, -al3], lfilter([1 - al3], [1, -al3], nz)) * np.sin(np.pi * x / 0.6) ** 2 * 0.06 * WH)
sf.write(f'{D}/sfx_stem.wav', sfx[:int(TOTAL*SR)].astype(np.float32), SR); sf.write(f'{D}/voice_stem.wav', voice[:int(TOTAL*SR)].astype(np.float32), SR); sf.write(f'{D}/bed_stem.wav', (music+sfx)[:int(TOTAL*SR)].astype(np.float32), SR)
mix = voice + music + sfx
mix = mix[:int(TOTAL * SR)]
mix /= max(1, np.abs(mix).max() / 0.97)
sf.write(f'{D}/mix_full4.wav', mix.astype(np.float32), SR)
print('TOTAL', TOTAL)
