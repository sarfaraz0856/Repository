# Compare the speech-recognition transcript of the final mix with the script, line by line. Usage: python3 mh_asrcmp.py KITDIR asr.json OUT.json
import sys, json, re, difflib, unicodedata
S = '/tmp/claude-0/s/574460277321/scratchpad'; K, A, OUT = sys.argv[1:4]
L = json.load(open(f'{S}/doc/lines.json')); T = json.load(open(f'{K}/timing.json')); asr = json.load(open(A))
def norm(s):
    s = unicodedata.normalize('NFC', s); s = re.sub(r'[\u093c\u0901\u0902\u0903\u094d]', '', s)        # nukta, nasal signs, halant
    s = s.translate(str.maketrans('ीूौैऊईआ', 'िुोेउइअ')); s = re.sub(r'[^\u0900-\u097f0-9a-zA-Z]', '', s); return s.lower()
txt = ''; pos = []
for a, b, t, lp, ns in asr:
    n = norm(t); pos.append((len(txt), a, b)); txt += n
R = []; off = 0.0
import os
for c in range(18):
    sec = f'mh{c}'; J = json.load(open(f'out/mhcut/{sec}.json'))
    for i, (t0, line) in enumerate(L[sec]):
        t = off + J['starts'][i]; d = J['dur'][i]; n = norm(line.replace('|', ''))
        win = ''.join(norm(x[2]) for x in asr if x[1] > t - 1.5 and x[0] < t + d + 1.5)
        m = difflib.SequenceMatcher(None, n, win, autojunk=False); cov = sum(b.size for b in m.get_matching_blocks()) / max(1, len(n))
        R.append(dict(sec=sec, line=i, t=round(t, 1), cov=round(cov, 2), heard=bool(win)))
    off += J['LC']
json.dump(R, open(OUT, 'w'))
import statistics as st
print('lines', len(R), 'heard', sum(r['heard'] for r in R), 'median cov', st.median(r['cov'] for r in R), 'below 0.5:', [(r['sec'], r['line'], r['cov']) for r in R if r['cov'] < 0.5])
