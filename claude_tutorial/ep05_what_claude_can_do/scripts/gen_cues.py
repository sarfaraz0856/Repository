"""Build the SFX cue file for the light edit from the timings + scene HTML:
scene whooshes, a soft pop for every card/node/chip entrance, a tick for each highlight, outro shimmer/ding.
Usage: python3 gen_cues.py timings.json scenes.html out_cues.json"""
import json, re, sys
T = json.load(open(sys.argv[1])); H = open(sys.argv[2], encoding='utf-8').read()
PH = {p['id']: p for p in T['timings']}
def at(id_, off):
    p = PH.get(id_)
    if not p: return None
    sc = (p['end'] - p['start']) / p['orig_dur'] if p.get('orig_dur') else 1
    return p['start'] + off * sc
pops, chips, ticks = [], [], []
for m in re.finditer(r'<(?:div|span)[^>]*class="([^"]*)"[^>]*>', H):
    tag = m.group(0); cls = m.group(1)
    a = re.search(r'data-at="([^"]+)"', tag); off = re.search(r'data-off="([^"]+)"', tag)
    if a:
        try: t = at(a.group(1), float(off.group(1)) if off else 0)
        except ValueError: t = None   # offset computed in JS (demo edit)
        if t is not None:
            if 'card' in cls or 'node' in cls or 'ask' in cls or re.search(r'\bli\b', cls): pops.append(round(t, 3))
            elif 'chip' in cls or 'arrow' in cls or 'file' in cls: chips.append(round(t, 3))
    ac = re.search(r'data-act="([^"]+)"', tag)
    if ac and ac.group(1).split(',')[0] in PH: ticks.append(round(PH[ac.group(1).split(',')[0]]['start'], 3))
sc = T['scenes']
tools = next((s for s in sc if s['id'] == 'tools'), None)
term = [tools['start'] - 0.02, tools['end'] - 0.03] if tools else [T['total'] + 10, T['total'] + 11]
cues = {"duration": T['total'], "terminal": term,
        "whooshes": [round(s['start'] - 0.45, 3) for s in sc[1:]],
        "clicks": [], "pops": sorted(set(pops)), "chips": sorted(set(chips)), "ticks": sorted(set(ticks)),
        "end_shimmer": sc[-1]['start'], "ding": at('o2', 6.6) + 0.6 if 'o2' in PH else T['total'] + 10}
if 'outro' not in [s['id'] for s in sc]: cues['end_shimmer'] = T['total'] + 10
json.dump(cues, open(sys.argv[3], 'w'), indent=1)
print({k: (len(v) if isinstance(v, list) else v) for k, v in cues.items()})
