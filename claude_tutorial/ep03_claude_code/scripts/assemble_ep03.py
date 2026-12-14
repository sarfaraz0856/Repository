"""Renders and assembles Episode 03 (music only, no voice) from timeline_ep03.json.
Usage: python3 assemble_ep03.py <timeline.json> <rec_dir> <work_dir> <out.mp4> [workers=4]
Steps: graphics segments (Playwright) + terminal segments (real recording, composite_term.py) -> lossless concat
-> original procedural music bed (scripts/make_audio.py, silent narration) at -24 LUFS -> mux.
"""
import json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(f"{HERE}/../.."); FPS = 30
TL, REC, W, OUT = sys.argv[1:5]; NW = int(sys.argv[5]) if len(sys.argv) > 5 else 4
os.makedirs(W, exist_ok=True); tl = json.load(open(TL)); segs = tl["segments"]; NT = round(tl["total"] * FPS)
def sh(*a, **k): return subprocess.run(list(a), check=True, **k)

# ---- graphics: split long segments into chunks so all workers stay busy ----
gjobs, order = [], []
for i, s in enumerate(segs):
    f0 = 0 if i == 0 else round(s["start"] * FPS); f1 = NT if i == len(segs) - 1 else round(s["end"] * FPS)
    if s["type"] == "gfx":
        parts = []
        for c, a in enumerate(range(f0, f1, 900)):
            b = min(f1, a + 900); p = f"{W}/g_{i:02d}_{c}.mp4"; gjobs.append((p, a, b)); parts.append(p)
        order += parts
    else:
        order.append(f"{W}/seg_{i:02d}.mp4")
def gr(j):
    p, a, b = j
    if not os.path.exists(p): sh("node", f"{HERE}/render_ep03.js", TL, p, str(a), str(b), capture_output=True)
    return p
if not all(os.path.exists(o) for o in order if "/seg_" in o):
    sh(sys.executable, f"{HERE}/render_term_segments.py", TL, REC, W, str(NW))
with ThreadPoolExecutor(NW) as ex: list(ex.map(gr, gjobs))
open(f"{W}/list.txt", "w").write("".join(f"file '{os.path.basename(o)}'\n" for o in order))
sh("ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{W}/list.txt", "-c", "copy", f"{W}/video_clean.mp4")
nf = subprocess.run(["ffprobe", "-v", "error", "-count_packets", "-select_streams", "v:0", "-show_entries", "stream=nb_read_packets",
                     "-of", "csv=p=0", f"{W}/video_clean.mp4"], capture_output=True, text=True).stdout.strip()
print("frames expected", NT, "got", nf)

# ---- music bed ----
term = [s for s in segs if s["type"] == "term"]
o2 = next(l for l in tl["timings"] if l["id"] == "o2")
cues = {"duration": tl["total"], "terminal": [term[0]["start"], term[-1]["end"]],
        "whooshes": [s["start"] - 0.05 for s in segs[1:] if s["type"] == "gfx"], "clicks": [],
        "end_shimmer": segs[-1]["start"], "ding": o2["start"] + 2.6}
json.dump(cues, open(f"{W}/audio_cues.json", "w"), indent=1)
sh("ffmpeg", "-loglevel", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=mono", "-t", str(tl["total"]), f"{W}/silence.wav")
sh(sys.executable, f"{ROOT}/scripts/make_audio.py", f"{W}/silence.wav", W, f"{W}/audio_cues.json", capture_output=True)
sh("ffmpeg", "-loglevel", "error", "-y", "-i", f"{W}/mix_premaster.flac", "-af", "loudnorm=I=-24:TP=-2:LRA=11",
   "-ar", "48000", "-c:a", "aac", "-b:a", "192k", f"{W}/music.m4a")
sh("ffmpeg", "-loglevel", "error", "-y", "-i", f"{W}/video_clean.mp4", "-i", f"{W}/music.m4a", "-map", "0:v", "-map", "1:a",
   "-c", "copy", "-t", str(tl["total"]), "-movflags", "+faststart", OUT)
print("wrote", OUT)
