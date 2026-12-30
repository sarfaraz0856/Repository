import soundfile as sf, numpy as np, re
v, sr = sf.read('ref/vocals.wav', dtype='float32'); m, _ = sf.read('ref/mix.wav', dtype='float32'); m = m.mean(1)
def db(x): return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
# cue times from the Hindi SRT
cues = []
for blk in open('/home/user/Repository/pf-form121-video/Subtitles_Hindi.srt').read().strip().split('\n\n'):
    t = re.findall(r'(\d+):(\d+):(\d+),(\d+)', blk)
    if len(t) >= 2:
        a, b = [int(h) * 3600 + int(mi) * 60 + int(s) + int(ms) / 1000 for h, mi, s, ms in t[:2]]; cues.append((a, b))
# gaps between cues > 0.3 s = music only
gaps = [(cues[i][1] + 0.08, cues[i + 1][0] - 0.05) for i in range(len(cues) - 1) if cues[i + 1][0] - cues[i][1] > 0.3]
gm = np.concatenate([m[int(a * sr):int(b * sr)] for a, b in gaps]); gv = np.concatenate([v[int(a * sr):int(b * sr)] for a, b in gaps])
print('gaps', len(gaps), 'music-only level in mix', round(db(gm), 1), 'after separation', round(db(gv), 1), 'speech level', round(db(v), 1))
a, b = 23.2, 44.6
seg = v[int(a * sr):int(b * sr)].copy(); seg *= 0.7 / np.abs(seg).max(); sf.write('ref/voice_reference.wav', seg, sr); print('ref', len(seg) / sr)
