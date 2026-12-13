from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter
import numpy as np, sys
IN = '/usr/share/fonts/opentype/inter/'; HI = '/usr/share/fonts/truetype/freefont/FreeSansBold.ttf'
def base(p, bright=1.5, contrast=1.25, shift=0, side='left', dark=0.8, Z=1.25):
    im = Image.open(p).convert('RGB').resize((1280, 720), Image.LANCZOS)
    if shift:
        big = im.resize((int(1280 * Z), int(720 * Z)), Image.LANCZOS); cx = (big.width - 1280) // 2 + shift; cx = max(0, min(big.width - 1280, cx))
        cy = (big.height - 720) if Z > 1.3 else (big.height - 720) // 2; im = big.crop((cx, cy, cx + 1280, cy + 720))
    im = ImageEnhance.Brightness(im).enhance(bright); im = ImageEnhance.Contrast(im).enhance(contrast)
    im = ImageEnhance.Color(im).enhance(1.25)
    a = np.zeros((720, 1280), np.float32); x = np.linspace(0, 1, 1280)
    g = np.clip((0.62 - x) / 0.45, 0, 1) if side == 'left' else np.clip((x - 0.38) / 0.45, 0, 1)
    a[:] = g ** 1.3 * dark; a = np.maximum(a, np.clip((np.linspace(0, 1, 720) - 0.75) / 0.25, 0, 1)[:, None] * 0.5)
    sh = Image.fromarray((a * 255).astype(np.uint8)); return Image.composite(Image.new('RGB', im.size), im, sh)
def text(im, xy, s, font, fill, stroke=6, anchor='la', shadow=True):
    d = ImageDraw.Draw(im)
    if shadow:
        sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).text((xy[0] + 6, xy[1] + 8), s, font=font, fill=(0, 0, 0, 200), anchor=anchor, stroke_width=stroke, stroke_fill=(0, 0, 0, 200))
        im.paste(sh.filter(ImageFilter.GaussianBlur(8)), (0, 0), sh.filter(ImageFilter.GaussianBlur(8)))
    d.text(xy, s, font=font, fill=fill, anchor=anchor, stroke_width=stroke, stroke_fill=(0, 0, 0))
def box(im, xy, s, font, bg, fg=(255, 255, 255), pad=(22, 12)):
    d = ImageDraw.Draw(im); l, t, r, b = d.textbbox(xy, s, font=font)
    d.rectangle((l - pad[0], t - pad[1], r + pad[0], b + pad[1]), fill=bg); d.text(xy, s, font=font, fill=fg)
Y = (255, 214, 0); W = (255, 255, 255); RED = (214, 30, 30)
G = (255, 205, 80)
# A: the eruption column over Vesuvius – text left
im = base(sys.argv[1], 1.0, 1.5, shift=-380, side='left', dark=0.8, Z=1.35).convert('RGB')
text(im, (55, 55), 'POMPEII', ImageFont.truetype(IN + 'InterDisplay-Black.otf', 170), G, 8)
text(im, (55, 255), 'एक दिन में', ImageFont.truetype(HI, 104), W, 7)
text(im, (55, 385), 'दफ़न शहर', ImageFont.truetype(HI, 124), W, 7)
box(im, (70, 610), '79 AD  •  VESUVIUS ERUPTS', ImageFont.truetype(IN + 'Inter-Black.otf', 40), RED)
im.save('Pompeii-Documentary-Thumbnail-A.jpg', quality=92)
# B: the glowing surge at night – text across the top
im = base(sys.argv[2], 1.25, 1.25, side='right', dark=0.0).convert('RGB')
a2 = np.clip((0.42 - np.linspace(0, 1, 720)) / 0.42, 0, 1)[:, None] * np.ones((1, 1280)) * 0.6
im = Image.composite(Image.new('RGB', im.size), im, Image.fromarray((a2 * 255).astype(np.uint8)))
text(im, (640, 30), 'जब पहाड़ फट पड़ा', ImageFont.truetype(HI, 100), Y, 7, anchor='ma')
text(im, (640, 160), 'पॉम्पेई की असली कहानी', ImageFont.truetype(HI, 72), W, 6, anchor='ma')
f = ImageFont.truetype(IN + 'Inter-Black.otf', 60); d = ImageDraw.Draw(im); s2 = 'POMPEII 79 AD'
l, t, r, b = d.textbbox((0, 0), s2, font=f); box(im, (640 - (r - l) // 2, 610), s2, f, RED)
im.save('Pompeii-Documentary-Thumbnail-B.jpg', quality=92)
# C: third image – text left
im = base(sys.argv[3], float(sys.argv[4]) if len(sys.argv) > 4 else 1.2, 1.45, shift=-380, side='left', dark=0.75, Z=1.35).convert('RGB')
text(im, (55, 60), '1,700 साल', ImageFont.truetype(HI, 120), Y, 8)
text(im, (55, 215), 'राख के नीचे', ImageFont.truetype(HI, 116), W, 7)
box(im, (70, 590), 'THE LOST CITY OF POMPEII', ImageFont.truetype(IN + 'Inter-Black.otf', 52), RED)
im.save('Pompeii-Documentary-Thumbnail-C.jpg', quality=92)
s = Image.new('RGB', (1920, 360)); [s.paste(Image.open(f'Pompeii-Documentary-Thumbnail-{k}.jpg').resize((640, 360)), (i * 640, 0)) for i, k in enumerate('ABC')]; s.save('prev.jpg')
