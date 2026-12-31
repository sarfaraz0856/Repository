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
Y = (255, 214, 0); W = (255, 255, 255); RED = (214, 30, 30); GR = (120, 230, 90); O = (255, 150, 30)
HF = lambda n: ImageFont.truetype(HI, n); EF = lambda n: ImageFont.truetype(IN + 'Inter-Black.otf', n)
def plain(p, b=1.15, c=1.2, col=1.35):
    im = Image.open(p).convert('RGB').resize((1280, 720), Image.LANCZOS)
    return ImageEnhance.Color(ImageEnhance.Contrast(ImageEnhance.Brightness(im).enhance(b)).enhance(c)).enhance(col)
def band(im, top=0.0, bot=0.0):
    y = np.linspace(0, 1, 720); a = np.maximum(np.clip((0.4 - y) / 0.4, 0, 1) * top, np.clip((y - 0.68) / 0.32, 0, 1) * bot)[:, None] * np.ones((1, 1280))
    return Image.composite(Image.new('RGB', im.size), im, Image.fromarray((a * 255).astype(np.uint8)))
# A: the king and the impact
L_ = plain('DA5.png', 1.15, 1.25, 1.4).crop((500, 0, 1140, 720)); R_ = plain('DE3.png', 1.0, 1.2, 1.4).crop((440, 0, 1080, 720))
im = Image.new('RGB', (1280, 720)); im.paste(L_, (0, 0)); im.paste(R_, (640, 0)); im = band(im, 0.75, 0.75)
d = ImageDraw.Draw(im); d.rectangle((634, 0, 646, 720), fill=(255, 255, 255))
text(im, (640, 20), 'डायनासोर का आख़िरी दिन', HF(104), Y, 8, anchor='ma')
box(im, (50, 630), '16 करोड़ साल का राज', HF(46), (20, 130, 40))
f = HF(46); l, t, r, b = d.textbbox((0, 0), 'एक दिन में ख़त्म', font=f); box(im, (1230 - (r - l), 630), 'एक दिन में ख़त्म', f, RED)
im.save('Dinosaur-Documentary-Thumbnail-A.jpg', quality=92)
# B: the rock and the planet
im = band(plain('DD3.png', 1.25, 1.25, 1.4), 0.8, 0.8)
text(im, (640, 22), 'एवरेस्ट से बड़ा पत्थर!', HF(112), Y, 8, anchor='ma')
text(im, (640, 566), 'जिसने डायनासोर मिटा दिए', HF(72), W, 6, anchor='ma')
im.save('Dinosaur-Documentary-Thumbnail-B.jpg', quality=92)
# C: the fireball
im = band(plain('DE1.png', 1.15, 1.25, 1.4), 0.75, 0.8)
text(im, (640, 22), 'उस दिन क्या हुआ था?', HF(112), Y, 8, anchor='ma')
d = ImageDraw.Draw(im); f = EF(44); s2 = 'DINOSAURS  •  FULL DOCUMENTARY'; l, t, r, b = d.textbbox((0, 0), s2, font=f); box(im, (640 - (r - l) // 2, 632), s2, f, RED)
im.save('Dinosaur-Documentary-Thumbnail-C.jpg', quality=92)
s = Image.new('RGB', (1920, 360)); [s.paste(Image.open(f'Dinosaur-Documentary-Thumbnail-{k}.jpg').resize((640, 360)), (i * 640, 0)) for i, k in enumerate('ABC')]; s.save('prev.jpg')
