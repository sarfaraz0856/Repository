# contact sheet of a cut section: one frame every STEP seconds. Usage: python3 mh_sheet.py SEC [STEP]
import sys, subprocess, json
from PIL import Image
s = sys.argv[1]; step = float(sys.argv[2]) if len(sys.argv) > 2 else 7
LC = json.load(open(f'out/mhcut/{s}.json'))['LC']; ts = [2 + i * step for i in range(int((LC - 3) / step) + 1)]
ims = []
for t in ts:
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', f'out/mhcut/{s}.mp4', '-frames:v', '1', '-vf', 'scale=480:270', 'out/mhchk/f.png'], check=True); ims.append(Image.open('out/mhchk/f.png').copy())
im = Image.new('RGB', (1920, 270 * ((len(ims) + 3) // 4)))
for i, x in enumerate(ims): im.paste(x, ((i % 4) * 480, (i // 4) * 270))
im.save(f'out/mhchk/{s}.jpg', quality=82)
