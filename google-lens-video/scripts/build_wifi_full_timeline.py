"""Timeline for the full Wi-Fi & Internet video: scene 1 = the approved sample (unchanged),
scenes 2-13 laid out from real narration durations. Output: src/wifi/full_timeline.json"""
import json, math, os, subprocess

ROOT = os.path.join(os.path.dirname(__file__), '..')
FPS = 30
script = json.load(open(os.path.join(ROOT, 'wifi', 'narration', 'script_full.json')))
sample = json.load(open(os.path.join(ROOT, 'src', 'wifi', 'timeline.json')))
VO = os.path.join(ROOT, 'public', 'wifi', 'vo')
LEAD, GAP, TAIL = 1.5, 0.55, 1.2      # LEAD: chapter title animates in before the first line
TAIL_LAST = 7.0


def dur(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)


scenes = [{'id': 's1', 'title': script['scenes'][0]['title'], 'from': 0, 'dur': sample['durationInFrames'], 'cues': sample['cues']}]
cur = sample['durationInFrames']; est = 0
for si, s in enumerate(script['scenes'][1:]):
    t = cur / FPS + LEAD; cues = []
    for i, l in enumerate(s['lines']):
        name = f"{s['id']}_{i + 1}"; fp = os.path.join(VO, name + '.wav')
        if os.path.exists(fp): d = dur(fp)
        else: d = len(l['say']) / 13.5; est += 1
        cues.append({'file': f'wifi/vo/{name}.wav', 'text': l['hi'], 'from': round(t * FPS), 'dur': math.ceil(d * FPS)})
        t += d + GAP
    end = t - GAP + (TAIL_LAST if si == len(script['scenes']) - 2 else TAIL)
    n = round(end * FPS) - cur
    scenes.append({'id': s['id'], 'title': s['title'], 'from': cur, 'dur': n, 'cues': cues}); cur += n
json.dump({'fps': FPS, 'durationInFrames': cur, 'scenes': scenes}, open(os.path.join(ROOT, 'src', 'wifi', 'full_timeline.json'), 'w'), ensure_ascii=False, indent=1)
for s in scenes: print(f"{s['id']:4s} {s['from'] / FPS / 60:5.2f}m  len {s['dur'] / FPS:5.1f}s  {s['title']}")
print('total', cur, 'frames =', f'{cur / FPS / 60:.2f} min', f'({est} lines estimated)')
