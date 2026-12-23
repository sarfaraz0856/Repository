"""Clone-voice generator with built-in checking (same voice settings as make_voice.py).
Every comma-chunk is transcribed right after it is generated (Whisper forced to Devanagari) and compared with its text:
  - babble before the first / after the last matching word is cut off at the pause,
  - a take with a wrong, missing or extra word in the middle is thrown away and re-generated with another seed.
usage: gen_verified.py --ref voice_reference.wav --text lines.txt --out dir [--tries 5]
Re-running the same command resumes: a line whose wav and report entry already exist is skipped.
lines.txt: "<line number>|<text in Devanagari>" per line  ->  dir/line_NNN.wav (48 kHz mono) + dir/report.json"""
import argparse, os, re, sys, json, difflib, subprocess, tempfile
import numpy as np, torch, torchaudio as ta, librosa
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
from faster_whisper import WhisperModel
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from defects import analyse as acoustic_defects

ap = argparse.ArgumentParser()
ap.add_argument('--ref', required=True); ap.add_argument('--text', required=True); ap.add_argument('--out', required=True)
ap.add_argument('--tries', type=int, default=5)
a = ap.parse_args()

# ---- EXACT VOICE SETTINGS (same as make_voice.py) ----
LANG = 'hi'; COND_EXAGGERATION = 0.5; EXAGGERATION = 0.45; CFG_WEIGHT = 0.6; TEMPERATURE = 0.55
CHUNK_MIN_CHARS = 26; CHUNK_GAP_S = 0.14
CHAIN = ('silenceremove=start_periods=1:start_threshold=-45dB,areverse,'
         'silenceremove=start_periods=1:start_threshold=-45dB,areverse,'
         'highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=2,'
         'aresample=48000')

torch.set_num_threads(max(1, os.cpu_count() or 4))
model = ChatterboxMultilingualTTS.from_pretrained(device='cpu')
model.prepare_conditionals(a.ref, exaggeration=COND_EXAGGERATION)
SRM = model.sr
w = WhisperModel("medium", device="cpu", compute_type="int8", cpu_threads=4)
vocab = w.hf_tokenizer.get_vocab(); eot = w.hf_tokenizer.token_to_id("<|endoftext|>")
SUP = [-1] + [i for t, i in vocab.items() if i < eot and re.search(r"[A-Za-z0-9]", t)]
os.makedirs(a.out, exist_ok=True)


def chunks(text):
    parts = [p.strip() for p in re.split(r'(?<=[,।?!])\s+', text) if p.strip()]
    out, cur = [], ''
    for p in parts:
        cur = f'{cur} {p}'.strip()
        if len(cur) >= CHUNK_MIN_CHARS: out.append(cur); cur = ''
    if cur:
        if out and len(cur) < 15: out[-1] += ' ' + cur
        else: out.append(cur)
    return out


def norm(s):
    s = re.sub(r"[\s,।.?!'\"\-:;|…]", "", s)
    for x, y in (("़", ""), ("ँ", "ं"), ("ी", "ि"), ("ू", "ु"), ("ॉ", "ा"), ("ऑ", "आ"), ("ै", "े"), ("ौ", "ो"), ("ः", ""), ("ऐ", "ए"), ("औ", "ओ"), ("ई", "इ"), ("ऊ", "उ"), ("ण", "न"), ("ष", "श")):
        s = s.replace(x, y)
    return s


# words this voice tends to slur: a take is rejected unless one of the listed forms is heard (compared after norm())
KEYS = {"गलति": ["गलति", "गल्ति", "गल्टि", "गलटि"], "एफडि": ["एफडि", "एफ्डि"], "एक्सपिरियन": ["पिरियन"], "मिलजाते": ["मिलजाते"], "मिलेंगे": ["मिलेंगे", "मिलेगे"]}


def env_db(wav, hop):
    k = len(wav) // hop
    e = np.sqrt((wav[:k * hop].reshape(k, hop) ** 2).mean(1) + 1e-12)
    return 20 * np.log10(e / (e.max() + 1e-12) + 1e-9)


