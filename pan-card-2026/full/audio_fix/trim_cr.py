"""Manual clean-ups on top of pick_dl.py (PFX=cr) for the PAN correction video (run after the last pick):
   python trim_cr.py <kit_dir>
Found by scanning every line (energy after the last recognised word + word-level ASR).
CUTS lists, per line, the parts of voice_crf/line_NNN.wav that are kept; everything else is a stray
sound between two chunks or a noisy tail after the sentence.
A .orig copy of each line is kept so the script can be re-run safely. If a line is picked again,
delete its .orig first (the cut times belong to the take that was scanned)."""
import os, shutil, sys
import numpy as np, soundfile as sf
K = sys.argv[1]

def fade(a, sr, ms=12):
    n = int(sr * ms / 1000); a = a.copy(); r = np.linspace(0, 1, n, dtype=np.float32)
    a[:n] *= r; a[-n:] *= r[::-1]; return a

def keep(src, dst, parts, tail=0.0):
    a, sr = sf.read(src, dtype='float32')
    out = [fade(a[int(s * sr):int(e * sr) if e else len(a)], sr) for s, e in parts]
    out.append(np.zeros(int(tail * sr), np.float32))
    sf.write(dst, np.concatenate(out), sr); print(dst.split('/')[-1], round(sum(len(o) for o in out) / sr, 2), 's')

CUTS = {1: [(0, 2.10), (2.72, None)], 10: [(0, 2.84)], 13: [(0, 4.76)], 20: [(0, 5.36)], 30: [(0, 4.56)], 31: [(0, 4.78)], 49: [(0, 5.22)],
        56: [(0, 4.78)], 94: [(0, 5.12)]}
for n, parts in CUTS.items():
    f = f'{K}/voice_crf/line_{n:03d}.wav'
    if not os.path.exists(f + '.orig'): shutil.copy(f, f + '.orig')
    keep(f + '.orig', f, parts)
