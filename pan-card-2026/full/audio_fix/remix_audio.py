"""Rebuild ONLY the audio track of a finished video (same mix as assemble.py) and keep the picture as it is.

Use it when voice lines were repaired without changing their length: the timeline, the segments and the
video stream stay untouched (the video stream is copied, not re-encoded).

  python remix_audio.py <timeline.json> <voice_base_dir> <fx_full.wav> <music.wav> <finished.mp4> <out.mp4>

The audio graph is the one in assemble.py (voice + ducked music + fx, -14 LUFS, 1.1x speed) followed by the
same safety limiter that is applied to the finished file.
"""
import json, subprocess, sys
import numpy as np, soundfile as sf

TLF, VOICE, FX, MUSIC, SRC, OUT = sys.argv[1:7]
TL = json.load(open(TLF))
SPEED, SR = 1.1, 48000
total = TL["total"]
n = int(total * SR) + SR


def load(p):
    a, sr = sf.read(p, dtype="float32")
    if a.ndim > 1:
        a = a.mean(1)
    if sr != SR:
        a = np.interp(np.linspace(0, len(a) - 1, int(len(a) * SR / sr)), np.arange(len(a)), a).astype(np.float32)
    return a


voice = np.zeros(n, np.float32)
for name in TL["order"]:
    sg = TL["segments"][name]
    for ln in sg["lines"]:
        sig = load(f"{VOICE}/{ln['wav']}" if ln.get("wav") else f"{VOICE}/line_{ln['idx'] + 1:03d}.wav")
        s = int((sg["offset"] + ln["start"]) * SR); e = min(n, s + len(sig))
        voice[s:e] += sig[: e - s]
vf = OUT + ".voice.wav"
sf.write(vf, voice, SR)
subprocess.run([
    "ffmpeg", "-v", "error", "-y", "-i", SRC, "-i", vf, "-i", MUSIC, "-i", FX,
    "-filter_complex",
    f"[1:a]aformat=channel_layouts=stereo,atrim=0:{total},asplit=2[vo][key];"
    f"[2:a]aformat=channel_layouts=stereo,atrim=0:{total},asetpts=PTS-STARTPTS,volume=0.15[m];"
    f"[m][key]sidechaincompress=threshold=0.02:ratio=4:attack=30:release=1200[md];"
    f"[3:a]aformat=channel_layouts=stereo,atrim=0:{total},volume=0.8[fx];"
    f"[vo][md][fx]amix=inputs=3:normalize=0,afade=t=out:st={total - 1.0}:d=1.0,"
    f"loudnorm=I=-14:TP=-1.5:LRA=7,atempo={SPEED},alimiter=limit=0.80:level=false:attack=3:release=60[a]",
    "-map", "0:v", "-map", "[a]", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", OUT,
], check=True)
print("written", OUT)
