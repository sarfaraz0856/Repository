"""Speaker similarity of every line vs voice_reference.wav (Chatterbox VoiceEncoder cosine)."""
import glob, json, sys, numpy as np, librosa
from chatterbox.models.voice_encoder import VoiceEncoder
ve = VoiceEncoder().eval()
from huggingface_hub import hf_hub_download
import torch
ve.load_state_dict(torch.load(hf_hub_download('ResembleAI/chatterbox', 've.pt'), map_location='cpu'))
emb = lambda f: ve.embeds_from_wavs([librosa.load(f, sr=16000)[0]], sample_rate=16000, as_spk=True)
ref = emb('voice_reference.wav'); res = {}
for f in sorted(glob.glob(f'{sys.argv[1]}/line_*.wav')):
    e = emb(f); res[f[-12:]] = round(float(np.dot(ref, e) / np.linalg.norm(ref) / np.linalg.norm(e)), 3)
print(json.dumps(res)); print('mean %.3f  min %.3f' % (np.mean(list(res.values())), min(res.values())))
json.dump(res, open(f'{sys.argv[1]}/sim.json', 'w'), indent=0)
