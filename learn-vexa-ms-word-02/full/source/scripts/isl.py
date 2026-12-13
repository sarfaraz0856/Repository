# Energy islands per line; flags short/isolated or steady (non-speech-like) islands. Draws sheets.
# args: ids or id=path ; env OUT=prefix, PER=7, DIR=fixed
import os, sys, json, numpy as np, librosa, matplotlib
matplotlib.use('Agg'); import matplotlib.pyplot as plt
D = os.path.dirname(os.path.abspath(__file__)); DIR = os.environ.get('DIR', 'fixed')
def islands(y, sr=24000, thr=-50, gap=0.06):
    hop = 240; fr = librosa.util.frame(np.pad(y, (0, hop)), frame_length=480, hop_length=hop)
    db = 20 * np.log10(np.sqrt((fr ** 2).mean(0)) + 1e-9); on = db > thr
    runs = []; i = 0; n = len(on)
    while i < n:
        if on[i]:
            j = i
            while j < n and on[j]: j += 1
            runs.append([i, j]); i = j
        else: i += 1
    m = []
    for r in runs:
        if m and (r[0] - m[-1][1]) * hop / sr < gap: m[-1][1] = r[1]
        else: m.append(r)
    return [(a * hop / sr, b * hop / sr, float(db[a:b].max())) for a, b in m]
def feats(y, sr, a, b):
    seg = y[int(a * sr):int(b * sr) + 1]
    if len(seg) < 512: seg = np.pad(seg, (0, 512 - len(seg)))
    S = np.abs(librosa.stft(seg, n_fft=512, hop_length=120)) + 1e-9
    flat = float(np.exp(np.log(S[5:170]).mean()) / S[5:170].mean())  # 230Hz-8k flatness
    Sn = S / S.sum(0, keepdims=True); flux = float(np.abs(np.diff(Sn, axis=1)).sum(0).mean()) if S.shape[1] > 1 else 0
    return flat, flux
def analyse(p):
    y, sr = librosa.load(p, sr=24000); isl = islands(y); out = []
    for i, (a, b, pk) in enumerate(isl):
        d = b - a; flat, flux = feats(y, sr, a, b)
        pre = a - (isl[i - 1][1] if i else -9); post = (isl[i + 1][0] if i + 1 < len(isl) else len(y) / sr + 9) - b
        flag = ''
        if d < 0.30: flag = 'short'
        elif flat > 0.45: flag = 'flat'
        elif flux < 0.12 and d < 1.2: flag = 'steady'
        out.append(dict(a=round(a, 2), b=round(b, 2), d=round(d, 2), pk=round(pk, 1), flat=round(flat, 2), flux=round(flux, 2), pre=round(pre, 2), post=round(post, 2), flag=flag))
    return y, sr, out
if __name__ == '__main__':
    items = [(a.split('=') if '=' in a else (a, f'{D}/{DIR}/{a}.wav')) for a in sys.argv[1:]]
    PER = int(os.environ.get('PER', '7')); pref = os.environ.get('OUT', 'zm/s'); res = {}
    for pg in range(0, len(items), PER):
        chunk = items[pg:pg + PER]; fig, axs = plt.subplots(len(chunk), 1, figsize=(26, 2.1 * len(chunk)), squeeze=False)
        for ax, (k, p) in zip(axs[:, 0], chunk):
            y, sr, isl = analyse(p); res[k] = isl
            S = librosa.amplitude_to_db(np.abs(librosa.stft(y, n_fft=1024, hop_length=120)), ref=1.0)
            ax.imshow(S[:342], origin='lower', aspect='auto', extent=[0, len(y) / sr, 0, 8000], vmin=-75, vmax=0, cmap='magma')
            ax.set_xlim(0, 9.5); ax.set_xticks(np.arange(0, 9.6, 0.25)); ax.tick_params(labelsize=7); ax.set_yticks([0, 4000, 8000])
            for r in isl:
                if r['flag']:
                    ax.axvspan(r['a'], r['b'], ymin=0.9, ymax=1, color='cyan'); ax.text(r['a'], 8100, f"{r['a']}", color='blue', fontsize=8)
            ax.set_ylabel(k, fontsize=11, rotation=0, labelpad=28)
            print(k, ' '.join(f"[{r['a']}-{r['b']} {r['flag']} pk{r['pk']} fl{r['flat']} fx{r['flux']}]" for r in isl if r['flag']))
        plt.tight_layout(); plt.savefig(f'{pref}{pg // PER:02d}.png', dpi=70); plt.close()
    json.dump(res, open(f'{pref}.json', 'w'))
