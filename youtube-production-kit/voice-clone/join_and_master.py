"""Join cleaned line wavs into one narration and master it to -14 LUFS, true peak about -1.8 dBTP.
usage: join_and_master.py <clean_dir> <out.wav> [gap_seconds=0.3]"""
import sys, glob, subprocess, numpy as np, soundfile as sf
d, out = sys.argv[1], sys.argv[2]; gap = float(sys.argv[3]) if len(sys.argv) > 3 else 0.3
files = sorted(glob.glob(f"{d}/line_*.wav")); parts = []; sr = None
for f in files:
    y, sr = sf.read(f, dtype="float32"); y = y.mean(1) if y.ndim > 1 else y
    parts += [y, np.zeros(int(gap * sr), np.float32)]
tmp = out + ".tmp.wav"; sf.write(tmp, np.concatenate([np.zeros(int(.5 * sr), np.float32)] + parts), sr)
import json, re
LIM = "aresample=192000,alimiter=limit=0.8:attack=1:release=50:level=false,aresample=48000"
def lufs(f):
    m = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-af", "loudnorm=print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(json.loads(re.search(r"\{[^{}]*\}\s*$", m).group(0))["input_i"])
gain = -14 - lufs(tmp)
for _ in range(3):   # the limiter shaves a little loudness, so correct and repeat
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", tmp, "-af", f"volume={gain:.2f}dB,{LIM}", out], check=True)
    err = -14 - lufs(out)
    if abs(err) < 0.2: break
    gain += err
import os; os.remove(tmp); print("ok", len(files), "lines ->", out)
