import os, re, sys
sys.argv = ['x']; src = open('tt_cut.py').read().split('def shot_file')[0]
ns = {}; exec(src.split("S = '")[0] + "S='/x'\n" + src[src.index('DURS ='):], ns)
D, C = ns['DURS'], ns['C']
ok = lambda k: k.startswith('INFO_') or all(os.path.exists(f'out/tq/{k}_{a:03d}.done') for a in range(0, int(D[k] * 24), 168))
for s, c in C.items():
    st = 'cut' if os.path.exists(f'out/ttcut/{s}.mp4') else ('READY' if all(ok(x[0]) for x in c['shots']) else 'wait:' + ','.join(x[0] for x in c['shots'] if not ok(x[0])))
    print(s, st)
