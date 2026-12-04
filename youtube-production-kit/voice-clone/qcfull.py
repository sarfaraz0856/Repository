"""Line-by-line QC of a finished narration track against the script.
Cuts each line out of the voice track (timing from <name>_voice.json), splits it at pauses, transcribes every piece with
Whisper forced to Devanagari (Latin letters and digits suppressed, so English words and numbers come out as they sound),
and compares with the script text. Prints one JSON object per line as it goes.
usage: qcfull.py <voice.wav> <voice.json> <tts.txt> <out.jsonl> [first last | id,id,id]"""
import sys, json, re, difflib, numpy as np, soundfile as sf, librosa
from faster_whisper import WhisperModel
wav, meta, tts, outp = sys.argv[1:5]
IDS = None
if len(sys.argv) > 5 and "," in sys.argv[5] or (len(sys.argv) == 6):   # "3,17,85" = only these lines
    IDS = [int(x) for x in sys.argv[5].split(",") if x]; first, last = 1, 10 ** 6
else:
    first = int(sys.argv[5]) if len(sys.argv) > 5 else 1; last = int(sys.argv[6]) if len(sys.argv) > 6 else 10 ** 6
T = [l.rstrip("\n") for l in open(tts, encoding="utf-8") if l.strip()]
L = json.load(open(meta))["lines"]
y, sr = sf.read(wav, dtype="float32")
w = WhisperModel("medium", device="cpu", compute_type="int8", cpu_threads=4)
vocab = w.hf_tokenizer.get_vocab(); eot = w.hf_tokenizer.token_to_id("<|endoftext|>")
SUP = [-1] + [i for t, i in vocab.items() if i < eot and re.search(r"[A-Za-z0-9]", t)]
def norm(s):
    s = re.sub(r"[\s,।.?!'\"\-:;|…]", "", s)
    for a, b in (("़", ""), ("ँ", "ं"), ("ी", "ि"), ("ू", "ु"), ("ॉ", "ा"), ("ऑ", "आ"), ("ै", "े"), ("ौ", "ो"), ("ः", ""), ("ऐ", "ए"), ("औ", "ओ"), ("ई", "इ"), ("ऊ", "उ"), ("ण", "न"), ("ष", "श")):
        s = s.replace(a, b)
    return s
def cover(a, b):   # share of a's characters found in order inside b
    if not a: return 1.0
    return sum(m.size for m in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks()) / len(a)
def cover_runs(a, b):   # like cover(), but single matching characters do not count: a short stray word must not "match" by accident
    if not a: return 1.0
    return sum(m.size for m in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks() if m.size >= 2) / len(a)
out = open(outp, "a", encoding="utf-8")
for n in (IDS if IDS else range(first, min(last, len(L)) + 1)):
    l = L[n - 1]; a = max(0, int((l["start"] - 0.03) * sr)); b = min(len(y), int((l["start"] + l["dur"] + 0.03) * sr))
    seg = librosa.resample(y[a:b], orig_sr=sr, target_sr=16000)
    iv = librosa.effects.split(seg, top_db=35, frame_length=512, hop_length=128); m = []
    for p, q in iv:
        if m and p - m[-1][1] < 0.18 * 16000: m[-1][1] = q
        else: m.append([p, q])
    chunks = []
    for p, q in m:
        if q - p < 0.03 * 16000: chunks.append([round(p / 16000, 2), round(q / 16000, 2), ""]); continue
        s, _ = w.transcribe(seg[max(0, p - 1600):q + 1600], language="hi", beam_size=3, temperature=0.0, condition_on_previous_text=False, vad_filter=False, suppress_tokens=SUP)
        chunks.append([round(p / 16000, 2), round(q / 16000, 2), " ".join(x.text.strip() for x in s)])
    exp = norm(T[n - 1]); got = norm("".join(c[2] for c in chunks))
    sim = difflib.SequenceMatcher(None, exp, got, autojunk=False).ratio(); lr = len(got) / max(1, len(exp))
    bad = [c for c in chunks if (len(norm(c[2])) >= 2 and cover_runs(norm(c[2]), exp) < 0.5) or (norm(c[2]) == "" and c[1] - c[0] >= 0.03)]
    miss = 1 - cover(exp, got)
    flags = (["LOW"] if sim < 0.72 else []) + (["LONG"] if lr > 1.18 else []) + (["SHORT"] if lr < 0.82 else []) + (["ODD"] if bad else []) + (["MISS"] if miss > 0.25 else [])
    rec = dict(n=n, sim=round(sim, 2), lr=round(lr, 2), miss=round(miss, 2), flags=flags, exp=T[n - 1], chunks=chunks)
    out.write(json.dumps(rec, ensure_ascii=False) + "\n"); out.flush()
    print(n, rec["sim"], rec["lr"], " ".join(flags), "|", " / ".join(c[2] for c in chunks), flush=True)
