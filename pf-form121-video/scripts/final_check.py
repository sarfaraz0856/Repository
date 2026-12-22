import json, re, difflib, numpy as np, librosa, sys
from faster_whisper import WhisperModel
sys.path.insert(0, '/root/pf4'); from common import norm
L=[l.strip() for l in open('/root/pf4/script.txt') if l.strip()]; T=json.load(open('/root/pf4/durs.json.timing.json'))
y,_=librosa.load('/root/pf4/qc/final16k.wav',sr=16000)
wm=WhisperModel('large-v3',device='cpu',compute_type='int8',cpu_threads=4)
worst=[]
for i,l in enumerate(L):
    a=max(0,T['starts'][i]-0.15); b=T['starts'][i]+T['lens'][i]+0.25
    seg,_=wm.transcribe(y[int(a*16000):int(b*16000)],language='hi',beam_size=5,condition_on_previous_text=False); h=' '.join(s.text.strip() for s in seg)
    S=norm(l); H=norm(h); hit=np.zeros(len(S),bool)
    for m in difflib.SequenceMatcher(None,S,H,autojunk=False).get_matching_blocks(): hit[m.a:m.a+m.size]=True
    print(i+1, round(float(hit.mean()),2), f'{int(a//60)}:{a%60:04.1f}', '|', h, flush=True)
print('FINALCHECKDONE')
