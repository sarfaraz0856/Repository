"""Manual clean-ups on top of pick_dl.py (PFX=mf) for the minor (child) PAN card video (run after the last pick):
   python trim_mf.py <kit_dir>
Found by scanning every line (energy after the last recognised word + word-level ASR).
CUTS lists, per line, the parts of voice_mff/line_NNN.wav that are kept; everything else is a stray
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
    # 58: sentence ends at 4.18 s, then a -25 dB burst at 4.45-4.62 (dur 4.66)
    58: [(0.0, 4.30)],
    # 59: sentence ends at 4.33 s, then -23..-35 dB junk from 4.65 to 5.33 (dur 5.56)
    59: [(0.0, 4.45)],
}
for d, cuts, gap in (('voice_mff', CUTS, 0.0),):
    for n, parts in cuts.items():
        f = f'{K}/{d}/line_{n:03d}.wav'
        if not os.path.exists(f + '.orig'): shutil.copy(f, f + '.orig')
        keep(f + '.orig', f, parts, gap=gap)
