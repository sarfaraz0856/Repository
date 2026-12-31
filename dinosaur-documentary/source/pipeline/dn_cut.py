# Dinosaurs: cut one chapter (or the cold open) from the rendered shots, place the narration, add the chapter card
# and captions, synthesise the score, mix and encode. Usage: python3 dn_cut.py dn3 [dn4 ...]
# Output: out/dncut/<sec>.mp4 (1080p, -15 LUFS) and out/dncut/<sec>.json (timing, used for the subtitles).
import sys, os, json, glob, subprocess
import numpy as np
from PIL import Image, ImageFilter
from scipy.io import wavfile
sys.path.insert(0, os.getcwd())
from titles2 import layer
S = '/tmp/claude-0/s/574460277321/scratchpad'; DOC = f'{S}/doc'
OUT = 'out/dncut'; os.makedirs(OUT, exist_ok=True)
SB, MD, RG = 'InterDisplay-SemiBold.otf', 'InterDisplay-Medium.otf', 'InterDisplay-Regular.otf'; XB = 'InterDisplay-ExtraBold.otf'
Z = 'DA1 DA2 DA3 DA4 DA5 DA6 DB1 DB2 DB3 DC1 DC2 DC3 DD1 DD2 DD3 DD4 DE1 DE2 DE3 DE4 DE5 DF1 DF2 DF3 DG1 DG2 DG3 DH1 DH2 DH3 DH4 DI1 DI2 DI3 DI4 DJ1 DJ2 DJ3 DK1 DK2 DK3 DK4 DM1 DM2 DM3 DN1 DN2 DN3'.split()
DURS = dict({k: 16 for k in Z}, INFO_size=12, INFO_crater=12, INFO_chain=12, INFO_layer=12, INFO_deccan=12, INFO_timeline=12)
GRADE = {'DD1': "curves=all='0/0 0.1/0.22 0.4/0.62 1/1'", 'DF3': "curves=all='0/0 0.15/0.2 0.4/0.62 1/1',eq=saturation=1.25"}   # lift two dark shots in the cut
C = {
 'dn0': dict(card=None, shots=[('DA3', 2, 15.5), ('DD4', 4, 15), ('DE1', 4.5, 13), ('DE3', 0, 15.3)],
             caps=[('66 MILLION YEARS AGO', '', 0), ('AN ASTEROID BIGGER THAN EVEREST', '', 4), ('3 OUT OF 4 SPECIES LOST', '', 7)], mood='tense', amb=['birds', 'wind'], ev=[('riser', 'DE1', 6, 9), ('boom', 'DE3', 2.2, 1.0), ('quake', 'DE3', 4, 9)], t0=1.2, title='DINOSAURS', sub='THE LAST DAY · 66 MILLION YEARS AGO', scope=True),
 'dn1': dict(card=('CHAPTER 1', 'THE WORLD OF THE DINOSAURS'), shots=[('DA1', 0, 16), ('DB1', 0, 16), ('DA2', 0, 16)],
             caps=[('CRETACEOUS PERIOD', '145 – 66 MILLION YEARS AGO', 1), ('A WARMER EARTH', '', 2), ('NO ICE AT THE POLES', '', 3)], mood='calm', amb=['birds', 'wind']),
 'dn2': dict(card=('CHAPTER 2', 'KINGS OF THE EARTH'), shots=[('DA2', 4, 14), ('DA6', 0, 10), ('DA3', 0, 16), ('DA4', 0, 7), ('DA2', 0, 4.5), ('DA6', 7, 16), ('DA5', 4, 11)],
             caps=[('230 MILLION YEARS AGO', 'THE FIRST DINOSAURS', 0), ('T. REX', '12 M · 8 TONNES', 3), ('TRICERATOPS', '', 6), ('SOME HAD FEATHERS', '', 8)], mood='calm', amb=['birds', 'wind'], ev=[('boom', 'DA5', 6, 0.3)]),
 'dn3': dict(card=('CHAPTER 3', 'SKY AND SEA'), shots=[('DB1', 0, 14), ('DB1', 1, 16), ('DB2', 0, 9.5), ('DB3', 0, 9.5), ('DB2', 8, 16)],
             caps=[('PTEROSAURS', 'FLYING REPTILES · NOT DINOSAURS', 2), ('QUETZALCOATLUS', '10 M WINGSPAN', 3), ('MOSASAURS', '', 5), ('AMMONITES', '', 7)], mood='calm', amb=['sea', 'wind']),
 'dn4': dict(card=('CHAPTER 4', 'INDIA AT THAT TIME'), shots=[('DA1', 0, 16), ('DC2', 0, 16), ('DC2', 8, 16), ('DC1', 0, 15)],
             caps=[('INDIA: AN ISLAND', '', 1), ('NO HIMALAYA YET', '', 3), ('RAJASAURUS', 'GUJARAT', 5), ('THOUSANDS OF EGGS', 'BALASINOR · GUJARAT', 7)], mood='calm', amb=['wind', 'birds'], ev=[('quake', 'DC1', 0, 16)]),
 'dn5': dict(card=('CHAPTER 5', 'THE ROCK FROM SPACE'), shots=[('DD1', 0, 16), ('DD2', 0, 16), ('INFO_size', 0, 12), ('DD3', 0, 13.4)],
             caps=[('ASTEROID', 'A LEFTOVER FROM THE BIRTH OF THE PLANETS', 2), ('20 KM PER SECOND', '', 8)], mood='tense', amb=['night'], ev=[('riser', 'DD3', 4, 11)]),
 'dn6': dict(card=('CHAPTER 6', 'THE IMPACT'), shots=[('DD4', 4, 16), ('DE1', 2, 13), ('DE2', 0, 16), ('DE3', 0, 16)],
             caps=[('YUCATÁN · MEXICO', 'A SHALLOW SEA', 0), ('ENERGY: BILLIONS OF ATOMIC BOMBS', '', 6)], mood='dark', amb=['wind'],
             ev=[('riser', 'DE1', 4, 8), ('boom', 'DE1', 12.2, 0.8), ('boom', 'DE2', 5, 1.0), ('boom', 'DE3', 2.2, 1.0), ('quake', 'DE3', 4, 11)]),
 'dn7': dict(card=('CHAPTER 7', 'HOW THE CRATER FORMED'), shots=[('DE4', 0, 16), ('INFO_crater', 0, 12), ('DE4', 4, 16), ('DE5', 0, 16)],
             caps=[('30 KM DEEP IN SECONDS', '', 2), ('A MOUNTAIN HIGHER THAN THE HIMALAYA', '', 5), ('CHICXULUB CRATER', '180 KM WIDE', 9)], mood='tense', amb=['wind'], ev=[('quake', 'DE4', 0, 14)]),
 'dn8': dict(card=('CHAPTER 8', 'THE FIRST HOUR'), shots=[('DF1', 0, 16), ('DF2', 0, 16), ('DF3', 0, 16)],
             caps=[('HEAT', '', 1), ('EARTHQUAKE', 'MAGNITUDE 10+', 3), ('WIND: 1,000+ KM/H', '', 8)], mood='dark', amb=['wind'], ev=[('quake', 'DF2', 2, 13), ('boom', 'DF3', 6, 0.7), ('riser', 'DF3', 0, 6)]),
 'dn9': dict(card=('CHAPTER 9', 'THE GIANT WAVES'), shots=[('DG1', 0, 16), ('DG2', 0, 12), ('DG3', 0, 16), ('DG3', 5, 16)],
             caps=[('MEGA-TSUNAMI', 'OVER 1 KM HIGH AT FIRST', 2), ('TANIS · NORTH DAKOTA', '3,000 KM FROM THE CRATER', 6), ('GLASS BEADS IN THE GILLS', '', 8)], mood='dark', amb=['sea', 'wind'], ev=[('wave', 'DG1', 0, 16), ('wave', 'DG2', 4, 12), ('spray', 'DG3', 0, 16)]),
 'dn10': dict(card=('CHAPTER 10', 'THE RAIN OF FIRE'), shots=[('DE2', 6, 16), ('DH3', 0, 8), ('DH1', 0, 16), ('DH2', 0, 16), ('DH4', 0, 14)],
             caps=[('ROCK THROWN INTO SPACE', '', 0), ('BILLIONS OF SHOOTING STARS', '', 3), ('THE GROUND: HOT AS AN OVEN', '', 5), ('SOOT IN THE ROCKS WORLDWIDE', '', 7)], mood='dark', amb=['wind'], ev=[('riser', 'DH1', 2, 12), ('quake', 'DH2', 0, 16)]),
 'dn11': dict(card=('CHAPTER 11', 'THE LONG NIGHT'), shots=[('DI1', 0, 10), ('DI2', 0, 16), ('DI1', 6, 16), ('DI3', 0, 8), ('INFO_chain', 0, 12), ('DI4', 0, 10.5)],
             caps=[('SULPHUR · DUST · SOOT', '', 3), ('NO SUNLIGHT FOR MONTHS', '', 5), ('FREEZING COLD', '', 7), ('THE FOOD CHAIN BREAKS', 'ON LAND AND IN THE SEA', 12)], mood='dark', amb=['wind', 'night']),
 'dn12': dict(card=('CHAPTER 12', 'WHO DIED, WHO SURVIVED'), shots=[('DI4', 2, 16), ('DI1', 2, 10), ('DI3', 8, 13), ('DH4', 2, 16), ('DJ1', 0, 7), ('DJ2', 0, 10.5)],
             caps=[('75% OF SPECIES LOST', '', 0), ('NOTHING OVER 25 KG SURVIVED ON LAND', '', 1), ('SMALL · HIDDEN · NOT FUSSY', 'THE SURVIVORS', 6), ('CROCODILES · TURTLES · SMALL MAMMALS', '', 9)], mood='tense', amb=['wind']),
 'dn13': dict(card=('CHAPTER 13', 'A THIN LAYER'), shots=[('DJ3', 0, 11), ('DK1', 0, 16), ('DK2', 0, 12), ('DK1', 7, 16), ('INFO_layer', 0, 12), ('DK2', 8, 14), ('DD2', 2, 10.3)],
             caps=[('GUBBIO · ITALY', 'WALTER ALVAREZ · 1970s', 3), ('A LAYER ONLY 1 CM THICK', '', 5), ('LUIS ALVAREZ', 'NOBEL PRIZE-WINNING PHYSICIST', 7), ('IRIDIUM: 30× NORMAL', '', 10), ('1980', 'THE IMPACT HYPOTHESIS', 12)], mood='tense', amb=['wind', 'room'], ev=[('tick', 'DK2', 2, 11)]),
 'dn14': dict(card=('CHAPTER 14', 'FINDING THE CRATER'), shots=[('DE5', 0, 13), ('DK3', 0, 16), ('DK3', 6, 16), ('DE4', 4, 16), ('DK4', 0, 14)],
             caps=[('"WHERE IS THE CRATER?"', '', 1), ('1978 · GLEN PENFIELD', '', 3), ('BURIED UNDER 1 KM OF ROCK', '', 6), ('1991 · ALAN HILDEBRAND', '', 7), ('66 MILLION YEARS OLD', 'THE SAME AGE', 8), ('2016 · DRILLING INTO THE CRATER', '', 10)], mood='tense', amb=['sea', 'wind'], ev=[('tick', 'DK3', 2, 11)]),
 'dn15': dict(card=('CHAPTER 15', 'THE DECCAN TRAPS DEBATE'), shots=[('DC1', 0, 16), ('DC3', 0, 16), ('DC1', 6, 12), ('INFO_deccan', 0, 12), ('DE3', 4, 15.8)],
             caps=[('DECCAN TRAPS · INDIA', '', 4), ('~500,000 KM² OF LAVA', '2 KM THICK', 5), ('MOST SCIENTISTS: THE ASTEROID', '', 10)], mood='tense', amb=['wind'], ev=[('quake', 'DC1', 0, 16)]),
 'dn16': dict(card=('CHAPTER 16', 'DINOSAURS ARE STILL ALIVE'), shots=[('DA6', 0, 12), ('DJ3', 0, 5), ('DM1', 0, 10), ('DA5', 4, 9), ('DM1', 10, 16), ('INFO_timeline', 0, 12), ('DM2', 2, 6.5), ('DM3', 0, 12)],
             caps=[('SOME DINOSAURS HAD FEATHERS', '', 1), ('BIRDS ARE LIVING DINOSAURS', '', 4), ('10,000+ SPECIES', '', 6), ('THE RISE OF THE MAMMALS', '', 9)], mood='hope', amb=['birds', 'wind']),
 'dn17': dict(card=('CHAPTER 17', 'COULD IT HAPPEN AGAIN?'), shots=[('DD3', 2, 12), ('DD2', 0, 6), ('DN1', 0, 14), ('DD1', 4, 15), ('DN2', 0, 11), ('DM3', 4, 12), ('DA5', 2, 8), ('DN3', 0, 11)],
             caps=[('ONCE IN ~100 MILLION YEARS', 'AN IMPACT THIS BIG', 2), ('TELESCOPES WATCH THE SKY', '', 5), ('90%+ OF THE BIG ONES FOUND', 'NONE ON A COLLISION COURSE', 6), ('DART · 2022', 'THE FIRST TEST OF PLANETARY DEFENCE', 8)], mood='hope', amb=['night', 'wind'], ev=[('boom', 'DN2', 9, 0.4)], endcard=True),
}
def shot_file(s):
    if s.startswith('INFO_'): return os.path.abspath(f'out/dninfo/{s[5:]}.mp4')
    fs = sorted(f for f in glob.glob(f'out/kq/{s}_*.mov') if '.raw.' not in f); n = sum(1 for f in fs if os.path.exists(f[:-4] + '.done'))
    need = -(-int(DURS[s] * 24) // 168)
    if n < need: raise SystemExit(f'{s}: {n}/{need} chunks rendered')
    lst = f'out/dncut/{s}.txt'; open(lst, 'w').write(''.join(f"file '{os.path.abspath(f)}'\n" for f in fs[:need])); return lst
def still(rows, yc, path, shadow=0.5, glow=1.0):
    base = layer(rows, yc); A = np.asarray(base, np.float32) / 255
    G = np.asarray(base.filter(ImageFilter.GaussianBlur(9)), np.float32) / 255 * 0.34 * glow + np.asarray(base.filter(ImageFilter.GaussianBlur(30)), np.float32) / 255 * 0.2 * glow
    Wt = np.clip(A + G * (1 - A), 0, 1); Sh = np.clip(np.asarray(base.filter(ImageFilter.GaussianBlur(22)), np.float32) / 255 * 2.2, 0, 1) * shadow
    al = np.clip(Wt + Sh * (1 - Wt), 0, 1); wf = np.where(al > 1e-4, Wt / np.maximum(al, 1e-4), 1)
    rgba = np.zeros((1080, 1920, 4), np.uint8); rgba[..., 0] = 255 * wf; rgba[..., 1] = 250 * wf; rgba[..., 2] = 242 * wf; rgba[..., 3] = al * 255
    Image.fromarray(rgba, 'RGBA').save(path)
def build(sec):
    c = C[sec]; L = json.load(open(f'{DOC}/lines.json'))
    lines = L[sec]; dur = [len(wavfile.read(f'{DOC}/G_{sec}_{i}.wav')[1]) / 48000 for i in range(len(lines))]
    T0 = c.get('t0', 4.0); GAP = 0.85; st = []; s = T0
    for d in dur: st.append(round(s, 3)); s += d + GAP
    LC = round(st[-1] + dur[-1] + (6.0 if c.get('endcard') else 2.2), 2)
    if c['card'] is None: LC = max(LC, st[-1] + dur[-1] + 3.4)
    L[sec] = [[st[i], lines[i][1]] for i in range(len(lines))]; json.dump(L, open(f'{DOC}/lines.json', 'w'), ensure_ascii=False, indent=0)
    # picture: one playback rate for the chapter, the last shot held if needed
    IN = sum(b - a for s_, a, b in c['shots'] if s_.startswith('INFO_'))
    P = sum(b - a for s_, a, b in c['shots'] if not s_.startswith('INFO_')); r = min(1.25, max(0.72, P / max(1, LC - IN)))
    segs = []; acc = 0.0; infos = []
    for sh, a, b in c['shots']:
        rr = 1.0 if sh.startswith('INFO_') else r
        d = (b - a) / rr
        if sh.startswith('INFO_'): infos.append((acc, acc + d))
        if acc + d > LC: d = LC - acc
        if d <= 0.05: break
        segs.append((sh, a, d, rr)); acc += d
    hold = max(0.0, LC - acc)
    cmd = ['ffmpeg', '-nostdin', '-v', 'error', '-y']; fc = []; starts = {}
    t = 0.0
    for k, (sh, a, d, rr) in enumerate(segs):
        f = shot_file(sh)
        cmd += (['-f', 'concat', '-safe', '0'] if f.endswith('.txt') else []) + ['-i', f]   # no input -ss/-t: they truncate concat inputs
        pad = f',tpad=stop_mode=clone:stop_duration={hold:.3f}' if k == len(segs) - 1 and hold > 0 else ''
        fc.append(f'[{k}:v]trim=start={a:.3f}:duration={d * rr + 0.1:.3f},setpts=(PTS-STARTPTS)/{rr:.5f},fps=24,scale=1920:1080,setsar=1,{GRADE.get(sh, 'null')},trim=0:{d:.3f},setpts=PTS-STARTPTS{pad},format=yuv444p[v{k}]')
        starts.setdefault(sh, (t, a)); t += d
    fc.append(''.join(f'[v{k}]' for k in range(len(segs))) + f'concat=n={len(segs)}:v=1:a=0' + (',drawbox=x=0:y=0:w=1920:h=138:color=black:t=fill,drawbox=x=0:y=942:w=1920:h=138:color=black:t=fill' if c.get('scope') else '') + '[base]')
    n = len(segs); last = 'base'; ov = []
    W = f'{OUT}/{sec}'; os.makedirs(W, exist_ok=True)
    if c['card']:
        still([(c['card'][0], SB, 36, 0.5, 26), (c['card'][1], XB, 104, 0.14, 0)], 0.46, f'{W}/card.png', shadow=0.75); ov.append((f'{W}/card.png', 0.5, 3.6))
    if c.get('title'):
        still([(c['title'], XB, 160, 0.3, 34), (c['sub'], MD, 34, 0.5, 0)], 0.47, f'{W}/title.png'); ov.append((f'{W}/title.png', LC - 4.6, 4.2))
    if c.get('howto'):
        subprocess.run(['python3', 'pm_howto.py', f'{W}/howto.png'], check=True); ov.append((f'{W}/howto.png', 4.2, 8.6))
    for j, (tt, sub, at) in enumerate(c['caps']):
        still([(tt, XB, 70, 0.1, 24), (sub, SB, 34, 0.2, 0)], 0.76 if c.get('scope') else 0.8, f'{W}/cap{j}.png', shadow=0.85); a0 = max(4.0 if c['card'] else 0.5, (st[at] + 0.2) if isinstance(at, int) else at * LC)
        for i0, i1 in infos:
            if a0 + 5.0 > i0 and a0 < i1: a0 = i1 + 0.4
        if j and a0 < prev + 5.3: a0 = prev + 5.3
        if a0 + 5.0 > LC - 0.5: a0 = LC - 5.6
        prev = a0
        ov.append((f'{W}/cap{j}.png', a0, 5.0))
    if c.get('endcard'):
        still([('THE LAST DAY OF THE DINOSAURS', SB, 76, 0.2, 30), ('ITIHAAS KE SAAYE', MD, 34, 0.5, 0)], 0.46, f'{W}/end.png'); ov.append((f'{W}/end.png', LC - 5.6, 5.0))
    for j, (png, a0, d) in enumerate(ov):
        cmd += ['-loop', '1', '-t', f'{a0 + d + 0.1:.2f}', '-i', png]
        fc.append(f'[{n + j}:v]format=rgba,fade=t=in:st={a0:.2f}:d=0.8:alpha=1,fade=t=out:st={a0 + d - 0.9:.2f}:d=0.9:alpha=1[o{j}];[{last}][o{j}]overlay=0:0:eof_action=pass:format=auto[l{j}]')
        last = f'l{j}'
    fin = 0.6 if c['card'] is None else 1.0
    fc.append(f'[{last}]fade=t=in:st=0:d={fin},fade=t=out:st={LC - 1.0:.2f}:d=1.0,format=yuv420p[vout]')
    # score + sound
    ev = []
    for kind, sh, ts, arg in c.get('ev', []):
        if sh in starts: t_sh, a = starts[sh]; ev.append([kind, round(t_sh + (ts - a) / r, 2), arg if kind != 'quake' and kind not in ('wave', 'heli', 'alarm', 'spray', 'tick', 'riser') else arg / r])
    ev.append(['hit', 0.3, 0]) if c['card'] else None
    spec = dict(dur=LC, key={'calm': 0, 'tense': 1, 'dark': -2, 'hope': 0}[c['mood']], mood=c['mood'], amb=c['amb'], events=ev)
    json.dump(spec, open(f'{W}/spec.json', 'w'))
    subprocess.run(['python3', 'fk_audio.py', f'{W}/spec.json', f'{W}/score.wav'], check=True)
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', f'{W}/score.wav', '-af', 'loudnorm=I=-19:TP=-3:LRA=20,aresample=48000', '-ac', '2', '-c:a', 'pcm_f32le', f'{DOC}/bed_{sec}.wav'], check=True)
    env = dict(os.environ, GAP='0.3')
    subprocess.run(['python3', 'mix.py', 'G', sec, f'bed_{sec}.wav', os.path.abspath(f'{W}/mix.wav'), '0.045', '0', 'full'], cwd=DOC, env=env, check=True, stdout=subprocess.DEVNULL)
    os.remove(f'{DOC}/bed_{sec}.wav')
    cmd += ['-i', f'{W}/mix.wav', '-filter_complex', ';'.join(fc), '-map', '[vout]', '-map', f'{n + len(ov)}:a', '-t', f'{LC:.3f}',
            '-af', 'alimiter=limit=0.85:attack=5:release=120:level=disabled,loudnorm=I=-15:TP=-1.5:LRA=18,aresample=48000',
            '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-tune', 'grain',
            '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-c:a', 'aac', '-b:a', '320k', '-ar', '48000', '-movflags', '+faststart', f'{OUT}/{sec}.mp4']
    subprocess.run(cmd, check=True)
    json.dump(dict(LC=LC, starts=st, dur=dur, rate=r, hold=hold), open(f'{OUT}/{sec}.json', 'w'))
    print(sec, 'LC', LC, 'rate', round(r, 3), 'hold', round(hold, 2))
for sec in sys.argv[1:]: build(sec)
