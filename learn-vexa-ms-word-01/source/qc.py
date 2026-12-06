import sys, glob, numpy as np, librosa, torch
from faster_whisper import WhisperModel
from chatterbox.models.voice_encoder import VoiceEncoder
from huggingface_hub import hf_hub_download
files = sorted(sum([glob.glob(d + '/line_*.wav') for d in sys.argv[1:]], []))
wm = WhisperModel('small', device='cpu', compute_type='int8')
ve = VoiceEncoder()
ve.load_state_dict(torch.load(hf_hub_download('ResembleAI/chatterbox', 've.pt'), map_location='cpu')); ve.eval()
ref = librosa.load('voice_reference.wav', sr=16000)[0]
er = ve.embeds_from_wavs([ref], sample_rate=16000)[0]
for f in files:
    segs, _ = wm.transcribe(librosa.load(f, sr=16000)[0], language='hi', beam_size=5)
    txt = ' '.join(s.text.strip() for s in segs)
    w = librosa.load(f, sr=16000)[0]
    e = ve.embeds_from_wavs([w], sample_rate=16000)[0]
    sim = float(np.dot(er, e) / (np.linalg.norm(er) * np.linalg.norm(e)))
    print(f'{f.split("/")[-1]}  dur={len(w)/16000:.2f}s  sim={sim:.3f}\n   ASR: {txt}', flush=True)
