"""Manual clean-ups on top of pick_dl.py (PFX=au) for the PAN address change video (run after the last pick):
   python trim_au.py <kit_dir>
Found by scanning every line (energy after the last recognised word + word-level ASR).
CUTS lists, per line, the parts of voice_auf/line_NNN.wav that are kept; everything else is a stray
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
    20:  [(0.0, 4.86)],   # ends 4.70, -18 dB island 5.35-5.60 (dur 5.63)
    23:  [(0.0, 2.34)],   # hand-picked take: ends 2.18, -17 dB tail to 3.44
    30:  [(0.0, 2.44)],   # ends 2.28, -19 dB island 2.60-3.10 (dur 3.13)
    31:  [(0.0, 2.18)],   # hand-picked take: ends 2.02, -30 dB island 2.35-2.70 (dur 2.74)
    59:  [(0.0, 6.80)],   # ends 6.64, -33 dB tail to 7.11
    69:  [(0.0, 2.86)],   # ends 2.70, -24 dB island 3.05-3.15 (dur 3.15)
    73:  [(0.0, 4.18)],   # ends 4.02, -44 dB tail to 4.47
}
for d, cuts, gap in (('voice_auf', CUTS, 0.0),):
    for n, parts in cuts.items():
        f = f'{K}/{d}/line_{n:03d}.wav'
        if not os.path.exists(f + '.orig'): shutil.copy(f, f + '.orig')
        keep(f + '.orig', f, parts, gap=gap)
