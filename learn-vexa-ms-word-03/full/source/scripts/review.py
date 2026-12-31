# list chunk takes: expected vs ASR, words outside expected, edge islands
import json, re, sys, difflib
man=json.load(open('chunks.json')); a=json.load(open('asr_chunks.json'))
only_bad = '-b' in sys.argv
for i,v in man.items():
    for k,exp in enumerate(v):
        for s in ('S1','S2','S3','S4','S5'):
            key=f'{s}/{i}_c{k}'
            if key not in a: continue
            r=a[key]; nexp=len(exp)/14.5; flag=''
            if r['dur'] > nexp*1.7+0.8: flag+=' LONG'
            if r['match']<0.8: flag+=' LOW'
            if only_bad and not flag: continue
            print(f"{key:12s} {r['match']:.2f} {r['dur']:4.1f}s{flag}\n   E: {exp}\n   A: {r['asr']}")
