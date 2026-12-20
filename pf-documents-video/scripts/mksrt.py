import json, re, sys
durs = json.load(open('/root/pf3/durs.json')); T = json.load(open('/root/pf3/durs.json.timing.json'))
hi = [l.strip() for l in open('/root/pf3/script.txt') if l.strip()]
en = [l.strip() for l in open('/root/pf3/script_en.txt') if l.strip()]
REP = [('पी-एफ़', 'PF'), ('ईपीएफओ', 'EPFO'), ('केवाईसी', 'KYC'), ('पीडीएफ़', 'PDF'), ('जेपीजी', 'JPG'), ('पीएनजी', 'PNG'), ('पी आई सेवन', 'Pi7'),
       ('फ़ॉर्म पंद्रह जी या पंद्रह एच', 'फ़ॉर्म 15G या 15H'), ('फ़ॉर्म पंद्रह जी', 'फ़ॉर्म 15G'), ('साढ़े तीन गुणा साढ़े चार सेंटीमीटर', '3.5 x 4.5 cm'),
       ('सौ से पाँच सौ किलोबाइट', '100-500 KB'), ('पाँच सौ किलोबाइट', '500 KB'), ('ढाई सौ किलोबाइट', '250 KB'), ('नौ सौ किलोबाइट', '900 KB'), ('सौ किलोबाइट', '100 KB'),
       ('एक मेगाबाइट', '1 MB'), ('दो मेगाबाइट', '2 MB'), ('तीन मेगाबाइट', '3 MB'), ('पंद्रह मेगाबाइट', '15 MB'), ('आई एफ़ एस सी', 'IFSC'), ('आईएफ़एससी', 'IFSC'), ('आधार डॉट पीडीएफ़', 'aadhaar.pdf')]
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
make([fix(x) for x in hi], 60, '/root/pf3/out/Subtitles_Hindi.srt'); make(en, 70, '/root/pf3/out/Subtitles_English.srt')
CH = [(0, 'Intro'), (3, 'PF mein documents kahan lagte hain'), (8, 'Document Size & Format table'), (15, 'Pi7 website (free, no login)'), (18, 'Passport size photo 3.5 x 4.5 cm'),
      (23, 'Photo ko 100 KB karna'), (26, 'Cheque / Aadhaar photo compress (300 KB)'), (31, 'Image to PDF (Aadhaar front + back)'), (35, 'Compress PDF (Form 15G 15 MB se 900 KB)'), (39, '4 zaroori tips'), (43, 'Outro')]
acc = [0]
for d in durs: acc.append(acc[-1] + d)
ch = '\n'.join(f'{int(acc[i] // 60)}:{int(acc[i] % 60):02d} {n}' for i, n in CH)
p = '/root/pf3/out/Title_Description_Tags.txt'; s = open(p).read().replace('{CHAPTERS}', ch).replace('{TAGS}', open('/root/pf3/out/tags.txt').read()); open(p, 'w').write(s); print(ch)
