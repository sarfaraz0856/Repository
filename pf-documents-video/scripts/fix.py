"""Re-voice only weak chunks of chosen lines; other chunks are rebuilt from their original seed and re-verified.
usage: fix.py spec.json   spec = {"1": [1], "6": "all", ...} (chunk indices, 0-based)"""
import sys, os, re, json, subprocess, tempfile, difflib, importlib.util
import numpy as np, torch, torchaudio as ta, librosa
TH = int(os.environ.get('THREADS', '2')); torch.set_num_threads(TH)
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
from faster_whisper import WhisperModel
sys.path.insert(0, '/root/pf'); import vclean
spec = json.load(open(sys.argv[1])); out = '/root/pf3/v'; MAXT = int(os.environ.get('MAXT', '5'))
L = [l.strip() for l in open('/root/pf3/script.txt') if l.strip()]
OLD = json.load(open('/root/pf3/v/regen_log_1.json')); OLD.update(json.load(open('/root/pf3/v/regen_log_18.json'))); OLD.update(json.load(open('/root/pf3/fixAll.json.log.json')))
LANG = 'hi'; COND_EX = 0.5; EX = 0.45; CFG = 0.6; TEMP = 0.55; CHUNK_GAP = 0.16
CHAIN = ('silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,'
         'highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=2,aresample=48000')
model = ChatterboxMultilingualTTS.from_pretrained(device='cpu'); model.prepare_conditionals('/root/pf/kit/voice_reference.wav', exaggeration=COND_EX)
wm = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=TH)
wmm = WhisperModel('medium', device='cpu', compute_type='int8', cpu_threads=TH)
# reuse normalisation + chunking from the audit
src = open('/root/pf3/audit2.py').read(); ns = {'re': re}
exec(src[src.index('LAT = ['):src.index('res = json.load')], ns); norm = ns['norm']; chunks = ns['chunks']
def trim(w, thr=10 ** (-45 / 20)):
    idx = np.where(np.abs(w) > thr)[0]
    w = w[max(0, idx[0] - 240): idx[-1] + 2400] if len(idx) else w
    f = min(len(w) // 4, 480); w = w.copy(); w[:f] *= np.linspace(0, 1, f); w[-f:] *= np.linspace(1, 0, f); return w
def assess(w, sr, text):
    y = librosa.resample(w.astype(np.float32), orig_sr=sr, target_sr=16000); dur = len(y) / 16000
    seg, _ = wm.transcribe(y, language='hi', beam_size=3, word_timestamps=True, condition_on_previous_text=False); seg = list(seg)
    hs = ' '.join(s.text.strip() for s in seg); words = [x for s in seg for x in s.words]
    segm, _ = wmm.transcribe(y, language='hi', beam_size=5, condition_on_previous_text=False); hm = ' '.join(s.text.strip() for s in segm)
    S = norm(text)
    def cov(h):
        hit = np.zeros(len(S), bool)
        for b in difflib.SequenceMatcher(None, S, norm(h), autojunk=False).get_matching_blocks(): hit[b.a:b.a + b.size] = True
        return float(hit.mean())
    def extra(h):   # share of heard text that is not in the script (stray sounds / added words)
        H = norm(h); hit = np.zeros(max(1, len(H)), bool)
        for b in difflib.SequenceMatcher(None, S, H, autojunk=False).get_matching_blocks(): hit[b.b:b.b + b.size] = True
        return float(1 - hit.mean())
    cs, cm = cov(hs), cov(hm); cps = len(text) / dur
    hop = 160; n = len(y) // hop; db = 20 * np.log10(np.sqrt(np.mean(y[:n * hop].reshape(n, hop) ** 2, axis=1)) + 1e-9)
    run = mx = 0
    for d in db:
        run = run + 1 if d < -42 else 0; mx = max(mx, run)
    maxp = mx * 0.01; tail = dur - (words[-1].end if words else 0)
    f0, _, _ = librosa.pyin(y, fmin=70, fmax=500, sr=16000, frame_length=1024, hop_length=256); med = np.nanmedian(f0)
    odd = float(np.nansum(f0 > med * 1.7) * 256 / 16000)
    pen = (1 - cm) * 4 + (1 - cs) * 2 + extra(hm) * 2 + max(0, 12.5 - cps) * 0.15 + max(0, cps - 19.5) * 0.15 + max(0, maxp - 0.45) + max(0, tail - 0.45) + min(odd, 1.0) * 0.6
    return pen, dict(cm=round(cm, 2), cs=round(cs, 2), ex=round(extra(hm), 2), cps=round(cps, 1), maxp=round(maxp, 2), tail=round(tail, 2), odd=round(odd, 2), hm=hm, hs=hs)
def gen(c, seed):
    torch.manual_seed(seed)
    w = trim(model.generate(c, language_id=LANG, exaggeration=EX, cfg_weight=CFG, temperature=TEMP)[0].numpy()).astype(np.float32)
    w, rem, _, _ = vclean.clean_checked(wm, w, model.sr); w, rem2 = vclean.drop_islands(w, model.sr)
    pen, info = assess(w, model.sr, c); info['pen'] = round(pen + 0.2 * (len(rem) + len(rem2)), 2); return w, info
log = {}
for key, bad in spec.items():
    n = int(key); cs = chunks(L[n - 1]); old = OLD.get(key, []); pieces = []; log[key] = []
    for ci, c in enumerate(cs):
        same = ci < len(old) and old[ci]['chunk'] == c and bad != 'all' and ci not in bad
        best = None; tries = []
        if same: tries.append(old[ci].get('seed') or 5000 + 101 * old[ci]['k'] + 7 * ci + n)          # the take already in the video
        tries += [int(os.environ.get('SEED0', '9000')) + 131 * k + 7 * ci + n for k in range(MAXT)]
        for t, seed in enumerate(tries):
            w, info = gen(c, seed); info.update(seed=seed, kept=bool(same and t == 0)); print(n, ci, info, flush=True)
            if best is None or info['pen'] < best[0]: best = (info['pen'], w, info)
            if same and t == 0 and info['cm'] >= 0.85 and info['pen'] < 1.2: break    # unchanged chunk still fine
            if info['cm'] >= 0.93 and info['cs'] >= 0.85 and info['pen'] < 0.75: break
            if t >= MAXT - 1 and not same: break
        log[key].append(dict(chunk=c, **best[2])); pieces += [best[1], np.zeros(int(CHUNK_GAP * model.sr), np.float32)]
    wav = np.concatenate(pieces[:-1]).astype(np.float32); dst = f'{out}/line_{n:03d}.wav'
    with tempfile.NamedTemporaryFile(suffix='.wav') as raw:
        ta.save(raw.name, torch.from_numpy(wav).unsqueeze(0), model.sr)
        subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', raw.name, '-af', CHAIN, '-ac', '1', dst], check=True)
    print('LINE', n, 'done', [(x['cm'], x['pen']) for x in log[key]], flush=True)
    json.dump(log, open(sys.argv[1] + '.log.json', 'w'), ensure_ascii=False, indent=1)
print('FIXDONE', flush=True)
