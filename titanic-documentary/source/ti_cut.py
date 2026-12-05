# Titanic: cut one chapter (or the cold open) from the rendered shots, place the narration, add the chapter card
# and captions, synthesise the score, mix and encode. Usage: python3 ti_cut.py ti3 [ti4 ...]   (run from chernobyl/)
# Output: out/ticut/<sec>.mp4 (1080p, -15 LUFS) and out/ticut/<sec>.json (timing, used for the subtitles).
import sys, os, json, glob, subprocess
import numpy as np
from PIL import Image, ImageFilter
from scipy.io import wavfile
sys.path.insert(0, os.getcwd())
from titles2 import layer
S = '/tmp/claude-0/-home-user-Repository/b4b3560f-6a95-5352-8f12-41136e99024b/scratchpad'; DOC = f'{S}/doc'
OUT = 'out/ticut'; os.makedirs(OUT, exist_ok=True)
SB, MD, RG = 'InterDisplay-SemiBold.otf', 'InterDisplay-Medium.otf', 'InterDisplay-Regular.otf'
DURS = dict(TA1=16, TA2=16, TA3=14, TA4=14, TA5=18, TA6=18, TA7=16, TA8=18, TB1=16, TB2=16, TB3=16, TB4=16, TC1=16, TC2=16, TC3=14, TC4=16, TC5=12, TC6=14,
            TD1=18, TD2=16, TD3=16, TD4=14, TD5=16, TD6=18, TD7=16, TB1b=16, TB2b=16, TB3b=16, TB4b=16, TA2b=16, TA5b=18, TA6b=18, TA7b=16, TC1b=16, TC4b=16,
            TD1b=18, TD2b=16, TD3b=16, TD6b=18)
