"""Builds the Episode 03 edit decision list from the real recording's marks and the narration beats.

Every narration line ("beat") owns a stretch of the timeline:
  * graphics beats: as long as the line needs (words / pace) plus a small gap;
  * terminal beats: a source range of the real recording between two marks. If the footage is longer than
    the line, waiting time is sped up (at most `maxspeed`); if the line is longer, the screen simply holds
    (the terminal sits still, as it would while you read it).
Output: timeline_ep03.json (segments, line timings, overlays) used by the renderers and the voice kit.
Usage: python3 build_timeline.py <rec_dir> <out.json>
"""
import json, sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
REC, OUT = sys.argv[1], sys.argv[2]
PACE = 2.65          # Hinglish words per second for the target length of a line
GAP = 0.45           # breath between lines

marks = json.load(open(f"{REC}/marks.json")); rec0 = float(open(f"{REC}/rec_start.txt").read().split()[1])
def M(name, nth=1, text=None):
    """time (video seconds) of the nth mark with this name (optionally whose text starts with `text`)"""
    k = 0
    for m in marks:
        if m["name"] == name and (text is None or str(m.get("text", "")).strip().startswith(text)):
            k += 1
            if k == nth: return m["t"] - rec0
    raise KeyError((name, nth, text))
def at(ref):
    """ref = [name, offset] or [name, offset, nth] or [name, offset, nth, text]"""
    name, off, *rest = ref; nth = rest[0] if rest else 1; text = rest[1] if len(rest) > 1 else None
    return M(name, nth, text) + off

G = json.load(open(f"{HERE}/narration_gfx.json")); T = json.load(open(f"{HERE}/narration_term.json"))
ORDER = T["order"]          # list of ["gfx", scene, chapter] or ["term", key, chapter]

def words(s): return len(s.split())
segments, lines, t = [], [], 0.6
for kind, key, chap in ORDER:
    seg = {"type": kind, "chapter": chap, "start": round(t, 3)}
    if kind == "gfx":
        seg["scene"] = key
        for L in G[key]:
            need = words(L["hinglish"]) / PACE
            lines.append({**L, "chapter": chap, "start": round(t, 3), "end": round(t + need + GAP, 3), "target": round(need, 2)})
            t += need + GAP
        t += 1.0                                 # let the last element breathe before the cut
    else:
        seg["beats"] = []
        for B in T["beats"][key]:
            a, b = at(B["a"]), at(B["b"]); src = b - a
            need = words(B["hinglish"]) / PACE + GAP
            sp = 1.0
            if src > need + 0.8: sp = min(B.get("maxspeed", 1.25), src / (need + 0.4))
            play = src / sp; hold = max(0.0, need - play)
            dur = play + hold
            keys = []
            for k in B.get("keys", []):          # [ref, "badge spec", seconds]
                s = at(k[0]); keys.append({"q": k[1], "t0": round(t + (s - a) / sp, 3), "t1": round(t + (s - a) / sp + k[2], 3)})
            notes = [{"q": n[0], "t0": round(t + n[1], 3), "t1": round(t + n[2] if n[2] > 0 else t + dur + n[2], 3)} for n in B.get("notes", [])]
            seg["beats"].append({"id": B["id"], "a": round(a, 3), "b": round(b, 3), "speed": round(sp, 3), "hold": round(hold, 3),
                                 "start": round(t, 3), "dur": round(dur, 3), "zoom": B.get("zoom"), "keys": keys, "notes": notes})
            lines.append({k2: B[k2] for k2 in ("id", "hinglish", "devanagari", "english")} |
                         {"chapter": chap, "start": round(t, 3), "end": round(t + dur, 3), "target": round(need - GAP, 2)})
            t += dur
    seg["end"] = round(t, 3); segments.append(seg)
total = round(t + 0.6, 3)
json.dump({"total": total, "segments": segments, "timings": lines}, open(OUT, "w"), indent=1, ensure_ascii=False)
print(f"total {total:.1f}s = {int(total // 60)}:{total % 60:04.1f}   lines {len(lines)}   words {sum(words(l['hinglish']) for l in lines)}")
for s in segments: print(f"  {s['start']:7.1f}-{s['end']:7.1f}  {s['type']:4} {s['chapter']}")
