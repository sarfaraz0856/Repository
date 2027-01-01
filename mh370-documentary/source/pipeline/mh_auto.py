# Cut every section as soon as its 3D chunks exist. Usage: python3 mh_auto.py   (run from c/)
import os, re, time, subprocess, sys
src = open('mh_cut.py').read()
secs = [f'mh{i}' for i in range(17)]
need = {}
for s in secs:
    m = re.search(r"'%s': dict\(.*?shots=\[(.*?)\]" % s, src, re.S)
    need[s] = sorted({x for x in re.findall(r"\('(M[A-K]\d)'", m.group(1))})
ready = lambda s: all(os.path.exists(f'out/kq/{sh}_{c}.done') for sh in need[s] for c in ('000', '168', '336'))
todo = [s for s in secs if not os.path.exists(f'out/mhcut/{s}.json')]
t0 = time.time()
while todo and time.time() - t0 < 6600:
    r = [s for s in todo if ready(s)]
    if not r: time.sleep(60); continue
    s = r[0]; print('cut', s, flush=True)
    rc = subprocess.run(['nice', '-n', '5', 'python3', 'mh_cut.py', s]).returncode
    print('done', s, rc, flush=True)
    if rc: sys.exit(1)
    todo.remove(s)
print('LEFT', todo)
