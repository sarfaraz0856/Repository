"""Procedural background bed for explainers: soft electric piano, warm pad, bass, light drums and a sparse bell motif.
84 BPM, C major. Stereo. Fully synthesized here, so there is nothing to license.

    from music_bed import make_bed
    bed = make_bed(total_seconds, scene_starts=[0, 38.1, ...])   # float32 array (N, 2), peak about 0.9

Arrangement: 4-bar intro on keys + pad, then bass and hats, then kick and rim. Drums drop out for two bars at every
scene start (a small "breath" that marks the chapter) and the bell motif answers. Two chord loops alternate (A A B A).
"""
import numpy as np

SR = 48000
BPM = 84
PROG_A = [[53, 57, 60, 64], [55, 59, 62, 64], [52, 55, 59, 62], [57, 60, 64, 67]]   # Fmaj7  G6    Em7    Am7
PROG_B = [[50, 53, 57, 60], [55, 59, 62, 65], [52, 55, 60, 64], [57, 60, 64, 67]]   # Dm7    G7    C/E    Am7
BASS_A, BASS_B = [41, 43, 40, 45], [38, 43, 40, 45]


def _hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def _band_noise(rng, n, lo, hi, sr):
    x = rng.standard_normal(n); X = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / sr)
    X[(f < lo) | (f > hi)] = 0
    y = np.fft.irfft(X, n)
    return (y / (np.abs(y).max() + 1e-9)).astype(np.float32)


