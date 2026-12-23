"""Find acoustic defects in a narration track: hiss bursts, pops/clicks and buzzy (non-speech) stretches.
These are the faults transcription alone misses, because Whisper often reads through them.
usage: defects.py <voice.wav> <voice.json> <tts.txt>  [or]  defects.py <clip.wav>   (single line, no timing)"""
import sys, json, numpy as np, soundfile as sf

def analyse(y, sr, t0=0.0):
    n_fft, hop = 1024, int(sr * 0.01)
    fr = np.stack([y[i:i + n_fft] * np.hanning(n_fft) for i in range(0, max(1, len(y) - n_fft), hop)])
    S = np.abs(np.fft.rfft(fr, axis=1)) + 1e-10; f = np.fft.rfftfreq(n_fft, 1 / sr)
    hi = S[:, f > 5500].mean(1); lo = S[:, (f > 200) & (f < 3000)].mean(1)
    amp = np.sqrt((fr ** 2).mean(1)); loud = amp > amp.max() * 10 ** (-22 / 20)
    ratio = 20 * np.log10(hi / lo)
    # tonal-ness of the 300-3000 Hz band: real speech moves, a synthetic buzz sits still
    band = S[:, (f > 300) & (f < 3000)]
    flux = np.r_[0, np.abs(np.diff(band / (band.sum(1, keepdims=True) + 1e-12), axis=0)).sum(1)]
    out = []
    def runs(mask, min_fr):
        d = np.diff(np.r_[0, mask.astype(np.int8), 0]); a = np.flatnonzero(d == 1); b = np.flatnonzero(d == -1)
        return [(x, z) for x, z in zip(a, b) if z - x >= min_fr]
    med = np.median(ratio[loud]) if loud.any() else -40
    for a, b in runs((ratio > med + 9) & loud, 35):                      # >=350 ms of hiss (shorter bursts are ordinary sibilants)
        out.append(("hiss", t0 + a * hop / sr, (b - a) * hop / sr, round(float(ratio[a:b].mean() - med), 1)))
    for a, b in runs((flux < np.median(flux[loud]) * 0.45) & loud, 25):  # >=250 ms of a motionless buzz
        out.append(("buzz", t0 + a * hop / sr, (b - a) * hop / sr, round(float(flux[a:b].mean() / (np.median(flux[loud]) + 1e-9)), 2)))
    # pops: a sample jump far above the local envelope
    d = np.abs(np.diff(y)); w = int(sr * 0.05)
    env = np.convolve(np.abs(y), np.ones(w) / w, mode="same") + 1e-6
    pk = d / env[:-1]
    for i in np.flatnonzero(pk > 14):
        if not out or out[-1][0] != "pop" or t0 + i / sr - out[-1][1] > 0.05:
            out.append(("pop", t0 + i / sr, 0.0, round(float(pk[i]), 1)))
    return out

if __name__ == "__main__":
    y, sr = sf.read(sys.argv[1], dtype="float32")
    if len(sys.argv) < 4:
        for k in analyse(y, sr): print(k)
        sys.exit()
    L = json.load(open(sys.argv[2]))["lines"]
    T = [l.rstrip("\n") for l in open(sys.argv[3], encoding="utf-8") if l.strip()]
    for i, l in enumerate(L):
        a, b = int(l["start"] * sr), int((l["start"] + l["dur"]) * sr)
        for kind, t, dur, val in analyse(y[a:b], sr, l["start"]):
            print(f"{kind:5s} line {i+1:3d} at {int(t//60)}:{t%60:05.2f} (+{t-l['start']:.2f}s) dur {dur:.2f} val {val:6.1f} | {T[i][:50]}")
