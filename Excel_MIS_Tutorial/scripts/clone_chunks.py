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
        per take: cut what is not speech from both ends (Silero VAD), then speech recognition
        (faster-whisper large-v3-turbo) against the chunk text: missing, extra or repeated words,
        pace, and noise left inside the take
  pick KIT
        best take per chunk over all rounds -> KIT/picks.json, and the chunks that still fail
  assemble KIT
        joins the picked chunks with the kit's pauses (0.14 s, 0.30 s after a sentence), grown a
        little where a line is shorter than its slot in the video (KIT/slots.json)
        -> KIT/voice_out/line_NNN.wav

KIT/chunks.json comes from `python3 scripts/clone_voice.py chunks KIT/chunks.json`.
"""
import difflib, glob, json, os, re, sys, unicodedata

SR = 48000
PACE = 14.5                  # the kit's "natural Hindi pace", characters per second
SCORE_MIN, RECALL_MIN, EXTRA_MAX = 0.85, 0.85, 1.20
PACE_OK = (0.55, 1.45)
JUNK_DB, JUNK_S = -42.0, 0.30      # loud non-speech between the words
BURST_S = 0.20                     # a run of loud noise-like frames (clean takes stay under 0.12 s)
HUM_SIM, HUM_S = 0.80, 0.70        # a steady drone: clean takes stay under 0.5 s, the drones found ran over 1 s

# ---- text match -------------------------------------------------------------------------------
# The ASR model writes Hinglish in mixed form ("MIS का मतलब है Management Information System",
# "रो नंबर 182", "14,28,190"), the script is all Devanagari. Both are reduced to the same rough
# string of consonant classes before they are compared, numbers and letter names spelled out.
ONES = ("शून्य एक दो तीन चार पांच छह सात आठ नौ दस ग्यारह बारह तेरह चौदह पंद्रह सोलह सत्रह अठारह उन्नीस बीस इक्कीस बाईस "
        "तेईस चौबीस पच्चीस छब्बीस सत्ताईस अट्ठाईस उनतीस तीस इकतीस बत्तीस तैंतीस चौंतीस पैंतीस छत्तीस सैंतीस अड़तीस उनतालीस "
        "चालीस इकतालीस बयालीस तैंतालीस चवालीस पैंतालीस छियालीस सैंतालीस अड़तालीस उनचास पचास इक्यावन बावन तिरपन चौवन "
        "पचपन छप्पन सत्तावन अट्ठावन उनसठ साठ इकसठ बासठ तिरसठ चौंसठ पैंसठ छियासठ सड़सठ अड़सठ उनहत्तर सत्तर इकहत्तर "
        "बहत्तर तिहत्तर चौहत्तर पचहत्तर छिहत्तर सतहत्तर अठहत्तर उन्यासी अस्सी इक्यासी बयासी तिरासी चौरासी पचासी छियासी "
        "सत्तासी अट्ठासी नवासी नब्बे इक्यानवे बानवे तिरानवे चौरानवे पचानवे छियानवे सत्तानवे अट्ठानवे निन्यानवे").split()
EN_DIGIT = "ज़ीरो वन टू थ्री फ़ोर फ़ाइव सिक्स सेवन एट नाइन".split()
EN_NUM = {182: "वन एटी टू", 13: "थर्टीन", 17: "सेवेंटीन", 10: "टेन"}
LETTER = dict(zip("ABCDEFGHIJKLMNOPQRSTUVWXYZ", "ए बी सी डी ई एफ़ जी एच आई जे के एल एम एन ओ पी क्यू आर एस टी यू वी डब्ल्यू एक्स वाई ज़ेड".split()))


def hindi_number(n):
    out = []
    for unit, name in ((100000, "लाख"), (1000, "हज़ार"), (100, "सौ")):
        if n >= unit:
            out += [ONES[n // unit], name]
            n %= unit
    return " ".join(out + ([ONES[n]] if n or not out else []))


def spell(t, english):
    """digits and capital-letter names as the narration says them (amounts in Hindi, references in English)"""
    t = re.sub(r"(?<=\d),(?=\d)", "", t)
    num = (lambda m: EN_NUM.get(int(m.group()), " ".join(EN_DIGIT[int(d)] for d in m.group()))) if english else \
          (lambda m: hindi_number(int(m.group())) if len(m.group()) < 8 else m.group())
    t = re.sub(r"\d+", lambda m: " " + num(m) + " ", t)
    return re.sub(r"\b[A-Z]{1,4}s?\b", lambda m: " ".join(LETTER[c] for c in m.group().rstrip("s")), t)


DEV = {}
for cls, chars in dict(k="कख", g="गघ", s="चछजझशषस", t="टठतथ", d="डढदध", n="नणमञङंँ", p="पफ", b="बभव", y="य", r="रऋ", l="ल").items():
    DEV.update({c: cls for c in chars})
LAT_RULES = [("tion", "sn"), ("sion", "sn"), ("ph", "p"), ("ck", "k"), ("ch", "s"), ("sh", "s"), ("th", "t"), ("qu", "kb"),
             ("x", "ks"), ("ce", "se"), ("ci", "si"), ("cy", "si"), ("c", "k"), ("ge", "se"), ("gi", "si"), ("z", "s"),
             ("j", "s"), ("f", "p"), ("v", "b"), ("w", "b"), ("m", "n"), ("q", "k")]


def skel(t):
    t = unicodedata.normalize("NFD", t)
    out = []
    for w in re.findall(r"[A-Za-z]+|[\u0900-\u097f]+", t):
        if w[0].isascii():
            w = w.lower()
            for a, b in LAT_RULES:
                w = w.replace(a, b)
            out.append(("a" if w[0] in "aeiou" else "") + re.sub(r"[^kgstdnpbyrl]", "", w))
        else:       # a word that starts with a vowel keeps a mark: "एम आई एस" must not equal "मिस"
            out.append(("a" if "\u0904" <= w[0] <= "\u0914" else "") + "".join(DEV.get(c, "") for c in w))
    return re.sub(r"(.)\1+", r"\1", "".join(out))


def text_match(script, heard):
    """(similarity, share of the script that was heard, heard length / script length), best over
    reading the heard digits as Hindi amounts or as English references"""
    a, best = skel(script), (0, 0, 0)
    for english in (False, True):
        b = skel(spell(heard, english))
        sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
        best = max(best, (sm.ratio(), sum(m.size for m in sm.get_matching_blocks()) / max(1, len(a)), len(b) / max(1, len(a))))
    return best


def cid(c):
    return f"{c['beat']}:{c['idx']}"


def load_chunks(kit):
    return json.load(open(f"{kit}/chunks.json", encoding="utf-8"))


def ledger(kit):
    """line numbers every text was already generated at: the kit seeds a take with its line number,
    so the same text on the same line gives the same audio again"""
    used = {}
    for m in glob.glob(f"{kit}/rounds/*/b*/map.json"):
        said = open(f"{os.path.dirname(m)}/script.txt", encoding="utf-8").read().split("\n")
        for n in range(1, len(json.load(open(m))) + 1):
            used.setdefault(said[n - 1], set()).add(n)
    return used


def plan(kit, rnd, cands, only, batch):
    chunks = {cid(c): c for c in load_chunks(kit)}
    ids = [i for i in chunks if not only or i in only]
    used = ledger(kit)
    free = lambda i, n: n not in used.get(chunks[i]["text"], ())
    todo = [i for k in range(cands) for i in ids[(7 * k) % len(ids):] + ids[:(7 * k) % len(ids)]]
    total, b = len(todo), 0
    while todo:
        b += 1
        items = []
        while todo and len(items) < batch:
            n = len(items) + 1
            i = next((i for i in todo if free(i, n)), None)
            if i is None:                       # every take left already had this line number: the line
                i = next(i for i in chunks if free(i, n))      # goes to one more take of another chunk
            else:
                todo.remove(i)
            items.append(i)
            used.setdefault(chunks[i]["text"], set()).add(n)
        d = f"{kit}/rounds/{rnd}/b{b:02d}"
        os.makedirs(d, exist_ok=True)
        open(f"{d}/script.txt", "w", encoding="utf-8").write("\n".join(chunks[i]["text"] for i in items) + "\n")
        json.dump(items, open(f"{d}/map.json", "w"))
    print(f"{rnd}: {total} takes of {len(ids)} chunks in {b} batches")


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


def hum(y, sr):
    """(length, start) in seconds of the longest steady drone. The model sometimes ends a take on a
    held "hmmm" that the voice detector takes for speech. In a drone the fine spectrum between 700
    and 3500 Hz stays the same from frame to frame; in speech, even in a held vowel, the pitch
    drifts and the harmonics move."""
    import numpy as np
    n, hop = 4096, 960
    if len(y) < n + 2 * hop:
        return 0.0, 0.0
    w, fr = np.hanning(n), np.fft.rfftfreq(n, 1 / sr)
    P = np.array([np.abs(np.fft.rfft(y[i:i + n] * w)) ** 2 + 1e-12 for i in range(0, len(y) - n, hop)])
    e = 10 * np.log10(P.sum(1))
    B = np.sqrt(P[:, (fr >= 700) & (fr <= 3500)])
    B /= np.linalg.norm(B, axis=1, keepdims=True)
    still = np.r_[False, (B[1:] * B[:-1]).sum(1) > HUM_SIM] & (e > e.max() - 50)
    best, i = (0, 0), 0
    while i < len(still):
        j = i
        while j < len(still) and still[j]:
            j += 1
        if j - i > best[1] - best[0]:
            best = (i, j)
        i = j + 1
    return (best[1] - best[0]) * hop / sr, best[0] * hop / sr


def clean(y, sr, vad):
    """Keep the speech, drop what the model added before and after it. Returns (samples, junk_s):
    junk_s = seconds of loud non-speech left between the speech parts. A drone at either end is
    cut off as well (one in the middle stays and fails the take on its "hum" value)."""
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
    for _ in range(2):
        length, start = hum(out, sr)
        if length < HUM_S:
            break
        if len(out) / sr - (start + length) < 0.30:
            out = out[:int(start * sr)]
        elif start < 0.30:
            out = out[int((start + length) * sr):]
        else:
            break
    f = min(len(out) // 4, int(0.05 * sr))
    out[:f // 4] *= np.linspace(0, 1, f // 4)
    out[-f:] *= np.linspace(1, 0, f)
    return out, junk


ASR = "mobiuslabsgmbh/faster-whisper-large-v3-turbo"
# Style hint only (no word of the script in it): write English words and numbers in Devanagari.
ASR_PROMPT = "यह हिंदी ट्यूटोरियल है। कंप्यूटर, मोबाइल, इंटरनेट, सॉफ़्टवेयर, ऑफ़िस, बिज़नेस, मार्केटिंग। कुल दो हज़ार पाँच सौ, सेक्शन बी फ़ोर।"


def score(kit, rnd, only=None):
    """whisper "small" (the kit's check) was tried first: on these short Hinglish takes its text changed
    from run to run (the same take scored 0.27 and 0.70), so takes are read with large-v3-turbo."""
    import numpy as np, librosa, soundfile as sf
    from faster_whisper import WhisperModel
    chunks = {cid(c): c for c in load_chunks(kit)}
    asr = WhisperModel(ASR, device="cpu", compute_type="int8", cpu_threads=int(os.environ.get("ASR_THREADS", 4)))
    for d in sorted(glob.glob(f"{kit}/rounds/{rnd}/b*")):
        if only and os.path.basename(d) not in only:
            continue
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
                res[str(n)] = dict(id=i, score=0, recall=0, extra=0, pace=0, junk=9, burst=0, hum=0, dur=0, cut=raw, prob=0, low=0, heard="")
                continue
            sf.write(f"{d}/clean/line_{n:03d}.wav", y, sr)
            y16 = librosa.resample(y, orig_sr=sr, target_sr=16000)
            for prompt in (ASR_PROMPT, None):     # on a short take the hint can set off a loop of its own words
                segs, _ = asr.transcribe(y16, language="hi", beam_size=1, temperature=[0.0, 0.4],
                                         condition_on_previous_text=False, initial_prompt=prompt, word_timestamps=True)
                segs = list(segs)
                heard = " ".join(sg.text.strip() for sg in segs)
                probs = sorted(w.probability for sg in segs for w in sg.words) or [0]
                sc, rc, ex = text_match(text, heard)
                if ex <= EXTRA_MAX:
                    break
            dur = len(y) / sr
            res[str(n)] = dict(id=i, score=round(sc, 3), recall=round(rc, 3), extra=round(ex, 2),
                               pace=round(dur / (len(text) / PACE), 2), junk=round(junk, 2), burst=round(burst(y, sr), 2),
                               hum=round(hum(y, sr)[0], 2),
                               dur=round(dur, 2), cut=round(raw - dur, 2), prob=round(float(np.mean(probs)), 2),
                               low=round(float(np.mean(probs[:2])), 2), heard=heard)
            if len(res) % 10 == 0:
                json.dump(res, open(path, "w"), ensure_ascii=False, indent=1)
        json.dump(res, open(path, "w"), ensure_ascii=False, indent=1)
        print(f"{d}: {len(res)} takes scored", flush=True)


def sound_ok(v):
    return PACE_OK[0] <= v["pace"] <= PACE_OK[1] and v["junk"] < JUNK_S and v["burst"] < BURST_S and v["hum"] < HUM_S


def ok(v):
    return v["score"] >= SCORE_MIN and v["recall"] >= RECALL_MIN and v["extra"] <= EXTRA_MAX and sound_ok(v)


def rank(v):
    return (ok(v), sound_ok(v), round(v["score"] + v["recall"], 1), v["low"] + v["prob"])


def pick(kit):
    chunks = load_chunks(kit)
    best, count = {}, {}                # per text: a take serves every chunk that says the same words
    for path in sorted(glob.glob(f"{kit}/rounds/*/b*/scores.json")):
        d = os.path.dirname(path)
        said = open(f"{d}/script.txt", encoding="utf-8").read().split("\n")
        for n, v in json.load(open(path)).items():
            t = said[int(n) - 1]
            v = dict(v, wav=f"{d}/clean/line_{int(n):03d}.wav")
            count[t] = count.get(t, 0) + 1
            if t not in best or rank(v) > rank(best[t]):
                best[t] = v
    best = {cid(c): best[c["text"]] for c in chunks if c["text"] in best}
    count = {cid(c): count.get(c["text"], 0) for c in chunks}
    picks = {i: best[i] for i in (cid(c) for c in chunks) if i in best}
    json.dump(picks, open(f"{kit}/picks.json", "w"), ensure_ascii=False, indent=1)
    fail = [i for i, v in picks.items() if not ok(v)]
    miss = [cid(c) for c in chunks if cid(c) not in picks]
    print(f"{len(picks)} of {len(chunks)} chunks have a take; {len(picks) - len(fail)} pass; not taken yet: {len(miss)}")
    for i in fail:
        v = picks[i]
        t = next(c["text"] for c in chunks if cid(c) == i)
        print(f"  {i:6s} takes {count[i]}  score {v['score']:.2f} recall {v['recall']:.2f} extra {v['extra']:.2f} "
              f"pace {v['pace']:.2f} junk {v['junk']:.2f} burst {v['burst']:.2f} hum {v['hum']:.2f}\n"
              f"         text:  {t}\n         heard: {v['heard']}")
    print("fail:", ",".join(fail))
    print("not taken:", ",".join(miss))


GAP_MAX = {0.14: 0.45, 0.30: 0.80}     # how far a pause may grow to fill its slot


def assemble(kit):
    """Join the picked chunks. The cleaned takes are shorter than the video's speech slots (the
    noise after the words is gone), so the pauses between chunks grow, within GAP_MAX, towards
    92 % of the slot: the narration then stays in step with what happens on screen."""
    import numpy as np, soundfile as sf
    chunks, picks = load_chunks(kit), json.load(open(f"{kit}/picks.json"))
    slots = json.load(open(f"{kit}/slots.json")) if os.path.exists(f"{kit}/slots.json") else None
    os.makedirs(f"{kit}/voice_out", exist_ok=True)
    total = 0.0
    for beat in sorted({c["beat"] for c in chunks}):
        cs = [c for c in chunks if c["beat"] == beat]
        if any(cid(c) not in picks for c in cs):
            print(f"line {beat}: not all chunks taken, left as it is")
            continue
        ys = [sf.read(picks[cid(c)]["wav"], dtype="float32")[0] for c in cs]
        gaps = [c["gap"] for c in cs]
        if slots:
            want = min(slots[beat - 1][1], 0.92 * slots[beat - 1][0]) - sum(len(y) for y in ys) / SR - sum(gaps)
            room = [GAP_MAX[g] - g if g else 0.0 for g in gaps]
            if want > 0 and sum(room) > 0:
                k = min(1.0, want / sum(room))
                gaps = [g + k * r for g, r in zip(gaps, room)]
        parts = []
        for y, g in zip(ys, gaps):
            parts += [y, np.zeros(int(g * SR), dtype="float32")]
        line = np.concatenate(parts)
        total += len(line) / SR
        sf.write(f"{kit}/voice_out/line_{beat:03d}.wav", line, SR)
    print(f"assembled {kit}/voice_out, {total:.1f} s of narration")


if __name__ == "__main__":
    cmd, kit = sys.argv[1], sys.argv[2]
    arg = sys.argv[3:]
    opt = lambda k, d: arg[arg.index(k) + 1] if k in arg else d
    if cmd == "plan":
        only = set(opt("--only", "").split(",")) - {""}
        plan(kit, arg[0], int(opt("--cands", 2)), only, int(opt("--batch", 46)))
    elif cmd == "score":
        score(kit, arg[0], set(opt("--batches", "").split(",")) - {""})
    elif cmd == "pick":
        pick(kit)
    elif cmd == "assemble":
        assemble(kit)
