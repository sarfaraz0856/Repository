"""Hinglish (Roman Hindi) subtitles for the dub tutorial, on the same line timing as the Hindi SRT.
Reads src/dub/timing.ts (LINES) and voiceover/dub/lines_hinglish.txt (one line per narration line),
writes out/dubvid.hinglish.srt.
Usage: build_dubvid_hinglish_srt.py"""
import json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ts = open(os.path.join(ROOT, "src", "dub", "timing.ts"), encoding="utf-8").read()
FPS = int(re.search(r"FPS = (\d+)", ts).group(1))
LINES = json.loads(re.search(r"LINES[^=]*= (\[.*?\]);", ts).group(1))
text = [l.strip() for l in open(os.path.join(ROOT, "voiceover", "dub", "lines_hinglish.txt"), encoding="utf-8") if l.strip()]
assert len(text) == len(LINES), (len(text), len(LINES))

# same cue rule as the Hindi builder: at most ~78 characters, split at punctuation, then at word boundaries
def chunks(t, maxc=78):
    parts = [p.strip() for p in re.split(r"(?<=[.?!,:])\s+", t) if p.strip()]
    out = []
    for p in parts:
        if out and len(out[-1]) + 1 + len(p) <= maxc: out[-1] += " " + p
        elif len(p) <= maxc: out.append(p)
        else:                                   # balanced word split, so no one-word leftover cue
            n = -(-len(p) // maxc); target = len(p) / n; cur = ""
            for w in p.split():
                if cur and len(cur) + 1 + len(w) / 2 > target: out.append(cur); cur = w
                else: cur = (cur + " " + w).strip()
            if cur: out.append(cur)
    return out

def stamp(s):
    ms = int(round(s * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); sec, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{sec:02d},{ms:03d}"

cues = []
for l, t in zip(LINES, text):
    cs = chunks(t); tot = sum(len(c) for c in cs); s = l["from"] / FPS; d = l["dur"] / FPS
    for c in cs:
        e = s + d * len(c) / tot; cues.append((s, e, c)); s = e
out = os.path.join(ROOT, "out", "dubvid.hinglish.srt")
with open(out, "w", encoding="utf-8") as f:
    for k, (a, b, c) in enumerate(cues, 1): f.write(f"{k}\n{stamp(a)} --> {stamp(b)}\n{c}\n\n")
print(json.dumps(dict(cues=len(cues), out=out)))
