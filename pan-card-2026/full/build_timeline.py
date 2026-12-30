"""Segment timeline from voice line durations.  python build_timeline.py <voice_dir|--estimate> <out.json>"""
import json, os, sys, wave
import numpy as np


def chunk_starts(wp):
    """Start times (s) of the comma-chunks inside a line: chunks are joined by >=0.11 s of digital silence."""
    with wave.open(wp) as w:
        sr = w.getframerate(); a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16)
        if w.getnchannels() > 1: a = a[::w.getnchannels()]
    z = np.abs(a) <= 1; out = [0.0]; i = 0; n = len(a); g = int(0.11 * sr)
    edges = np.flatnonzero(np.diff(np.concatenate([[0], z.astype(np.int8), [0]])))
    for st, en in zip(edges[::2], edges[1::2]):
        if en - st >= g and st > 0 and en < n: out.append(round(en / sr, 3))
    return out

HERE = os.path.dirname(os.path.abspath(__file__))
script = json.load(open(sys.argv[3] if len(sys.argv) > 3 else f"{HERE}/script.json"))
ORDER = list(dict.fromkeys(x[0] for x in script))
CARDS = {"A", "F", "F2", "I", "PH", "DA", "DN", "DP", "DT", "DI", "SA", "SN", "ST", "SM", "SI", "KA", "KU", "KN", "KG", "KT", "KI", "RA", "RN", "RT", "RI", "MA", "MN", "MP", "MT", "MI",
          "NA", "NB", "NC", "ND", "NE", "NF", "NG", "NH", "NI", "NJ", "NK", "NL", "NM", "NN",
          "PA", "PB", "PC", "PD", "PE", "PF", "PG", "PI", "PJ", "PK", "PL",
          "LA", "LB", "LC", "LD", "LE", "LF", "LG", "LH", "LI", "LJ", "LK",
          "UA", "UB", "UC", "UD", "UE", "UF",
          "WA", "WB", "WC", "WD", "WE", "WF", "WG", "WH", "WI", "WJ", "WK", "WL",
          "XA", "XB", "XC", "XD", "XE", "XF", "XG", "XH", "XI", "XJ",
          "YA", "YB", "YC", "YD", "YE", "YF", "YG",
          "ZA", "ZB", "ZC", "ZD", "ZE", "ZF", "ZG", "ZH", "ZI"}
