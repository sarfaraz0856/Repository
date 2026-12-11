"""Manual clean-ups on top of pick_dl.py (PFX=rp) for the Reprint PAN card video (run after the last pick):
   python trim_rp.py <kit_dir>
Found by scanning every line (energy after the last recognised word + word-level ASR).
CUTS lists, per line, the parts of voice_rpf/line_NNN.wav that are kept; everything else is a stray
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

# tail noise / stray sounds found by scan_lines.py + crv/words.py (every other line was clean)
CUTS = {3: [(0, 5.75)], 12: [(0, 5.15)], 15: [(0, 4.05)], 16: [(0, 1.65)], 35: [(0, 3.75)], 38: [(0, 5.45)]}
for d, cuts, gap in (('voice_rpf', CUTS, 0.0),):
    for n, parts in cuts.items():
        f = f'{K}/{d}/line_{n:03d}.wav'
        if not os.path.exists(f + '.orig'): shutil.copy(f, f + '.orig')
        keep(f + '.orig', f, parts, gap=gap)
