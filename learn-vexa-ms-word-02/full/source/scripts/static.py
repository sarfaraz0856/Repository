# detect broadband static bursts (flat spectrum across 300-10000 Hz, loud) per voice line
import json, sys, numpy as np, soundfile as sf, librosa
def detect(w, sr, fl_th=0.22, db_th=28, minr=0.08):
    hop = int(sr * 0.005); S = np.abs(librosa.stft(w, n_fft=1024, hop_length=hop)) ** 2
    f = librosa.fft_frequencies(sr=sr, n_fft=1024); band = (f > 300) & (f < 10000)
    P = S[band] + 1e-14
    flat = np.exp(np.log(P).mean(0)) / P.mean(0)
    e = 10 * np.log10(P.sum(0)); pk = np.percentile(e, 97)
    lo = 10 * np.log10(S[(f > 300) & (f < 1500)].sum(0) + 1e-14); hi = 10 * np.log10(S[(f > 4000) & (f < 10000)].sum(0) + 1e-14)
    m = (flat > fl_th) & (e > pk - db_th) & (np.abs(lo - hi) < 14)
    out = []; st = None
    for i, v in enumerate(np.append(m, False)):
        if v and st is None: st = i
        if not v and st is not None:
            if (i - st) * 0.005 >= minr: out.append((round(st * 0.005, 2), round(i * 0.005, 2), round(float(flat[st:i].mean()), 2), round(float(e[st:i].mean() - pk), 1)))
            st = None
    return out
if __name__ == '__main__':
    TL = json.load(open('timeline.json'))['beats']; res = {}
    src = sys.argv[1] if len(sys.argv) > 1 else 'fixed'
    for k, b in sorted(TL.items(), key=lambda x: x[1]['s']):
        w, sr = sf.read(f'{src}/{k}.wav'); r = detect(w, sr)
        if r: res[k] = r; print(k, f"{int(b['s']//60)}:{b['s']%60:04.1f}", r)
    json.dump(res, open('static.json', 'w'))
    print(len(res), 'lines flagged')
