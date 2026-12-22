import json, re, sys
durs = json.load(open('/root/pf4/durs.json')); T = json.load(open('/root/pf4/durs.json.timing.json'))
hi = [l.strip() for l in open('/root/pf4/script.txt') if l.strip()]
en = [l.strip() for l in open('/root/pf4/script_en.txt') if l.strip()]
REP = [('पी-एफ़', 'PF'), ('टीडीएस', 'TDS'), ('ईपीएफओ', 'EPFO'), ('केवाईसी', 'KYC'), ('पीडीएफ़', 'PDF'), ('फ़ॉर्म पंद्रह जी', 'फ़ॉर्म 15G'), ('फ़ॉर्म एक सौ इक्कीस', 'फ़ॉर्म 121'), ('दस परसेंट', '10%'),
       ('एक अप्रैल दो हज़ार छब्बीस', '1 अप्रैल 2026'), ('अप्रैल दो हज़ार छब्बीस', 'अप्रैल 2026'), ('मार्च दो हज़ार सत्ताईस', 'मार्च 2027'), ('दो हज़ार छब्बीस, सत्ताईस', '2026-27'),
       ('पचास हज़ार रुपये', '50,000 रुपये'), ('पचास हज़ार', '50,000'), ('पाँच साल', '5 साल'), ('साठ साल', '60 साल'), ('चार लाख रुपये', '4 लाख रुपये'), ('एक लाख अस्सी हज़ार', '1,80,000'), ('तीन लाख अस्सी हज़ार', '3,80,000'),
       ('एक मेगाबाइट', '1 MB'), ('प्लस नाइंटी वन', '+91'), ('एफ़डी', 'FD'), ('पाँच ए', '5(a)'), ('नॉट फ़ाइल्ड', 'Not Filed'), ('ईमेल आईडी', 'ईमेल ID'), ('पार्ट ए', 'Part A'), ('पार्ट बी', 'Part B')]
def fix(s):
    for a, b in REP: s = s.replace(a, b)
    return s
def chunks(s, mx):
    parts = re.split(r'(?<=[,।.?!])\s+', s); out = []; cur = ''
    for p in parts:
        if cur and len(cur) + 1 + len(p) > mx: out.append(cur); cur = p
        else: cur = (cur + ' ' + p).strip()
    if cur: out.append(cur)
    res = []
    for c in out:   # hard split overlong chunks at a space near the middle
        while len(c) > mx * 1.6:
            k = c.rfind(' ', 0, len(c) // 2 + 8); res.append(c[:k]); c = c[k + 1:]
        res.append(c)
    return res
def ts(t): h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60; return f'{h:02d}:{m:02d}:{int(s):02d},{int(round((s - int(s)) * 1000)) % 1000:03d}'
def wrap(c, mx=42):
    if len(c) <= mx: return c
    k = c.rfind(' ', 0, len(c) // 2 + 6); return c[:k] + '\n' + c[k + 1:]
def make(lines, mx, path):
    n = 1; o = []
    for i, l in enumerate(lines):
        a = T['starts'][i]; L = T['lens'][i]; cs = chunks(l, mx); tot = sum(len(c) for c in cs); t = a
        for j, c in enumerate(cs):
            d = L * len(c) / tot; e = t + d + (0.15 if j == len(cs) - 1 else 0)
            o.append(f'{n}\n{ts(t)} --> {ts(e - 0.02)}\n{wrap(c)}\n'); n += 1; t += d
    open(path, 'w', encoding='utf-8').write('\n'.join(o)); print(path, n - 1, 'cues')
make([fix(x) for x in hi], 60, '/root/pf4/out/Subtitles_Hindi.srt'); make(en, 70, '/root/pf4/out/Subtitles_English.srt')
CH = [(0, 'Intro: Form 15G ki jagah Form 121'), (3, 'PF par TDS kab katta hai'), (7, 'Form 121 kaun bhar sakta hai (3 shartein)'), (12, 'Form download, Part A / Part B'), (15, 'Part A: Naam, Pata, PAN, Tax Year (1-8)'),
      (22, 'Income details (9-14)'), (29, 'Declaration, Date, Signature'), (32, 'Form jama kaise karein (PDF upload)'), (35, '4 zaroori baatein'), (40, 'Outro')]
acc = [0]
for d in durs: acc.append(acc[-1] + d)
ch = '\n'.join(f'{int(acc[i] // 60)}:{int(acc[i] % 60):02d} {n}' for i, n in CH)
s = open('/root/pf4/kit_template.txt').read().replace('{CHAPTERS}', ch).replace('{TAGS}', open('/root/pf4/tags.txt').read().strip()); open('/root/pf4/out/Title_Description_Tags.txt', 'w').write(s); print(ch)
