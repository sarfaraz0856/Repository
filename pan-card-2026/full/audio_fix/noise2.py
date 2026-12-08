import json, sys, numpy as np, soundfile as sf
SP='/tmp/claude-0/-home-user-Repository/e9030dae-354f-5620-b3c1-fd930f1b1f9d/scratchpad'
def frames(path):
    a,sr=sf.read(path,dtype='float32')
    if a.ndim>1: a=a.mean(1)
    N=int(0.040*sr); H=int(0.010*sr)
    win=np.hanning(N); f=np.fft.rfftfreq(N,1/sr)
    ref=np.sqrt((a[abs(a)>0.02]**2).mean())
    lo,hi=int(sr/400),int(sr/70)
    rows=[]
    for i in range(0,len(a)-N,H):
        x=a[i:i+N]; e=np.sqrt((x**2).mean())+1e-9
        X=np.abs(np.fft.rfft(x*win))**2+1e-14
        m=(f>500)&(f<8000)
        flat=np.exp(np.log(X[m]).mean())/X[m].mean()
        xc=x-x.mean(); ac=np.correlate(xc,xc,'full')[N-1:]
        harm=ac[lo:hi].max()/(ac[0]+1e-12)
        rows.append((20*np.log10(e/ref),flat,harm))
    return np.array(rows),len(a)/sr
def runs(path,minlen=0.22,lvl=-40):
    o,L=frames(path)
    noisy=(o[:,0]>lvl)&(o[:,2]<0.45)&(o[:,1]>0.05)
    # close 30ms gaps
    n=noisy.copy()
    for k in range(2,len(n)-2):
        if not n[k] and n[k-2:k].any() and n[k+1:k+3].any(): n[k]=True
    res=[];s=None
    for k,v in enumerate(list(n)+[False]):
        if v and s is None: s=k
        if not v and s is not None:
            d=(k-s)*0.01
            if d>=minlen: res.append((s*0.01,d,float(o[s:k,0].mean())))
            s=None
    return res,L
if __name__=='__main__':
    S=json.load(open(sys.argv[1])); tl=json.load(open(sys.argv[2]))
    st={}
    for n in tl['order']:
        sg=tl['segments'][n]
        for ln in sg.get('lines',[]):
            st[ln['idx']]=sg['offset']+ln['start']
    tot=0
    for i,e in enumerate(S):
        r,L=runs(SP+'/kit/'+e[4])
        for s,d,lv in r:
            t=(st.get(i,0)+s)/1.1 if st.get(i) is not None else -1
            print(f'{i:3d} {int(t)//60}:{t%60:04.1f} at {s:.2f}/{L:.2f} dur={d:.2f} lvl={lv:.0f} {e[4]}')
            tot+=1
    print(tot)
