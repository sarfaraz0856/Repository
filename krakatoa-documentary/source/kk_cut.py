# Krakatoa: cut one chapter (or the cold open) from the rendered shots, place the narration, add the chapter card
# and captions, synthesise the score, mix and encode. Usage: python3 kk_cut.py kk3 [kk4 ...]
# Output: out/kkcut/<sec>.mp4 (1080p, -15 LUFS) and out/kkcut/<sec>.json (timing, used for the subtitles).
import sys, os, json, glob, subprocess
import numpy as np
from PIL import Image, ImageFilter
from scipy.io import wavfile
sys.path.insert(0, os.getcwd())
from titles2 import layer
S = '/tmp/claude-0/s/574460277321/scratchpad'; DOC = f'{S}/doc'
OUT = 'out/kkcut'; os.makedirs(OUT, exist_ok=True)
SB, MD, RG = 'InterDisplay-SemiBold.otf', 'InterDisplay-Medium.otf', 'InterDisplay-Regular.otf'; XB = 'InterDisplay-ExtraBold.otf'
DURS = dict(KA1=16, KA2=16, KA3=16, KB1=16, KB2=16, KB3=16, KC1=16, KD1=16, KD2=16, KD3=18, KE1=16, KE2=16, KE3=16, KF1=16, KF2=18, KF3=14,
            KH1=16, KH2=16, KH3=16, KH4=16, KI1=16, KJ1=16, KK1=16, KK2a=12, KK2b=12, KL1=16, KL2=16, KM1=16, KM2=16, KN1=14, KO1=16, KO2=16, KO3=18,
            INFO_map=12, INFO_timeline=12, INFO_sound=12, INFO_pressure=13, INFO_wave=11, INFO_island=11)
