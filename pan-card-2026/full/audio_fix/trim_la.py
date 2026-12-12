"""Manual clean-ups on top of pick_dl.py (PFX=la) for the PAN-Aadhaar link video (run after the last pick):
   python trim_la.py <kit_dir>
Found by scanning every line (energy after the last recognised word + word-level ASR).
CUTS lists, per line, the parts of voice_laf/line_NNN.wav that are kept; everything else is a stray
sound or a noisy tail after the sentence (the ASR text of every line below is complete, so nothing
spoken is lost).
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

# tail noise found by scan_lines.py (every other line was clean); cut = last recognised word + 0.16 s
CUTS = {
    2:   [(0.0, 3.58)],   # ends 3.42, -30 dB island 4.70-5.15 (dur 5.17)
    7:   [(0.0, 4.10)],   # ends 3.94, -24 dB island 4.30-4.65 (dur 4.66)
    21:  [(0.0, 5.24)],   # ends 5.08, -30 dB islands 5.40-5.85 and 6.55-6.90 (dur 6.94)
    34:  [(0.0, 3.82)],   # ends 3.66, -25 dB tail to 4.58
    47:  [(0.0, 4.38)],   # ends 4.22, -30 dB island 4.50-4.65 (dur 4.81)
    49:  [(0.0, 2.72)],   # ends 2.56, -17 dB tail to 3.97
    56:  [(0.0, 3.74)],   # ends 3.58, -42 dB tail to 3.96
    60:  [(0.0, 3.70)],   # ends 3.54, -19 dB island 4.25-4.35 (dur 5.33)
    62:  [(0.0, 4.26)],   # ends 4.10, -16 dB tail to 4.49
    63:  [(0.0, 2.64)],   # ends 2.48, -22 dB island 2.95-3.30 (dur 3.34)
    67:  [(0.0, 4.00)],   # ends 3.84, -31 dB island 4.65-4.95 (dur 4.99)
    68:  [(0.0, 1.94)],   # ends 1.78, -20 dB island 2.05-2.35 (dur 2.52)
    78:  [(0.0, 4.68)],   # ends 4.52, -35 dB tail to 4.83
    90:  [(0.0, 2.96)],   # ends 2.80, -28 dB island 3.25-3.50 (dur 3.55)
    94:  [(0.0, 5.12)],   # re-recorded line: ends 4.96, -13 dB tail to 5.63
    98:  [(0.0, 6.02)],   # ends 5.86, -33 dB island 6.45-6.75 (dur 6.80)
    112: [(0.0, 5.44)],   # ends 5.28, -17 dB island 5.75-6.00 (dur 6.00)
    114: [(0.0, 4.90)],   # ends 4.74, -20 dB tail to 5.05
    116: [(0.0, 3.38)],   # ends 3.22, -29 dB tail to 3.75
    125: [(0.0, 4.26)],   # ends 4.10, -36 dB island 4.40-4.45 (dur 4.47)
}
for d, cuts, gap in (('voice_laf', CUTS, 0.0),):
    for n, parts in cuts.items():
        f = f'{K}/{d}/line_{n:03d}.wav'
        if not os.path.exists(f + '.orig'): shutil.copy(f, f + '.orig')
        keep(f + '.orig', f, parts, gap=gap)
