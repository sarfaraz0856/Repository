# Titanic v2: cut one chapter (or the cold open) from the rendered shots, place the narration, add the chapter card
# and captions, synthesise the score, mix and encode. Usage: python3 tt_cut.py tt3 [tt4 ...]
# Output: out/ttcut/<sec>.mp4 (1080p, -15 LUFS) and out/ttcut/<sec>.json (timing, used for the subtitles).
import sys, os, json, glob, subprocess
import numpy as np
from PIL import Image, ImageFilter
from scipy.io import wavfile
sys.path.insert(0, os.getcwd())
from titles2 import layer
S = '/tmp/claude-0/s/574460277321/scratchpad'; DOC = f'{S}/doc'
OUT = 'out/ttcut'; os.makedirs(OUT, exist_ok=True)
SB, MD, RG = 'InterDisplay-SemiBold.otf', 'InterDisplay-Medium.otf', 'InterDisplay-Regular.otf'; XB = 'InterDisplay-ExtraBold.otf'
DURS = dict(TA1=16, TA2=16, TA3=14, TA4=14, TA5=18, TA6=18, TA7=16, TA8=18, TB1=16, TB2=16, TB3=16, TB4=16, TC1=16, TC2=16, TC3=14, TC4=16, TC5=12, TC6=14,
            TD1=18, TD2=16, TD3=16, TD4=14, TD5=16, TD6=18, TD7=16, TB1b=16, TB2b=16, TB3b=16, TB4b=16, TA2b=16, TC1b=16, TC4b=16, TD2b=16, TD3b=16,
            TA5b=18, TA6b=18, TD1b=18, TD6b=18, TA7b=16,
            INFO_size=12, INFO_route=13, INFO_boats=12, INFO_comp=12, INFO_time=12, INFO_class=11)
