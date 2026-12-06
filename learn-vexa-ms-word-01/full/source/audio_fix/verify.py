import json,sys,re,difflib,numpy as np,librosa,torch
torch.set_num_threads(4)
from faster_whisper import WhisperModel
D='/tmp/claude-0/s/806278690135/scratchpad'
TL=json.load(open(f'{D}/full/timeline.json')); B={x['id']:x['hi'] for x in json.load(open(f'{D}/full/beats.json'))}
wm=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4)
n=lambda s: re.sub(r'[\s,.।?!:;\-"\'“”‘’()]+','',s).replace('़','')
for k in sys.argv[1:]:
    r=[]
    for p in [TL['beats'][k]['wav'],f'{D}/full/fixed/{k}.wav']:
        segs,_=wm.transcribe(librosa.load(p,sr=16000)[0],language='hi',beam_size=5)
        t=' '.join(s.text.strip() for s in segs); r.append((round(difflib.SequenceMatcher(None,n(B[k]),n(t)).ratio(),2),t))
    print(k,r[0][0],'->',r[1][0],'|',r[1][1],flush=True)
