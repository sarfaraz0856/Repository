# EP02 timeline: beat starts from final/<id>.wav durations (or estimates) plus pads.
import json, os, soundfile as sf
D = os.path.dirname(os.path.abspath(__file__))
beats = json.load(open(f'{D}/beats.json'))
pads = json.load(open(f'{D}/pads.json')) if os.path.exists(f'{D}/pads.json') else {}
SEC = set('w1 st1 t1 ps1 nm1 hl1 co1 ed1 td1 sk1 tr1 pd1 dc1 fh1 ph1 fc1 sv1 tp1 rc1'.split())
t = 0.6; out = {}; est = 0
for b in beats:
    bid = b['id']; p = f'{D}/final/{bid}.wav'
    if os.path.exists(p): d = sf.info(p).duration; real = True
    else: d = len(b['hi']) / 15.5; real = False; est += 1
    t += pads.get(bid + '<', 0) + (0.9 if bid in SEC else 0)
    out[bid] = {'s': round(t, 3), 'd': round(d, 3), 'wav': p if real else None}
    t += d + 0.35 + pads.get(bid, 0)
total = t + 1.0
json.dump({'beats': out, 'total': round(total, 2)}, open(f'{D}/timeline.json', 'w'), indent=0)
print(f'total {total/60:.2f} min, estimated beats {est}')
