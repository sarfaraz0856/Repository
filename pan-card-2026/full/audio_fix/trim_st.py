"""Manual clean-up on top of pick_dl.py (PFX=st) for the PAN status video:   python trim_st.py <kit_dir>
 - line 5: first chunk ("... ke baad milta hai,") taken from the extra take voice_stc/005_6.wav, where the word
   "milta" is clearer; the rest of the line stays as picked.
A .orig copy of the picked line is kept so the script can be re-run safely."""
import os, shutil, sys
import numpy as np, soundfile as sf
K = sys.argv[1]
f = f'{K}/voice_stf/line_005.wav'
if not os.path.exists(f + '.orig'): shutil.copy(f, f + '.orig')
a, sr = sf.read(f'{K}/voice_stc/005_6.wav', dtype='float32'); b, sr2 = sf.read(f + '.orig', dtype='float32'); assert sr == sr2
w = int(sr * 0.02); db = lambda x: np.array([20 * np.log10(np.sqrt((x[i:i + w] ** 2).mean()) + 1e-9) for i in range(0, len(x) - w, w)])
d = db(a); i0 = int(1.9 / 0.02); end = next(i for i in range(i0, len(d)) if (d[i:i + 10] < -45).all()) * 0.02 + 0.04   # end of first chunk
d2 = db(b); j = next(i for i in range(int(1.9 / 0.02), len(d2)) if (d2[i:i + 5] < -45).all()); st = next(i for i in range(j, len(d2)) if d2[i] > -40) * 0.02 - 0.02  # start of 2nd chunk
x = a[:int(end * sr)].copy(); n = int(0.03 * sr); x[-n:] *= np.linspace(1, 0, n, dtype=np.float32)
out = np.concatenate([x, np.zeros(int(0.16 * sr), np.float32), b[int(st * sr):]])
sf.write(f, out, sr, subtype='PCM_16'); print('line_005', round(end, 2), round(st, 2), round(len(out) / sr, 2), 's')
