# Hindenburg: cut one chapter (or the cold open) from the rendered shots, place the narration, add the chapter card
# and captions, synthesise the score, mix and encode. Usage: python3 ti_cut.py ti3 [ti4 ...]   (run from chernobyl/)
# Output: out/ticut/<sec>.mp4 (1080p, -15 LUFS) and out/ticut/<sec>.json (timing, used for the subtitles).
import sys, os, json, glob, subprocess
import numpy as np
from PIL import Image, ImageFilter
from scipy.io import wavfile
sys.path.insert(0, os.getcwd())
from titles2 import layer
S = '/tmp/claude-0/-home-user-Repository/b4b3560f-6a95-5352-8f12-41136e99024b/scratchpad'; DOC = f'{S}/doc'
OUT = 'out/hdcut'; os.makedirs(OUT, exist_ok=True)
SB, MD, RG = 'InterDisplay-SemiBold.otf', 'InterDisplay-Medium.otf', 'InterDisplay-Regular.otf'
DURS = dict(HA1=16, HA2=12, HA3=16, HA4=16, HA5=16, HA6=14, HA7=16, HJ1=16, HJ2=16, HB1=16, HB2=16, HB3=16, HC1=16, HC2=16, HC3=16, HD1=16, HD2=14, HD3=14,
            HE1=16, HE2=16, HE3=14, HE4=14, HF1=16, HF2=16, HG1=16, HG2=16, HH1=16, HH2=16, HH3=16, HI1=16, HK1=16, HK2=14, HK3=14, HL1=14, HM1=16, HM2=14, HM3=16)
