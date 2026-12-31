# spectrogram sheets of clean/<id>.wav, 7 lines per sheet -> ../audit/spec_NN.png   usage: sheets.py [ids...]
import sys, json, numpy as np, librosa, matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
ids = sys.argv[1:] or [b['id'] for b in json.load(open('beats.json'))]
for n in range(0, len(ids), 7):
    part = ids[n:n + 7]; fig, ax = plt.subplots(len(part), 1, figsize=(18, 2.3 * len(part)), squeeze=False)
    for a, i in zip(ax[:, 0], part):
        y, sr = librosa.load(f'clean/{i}.wav', sr=24000)
        S = librosa.amplitude_to_db(np.abs(librosa.stft(y, n_fft=1024, hop_length=120)), ref=1.0)
        a.imshow(S, origin='lower', aspect='auto', extent=[0, len(y) / sr, 0, 12], vmin=-70, vmax=10, cmap='magma'); a.set_ylim(0, 8)
        a.set_xlim(0, 9); a.set_title(i, loc='left', fontsize=9, pad=1); a.set_xticks(np.arange(0, 9, 0.5)); a.tick_params(labelsize=6)
    plt.tight_layout(); plt.savefig(f'../audit/spec_{n // 7:02d}.png', dpi=62); plt.close()
print('sheets', (len(ids) + 6) // 7)
