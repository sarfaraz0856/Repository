# Careful ASR pass with a large Whisper model on given wavs -> asr_big.json (words with times + match ratio)
import os, sys, json, re, difflib, librosa
from faster_whisper import WhisperModel
D = os.path.dirname(os.path.abspath(__file__))
beats = {b['id']: b['hi'] for b in json.load(open(f'{D}/beats.json'))}
OUT = os.environ.get('ASR_OUT', f'{D}/asr_big.json')
out = json.load(open(OUT)) if os.path.exists(OUT) else {}
wm = WhisperModel(os.environ.get('ASR_MODEL', 'large-v3'), device='cpu', compute_type='int8', cpu_threads=int(os.environ.get('T', '4')))
norm = lambda s: re.sub(r'[\s,.।?!:;\-"\'“”‘’()]+', '', s).replace('़', '')
for a in sys.argv[1:]:
    key, f = a.split('=') if '=' in a else (os.path.basename(a)[:-4], a)
    bid = key.split('@')[0]
    if key in out and out[key].get('mtime') == os.path.getmtime(f): continue
    w = librosa.load(f, sr=16000)[0]
    segs, _ = wm.transcribe(w, language='hi', beam_size=5, word_timestamps=True, condition_on_previous_text=False)
    ws = [(x.word.strip(), round(x.start, 2), round(x.end, 2), round(x.probability, 2)) for s in segs for x in (s.words or [])]
    txt = ' '.join(x[0] for x in ws)
    r = difflib.SequenceMatcher(None, norm(beats[bid]), norm(txt)).ratio()
    out[key] = {'f': f, 'match': round(r, 3), 'asr': txt, 'words': ws, 'dur': round(len(w) / 16000, 2), 'mtime': os.path.getmtime(f)}
    print(f'{key:8s} match={r:.2f} | {txt}', flush=True)
    json.dump(out, open(OUT, 'w'), ensure_ascii=False, indent=0)
