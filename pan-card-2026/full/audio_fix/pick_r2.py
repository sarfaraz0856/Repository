"""Pick, per comma-chunk, the cleanest candidate take; trim leftover tail noise; verify with ASR; write voice_r2/line_NNN.wav"""
import os, sys, json, numpy as np, soundfile as sf
from chunkq import chunks, split, score, SP
from tailfix import speech_end, VOW
from qa_sk import sim
K=SP+'/kit'; N=16
FORCE={(1,1):1,(3,1):1,(10,1):1,(12,1):1,(13,1):0,(13,0):0}
texts=[l.strip() for l in open(K+'/r2_lines.txt') if l.strip()]
only=set(int(x) for x in sys.argv[1].split(',')) if len(sys.argv)>1 else None
from faster_whisper import WhisperModel
m=WhisperModel("large-v3-turbo",device="cpu",compute_type="int8",cpu_threads=4)
def asr(x,sr):
    y=np.interp(np.linspace(0,len(x)-1,int(len(x)*16000/sr)),np.arange(len(x)),x).astype(np.float32)
    segs,_=m.transcribe(y,language="hi",beam_size=5,condition_on_previous_text=False,
        initial_prompt="पैन कार्ड, आधार, ए ओ कोड, ई साइन, ओटीपी, बर्थ सर्टिफिकेट, फर्स्ट नेम, मिडिल नेम, लास्ट नेम, प्रिंट, पीडीएफ, डाउनलोड")
    return ' '.join(s.text.strip() for s in segs)
os.makedirs(K+'/voice_r2',exist_ok=True)
report={}
for n,text in enumerate(texts,1):
    if only and n not in only: continue
    ch=chunks(text); cands=[]
    for rep in range(3):
        p=f'{K}/voice_r2c/line_{n+rep*N:03d}.wav'
        if not os.path.exists(p): continue
        a,sr=sf.read(p,dtype='float32'); ref=np.sqrt((a[np.abs(a)>0.02]**2).mean())
        sg=split(a,sr)
        if len(sg)!=len(ch): print(n,'cand',rep,'chunk count mismatch',len(sg),len(ch)); continue
        cands.append((rep,a,sr,ref,sg))
    pieces=[]; ok=True; info=[]
    for k,ct in enumerate(ch):
        opts=[]
        for rep,a,sr,ref,sg in cands:
            s,e=sg[k]; x=a[s:e].copy(); L=len(x)/sr
            se,lvl,o=speech_end(x,sr,ref)
            allow=0.07 if ct.rstrip(' ,।?!')[-1] in VOW else 0.20
            cut=None
            if se is not None and L-se>allow+0.22:
                f0=int((se+allow)*100); tl=lvl[f0:]
                if (tl>-45).sum()*0.01>=0.12: cut=se+allow
            if cut:
                nn=int(cut*sr); f=int(0.035*sr); x=x[:nn]; x[-f:]*=0.5*(1+np.cos(np.linspace(0,np.pi,f)))
            sc=score(x,sr,ref)
            opts.append(dict(rep=rep,x=x,sr=sr,dur=len(x)/sr,bad=sc['bad'],cut=(L-cut) if cut else 0))
        if (n,k) in FORCE: opts=[o for o in opts if o['rep']==FORCE[(n,k)]]
        med=np.median([o['dur'] for o in opts]) if opts else 0
        for o in opts: o['pen']=o['bad']+abs(o['dur']/med-1)*2+o['cut']*0.3
        chosen=None
        for o in sorted(opts,key=lambda o:o['pen']):
            t=asr(o['x'],o['sr']); r=sim(ct,t); o['asr']=t; o['r']=r
            if r>=0.86: chosen=o; break
        if chosen is None:
            ok=False; chosen=max(opts,key=lambda o:o.get('r',0)) if opts else None
        if chosen is None: break
        info.append(f"   c{k} take{chosen['rep']} dur={chosen['dur']:.2f} bad={chosen['bad']} cut={chosen['cut']:.2f} r={chosen['r']:.2f} | {ct} => {chosen['asr']}")
        pieces += [chosen['x'], np.zeros(int(0.14*chosen['sr']),np.float32)]
    if not pieces: print(n,'NO CANDIDATES'); continue
    out=np.concatenate(pieces[:-1]); sf.write(f'{K}/voice_r2/line_{n:03d}.wav',out,sr,subtype='PCM_16')
    print(('OK  ' if ok else 'WEAK'),n,f'{len(out)/sr:.2f}s',len(cands),'cands |',text); print('\n'.join(info),flush=True)