C = {
 'tt0': dict(card=None, shots=[('TA1', 0, 16), ('TA2b', 2, 16), ('TA3', 0, 14), ('TA4', 2, 14), ('TD1', 4, 18), ('TA5', 4, 18), ('TA7', 2, 16)],
             caps=[('NORTH ATLANTIC', '14 APRIL 1912 · 23:20', 0.03), ('2,224 PEOPLE ON BOARD', 'LIFEBOATS FOR ONLY 1,178', 0.36), ('2 HOURS 40 MINUTES', 'FROM THE ICEBERG TO THE BOTTOM OF THE SEA', 0.66)],
             mood='dark', amb=['sea'], ev=[('alarm', 'TA3', 9, 2), ('quake', 'TA4', 3, 6), ('hit', 'TA4', 3, 0), ('riser', 'TA7', 6, 8), ('boom', 'TA7', 12, 0.5)],
             t0=1.2, title='TITANIC', sub='THE FULL STORY · 1912', scope=True),
 'tt1': dict(card=('CHAPTER 1', 'THE SHIP OF DREAMS'), shots=[('TB1', 0, 16), ('TB1b', 0, 16), ('INFO_size', 0, 12), ('TB2', 0, 16), ('TB4b', 0, 16)],
             caps=[('WHITE STAR LINE', 'OLYMPIC · TITANIC · BRITANNIC', 0.08), ('HARLAND & WOLFF', 'BELFAST · 1909–1912', 0.22), ('31 MAY 1911', 'LAUNCHED', 0.66), ('269 M', '16 WATERTIGHT COMPARTMENTS', 0.84)], mood='calm', amb=['wind']),
 'tt2': dict(card=('CHAPTER 2', 'A FLOATING PALACE'), shots=[('TC1', 0, 16), ('TC2', 0, 16), ('TC1b', 0, 16), ('TC3', 0, 14)],
             caps=[('THE GRAND STAIRCASE', 'UNDER A GLASS DOME', 0.1), ('FIRST CLASS', 'POOL · GYM · TURKISH BATH', 0.4), ('THIRD CLASS', 'DEEP IN THE HULL', 0.74)], mood='calm', amb=['room']),
 'tt3': dict(card=('CHAPTER 3', 'THE PASSENGERS'), shots=[('TC1b', 2, 16), ('TB3b', 0, 16), ('TB4b', 0, 16), ('TC2', 4, 16)],
             caps=[('~2,224 ON BOARD', 'PASSENGERS + CREW', 0.08), ('JOHN JACOB ASTOR IV', 'ONE OF THE RICHEST MEN IN THE WORLD', 0.28), ('ISIDOR & IDA STRAUS', "OWNERS OF MACY'S", 0.48), ('CAPTAIN EDWARD SMITH', 'DESIGNER THOMAS ANDREWS ON BOARD', 0.76)], mood='calm', amb=['room']),
 'tt4': dict(card=('CHAPTER 4', 'THE MAIDEN VOYAGE'), shots=[('TB3', 0, 16), ('INFO_route', 0, 13), ('TB2b', 0, 16), ('TB4', 0, 16), ('INFO_boats', 0, 12)],
             caps=[('10 APRIL 1912', 'SOUTHAMPTON', 0.07), ('20 LIFEBOATS', 'ROOM FOR 1,178', 0.66)], mood='calm', amb=['sea', 'birds']),
 'tt5': dict(card=('CHAPTER 5', 'THE WARNINGS'), shots=[('TC4', 0, 16), ('TC4b', 0, 16), ('TA2', 0, 16), ('TA2b', 0, 16)],
             caps=[('14 APRIL · SUNDAY', 'ICE WARNINGS', 0.08), ('6+ WARNINGS', 'FROM OTHER SHIPS', 0.3), ('~22 KNOTS', 'ABOUT 41 KM/H', 0.55), ('NO MOON', 'A FLAT CALM SEA', 0.8)], mood='tense', amb=['sea'], ev=[('tick', 'TC4', 0, 16)]),
 'tt6': dict(card=('CHAPTER 6', 'THE ICEBERG'), shots=[('TA2', 4, 16), ('TA3', 0, 14), ('TC5', 0, 12), ('TA4', 0, 14)],
             caps=[('FREDERICK FLEET', 'LOOKOUT', 0.1), ('23:40', '"ICEBERG, RIGHT AHEAD!"', 0.34), ('WILLIAM MURDOCH', 'FIRST OFFICER', 0.55), ('~37 SECONDS', 'THE STARBOARD SIDE SCRAPES THE ICE', 0.8)], mood='tense', amb=['sea'],
             ev=[('alarm', 'TA3', 9, 2), ('quake', 'TA4', 3, 8), ('hit', 'TA4', 3, 0)]),
 'tt7': dict(card=('CHAPTER 7', 'THE WATER COMES IN'), shots=[('TD1', 0, 18), ('INFO_comp', 0, 12), ('TD1b', 0, 18), ('TC6', 0, 14)],
             caps=[('5 COMPARTMENTS FLOODED', 'SHE COULD FLOAT WITH 4', 0.12), ('THOMAS ANDREWS', '"AN HOUR TO AN HOUR AND A HALF"', 0.78)], mood='dark', amb=[], ev=[('riser', 'TD1b', 6, 10)]),
 'tt8': dict(card=('CHAPTER 8', 'THE LIFEBOATS'), shots=[('TA5', 0, 18), ('TA5b', 0, 18), ('TA8', 0, 18), ('TA5', 6, 18)],
             caps=[('00:45', 'THE FIRST LIFEBOAT', 0.1), ('28 PEOPLE', 'IN A BOAT FOR 65', 0.32), ('WOMEN AND CHILDREN FIRST', '', 0.56), ('8 DISTRESS ROCKETS', '', 0.8)], mood='dark', amb=['sea'],
             ev=[('boom', 'TA5', 4.6, 0.25), ('boom', 'TA5', 12.6, 0.25)]),
 'tt9': dict(card=('CHAPTER 9', 'THE CALL FOR HELP'), shots=[('TC4b', 0, 16), ('TC4', 2, 16), ('TD4', 0, 14), ('TD5', 0, 16)],
             caps=[('JACK PHILLIPS · HAROLD BRIDE', 'WIRELESS OPERATORS', 0.08), ('CQD · SOS', '', 0.3), ('CARPATHIA', '~107 KM AWAY', 0.56), ('SS CALIFORNIAN', 'MUCH CLOSER · ITS RADIO OFF', 0.8)], mood='tense', amb=['sea'], ev=[('tick', 'TC4b', 0, 16)]),
 'tt10': dict(card=('CHAPTER 10', 'THE LAST MOMENTS'), shots=[('TA8', 0, 18), ('TC2', 2, 16), ('TA6', 0, 10), ('TA5b', 6, 18)],
             caps=[('WALLACE HARTLEY', 'BANDLEADER · 8 MUSICIANS', 0.1), ('IDA STRAUS', '"WE HAVE LIVED TOGETHER…"', 0.42), ('02:05', 'THE LAST LIFEBOAT', 0.8)], mood='dark', amb=['sea']),
 'tt11': dict(card=('CHAPTER 11', 'THE SHIP BREAKS'), shots=[('TA6', 0, 18), ('TA6b', 0, 18), ('TA7', 0, 16), ('INFO_time', 0, 12), ('TA7b', 4, 16)],
             caps=[('THE BOW GOES UNDER', 'THE STERN RISES', 0.1), ('02:20 · 15 APRIL 1912', 'TITANIC SINKS', 0.86)], mood='dark', amb=['sea'], ev=[('quake', 'TA7', 1, 5), ('boom', 'TA7', 3, 0.5)]),
 'tt12': dict(card=('CHAPTER 12', 'THE FREEZING WATER'), shots=[('TD2', 0, 16), ('TD2b', 0, 16), ('TA6b', 10, 18), ('TA1', 0, 16)],
             caps=[('WATER: −2 °C', '', 0.12), ('COLLAPSIBLE B', 'ABOUT 30 MEN ON AN UPTURNED BOAT', 0.45), ('LIFEBOAT 14', 'FIFTH OFFICER HAROLD LOWE WENT BACK', 0.72)], mood='dark', amb=['sea']),
 'tt13': dict(card=('CHAPTER 13', 'THE RESCUE'), shots=[('TD3', 0, 16), ('TD3b', 0, 16), ('INFO_class', 0, 11), ('TD7', 0, 16)],
             caps=[('04:10', 'CARPATHIA REACHES THE FIRST BOAT', 0.08), ('~710 SURVIVED', 'MORE THAN 1,500 DIED', 0.32), ('18 APRIL', 'NEW YORK', 0.86)], mood='hope', amb=['sea']),
 'tt14': dict(card=('CHAPTER 14', 'THE HEROES OF THAT NIGHT'), shots=[('TD1', 6, 18), ('TC4b', 4, 16), ('TD2b', 2, 16), ('TD3', 2, 16), ('TA5b', 4, 18)],
             caps=[('THE ENGINEERS', 'NONE SURVIVED', 0.08), ('MARGARET BROWN', 'LIFEBOAT 6', 0.34), ('ARTHUR ROSTRON', "CARPATHIA'S CAPTAIN", 0.58), ('VIOLET JESSOP', 'SURVIVED 3 SHIP DISASTERS', 0.82)], mood='hope', amb=['sea']),
 'tt15': dict(card=('CHAPTER 15', 'THE INQUIRIES AND THE LESSON'), shots=[('TC6', 0, 14), ('TB4', 0, 16), ('TB2', 0, 16), ('TB2b', 2, 16)],
             caps=[('US SENATE · BRITISH INQUIRY', '1912', 0.1), ('1914 · SOLAS', 'LIFEBOATS FOR EVERYONE', 0.46), ('INTERNATIONAL ICE PATROL', 'STILL WORKING TODAY', 0.78)], mood='calm', amb=['wind']),
 'tt16': dict(card=('CHAPTER 16', 'LITTLE-KNOWN FACTS'), shots=[('TA2b', 0, 16), ('TD1b', 0, 18), ('TC3', 0, 14), ('TB1', 4, 16)],
             caps=[('THE BINOCULAR KEY', 'SOLD IN 2007', 0.1), ('FUTILITY · 1898', 'A NOVEL ABOUT THE "TITAN"', 0.4), ('THREE DOGS', 'SURVIVED IN THE LIFEBOATS', 0.64), ('MILLVINA DEAN', '9 WEEKS OLD · THE LAST SURVIVOR', 0.84)], mood='calm', amb=['sea']),
 'tt17': dict(card=('CHAPTER 17', 'THE WRECK'), shots=[('TD6', 0, 18), ('TD6b', 0, 18), ('TD7', 0, 16), ('TA1', 2, 16)],
             caps=[('1 SEPTEMBER 1985', 'THE WRECK IS FOUND', 0.08), ('~3,800 M DEEP', '~600 KM FROM NEWFOUNDLAND', 0.32), ('~600 M APART', 'BOW AND STERN', 0.56)], mood='hope', amb=['sea'], endcard=True),
}
def shot_file(s):
    if s.startswith('INFO_'): return os.path.abspath(f'out/tinfo/{s[5:]}.mp4')
    fs = sorted(f for f in glob.glob(f'out/tq/{s}_*.mov') if '.raw.' not in f); n = sum(1 for f in fs if os.path.exists(f[:-4] + '.done'))
    need = -(-int(DURS[s] * 24) // 168)
    if n < need: raise SystemExit(f'{s}: {n}/{need} chunks rendered')
    lst = f'out/ttcut/{s}.txt'; open(lst, 'w').write(''.join(f"file '{os.path.abspath(f)}'\n" for f in fs[:need])); return lst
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
        fc.append(f'[{k}:v]trim=start={a:.3f}:duration={d * rr + 0.1:.3f},setpts=(PTS-STARTPTS)/{rr:.5f},fps=24,scale=1920:1080,setsar=1,trim=0:{d:.3f},setpts=PTS-STARTPTS{pad},format=yuv444p[v{k}]')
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
        still([(tt, XB, 70, 0.1, 24), (sub, SB, 34, 0.2, 0)], 0.76 if c.get('scope') else 0.8, f'{W}/cap{j}.png', shadow=0.85); a0 = max(4.0 if c['card'] else 0.5, at * LC)
        for i0, i1 in infos:
            if a0 + 5.0 > i0 and a0 < i1: a0 = i1 + 0.4
        if a0 + 5.0 > LC - 0.5: a0 = LC - 5.6
        ov.append((f'{W}/cap{j}.png', a0, 5.0))
    if c.get('endcard'):
        still([('TITANIC', SB, 120, 0.3, 30), ('1912 · ITIHAAS KE SAAYE', MD, 34, 0.5, 0)], 0.46, f'{W}/end.png'); ov.append((f'{W}/end.png', LC - 5.6, 5.0))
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
