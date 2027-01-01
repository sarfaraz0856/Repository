# Music/click bed of the language demo without narration (same pad and clicks as c/pm_dub.py).
import numpy as np
from scipy.io import wavfile
SR = 48000; LC = 12.65; A = np.zeros(int(LC * SR) + SR); rng = np.random.default_rng(3)
PC_CLICK = [3.35, 5.35, 7.05]; PH_TAP = [1.25, 3.45, 5.45, 7.15]
def click(t0, gain, f0):
    n = int(0.03 * SR); e = np.exp(-np.arange(n) / (0.003 * SR)); s = (rng.standard_normal(n) * 0.4 + np.sin(2 * np.pi * f0 * np.arange(n) / SR)) * e * gain
    a = int(t0 * SR); A[a:a + n] += s
for c in PC_CLICK: click(c + 1.85, 0.09, 2400)
for c in PH_TAP: click(c if c < 2.6 else c + 1.85, 0.05, 1200)
tt = np.arange(len(A)) / SR; pad = sum(np.sin(2 * np.pi * fr * tt) * g for fr, g in [(110, 1), (164.8, 0.6), (220, 0.5), (329.6, 0.25)])
env = np.clip(tt / 1.0, 0, 1) * np.clip((LC - tt) / 1.2, 0, 1); A += pad * env * 10 ** (-34 / 20) * (1 + 0.15 * np.sin(2 * np.pi * 0.2 * tt))
A = A[:int(LC * SR)]; wavfile.write('dub_bed.wav', SR, np.stack([A, A], 1).astype(np.float32))
