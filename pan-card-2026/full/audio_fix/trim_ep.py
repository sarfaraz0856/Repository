"""Manual clean-ups on top of pick_dl.py (PFX=ep) for the Instant e-PAN video (run after the last pick):
   python trim_ep.py <kit_dir>
Found by scanning every line (energy after the last recognised word + word-level ASR).
CUTS lists, per line, the parts of voice_epf/line_NNN.wav that are kept; everything else is a stray
sound between two chunks or a noisy tail after the sentence.
A .orig copy of each line is kept so the script can be re-run safely. If a line is picked again,
delete its .orig first (the cut times belong to the take that was scanned)."""
import os, shutil, sys
import numpy as np, soundfile as sf
K = sys.argv[1]

def fade(a, sr, ms=12):
    n = int(sr * ms / 1000); a = a.copy(); r = np.linspace(0, 1, n, dtype=np.float32)
    a[:n] *= r; a[-n:] *= r[::-1]; return a

def keep(src, dst, parts, tail=0.0, gap=0.0):
    a, sr = sf.read(src, dtype='float32')
    out = []
    for s, e in parts:   # gap = digital silence between kept parts (build_timeline.py reads >= 0.11 s as a chunk boundary)
        out += [fade(a[int(s * sr):int(e * sr) if e else len(a)], sr), np.zeros(int(gap * sr), np.float32)]
    out[-1] = np.zeros(int(tail * sr), np.float32)
    sf.write(dst, np.concatenate(out), sr); print(dst.split('/')[-1], round(sum(len(o) for o in out) / sr, 2), 's')

# tail noise / stray sounds found by scan_lines.py (every other line was clean)
CUTS = {
    # each line: the sentence ends where ASR puts its last word; everything after it is tail noise
    2:  [(0.0, 5.15)],   # sentence ends 5.00, -18 dB island 5.55-6.00 (dur 6.02)
    13: [(0.0, 5.30)],   # ends 5.16, -29 dB island 5.60-6.05 (dur 6.07)
    23: [(0.0, 2.50)],   # ends 2.34, -27 dB island 2.60-2.80 (dur 2.83)
    30: [(0.0, 4.00)],   # ends 3.84, -15 dB tail to 6.46
    32: [(0.0, 5.45)],   # ends 5.32, then a -15 dB hallucinated tail to 6.60
    46: [(0.0, 4.58)],   # ends 4.42, -14 dB islands 5.00-5.30 and 7.25-7.40 (dur 7.40)
    51: [(0.0, 4.85)],   # ends 4.72, -38 dB island 4.90-4.95 (dur 4.97)
    54: [(0.0, 4.35)],   # ends 4.18, -24 dB island 4.85-5.25 (dur 5.29)
    69: [(0.0, 2.96)],   # ends 2.80, -24 dB island 4.20-4.65 (dur 4.67)
    74: [(0.0, 3.04)],   # ends 2.88, -35 dB island 4.25-4.35 (dur 4.36)
    77: [(0.0, 4.02)],   # ends 3.86, -21 dB island 4.40-4.55 (dur 4.56)
    83: [(0.0, 6.70)],   # ends 6.54, -21 dB tail to 9.28
    96: [(0.0, 5.10)],   # ends 4.94, -28 dB island 5.20-5.40 (dur 5.45)
    102:[(0.0, 4.86)],   # ends 4.72, -38 dB tail to 5.00
}
for d, cuts, gap in (('voice_epf', CUTS, 0.0),):
    for n, parts in cuts.items():
        f = f'{K}/{d}/line_{n:03d}.wav'
        if not os.path.exists(f + '.orig'): shutil.copy(f, f + '.orig')
        keep(f + '.orig', f, parts, gap=gap)
