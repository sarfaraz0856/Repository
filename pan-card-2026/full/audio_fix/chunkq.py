import os, re, json, sys, numpy as np, soundfile as sf
SP=os.environ.get('SP', '/tmp/claude-0/-home-user-Repository/e9030dae-354f-5620-b3c1-fd930f1b1f9d/scratchpad')   # scratch dir that holds kit/
CHUNK_MIN_CHARS=26
def chunks(text):
    parts=[p.strip() for p in re.split(r'(?<=[,।?!])\s+', text) if p.strip()]
    out,cur=[],''
    for p in parts:
        cur=f'{cur} {p}'.strip()
        if len(cur)>=CHUNK_MIN_CHARS: out.append(cur); cur=''
    if cur:
        if out and len(cur)<15: out[-1]+=' '+cur
        else: out.append(cur)
    return out
def split(a,sr,gap=0.11):
    z=np.abs(a)<2e-5; segs=[]; s=0; k=0; n=len(a); g=int(gap*sr)
    i=0; cuts=[]
    while i<n:
        if z[i]:
            j=i
            while j<n and z[j]: j+=1
            if j-i>=g and i>0 and j<n: cuts.append((i,j))
            i=j
        else: i+=1
    out=[];p=0
    for i,j in cuts: out.append((p,i)); p=j
    out.append((p,n)); return out
def feats(x,sr):
    N=int(0.040*sr); H=int(0.010*sr); win=np.hanning(N); f=np.fft.rfftfreq(N,1/sr)
    lo,hi=int(sr/400),int(sr/70); rows=[]
    for i in range(0,max(1,len(x)-N),H):
        y=x[i:i+N]; e=np.sqrt((y**2).mean())+1e-9
        X=np.abs(np.fft.rfft(y*win))**2+1e-14; m=(f>500)&(f<8000)
        flat=np.exp(np.log(X[m]).mean())/X[m].mean()
        yc=y-y.mean(); ac=np.correlate(yc,yc,'full')[len(y)-1:]
        rows.append((e,flat,ac[lo:hi].max()/(ac[0]+1e-12)))
    return np.array(rows)
def score(x,sr,ref):
    o=feats(x,sr); lvl=20*np.log10(o[:,0]/ref)
    voiced=(o[:,2]>=0.55)&(lvl>-22)
    idx=np.where(voiced)[0]
    tail=(len(o)-1-idx[-1])*0.01 if len(idx) else 9
    head=idx[0]*0.01 if len(idx) else 9
    bad=(lvl>-48)&(o[:,2]<0.5)
    for k in range(2,len(bad)-2):
        if not bad[k] and bad[k-2:k].any() and bad[k+1:k+3].any(): bad[k]=True
    runs=[];s=None
    for k,v in enumerate(list(bad)+[False]):
        if v and s is None: s=k
        if not v and s is not None:
            if (k-s)>=20: runs.append((round(s*0.01,2),round((k-s)*0.01,2),round(float(lvl[s:k].mean()))))
            s=None
    return dict(dur=round(len(x)/sr,2),tail=round(tail,2),head=round(head,2),runs=runs,bad=round(sum(r[1] for r in runs),2))
def analyze(path,text):
    a,sr=sf.read(path,dtype='float32')
    if a.ndim>1:a=a.mean(1)
    ref=np.sqrt((a[np.abs(a)>0.02]**2).mean())
    sg=split(a,sr); ch=chunks(text)
    return [(s/sr,e/sr,score(a[s:e],sr,ref)) for s,e in sg], ch
if __name__=='__main__':
    S=json.load(open('/home/user/Repository/pan-card-2026/full/script_v3.json'))
    ids=[int(x) for x in sys.argv[1].split(',')] if len(sys.argv)>1 else range(len(S))
    for i in ids:
        r,ch=analyze(SP+'/kit/'+S[i][4],S[i][1])
        flag='' if len(r)==len(ch) else f'  !! {len(r)} segs vs {len(ch)} chunks'
        print(i,S[i][4],flag)
        for k,(s,e,sc) in enumerate(r):
            print(f'   [{s:.2f}-{e:.2f}] tail={sc["tail"]} bad={sc["bad"]} runs={sc["runs"]} | {ch[k] if k<len(ch) else "?"}')
