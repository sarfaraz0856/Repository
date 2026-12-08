import json, re, os, numpy as np, soundfile as sf
from tailfix import plan, SP
REPO='/home/user/Repository/pan-card-2026/full'
S=json.load(open(REPO+'/script_v3.json'))
# verified chunks (idx, chunk) and whisper word-end from tailasr2.txt
ver={}; cur=None
for l in open(SP+'/tailasr2.txt'):
    m=re.match(r'(\d+) c(\d+) cut@([\d.]+)/([\d.]+) max=\S+ whisper_end_orig=([\d.]+)',l)
    if m: ver[(int(m[1]),int(m[2]))]=(float(m[3]),float(m[4]),float(m[5]))
SKIP={(2,1),(130,1)}
os.makedirs(SP+'/kit/voice_fix',exist_ok=True)
GAP=0.14
changed={}
for i,e in enumerate(S):
    a,sr,p=plan(SP+'/kit/'+e[4],e[1])
    todo=[r for r in p if (i,r['k']) in ver and (i,r['k']) not in SKIP and r['cut'] is not None]
    if not todo and i!=24: continue
    pieces=[]; log=[]
    for r in p:
        x=a[r['s']:r['e']].copy(); extra=0
        if i==24 and r['k']==1:
            x,sr2=sf.read(SP+'/kit/voice_g/line_003.wav',dtype='float32'); assert sr2==sr
            log.append('c1 replaced by new take')
        elif r in todo:
            cut,L,wend=ver[(i,r['k'])]
            c=r['cut']
            if cut-0.02<wend<cut+0.2: c=max(c,wend+0.05)
            n=int(c*sr); f=int(0.035*sr)
            x=x[:n]; x[-f:]*=0.5*(1+np.cos(np.linspace(0,np.pi,f)))
            extra=min(r['L']-c,0.18)
            log.append(f"c{r['k']} -{r['L']-c:.2f}s")
        pieces.append(x)
        pieces.append(np.zeros(int((GAP+extra)*sr),np.float32))
    out=np.concatenate(pieces[:-1])
    dst=f'voice_fix/line_{i:03d}.wav'
    sf.write(SP+'/kit/'+dst,out,sr,subtype='PCM_16')
    changed[i]=(e[4],dst,len(a)/sr,len(out)/sr)
    print(i,e[4],'->',dst,f'{len(a)/sr:.2f}s -> {len(out)/sr:.2f}s',log)
    e[4]=dst
json.dump(S,open(REPO+'/script_v3.json','w'),ensure_ascii=False,indent=1)
tl=json.load(open(SP+'/tl6.json'))
for n in tl['order']:
    for ln in tl['segments'][n].get('lines',[]):
        if ln['idx'] in changed: ln['wav']=changed[ln['idx']][1]
json.dump(tl,open(SP+'/tl7.json','w'),ensure_ascii=False)
print(len(changed),'lines; saved',sum(v[2]-v[3] for v in changed.values()),'s')
