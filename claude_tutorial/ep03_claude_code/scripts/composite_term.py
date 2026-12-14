"""Composites one terminal segment of the real Claude Code recording into the final 1920x1080 frame.

The source frames are the untouched screen recording; this only places them in a window, optionally
speeds up waiting time, holds a frame while the narrator explains, zooms smoothly into a region, and
adds keystroke / tip badges.  Usage: python3 composite_term.py <segment.json> <out.mp4>

segment.json:
  src        recording path            frame      background+window PNG (term_frame.html, mode=frame)
  pieces     [[a, b, speed], ...]      source seconds a..b played at `speed` (1 = real time)
             [["hold", secs], ...]     repeat the current frame for secs (screen just sits there)
  zoom       [[t, z, cx, cy], ...]     keyframes in OUTPUT seconds; z=1 full view, cx/cy = focus point
                                       in source pixels; eased between keyframes
  overlays   [[png, t0, t1], ...]      transparent PNG shown t0..t1 (output seconds) with 0.3 s fades
"""
import json, subprocess, sys
import numpy as np
from PIL import Image

FPS = 30; SW, SH = 1846, 1080            # useful source area (right edge of x11grab is empty)
DX, DY, DW, DH = 115, 67, 1690, 988      # where the terminal goes inside the window frame
spec = json.load(open(sys.argv[1])); out = sys.argv[2]

# ---- output-frame -> source-frame map ----
fmap = []; cur = None
for p in spec["pieces"]:
    if p[0] == "hold":
        fmap += [cur] * round(p[1] * FPS)
    else:
        a, b, sp = p; n = round((b - a) * FPS / sp)
        for k in range(n):
            cur = round(a * FPS + k * sp); fmap.append(cur)
src_first, src_last = min(f for f in fmap if f is not None), max(f for f in fmap if f is not None)

def ease(x): return x * x * (3 - 2 * x)
Z = spec.get("zoom") or [[0, 1, SW / 2, SH / 2]]
def zoom_at(t):
    if t <= Z[0][0]: return Z[0][1:]
    for (t0, *a), (t1, *b) in zip(Z, Z[1:]):
        if t0 <= t <= t1:
            u = ease((t - t0) / max(1e-6, t1 - t0)); return [x + (y - x) * u for x, y in zip(a, b)]
    return Z[-1][1:]

bg = Image.open(spec["frame"]).convert("RGB")
plain = Image.open(spec["bg"]).convert("RGB") if spec.get("bg") else None   # background without the window
NF = spec.get("nframes") or len(fmap)
fmap = (fmap + [fmap[-1]] * NF)[:NF]                                         # exact length for the timeline
FADE = 0.35
ovs = [(Image.open(p).convert("RGBA"), t0, t1) for p, t0, t1 in spec.get("overlays", [])]

dec = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-ss", f"{src_first / FPS:.4f}", "-i", spec["src"], "-frames:v",
                        str(src_last - src_first + 1), "-vf", f"crop={SW}:{SH}:0:0" + (f",drawbox=x=0:y={spec['term_h']}:w={SW}:h={SH - spec['term_h']}:color=0x141413:t=fill" if spec.get("term_h") else ""), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
                       stdout=subprocess.PIPE)
enc = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "1920x1080", "-r", str(FPS),
                        "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", "16", "-pix_fmt", "yuv420p", "-g", "60", out],
                       stdin=subprocess.PIPE)
have = src_first - 1; frame = None
for k, f in enumerate(fmap):
    while have < f:
        buf = dec.stdout.read(SW * SH * 3)
        if len(buf) < SW * SH * 3: break          # end of recording: keep the last frame
        frame = Image.frombuffer("RGB", (SW, SH), buf); have += 1
    t = k / FPS; z, cx, cy = zoom_at(t)
    w, h = SW / z, SH / z; x0 = min(max(cx - w / 2, 0), SW - w); y0 = min(max(cy - h / 2, 0), SH - h)
    term = frame.resize((DW, DH), Image.BICUBIC, box=(x0, y0, x0 + w, y0 + h))
    img = bg.copy(); img.paste(term, (DX, DY))
    for ov, t0, t1 in ovs:
        a = min(1, max(0, (t - t0) / 0.3), max(0, (t1 - t) / 0.3))
        if a > 0:
            o = ov if a >= 1 else Image.fromarray((np.asarray(ov) * [1, 1, 1, a]).astype(np.uint8), "RGBA")
            img.paste(o, (0, 0), o)
    if plain is not None:                     # window fades/settles in at the start and out at the end
        a = min(1.0, t / FADE, (NF - 1 - k) / FPS / FADE)
        if a < 1: img = Image.blend(plain, img, max(0.0, a))
    enc.stdin.write(img.tobytes())
enc.stdin.close(); enc.wait(); dec.kill()
print(out, len(fmap) / FPS, "s")
