"""Split an mp4 into lossless keyframe-aligned parts under a size cap and verify the rejoin.
Usage: python3 split_parts.py <in.mp4> <out_dir> [cap_mb=21.8]   -> out_dir/part1.mp4.., join_list.txt; prints the video-stream MD5."""
import json, os, subprocess, sys
src, out = sys.argv[1], sys.argv[2]; cap = float(sys.argv[3]) * 1e6 if len(sys.argv) > 3 else 21.8e6
os.makedirs(out, exist_ok=True)
run = lambda *a: subprocess.run(a, capture_output=True, text=True, check=True).stdout
pk = json.loads(run('ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'packet=pts_time,size,flags', '-of', 'json', src))['packets']
dur = float(run('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src))
abytes = (os.path.getsize(src) - sum(int(p['size']) for p in pk)) / dur          # audio + container bytes per second
pk.sort(key=lambda p: float(p['pts_time']))
cuts, acc, t0, last_key = [], 0, 0.0, None
gops = []                                                                           # (start time, bytes) per GOP
for p in pk:
    if 'K' in p['flags']: gops.append([float(p['pts_time']), 0])
    gops[-1][1] += int(p['size'])
for i, (t, b) in enumerate(gops):
    end = gops[i + 1][0] if i + 1 < len(gops) else dur
    if acc and acc + b + (end - t0) * abytes > cap: cuts.append(t); acc = 0; t0 = t
    acc += b
if cuts and (dur - cuts[-1]) < 8 and len(cuts) > 1: cuts.pop()                      # avoid a tiny last part
for f in os.listdir(out):
    if f.startswith('part') and f.endswith('.mp4'): os.remove(os.path.join(out, f))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-c', 'copy', '-f', 'segment', '-segment_times', ','.join(f'{c:.6f}' for c in cuts),
                '-segment_start_number', '1', '-reset_timestamps', '1', os.path.join(out, 'part%d.mp4')], check=True)
n = len(cuts) + 1
open(os.path.join(out, 'join_list.txt'), 'w').write(''.join(f"file 'part{i}.mp4'\n" for i in range(1, n + 1)))
md5 = lambda *a: run('ffmpeg', '-v', 'error', *a, '-map', '0:v', '-c', 'copy', '-f', 'md5', '-').strip()
a = md5('-i', src); b = md5('-f', 'concat', '-safe', '0', '-i', os.path.join(out, 'join_list.txt'))
sizes = [os.path.getsize(os.path.join(out, f'part{i}.mp4')) / 1e6 for i in range(1, n + 1)]
print(f'{n} parts, max {max(sizes):.1f} MB, sizes', ' '.join(f'{s:.1f}' for s in sizes)); print('source', a, '| rejoined', b, '| match', a == b)
