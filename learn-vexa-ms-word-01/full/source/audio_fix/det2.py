import json,numpy as np,librosa,sys
from scipy.ndimage import uniform_filter1d, minimum_filter1d, maximum_filter1d
SR=16000; HOP=160; import os; RT=float(os.environ.get("RT",12)); HT=float(os.environ.get("HT",40)); W0=int(os.environ.get("W",25))
def feats(w):
    S=np.abs(librosa.stft(w,n_fft=512,hop_length=HOP))**2
    f=librosa.fft_frequencies(sr=SR,n_fft=512)
    hf=10*np.log10(S[(f>2500)&(f<7500)].sum(0)+1e-10)
    lf=10*np.log10(S[(f>80)&(f<1000)].sum(0)+1e-10)
    tot=10*np.log10(S.sum(0)+1e-10)
    fl=librosa.feature.spectral_flatness(S=np.sqrt(S[(f>1000)&(f<7500)]),power=1.0)[0] if False else None
    return hf,lf,tot
def detect(w, ref_db=None):
    hf,lf,tot=feats(w)
    sp=tot>np.percentile(tot,95)-35   # active
    pk=np.percentile(tot,95)
    hs=uniform_filter1d(hf,3)
    # steadiness: over 300ms window, HF envelope range (max-min) small while loud
    W=W0
    rng=maximum_filter1d(hs,W)-minimum_filter1d(hs,W)
    steady_noise=(rng<RT)&(hs>pk-HT)
    # quiet tonal/buzz: lf stable & low, appears in pauses
    out=[];st=None
    m=np.append(steady_noise,False)
    for i,v in enumerate(m):
        if v and st is None: st=i
        if not v and st is not None:
            d=(i-st)*HOP/SR
            if d>=0.15: out.append([round(max(0,st-W//2)*HOP/SR,2),round(d+W*HOP/SR,2),round(float(hs[st:i].mean()-pk),1)])
            st=None
    return out
if __name__=='__main__':
    TL=json.load(open('full/timeline.json'))
    ids=sys.argv[1:] or [k for k,_ in sorted(TL['beats'].items(),key=lambda x:x[1]['s'])]
    for k in ids:
        w,_=librosa.load(TL['beats'][k]['wav'],sr=SR); r=detect(w)
        if r: print(k,round(len(w)/SR,2),r)
