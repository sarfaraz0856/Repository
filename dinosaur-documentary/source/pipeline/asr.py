import sys, json
from faster_whisper import WhisperModel
m = WhisperModel('medium', device='cpu', compute_type='int8', cpu_threads=3)
from scipy.io import wavfile
import numpy as np
sr, a = wavfile.read(sys.argv[1] if len(sys.argv) > 1 else 'audit/mix16.wav'); a = a.astype(np.float32) / 32768
segs, info = m.transcribe(a, language='hi', beam_size=3, vad_filter=True, word_timestamps=False)
out = []
for s in segs:
    out.append([round(s.start, 2), round(s.end, 2), s.text.strip(), round(s.avg_logprob, 3), round(s.no_speech_prob, 3)])
    json.dump(out, open('audit/asr.json', 'w'), ensure_ascii=False)
print('ASR_DONE', len(out))
