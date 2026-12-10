"""Scan picked voice lines for stray sounds and noisy tails (word-level ASR + energy after the last word).
   python scan_lines.py <kit_dir> <script.json>   -> per line: duration, end of last word, loudest level after it, short isolated sounds"""
import sys, json, numpy as np, soundfile as sf
from faster_whisper import WhisperModel
K = sys.argv[1]; S = json.load(open(sys.argv[2]))
m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=4)
for n, e in enumerate(S, 1):
    a, sr = sf.read(f'{K}/{e[4]}', dtype='float32')
    if a.ndim > 1: a = a.mean(1)
    y = np.interp(np.linspace(0, len(a) - 1, int(len(a) * 16000 / sr)), np.arange(len(a)), a).astype(np.float32)
    segs, _ = m.transcribe(y, language="hi", beam_size=5, condition_on_previous_text=False, word_timestamps=True)
    ws = [w for s in segs for w in s.words]
    w = int(sr * 0.05); db = np.array([20 * np.log10(np.sqrt((a[i:i + w] ** 2).mean()) + 1e-9) for i in range(0, len(a) - w, w)])
    # islands of sound
    on = db > -40; isl = []; i = 0
    while i < len(on):
        if on[i]:
            j = i
            while j < len(on) and on[j]: j += 1
            isl.append((i * 0.05, j * 0.05)); i = j
        else: i += 1
    # merge gaps < 0.15
    mg = []
    for s, t in isl:
        if mg and s - mg[-1][1] < 0.15: mg[-1] = (mg[-1][0], t)
        else: mg.append((s, t))
    short = [(round(s, 2), round(t, 2)) for s, t in mg if t - s < 0.55]
    last = ws[-1].end if ws else 0
    tail = db[int((last + 0.2) / 0.05):]; tmax = tail.max() if len(tail) else -99
    print(f"{n:02d} {e[0]} dur={len(a)/sr:.2f} lastword={last:.2f} tailmax={tmax:.0f}dB short_islands={short}")
    print("   S:", e[1]); print("   A:", " ".join(x.word.strip() for x in ws)); sys.stdout.flush()
