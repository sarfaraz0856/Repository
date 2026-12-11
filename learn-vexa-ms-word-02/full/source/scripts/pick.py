# choose best take per beat from QC jsons (qcA.json, qcB.json, qcR*.json); write final_sel.json + report failures
import json, glob, os, sys
sys.path.insert(0, '..'); import numpy as np, librosa
from det2 import detect
beats = [b['id'] for b in json.load(open('beats.json'))]
pool = {}
for f in sorted(glob.glob('qc*.json')):
    for k, r in json.load(open(f)).items(): pool.setdefault(k, []).append(r)
def ok(r): return r['sim'] >= 0.89 and r['match'] >= 0.8 and 0.6 < r['durr'] < 1.6
burst_cache = json.load(open('bursts.json')) if os.path.exists('bursts.json') else {}
def nb(r):
    if r['f'] not in burst_cache: burst_cache[r['f']] = detect(librosa.load(r['f'], sr=16000)[0])
    return len(burst_cache[r['f']])
sel, bad = {}, []
for k in beats:
    rs = pool.get(k, [])
    if not rs: bad.append((k, 'missing')); continue
    best = max(rs, key=lambda r: (ok(r), -nb(r) if ok(r) else 0, r['match'] + 0.5 * r['sim']))
    sel[k] = best['f']
    if not ok(best) or nb(best): bad.append((k, f"sim={best['sim']} match={best['match']} durr={best['durr']} bursts={nb(best)}"))
ov = json.load(open('overrides.json')) if os.path.exists('overrides.json') else {}
for k, f in ov.items(): sel[k] = f; bad = [x for x in bad if x[0] != k]
json.dump(burst_cache, open('bursts.json', 'w'))
json.dump(sel, open('final_sel.json', 'w'), indent=0)
print('selected', len(sel), 'flagged', len(bad))
for k, why in bad: print(' ', k, why)
