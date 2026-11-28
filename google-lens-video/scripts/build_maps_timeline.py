"""Builds src/maps/timeline.json for the Google Maps sample (~30 s @ 30 fps): narration cues + word-anchored beats."""
import json, math, os, subprocess

ROOT = os.path.join(os.path.dirname(__file__), '..')
FPS = 30
lines = json.load(open(os.path.join(ROOT, 'maps', 'narration', 'scene1.json')))['scenes'][0]['lines']
VO = os.path.join(ROOT, 'public', 'maps', 'vo')


def dur(p):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)


LEAD, GAP = 0.7, 0.5
cues, t = [], LEAD
for i, l in enumerate(lines):
    d = dur(os.path.join(VO, f's1_{i + 1}.wav'))
    cues.append({'file': f'maps/vo/s1_{i + 1}.wav', 'text': l['hi'], 'from': round(t * FPS), 'dur': math.ceil(d * FPS)})
    t += d + (GAP + 0.3 if i == 3 else GAP)
end_speech = cues[-1]['from'] + cues[-1]['dur']
TOTAL = max(900, end_speech + 75)


def w(i, word):
    c = cues[i]; idx = c['text'].find(word); assert idx >= 0, word
    return round(c['from'] + c['dur'] * idx / len(c['text']))


c = [q['from'] for q in cues]
B = {'night': 0, 'dot': w(0, 'नए'), 'dest': w(0, 'दोस्त'), 'open': c[1], 'search': w(1, 'Address'), 'route': w(1, 'नीली'),
     'traffic': w(2, 'Traffic'), 'eta': w(2, 'बीस'), 'q1': w(3, 'कहाँ'), 'q2': w(3, 'रास्ता'), 'q3': w(3, 'Traffic कहाँ'),
     'title': c[4] + 4, 'end': TOTAL}
os.makedirs(os.path.join(ROOT, 'src', 'maps'), exist_ok=True)
json.dump({'fps': FPS, 'durationInFrames': TOTAL, 'cues': cues, 'beats': B}, open(os.path.join(ROOT, 'src', 'maps', 'timeline.json'), 'w'), ensure_ascii=False, indent=1)
print(B); print(f'speech ends {end_speech / FPS:.1f} s, total {TOTAL / FPS:.1f} s')
