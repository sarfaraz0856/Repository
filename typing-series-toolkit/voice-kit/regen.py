"""Re-generate glitchy lines with the kit's exact settings (same functions/values as make_voice.py),
more takes per line, and keep the take that speech recognition matches best to the script."""
import os, re, subprocess, sys, tempfile, difflib
import numpy as np, torch, torchaudio as ta, soundfile as sf
from scipy.signal import resample_poly
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
from faster_whisper import WhisperModel

LANG, COND_EXAGGERATION, EXAGGERATION, CFG_WEIGHT, TEMPERATURE = 'hi', 0.5, 0.45, 0.6, 0.55
CHUNK_MIN_CHARS, CHUNK_GAP_S = 26, 0.14
CHAIN = ('silenceremove=start_periods=1:start_threshold=-45dB,areverse,'
         'silenceremove=start_periods=1:start_threshold=-45dB,areverse,'
         'highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=2,aresample=48000')
torch.set_num_threads(max(1, os.cpu_count() or 4))
model = ChatterboxMultilingualTTS.from_pretrained(device='cpu')
model.prepare_conditionals('voice_reference.wav', exaggeration=COND_EXAGGERATION)
asr = WhisperModel('small', device='cpu', compute_type='int8')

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
def trim(w, thr=10 ** (-45 / 20)):
    idx = np.where(np.abs(w) > thr)[0]
    w = w[max(0, idx[0] - 240): idx[-1] + 2400] if len(idx) else w
    f = min(len(w) // 4, 480); w = w.copy(); w[:f] *= np.linspace(0, 1, f); w[-f:] *= np.linspace(1, 0, f)
    return w
def synth(text, seed):
    torch.manual_seed(seed); pieces = []
    for c in chunks(text):
        w = model.generate(c, language_id=LANG, exaggeration=EXAGGERATION, cfg_weight=CFG_WEIGHT, temperature=TEMPERATURE)[0].numpy()
        pieces += [trim(w), np.zeros(int(CHUNK_GAP_S * model.sr))]
    return np.concatenate(pieces[:-1])
def post(wav, dst):
    with tempfile.NamedTemporaryFile(suffix='.wav') as raw:
        ta.save(raw.name, torch.from_numpy(wav).unsqueeze(0), model.sr)
        subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', raw.name, '-af', CHAIN, '-ac', '1', dst], check=True)
norm = lambda s: ''.join(re.sub(r'[^ऀ-ॿ ]', '', s).replace('़', '').replace('ं', '').replace('ँ', '').split())
def score(path, ref):
    x, sr = sf.read(path, dtype='float32'); x = resample_poly(x, 1, 3).astype(np.float32)
    hyp = ' '.join(s.text for s in asr.transcribe(x, language='hi', beam_size=5)[0])
    return difflib.SequenceMatcher(None, norm(ref), norm(hyp)).ratio(), hyp

lines = [l.strip() for l in open('script.txt', encoding='utf-8') if l.strip()]
os.makedirs('regen', exist_ok=True)
for n in map(int, sys.argv[1:]):
    ref = lines[n - 1]; cur = f'voice_out/line_{n:03d}.wav'
    best = (score(cur, ref)[0], cur, 'original')
    for k in range(int(os.environ.get("TAKES", 4))):
        dst = f'regen/line_{n:03d}_t{k}.wav'; post(synth(ref, 5000 + 53 * k + n), dst)
        s, hyp = score(dst, ref)
        if s > best[0]: best = (s, dst, hyp)
    if best[1] != cur: subprocess.run(['cp', best[1], cur], check=True)
    print(f'line {n:02d}: best {best[0]:.2f} from {best[1]} | {best[2]}', flush=True)
