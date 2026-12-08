# Pompeii: cut one chapter (or the cold open) from the rendered shots, place the narration, add the chapter card
# and captions, synthesise the score, mix and encode. Usage: python3 pm_cut.py pm3 [pm4 ...]   (run from chernobyl/)
# Output: out/pmcut/<sec>.mp4 (1080p, -15 LUFS) and out/pmcut/<sec>.json (timing, used for the subtitles).
import sys, os, json, glob, subprocess
import numpy as np
from PIL import Image, ImageFilter
from scipy.io import wavfile
sys.path.insert(0, os.getcwd())
from titles2 import layer
S = '/tmp/claude-0/s/574460277321/scratchpad'; DOC = f'{S}/doc'
OUT = 'out/pmcut'; os.makedirs(OUT, exist_ok=True)
SB, MD, RG = 'InterDisplay-SemiBold.otf', 'InterDisplay-Medium.otf', 'InterDisplay-Regular.otf'
DURS = dict(PA5=10, PA1=16, PA2=16, PA3=16, PB1=16, PB2=14, PB3=14, PB4=14, PB5=16, PC1=16, PC2=14, PC3=14, PC4=12, PD1=16, PD2=16, PD3=16, PD4=16, PD5=16, PD7=16, PD8=14,
            PE1=16, PE2=14, PE3=16, PE4=16, PF1=16, PF2=16, PF3=14, PG1=16, PG2=16, PH1=14, PH2=16, PH3=12, PH4=16, PI1=14, PI2=16, PI3=12, PJ1=16, PJ2=16, PJ3=16, PJ4=16)
