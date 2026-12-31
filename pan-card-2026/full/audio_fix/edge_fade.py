"""Give every voice line a very short fade-in and fade-out so that no line starts or ends on a non-zero sample
(an abrupt start is heard as a faint tick). Length and everything between the two fades stay exactly as they were.

  python edge_fade.py <in_dir> <out_dir> [fade_ms=4]
"""
import glob, os, sys
import numpy as np, soundfile as sf

src, dst = sys.argv[1], sys.argv[2]
ms = float(sys.argv[3]) if len(sys.argv) > 3 else 4.0
os.makedirs(dst, exist_ok=True)
for p in sorted(glob.glob(f"{src}/line_*.wav")):
    a, sr = sf.read(p, dtype="float32")
    f = int(ms / 1000 * sr)
    r = (0.5 * (1 - np.cos(np.linspace(0, np.pi, f)))).astype(np.float32)
    a[:f] *= r
    a[-f:] *= r[::-1]
    sf.write(f"{dst}/{os.path.basename(p)}", a, sr, subtype=sf.info(p).subtype)
print("faded", len(glob.glob(f"{dst}/line_*.wav")), "lines ->", dst, f"({ms} ms)")
