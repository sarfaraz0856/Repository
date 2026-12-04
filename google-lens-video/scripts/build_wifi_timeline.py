"""Builds src/wifi/timeline.json for the Wi-Fi & Internet sample (~30 s @ 30 fps): narration cues + word-anchored beats."""
import json, math, os, subprocess

ROOT = os.path.join(os.path.dirname(__file__), '..')
FPS = 30
lines = json.load(open(os.path.join(ROOT, 'wifi', 'narration', 'scene1.json')))['scenes'][0]['lines']
VO = os.path.join(ROOT, 'public', 'wifi', 'vo')


def dur(p):
    if not os.path.exists(p):
        return None
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)


LEAD, GAP = 1.0, 0.5
cues, t = [], LEAD
for i, l in enumerate(lines):
    d = dur(os.path.join(VO, f's1_{i + 1}.wav')) or len(l['say']) / 13.5
    cues.append({'file': f'wifi/vo/s1_{i + 1}.wav', 'text': l['hi'], 'from': round(t * FPS), 'dur': math.ceil(d * FPS)})
    t += d + (GAP + 0.4 if i == 3 else GAP)
end_speech = cues[-1]['from'] + cues[-1]['dur']
TOTAL = max(900, end_speech + 90)


def w(i, word):
    c = cues[i]; idx = c['text'].find(word); assert idx >= 0, word
    return round(c['from'] + c['dur'] * idx / len(c['text']))


c = [q['from'] for q in cues]
B = {'click': w(0, 'Play'), 'plays': w(0, 'चलने'),
     'zoom': c[1], 'km': w(1, 'हज़ारों'), 'server': w(1, 'Server'),
     'dive': c[2] - 6, 'cable': w(2, 'Cables'), 'light': w(2, 'Light'), 'city': w(2, 'शहर'),
     'router': w(3, 'Router'), 'waves': w(3, 'Radio'), 'device': w(3, 'Device'),
     'title': c[4] + 2, 'step': w(4, 'Step'), 'end': TOTAL}
os.makedirs(os.path.join(ROOT, 'src', 'wifi'), exist_ok=True)
json.dump({'fps': FPS, 'durationInFrames': TOTAL, 'cues': cues, 'beats': B}, open(os.path.join(ROOT, 'src', 'wifi', 'timeline.json'), 'w'), ensure_ascii=False, indent=1)
print(B); print(f'speech ends {end_speech / FPS:.1f} s, total {TOTAL / FPS:.1f} s')
