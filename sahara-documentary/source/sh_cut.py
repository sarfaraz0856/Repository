# Sahara: cut one chapter (or the cold open) from the rendered shots, place the narration, add the chapter card
# and captions, synthesise the score, mix and encode. Usage: python3 sh_cut.py sh3 [sh4 ...]
# Output: out/shcut/<sec>.mp4 (1080p, -15 LUFS) and out/shcut/<sec>.json (timing, used for the subtitles).
import sys, os, json, glob, subprocess
import numpy as np
from PIL import Image, ImageFilter
from scipy.io import wavfile
sys.path.insert(0, os.getcwd())
from titles2 import layer
S = '/tmp/claude-0/s/574460277321/scratchpad'; DOC = f'{S}/doc'
OUT = 'out/shcut'; os.makedirs(OUT, exist_ok=True)
SB, MD, RG = 'InterDisplay-SemiBold.otf', 'InterDisplay-Medium.otf', 'InterDisplay-Regular.otf'; XB = 'InterDisplay-ExtraBold.otf'
Z = 'ZA1 ZA2 ZA3 ZA4 ZB1 ZB2 ZB3 ZC1 ZC2 ZC3 ZC4 ZD1 ZD2 ZD3 ZE1 ZE2 ZF1 ZF2 ZF3 ZG1 ZG2 ZG3 ZH1 ZH2 ZI1 ZI2 ZK1 ZK2 ZL1 ZL2 ZL3 ZM1 ZM2 ZN1 ZN2 ZO1 ZO2 ZO3 ZP1 ZP2 ZQ1 ZQ2 ZR1'.split()
DURS = dict({k: 16 for k in Z}, INFO_map=12, INFO_lake=12, INFO_wobble=12.5, INFO_monsoon=12, INFO_timeline=12.5, INFO_dust=12)
C = {
 'sh0': dict(card=None, shots=[('ZA1', 0, 16), ('ZD2', 2, 12), ('ZC2', 2, 10), ('ZG1', 3, 15)],
             caps=[('SAHARA', '9.2 MILLION KM² OF SAND AND ROCK', 0.03), ('7,000 YEARS AGO', 'LAKES · RIVERS · HIPPOS', 0.4), ('WHAT TURNED IT INTO A DESERT?', '', 0.7)],
             mood='calm', amb=['wind'], ev=[('riser', 'ZG1', 5, 9)], t0=1.2, title='SAHARA', sub='THE DESERT THAT WAS ONCE GREEN', scope=True),
 'sh1': dict(card=('CHAPTER 1', 'A SEA OF SAND'), shots=[('ZA2', 0, 16), ('INFO_map', 0, 12), ('ZA4', 0, 16)],
             caps=[('9.2 MILLION KM²', 'THE LARGEST HOT DESERT ON EARTH', 0.08), ('11 COUNTRIES', 'FROM THE ATLANTIC TO THE RED SEA', 0.62), ('ALMOST 3× INDIA', '', 0.84)], mood='calm', amb=['wind']),
 'sh2': dict(card=('CHAPTER 2', 'NOT ONLY SAND'), shots=[('ZB1', 0, 16), ('ZB2', 0, 16), ('ZB3', 0, 16)],
             caps=[('ONLY ~25% IS SAND', 'THE REST IS ROCK AND GRAVEL', 0.08), ('DUNES UP TO 180 M', '', 0.27), ('EMI KOUSSI · 3,415 M', 'THE HIGHEST PEAK OF THE SAHARA', 0.46), ('SNOW · AÏN SEFRA', 'ALGERIA', 0.74)], mood='calm', amb=['wind']),
 'sh3': dict(card=('CHAPTER 3', 'THE SWIMMERS ON THE ROCK'), shots=[('ZC1', 0, 16), ('ZC2', 0, 16), ('ZC4', 0, 16), ('ZC3', 0, 16)],
             caps=[('GILF KEBIR · EGYPT', '1933 · LÁSZLÓ ALMÁSY', 0.08), ('CAVE OF SWIMMERS', '', 0.3), ("TASSILI N'AJJER · ALGERIA", '15,000+ PAINTINGS AND ENGRAVINGS', 0.72)], mood='tense', amb=['wind', 'room']),
 'sh4': dict(card=('CHAPTER 4', 'THE GREEN SAHARA'), shots=[('ZD1', 0, 16), ('ZD2', 0, 16), ('ZD3', 0, 16)],
             caps=[('11,000 – 5,000 YEARS AGO', 'THE AFRICAN HUMID PERIOD', 0.08), ('GRASS · LAKES · RIVERS', '', 0.4), ('HIPPOS · GIRAFFES · ELEPHANTS', '', 0.7)], mood='hope', amb=['birds', 'wind']),
 'sh5': dict(card=('CHAPTER 5', 'LAKE MEGA-CHAD'), shots=[('ZE1', 0, 16), ('INFO_lake', 0, 12), ('ZE2', 0, 16)],
             caps=[('LAKE MEGA-CHAD', '~360,000 KM²', 0.08), ('160 M+ DEEP', '', 0.62), ('LAKE CHAD', 'ALL THAT IS LEFT TODAY', 0.82)], mood='calm', amb=['sea', 'birds'], ev=[('wave', 'ZE1', 2, 10)]),
 'sh6': dict(card=('CHAPTER 6', 'THE PEOPLE OF GOBERO'), shots=[('ZF1', 0, 16), ('ZF2', 0, 16), ('ZF3', 0, 16)],
             caps=[('GOBERO · NIGER', 'FOUND IN 2000', 0.08), ('~200 GRAVES', 'UP TO 10,000 YEARS OLD', 0.36), ('A PEOPLE OF THE LAKE', '', 0.74)], mood='tense', amb=['wind']),
 'sh7': dict(card=('CHAPTER 7', 'THE WOBBLE OF THE EARTH'), shots=[('ZQ1', 0, 16), ('INFO_wobble', 0, 12.5), ('ZQ2', 0, 16)],
             caps=[('AXIAL PRECESSION', 'THE EARTH WOBBLES LIKE A SPINNING TOP', 0.08), ('ONE CIRCLE ≈ 26,000 YEARS', '', 0.72)], mood='calm', amb=['night', 'wind']),
 'sh8': dict(card=('CHAPTER 8', 'THE PATH OF THE RAIN'), shots=[('ZR1', 0, 16), ('INFO_monsoon', 0, 12), ('ZG2', 0, 16)],
             caps=[('WEST AFRICAN MONSOON', '', 0.08), ('THE RAIN BELT MOVES NORTH', '', 0.6), ('200+ GREEN PHASES', 'IN THE LAST 8 MILLION YEARS', 0.84)], mood='hope', amb=['wind'],
             ev=[('spray', 'ZR1', 0, 16), ('riser', 'ZG2', 3, 10)]),
 'sh9': dict(card=('CHAPTER 9', 'WHEN THE RAIN STOPPED'), shots=[('ZG1', 0, 16), ('ZH1', 0, 16), ('ZH2', 0, 16)],
             caps=[('~5,500 YEARS AGO', 'THE MONSOON RETREATS', 0.08), ('WITHIN A FEW CENTURIES', 'IN SOME REGIONS', 0.5), ('LAKES DRY UP', '', 0.72)], mood='dark', amb=['wind'], ev=[('riser', 'ZG1', 3, 10)]),
 'sh10': dict(card=('CHAPTER 10', 'TOWARDS THE NILE'), shots=[('ZH2', 6, 16), ('INFO_timeline', 0, 12.5), ('ZI1', 0, 16), ('ZI2', 0, 16)],
             caps=[('PEOPLE FOLLOW THE WATER', '', 0.08), ('THE NILE VALLEY', '', 0.5), ('EGYPT · ~3100 BCE', 'THE FIRST KINGDOM ON THE NILE', 0.76)], mood='hope', amb=['wind', 'birds']),
 'sh11': dict(card=('CHAPTER 11', 'UNDER THE SAND'), shots=[('ZK1', 0, 16), ('ZD1', 4, 16), ('ZK2', 0, 16), ('ZA4', 4, 16)],
             caps=[('1981 · SPACE SHUTTLE RADAR', '', 0.08), ('BURIED RIVERS', 'UNDER THE SAND', 0.3), ('NUBIAN AQUIFER', 'FOSSIL WATER', 0.62)], mood='tense', amb=['wind'], ev=[('tick', 'ZK1', 2, 11)]),
 'sh12': dict(card=('CHAPTER 12', 'WHALES IN THE DESERT'), shots=[('ZL1', 0, 16), ('ZL2', 0, 16), ('ZL3', 0, 16)],
             caps=[('WADI AL-HITAN · EGYPT', 'VALLEY OF THE WHALES', 0.08), ('40 MILLION YEARS AGO', 'THIS WAS A SEA', 0.4), ('BASILOSAURUS', 'ABOUT 18 M LONG', 0.72)], mood='calm', amb=['wind'], ev=[('wave', 'ZL2', 0, 16)]),
 'sh13': dict(card=('CHAPTER 13', 'THE CAMEL CARAVANS'), shots=[('ZM1', 0, 16), ('ZA3', 0, 16), ('ZM2', 0, 16), ('ZM1', 6, 16)],
             caps=[('TRANS-SAHARAN TRADE', '', 0.08), ('SALT FOR GOLD', '', 0.32), ('TIMBUKTU', '', 0.56), ('MANSA MUSA · 1324', '', 0.8)], mood='hope', amb=['wind']),
 'sh14': dict(card=('CHAPTER 14', 'THE DUST THAT FEEDS A FOREST'), shots=[('ZH1', 2, 10), ('ZN1', 0, 16), ('INFO_dust', 0, 12), ('ZN2', 0, 16)],
             caps=[('BODÉLÉ DEPRESSION · CHAD', 'THE DRY BED OF LAKE MEGA-CHAD', 0.08), ('SAHARA → AMAZON', 'ACROSS THE ATLANTIC', 0.6), ('~2.8 CRORE TONNES A YEAR', 'NASA SATELLITE DATA', 0.84)], mood='calm', amb=['wind'], ev=[('riser', 'ZN1', 0, 12)]),
 'sh15': dict(card=('CHAPTER 15', 'LIFE IN THE DESERT'), shots=[('ZO1', 0, 16), ('ZO2', 0, 16), ('ZO3', 0, 16)],
             caps=[('OASIS', 'DATE PALMS', 0.08), ('FENNEC FOX', '', 0.42), ('THE TUAREG', '', 0.74)], mood='calm', amb=['wind', 'night']),
 'sh16': dict(card=('CHAPTER 16', 'THE GROWING DESERT'), shots=[('ZP2', 0, 16), ('ZB1', 4, 14), ('ZP1', 0, 16), ('ZK2', 6, 14)],
             caps=[('+10% SINCE 1920', 'THE SAHARA IS GROWING', 0.08), ('THE SAHEL', '', 0.4), ('GREAT GREEN WALL', '8,000 KM ACROSS AFRICA', 0.62)], mood='tense', amb=['wind']),
 'sh17': dict(card=('CHAPTER 17', 'THE SAHARA WILL BE GREEN AGAIN'), shots=[('ZQ1', 6, 16), ('ZG3', 0, 16), ('ZA1', 4, 16), ('ZO3', 4, 16)],
             caps=[('THE CYCLE CONTINUES', '', 0.08), ('IN ~10,000+ YEARS', 'THE SAHARA WILL BE GREEN AGAIN', 0.42)], mood='hope', amb=['wind', 'night'], ev=[('riser', 'ZG3', 3, 10)], endcard=True),
}
def shot_file(s):
    if s.startswith('INFO_'): return os.path.abspath(f'out/shinfo/{s[5:]}.mp4')
    fs = sorted(f for f in glob.glob(f'out/kq/{s}_*.mov') if '.raw.' not in f); n = sum(1 for f in fs if os.path.exists(f[:-4] + '.done'))
    need = -(-int(DURS[s] * 24) // 168)
    if n < need: raise SystemExit(f'{s}: {n}/{need} chunks rendered')
    lst = f'out/shcut/{s}.txt'; open(lst, 'w').write(''.join(f"file '{os.path.abspath(f)}'\n" for f in fs[:need])); return lst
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
        still([('SAHARA', SB, 120, 0.3, 30), ('ITIHAAS KE SAAYE', MD, 34, 0.5, 0)], 0.46, f'{W}/end.png'); ov.append((f'{W}/end.png', LC - 5.6, 5.0))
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
