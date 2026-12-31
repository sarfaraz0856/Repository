"""Spectrogram + level sheet for line wavs. usage: sheet.py dir ids(1,2,3) out.png"""
import sys, numpy as np, librosa, librosa.display, soundfile as sf, matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt
d, ids, out = sys.argv[1], [int(x) for x in sys.argv[2].split(",")], sys.argv[3]
fig, ax = plt.subplots(len(ids), 2, figsize=(16, 2.1 * len(ids)), gridspec_kw=dict(width_ratios=[1, 1]))
for k, n in enumerate(ids):
    y, sr = sf.read(f"{d}/line_{n:03d}.wav"); t = np.arange(len(y)) / sr
    hop = int(sr * .01); db = 20 * np.log10(librosa.feature.rms(y=y, frame_length=1536, hop_length=hop)[0] + 1e-9)
    ax[k, 0].plot(np.arange(len(db)) / 100, db, lw=.8); ax[k, 0].set_ylim(-70, 0); ax[k, 0].set_title(f"line {n} level dB", fontsize=8); ax[k, 0].grid(alpha=.3)
    S = librosa.amplitude_to_db(np.abs(librosa.stft(y, n_fft=2048, hop_length=hop)), ref=np.max)
    librosa.display.specshow(S, sr=sr, hop_length=hop, x_axis="time", y_axis="linear", ax=ax[k, 1], vmin=-80); ax[k, 1].set_ylim(0, 12000); ax[k, 1].set_title(f"line {n}", fontsize=8)
plt.tight_layout(); plt.savefig(out, dpi=70)
