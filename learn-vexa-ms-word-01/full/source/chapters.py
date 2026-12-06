import json
fx = json.load(open('sfx.json')); chips = fx['chips']
fmt = lambda t: f"{int(t // 60)}:{int(t % 60):02d}"
ch = [(0, 'Intro')] + [(max(0, c['t'] - 1), f"{c['num']:02d}. {c['title']}") for c in chips]
out = []
for i, (t, n) in enumerate(ch):
    if out and t - out[-1][0] < 10:  # YouTube needs >= 10s chapters: merge
        out[-1] = (out[-1][0], out[-1][1] + ' + ' + n.split('. ', 1)[-1]); continue
    out.append((t, n))
open('chapters.txt', 'w').write('\n'.join(f'{fmt(t)} {n}' for t, n in out) + '\n')
print(open('chapters.txt').read())
