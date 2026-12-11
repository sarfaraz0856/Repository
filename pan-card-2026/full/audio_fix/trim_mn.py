"""Manual clean-ups on top of pick_dl.py (PFX=mn) for the minor (child) PAN card video (run after the last pick):
   python trim_mn.py <kit_dir>
Found by scanning every line (energy after the last recognised word + word-level ASR).
CUTS lists, per line, the parts of voice_mnf/line_NNN.wav that are kept; everything else is a stray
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
CUTS = {
    # 07: sentence ends at 5.00 s, then -19 dB noise bursts at 5.35-5.85 and 6.3-6.5 (dur 6.53)
    7: [(0.0, 5.15)],
}
for d, cuts, gap in (('voice_mnf', CUTS, 0.0),):
    for n, parts in cuts.items():
        f = f'{K}/{d}/line_{n:03d}.wav'
        if not os.path.exists(f + '.orig'): shutil.copy(f, f + '.orig')
        keep(f + '.orig', f, parts, gap=gap)
