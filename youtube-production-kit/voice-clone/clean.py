"""(v2: keeps everything before the first word, reports mid_s) Silence non-speech junk (murmur, hum, breath bursts, click trains) between/around words.
usage: clean.py <in_dir> <out_dir> <ids|all> <report.json>"""
import sys, os, json, numpy as np, librosa, soundfile as sf
from faster_whisper import WhisperModel
src, dst, ids, rep = sys.argv[1:5]
ids = list(range(1, 86)) if ids == "all" else [int(x) for x in ids.split(",")]
os.makedirs(dst, exist_ok=True)
w = WhisperModel("medium", device="cpu", compute_type="int8")
out = {}
for n in ids:
    y, sr = sf.read(f"{src}/line_{n:03d}.wav"); y = y.astype(np.float32)
    y16 = librosa.resample(y, orig_sr=sr, target_sr=16000)
    segs, _ = w.transcribe(y16, language=__import__("os").environ.get("QCL","hi"), beam_size=5, word_timestamps=True, condition_on_previous_text=False, vad_filter=False)
    words = [(x.start, x.end, x.word.strip()) for s in segs for x in (s.words or [])]
    hop = 0.01; H = int(sr * hop); m = len(y) // H
    db = 20 * np.log10(librosa.feature.rms(y=y, frame_length=1536, hop_length=H)[0][:m] + 1e-9); pk = db.max()
    def harm(i):
        s = int(i * 160); fr = y16[s:s + 640]
        if len(fr) < 640 or np.dot(fr, fr) < 1e-8: return 0.0
        ac = np.correlate(fr, fr, "full")[639:]; ac /= ac[0] + 1e-9; return float(ac[40:229].max())
    hr = np.array([harm(i) for i in range(m)])
    voiced = (hr > 0.55) & (db > pk - 20)
    keep = np.zeros(m, bool)
    for a, b, _ in words:
        i0, i1 = max(0, int(a / hop) - 4), min(m, int(b / hop) + 6)      # 40 ms before, 60 ms after
        while i0 > 0 and voiced[i0 - 1]: i0 -= 1                         # Whisper edges can be early/late
        while i1 < m and voiced[i1]: i1 += 1
        keep[i0:i1] = True
    # never cut anything before the first recognised word: short opening words ("फर्स्ट", "नहीं") are often missed by Whisper
    if words: keep[:int(words[0][0] / hop) + 1] = True
    # never silence a short hole inside speech (<120 ms), only real pauses
    i = 0
    while i < m:
        if not keep[i]:
            j = i
            while j < m and not keep[j]: j += 1
            if 0 < i and j < m and (j - i) < 12: keep[i:j] = True
            i = j
        else: i += 1
    g = np.repeat(keep.astype(np.float32), H); g = np.concatenate([g, np.full(len(y) - len(g), g[-1] if len(g) else 1, np.float32)])
    k = int(sr * 0.015); g = np.convolve(g, np.ones(k) / k, mode="same")                 # 15 ms fades
    muted = [(round(i * hop, 2)) for i in range(1, m) if keep[i - 1] and not keep[i]]
    junk_db = float(db[~keep].max() - pk) if (~keep).any() else -99
    i0 = int(words[0][0] / hop) if words else 0; i1 = int(words[-1][1] / hop) if words else 0
    mid_s = float(((~keep[i0:i1]) & (db[i0:i1] > pk - 25)).sum() * hop)   # loud audio muted between first and last word
    yc = y * g
    # trim leading/trailing silence to 40 ms, cap inner silences at 0.5 s
    nz = np.where(g > 0.001)[0]
    if len(nz): yc = yc[max(0, nz[0] - int(.04 * sr)): nz[-1] + int(.06 * sr)]
    sil = np.abs(yc) < 1e-6; o, i = [], 0; L = len(yc)
    while i < L:
        if sil[i]:
            j = i
            while j < L and sil[j]: j += 1
            o.append(yc[i:i + min(j - i, int(0.5 * sr))]); i = j
        else:
            j = i
            while j < L and not sil[j]: j += 1
            o.append(yc[i:j]); i = j
    yc = np.concatenate(o) if o else yc
    sf.write(f"{dst}/line_{n:03d}.wav", yc, sr, subtype="PCM_16")
    out[n] = dict(before=round(len(y) / sr, 2), after=round(len(yc) / sr, 2), junk_db=round(junk_db, 1), mid_s=round(mid_s, 2), cuts=muted, text="".join(x[2] + " " for x in words).strip())
    print(n, json.dumps(out[n], ensure_ascii=False), flush=True)
json.dump(out, open(rep, "w"), ensure_ascii=False, indent=0)
