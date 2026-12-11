"""Speech-recognition check: transcribe each line (Hindi) and score it against the script line."""
import glob, json, re, sys, difflib
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
def load16(f):
    x, sr = sf.read(f, dtype='float32'); x = x if x.ndim == 1 else x.mean(1)
    return resample_poly(x, 1, 3).astype(np.float32) if sr == 48000 else x
from faster_whisper import WhisperModel
lines = [l.strip() for l in open('script.txt', encoding='utf-8') if l.strip()]
m = WhisperModel('small', device='cpu', compute_type='int8')
norm = lambda s: re.sub(r'[^ऀ-ॿ ]', '', s).replace('़', '').split()
out = []
for i, ref in enumerate(lines, 1):
    f = f'{sys.argv[1]}/line_{i:03d}.wav'
    segs, _ = m.transcribe(load16(f), language='hi', beam_size=5)
    hyp = ' '.join(s.text for s in segs).strip()
    ch = lambda t: ''.join(norm(t)).replace('ं','').replace('ँ','')
    r = difflib.SequenceMatcher(None, ch(ref), ch(hyp)).ratio()
    out.append({'line': i, 'score': round(r, 2), 'hyp': hyp})
    print(f'{i:02d} {r:.2f} | {hyp}', flush=True)
json.dump(out, open(f'{sys.argv[1]}/asr.json', 'w'), ensure_ascii=False, indent=0)
