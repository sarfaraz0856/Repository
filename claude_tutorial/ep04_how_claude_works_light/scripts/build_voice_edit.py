"""Re-time the edit around the generated voice lines and lay the voice track.
Usage: python3 build_voice_edit.py <timings_in.json> <voice_dir> <timings_out.json> <voice_track.wav> [--ids i1,i2] [--tempo 1.0] [--gap 0.25] [--scene-gap 0.6]
voice_dir holds <line id>.wav (48 kHz mono, Chatterbox output). Each line's slot becomes its spoken length + gap;
scenes are rebuilt from their lines. Lines with no wav keep their original length (reported)."""
import argparse, json, os, subprocess, tempfile
ap = argparse.ArgumentParser(); ap.add_argument('tin'); ap.add_argument('vdir'); ap.add_argument('tout'); ap.add_argument('wav')
ap.add_argument('--ids'); ap.add_argument('--tempo', type=float, default=1.0); ap.add_argument('--gap', type=float, default=0.25)
ap.add_argument('--scene-gap', type=float, default=0.6); ap.add_argument('--lead', type=float, default=0.4); ap.add_argument('--tail', type=float, default=3.0)
a = ap.parse_args()
T = json.load(open(a.tin)); ids = a.ids.split(',') if a.ids else [p['id'] for p in T['timings']]
dur = lambda f: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
tmp = tempfile.mkdtemp(prefix='ve_'); lines, placed, t = [], [], a.lead; prev_scene = None
for p in T['timings']:
    if p['id'] not in ids: continue
    if prev_scene and p['scene'] != prev_scene: t += a.scene_gap - a.gap
    q = dict(p); q['orig_dur'] = p.get('orig_dur') or (p['end'] - p['start'])
    f = os.path.join(a.vdir, p['id'] + '.wav')
    if os.path.exists(f):
        o = os.path.join(tmp, p['id'] + '.wav'); af = (f'atempo={a.tempo:.4f},' if abs(a.tempo - 1) > 0.003 else '') + 'aresample=48000,aformat=channel_layouts=mono'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f, '-af', af, o], check=True); d = dur(o); placed.append((t, o))
    else: d = p['end'] - p['start']; print('no voice for', p['id'], '(kept original length)')
    q['start'] = round(t, 3); q['end'] = round(t + d, 3); lines.append(q); t += d + a.gap; prev_scene = p['scene']
total = round(t - a.gap + a.tail, 3)
scenes = []
for q in lines:
    if scenes and scenes[-1]['id'] == q['scene']: scenes[-1]['end'] = round(q['end'] + 0.5, 3)
    else:
        prev = scenes[-1] if scenes else None
        scenes.append({'id': q['scene'], 'chapter': q['chapter'], 'start': round(q['start'] - (0.3 if prev else 0), 3), 'end': round(q['end'] + 0.5, 3)})
scenes[-1]['end'] = total
json.dump({'total': total, 'scenes': scenes, 'timings': lines}, open(a.tout, 'w'), ensure_ascii=False, indent=1)
inputs, filt = [], []
for k, (st, f) in enumerate(placed): inputs += ['-i', f]; ms = int(round(st * 1000)); filt.append(f'[{k}:a]adelay={ms}|{ms}[v{k}]')
filt.append(''.join(f'[v{k}]' for k in range(len(placed))) + f'amix=inputs={len(placed)}:normalize=0:dropout_transition=0,apad,atrim=0:{total},loudnorm=I=-16:TP=-2:LRA=9,aresample=48000[vo]')
subprocess.run(['ffmpeg', '-v', 'error', '-y', *inputs, '-filter_complex', ';'.join(filt), '-map', '[vo]', '-ac', '1', '-ar', '48000', a.wav], check=True)
print(f'total {total}s, {len(lines)} lines, {len(scenes)} scenes ->', a.tout, a.wav)