C = {
 'hd0': dict(card=None, shots=[('HA1', 0, 16), ('HA2', 0, 12), ('HA3', 0, 16)], caps=[('6 MAY 1937 · LAKEHURST, NEW JERSEY', '19:25', 0.06)],
             mood='dark', amb=['wind'], ev=[('boom', 'HA3', 2.2, 0.4), ('quake', 'HA3', 2, 6)], t0=0.8, title='HINDENBURG'),
 'hd1': dict(card=('CHAPTER 1', "COUNT ZEPPELIN'S DREAM"), shots=[('HB1', 0, 16), ('HB2', 0, 16), ('HB3', 0, 16)],
             caps=[('1900 · LZ 1', 'LAKE CONSTANCE', 0.15), ('1929 · GRAF ZEPPELIN', 'FLIES AROUND THE WORLD', 0.75)], mood='calm', amb=['wind', 'birds']),
 'hd2': dict(card=('CHAPTER 2', 'THE GIANT OF THE SKY'), shots=[('HC1', 0, 16), ('HC2', 0, 16), ('HC3', 0, 16)],
             caps=[('LZ 129 HINDENBURG', '245 M LONG · 200,000 M³ OF GAS', 0.25), ('FIRST FLIGHT', '4 MARCH 1936', 0.8)], mood='calm', amb=['room']),
 'hd3': dict(card=('CHAPTER 3', 'THE GAS'), shots=[('HD1', 0, 16), ('HD2', 0, 14), ('HD3', 0, 14)],
             caps=[('HYDROGEN BURNS', 'HELIUM DOES NOT', 0.3), ('1927 · USA', 'HELIUM EXPORTS RESTRICTED', 0.62)], mood='tense', amb=['room'], ev=[('boom', 'HD2', 5.0, 0.3)]),
 'hd4': dict(card=('CHAPTER 4', 'A HOTEL IN THE SKY'), shots=[('HE1', 0, 16), ('HE2', 0, 16), ('HE3', 0, 14), ('HE4', 0, 14)],
             caps=[('THE LOUNGE', 'AN ALUMINIUM PIANO', 0.2), ('THE SMOKING ROOM', 'ONE ELECTRIC LIGHTER', 0.8)], mood='calm', amb=['room']),
 'hd5': dict(card=('CHAPTER 5', 'THE MARK ON THE TAIL'), shots=[('HF2', 0, 16), ('HF1', 0, 16), ('HC2', 4, 16)],
             caps=[('1936', 'A PROPAGANDA TOOL', 0.15), ('1 AUGUST 1936', 'BERLIN OLYMPICS', 0.45), ('HUGO ECKENER', 'HEAD OF THE ZEPPELIN COMPANY', 0.7)], mood='tense', amb=['wind']),
 'hd6': dict(card=('CHAPTER 6', 'ACROSS THE ATLANTIC'), shots=[('HG1', 0, 16), ('HE3', 0, 14), ('HE2', 4, 16)],
             caps=[('FRANKFURT → NEW YORK', 'ABOUT 2½ DAYS', 0.3), ('ONE-WAY TICKET', 'US $400', 0.55)], mood='hope', amb=['wind']),
 'hd7': dict(card=('CHAPTER 7', 'THE LAST VOYAGE'), shots=[('HH1', 0, 16), ('HH3', 0, 16), ('HH2', 0, 16)],
             caps=[('3 MAY 1937 · FRANKFURT', '36 PASSENGERS · 61 CREW', 0.12), ('CAPTAIN MAX PRUSS', 'CAPTAIN ERNST LEHMANN ON BOARD', 0.75)], mood='tense', amb=['wind']),
 'hd8': dict(card=('CHAPTER 8', 'THE DELAY'), shots=[('HI1', 0, 16), ('HH3', 6, 16), ('HG2', 0, 16)],
             caps=[('HEADWINDS', 'ABOUT 12 HOURS LATE', 0.25), ('6 MAY · NEW YORK', 'PAST THE EMPIRE STATE BUILDING', 0.7)], mood='tense', amb=['wind']),
 'hd9': dict(card=('CHAPTER 9', 'THE STORM'), shots=[('HJ1', 0, 16), ('HA1', 4, 16), ('HJ2', 0, 16)],
             caps=[('LAKEHURST', 'THUNDERSTORMS', 0.12), ('19:21', 'LANDING ROPES DROPPED', 0.78)], mood='tense', amb=['wind'], ev=[('boom', 'HJ1', 5.2, 0.2), ('boom', 'HJ1', 12.3, 0.2), ('tick', 'HJ2', 0, 16)]),
 'hd10': dict(card=('CHAPTER 10', '34 SECONDS'), shots=[('HA2', 0, 12), ('HA3', 0, 16), ('HA4', 0, 16)],
             caps=[('19:25', 'FIRE', 0.12), ('34 SECONDS', '', 0.82)], mood='dark', amb=['wind'], ev=[('boom', 'HA2', 4.6, 0.5), ('quake', 'HA3', 2, 8), ('boom', 'HA3', 2.0, 0.4), ('riser', 'HA4', 6, 6)]),
 'hd11': dict(card=('CHAPTER 11', 'THE ESCAPE'), shots=[('HA6', 0, 14), ('HA5', 0, 16), ('HA4', 8, 16)],
             caps=[('WERNER FRANZ', 'CABIN BOY, AGE 14 · SURVIVED', 0.35), ('62 SURVIVED · 36 DIED', '', 0.78)], mood='dark', amb=['wind']),
 'hd12': dict(card=('CHAPTER 12', '"OH, THE HUMANITY"'), shots=[('HK1', 0, 16), ('HA3', 6, 16), ('HK2', 0, 14)],
             caps=[('HERBERT MORRISON', 'WLS RADIO, CHICAGO', 0.12), ('THE NEWSREELS', 'SHOWN IN CINEMAS WITHIN DAYS', 0.7)], mood='dark', amb=['wind']),
 'hd13': dict(card=('CHAPTER 13', 'WHY DID IT BURN?'), shots=[('HK3', 0, 14), ('HL1', 0, 14), ('HA2', 0, 12)],
             caps=[('THE INQUIRIES', 'USA AND GERMANY', 0.1), ('MOST LIKELY CAUSE', 'A SPARK IGNITED LEAKING HYDROGEN', 0.72)], mood='tense', amb=['room']),
 'hd14': dict(card=('CHAPTER 14', 'THE END OF AN ERA'), shots=[('HA7', 0, 16), ('HM1', 0, 16), ('HM2', 0, 14), ('HM3', 0, 16)],
             caps=[('1940', 'THE LAST ZEPPELINS ARE SCRAPPED', 0.3)], mood='hope', amb=['wind'], endcard=True),
}
def shot_file(s):
    fs = sorted(f for f in glob.glob(f'out/tq/{s}_*.mov') if '.raw.' not in f); n = sum(1 for f in fs if os.path.exists(f[:-4] + '.done'))
    need = -(-int(DURS[s] * 24) // 168)
    if n < need: raise SystemExit(f'{s}: {n}/{need} chunks rendered')
    lst = f'out/hdcut/{s}.txt'; open(lst, 'w').write(''.join(f"file '{os.path.abspath(f)}'\n" for f in fs[:need])); return lst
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
        still([(c['title'], SB, 130, 0.3, 30), ('THE REAL STORY · DOCUMENTARY', MD, 34, 0.5, 0)], 0.46, f'{W}/title.png'); ov.append((f'{W}/title.png', LC - 3.6, 3.2))
    for j, (tt, sub, at) in enumerate(c['caps']):
        still([(tt, SB, 50, 0.3, 22), (sub, RG, 30, 0.3, 0)], 0.82, f'{W}/cap{j}.png'); a0 = max(4.0 if c['card'] else 0.5, at * LC); ov.append((f'{W}/cap{j}.png', a0, 5.0))
    if c.get('endcard'):
        still([('HINDENBURG', SB, 110, 0.3, 30), ('6 MAY 1937', MD, 36, 0.5, 0)], 0.46, f'{W}/end.png'); ov.append((f'{W}/end.png', LC - 5.6, 5.0))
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
