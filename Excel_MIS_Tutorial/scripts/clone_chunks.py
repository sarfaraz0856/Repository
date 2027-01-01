#!/usr/bin/env python3
"""
Cloned narration, chunk by chunk (run inside the Chatterbox venv of the Voice Clone Kit).

The kit's make_voice.py speaks a line in chunks and joins them. Whole lines could not be checked
well: a chunk sometimes ends in a burst of noise or a hum, or mumbles a word, and the line still
passed. Here every chunk is one script line for the unchanged make_voice.py, so each chunk gets
several takes and each take is checked on its own:

  plan KIT ROUND [--cands N] [--only beat:idx,...] [--batch 46]
        writes KIT/rounds/ROUND/bNN/script.txt (+ map.json) for
            python KIT/make_voice.py --ref KIT/voice_reference.wav --text script.txt --out out --takes 1
        The kit seeds a take by its line number, so a chunk never gets a line number it had before.
  score KIT ROUND
        per take: cut what is not speech from both ends (Silero VAD), then faster-whisper "small"
        (the kit's check) against the chunk text: missing, extra or repeated words, pace, and
        noise left inside the take
  pick KIT
        best take per chunk over all rounds -> KIT/picks.json, and the chunks that still fail
  assemble KIT
        joins the picked chunks with the kit's pauses (0.14 s, 0.30 s after a sentence)
        -> KIT/voice_out/line_NNN.wav

KIT/chunks.json comes from `python3 scripts/clone_voice.py chunks KIT/chunks.json`.
"""
import difflib, glob, json, os, re, sys, unicodedata

SR = 48000
PACE = 14.5                  # the kit's "natural Hindi pace", characters per second
SCORE_MIN, RECALL_MIN, EXTRA_MAX = 0.78, 0.74, 1.30
PACE_OK = (0.55, 1.45)
JUNK_DB, JUNK_S = -42.0, 0.30      # loud non-speech between the words
BURST_S = 0.20                     # a run of loud noise-like frames (clean takes stay under 0.12 s)

FOLD = str.maketrans({"ट": "त", "ठ": "थ", "ड": "द", "ढ": "ध", "ण": "न", "ष": "स", "श": "स", "ी": "ि", "ू": "ु",
                      "ै": "े", "ौ": "ो", "ऑ": "आ", "ॉ": "ा", "ई": "इ", "ऊ": "उ", "ऐ": "ए", "औ": "ओ", "ञ": "न",
                      "ङ": "न", "व": "ब"})


def skel(t):
    """Sound skeleton: whisper-small spells Hindi loosely (टोटल/तोटल, डेटा/देटा), so fold what it
    mixes up and compare the rest."""
    t = unicodedata.normalize("NFD", t)
    t = re.sub(r"[\u093c\u0901\u0902\u094d\u200c\u200d]", "", t)
    t = re.sub(r"[^\u0900-\u097f]", "", t.translate(FOLD))
    return re.sub(r"(.)\1+", r"\1", t)


def text_match(script, heard):
    a, b = skel(script), skel(heard)
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    return sm.ratio(), sum(m.size for m in sm.get_matching_blocks()) / max(1, len(a))


def cid(c):
    return f"{c['beat']}:{c['idx']}"


def load_chunks(kit):
    return json.load(open(f"{kit}/chunks.json", encoding="utf-8"))


def ledger(kit):
    """chunk id -> line numbers (= seeds) already used, over all planned rounds"""
    used = {}
    for m in glob.glob(f"{kit}/rounds/*/b*/map.json"):
        for n, c in enumerate(json.load(open(m)), 1):
            used.setdefault(c, set()).add(n)
    return used


