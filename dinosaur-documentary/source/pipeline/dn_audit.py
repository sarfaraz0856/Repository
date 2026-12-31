# Final technical audit of the delivered MP4 and subtitles. Usage: python3 dn_audit.py KITDIR OUT.json
import sys, json, re, subprocess
K, OUT = sys.argv[1], sys.argv[2]; F = f'{K}/Dinosaur-Documentary-Hindi-1080p.mp4'
def run(a): return subprocess.run(a, capture_output=True, text=True)
R = {}
p = json.loads(run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', F]).stdout)
v = [s for s in p['streams'] if s['codec_type'] == 'video'][0]; a = [s for s in p['streams'] if s['codec_type'] == 'audio'][0]
R['file'] = dict(size=int(p['format']['size']), duration=float(p['format']['duration']), bitrate=int(p['format']['bit_rate']),
                 vcodec=v['codec_name'], profile=v['profile'], w=v['width'], h=v['height'], fps=v['r_frame_rate'], pix=v['pix_fmt'], frames=int(v['nb_frames']), vdur=float(v['duration']),
                 color=v.get('color_space'), acodec=a['codec_name'], sr=int(a['sample_rate']), ch=a['channels'], abr=int(a['bit_rate']), adur=float(a['duration']))
d = run(['ffmpeg', '-v', 'error', '-i', F, '-f', 'null', '-']); R['decode_errors'] = len([l for l in d.stderr.splitlines() if l.strip()]); R['decode_rc'] = d.returncode
o = run(['ffmpeg', '-hide_banner', '-nostats', '-i', F, '-vf', 'scale=320:-1,blackdetect=d=0.4:pix_th=0.10,freezedetect=n=0.002:d=3', '-an', '-f', 'null', '-']).stderr
R['black'] = [[float(x), float(y)] for x, y in re.findall(r'black_start:([\d.]+) black_end:([\d.]+)', o)]
R['freeze'] = [[float(x), float(y)] for x, y in zip(re.findall(r'freeze_start: ([\d.]+)', o), re.findall(r'freeze_duration: ([\d.]+)', o))]
def loud(ss=None, t=None):
    c = ['ffmpeg', '-hide_banner', '-nostats'] + (['-ss', str(ss), '-t', str(t)] if ss is not None else []) + ['-i', F, '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-']
    o = run(c).stderr; g = lambda k: float(re.findall(k + r':\s+(-?[\d.]+)', o)[-1]); return dict(I=g('I'), LRA=g('LRA'), TP=g('Peak'))
R['loud'] = loud()
T = json.load(open(f'{K}/timing.json')); ch = T['chapters'] + [[T['total'], 'end']]
R['chapters'] = [dict(t=a_, name=n, **loud(a_, b_ - a_)) for (a_, n), (b_, _) in zip(ch, ch[1:])]
o = run(['ffmpeg', '-hide_banner', '-nostats', '-i', F, '-vn', '-af', 'silencedetect=n=-50dB:d=1.0', '-f', 'null', '-']).stderr
R['silence'] = [[float(x), float(y)] for x, y in zip(re.findall(r'silence_start: ([\d.]+)', o), re.findall(r'silence_duration: ([\d.]+)', o))]
o = run(['ffmpeg', '-hide_banner', '-nostats', '-i', F, '-vn', '-af', 'astats=metadata=0', '-f', 'null', '-']).stderr
ov = o.split('Overall')[-1]; g = lambda k: float(re.findall(k + r': (-?[\d.e-]+)', ov)[0])
R['astats'] = dict(dc=g('DC offset'), peak=g('Peak level dB'), rms=g('RMS level dB'), flat=g('Flat factor'), nan=g('Number of NaNs'))
chs = re.findall(r'RMS level dB: (-?[\d.]+)', o); R['astats']['lr'] = [float(chs[0]), float(chs[1])]
def srt(pth):
    b = [x for x in open(pth, encoding='utf-8').read().strip().split('\n\n')]; cues = []
    tt = lambda s: int(s[:2]) * 3600 + int(s[3:5]) * 60 + int(s[6:8]) + int(s[9:12]) / 1000
    for x in b:
        l = x.split('\n'); a_, b_ = l[1].split(' --> '); cues.append((tt(a_), tt(b_), '\n'.join(l[2:])))
    return dict(cues=len(cues), overlaps=sum(1 for i in range(len(cues) - 1) if cues[i][1] > cues[i + 1][0]), bad=sum(1 for c in cues if c[1] <= c[0]),
                empty=sum(1 for c in cues if not c[2].strip()), maxlen=max(len(c[2]) for c in cues), first=cues[0][0], last=cues[-1][1], short=sum(1 for c in cues if c[1] - c[0] < 0.7),
                order=all(cues[i][0] <= cues[i + 1][0] for i in range(len(cues) - 1)))
R['srt_hi'] = srt(f'{K}/Dinosaur-Subtitles-Hindi.srt'); R['srt_en'] = srt(f'{K}/Dinosaur-Subtitles-English.srt')
json.dump(R, open(OUT, 'w'), indent=1); print(json.dumps({k: R[k] for k in ('file', 'decode_errors', 'loud', 'silence', 'astats', 'srt_hi', 'srt_en', 'freeze')}, indent=0)[:1500])
