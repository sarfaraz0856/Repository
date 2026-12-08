import sys, os, numpy as np, soundfile as sf
from chunkq import chunks, split, score, SP
from qa_sk import sim
from faster_whisper import WhisperModel
m=WhisperModel("large-v3-turbo",device="cpu",compute_type="int8",cpu_threads=4)
K=SP+'/kit'; texts=[l.strip() for l in open(K+'/r2_lines.txt') if l.strip()]
for spec in sys.argv[1:]:
    n,k=map(int,spec.split(':')); ch=chunks(texts[n-1])
    for rep in range(3):
        p=f'{K}/voice_r2c/line_{n+rep*16:03d}.wav'
        if not os.path.exists(p): continue
        a,sr=sf.read(p,dtype='float32'); sg=split(a,sr)
        if len(sg)!=len(ch): print(n,rep,'mismatch'); continue
        s,e=sg[k]; x=a[s:e]
        y=np.interp(np.linspace(0,len(x)-1,int(len(x)*16000/sr)),np.arange(len(x)),x).astype(np.float32)
        segs,_=m.transcribe(y,language="hi",beam_size=5,condition_on_previous_text=False,word_timestamps=True)
        w=[(q.word.strip(),round(q.end,2),round(q.probability,2)) for sg_ in segs for q in sg_.words]
        ref=np.sqrt((a[np.abs(a)>0.02]**2).mean()); sc=score(x,sr,ref)
        print(n,f'c{k} take{rep} dur={len(x)/sr:.2f} tail={sc["tail"]} bad={sc["bad"]} | {ch[k]} =>',w,flush=True)
