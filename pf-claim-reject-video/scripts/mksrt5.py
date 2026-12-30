import json, re, sys
durs = json.load(open('/root/pf5/durs.json')); T = json.load(open('/root/pf5/durs.json.timing.json'))
hi = [l.strip() for l in open('/root/pf5/script.txt') if l.strip()]
en = [l.strip() for l in open('/root/pf5/script_en.txt') if l.strip()]
REP = [('पी-एफ़', 'PF'), ('ईपीएफओ', 'EPFO'), ('ईपीएफ़', 'EPF'), ('केवाईसी', 'KYC'), ('आईएफ़एससी', 'IFSC'), ('यूएएन', 'UAN'), ('फ़ॉर्म इकतीस', 'फ़ॉर्म 31'), ('फ़ॉर्म उन्नीस', 'फ़ॉर्म 19'), ('फ़ॉर्म दस सी', 'फ़ॉर्म 10C'),
       ('फ़ॉर्म एक सौ इक्कीस', 'फ़ॉर्म 121'), ('साल दो हज़ार छब्बीस', 'साल 2026'), ('दो महीने', '2 महीने'), ('दस सबसे आम', '10 सबसे आम'), ('हर पाँच में से', 'हर 5 में से'), ('ये पाँच चीज़ें', 'ये 5 चीज़ें'),
       ('कारण नंबर एक', 'कारण नंबर 1'), ('कारण नंबर दो', 'कारण नंबर 2'), ('कारण नंबर तीन', 'कारण नंबर 3'), ('कारण नंबर चार', 'कारण नंबर 4'), ('कारण नंबर पाँच', 'कारण नंबर 5'), ('कारण नंबर छह', 'कारण नंबर 6'),
       ('कारण नंबर सात', 'कारण नंबर 7'), ('कारण नंबर आठ', 'कारण नंबर 8'), ('कारण नंबर नौ', 'कारण नंबर 9'), ('कारण नंबर दस', 'कारण नंबर 10')]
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
make([fix(x) for x in hi], 60, '/root/pf5/out/Subtitles_Hindi.srt'); make(en, 70, '/root/pf5/out/Subtitles_English.srt')
CH = [(0, 'Intro: har 5 mein se 1 claim reject'), (3, 'Reject hone ka kaaran kahan dekhein'), (6, 'Kaaran 1: Naam / Janm-tareekh mismatch'), (9, 'Kaaran 2: KYC adhoori'), (11, 'Kaaran 3: Bank account ki galti'),
      (13, 'Kaaran 4: Date of Exit update nahi'), (16, 'Kaaran 5: Service Overlap'), (18, 'Kaaran 6: Purana PF transfer nahi / 2 UAN'), (20, 'Kaaran 7: Galat form (31 / 19 / 10C)'), (22, 'Kaaran 8: Abhi eligible nahi'),
      (24, 'Kaaran 9: Galat ya dhundhle documents'), (26, 'Kaaran 10: Pichhla claim process mein'), (28, 'Do baatein aur'), (30, 'Reject ke baad kya karein'), (34, 'Claim se pehle 5-point checklist'), (37, 'Outro')]
acc = [0]
for d in durs: acc.append(acc[-1] + d)
ch = '\n'.join(f'{int(acc[i] // 60)}:{int(acc[i] % 60):02d} {n}' for i, n in CH)
s = open('/root/pf5/kit_template.txt').read().replace('{CHAPTERS}', ch).replace('{TAGS}', open('/root/pf5/tags.txt').read().strip()); open('/root/pf5/out/Title_Description_Tags.txt', 'w').write(s); print(ch)
