# Pompeii dubs: per-language lines.json (start time of each Hindi line) and slots.json (time until the next line).
import json, re, sys
sys.path.insert(0, '.'); from pm_ar_lines import AR
C = '../c'; SECS = ['pm0', 'dub'] + [f'pm{i}' for i in range(1, 15)]
EN = json.load(open(f'{C}/pm_en.json'))
for lang, src in (('en', EN), ('ar', AR)):
    L = {}; SL = {}
    for s in SECS:
        inf = json.load(open(f'{C}/out/pmcut/{s}.json')); st = inf['starts']; LC = inf['LC']
        assert len(src[s]) == len(st), (lang, s, len(src[s]), len(st))
        txt = src[s] if lang == 'ar' else [re.sub(r'([.:]) (?=[A-Z])', r'\1 | ', x) for x in src[s]]
        L[s] = [[st[i], t] for i, t in enumerate(txt)]
        SL[s] = [(st[i + 1] if i + 1 < len(st) else LC - 0.8) - st[i] for i in range(len(st))]
    import os; os.makedirs(lang, exist_ok=True)
    json.dump(L, open(f'{lang}/lines.json', 'w'), ensure_ascii=False, indent=0); json.dump(SL, open(f'{lang}/slots.json', 'w'))
    print(lang, sum(len(v) for v in L.values()))
