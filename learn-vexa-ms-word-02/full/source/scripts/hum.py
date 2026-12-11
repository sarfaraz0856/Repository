# post-pass: gate low-band-only hum (no 1-4 kHz content) runs >= MINR s; keeps length
import json,sys,os,numpy as np,soundfile as sf,librosa
MINR=float(os.environ.get('MINR',0.15)); TH=float(os.environ.get('TH',42)); APPLY=os.environ.get('APPLY')=='1'
ids=sys.argv[1:] or sorted(os.path.basename(f)[:-4] for f in os.listdir('full/fixed'))
for k in ids:
    w,sr=sf.read(f'full/fixed/{k}.wav'); hop=int(sr*0.01)
    S=np.abs(librosa.stft(w,n_fft=2048,hop_length=hop))**2; f=librosa.fft_frequencies(sr=sr,n_fft=2048)
    hf=10*np.log10(S[(f>1000)&(f<4000)].sum(0)+1e-12); lf=10*np.log10(S[(f>60)&(f<600)].sum(0)+1e-12)
    pk=np.percentile(hf,95); lpk=np.percentile(lf,95)
    hum=(hf<pk-TH)&(lf>lpk-45)
    runs=[];st=None
    for i,v in enumerate(np.append(hum,False)):
        if v and st is None: st=i
        if not v and st is not None:
            if (i-st)*0.01>=MINR: runs.append((st,i))
            st=None
    if runs:
        print(k,[(round(a*0.01,2),round((b-a)*0.01,2)) for a,b in runs])
        if APPLY:
            g=np.ones(len(w))
            for a,b in runs: g[a*hop:min(len(w),b*hop+hop)]=0
            kk=int(0.015*sr); g=np.convolve(g,np.ones(kk)/kk,'same'); sf.write(f'full/fixed/{k}.wav',w*g,sr,subtype='PCM_16')
