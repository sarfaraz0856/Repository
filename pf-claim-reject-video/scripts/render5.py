"""usage: render5.py out.mp4            -> full video using durs.json
          render5.py --sheet dir        -> final state of every shot as contact sheets (no video)"""
import sys, json, os, subprocess, numpy as np
sys.path.insert(0, '/root/pf5')
from gfx import *
import scenes
from PIL import Image
FPS = 30; XF = 8
def state_images(sh):
    c = C(scenes.BASE); scenes.chrome(c, sh['reason'])
    for f in sh['pre']: f(c)
    out = [(None, c.img())]                       # image before the first state (only used when first frac > 0)
    for frac, f in sh['states']:
        f(c); out.append((frac, c.img()))
    return out
if sys.argv[1] == '--sheet':
    d = sys.argv[2]; os.makedirs(d, exist_ok=True); ims = []
    sel = [int(x) for x in sys.argv[3].split(',')] if len(sys.argv) > 3 else range(1, len(scenes.SHOTS) + 1)
    for i in sel:
        im = state_images(scenes.SHOTS[i - 1])[-1][1].resize((640, 360), Image.LANCZOS); ims.append(im)
    for k in range(0, len(ims), 12):
        sheet = Image.new('RGB', (1920, 1440)); 
        for j, im in enumerate(ims[k:k + 12]): sheet.paste(im, ((j % 3) * 640, (j // 3) * 360))
        sheet.save(f'{d}/sheet{k // 12}.jpg', quality=85)
    print('sheets', len(ims)); sys.exit()
out = sys.argv[1]; D = json.load(open(os.environ.get('DURS', '/root/pf5/durs.json'))); assert len(D) == len(scenes.SHOTS)
NSH = int(os.environ.get('NSHOTS', len(D))); D = D[:NSH]
total = sum(round(d * FPS) for d in D)
ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
prev = None; g = 0
for i, (sh, d) in enumerate(zip(scenes.SHOTS, D)):
    n = round(d * FPS); st = state_images(sh); arrs = [np.asarray(im, np.uint8) for _, im in st]
    starts = [0] + [min(n - 1, int(fr * n)) for fr, _ in st[1:]]          # frame at which each image becomes current
    cur = prev if prev is not None else arrs[0]; k = 0; fade_from = None; fade_t = 0
    # image 0 shows from frame 0 (cross-fading from the previous shot); later images cross-fade in at their start frames
    seq = list(zip(starts, arrs))
    if len(seq) > 1 and seq[1][0] == 0: seq = seq[1:]                         # first state at fraction 0: skip the empty base
    idx = -1; base = prev if prev is not None else seq[0][1]; tgt = base; t0 = -999
    for f in range(n):
        while idx + 1 < len(seq) and seq[idx + 1][0] <= f:
            idx += 1; base = tgt if f - t0 >= XF else frame; tgt = seq[idx][1]; t0 = f
        a = min(1.0, (f - t0 + 1) / XF)
        frame = tgt if a >= 1 else (base.astype(np.float32) * (1 - a) + tgt.astype(np.float32) * a).astype(np.uint8)
        fr = frame.copy(); x = int(W * (g + 1) / total); fr[H - 8:, :, :] = (fr[H - 8:, :, :] * 0.4).astype(np.uint8); fr[H - 8:, :x] = TEAL
        ff.stdin.write(fr.tobytes()); g += 1
    prev = tgt; print('shot', i + 1, n, flush=True)
ff.stdin.close(); ff.wait(); print('frames', g, 'sec', g / FPS)
