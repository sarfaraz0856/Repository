# MH370: script markdown -> doc/lines.json sections mh0..mh16
import re, json, sys
S = '/tmp/claude-0/s/574460277321/scratchpad'
md = open(sys.argv[1]).read().split('\n---\n')[1]
secs = {}; key = None; n = 0
for ln in md.split('\n'):
    if ln.startswith('## '):
        if 'Cold open' in ln: key = 'mh0'
        elif 'Language demo' in ln: key = 'kdub'
        else: n += 1; key = f'mh{n}'
        secs[key] = []
    elif key and re.match(r'^\d+\. ', ln): secs[key].append(re.sub(r'^\d+\. ', '', ln).strip())
L = json.load(open(f'{S}/doc/lines.json'))
for k, v in secs.items(): L[k] = [[0, t] for t in v]
json.dump(L, open(f'{S}/doc/lines.json', 'w'), ensure_ascii=False, indent=0)
print({k: len(v) for k, v in secs.items()}, sum(len(v) for v in secs.values()))
