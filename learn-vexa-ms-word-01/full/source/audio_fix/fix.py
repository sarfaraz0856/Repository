# Clean voice lines: remove noise bursts + hum in pauses/tails; keep exact length (video sync unchanged).
import json,os,sys,numpy as np,soundfile as sf,librosa,torch
torch.set_num_threads(4)
from faster_whisper import WhisperModel
from faster_whisper.vad import get_speech_timestamps, VadOptions
D='/tmp/claude-0/s/806278690135/scratchpad'
TL=json.load(open(f'{D}/full/timeline.json'))
E=None  # end marker
BURST={'h1':[(8.5,E)],'h5':[(5.45,E)],'w5':[(5.15,E)],'u2':[(4.95,E)],'b2':[(2.2,3.08)],'t3':[(2.25,3.22)],'i4':[(2.55,3.2)],'h2':[(3.32,4.35)],'f6':[(1.9,4.05)],
 'r2':[(8.4,E)],'bu3':[(2.42,3.1),(6.3,E)],'al4':[(2.6,2.97)],'al3':[(3.95,4.95),(7.7,E)],
 'fp1':[(2.6,E)],'fp4':[(8.2,E)],'in1':[(3.25,E)],'ur2':[(2.2,4.32)],'bi5':[(4.75,E)],'de1':[(1.65,E)],
 'pb2':[(7.75,E)],'hf4':[(3.55,4.15)],'pr1':[(2.03,2.9)],'sp3':[(6.5,E)],'cc2':[(2.4,3.36)],'pp12':[(3.42,4.55)]}
wm=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4)
out=f'{D}/full/fixed'; os.makedirs(out,exist_ok=True)
rep={}
ids=sys.argv[1:] or [k for k,_ in sorted(TL['beats'].items(),key=lambda x:x[1]['s'])]
for bid in ids:
    SRC={'i4':f'{D}/full/regen/pick/i4.wav','pp6':f'{D}/full/regen/pick/pp6.wav'}
    w,sr=sf.read(SRC.get(bid,TL['beats'][bid]['wav'])); n=len(w); dur=n/sr
    w16=librosa.resample(w.astype(np.float32),orig_sr=sr,target_sr=16000)
    segs,_=wm.transcribe(w16,language='hi',beam_size=5,word_timestamps=True)
    words=[x for s in segs for x in (s.words or [])]
    vad=get_speech_timestamps(w16,VadOptions(threshold=0.5,min_silence_duration_ms=120,speech_pad_ms=60))
    keep=np.zeros(n,bool)
    for x in words: keep[int(max(0,x.start-0.08)*sr):int(min(dur,x.end+0.12)*sr)]=True
    for v in vad:
        a,b=v['start']/16000,v['end']/16000
        if b-a>=0.35 or any(min(b,x.end)-max(a,x.start)>0 for x in words): keep[int(a*sr):int(b*sr)]=True
    bursts=[(a,dur if b is None else b) for a,b in BURST.get(bid,[])]
    hit=[]
    for a,b in bursts:
        keep[int(a*sr):int(b*sr)]=False
        for x in words:
            ov=min(b,x.end)-max(a,x.start)
            if ov>0.5*(x.end-x.start) and x.end-x.start>0.05: hit.append((x.word,round(x.start,2),round(x.end,2)))
    # smooth: fill keep-gaps < 60ms, drop keep islands < 50ms
    def runs(m):
        r=[];st=None
        for i,v in enumerate(np.append(m,False)):
            if v and st is None: st=i
            if not v and st is not None: r.append((st,i)); st=None
        return r
    for a,b in runs(~keep):
        if 0<a and b<n and b-a<0.06*sr: keep[a:b]=True
    for a,b in runs(keep):
        if b-a<0.05*sr: keep[a:b]=False
        elif b-a<0.25*sr and not any(min(b/sr,x.end)-max(a/sr,x.start)>0.03 for x in words): keep[a:b]=False
    # gain envelope with 15ms fades
    g=keep.astype(float); k=int(0.015*sr)
    g=np.convolve(g,np.ones(k)/k,'same')
    y=w*g
    removed=float(((1-g)*np.abs(w)>0.02).sum()/sr)
    sf.write(f'{out}/{bid}.wav',y,sr,subtype='PCM_16')
    rep[bid]={'removed_s':round(removed,2),'hit_words':hit,'asr':' '.join(s.text.strip() for s in segs) if False else ''.join(x.word for x in words).strip()}
    print(bid,round(removed,2),hit,flush=True)
    json.dump(rep,open(f'{D}/aqc/fix_report.json','w'),ensure_ascii=False,indent=0)