MIN_SLOT = {  # seconds from a line's start to the next line's start (room for on-screen actions)
    "B": {0: 2.8}, "C": {0: 1.8}, "D": {0: 1.5},
    "E": {1: 2.3, 2: 2.9, 4: 4.7, 5: 1.2, 8: 5.1, 10: 1.7, 11: 2.3, 13: 1.4},
    "G": {0: 1.5}, "H": {1: 1.6, 2: 3.0},
    "S": {0: 4.6},
    "T1": {2: 2.4}, "T2": {5: 2.2, 6: 4.5}, "T3": {0: 4.2, 2: 3.8, 3: 4.4, 6: 3.8}, "T4": {0: 3.6, 1: 2.6, 2: 6.6, 4: 3.8, 5: 4.0},
    "T5": {2: 3.6, 3: 3.6, 10: 4.6, 11: 2.4}, "T6": {1: 7.2, 3: 6.8, 5: 3.0, 6: 4.4, 8: 4.2},
    "T6U": {0: 4.2, 3: 3.2}, "T7": {1: 3.4, 2: 3.8, 4: 3.4, 5: 3.4, 7: 3.2},
    "T8": {0: 4.0, 2: 4.4, 4: 5.6, 7: 3.6},
    # e-PAN download video
    # PAN status video
    "S1": {0: 4.6}, "S2": {0: 3.6, 1: 5.2, 2: 4.6, 3: 4.4}, "S3": {0: 3.8, 1: 5.0},
    # PAN correction video
    "K1": {0: 4.6}, "K2": {1: 5.0, 3: 3.6, 4: 5.2, 6: 6.6, 9: 5.0, 10: 5.2, 12: 5.0}, "K3": {2: 3.0, 10: 3.6},
    "K4": {0: 4.2, 2: 4.4, 3: 3.8, 5: 2.6, 7: 4.6, 9: 5.6, 12: 4.2, 14: 3.6},
    "K5": {0: 5.4, 1: 6.4, 2: 5.8, 3: 5.6}, "KD": {0: 2.2}, "KF": {0: 2.2}, "KP": {0: 3.4, 7: 4.4, 8: 3.6, 9: 4.4},
    # PAN-Aadhaar link video
    "L1": {0: 4.6, 1: 4.2, 2: 5.2, 3: 4.0},
    "L2": {0: 4.6, 1: 4.4, 2: 4.2, 3: 4.0, 4: 4.2},
    "L3": {0: 4.6, 1: 4.6, 2: 4.2, 3: 4.0, 4: 4.4, 5: 4.4, 6: 4.4, 7: 4.6, 8: 4.2},
    "L4": {0: 4.6, 1: 4.4, 2: 4.0, 3: 4.0, 4: 4.4, 5: 4.6},
    "L5": {0: 4.6, 1: 4.4, 2: 4.0, 3: 3.8, 4: 4.2, 5: 4.0, 6: 4.2, 7: 4.6, 8: 4.4, 9: 4.0, 10: 4.2, 11: 4.4, 12: 4.6, 13: 4.2},
    "L6": {0: 4.6, 1: 4.2, 2: 4.2, 3: 4.2, 4: 4.4, 5: 4.6, 6: 4.2, 7: 4.0, 8: 4.2, 9: 4.4},
    "L7": {0: 4.6, 1: 4.0, 2: 4.0, 3: 4.0, 4: 4.8, 5: 4.4, 6: 4.6, 7: 4.4, 8: 4.6},
    "L8": {0: 4.6, 1: 4.4, 2: 4.0, 3: 4.4, 4: 4.0, 5: 4.6, 6: 4.2, 7: 4.4, 8: 4.4},
    # PAN address change (Aadhaar e-KYC) video
    "U1": {0: 4.8, 1: 4.6, 2: 5.0, 3: 4.6, 4: 2.6},
    "U2": {0: 3.6, 1: 4.6, 2: 4.2, 3: 4.2, 4: 4.2, 5: 4.4, 6: 4.2, 7: 3.8, 8: 4.4, 9: 4.4, 10: 4.6},
    "U3": {0: 4.0, 1: 4.2, 2: 4.2, 3: 4.2, 4: 4.6, 5: 4.4, 6: 4.0, 7: 4.4, 8: 3.6, 9: 3.4, 10: 3.8, 11: 5.0, 12: 3.6, 13: 5.0},
    "U4": {0: 4.6, 1: 4.2, 2: 4.2, 3: 4.6, 4: 5.0, 5: 5.0, 6: 4.0, 7: 3.8, 8: 4.2},
    "U5": {0: 4.6, 1: 4.4, 2: 5.0},
    # SBI net banking registration video
    "W1": {1: 5.2, 5: 3.8, 7: 2.8}, "W2": {0: 3.6, 5: 3.4},
    "W3": {0: 4.8, 1: 4.2, 3: 4.4, 5: 4.0, 6: 3.6, 7: 3.2, 10: 4.2},
    "W4": {0: 3.4, 1: 5.4, 2: 3.8}, "W5": {0: 3.4, 1: 3.8},
    "W6": {0: 3.8, 3: 4.4, 4: 3.6, 6: 4.8, 8: 3.4},
    # Reprint PAN card video
    "R1": {0: 5.2, 1: 4.2}, "R2": {0: 2.6, 1: 4.6, 3: 3.6, 4: 4.6, 5: 5.0, 6: 7.4, 8: 5.2, 9: 2.8, 10: 5.0},
    "R3": {0: 2.6, 1: 5.0, 4: 6.6, 5: 4.6, 6: 4.2, 7: 4.6},
    # Instant e-PAN (free PAN through Aadhaar) video
    "P1": {0: 4.2, 1: 3.6, 2: 4.6},
    "P2": {0: 3.6, 1: 4.6},
    "P3": {0: 4.0, 1: 4.6, 2: 3.8, 3: 4.2},
    "P4": {0: 4.0, 1: 4.2, 2: 4.6, 3: 4.0, 4: 5.0, 5: 4.2},
    "P5": {0: 4.6, 1: 4.2, 2: 4.0, 3: 4.4, 4: 4.0, 5: 4.8, 6: 4.2},
    "P6": {0: 3.0, 1: 4.2, 2: 4.2, 3: 4.4, 4: 4.0, 5: 3.4, 6: 4.2},
    "P7": {0: 4.2, 1: 3.6, 2: 4.2, 3: 3.6, 4: 4.6, 5: 3.8},
    "P8": {0: 4.2, 1: 3.8, 2: 4.6, 3: 4.4, 4: 3.6, 5: 4.0, 6: 4.6, 7: 4.4, 8: 3.8, 9: 4.2},
    # minor (child) PAN card - full step by step video
    "N1": {0: 4.0, 1: 3.4, 2: 3.6},
    "N2": {0: 4.4, 1: 4.2, 2: 4.6, 3: 3.0, 4: 5.0, 5: 5.6},
    "N3": {0: 3.6, 1: 4.6},
    "N4": {0: 4.2, 1: 3.6, 2: 4.6, 3: 4.2},
    "N5": {0: 3.6, 1: 3.8, 2: 4.6, 3: 3.6, 4: 5.0, 5: 3.4, 6: 3.2, 7: 5.6, 8: 2.8, 9: 2.6, 10: 3.0, 11: 4.6},
    "N6": {0: 3.6, 1: 4.6, 2: 5.0, 3: 4.6, 4: 5.4},
    "N7": {0: 4.0, 1: 3.6, 2: 5.0},
    # minor (child) PAN card video
    "M1": {0: 4.4, 1: 4.2, 2: 4.6, 3: 3.0, 4: 5.0, 5: 5.6},
    "M3": {0: 3.6, 1: 4.6}, "M2": {0: 3.6, 1: 4.6, 2: 5.0, 3: 4.6, 4: 5.4},
    "M4": {0: 3.6, 1: 3.8, 2: 4.6, 3: 5.0, 4: 3.4, 5: 3.2, 6: 5.6, 7: 2.8, 8: 2.6, 9: 4.6},
    # CSC ID / TEC certificate video (real pages of cscentrepreneur.in)
    "Y1": {0: 5.2, 5: 4.2, 8: 4.6}, "Y2": {0: 5.0, 1: 4.6, 2: 4.6},
    "D1": {0: 4.6}, "D2": {0: 2.6, 6: 3.9, 8: 3.0, 10: 4.6}, "D3": {1: 3.4}, "D4": {1: 3.6}, "D5": {0: 4.2, 3: 3.6},
    # PAN apply on mobile video (real Protean pages in a phone-size browser window)
    "Z1": {0: 4.6, 4: 4.6}, "Z2": {0: 5.6, 3: 5.2, 4: 5.0, 5: 4.6, 6: 5.6},
    "Z3": {0: 5.4, 2: 3.6, 3: 4.6, 4: 6.6, 8: 7.4, 10: 4.2, 11: 5.0}, "Z4": {0: 4.6, 2: 4.6},
}
GAP, TAIL = 0.42, 0.75
src = sys.argv[1]
idx = 0
segs, flat = {}, []
for name in ORDER:
    n = sum(1 for x in script if x[0] == name)
    lead = 0.35 if name in CARDS else (0.3 if name == "B" else 0.55)
    t, lines = lead, []
    for k in range(n):
        if src == "--estimate":
            d = len(script[idx][1]) / 14.5
        else:
            wp = f"{src}/{script[idx][4]}" if len(script[idx]) > 4 else f"{src}/line_{idx + 1:03d}.wav"
            with wave.open(wp) as w:
                d = w.getnframes() / w.getframerate()
        lines.append({"start": round(t, 3), "end": round(t + d, 3), "idx": idx, "dur": round(d, 3), "wav": script[idx][4] if len(script[idx]) > 4 else None})
        if src != "--estimate": lines[-1]["cs"] = chunk_starts(wp)
        t += max(d + GAP, MIN_SLOT.get(name, {}).get(k, 0))
        idx += 1
    dur = round(max(lines[-1]["end"], t - GAP) + TAIL, 3)
    segs[name] = {"dur": dur, "lines": lines}
off = 0.0
for name in ORDER:
    segs[name]["offset"] = round(off, 3)
    off += segs[name]["dur"]
json.dump({"order": ORDER, "total": round(off, 3), "segments": segs}, open(sys.argv[2], "w"), indent=1, ensure_ascii=False)
print("total", round(off, 1), "s raw ->", round(off / 1.1, 1), "s at 1.1x")
