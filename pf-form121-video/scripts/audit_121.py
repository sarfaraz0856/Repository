"""Deep voice check: per line, per chunk. usage: audit2.py model out.json [ids]"""
import sys, glob, difflib, re, json, os, numpy as np, librosa
from faster_whisper import WhisperModel
model, out = sys.argv[1:3]; ids = [int(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else None
VD = os.environ.get('VDIR', '/root/pf4/v')
L = [l.strip() for l in open('/root/pf4/script.txt') if l.strip()]
wm = WhisperModel(model, device='cpu', compute_type='int8', cpu_threads=4)
sys.path.insert(0, '/root/pf4'); from common import norm, chunks
res = json.load(open(out)) if os.path.exists(out) else {}
for n in (ids or range(1, len(L) + 1)):
    f = f'{VD}/line_{n:03d}.wav'; y, _ = librosa.load(f, sr=16000); dur = len(y) / 16000
    seg, _ = wm.transcribe(y, language='hi', beam_size=5, word_timestamps=True, condition_on_previous_text=False); seg = list(seg)
    hyp = ' '.join(s.text.strip() for s in seg); words = [w for s in seg for w in s.words]
    cs = chunks(L[n - 1]); S = ''; spans = []
    for c in cs: a = len(S); S += norm(c); spans.append((a, len(S)))
    Hn = norm(hyp); hit = np.zeros(len(S), bool)
    for b in difflib.SequenceMatcher(None, S, Hn, autojunk=False).get_matching_blocks(): hit[b.a:b.a + b.size] = True
    cov = [round(float(hit[a:b].mean()), 2) for a, b in spans]
    ratio = round(difflib.SequenceMatcher(None, S, Hn, autojunk=False).ratio(), 2)
    # signal checks
    hop = 160; k = len(y) // hop; db = 20 * np.log10(np.sqrt(np.mean(y[:k * hop].reshape(k, hop) ** 2, axis=1)) + 1e-9)
    run = mx = 0
    for d in db:
        run = run + 1 if d < -42 else 0; mx = max(mx, run)
    lowp = [(w.word.strip(), round(w.probability, 2)) for w in words if w.probability < 0.3]
    res[str(n)] = dict(ratio=ratio, cov=cov, chunks=cs, hyp=hyp, dur=round(dur, 2), cps=round(len(L[n - 1]) / dur, 1), maxpause=round(mx * 0.01, 2), peak=round(float(np.abs(y).max()), 2),
                       rms=round(float(20 * np.log10(np.sqrt(np.mean(y ** 2)) + 1e-9)), 1), lowp=lowp)
    print(n, ratio, cov, 'cps', res[str(n)]['cps'], 'pause', res[str(n)]['maxpause'], '|', hyp, flush=True)
    json.dump(res, open(out, 'w'), ensure_ascii=False, indent=1)
print('AUDIT2DONE', flush=True)
