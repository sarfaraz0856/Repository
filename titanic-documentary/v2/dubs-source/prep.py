# Titanic v2 dubs: start time of each Hindi line (same rule as c/tt_cut.py build()) -> per-language lines.json + slots.json.
import json, re, sys, os
from scipy.io import wavfile
sys.path.insert(0, '../tt'); from tt_ar import AR
DOC = '../doc'; SECS = ['tt0', 'tdub'] + [f'tt{i}' for i in range(1, 18)]
H = json.load(open(f'{DOC}/lines.json'))
TIM = {}
for s in SECS:
    n = len(H[s]); dur = [len(wavfile.read(f'{DOC}/G_{s}_{i}.wav')[1]) / 48000 for i in range(n)]
    if s == 'tdub': st = [0.45, 4.6, 6.35, 8.05]; LC = 12.65
    else:
        T0 = 1.2 if s == 'tt0' else 4.0; st = []; x = T0
        for d in dur: st.append(round(x, 3)); x += d + 1.1
        LC = round(st[-1] + dur[-1] + (6.0 if s == 'tt17' else 2.2), 2)
        if s == 'tt0': LC = max(LC, st[-1] + dur[-1] + 3.4)
    TIM[s] = dict(starts=st, LC=LC, dur=dur)
json.dump(TIM, open('timing.json', 'w'))
print('total min', round(sum(v['LC'] for v in TIM.values()) / 60, 2))
SRC = {'en': json.load(open('../tt/tt_en.json')), 'ar': AR, 'es': json.load(open('../tt/tt_es.json')), 'ta': json.load(open('../tt/tt_ta.json'))}
for lang, src in SRC.items():
    L = {}; SL = {}
    for s in SECS:
        st = TIM[s]['starts']; LC = TIM[s]['LC']
        assert len(src[s]) == len(st), (lang, s, len(src[s]), len(st))
        txt = [re.sub(r'([.:]) (?=[A-Z])', r'\1 | ', x) for x in src[s]] if lang == 'en' else src[s]
        L[s] = [[st[i], t] for i, t in enumerate(txt)]
        SL[s] = [(st[i + 1] if i + 1 < len(st) else LC - 0.8) - st[i] for i in range(len(st))]
    os.makedirs(lang, exist_ok=True)
    json.dump(L, open(f'{lang}/lines.json', 'w'), ensure_ascii=False, indent=0); json.dump(SL, open(f'{lang}/slots.json', 'w'))
    print(lang, sum(len(v) for v in L.values()))
