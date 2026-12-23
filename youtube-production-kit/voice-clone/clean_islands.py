"""Remove stray sounds (clicks, murmurs, babble) that sit between pauses in a finished line.
Splits each line at pauses, transcribes every piece (Whisper forced to Devanagari) and silences the pieces that do not
match the line's text; the pause left behind is shortened to 0.4 s. A stray piece at the very end is trimmed off.
usage: clean_islands.py <in_dir> <out_dir> <tts.txt> <ids comma list> <report.json>"""
import sys, os, re, json, difflib, numpy as np, soundfile as sf, librosa
from faster_whisper import WhisperModel
src, dst, tts, ids, rep = sys.argv[1:6]; ids = [int(x) for x in ids.split(",")]
T = [l.rstrip("\n") for l in open(tts, encoding="utf-8") if l.strip()]
os.makedirs(dst, exist_ok=True)
w = WhisperModel("medium", device="cpu", compute_type="int8", cpu_threads=4)
vocab = w.hf_tokenizer.get_vocab(); eot = w.hf_tokenizer.token_to_id("<|endoftext|>")
SUP = [-1] + [i for t, i in vocab.items() if i < eot and re.search(r"[A-Za-z0-9]", t)]
def norm(s):
    s = re.sub(r"[\s,।.?!'\"\-:;|…]", "", s)
    for a, b in (("़", ""), ("ँ", "ं"), ("ी", "ि"), ("ू", "ु"), ("ॉ", "ा"), ("ऑ", "आ"), ("ै", "े"), ("ौ", "ो"), ("ः", ""), ("ऐ", "ए"), ("औ", "ओ"), ("ई", "इ"), ("ऊ", "उ"), ("ण", "न"), ("ष", "श")):
        s = s.replace(a, b)
    return s
def cover(a, b): return sum(m.size for m in difflib.SequenceMatcher(None, a, b, autojunk=False).get_matching_blocks()) / max(1, len(a))
out = {}
for n in ids:
    y, sr = sf.read(f"{src}/line_{n:03d}.wav", dtype="float32"); y16 = librosa.resample(y, orig_sr=sr, target_sr=16000)
    iv = librosa.effects.split(y16, top_db=35, frame_length=512, hop_length=128); m = []
    for p, q in iv:
        if m and p - m[-1][1] < 0.18 * 16000: m[-1][1] = q
        else: m.append([p, q])
    exp = norm(T[n - 1]); g = np.ones(len(y), np.float32); info = []; cuts = []
    for k, (p, q) in enumerate(m):
        dur = (q - p) / 16000
        if dur < 0.03: txt = ""
        else:
            s, _ = w.transcribe(y16[max(0, p - 1600):q + 1600], language="hi", beam_size=3, temperature=0.0, condition_on_previous_text=False, vad_filter=False, suppress_tokens=SUP)
            txt = " ".join(x.text.strip() for x in s)
        t = norm(txt); junk = len(t) < 2 or sum(m.size for m in difflib.SequenceMatcher(None, t, exp, autojunk=False).get_matching_blocks() if m.size >= 2) / len(t) < 0.5
        if junk and dur <= 0.9:          # only short strays are removed here; anything longer needs a re-take
            a, b = int(max(0, p / 16000 - 0.03) * sr), int(min(len(y16) / 16000, q / 16000 + 0.03) * sr); g[a:b] = 0; cuts.append((a, b))
        info.append([round(p / 16000, 2), round(q / 16000, 2), txt[:40], bool(junk)])
    k = int(sr * .012); gs = np.convolve(g, np.ones(k) / k, mode="same"); yc = y * gs
    # shorten the pauses that now contain a removed piece, trim a removed tail
    sil = np.abs(yc) < 10 ** (-50 / 20); keep = np.ones(len(yc), bool); i = 0; L = len(yc); cap = int(0.40 * sr)
    while i < L:
        if sil[i]:
            j = i
            while j < L and sil[j]: j += 1
            if any(a < j and b > i for a, b in cuts):
                if j >= L: keep[i + int(.06 * sr):] = False
                elif j - i > cap: keep[i + cap // 2: j - cap // 2] = False
            i = j
        else: i += 1
    yc = yc[keep]
    sf.write(f"{dst}/line_{n:03d}.wav", yc, sr, subtype="PCM_16")
    out[n] = dict(before=round(len(y) / sr, 2), after=round(len(yc) / sr, 2), pieces=info)
    print(n, out[n]["before"], "->", out[n]["after"], " / ".join(("[X] " if c[3] else "") + c[2] for c in info), flush=True)
json.dump(out, open(rep, "w"), ensure_ascii=False, indent=0)
