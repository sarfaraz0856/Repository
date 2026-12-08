import json, sys, os, numpy as np, soundfile as sf
from chunkq import chunks, split, feats, SP
VOW=set('ािीुूृेैोौंँःअआइईउऊएऐओऔ')
def speech_end(x,sr,ref):
    """seconds: end of the last solid voiced stretch (>=40ms, lvl>-18dB, harmonic)"""
    o=feats(x,sr); lvl=20*np.log10(o[:,0]/ref)
    v=(o[:,2]>=0.55)&(lvl>-18)
    last=None; run=0
    for k,b in enumerate(v):
        run=run+1 if b else 0
        if run>=4: last=k
    return (None if last is None else last*0.01+0.04), lvl, o
def plan(path,text):
    a,sr=sf.read(path,dtype='float32')
    if a.ndim>1:a=a.mean(1)
    ref=np.sqrt((a[np.abs(a)>0.02]**2).mean())
    sg=split(a,sr); ch=chunks(text); out=[]
    for k,(s,e) in enumerate(sg):
        x=a[s:e]; se,lvl,o=speech_end(x,sr,ref)
        L=len(x)/sr; rec=dict(k=k,s=s,e=e,L=L,cut=None,text=ch[k] if len(ch)==len(sg) else '?')
        if se is not None:
            t=ch[k].rstrip(' ,।?!') if len(ch)==len(sg) else 'x'
            allow=0.07 if t[-1] in VOW else 0.20
            tail=L-se
            f0=int((se+allow)*100)
            tl=lvl[f0:] if f0<len(lvl) else np.array([-99.])
            rec.update(se=se,tail=tail,tmax=float(tl.max()),tmean=float(tl.mean()),aud=float((tl>-45).sum()*0.01))
            if tail>allow+0.22 and rec['aud']>=0.12:
                rec['cut']=se+allow
        out.append(rec)
    return a,sr,out
if __name__=='__main__':
    S=json.load(open('/home/user/Repository/pan-card-2026/full/script_v3.json'))
    tl=json.load(open(SP+'/tl6.json')); st={}
    for n in tl['order']:
        for ln in tl['segments'][n].get('lines',[]): st[ln['idx']]=tl['segments'][n]['offset']+ln['start']
    for i,e in enumerate(S):
        a,sr,p=plan(SP+'/kit/'+e[4],e[1])
        for r in p:
            if r['cut'] is not None:
                t=(st[i]+r['s']/sr+r['cut'])/1.1
                print(f"{i:3d} c{r['k']} {int(t)//60}:{t%60:04.1f} L={r['L']:.2f} cut@{r['cut']:.2f} remove={r['L']-r['cut']:.2f}s max={r['tmax']:.0f} mean={r['tmean']:.0f} aud={r['aud']:.2f} | {r['text']}")