C = {
 'kk0': dict(card=None, shots=[('KE3', 0, 16), ('KF2', 0, 18), ('KH2', 0, 16), ('KH4', 0, 16)],
             caps=[('SUNDA STRAIT', '27 AUGUST 1883 · 10:02', 0.03), ('4,800 KM', 'THE BLAST WAS HEARD THAT FAR AWAY', 0.36), ('36,000+ LIVES', 'LOST TO THE ERUPTION AND THE WAVES', 0.66)],
             mood='dark', amb=['sea'], ev=[('boom', 'KE3', 3, 0.4), ('boom', 'KF2', 2.5, 1.0), ('quake', 'KF2', 2.5, 6), ('wave', 'KH2', 2, 12), ('riser', 'KH4', 4, 8), ('boom', 'KH4', 14, 0.5)],
             t0=1.2, title='KRAKATOA', sub='THE BLAST THE WHOLE WORLD HEARD · 1883', scope=True),
 'kk1': dict(card=('CHAPTER 1', 'ON THE RING OF FIRE'), shots=[('KA1', 0, 16), ('INFO_map', 0, 12), ('KA2', 0, 16), ('KB1', 0, 16)],
             caps=[('DUTCH EAST INDIES', 'TODAY: INDONESIA', 0.08), ('SUNDA STRAIT', 'JAVA · SUMATRA', 0.55), ('RING OF FIRE', '', 0.82)], mood='calm', amb=['sea', 'birds']),
 'kk2': dict(card=('CHAPTER 2', 'THE SLEEPING MOUNTAIN'), shots=[('KA3', 0, 16), ('KA2', 4, 16), ('KB2', 0, 16), ('KB3', 0, 16)],
             caps=[('RAKATA · DANAN · PERBOEWATAN', 'THREE PEAKS, ONE ISLAND', 0.08), ('813 M', 'THE HIGHEST PEAK', 0.3), ('1680', 'THE LAST KNOWN ERUPTION', 0.6)], mood='calm', amb=['birds', 'wind']),
 'kk3': dict(card=('CHAPTER 3', 'THE FIRST KNOCK'), shots=[('KD1', 0, 16), ('KB2', 2, 16), ('KC1', 0, 16), ('KB3', 0, 14), ('KD1', 6, 16)],
             caps=[('20 MAY 1883', 'PERBOEWATAN WAKES', 0.08), ('BATAVIA', '160 KM AWAY', 0.3), ('27 MAY', '~90 SIGHTSEERS ON THE VOLCANO', 0.6)], mood='tense', amb=['sea'],
             ev=[('boom', 'KD1', 2, 0.3), ('boom', 'KD1', 8, 0.25)]),
 'kk4': dict(card=('CHAPTER 4', 'A SUMMER OF WARNINGS'), shots=[('KD2', 0, 16), ('INFO_timeline', 0, 12), ('KC1', 4, 16), ('KD2', 4, 16)],
             caps=[('JUNE–JULY', 'THE ERUPTION GOES ON', 0.08), ('11 AUGUST', 'CAPTAIN H. J. G. FERZENAAR', 0.6), ('14 VENTS', 'SMOKING AT ONCE', 0.82)], mood='tense', amb=['wind'], ev=[('tick', 'KD2', 0, 16)]),
 'kk5': dict(card=('CHAPTER 5', 'SUNDAY, 26 AUGUST'), shots=[('KD3', 0, 18), ('KB1', 0, 16), ('KD3', 6, 18), ('KE2', 0, 16)],
             caps=[('26 AUGUST · 13:00', 'THE FINAL PHASE BEGINS', 0.08), ('~25 KM', 'THE BLACK CLOUD', 0.3), ('ANJER', 'JAVA COAST, ~50 KM AWAY', 0.55)], mood='tense', amb=['sea'],
             ev=[('boom', 'KD3', 1, 0.5), ('riser', 'KD3', 8, 10), ('quake', 'KE2', 2, 6)]),
 'kk6': dict(card=('CHAPTER 6', 'THE NIGHT OF TERROR'), shots=[('KE1', 0, 16), ('KE3', 0, 16), ('KE2', 0, 16), ('KE1', 6, 16), ('KE3', 8, 16)],
             caps=[('CHARLES BAL', 'A BRITISH BARQUE IN THE STRAIT', 0.08), ("ST ELMO'S FIRE", 'GLOWING MASTS', 0.3), ('26 AUGUST · EVENING', 'THE FIRST WAVES', 0.75)], mood='dark', amb=['sea', 'night'],
             ev=[('boom', 'KE3', 4, 0.4), ('quake', 'KE2', 1, 8), ('boom', 'KE2', 9, 0.3)]),
 'kk7': dict(card=('CHAPTER 7', 'THE MORNING EXPLOSIONS'), shots=[('KF1', 0, 16), ('KH1', 0, 16), ('KH3', 0, 16)],
             caps=[('27 AUGUST · 05:30', 'THE FIRST GREAT EXPLOSION', 0.1), ('06:44', 'THE SECOND', 0.35), ('ANJER · MERAK', 'THE FIRST GREAT WAVES', 0.62)], mood='dark', amb=['sea'],
             ev=[('boom', 'KF1', 3, 0.8), ('quake', 'KF1', 3, 5), ('wave', 'KH1', 8, 8), ('wave', 'KH3', 0, 16)]),
 'kk8': dict(card=('CHAPTER 8', '10:02 – THE LOUDEST SOUND'), shots=[('KF2', 0, 18), ('INFO_sound', 0, 12), ('KF3', 0, 14), ('KF1', 0, 16), ('KF2', 4, 14)],
             caps=[('10:02', 'THE BIGGEST EXPLOSION', 0.08), ('~172 DECIBELS', '160 KM AWAY', 0.45), ('NORHAM CASTLE', '"THE EARDRUMS OF OVER HALF MY CREW"', 0.62)], mood='dark', amb=['sea'],
             ev=[('boom', 'KF2', 2.5, 1.0), ('quake', 'KF2', 2.5, 8), ('boom', 'KF3', 5, 1.0), ('boom', 'KF1', 3, 0.6)]),
 'kk9': dict(card=('CHAPTER 9', 'SEVEN TIMES AROUND THE WORLD'), shots=[('KF1', 4, 16), ('INFO_pressure', 0, 13), ('KF2', 0, 18), ('KB3', 0, 14)],
             caps=[('AIR-PRESSURE WAVE', 'ABOUT 1,000 KM/H', 0.08), ('7 TIMES', 'RECORDED IN 5 DAYS', 0.55), ('BAROGRAPHS', 'IN LONDON, PARIS, WASHINGTON…', 0.8)], mood='tense', amb=['wind'], ev=[('riser', 'KF2', 0, 10)]),
 'kk10': dict(card=('CHAPTER 10', 'THE GIANT WAVES'), shots=[('KH1', 0, 16), ('KH3', 0, 16), ('INFO_wave', 0, 11), ('KH2', 0, 16), ('KH4', 0, 16)],
             caps=[('30+ METRES', 'THE HIGHEST WAVES', 0.08), ('ANJER · MERAK · TELOK BETONG', 'WIPED OUT', 0.6), ('BEROUW', 'A GUNBOAT CARRIED ~3 KM INLAND', 0.84)], mood='dark', amb=['sea'],
             ev=[('wave', 'KH1', 8, 8), ('wave', 'KH3', 0, 16), ('wave', 'KH2', 0, 16), ('quake', 'KH2', 6, 8), ('wave', 'KH4', 0, 16)]),
 'kk11': dict(card=('CHAPTER 11', 'FIRE ACROSS THE SEA'), shots=[('KI1', 0, 16), ('KF2', 6, 18), ('KJ1', 0, 14), ('KI1', 6, 16)],
             caps=[('PYROCLASTIC FLOWS', 'GAS + ASH AT HUNDREDS OF °C', 0.08), ('~40 KM', 'ACROSS THE SEA', 0.35), ('KETIMBANG, SUMATRA', '~1,000 LIVES', 0.65)], mood='dark', amb=['wind'],
             ev=[('riser', 'KI1', 0, 14), ('quake', 'KI1', 4, 10)]),
 'kk12': dict(card=('CHAPTER 12', 'DARKNESS AT NOON'), shots=[('KJ1', 0, 16), ('KF3', 0, 14), ('KJ1', 4, 16), ('KE1', 0, 12)],
             caps=[('27 AUGUST · NOON', 'DARKNESS FOR HUNDREDS OF KM', 0.08), ('MUD RAIN', '', 0.4), ('~20 KM³', 'ROCK THROWN OUT', 0.7)], mood='dark', amb=['wind', 'night']),
 'kk13': dict(card=('CHAPTER 13', 'THE ISLAND THAT VANISHED'), shots=[('KK2a', 0, 12), ('KK2b', 0, 12), ('INFO_island', 0, 11), ('KK1', 0, 16), ('KL2', 0, 12)],
             caps=[('2/3 OF THE ISLAND', 'GONE', 0.08), ('RAKATA', 'HALF A MOUNTAIN LEFT', 0.6), ('~250 M DEEP', 'THE SEA WHERE THE PEAKS STOOD', 0.82)], mood='calm', amb=['sea', 'wind']),
 'kk14': dict(card=('CHAPTER 14', 'COUNTING THE COST'), shots=[('KL1', 0, 16), ('KL2', 0, 16), ('KH4', 6, 16), ('KL1', 4, 16)],
             caps=[('36,417', 'THE OFFICIAL TOLL', 0.08), ('120,000+', 'SOME LATER ESTIMATES', 0.3), ('ANJER', 'THE TOWN GONE', 0.6)], mood='dark', amb=['wind', 'sea']),
 'kk15': dict(card=('CHAPTER 15', 'THE RED SKIES'), shots=[('KM1', 0, 16), ('KM2', 0, 16), ('KL2', 0, 16), ('KM1', 4, 16), ('KM2', 6, 16)],
             caps=[('NOVEMBER 1883', 'RED SKIES AROUND THE WORLD', 0.08), ('NEW YORK', 'FIRE BRIGADES CALLED OUT', 0.3), ('GREEN AND BLUE SUN', 'IN INDIA AND SRI LANKA', 0.55), ('~0.4 °C', 'THE NORTHERN SUMMER COOLED', 0.8)], mood='hope', amb=['sea', 'wind']),
 'kk16': dict(card=('CHAPTER 16', 'THE FIRST GLOBAL NEWS'), shots=[('KN1', 0, 14), ('KL2', 0, 16), ('KB2', 0, 16), ('KN1', 2, 14)],
             caps=[('TELEGRAPH', 'UNDERSEA CABLES', 0.08), ('27 AUGUST', 'NEWS REACHES EUROPE WITHIN HOURS', 0.4), ('THE FIRST GLOBAL NEWS EVENT', '', 0.78)], mood='calm', amb=['room'], ev=[('tick', 'KN1', 0, 14), ('tick', 'KN1', 2, 12)]),
 'kk17': dict(card=('CHAPTER 17', 'THE CHILD OF KRAKATOA'), shots=[('KK2b', 0, 12), ('KO1', 0, 16), ('KO2', 0, 16), ('KO1', 4, 16), ('KO3', 0, 18)],
             caps=[('1927', 'ANAK KRAKATAU RISES FROM THE SEA', 0.08), ('"CHILD OF KRAKATOA"', '', 0.28), ('22 DECEMBER 2018', 'ITS COLLAPSE SENDS A TSUNAMI · 400+ LIVES', 0.5), ('THE VOLCANO IS STILL ACTIVE', '', 0.74)], mood='hope', amb=['sea'],
             ev=[('boom', 'KO1', 2, 0.3), ('quake', 'KO2', 1, 6), ('wave', 'KO2', 2, 12)], endcard=True),
}
def shot_file(s):
    if s.startswith('INFO_'): return os.path.abspath(f'out/kinfo/{s[5:]}.mp4')
    fs = sorted(f for f in glob.glob(f'out/kq/{s}_*.mov') if '.raw.' not in f); n = sum(1 for f in fs if os.path.exists(f[:-4] + '.done'))
    need = -(-int(DURS[s] * 24) // 168)
    if n < need: raise SystemExit(f'{s}: {n}/{need} chunks rendered')
    lst = f'out/kkcut/{s}.txt'; open(lst, 'w').write(''.join(f"file '{os.path.abspath(f)}'\n" for f in fs[:need])); return lst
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
        still([('KRAKATOA', SB, 120, 0.3, 30), ('1883 · ITIHAAS KE SAAYE', MD, 34, 0.5, 0)], 0.46, f'{W}/end.png'); ov.append((f'{W}/end.png', LC - 5.6, 5.0))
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