def make_bed(total_s, scene_starts=(), seed=11, sr=SR):
    rng = np.random.default_rng(seed)
    beat = 60.0 / BPM; bar = 4 * beat
    nbars = int(np.ceil(total_s / bar)) + 1
    N = int(total_s * sr); pad_n = N + sr * 5
    L = np.zeros(pad_n, np.float32); R = np.zeros(pad_n, np.float32)       # dry buses
    SL = np.zeros(pad_n, np.float32); SR_ = np.zeros(pad_n, np.float32)    # reverb send

    def put(sig, t, gain=1.0, pan=0.0, send=0.0):
        a = int(t * sr)
        if a < 0 or a >= pad_n: return
        b = min(pad_n, a + len(sig)); s = sig[:b - a] * gain
        gl, gr = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
        L[a:b] += s * gl; R[a:b] += s * gr
        if send: SL[a:b] += s * gl * send; SR_[a:b] += s * gr * send

    def tt(dur):
        return np.arange(int(dur * sr)) / sr

    def ep(m, dur, vel):          # FM electric piano
        f = _hz(m); t = tt(dur)
        idx = 1.5 * vel * np.exp(-t * 5.0) + 0.22
        car = np.sin(2 * np.pi * f * t + idx * np.sin(2 * np.pi * f * t))
        tine = 0.18 * vel * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t * 16)
        env = (1 - np.exp(-t * 350)) * np.exp(-t * 1.7) * np.minimum(1, (dur - t) / 0.08)
        return ((car + tine) * env * (1 + 0.05 * np.sin(2 * np.pi * 4.6 * t)) * vel).astype(np.float32)

    def pad(m, dur):
        f = _hz(m); t = tt(dur)
        w = np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.004 * t + 1.0) + 0.22 * np.sin(2 * np.pi * 2 * f * t) + 0.08 * np.sin(2 * np.pi * 3 * f * t)
        env = np.minimum(1, t / 0.9) * np.minimum(1, (dur - t) / 1.1)
        return (w * env).astype(np.float32)

    def bass(m, dur, vel):
        f = _hz(m); t = tt(dur)
        w = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 4) + 0.08 * np.sin(2 * np.pi * 3 * f * t) * np.exp(-t * 8)
        env = (1 - np.exp(-t * 200)) * np.exp(-t * 1.4) * np.minimum(1, (dur - t) / 0.06)
        return (np.tanh(1.4 * w * env) * vel).astype(np.float32)

    def bell(m, dur=1.6):
        f = _hz(m); t = tt(dur)
        w = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t * 7) + 0.15 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 3)
        return (w * (1 - np.exp(-t * 500)) * np.exp(-t * 3.2)).astype(np.float32)

    t = tt(0.32); kf = 48 + 80 * np.exp(-t * 28)
    KICK = (np.sin(2 * np.pi * np.cumsum(kf) / sr) * np.exp(-t * 13) * (1 - np.exp(-t * 900))).astype(np.float32)
    t = tt(0.14)
    RIM = (_band_noise(rng, len(t), 1400, 5200, sr) * np.exp(-t * 42) + 0.5 * np.sin(2 * np.pi * 330 * t) * np.exp(-t * 60)).astype(np.float32)
    t = tt(0.06)
    HATS = [(_band_noise(rng, len(t), 7000, 15000, sr) * np.exp(-t * 85)).astype(np.float32) for _ in range(4)]
    t = tt(0.22)
    OHAT = (_band_noise(rng, len(t), 6500, 14000, sr) * np.exp(-t * 16)).astype(np.float32)

    scene_bars = {int(s // bar) for s in scene_starts if s > 1.0}
    quiet = set()
    for b in scene_bars: quiet |= {b, b + 1}
    for b in range(nbars):
        if b % 32 >= 28: quiet.add(b)                      # a 4-bar thin section every 32 bars

    for b in range(nbars):
        t0 = b * bar
        sec = (b // 4) % 4; useB = sec == 2
        ch = (PROG_B if useB else PROG_A)[b % 4]; root = (BASS_B if useB else BASS_A)[b % 4]
        drums = b >= 8 and b not in quiet
        low = b >= 4
        # pad (one octave up, wide)
        for i, m in enumerate(ch):
            put(pad(m + 12, bar + 0.6), t0 - 0.05, 0.05, pan=(-0.6, 0.6, -0.25, 0.25)[i], send=0.6)
        # electric piano: chord on 1, softer re-strike on the "and" of 2, a top-note echo on 4
        for i, m in enumerate(ch):
            put(ep(m, 2.6 * beat, 0.9 * rng.uniform(0.85, 1.0)), t0 + i * 0.012 + rng.uniform(0, 0.004), 0.20, pan=(-0.35, 0.15, -0.1, 0.35)[i], send=0.35)
        for i, m in enumerate(ch[1:]):
            put(ep(m, 1.6 * beat, 0.6 * rng.uniform(0.8, 1.0)), t0 + 2.5 * beat + i * 0.014, 0.15, pan=(0.25, -0.2, 0.1)[i], send=0.35)
        if b % 2 == 1:
            put(ep(ch[-1] + 12, 1.2 * beat, 0.5), t0 + 3.5 * beat, 0.11, pan=0.3, send=0.5)
        # bass
        if low:
            put(bass(root, 2.4 * beat, 1.0), t0, 0.42)
            put(bass(root, 0.9 * beat, 0.7), t0 + 2.5 * beat, 0.36)
            if b % 4 == 3: put(bass(root + 7, 0.5 * beat, 0.6), t0 + 3.5 * beat, 0.3)
        # hats (8ths, light swing) from bar 4, kick + rim from bar 8
        if low and b not in scene_bars:
            for k in range(8):
                sw = 0.055 * beat if k % 2 else 0.0
                put(HATS[int(rng.integers(4))], t0 + k * beat / 2 + sw + rng.uniform(-0.003, 0.003), (0.05 if k % 2 else 0.085) * rng.uniform(0.8, 1.0), pan=0.25)
            if drums and b % 4 == 3: put(OHAT, t0 + 3.5 * beat, 0.05, pan=0.25, send=0.2)
        if drums:
            put(KICK, t0, 0.42); put(KICK, t0 + 2 * beat, 0.36)
            if b % 2 == 1: put(KICK, t0 + 2.75 * beat, 0.22)
            put(RIM, t0 + beat, 0.16, pan=-0.15, send=0.35); put(RIM, t0 + 3 * beat, 0.18, pan=-0.15, send=0.35)
        # bell motif: answers at scene starts and every 4th bar, with a dotted-8th echo
        if b in scene_bars or (b % 4 == 2 and b >= 4):
            phrase = [ch[2] + 12, ch[1] + 12, ch[3] + 12] if b % 8 == 2 else [ch[3] + 12, ch[2] + 12, ch[1] + 12]   # chord tones only
            for i, m in enumerate(phrase):
                tn = t0 + (0.5 + i * 0.75) * beat
                for e in range(3):
                    put(bell(m), tn + e * 0.75 * beat, 0.07 * (0.45 ** e), pan=(-0.4, 0.4, -0.2)[e], send=0.8)

    # reverb: short synthetic room on the send buses
    from scipy.signal import fftconvolve
    ir_t = tt(1.4)
    def ir():
        h = _band_noise(rng, len(ir_t), 180, 6500, sr) * np.exp(-ir_t * 4.2)
        h[: int(0.012 * sr)] = 0
        return (h / np.sqrt((h ** 2).sum())).astype(np.float32)
    L += 0.5 * fftconvolve(SL, ir(), mode="full")[:pad_n].astype(np.float32)
    R += 0.5 * fftconvolve(SR_, ir(), mode="full")[:pad_n].astype(np.float32)

    out = np.stack([L[:N], R[:N]], 1)
    out = np.tanh(out / (np.abs(out).max() + 1e-9) * 1.6) / np.tanh(1.6)     # gentle glue
    return (out * 0.9).astype(np.float32)


if __name__ == "__main__":
    import sys, soundfile as sf
    secs = float(sys.argv[2]) if len(sys.argv) > 2 else 60.0
    sf.write(sys.argv[1], make_bed(secs, scene_starts=[0, 24.0, 44.0]), SR, subtype="PCM_16")
    print("ok", secs)