def plan(kit, rnd, cands, only, batch):
    chunks = {cid(c): c for c in load_chunks(kit)}
    ids = [i for i in chunks if not only or i in only]
    used = ledger(kit)
    todo = [i for k in range(cands) for i in ids[(7 * k) % len(ids):] + ids[:(7 * k) % len(ids)]]
    batches = [todo[i:i + batch] for i in range(0, len(todo), batch)]
    for b, items in enumerate(batches, 1):
        items = list(items)
        for pos in range(len(items)):               # a chunk must not meet a seed it already had
            if pos + 1 in used.get(items[pos], ()):
                swap = next(j for j in range(len(items)) if j != pos and pos + 1 not in used.get(items[j], ())
                            and j + 1 not in used.get(items[pos], ()))
                items[pos], items[swap] = items[swap], items[pos]
        for pos, i in enumerate(items, 1):
            assert pos not in used.get(i, ()), (i, pos)
            used.setdefault(i, set()).add(pos)
        d = f"{kit}/rounds/{rnd}/b{b:02d}"
        os.makedirs(d, exist_ok=True)
        open(f"{d}/script.txt", "w", encoding="utf-8").write("\n".join(chunks[i]["text"] for i in items) + "\n")
        json.dump(items, open(f"{d}/map.json", "w"))
    secs = sum(len(chunks[i]["text"]) for i in todo) / PACE
    print(f"{rnd}: {len(todo)} takes of {len(ids)} chunks in {len(batches)} batches, about {secs:.0f} s of speech")


def burst(y, sr):
    """Longest run (s) of loud frames with a flat, noise-like spectrum: the model's noise bursts.
    Fricatives are as flat but short and much quieter."""
    import numpy as np
    n, hop = 1024, 480
    if len(y) < 2 * n:
        return 0.0
    fr = np.array([y[i:i + n] for i in range(0, len(y) - n, hop)]) * np.hanning(n)
    S = np.abs(np.fft.rfft(fr, axis=1)) ** 2 + 1e-12
    f = np.fft.rfftfreq(n, 1 / sr)
    S = S[:, (f > 150) & (f < 8000)]
    e = S.sum(1)
    bad = (10 * np.log10(e / e.max()) > -15) & (np.exp(np.mean(np.log(S), 1)) / np.mean(S, 1) > 0.12)
    best = cur = 0
    for b in bad:
        cur = cur + 1 if b else 0
        best = max(best, cur)
    return best * hop / sr


