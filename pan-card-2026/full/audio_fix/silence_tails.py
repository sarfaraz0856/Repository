"""Silence non-speech leftovers at the end of voice-line pieces (a grunt / blip that the TTS adds after a pause).
Line length never changes: the leftover is replaced by silence, so the timeline and the picture stay as they are.

  python silence_tails.py <in_dir> <out_dir> <spec.json>

spec.json: {"zero": [[line, from_s, to_s|null], ...],        # silence from_s..to_s (null = end of line), 15 ms fade-out before
            "shift": [[line, keep_until_s, old_start_s, new_start_s], ...]}   # drop keep_until..old_start, move the rest
                                                                             # to new_start, pad the end to the old length
Every 'from_s' / 'keep_until_s' must lie in a quiet spot (asserted: level there is at least 28 dB under speech level).
"""
import glob, json, os, shutil, sys
import numpy as np, soundfile as sf

src, dst, spec = sys.argv[1], sys.argv[2], json.load(open(sys.argv[3]))
os.makedirs(dst, exist_ok=True)
for p in glob.glob(f"{src}/line_*.wav"):
    shutil.copy(p, dst)


def lvl(a, sr, t, ref):
    i = int(t * sr); h = int(0.01 * sr)
    return 20 * np.log10(np.sqrt((a[max(0, i - h):i + h] ** 2).mean()) / ref + 1e-9)


def fade_out(a, sr, t, ms=15):
    i = int(t * sr); f = int(ms / 1000 * sr)
    a[i - f:i] *= (0.5 * (1 + np.cos(np.linspace(0, np.pi, f)))).astype(np.float32)


for n, t0, t1 in spec.get("zero", []):
    p = f"{dst}/line_{n:03d}.wav"; a, sr = sf.read(p, dtype="float32"); ref = np.sqrt((a[np.abs(a) > 0.02] ** 2).mean())
    L = lvl(a, sr, t0, ref); assert L < -28, (n, t0, round(float(L), 1))
    e = len(a) if t1 is None else int(t1 * sr)
    removed = a[int(t0 * sr):e].copy()
    fade_out(a, sr, t0); a[int(t0 * sr):e] = 0
    sf.write(p, a, sr, subtype=sf.info(p).subtype)
    pk = 20 * np.log10(np.abs(removed).max() / ref + 1e-9) if len(removed) else -99
    print(f"line {n}: silenced {t0:.2f}-{e / sr:.2f} s (level at cut {L:.0f} dB, removed peak {pk:.0f} dB re speech)")
for n, keep, old, new in spec.get("shift", []):
    p = f"{dst}/line_{n:03d}.wav"; a, sr = sf.read(p, dtype="float32"); ref = np.sqrt((a[np.abs(a) > 0.02] ** 2).mean())
    L = lvl(a, sr, keep, ref); assert L < -28, (n, keep, round(float(L), 1))
    assert keep < new <= old
    fade_out(a, sr, keep)
    out = np.zeros(len(a), np.float32); k = int(keep * sr); o = int(old * sr); s = int(new * sr)
    out[:k] = a[:k]; rest = a[o:]; out[s:s + len(rest)] = rest
    sf.write(p, out, sr, subtype=sf.info(p).subtype)
    print(f"line {n}: dropped {keep:.2f}-{old:.2f} s, second part now starts at {new:.2f} s, speech ends {(s + len(rest)) / sr:.2f} s, length kept {len(out) / sr:.2f} s")