def quiet_point(db, hop, t0, t1, thr=-32):
    """Sample index of the quietest 10 ms frame between t0 and t1 (seconds), or None if it never gets quiet."""
    i0, i1 = max(0, int(t0 * SRM / hop)), min(len(db), int(t1 * SRM / hop) + 1)
    if i1 <= i0: return None
    j = i0 + int(np.argmin(db[i0:i1]))
    return j * hop + hop // 2 if db[j] < thr else None


def check(wav, text):
    """-> (ok, score, cut_wav, info)"""
    y16 = librosa.resample(wav.astype(np.float32), orig_sr=SRM, target_sr=16000)
    segs, _ = w.transcribe(y16, language="hi", beam_size=3, temperature=0.0, word_timestamps=True, condition_on_previous_text=False, vad_filter=False, suppress_tokens=SUP)
    words = [(x.start, x.end, norm(x.word)) for s in segs for x in (s.words or []) if norm(x.word)]
    exp = norm(text); got = "".join(x[2] for x in words)
    if not words: return False, 9.0, wav, dict(got="", sim=0, miss=1, inner_bad=0, head_cut=0, tail_cut=0, pace=0, ac="no-words")
    hit = np.zeros(len(got), bool)
    for m in difflib.SequenceMatcher(None, exp, got, autojunk=False).get_matching_blocks(): hit[m.b:m.b + m.size] = True
    cov, p = [], 0
    for _, _, t in words: cov.append(hit[p:p + len(t)].mean()); p += len(t)
    junk = [c < 0.34 and len(t) >= 2 for c, (_, _, t) in zip(cov, words)]
    h = 0
    while h < len(words) and junk[h]: h += 1
    t_ = len(words)
    while t_ > h and junk[t_ - 1]: t_ -= 1
    inner_bad = sum(junk[h:t_])
    core = "".join(x[2] for x in words[h:t_])
    sim = difflib.SequenceMatcher(None, exp, core, autojunk=False).ratio() if core else 0.0
    miss = 1 - sum(m.size for m in difflib.SequenceMatcher(None, exp, core, autojunk=False).get_matching_blocks()) / max(1, len(exp))
    hop = int(SRM * .01); db = env_db(wav, hop); dur = len(wav) / SRM
    s0, s1, cut_ok = 0, len(wav), True
    if h > 0:                                    # babble before the text: cut in the pause before the first real word
        q = quiet_point(db, hop, words[h - 1][1] - 0.12, words[h][0] + 0.05)
        if q is None: cut_ok = False
        else: s0 = q
    if t_ < len(words):                          # babble after the text
        q = quiet_point(db, hop, words[t_ - 1][1] - 0.05, words[t_][0] + 0.12)
        if q is None: cut_ok = False
        else: s1 = q
    else:                                        # unrecognised tail sound: drop anything that starts after a clear pause past the last word
        i = int(words[-1][1] * SRM / hop)
        while i < len(db) and db[i] > -38: i += 1                 # ride out the last syllable
        j = i
        while j < len(db) and db[j] <= -38: j += 1
        if j < len(db) and (j - i) >= 12: s1 = min(len(wav), i * hop + int(.03 * SRM))   # >=120 ms pause, then more sound
    pace = (s1 - s0) / SRM / max(0.3, len(text) / 14.5)
    key_ok = all(any(v in core for v in forms) for k_, forms in KEYS.items() if k_ in exp)
    out_pre = wav[s0:s1]
    # acoustic faults Whisper reads straight through: a hiss burst, a motionless buzz, a full-scale click
    bad_ac = [d for d in acoustic_defects(out_pre, SRM) if d[0] != "pop" or d[3] > 25]
    tail_ok = True                                   # a noisy, wordless tail after the last word
    if words and t_ == len(words):
        te = int(words[-1][1] * SRM) - s0
        if 0 < te < len(out_pre) - int(.12 * SRM):
            seg = out_pre[te + int(.08 * SRM):]
            if len(seg) and np.sqrt((seg ** 2).mean()) > np.sqrt((out_pre ** 2).mean()) * 0.12: tail_ok = False
    ok = cut_ok and inner_bad == 0 and miss <= 0.22 and sim >= 0.76 and 0.55 <= pace <= 1.7 and key_ok and not bad_ac and tail_ok
    score = ((1 - sim) + miss + 0.5 * inner_bad + (0 if cut_ok else 0.5) + (0 if 0.55 <= pace <= 1.7 else 0.5)
             + (0 if key_ok else 0.4) + 0.6 * len(bad_ac) + (0 if tail_ok else 0.4))
    info_ac = ",".join(d[0] for d in bad_ac) + ("" if tail_ok else ",tail")
    out = wav[s0:s1].copy(); f = min(len(out) // 4, int(.012 * SRM))
    if f > 0: out[:f] *= np.linspace(0, 1, f); out[-f:] *= np.linspace(1, 0, f)
    return ok, score, out, dict(got=" ".join(x[2] for x in words), sim=round(sim, 2), miss=round(miss, 2), inner_bad=int(inner_bad), head_cut=h, tail_cut=len(words) - t_, pace=round(pace, 2), ac=info_ac)


def trim(wv, thr=10 ** (-45 / 20)):
    idx = np.where(np.abs(wv) > thr)[0]
    wv = wv[max(0, idx[0] - 240): idx[-1] + 2400] if len(idx) else wv
    f = min(len(wv) // 4, 480)
    wv = wv.copy(); wv[:f] *= np.linspace(0, 1, f); wv[-f:] *= np.linspace(1, 0, f)
    return wv


report = {}
rp = os.path.join(a.out, 'report.json')
if os.path.exists(rp):
    try: report = {int(k): v for k, v in json.load(open(rp)).items()}
    except Exception: report = {}
rows = [l.rstrip("\n").split("|", 1) for l in open(a.text, encoding='utf-8') if l.strip()]
for num, line in rows:
    n = int(num)
    if os.path.exists(os.path.join(a.out, f'line_{n:03d}.wav')) and n in report:
        print(n, "SKIP (already done)", flush=True); continue      # resume after an interruption
    pieces = []; rep = []
    for ci, c in enumerate(chunks(line)):
        best = None
        for k in range(a.tries):
            torch.manual_seed(1000 + 37 * k + n + 7919 * ci * (k > 0))      # first try = the usual seed
            wav = trim(model.generate(c, language_id=LANG, exaggeration=EXAGGERATION, cfg_weight=CFG_WEIGHT, temperature=TEMPERATURE)[0].numpy())
            ok, score, cut, info = check(wav, c)
            if best is None or score < best[0]: best = (score, cut, dict(info, tries=k + 1, ok=bool(ok), text=c))
            if ok: break
        rep.append(best[2]); pieces += [best[1], np.zeros(int(CHUNK_GAP_S * SRM), np.float32)]
    wav = np.concatenate(pieces[:-1]); dst = os.path.join(a.out, f'line_{n:03d}.wav')
    with tempfile.NamedTemporaryFile(suffix='.wav') as raw:
        ta.save(raw.name, torch.from_numpy(wav).unsqueeze(0), SRM)
        subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', raw.name, '-af', CHAIN, '-ac', '1', dst], check=True)
    report[n] = rep
    json.dump(report, open(os.path.join(a.out, 'report.json'), 'w'), ensure_ascii=False, indent=0)
    print(n, "OK" if all(r["ok"] for r in rep) else "REVIEW", " | ".join(f"[{r['tries']}x sim {r['sim']} miss {r['miss']}{' cutH' if r['head_cut'] else ''}{' cutT' if r['tail_cut'] else ''}{' AC:' + r['ac'] if r.get('ac') else ''}] {r['got']}" for r in rep), flush=True)
