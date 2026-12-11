"""Join the kit's line WAVs (48 kHz) into one voiceover with natural pauses; write word timings for the video."""
import json, re, sys, numpy as np, soundfile as sf
sys.path.insert(0, '/home/user/Repository/typing-series-toolkit/voice')
from lines_p3 import LINES
SR = 48000
PARA_START = {3, 6, 10, 13, 18, 20, 24, 27}
out, words, t = [np.zeros(int(0.3 * SR))], [], 0.3
for i, (roman, _) in enumerate(LINES):
    if i in PARA_START: out.append(np.zeros(int(0.35 * SR))); t += 0.35
    x, sr = sf.read(f'voice_out/line_{i+1:03d}.wav', dtype='float32'); assert sr == SR
    d = len(x) / SR; ws = roman.split(); L = [len(re.sub(r'[^\w]', '', w)) + 1 for w in ws]; tot = sum(L); acc = 0
    for w, l in zip(ws, L):
        words.append({'w': w, 's': round(t + 0.03 + (d - 0.06) * acc / tot, 3), 'e': round(t + 0.03 + (d - 0.06) * (acc + l) / tot, 3)}); acc += l
    out.append(x); t += d
    gap = 0.30 if roman[-1] in '.!:' else 0.18           # kit sentence gap; shorter after a comma
    out.append(np.zeros(int(gap * SR))); t += gap
sf.write('vo_p3_kit.wav', np.concatenate(out), SR)
json.dump(words, open('words.json', 'w'), ensure_ascii=False, indent=0)
print('voiceover %.1fs, words %d' % (t, len(words)))
