"""Builds src/atm/timeline.json for the ATM sample (~30 s @ 30 fps): narration cues + word-anchored beats."""
import json, math, os, subprocess

ROOT = os.path.join(os.path.dirname(__file__), '..')
FPS = 30
lines = json.load(open(os.path.join(ROOT, 'atm', 'narration', 'scene1.json')))['scenes'][0]['lines']
VO = os.path.join(ROOT, 'public', 'atm', 'vo')


def dur(p):
    if not os.path.exists(p):
        return None
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)


LEAD, GAP = 1.2, 0.45
cues, t = [], LEAD
for i, l in enumerate(lines):
    d = dur(os.path.join(VO, f's1_{i + 1}.wav')) or len(l['say']) / 13.5
    cues.append({'file': f'atm/vo/s1_{i + 1}.wav', 'text': l['hi'], 'from': round(t * FPS), 'dur': math.ceil(d * FPS)})
    t += d + (GAP + 0.45 if i in (0, 3) else GAP)
end_speech = cues[-1]['from'] + cues[-1]['dur']
TOTAL = max(900, end_speech + 75)


def w(i, word, k=0):
    c = cues[i]; idx = -1
    for _ in range(k + 1):
        idx = c['text'].find(word, idx + 1)
    assert idx >= 0, word
    return round(c['from'] + c['dur'] * idx / len(c['text']))


c = [q['from'] for q in cues]
B = {'street': w(0, 'सुनसान'), 'glow': w(0, 'ATM'),
     'zoom': c[1] - 8, 'card': w(1, 'Card'), 'pin': w(1, 'PIN'), 'secs': w(1, 'Seconds'), 'cash': w(1, 'नोट'),
     'net': c[2] - 8, 'km': w(2, 'किलोमीटर'), 'bank': w(2, 'Bank'), 'back': w(2, 'वापस'),
     'chkPin': w(3, 'PIN'), 'chkBal': w(3, 'Balance'), 'yes': w(3, 'हाँ'), 'count': w(3, 'नोट'),
     'title': c[4] - 4, 'card2': w(4, 'Card'), 'cash2': w(4, 'Cash'), 'end': TOTAL}
os.makedirs(os.path.join(ROOT, 'src', 'atm'), exist_ok=True)
json.dump({'fps': FPS, 'durationInFrames': TOTAL, 'cues': cues, 'beats': B}, open(os.path.join(ROOT, 'src', 'atm', 'timeline.json'), 'w'), ensure_ascii=False, indent=1)
print(B); print(f'speech ends {end_speech / FPS:.1f} s, total {TOTAL / FPS:.1f} s')
