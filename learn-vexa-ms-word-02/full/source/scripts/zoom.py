# Zoomed per-line spectrograms with ASR word boundaries. args: id or id=path ; env OUT=png
import os, sys, json, numpy as np, librosa, matplotlib
matplotlib.use('Agg'); import matplotlib.pyplot as plt
D = os.path.dirname(os.path.abspath(__file__))
asr = {}
for f in ['asr_big.json', 'asr_new.json']:
    if os.path.exists(f'{D}/{f}'): asr.update(json.load(open(f'{D}/{f}')))
items = [(a.split('=') if '=' in a else (a, f'{D}/fixed/{a}.wav')) for a in sys.argv[1:]]
n = len(items); fig, axs = plt.subplots(n, 1, figsize=(26, 2.6 * n), squeeze=False)
for ax, (k, p) in zip(axs[:, 0], items):
    y, sr = librosa.load(p, sr=24000)
    S = librosa.amplitude_to_db(np.abs(librosa.stft(y, n_fft=1024, hop_length=120)), ref=1.0)
    ax.imshow(S[:342], origin='lower', aspect='auto', extent=[0, len(y) / sr, 0, 8000], vmin=-75, vmax=0, cmap='magma')
    ax.set_xlim(0, 9.5); ax.set_xticks(np.arange(0, 9.6, 0.25)); ax.tick_params(labelsize=7)
    a = asr.get(k)
    if a and abs(a.get('mtime', 0) - os.path.getmtime(p)) < 1e-3 or (a and '@' in k):
        for i, (w, s, e, pr) in enumerate(a['words']):
            ax.axvline(s, color='cyan', lw=0.6); ax.axvline(e, color='lime', lw=0.4, ls=':')
            ax.text((s + e) / 2, 7300 - 600 * (i % 2), str(i), color='white', fontsize=8, ha='center')
    ax.set_ylabel(k, fontsize=11, rotation=0, labelpad=28)
plt.tight_layout(); plt.savefig(os.environ.get('OUT', 'zoom.png'), dpi=75)
for k, p in items:
    a = asr.get(k)
    if a: print(k, ' '.join(f"{i}:{w[0]}[{w[1]}-{w[2]}]" for i, w in enumerate(a['words'])))