def clean(y, sr, vad):
    """Keep the speech, drop what the model added before and after it. Returns (samples, junk_s):
    junk_s = seconds of loud non-speech left between the speech parts."""
    import numpy as np, librosa
    from faster_whisper.vad import get_speech_timestamps, VadOptions
    y16 = librosa.resample(y, orig_sr=sr, target_sr=16000)
    ts = get_speech_timestamps(y16, VadOptions(threshold=0.45, min_silence_duration_ms=150, speech_pad_ms=30,
                                               min_speech_duration_ms=100))
    if not ts:
        return y[:0], 9.0
    a = max(0, int((ts[0]["start"] / 16000 - 0.06) * sr))
    b = min(len(y), int((ts[-1]["end"] / 16000 + 0.10) * sr))
    junk = 0.0
    for p, q in zip(ts, ts[1:]):
        seg = y[int(p["end"] / 16000 * sr) + int(0.05 * sr): int(q["start"] / 16000 * sr) - int(0.05 * sr)]
        hop = sr // 50
        for i in range(0, len(seg) - hop, hop):
            if 20 * np.log10(np.sqrt(np.mean(seg[i:i + hop] ** 2)) + 1e-9) > JUNK_DB:
                junk += hop / sr
    out = y[a:b].copy()
    f = min(len(out) // 4, int(0.05 * sr))
    out[:f // 4] *= np.linspace(0, 1, f // 4)
    out[-f:] *= np.linspace(1, 0, f)
    return out, junk


def score(kit, rnd):
    import numpy as np, librosa, soundfile as sf
    from faster_whisper import WhisperModel
    chunks = {cid(c): c for c in load_chunks(kit)}
    asr = WhisperModel("small", device="cpu", compute_type="int8")
    for d in sorted(glob.glob(f"{kit}/rounds/{rnd}/b*")):
        path = f"{d}/scores.json"
        res = json.load(open(path)) if os.path.exists(path) else {}
        os.makedirs(f"{d}/clean", exist_ok=True)
        for n, i in enumerate(json.load(open(f"{d}/map.json")), 1):
            wav = f"{d}/out/line_{n:03d}.wav"
            if str(n) in res or not os.path.exists(wav):
                continue
            y, sr = sf.read(wav, dtype="float32")
            assert sr == SR
            raw = len(y) / sr
            y, junk = clean(y, sr, None)
            text = chunks[i]["text"]
            if len(y) < sr // 4:
                res[str(n)] = dict(id=i, score=0, recall=0, extra=0, pace=0, junk=9, burst=0, dur=0, cut=raw, prob=0, heard="")
                continue
            sf.write(f"{d}/clean/line_{n:03d}.wav", y, sr)
            y16 = librosa.resample(y, orig_sr=sr, target_sr=16000)
            segs, _ = asr.transcribe(y16, language="hi", beam_size=5)
            segs = list(segs)
            heard = " ".join(s.text.strip() for s in segs)
            sc, rc = text_match(text, heard)
            dur = len(y) / sr
            res[str(n)] = dict(id=i, score=round(sc, 3), recall=round(rc, 3),
                               extra=round(len(skel(heard)) / max(1, len(skel(text))), 2),
                               pace=round(dur / (len(text) / PACE), 2), junk=round(junk, 2),
                               burst=round(burst(y, sr), 2), dur=round(dur, 2), cut=round(raw - dur, 2),
                               prob=round(float(np.exp(np.mean([s.avg_logprob for s in segs]))) if segs else 0, 2),
                               heard=heard)
        json.dump(res, open(path, "w"), ensure_ascii=False, indent=1)
        print(f"{d}: {len(res)} takes scored", flush=True)


def sound_ok(v):
    return PACE_OK[0] <= v["pace"] <= PACE_OK[1] and v["junk"] < JUNK_S and v["burst"] < BURST_S


def ok(v):
    return v["score"] >= SCORE_MIN and v["recall"] >= RECALL_MIN and v["extra"] <= EXTRA_MAX and sound_ok(v)


def rank(v):
    return (ok(v), sound_ok(v), round(v["score"] + v["recall"] - max(0, v["extra"] - 1.1), 2), v["prob"])


def pick(kit):
    chunks = load_chunks(kit)
    best, count = {}, {}
    for path in sorted(glob.glob(f"{kit}/rounds/*/b*/scores.json")):
        d = os.path.dirname(path)
        for n, v in json.load(open(path)).items():
            v = dict(v, wav=f"{d}/clean/line_{int(n):03d}.wav")
            count[v["id"]] = count.get(v["id"], 0) + 1
            if v["id"] not in best or rank(v) > rank(best[v["id"]]):
                best[v["id"]] = v
    picks = {i: best[i] for i in (cid(c) for c in chunks) if i in best}
    json.dump(picks, open(f"{kit}/picks.json", "w"), ensure_ascii=False, indent=1)
    fail = [i for i, v in picks.items() if not ok(v)]
    miss = [cid(c) for c in chunks if cid(c) not in picks]
    print(f"{len(picks)} of {len(chunks)} chunks have a take; {len(picks) - len(fail)} pass; not taken yet: {len(miss)}")
    for i in fail:
        v = picks[i]
        t = next(c["text"] for c in chunks if cid(c) == i)
        print(f"  {i:6s} takes {count[i]}  score {v['score']:.2f} recall {v['recall']:.2f} extra {v['extra']:.2f} "
              f"pace {v['pace']:.2f} junk {v['junk']:.2f} burst {v['burst']:.2f}\n"
              f"         text:  {t}\n         heard: {v['heard']}")
    print("fail:", ",".join(fail))


def assemble(kit):
    import numpy as np, soundfile as sf
    chunks, picks = load_chunks(kit), json.load(open(f"{kit}/picks.json"))
    os.makedirs(f"{kit}/voice_out", exist_ok=True)
    for beat in sorted({c["beat"] for c in chunks}):
        cs = [c for c in chunks if c["beat"] == beat]
        if any(cid(c) not in picks for c in cs):
            print(f"line {beat}: not all chunks taken, left as it is")
            continue
        parts = []
        for c in cs:
            y, sr = sf.read(picks[cid(c)]["wav"], dtype="float32")
            parts += [y, np.zeros(int(c["gap"] * sr), dtype="float32")]
        sf.write(f"{kit}/voice_out/line_{beat:03d}.wav", np.concatenate(parts), SR)
    print("assembled", f"{kit}/voice_out")


if __name__ == "__main__":
    cmd, kit = sys.argv[1], sys.argv[2]
    arg = sys.argv[3:]
    opt = lambda k, d: arg[arg.index(k) + 1] if k in arg else d
    if cmd == "plan":
        only = set(opt("--only", "").split(",")) - {""}
        plan(kit, arg[0], int(opt("--cands", 2)), only, int(opt("--batch", 46)))
    elif cmd == "score":
        score(kit, arg[0])
    elif cmd == "pick":
        pick(kit)
    elif cmd == "assemble":
        assemble(kit)
