"""Renders every terminal segment of timeline_ep03.json with composite_term.py (in parallel).
Usage: python3 render_term_segments.py <timeline.json> <rec_dir> <work_dir> [workers=4]
"""
import json, os, subprocess, sys, urllib.parse
from concurrent.futures import ThreadPoolExecutor
HERE = os.path.dirname(os.path.abspath(__file__)); FPS = 30
TL, REC, W = sys.argv[1], sys.argv[2], sys.argv[3]; NW = int(sys.argv[4]) if len(sys.argv) > 4 else 4
tl = json.load(open(TL)); os.makedirs(f"{W}/ov", exist_ok=True)
jobs, specs = [{"name": "bg.png", "q": "mode=bg"}], []
def png(q):
    name = f"ov_{abs(hash(q)) % 10**10}.png"
    if not any(j["name"] == name for j in jobs): jobs.append({"name": name, "q": q})
    return f"{W}/ov/{name}"
for i, s in enumerate(tl["segments"]):
    if s["type"] != "term": continue
    f0, f1 = round(s["start"] * FPS), round(s["end"] * FPS); t0 = f0 / FPS
    frame = png("mode=frame&chap=" + urllib.parse.quote(s["chapter"]))
    pieces, zoom, ovs = [], [[0, 1, 923, 540]], []
    for B in s["beats"]:
        pieces.append([B["a"], B["b"], B["speed"]])
        if B["hold"] > 0.01: pieces.append(["hold", B["hold"]])
        bs = B["start"] - t0; z = B.get("zoom") or [1, 923, 540]
        if zoom[-1][1:] != z: zoom += [[bs, *zoom[-1][1:]], [bs + 0.9, *z]]
        if B["speed"] > 1.6:
            ovs.append([png("mode=speed&x=" + str(round(B["speed"]))), bs + 0.2, bs + (B["b"] - B["a"]) / B["speed"] - 0.2])
        for k in B["keys"]: ovs.append([png("mode=key&k=" + urllib.parse.quote(k["q"])), k["t0"] - t0, k["t1"] - t0])
        for n in B["notes"]: ovs.append([png("mode=note&" + n["q"]), n["t0"] - t0, n["t1"] - t0])
    spec = {"src": f"{REC}/raw_session.mp4", "frame": frame, "bg": f"{W}/ov/bg.png", "pieces": pieces,
            "zoom": zoom, "overlays": ovs, "nframes": f1 - f0, "term_h": 1056}
    p = f"{W}/term_{i:02d}.json"; json.dump(spec, open(p, "w"), indent=1); specs.append((p, f"{W}/seg_{i:02d}.mp4"))
json.dump(jobs, open(f"{W}/ov_jobs.json", "w"))
subprocess.run(["node", f"{HERE}/render_overlays.js", f"{W}/ov_jobs.json", f"{W}/ov"], check=True)
def run(a): return subprocess.run([sys.executable, f"{HERE}/composite_term.py", *a], capture_output=True, text=True)
with ThreadPoolExecutor(NW) as ex:
    for r in ex.map(run, specs): print((r.stdout + r.stderr).strip())
