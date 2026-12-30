"""vocals-only from a mixed narration track using HTDemucs weights from the HF hub. usage: sep.py in.wav out.wav [t0 t1]"""
import sys, json, torch, soundfile as sf, numpy as np
from fractions import Fraction
from huggingface_hub import hf_hub_download
from safetensors.torch import load_file
from demucs.htdemucs import HTDemucs
from demucs.apply import apply_model
torch.set_num_threads(4)
meta = json.load(open(hf_hub_download('adefossez/HTDemucs', '955717e8.json')))
kw = json.loads(meta['kwargs'])
for k, v in list(kw.items()):
    if isinstance(v, dict) and v.get('_type') == 'fraction': kw[k] = Fraction(v['numerator'], v['denominator'])
m = HTDemucs(*json.loads(meta['args']), **kw); m.load_state_dict(load_file(hf_hub_download('adefossez/HTDemucs', '955717e8.safetensors'))); m.eval()
y, sr = sf.read(sys.argv[1], dtype='float32'); assert sr == 44100
if len(sys.argv) > 3: y = y[int(float(sys.argv[3]) * sr):int(float(sys.argv[4]) * sr)]
x = torch.tensor(y.T)[None]
with torch.no_grad(): out = apply_model(m, x, split=True, overlap=0.25, progress=False)[0]
v = out[m.sources.index('vocals')].mean(0).numpy()
sf.write(sys.argv[2], v, sr); print('ok', len(v) / sr, float(np.abs(v).max()))
