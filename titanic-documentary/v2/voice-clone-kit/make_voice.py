# Same voice as the Titanic v2 documentary: Piper base voice -> FreeVC (channel voice reference) -> EQ.
# Usage:  python make_voice.py LANG "text | next phrase | ..." out.wav
#   LANG = hi | en | ar | ta | es     ("|" marks a short pause between phrases)
# Needs:  pip install "piper-tts>=1.3" numpy scipy   and   pip install coqui-tts   (FreeVC)   and ffmpeg
# Models: put the Piper .onnx + .onnx.json files in ./models (see SETTINGS.txt); FreeVC downloads by itself.
import sys, io, wave, subprocess, tempfile, os, numpy as np
from piper import PiperVoice, SynthesisConfig
from scipy.io import wavfile
LANG, TEXT, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
HERE = os.path.dirname(os.path.abspath(__file__))
REF = os.path.join(HERE, '..', '00-Reference-Voice', 'Channel-Voice-Reference.wav')
CFG = {  # model, speaker, length_scale (speed), noise_scale, noise_w, pause multiplier
    'hi': ('hi_IN-pratham-medium', None, 0.90, 0.667, 0.85, 0.833),
    'en': ('en_US-ryan-high',      None, 0.95, 0.6,   0.8,  0.8),
    'ar': ('ar_JO-kareem-medium',  None, 0.92, 0.6,   0.8,  0.8),
    'ta': ('ta_IN-google-medium',  37,   0.92, 0.6,   0.8,  0.8),
    'es': ('es_MX-ald-medium',     None, 0.92, 0.6,   0.8,  0.8)}[LANG]
M = os.path.join(HERE, 'models', CFG[0])
v = PiperVoice.load(M + '.onnx', config_path=M + '.onnx.json')
def syn(t):
    b = io.BytesIO()
    with wave.open(b, 'wb') as w:
        v.synthesize_wav(t, w, syn_config=SynthesisConfig(speaker_id=CFG[1], length_scale=CFG[2], noise_scale=CFG[3], noise_w_scale=CFG[4]))
    b.seek(0)
    with wave.open(b) as w: sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    i = np.where(np.abs(x) > 0.01)[0]; return x[max(0, i[0] - int(0.03 * sr)): i[-1] + int(0.08 * sr)], sr
out = []
for ph in [p.strip() for p in TEXT.split('|') if p.strip()]:
    x, sr = syn(ph); long = ph[-1] in '।.?!:'
    out += [x, np.zeros(int((0.55 if long else 0.3) * CFG[5] * sr))]
tmp = tempfile.mkdtemp(); base = os.path.join(tmp, 'base.wav'); conv = os.path.join(tmp, 'vc.wav')
wavfile.write(base, sr, (np.clip(np.concatenate(out[:-1]), -1, 1) * 32767).astype(np.int16))
os.environ.setdefault('COQUI_TOS_AGREED', '1')
from TTS.api import TTS
TTS('voice_conversion_models/multilingual/vctk/freevc24').voice_conversion_to_file(source_wav=base, target_wav=REF, file_path=conv)
EQ = ('highpass=f=70,afftdn=nf=-42:nr=8,deesser=i=0.35,equalizer=f=125:t=q:w=0.9:g=4,equalizer=f=320:t=q:w=1.2:g=-2.5,'
      'equalizer=f=2800:t=q:w=1.2:g=1.8,highshelf=f=9000:g=1.2,acompressor=threshold=-24dB:ratio=2.5:attack=10:release=180:makeup=2,aresample=48000')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', conv, '-af', EQ, OUT], check=True)
print('done ->', OUT)
