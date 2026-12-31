# speaker similarity of wav files vs voice_reference.wav (Chatterbox VoiceEncoder).  usage: sim.py out.json name=path ...
import sys, json, numpy as np, librosa, torch
from chatterbox.models.voice_encoder import VoiceEncoder
from huggingface_hub import hf_hub_download
torch.set_num_threads(1)
ve = VoiceEncoder(); ve.load_state_dict(torch.load(hf_hub_download('ResembleAI/chatterbox', 've.pt'), map_location='cpu')); ve.eval()
emb = lambda p: ve.embeds_from_wavs([librosa.load(p, sr=16000)[0]], sample_rate=16000)[0]
er = emb(sys.argv[2]); out = {}
for a in sys.argv[3:]:
    k, p = a.split('='); e = emb(p); out[k] = round(float(np.dot(er, e) / (np.linalg.norm(er) * np.linalg.norm(e))), 3)
json.dump(out, open(sys.argv[1], 'w'), indent=0); v = np.array(list(out.values()))
print('n', len(v), 'mean %.3f min %.3f' % (v.mean(), v.min()), {k: x for k, x in out.items() if x < 0.88})
