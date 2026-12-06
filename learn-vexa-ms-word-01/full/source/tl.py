# Build timeline: beat start times from wav durations (or estimates), plus pads.
import json, os, glob, soundfile as sf
D = os.path.dirname(os.path.abspath(__file__))
beats = json.load(open(f'{D}/beats.json'))
pads = json.load(open(f'{D}/pads.json')) if os.path.exists(f'{D}/pads.json') else {}
wav = {}
for ids in sorted(glob.glob(f'{D}/batches/b*.ids')):
    b = os.path.basename(ids)[:-4]
    for i, bid in enumerate(open(ids).read().split()):
        p = f'{D}/final/{bid}.wav'
        if not os.path.exists(p): p = f'{D}/out_{b}/line_{i+1:03d}.wav'
        wav[bid] = p
for k in range(3):
    wav[f'h{k+1}'] = f'{D}/../voice/voice_out/line_{k+1:03d}.wav'
# section starts get extra breathing room
SEC = set('w1 u1 o1 s1 b1 t1 i1 tb1 q1 r1 hm1 f1 bi1 fc1 al1 bu1 sp1 cc1 ur1 fp1 in1 ta1 pi1 pl1 mg1 or1 sz1 de1 pb1 hf1 pn1 fr1 sg1 wc1 sv1 ff1 pr1 ks1 pp1 rc1'.split())
t = 0.6; out = {}; est = 0
for b in beats:
    bid = b['id']; p = wav.get(bid) or f'{D}/final/{bid}.wav'
    if p and os.path.exists(p):
        d = sf.info(p).duration; real = True
    else:
        d = len(b['hi']) / 15.5; real = False; est += 1
    pre = pads.get(bid + '<', 0) + (0.9 if bid in SEC else 0)
    t += pre
    out[bid] = {'s': round(t, 3), 'd': round(d, 3), 'wav': p if real else None}
    t += d + 0.35 + pads.get(bid, 0)
total = t + 1.0
json.dump({'beats': out, 'total': round(total, 2)}, open(f'{D}/timeline.json', 'w'), indent=0)
print(f'total {total/60:.2f} min, estimated beats {est}')