C = {
 'pm0': dict(card=None, shots=[('PA5', 0, 10), ('PD1', 0, 16), ('PF2', 4, 16)], caps=[('79 AD', 'THE SOUTHERN COAST OF ITALY', 0.04)],
             mood='dark', amb=['wind'], ev=[('boom', 'PD1', 1.5, 0.3), ('quake', 'PD1', 1.5, 3), ('riser', 'PF2', 6, 8)], t0=0.8, title='POMPEII'),
 'pm1': dict(card=('CHAPTER 1', 'A ROMAN CITY'), shots=[('PA1', 0, 16), ('PA2', 0, 16), ('PA3', 0, 16), ('PB1', 0, 16)],
             howto=True, caps=[('POMPEII', 'ABOUT 10,000–12,000 PEOPLE', 0.25), ('THE BAY OF NAPLES', 'A PORT NEAR THE MOUTH OF THE SARNO', 0.6)], mood='calm', amb=['wind', 'birds']),
 'pm2': dict(card=('CHAPTER 2', 'DAILY LIFE'), shots=[('PB4', 0, 14), ('PB2', 0, 14), ('PB3', 0, 14), ('PB5', 0, 16)],
             caps=[('MORE THAN 30 BAKERIES', 'AND STREET COUNTERS SERVING HOT FOOD', 0.12), ('THE AMPHITHEATRE', 'SEATS FOR ABOUT 20,000', 0.76)], mood='calm', amb=['room', 'birds']),
 'pm3': dict(card=('CHAPTER 3', 'THE MOUNTAIN'), shots=[('PC1', 0, 16), ('PC2', 0, 14), ('PA3', 2, 16)],
             caps=[('VESUVIUS', 'ABOUT 10 KM FROM THE TOWN', 0.15), ('NO WORD FOR "VOLCANO"', 'THE ROMANS SAW A GREEN MOUNTAIN', 0.7)], mood='calm', amb=['wind', 'birds']),
 'pm4': dict(card=('CHAPTER 4', 'THE WARNINGS'), shots=[('PC3', 0, 14), ('PC4', 0, 12), ('PC2', 0, 14)],
             caps=[('5 FEBRUARY, 62 AD', 'A GREAT EARTHQUAKE', 0.12), ('79 AD', 'SMALL TREMORS AGAIN', 0.62)], mood='tense', amb=['wind'], ev=[('quake', 'PC4', 3, 6)]),
 'pm5': dict(card=('CHAPTER 5', 'THE ERUPTION'), shots=[('PD1', 0, 16), ('PD2', 0, 16), ('PD3', 0, 16)],
             caps=[('79 AD · ABOUT 1 PM', 'VESUVIUS ERUPTS', 0.2), ('A COLUMN ABOUT 30 KM HIGH', '"LIKE AN UMBRELLA PINE" — PLINY THE YOUNGER', 0.72)], mood='tense', amb=['wind'], ev=[('boom', 'PD1', 1.5, 0.35), ('quake', 'PD1', 1.5, 4)]),
 'pm6': dict(card=('CHAPTER 6', 'STONES FROM THE SKY'), shots=[('PD4', 0, 16), ('PD5', 0, 16), ('PC4', 0, 12)],
             caps=[('PUMICE FALLS FOR ~18 HOURS', 'UP TO 15 CM AN HOUR', 0.2), ('ROOFS COLLAPSE', 'UNDER THE WEIGHT OF THE STONES', 0.66)], mood='dark', amb=['wind']),
 'pm7': dict(card=('CHAPTER 7', 'PLINY THE ELDER'), shots=[('PD3', 4, 16), ('PD7', 0, 16), ('PD8', 0, 14)],
             caps=[('MISENUM', 'COMMANDER OF THE ROMAN FLEET', 0.12), ('STABIAE', 'PLINY DIES ON THE BEACH · AGE 56', 0.76)], mood='dark', amb=['sea']),
 'pm8': dict(card=('CHAPTER 8', 'THE NIGHT'), shots=[('PE1', 0, 16), ('PE2', 0, 14), ('PC4', 0, 12)],
             caps=[('THE FIRST NIGHT', 'LIGHTNING IN THE ASH CLOUD', 0.15), ('THE STREETS FILL', 'DOORS BLOCKED BY PUMICE', 0.62)], mood='dark', amb=['night'], ev=[('boom', 'PE1', 2.1, 0.2), ('boom', 'PE1', 6.8, 0.2), ('boom', 'PE1', 10.5, 0.2), ('quake', 'PC4', 3, 6)]),
 'pm9': dict(card=('CHAPTER 9', 'HERCULANEUM'), shots=[('PE4', 0, 16), ('PE3', 0, 16), ('PE1', 0, 8)],
             caps=[('PYROCLASTIC SURGE', 'HOT GAS AND ASH · OVER 100 KM/H', 0.12), ('THE BOATHOUSES', 'ABOUT 300 SKELETONS FOUND', 0.55)], mood='dark', amb=['sea'], ev=[('riser', 'PE3', 8, 6), ('boom', 'PE3', 14, 0.5)]),
 'pm10': dict(card=('CHAPTER 10', 'THE LAST MORNING'), shots=[('PF1', 0, 16), ('PF2', 0, 16), ('PF3', 0, 14)],
             caps=[('THE NEXT MORNING · ABOUT 6:30 AM', 'THE SURGES REACH POMPEII', 0.1), ('ABOUT 1,100 VICTIMS', 'FOUND IN POMPEII SO FAR', 0.8)], mood='dark', amb=['wind'], ev=[('riser', 'PF2', 4, 10)]),
 'pm11': dict(card=('CHAPTER 11', 'THE BURIED CITY'), shots=[('PG1', 0, 16), ('PG2', 0, 16)],
             caps=[('4–6 METRES OF ASH AND PUMICE', '', 0.12), ('ABOUT 1,700 YEARS', 'FORGOTTEN UNDER THE FIELDS', 0.6)], mood='hope', amb=['wind', 'birds']),
 'pm12': dict(card=('CHAPTER 12', 'THE DISCOVERY'), shots=[('PH1', 0, 14), ('PH2', 0, 16), ('PH3', 0, 12), ('PH4', 0, 16)],
             caps=[('1590s', 'A WATER CHANNEL CUTS THROUGH THE CITY', 0.12), ('1748', 'EXCAVATIONS BEGIN', 0.38), ('1763', 'AN INSCRIPTION NAMES THE TOWN: POMPEII', 0.64)], mood='hope', amb=['wind']),
 'pm13': dict(card=('CHAPTER 13', 'THE PLASTER CASTS'), shots=[('PI1', 0, 14), ('PI2', 0, 16), ('PI3', 0, 12)],
             caps=[('1863 · GIUSEPPE FIORELLI', 'PLASTER POURED INTO HOLLOWS IN THE ASH', 0.15), ('THE GARDEN OF THE FUGITIVES', '13 PEOPLE FOUND TOGETHER', 0.7)], mood='dark', amb=['wind']),
 'pm14': dict(card=('CHAPTER 14', 'VESUVIUS TODAY'), shots=[('PJ1', 0, 16), ('PJ2', 0, 16), ('PJ3', 0, 16), ('PJ4', 0, 16)],
             caps=[('MARCH 1944', 'THE LAST ERUPTION', 0.1), ('ABOUT 700,000 PEOPLE', 'LIVE IN THE RED ZONE', 0.36), ('POMPEII TODAY', 'ABOUT 4 MILLION VISITORS A YEAR', 0.62)], mood='hope', amb=['wind'], endcard=True),
}
def shot_file(s):
    fs = sorted(f for f in glob.glob(f'out/pq/{s}_*.mov') if '.raw.' not in f); n = sum(1 for f in fs if os.path.exists(f[:-4] + '.done'))
    need = -(-int(DURS[s] * 24) // 168)
    if n < need: raise SystemExit(f'{s}: {n}/{need} chunks rendered')
    lst = f'out/pmcut/{s}.txt'; open(lst, 'w').write(''.join(f"file '{os.path.abspath(f)}'\n" for f in fs[:need])); return lst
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
    T0 = c.get('t0', 4.0); GAP = 1.1; st = []; s = T0
    for d in dur: st.append(round(s, 3)); s += d + GAP
    LC = round(st[-1] + dur[-1] + (6.0 if c.get('endcard') else 2.2), 2)
    if c['card'] is None: LC = max(LC, st[-1] + dur[-1] + 3.4)
    L[sec] = [[st[i], lines[i][1]] for i in range(len(lines))]; json.dump(L, open(f'{DOC}/lines.json', 'w'), ensure_ascii=False, indent=0)
    # picture: one playback rate for the chapter, the last shot held if needed
    P = sum(b - a for _, a, b in c['shots']); r = min(1.25, max(0.72, P / LC))
    segs = []; acc = 0.0
    for sh, a, b in c['shots']:
        d = (b - a) / r
        if acc + d > LC: d = LC - acc
        if d <= 0.05: break
        segs.append((sh, a, d)); acc += d
    hold = max(0.0, LC - acc)
    cmd = ['ffmpeg', '-nostdin', '-v', 'error', '-y']; fc = []; starts = {}
    t = 0.0
    for k, (sh, a, d) in enumerate(segs):
        f = shot_file(sh)
        cmd += (['-f', 'concat', '-safe', '0'] if f.endswith('.txt') else []) + ['-i', f]   # no input -ss/-t: they truncate concat inputs
        pad = f',tpad=stop_mode=clone:stop_duration={hold:.3f}' if k == len(segs) - 1 and hold > 0 else ''
        fc.append(f'[{k}:v]trim=start={a:.3f}:duration={d * r + 0.1:.3f},setpts=(PTS-STARTPTS)/{r:.5f},fps=24,trim=0:{d:.3f},setpts=PTS-STARTPTS{pad},format=yuv444p[v{k}]')
        starts.setdefault(sh, (t, a)); t += d
    fc.append(''.join(f'[v{k}]' for k in range(len(segs))) + f'concat=n={len(segs)}:v=1:a=0[base]')
    n = len(segs); last = 'base'; ov = []
    W = f'{OUT}/{sec}'; os.makedirs(W, exist_ok=True)
    if c['card']:
        still([(c['card'][0], MD, 36, 0.5, 26), (c['card'][1], SB, 96, 0.22, 0)], 0.46, f'{W}/card.png'); ov.append((f'{W}/card.png', 0.5, 3.6))
    if c.get('title'):
        still([(c['title'], SB, 130, 0.3, 30), ('79 AD · DOCUMENTARY', MD, 34, 0.5, 0)], 0.46, f'{W}/title.png'); ov.append((f'{W}/title.png', LC - 3.6, 3.2))
    if c.get('howto'):
        subprocess.run(['python3', 'pm_howto.py', f'{W}/howto.png'], check=True); ov.append((f'{W}/howto.png', 4.2, 8.6))
    for j, (tt, sub, at) in enumerate(c['caps']):
        still([(tt, SB, 50, 0.3, 22), (sub, RG, 30, 0.3, 0)], 0.82, f'{W}/cap{j}.png'); a0 = max(4.0 if c['card'] else 0.5, at * LC); ov.append((f'{W}/cap{j}.png', a0, 5.0))
    if c.get('endcard'):
        still([('POMPEII', SB, 110, 0.3, 30), ('79 AD', MD, 36, 0.5, 0)], 0.46, f'{W}/end.png'); ov.append((f'{W}/end.png', LC - 5.6, 5.0))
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
