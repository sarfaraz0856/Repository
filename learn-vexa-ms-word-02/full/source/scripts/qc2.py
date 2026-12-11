# QC: whisper transcript vs expected text + speaker similarity vs reference. Incremental -> qc.json
import os, sys, json, glob, difflib, re, numpy as np, librosa, torch
torch.set_num_threads(int(os.environ.get('QC_THREADS', '1')))
from faster_whisper import WhisperModel
from chatterbox.models.voice_encoder import VoiceEncoder
from huggingface_hub import hf_hub_download
D = os.path.dirname(os.path.abspath(__file__))
beats = {b['id']: b['hi'] for b in json.load(open(f'{D}/beats.json'))}
out = json.load(open(os.environ.get('QC_OUT', f'{D}/qc.json'))) if os.path.exists(os.environ.get('QC_OUT', f'{D}/qc.json')) else {}
wm = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=int(os.environ.get('QC_THREADS', '1')))
ve = VoiceEncoder(); ve.load_state_dict(torch.load(hf_hub_download('ResembleAI/chatterbox', 've.pt'), map_location='cpu')); ve.eval()
er = ve.embeds_from_wavs([librosa.load(f'{D}/voice_reference.wav', sr=16000)[0]], sample_rate=16000)[0]
norm = lambda s: re.sub(r'[\s,.।?!:;\-"\'“”‘’()]+', '', s).replace('़', '')
def qc(bid, f):
    w = librosa.load(f, sr=16000)[0]
    segs, _ = wm.transcribe(w, language='hi', beam_size=5)
    txt = ' '.join(s.text.strip() for s in segs)
    e = ve.embeds_from_wavs([w], sample_rate=16000)[0]
    sim = float(np.dot(er, e) / (np.linalg.norm(er) * np.linalg.norm(e)))
    ratio = difflib.SequenceMatcher(None, norm(beats[bid]), norm(txt)).ratio()
    dur = len(w) / 16000; exp = len(beats[bid]) / 15.5
    return {'f': f, 'sim': round(sim, 3), 'match': round(ratio, 3), 'dur': round(dur, 2), 'durr': round(dur / exp, 2), 'asr': txt}
jobs = []
for a in sys.argv[1:]:
    if '=' in a: bid, f = a.split('='); jobs.append((bid, f)); continue
    b = os.path.basename(a.rstrip('/')).split('_')[-1]
    ids = open(f'{D}/batches/{b}.ids').read().split()
    for i, bid in enumerate(ids):
        f = f'{a}/line_{i+1:03d}.wav'
        if os.path.exists(f): jobs.append((bid, f))
for bid, f in jobs:
    if out.get(bid, {}).get('f') == f and out[bid].get('mtime') == os.path.getmtime(f): continue
    r = qc(bid, f); r['mtime'] = os.path.getmtime(f); out[bid] = r
    flag = '' if r['sim'] >= 0.89 and r['match'] >= 0.8 and 0.6 < r['durr'] < 1.6 else '  <<< CHECK'
    print(f"{bid:6s} sim={r['sim']:.3f} match={r['match']:.2f} dur={r['dur']}s ({r['durr']}x){flag}", flush=True)
    json.dump(out, open(os.environ.get('QC_OUT', f'{D}/qc.json'), 'w'), ensure_ascii=False, indent=0)
