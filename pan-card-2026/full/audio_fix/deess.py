"""De-esser for the generated voice lines: tames over-sharp "s / sh" sounds without touching the rest.

Why: the voice lines made with the rebuilt reference sample carry about 4-6 dB more energy above 4.5 kHz
than the lines of the earlier videos (measured on the raw lines), which is heard as hissy "s" sounds.

How: the line is split into a low band and a high band (smooth crossover 3.6-5.2 kHz, done in the frequency
domain so the two bands add back to the original exactly). The high band gets a small fixed cut plus a
level-dependent cut that only acts while the high band is loud (i.e. during "s / sh"). Length, timing and
everything below the crossover stay exactly as they were.

  python deess.py <in_dir> <out_dir> [static_db=-3.0] [thr_db=-1.0] [ratio=2.0]
  python deess.py --stats <dir> [<dir> ...]        # high-band figures of the lines in each directory
"""
import glob, os, sys
import numpy as np, soundfile as sf

LO, HI = 3600.0, 5200.0


def split_bands(x, sr):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / sr)
    h = np.clip((f - LO) / (HI - LO), 0, 1); h = 0.5 - 0.5 * np.cos(np.pi * h)   # raised-cosine high-pass
    hi = np.fft.irfft(X * h, len(x)).astype(np.float32)
    return x - hi, hi


def speech_rms(x):
    v = x[np.abs(x) > 0.02]
    return float(np.sqrt((v ** 2).mean())) if len(v) else 1e-3


def envelope(y, sr, win=0.006, rel=0.035):
    """Level of the band in 1 ms steps: 6 ms RMS, a short look-ahead peak hold (so the cut is already in place
    when the "s" starts) and a one-pole release; returned at the sample rate."""
    hop = max(1, int(sr * 0.001)); w = max(hop, int(sr * win))
    c = np.concatenate([[0.0], np.cumsum(y.astype(np.float64) ** 2)])
    idx = np.arange(0, len(y), hop); a0 = np.maximum(0, idx - w // 2); a1 = np.minimum(len(y), idx + w // 2)
    e = np.sqrt((c[a1] - c[a0]) / np.maximum(1, a1 - a0))
    m = e.copy(); la = w // hop
    for s in range(1, la + 1):
        m[:-s] = np.maximum(m[:-s], e[s:])
    a = float(np.exp(-hop / (sr * rel))); out = np.empty_like(m); p = 0.0
    for i, v in enumerate(m):
        p = v if v > p else a * p + (1 - a) * v
        out[i] = p
    return np.interp(np.arange(len(y)), idx, out).astype(np.float32)


def deess(x, sr, static_db=-3.0, thr_db=-1.0, ratio=2.0, max_cut=12.0):
    lo, hi = split_bands(x, sr)
    ref = speech_rms(x)
    env_db = 20 * np.log10(np.maximum(envelope(hi, sr), 1e-9) / ref)
    over = np.maximum(0.0, env_db - thr_db)
    cut = np.minimum(max_cut, over * (1 - 1 / ratio))
    g = 10 ** ((static_db - cut) / 20)
    return (lo + hi * g).astype(np.float32)


def figures(x, sr):
    x = x / speech_rms(x)
    lo, hi = split_bands(x, sr)
    w = int(sr * 0.02); n = len(x) // w
    env = lambda y: np.sqrt((y[:n * w].reshape(n, w) ** 2).mean(1))
    eh, el = env(hi), env(lo)
    d = np.abs(np.diff(x))
    return dict(hi_p99=round(20 * np.log10(np.quantile(eh, 0.99)), 1), hi_p999=round(20 * np.log10(np.quantile(eh, 0.999)), 1),
                lo_p99=round(20 * np.log10(np.quantile(el, 0.99)), 1), hi_share_db=round(10 * np.log10((hi ** 2).sum() / (x ** 2).sum()), 1))


def read(p):
    a, sr = sf.read(p, dtype='float32')
    return (a.mean(1) if a.ndim > 1 else a), sr


if __name__ == '__main__':
    if sys.argv[1] == '--stats':
        for d in sys.argv[2:]:
            xs = [read(p) for p in sorted(glob.glob(os.path.join(d, 'line_*.wav')))]
            print(d, len(xs), 'lines', figures(np.concatenate([x for x, _ in xs]), xs[0][1]))
        sys.exit()
    src, dst = sys.argv[1], sys.argv[2]
    st = float(sys.argv[3]) if len(sys.argv) > 3 else -3.0
    th = float(sys.argv[4]) if len(sys.argv) > 4 else -1.0
    ra = float(sys.argv[5]) if len(sys.argv) > 5 else 2.0
    os.makedirs(dst, exist_ok=True)
    for p in sorted(glob.glob(os.path.join(src, 'line_*.wav'))):
        x, sr = read(p)
        y = deess(x, sr, st, th, ra)
        assert len(y) == len(x)
        sf.write(os.path.join(dst, os.path.basename(p)), y, sr, subtype='PCM_16')
    print('de-essed', len(glob.glob(os.path.join(dst, 'line_*.wav'))), 'lines ->', dst, f'(static {st} dB, threshold {th} dB, ratio {ra})')
