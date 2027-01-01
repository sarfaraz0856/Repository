# Base speech for a dub (Piper), phrase by phrase; speeds a line up (to a limit) when it would overrun its slot.
import json, io, wave, sys, numpy as np
from piper import PiperVoice, SynthesisConfig
from scipy.io import wavfile
lang = sys.argv[1]
M = {'en': '../tts/en/en_US-ryan-high', 'ar': '../tts/ar/ar_JO-kareem-medium', 'ta': '../tts/ta/ta_IN-google-medium', 'es': '../tts/es/es_MX-ald-medium'}[lang]; SPK = 37 if lang == 'ta' else None
v = PiperVoice.load(M + '.onnx', config_path=M + '.onnx.json')
L = json.load(open(f'{lang}/lines.json')); SL = json.load(open(f'{lang}/slots.json'))
ONLY = sys.argv[3].split(',') if len(sys.argv) > 3 else None
def syn(t, ls):
    b = io.BytesIO()
    with wave.open(b, 'wb') as w: v.synthesize_wav(t, w, syn_config=SynthesisConfig(speaker_id=SPK, length_scale=ls, noise_scale=0.6, noise_w_scale=0.8))
    b.seek(0)
    with wave.open(b) as w: sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    idx = np.where(np.abs(x) > 0.01)[0]; return x[max(0, idx[0] - int(0.03 * sr)): idx[-1] + int(0.08 * sr)], sr
secs = sys.argv[2].split(',') if len(sys.argv) > 2 else list(L)
base = {'en': 0.95, 'ar': 0.92, 'ta': 0.92, 'es': 0.92}[lang]
for sec in secs:
    for i, (t0, txt) in enumerate(L[sec]):
        if ONLY and str(i) not in ONLY: continue
        if not ONLY and __import__('os').path.exists(f'{lang}/B_{sec}_{i}.wav'): continue
        slot = SL[sec][i]
        steps = [(base, 0.8), (base - 0.05, 0.7), (base - 0.09, 0.6), (base - 0.13, 0.5), (base - 0.17, 0.4)]
        if sec == 'tdub': steps = [(0.85, 0.4), (0.8, 0.3), (0.75, 0.2), (0.7, 0.2)]
        for ls, pz in steps:
            out = []
            for ph in [p.strip() for p in txt.split('|') if p.strip()]:
                x, sr = syn(ph, ls); out += [x, np.zeros(int((0.5 if ph[-1] in '.?:' else 0.25) * pz * sr))]
            y = np.concatenate(out[:-1])
            if len(y) / sr <= slot - 0.15: break
        wavfile.write(f'{lang}/B_{sec}_{i}.wav', sr, (np.clip(y, -1, 1) * 32767).astype(np.int16))
        d = len(y) / sr; print(lang, sec, i, ls, round(d, 2), round(slot, 2), 'OVER' if d > slot - 0.15 else '')
