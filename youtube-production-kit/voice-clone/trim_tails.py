"""Trim the wordless noise after a line's last real word, at the point the QC transcript says speech ends.
A generated clip can end in a noise burst that carries no words: transcription reads straight through it, but
Whisper turns it into repeated syllables in a short trailing chunk, which is how the QC finds it.
usage: trim_tails.py <clips_dir> <backup_dir> <tails.json>   {"34": [speech_end_s, junk_end_s, junk_dur_s], ...}"""
import json, os, shutil, subprocess, sys
import numpy as np, soundfile as sf
RAW, BAK, TAILS = sys.argv[1], sys.argv[2], sys.argv[3]   # clips dir, backup dir, tails.json from the QC
SR = 48000
AF = ("silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
      "silenceremove=start_periods=1:start_threshold=-45dB,areverse")
tails = json.load(open(TAILS))
for k, (end, last, dur) in sorted(tails.items(), key=lambda x: int(x[0])):
    n = int(k); f = os.path.join(RAW, f"line_{n:03d}.wav")
    if not os.path.exists(os.path.join(BAK, f"line_{n:03d}.wav")):
        shutil.copy2(f, os.path.join(BAK, f"line_{n:03d}.wav"))
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(BAK, f"line_{n:03d}.wav"),
                          "-af", AF, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    c = np.frombuffer(raw, np.float32).copy()
    cut = int((end + 0.12) * SR)
    if cut >= len(c):
        print(n, "nothing to trim", round(len(c) / SR, 2)); continue
    out = c[:cut]
    f_ = min(int(SR * 0.008), len(out) // 2)              # fade the new edge so the cut itself is silent
    out[-f_:] *= np.linspace(1.0, 0.0, f_, dtype=np.float32)
    sf.write(f, out, SR)
    print(n, f"{len(c)/SR:.2f}s -> {len(out)/SR:.2f}s  (cut {(len(c)-cut)/SR:.2f}s)")
