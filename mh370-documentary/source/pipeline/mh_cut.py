# MH370: cut one chapter (or the cold open) from the rendered shots, place the narration, add the chapter card
# and captions, synthesise the score, mix and encode. Usage: python3 mh_cut.py mh3 [mh4 ...]   (DRY=1 prints the timing only)
# Output: out/mhcut/<sec>.mp4 (1080p, -15 LUFS) and out/mhcut/<sec>.json (timing, used for the subtitles).
import sys, os, json, glob, subprocess
import numpy as np
from PIL import Image, ImageFilter
from scipy.io import wavfile
sys.path.insert(0, os.getcwd())
from titles2 import layer
S = '/tmp/claude-0/s/574460277321/scratchpad'; DOC = f'{S}/doc'
OUT = 'out/mhcut'; os.makedirs(OUT, exist_ok=True)
SB, MD, RG = 'InterDisplay-SemiBold.otf', 'InterDisplay-Medium.otf', 'InterDisplay-Regular.otf'; XB = 'InterDisplay-ExtraBold.otf'
Z = 'MA1 MA2 MA3 MA4 MA5 MA6 MB1 MB2 MB3 MB4 MB5 MC1 MC2 MD1 MD2 MD3 ME1 ME2 ME3 ME4 MF1 MF2 MF3 MF4 MG1 MG2 MG3 MH1 MH2 MI1 MI2 MI3 MJ1 MK1 MK2 MK3'.split()
DURS = dict({k: 16 for k in Z}, INFO_route=16, INFO_turn=20, INFO_ping=22, INFO_arcs=30, INFO_search=22, INFO_drift=22)
GRADE = {}
C = {
 'mh0': dict(card=None, shots=[('MA4', 2, 14), ('MB1', 4, 14), ('MB5', 0, 12), ('ME4', 0, 10)],
             caps=[('8 MARCH 2014', '', 0), ('239 PEOPLE ON BOARD', '', 2), ('NEVER FOUND', '', 6)], mood='tense', amb=['night', 'wind'], ev=[('riser', 'MB1', 6, 5)], t0=1.2, title='MH370', sub='THE PLANE THAT VANISHED', scope=True),
 'mh1': dict(card=('CHAPTER 1', 'THAT NIGHT'), shots=[('MA1', 0, 9), ('INFO_route', 0, 16), ('MA1', 6, 16), ('MA5', 0, 16), ('MH1', 0, 14)],
             caps=[('BOEING 777', 'ONE OF THE MOST RELIABLE AIRLINERS', 2), ('227 PASSENGERS · 12 CREW', '', 5), ('CAPTAIN ZAHARIE AHMAD SHAH', '18,000+ FLYING HOURS', 8), ('FUEL FOR ABOUT 7½ HOURS', '', 11)], mood='calm', amb=['night', 'wind']),
 'mh2': dict(card=('CHAPTER 2', 'THE LAST WORDS'), shots=[('MA2', 0, 16), ('MA3', 0, 14), ('MB1', 0, 8.5), ('MH1', 2, 14), ('MA6', 0, 16), ('MA4', 4, 16)],
             caps=[('00:42', 'TAKE-OFF', 0), ('35,000 FEET', '', 2), ('TRANSPONDER', 'TELLS RADAR: WHO · HOW HIGH · HOW FAST', 6), ('01:07', 'LAST AUTOMATIC REPORT', 8), ('01:19', '"GOOD NIGHT. MALAYSIAN THREE SEVEN ZERO."', 12)], mood='calm', amb=['night', 'wind'], ev=[('riser', 'MA2', 2, 8)]),
 'mh3': dict(card=('CHAPTER 3', 'VANISHED'), shots=[('MB1', 2, 16), ('MA6', 2, 16), ('MH1', 0, 16), ('MB1', 10, 16), ('MA5', 4, 14)],
             caps=[('01:21', 'TRANSPONDER SIGNAL STOPS', 0), ('WAYPOINT IGARI', 'BETWEEN MALAYSIA AND VIETNAM', 2), ('NO DISTRESS CALL', '', 8)], mood='tense', amb=['night', 'room'], ev=[('tick', 'MB1', 2, 12)]),
 'mh4': dict(card=('CHAPTER 4', 'THE TURN BACK'), shots=[('MB2', 0, 16), ('MB3', 0, 14), ('INFO_turn', 0, 20), ('MB4', 0, 16), ('MB5', 0, 14)],
             caps=[('MILITARY RADAR', 'SEES ANYTHING THAT FLIES', 3), ('PENANG ISLAND', '', 9), ('02:22', 'LAST RADAR CONTACT', 11)], mood='tense', amb=['night', 'wind']),
 'mh5': dict(card=('CHAPTER 5', 'HOURS OF CONFUSION'), shots=[('MB1', 10, 16), ('MA1', 4, 16), ('MC1', 0, 16), ('MC2', 0, 16), ('MC2', 6, 16), ('MC1', 4, 14)],
             caps=[('17 MINUTES', 'THE RULE SAYS 5', 2), ('05:30', 'SEARCH ORDERED · 4 HOURS LATER', 6), ('SOUTH CHINA SEA', 'THE WRONG SEA', 8), ('ANDAMAN SEA', 'INDIA JOINS THE SEARCH', 11)], mood='tense', amb=['sea', 'wind']),
 'mh6': dict(card=('CHAPTER 6', 'A CLUE FROM SPACE'), shots=[('MD1', 0, 16), ('MD2', 0, 12), ('INFO_ping', 0, 22), ('MD1', 4, 16), ('MK2', 0, 12)],
             caps=[('36,000 KM UP', 'A COMMUNICATIONS SATELLITE', 0), ('08:19', 'THE LAST HANDSHAKE', 13), ('6 MORE HOURS IN THE AIR', '', 14)], mood='tense', amb=['night']),
 'mh7': dict(card=('CHAPTER 7', 'SEVEN ARCS'), shots=[('MD1', 8, 16), ('MD2', 2, 16), ('INFO_arcs', 0, 19.5), ('MD3', 0, 16), ('INFO_arcs', 19.5, 30)],
             caps=[('TIME = DISTANCE', '', 3), ('NORTH OR SOUTH?', '', 10)], mood='tense', amb=['night']),
 'mh8': dict(card=('CHAPTER 8', 'THE FINAL HOURS'), shots=[('ME1', 0, 16), ('ME2', 0, 16), ('MH1', 0, 10), ('ME3', 0, 16), ('ME4', 0, 16)],
             caps=[('SOUTH, FOR SIX HOURS', '', 2), ('2 PHONE CALLS', 'NO ANSWER', 4), ('08:19', 'FUEL RUNS OUT', 11), ('THE SEVENTH ARC', '', 14)], mood='dark', amb=['wind', 'sea']),
 'mh9': dict(card=('CHAPTER 9', 'THE BIGGEST SEARCH'), shots=[('ME4', 4, 12), ('INFO_search', 0, 9.8), ('MF1', 0, 16), ('MC2', 0, 10), ('MF3', 0, 16), ('MF2', 0, 16), ('MF4', 0, 16)],
             caps=[('24 MARCH 2014', '"THE FLIGHT ENDED IN THE SOUTHERN INDIAN OCEAN"', 0), ('30 DAYS', 'BLACK-BOX BEACON BATTERY', 8), ('4 KM DEEP', '', 11), ('120,000 KM² SEARCHED', '', 14), ('JANUARY 2017', 'SEARCH SUSPENDED', 18)], mood='dark', amb=['sea', 'wind'], ev=[('wave', 'MF1', 0, 16)]),
 'mh10': dict(card=('CHAPTER 10', 'THE SEA GIVES SOMETHING BACK'), shots=[('MC1', 6, 14), ('MG1', 0, 16), ('MG2', 0, 16), ('MG1', 6, 16), ('MG3', 0, 16)],
             caps=[('JULY 2015', 'RÉUNION ISLAND', 1), ('FLAPERON', 'PART OF THE WING', 5), ('CONFIRMED: MH370', '', 7), ('30+ PIECES FOUND', '3 CONFIRMED', 11)], mood='calm', amb=['sea', 'wind']),
 'mh11': dict(card=('CHAPTER 11', 'WHAT THE DEBRIS TELLS US'), shots=[('MG1', 10, 16), ('INFO_drift', 0, 22), ('MG2', 2, 16), ('ME4', 0, 16)],
             caps=[('SMALL, BROKEN PIECES', 'A HIGH-SPEED IMPACT', 8), ('INDICATIONS, NOT PROOF', '', 11)], mood='tense', amb=['sea', 'wind']),
 'mh12': dict(card=('CHAPTER 12', 'WHAT COULD HAVE HAPPENED?'), shots=[('MH1', 0, 16), ('MA4', 0, 16), ('MB3', 0, 16), ('MA5', 0, 16), ('MH1', 4, 16), ('MB5', 0, 14)],
             caps=[('POSSIBILITY 1', 'A TECHNICAL FAILURE', 3), ('POSSIBILITY 2', 'A DELIBERATE ACT', 8), ('POSSIBILITY 3', 'AN OUTSIDE HIJACKER', 14), ('NONE PROVEN', '', 16)], mood='dark', amb=['night', 'wind']),
 'mh13': dict(card=('CHAPTER 13', 'THE INVESTIGATION REPORT'), shots=[('MB1', 0, 9), ('MB3', 2, 14), ('MA1', 4, 16), ('MH2', 0, 16), ('MF3', 6, 16)],
             caps=[('JULY 2018', 'THE FINAL REPORT', 0), ('CAUSE: UNDETERMINED', '', 6), ('THE "BLACK BOXES"', 'FLIGHT DATA · COCKPIT VOICE', 9)], mood='tense', amb=['room', 'night']),
 'mh14': dict(card=('CHAPTER 14', 'THE SEARCH RESUMES'), shots=[('MI1', 0, 16), ('MI2', 0, 16), ('INFO_search', 9.5, 22), ('MI3', 0, 16), ('MF1', 2, 14)],
             caps=[('OCEAN INFINITY', '"NO FIND, NO FEE"', 1), ('UNDERWATER ROBOTS', '', 4), ('US$70 MILLION', 'IF THE AIRCRAFT IS FOUND', 10), ('DECEMBER 2026', 'SEARCH REPORTED TO HAVE RESUMED', 13)], mood='tense', amb=['sea', 'wind']),
 'mh15': dict(card=('CHAPTER 15', 'HOW FLYING CHANGED'), shots=[('MJ1', 0, 16), ('MK2', 0, 14), ('MA4', 6, 16), ('MH2', 4, 14), ('MH1', 6, 14)],
             caps=[('NO RADAR OVER THE OPEN OCEAN', '', 2), ('POSITION EVERY 15 MINUTES', 'EVERY MINUTE IN DISTRESS', 5), ('90-DAY BEACONS', '', 7), ('25-HOUR VOICE RECORDERS', '', 8)], mood='hope', amb=['night']),
 'mh16': dict(card=('CHAPTER 16', 'THE WAIT'), shots=[('MK1', 0, 16), ('MK2', 2, 16), ('MI3', 4, 16), ('MK3', 0, 16), ('MC1', 0, 12)],
             caps=[('239 FAMILIES', '', 0), ('8 MARCH · EVERY YEAR', '"KEEP SEARCHING"', 2), ('THE SEARCH GOES ON', '', 7)], mood='hope', amb=['night', 'sea'], endcard=True),
}
def shot_file(s):
    if s.startswith('INFO_'): return os.path.abspath(f'out/mhinfo/{s[5:]}.mp4')
    fs = sorted(f for f in glob.glob(f'out/kq/{s}_*.mov') if '.raw.' not in f); n = sum(1 for f in fs if os.path.exists(f[:-4] + '.done'))
    need = -(-int(DURS[s] * 24) // 168)
    if n < need: raise SystemExit(f'{s}: {n}/{need} chunks rendered')
    lst = f'out/mhcut/{s}.txt'; open(lst, 'w').write(''.join(f"file '{os.path.abspath(f)}'\n" for f in fs[:need])); return lst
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
    if os.environ.get('DRY'):
        print(sec, 'LC', LC, 'rate', round(r, 3), 'hold', round(hold, 2)); tt = 0
        for sh, a_, d, rr in segs: print('   %6.1f %-12s %s' % (tt, sh, ' '.join(str(i) for i in range(len(st)) if tt <= st[i] < tt + d))); tt += d
        return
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
        still([('MH370 · THE PLANE THAT VANISHED', SB, 76, 0.2, 30), ('ITIHAAS KE SAAYE', MD, 34, 0.5, 0)], 0.46, f'{W}/end.png'); ov.append((f'{W}/end.png', LC - 5.6, 5.0))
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
    env = dict(os.environ, GAP='0.3', PRIO='10')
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
