"""Manual clean-ups on top of pick_dl.py for the e-PAN download video (run after pick_dl.py):
   python trim_dl.py <kit_dir>
Found by scanning every line (energy after the last recognised word + word-level ASR):
 - line 3: stray extra sound between its first two chunks (2.30-2.65 s) -> cut out
 - lines 7, 12, 18, 30, 34, 36: breath / stray sound after the sentence -> cut
 - line 45 (outro, voice_v4/line_002.wav): breath/noise after the last word -> cut, saved as voice_dlf/line_045.wav
A .orig copy of each line is kept so the script can be re-run safely."""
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

CUTS = {3: [(0, 2.20), (2.78, None)], 7: [(0, 6.33)], 12: [(0, 5.16)], 18: [(0, 3.93)], 30: [(0, 7.72)], 34: [(0, 4.58)], 36: [(0, 2.22)]}
for n, parts in CUTS.items():
    f = f'{K}/voice_dlf/line_{n:03d}.wav'
    if not os.path.exists(f + '.orig'): shutil.copy(f, f + '.orig')
    keep(f + '.orig', f, parts)
keep(f'{K}/voice_v4/line_002.wav', f'{K}/voice_dlf/line_045.wav', [(0, 5.36)], tail=0.25)