C = {
 'ti0': dict(card=None, shots=[('TA1', 0, 16), ('TA4', 3, 11), ('TA7', 5, 13)], caps=[('14 APRIL 1912', '23:40', 0.06)],
             mood='dark', amb=['sea'], ev=[('quake', 'TA4', 3, 6), ('hit', 'TA7', 5, 0)], t0=0.8, title='TITANIC'),
 'ti1': dict(card=('CHAPTER 1', 'THE SHIP OF DREAMS'), shots=[('TB1', 0, 16), ('TB1b', 0, 16), ('TB2', 0, 16)],
             caps=[('HARLAND & WOLFF · BELFAST', 'LAUNCHED 31 MAY 1911', 0.2), ('RMS TITANIC', '269 M · 16 WATERTIGHT COMPARTMENTS', 0.7)], mood='calm', amb=['wind']),
 'ti2': dict(card=('CHAPTER 2', 'A FLOATING PALACE'), shots=[('TC1', 0, 16), ('TC2', 0, 16), ('TC3', 0, 14)],
             caps=[('FIRST CLASS', 'THE GRAND STAIRCASE', 0.15), ('THIRD CLASS', 'DEEP IN THE HULL', 0.72)], mood='calm', amb=['room']),
 'ti3': dict(card=('CHAPTER 3', 'THE PASSENGERS'), shots=[('TC1b', 0, 16), ('TB3b', 0, 16), ('TB4b', 0, 16)],
             caps=[('ABOUT 2,200 ON BOARD', 'PASSENGERS AND CREW', 0.12), ('CAPTAIN EDWARD SMITH', 'DESIGNER THOMAS ANDREWS ON BOARD', 0.8)], mood='calm', amb=['room']),
 'ti4': dict(card=('CHAPTER 4', 'THE MAIDEN VOYAGE'), shots=[('TB3', 0, 16), ('TB2b', 0, 16), ('TB4', 0, 16)],
             caps=[('10 APRIL 1912', 'SOUTHAMPTON → CHERBOURG → QUEENSTOWN → NEW YORK', 0.1), ('20 LIFEBOATS', 'ROOM FOR 1,178 PEOPLE', 0.72)], mood='calm', amb=['sea', 'birds']),
 'ti5': dict(card=('CHAPTER 5', 'THE WARNINGS'), shots=[('TC4', 0, 16), ('TA2', 0, 16), ('TA2b', 0, 16)],
             caps=[('14 APRIL', 'ICE WARNINGS FROM OTHER SHIPS', 0.12), ('A MOONLESS NIGHT', 'A FLAT CALM SEA', 0.78)], mood='tense', amb=['sea'], ev=[('tick', 'TC4', 0, 16)]),
 'ti6': dict(card=('CHAPTER 6', 'THE ICEBERG'), shots=[('TA3', 0, 14), ('TC5', 0, 12), ('TA4', 0, 14)],
             caps=[('23:40', '"ICEBERG, RIGHT AHEAD!"', 0.3), ('ABOUT 37 SECONDS', 'THE STARBOARD SIDE SCRAPES THE ICE', 0.75)], mood='tense', amb=['sea'], ev=[('alarm', 'TA3', 9, 2), ('quake', 'TA4', 3, 8), ('hit', 'TA4', 3, 0)]),
 'ti7': dict(card=('CHAPTER 7', 'THE WATER COMES IN'), shots=[('TD1', 0, 18), ('TD1b', 0, 18), ('TA5', 0, 10)],
             caps=[('5 COMPARTMENTS FLOODED', 'SHE COULD FLOAT WITH 4', 0.3), ('THOMAS ANDREWS', '"ONE TO ONE AND A HALF HOURS"', 0.75)], mood='dark', amb=[], ev=[('riser', 'TD1b', 6, 10)]),
 'ti8': dict(card=('CHAPTER 8', 'THE LIFEBOATS'), shots=[('TA5', 0, 18), ('TA5b', 0, 18), ('TA8', 0, 12)],
             caps=[('00:45 · THE FIRST LIFEBOAT', '28 PEOPLE IN A BOAT FOR 65', 0.35), ('WOMEN AND CHILDREN FIRST', '', 0.62)], mood='dark', amb=['sea'], ev=[('boom', 'TA5', 4.6, 0.25), ('boom', 'TA5', 12.6, 0.25)]),
 'ti9': dict(card=('CHAPTER 9', 'THE CALL FOR HELP'), shots=[('TC4b', 0, 16), ('TD4', 0, 14), ('TD5', 0, 16)],
             caps=[('CQD · SOS', '', 0.12), ('CARPATHIA', 'ABOUT 58 NAUTICAL MILES (107 KM) AWAY', 0.4), ('SS CALIFORNIAN', 'MUCH CLOSER · ITS RADIO OPERATOR ASLEEP', 0.75)], mood='tense', amb=['sea'], ev=[('tick', 'TC4b', 0, 16)]),
 'ti10': dict(card=('CHAPTER 10', 'THE LAST MOMENTS'), shots=[('TA8', 0, 18), ('TA6', 0, 10), ('TA5b', 6, 18)],
             caps=[('THE BAND PLAYED ON', 'NONE OF THE EIGHT MUSICIANS SURVIVED', 0.12), ('02:05', 'THE LAST LIFEBOAT LEAVES', 0.8)], mood='dark', amb=['sea']),
 'ti11': dict(card=('CHAPTER 11', 'THE SHIP BREAKS'), shots=[('TA6', 0, 18), ('TA6b', 0, 18), ('TA7', 0, 16), ('TA7b', 4, 16)],
             caps=[('02:20 · 15 APRIL 1912', 'TITANIC SINKS', 0.8)], mood='dark', amb=['sea'], ev=[('quake', 'TA7', 1, 5), ('boom', 'TA7', 3, 0.5)]),
 'ti12': dict(card=('CHAPTER 12', 'THE FREEZING WATER'), shots=[('TD2', 0, 16), ('TD2b', 0, 16), ('TA6b', 13, 18)],
             caps=[('WATER TEMPERATURE −2 °C', '', 0.15), ('LIFEBOAT 14', 'FIFTH OFFICER HAROLD LOWE WENT BACK', 0.62)], mood='dark', amb=['sea']),
 'ti13': dict(card=('CHAPTER 13', 'THE RESCUE'), shots=[('TD3', 0, 16), ('TD3b', 0, 16), ('TD7', 0, 10)],
             caps=[('AFTER 04:00', 'CARPATHIA ARRIVES', 0.1), ('ABOUT 710 SURVIVED', 'MORE THAN 1,500 DIED', 0.55), ('18 APRIL', 'CARPATHIA REACHES NEW YORK', 0.85)], mood='hope', amb=['sea']),
 'ti14': dict(card=('CHAPTER 14', 'THE INQUIRIES'), shots=[('TC6', 0, 14), ('TB4', 0, 16), ('TB2', 0, 16)],
             caps=[('US SENATE · BRITISH WRECK COMMISSIONER', 'THE INQUIRIES', 0.12), ('1914 · SOLAS', 'LIFEBOATS FOR EVERYONE · INTERNATIONAL ICE PATROL', 0.7)], mood='calm', amb=['wind']),
 'ti15': dict(card=('CHAPTER 15', 'THE WRECK'), shots=[('TD6', 0, 18), ('TD6b', 0, 18), ('TD7', 0, 16)],
             caps=[('1 SEPTEMBER 1985', 'THE WRECK IS FOUND · 3,800 M DEEP', 0.2)], mood='hope', amb=['sea'], endcard=True),
}
def shot_file(s):
    fs = sorted(f for f in glob.glob(f'out/tq/{s}_*.mov') if '.raw.' not in f); n = sum(1 for f in fs if os.path.exists(f[:-4] + '.done'))
    need = -(-int(DURS[s] * 24) // 168)
    if n < need: raise SystemExit(f'{s}: {n}/{need} chunks rendered')
    lst = f'out/ticut/{s}.txt'; open(lst, 'w').write(''.join(f"file '{os.path.abspath(f)}'\n" for f in fs[:need])); return lst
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
        still([('TITANIC', SB, 110, 0.3, 30), ('15 APRIL 1912', MD, 36, 0.5, 0)], 0.46, f'{W}/end.png'); ov.append((f'{W}/end.png', LC - 5.6, 5.0))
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
