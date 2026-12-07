# Hindenburg dub: English lines placed at the Hindi lines' start times in each chapter; slot = time until the next line.
import json, re, shutil
C = '../chernobyl'; E = json.load(open(f'{C}/hd_en.json'))
L = json.load(open('lines.json')); SL = json.load(open('slots.json'))
shutil.copy('lines.json', 'lines.json.bak_hd'); shutil.copy('slots.json', 'slots.json.bak_hd')
for k in range(15):
    s = f'hd{k}'; info = json.load(open(f'{C}/out/hdcut/{s}.json')); st = info['starts']; LC = info['LC']
    assert len(st) == len(E[s]), (s, len(st), len(E[s]))
    L[s] = [[round(st[i], 3), re.sub(r'([.?!]) (?=[A-Z0-9"])', r'\1 | ', E[s][i])] for i in range(len(st))]
    SL[s] = [round((st[i + 1] if i + 1 < len(st) else LC - 1.2) - st[i], 3) for i in range(len(st))]
json.dump(L, open('lines.json', 'w'), ensure_ascii=False); json.dump(SL, open('slots.json', 'w'))
print('ok', sum(len(SL[f'hd{k}']) for k in range(15)))
