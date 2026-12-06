import json, sys, numpy as np, soundfile as sf, librosa
def mavg(x, k):
    c = np.cumsum(np.concatenate([[0], x])); k = int(k)
    y = (c[k:] - c[:-k]) / k
    return np.concatenate([np.full(k // 2, y[0]), y, np.full(len(x) - len(y) - k // 2, y[-1])])
SR = 48000
lines = [librosa.load(f'voice_out/line_{i:03d}.wav', sr=SR)[0] for i in range(1, 7)]
LEAD = 0.6; GAPS = [0.35, 0.45, 0.6, 1.1, 0.4]
starts, t = [], 0.0
for i, w in enumerate(lines):
    starts.append(t); t += len(w) / SR + (GAPS[i] if i < 5 else 0)
TL = {'lead': LEAD, 'lines': [{'s': round(s, 3), 'd': round(len(w) / SR, 3)} for s, w in zip(starts, lines)]}
json.dump(TL, open('../video/src/timeline.json', 'w'))
L = lambda i, f=0: LEAD + TL['lines'][i]['s'] + f * TL['lines'][i]['d']
AUDIO_END = L(5, 1); TOTAL = AUDIO_END + 0.7 + 2.6
n = int(np.ceil(TOTAL * SR)) + SR
voice = np.zeros(n)
for s, w in zip(starts, lines):
    a = int((LEAD + s) * SR); voice[a:a + len(w)] += w
# music: soft pad Cmaj7-Am7-Fmaj7-G6, 4s each
tt = np.arange(n) / SR
chords = [[261.63, 329.63, 392.0, 493.88], [220.0, 261.63, 329.63, 392.0], [174.61, 220.0, 261.63, 329.63], [196.0, 246.94, 293.66, 329.63]]
pad = np.zeros(n); seg = 4 * SR
for k in range(0, n, seg):
    ch = chords[(k // seg) % 4]; m = min(seg + SR // 2, n - k); x = np.arange(m) / SR
    env = np.minimum(1, x / 0.8) * np.minimum(1, np.maximum(0, (seg / SR + 0.5 - x) / 0.8))
    s = sum(np.sin(2 * np.pi * f * x) * 0.6 + 0.25 * np.sin(2 * np.pi * f * 2 * x) for f in ch)
    s += 0.5 * np.sin(2 * np.pi * ch[0] / 2 * x)
    pad[k:k + m] += s * env
# gentle pulse
pulse = np.zeros(n)
for b in np.arange(0, TOTAL, 0.5):
    a = int(b * SR); m = min(int(0.25 * SR), n - a); x = np.arange(m) / SR
    pulse[a:a + m] += np.sin(2 * np.pi * 523.25 * (1 if int(b * 2) % 4 else 1.5) * x) * np.exp(-x * 14) * 0.5
music = pad / np.abs(pad).max() + pulse * 0.35
fade = np.minimum(1, tt / 1.0) * np.clip((TOTAL - tt) / 1.5, 0, 1)
music = music * fade
music /= np.abs(music).max()
# duck under voice
env = mavg(np.abs(voice), 0.2 * SR)
duck = np.where(env > 0.01, 0.55, 1.0); duck = mavg(duck, 0.3 * SR)
music *= 10 ** (-27 / 20) * duck
# sfx
sfx = np.zeros(n); rng = np.random.default_rng(1)
def click(at, g=0.35):
    a = int(at * SR); x = np.arange(int(0.03 * SR)) / SR
    c = (rng.standard_normal(len(x)) * 0.5 + np.sin(2 * np.pi * 2200 * x)) * np.exp(-x * 260) * g
    sfx[a:a + len(c)] += c[:max(0, n - a)]
d4 = TL['lines'][3]['d']; a4 = L(3)
kStart = a4 + 0.22 * d4; kWord = a4 + 0.5 * d4; kSplashB = kWord + 0.12 + 0.75
kBlank = max(L(3, 0.86), kSplashB + 0.9); kDoc = kBlank + 0.3
kTypeA = kStart + 0.25; kTypeDocA = kDoc + 0.35; kTypeDocB = min(kTypeDocA + 0.9, L(4) + 0.2)
for at in [kStart, kWord, kBlank, kDoc + 0.3, L(5, 0.2), L(5, 0.66), L(5, 0.84)]: click(at)
for i in range(4): click(kTypeA + i * 0.11, 0.15)
for i in range(21): click(kTypeDocA + i * (kTypeDocB - kTypeDocA) / 21, 0.12)
mix = voice + music + sfx
mix = mix[:int(TOTAL * SR)]
mix /= max(1, np.abs(mix).max() / 0.95)
sf.write('../video/mix.wav', mix.astype(np.float32), SR)
print(json.dumps(TL), 'TOTAL', round(TOTAL, 2))
