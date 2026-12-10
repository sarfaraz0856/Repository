"""Upload-ready subtitles for the PAN status video from the raw SRTs that assemble.py writes (one long cue per spoken line):
 - Hindi: spoken-out forms are written the way they should be read on screen (SMS, PTNPAN, 15, 57575, UTI, e-PAN ...)
 - long cues are split into short ones (max 2 lines), time shared by length
   python make_srt.py <raw.srt> <out.srt> hi|en"""
import re, sys
src, out, lang = sys.argv[1:4]
HI = [("नो स्टेटस ऑफ पैन एप्लीकेशन", "Know Status Of PAN Application"), ("पैन न्यू या चेंज रिक्वेस्ट", "PAN - New / Change Request"),
      ("पी टी एन पैन", "PTNPAN"), ("एस एम एस", "SMS"), ("फाइव सेवन फाइव सेवन फाइव", "57575"), ("यू टी आई", "UTI"), ("ई पैन", "e-PAN"),
      ("पंद्रह डिजिट", "15 डिजिट"), ("तीन दिन", "3 दिन"), ("दो हफ्ते", "2 हफ्ते"), ("प्रोटियन", "Protean"), ("पैन", "PAN")]
LINE = 46 if lang == 'hi' else 42            # characters per subtitle line
def ts(x): h = int(x // 3600); m = int(x % 3600 // 60); s = x % 60; return f"{h:02d}:{m:02d}:{int(s):02d},{int(round((s - int(s)) * 1000)):03d}".replace(',1000', ',999')
def sec(t): h, m, s = t.replace(',', '.').split(':'); return int(h) * 3600 + int(m) * 60 + float(s)
def parts(text):                              # split at clause ends, then at spaces, into pieces that fit two lines
    cl = [c.strip() for c in re.split(r'(?<=[,।?!.])\s+', text) if c.strip()]; res = []; cur = ''
    for c in cl:
        if cur and len(cur) + 1 + len(c) > 2 * LINE: res.append(cur); cur = c
        else: cur = (cur + ' ' + c).strip()
    if cur: res.append(cur)
    fin = []
    for r in res:
        while len(r) > 2 * LINE:
            k = r.rfind(' ', 0, 2 * LINE); fin.append(r[:k]); r = r[k + 1:]
        fin.append(r)
    i = 0
    while i < len(fin) and len(fin) > 1:      # no tiny cues: join a short piece to its neighbour
        j = i + 1 if i + 1 < len(fin) else i - 1
        if len(fin[i]) < 24 and len(fin[i]) + 1 + len(fin[j]) <= 2 * LINE + 14:
            lo, hi = min(i, j), max(i, j); fin[lo:hi + 1] = [fin[lo] + ' ' + fin[hi]]; i = 0
        else: i += 1
    return fin
def wrap(s):
    if len(s) <= LINE: return s
    mid = len(s) / 2; sp = [i for i, ch in enumerate(s) if ch == ' ']; k = min(sp, key=lambda i: abs(i - mid)); return s[:k] + '\n' + s[k + 1:]
cues = []
for blk in re.split(r'\n\s*\n', open(src, encoding='utf-8').read().strip()):
    ln = blk.strip().split('\n'); a, b = [sec(x.strip()) for x in ln[1].split('-->')]; t = ' '.join(ln[2:]).strip()
    if lang == 'hi':
        for x, y in HI: t = t.replace(x, y)
    ps = parts(t); tot = sum(len(p) for p in ps); x = a
    for p in ps:
        d = (b - a) * len(p) / tot; cues.append((x, x + d - 0.04, wrap(p))); x += d
open(out, 'w', encoding='utf-8').write(''.join(f"{i}\n{ts(a)} --> {ts(b)}\n{t}\n\n" for i, (a, b, t) in enumerate(cues, 1)))
print(out.split('/')[-1], len(cues), 'cues; longest line', max(len(l) for _, _, t in cues for l in t.split('\n')))
