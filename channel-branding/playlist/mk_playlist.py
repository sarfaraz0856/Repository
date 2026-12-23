# Playlist cover for all the full documentaries (1280x720): four scene strips, a dark band and a generic series title.
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter
import numpy as np
R = '/home/user/Repository'; S = '/tmp/claude-0/-home-user-Repository/b4b3560f-6a95-5352-8f12-41136e99024b/scratchpad'
HI = '/usr/share/fonts/truetype/freefont/FreeSansBold.ttf'; IN = '/usr/share/fonts/opentype/inter/'
Y, W, RED = (255, 214, 0), (255, 255, 255), (214, 30, 30)
def strip(path, box, cx):
    im = Image.open(path).convert('RGB')
    if box: im = im.crop(box)
    im = im.resize((int(720 * im.width / im.height), 720), Image.LANCZOS)
    x = int(min(max(cx * im.width - 160, 0), im.width - 320)); im = im.crop((x, 0, x + 320, 720))
    im = ImageEnhance.Brightness(im).enhance(1.25); return ImageEnhance.Contrast(im).enhance(1.2)
P = [(f'{R}/chernobyl-documentary/thumbnail_frame.jpg', None, 0.5, 'CHERNOBYL'),
     (f'{R}/bhopal-documentary/youtube/Bhopal-Documentary-Thumbnail-A.jpg', (700, 0, 1280, 720), 0.55, 'BHOPAL'),
     (f'{S}/thumb_fk/fa.png', None, 0.55, 'FUKUSHIMA'),
     (f'{S}/thumb_ti/c_TA6_168.png', None, 0.72, 'TITANIC')]
im = Image.new('RGB', (1280, 720))
for i, (p, b, cx, _) in enumerate(P): im.paste(strip(p, b, cx), (i * 320, 0))
a = np.zeros((720, 1280), np.float32); y = np.linspace(0, 1, 720)[:, None]
a[:] = np.clip(1 - np.abs(y - 0.42) / 0.36, 0, 1) ** 0.8 * 0.82; a = np.maximum(a, np.clip((y - 0.8) / 0.2, 0, 1) * 0.75)
im = Image.composite(Image.new('RGB', im.size), im, Image.fromarray((a * 255).astype(np.uint8)))
d = ImageDraw.Draw(im)
for i in range(1, 4): d.line([(i * 320, 0), (i * 320, 720)], fill=(0, 0, 0), width=4)
def text(xy, s, f, fill, sw=7):
    g = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(g).text((xy[0] + 5, xy[1] + 7), s, font=f, fill=(0, 0, 0, 210), anchor='ma', stroke_width=sw, stroke_fill=(0, 0, 0, 210))
    g = g.filter(ImageFilter.GaussianBlur(8)); im.paste(g, (0, 0), g)
    ImageDraw.Draw(im).text(xy, s, font=f, fill=fill, anchor='ma', stroke_width=sw, stroke_fill=(0, 0, 0))
text((640, 120), 'इतिहास के', ImageFont.truetype(HI, 96), W)
text((640, 225), 'बड़े हादसे', ImageFont.truetype(HI, 150), Y, 9)
f = ImageFont.truetype(IN + 'Inter-Black.otf', 44); s = 'FULL DOCUMENTARIES IN HINDI'
l, t, r, b = d.textbbox((640, 430), s, font=f, anchor='ma'); d = ImageDraw.Draw(im); d.rectangle((l - 26, t - 14, r + 26, b + 14), fill=RED); d.text((640, 430), s, font=f, fill=W, anchor='ma')
fl = ImageFont.truetype(IN + 'Inter-Black.otf', 30)
import sys
LAB = len(sys.argv) < 2
for i, (_, _, _, lab) in enumerate(P if LAB else []): text((i * 320 + 160, 660), lab, fl, W, 5)
im.save('Documentaries-Playlist-Cover.jpg' if LAB else 'Documentaries-Playlist-Cover-No-Names.jpg', quality=92)
