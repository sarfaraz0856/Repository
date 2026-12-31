# Remix the audio of finished chapters with voice priority (background held at least 10 dB under the narration) and
# swap it into the chapter file without touching the picture. Usage: python3 dn_remix.py dn0 [dn1 ...]
import sys, os, json, subprocess
S = '/tmp/claude-0/s/574460277321/scratchpad'; DOC = f'{S}/doc'; OUT = 'out/dncut'
for sec in sys.argv[1:]:
    W = f'{OUT}/{sec}'; LC = json.load(open(f'{OUT}/{sec}.json'))['LC']
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', f'{W}/score.wav', '-af', 'loudnorm=I=-19:TP=-3:LRA=20,aresample=48000', '-ac', '2', '-c:a', 'pcm_f32le', f'{DOC}/bed_{sec}.wav'], check=True)
    env = dict(os.environ, GAP='0.3', PRIO='10')
    subprocess.run(['python3', 'mix.py', 'G', sec, f'bed_{sec}.wav', os.path.abspath(f'{W}/mix2.wav'), '0.045', '0', 'full'], cwd=DOC, env=env, check=True, stdout=subprocess.DEVNULL)
    os.remove(f'{DOC}/bed_{sec}.wav')
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', f'{OUT}/{sec}.mp4', '-i', f'{W}/mix2.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-t', f'{LC:.3f}',
                    '-af', 'alimiter=limit=0.85:attack=5:release=120:level=disabled,loudnorm=I=-15:TP=-1.5:LRA=18,aresample=48000',
                    '-c:a', 'aac', '-b:a', '320k', '-ar', '48000', '-movflags', '+faststart', f'{OUT}/{sec}.tmp.mp4'], check=True)
    os.replace(f'{OUT}/{sec}.tmp.mp4', f'{OUT}/{sec}.mp4'); print('remixed', sec, flush=True)
