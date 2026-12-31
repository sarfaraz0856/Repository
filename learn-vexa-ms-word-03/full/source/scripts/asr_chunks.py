"""ASR every generated chunk take (large-v3-turbo, word timestamps) -> asr_chunks.json  key = S<seed>/<id>_c<k>"""
import os, sys, json, re, glob, difflib, librosa
from faster_whisper import WhisperModel
man = json.load(open('chunks.json'))
OUT = 'asr_chunks.json'; out = json.load(open(OUT)) if os.path.exists(OUT) else {}
norm = lambda s: re.sub(r'[\s,.।?!:;\-"\'“”‘’()]+', '', s).replace('़', '')
files = sorted(f for f in glob.glob('chunks/S*/*.wav') if not f.endswith('.tmp.wav'))
todo = [f for f in files if f[7:-4] not in out or out[f[7:-4]].get('mtime') != os.path.getmtime(f)]
if not todo: print('nothing to do'); sys.exit()
wm = WhisperModel('large-v3-turbo', device='cpu', compute_type='int8', cpu_threads=int(os.environ.get('T', '2')))
for f in todo:
    key = f[7:-4]; i, k = key.split('/')[1].rsplit('_c', 1); exp = man[i][int(k)]
    w = librosa.load(f, sr=16000)[0]
    segs, _ = wm.transcribe(w, language='hi', beam_size=5, word_timestamps=True, condition_on_previous_text=False)
    ws = [(x.word.strip(), round(x.start, 2), round(x.end, 2), round(x.probability, 2)) for s in segs for x in (s.words or [])]
    txt = ' '.join(x[0] for x in ws)
    r = difflib.SequenceMatcher(None, norm(exp), norm(txt)).ratio()
    out[key] = {'match': round(r, 3), 'exp': exp, 'asr': txt, 'words': ws, 'dur': round(len(w) / 16000, 2), 'mtime': os.path.getmtime(f)}
    json.dump(out, open(OUT, 'w'), ensure_ascii=False, indent=0)
print('ASR_DONE', len(todo), flush=True)
