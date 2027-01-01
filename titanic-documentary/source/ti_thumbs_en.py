from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter
import numpy as np, sys
IN = '/usr/share/fonts/opentype/inter/'; HI = '/usr/share/fonts/truetype/freefont/FreeSansBold.ttf'
def base(p, bright=1.5, contrast=1.25, shift=0, side='left', dark=0.8):
    im = Image.open(p).convert('RGB').resize((1280, 720), Image.LANCZOS)
    if shift:
        Z = 1.25; big = im.resize((int(1280 * Z), int(720 * Z)), Image.LANCZOS); cx = (big.width - 1280) // 2 + shift; cx = max(0, min(big.width - 1280, cx))
        im = big.crop((cx, (big.height - 720) // 2, cx + 1280, (big.height - 720) // 2 + 720))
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
G = (255, 205, 80)
BX = ImageFont.truetype(IN + 'Inter-Black.otf', 40)
# EN-A: sinking, lights still on
im = base('c_TA6_168.png', 1.5, 1.3, shift=200, side='left', dark=0.75).convert('RGB')
text(im, (55, 55), 'TITANIC', ImageFont.truetype(IN + 'InterDisplay-Black.otf', 170), G, 8)
text(im, (55, 260), 'THE FULL', ImageFont.truetype(IN + 'InterDisplay-Black.otf', 96), W, 7)
text(im, (55, 370), 'STORY', ImageFont.truetype(IN + 'InterDisplay-Black.otf', 96), W, 7)
box(im, (70, 610), 'APRIL 14, 1912  •  1,500+ LIVES LOST', BX, RED)
im.save('Titanic-English-Dub-Thumbnail.jpg', quality=92)
# EN-B: the ship in full light
im = base('c_TA1_000.png', 1.45, 1.3, side='right', dark=0.0).convert('RGB')
a2 = np.clip((0.42 - np.linspace(0, 1, 720)) / 0.42, 0, 1)[:, None] * np.ones((1, 1280)) * 0.75
im = Image.composite(Image.new('RGB', im.size), im, Image.fromarray((a2 * 255).astype(np.uint8)))
text(im, (640, 30), '"UNSINKABLE"', ImageFont.truetype(IN + 'InterDisplay-Black.otf', 120), Y, 8, anchor='ma')
text(im, (640, 170), 'GONE IN 3 HOURS', ImageFont.truetype(IN + 'InterDisplay-Black.otf', 72), W, 6, anchor='ma')
f = ImageFont.truetype(IN + 'Inter-Black.otf', 60); d = ImageDraw.Draw(im); s2 = 'TITANIC 1912'
l, t, r, b = d.textbbox((0, 0), s2, font=f); box(im, (640 - (r - l) // 2, 610), s2, f, RED)
im.save('Titanic-English-Dub-Thumbnail-B.jpg', quality=92)
s = Image.new('RGB', (1280, 360)); [s.paste(Image.open(f).resize((640, 360)), (i * 640, 0)) for i, f in enumerate(['Titanic-English-Dub-Thumbnail.jpg', 'Titanic-English-Dub-Thumbnail-B.jpg'])]; s.save('prev_en.jpg')
