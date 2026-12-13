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


AR = '/tmp/claude-0/-home-user-Repository/b4b3560f-6a95-5352-8f12-41136e99024b/scratchpad/ar_hd/fonts/NotoKufiArabic-Bold.ttf'
def F(s): return ImageFont.truetype(AR, s, layout_engine=ImageFont.Layout.RAQM)
def rbox(im, xr, y, s, font, bg):
    d = ImageDraw.Draw(im); l, t, r, b = d.textbbox((xr, y), s, font=font, anchor='ra', language='ar')
    d.rectangle((l - 24, t - 14, r + 24, b + 14), fill=bg); d.text((xr, y), s, font=font, fill=W, anchor='ra', language='ar')
def rtext(im, xy, s, font, fill, stroke=7, anchor='ra'):
    d = ImageDraw.Draw(im)
    sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).text((xy[0] + 6, xy[1] + 8), s, font=font, fill=(0, 0, 0, 200), anchor=anchor, stroke_width=stroke, stroke_fill=(0, 0, 0, 200), language='ar')
    im.paste(sh.filter(ImageFilter.GaussianBlur(8)), (0, 0), sh.filter(ImageFilter.GaussianBlur(8)))
    d.text(xy, s, font=font, fill=fill, anchor=anchor, stroke_width=stroke, stroke_fill=(0, 0, 0), language='ar')
# A: burning ship on the left, Arabic text on the right
im = base('c_hd10_22.png', 1.2, 1.25, shift=260, side='right', dark=0.8).convert('RGB')
rtext(im, (1225, 40), 'هيندنبورغ', F(130), G, 8)
rtext(im, (1225, 250), 'القصة الكاملة', F(92), W, 7)
rbox(im, 1210, 600, '6 مايو 1937، 34 ثانية', F(44), RED)
im.save('Hindenburg-Arabic-Thumbnail-A.jpg', quality=92)
# B: the first flame on the tail
im = base('c_hd0_24.png', 1.6, 1.3, side='right', dark=0.0).convert('RGB')
a2 = np.clip((0.45 - np.linspace(0, 1, 720)) / 0.45, 0, 1)[:, None] * np.ones((1, 1280)) * 0.75
im = Image.composite(Image.new('RGB', im.size), im, Image.fromarray((a2 * 255).astype(np.uint8)))
rtext(im, (640, 20), 'لهبٌ صغير', F(100), Y, 7, anchor='ma')
rtext(im, (640, 175), 'وفي 34 ثانية انتهى كل شيء', F(66), W, 6, anchor='ma')
f = F(56); d = ImageDraw.Draw(im); s2 = 'هيندنبورغ 1937'
l, t, r, b = d.textbbox((0, 0), s2, font=f, language='ar'); rbox(im, 640 + (r - l) // 2, 600, s2, f, RED)
im.save('Hindenburg-Arabic-Thumbnail-B.jpg', quality=92)
# C: the burning frame on the left, text right
im = base('c_hd10_38.png', 1.15, 1.25, shift=260, side='right', dark=0.85).convert('RGB')
rtext(im, (1225, 40), '34 ثانية', F(150), Y, 8)
rtext(im, (1225, 270), 'إلى رماد', F(120), W, 7)
rbox(im, 1210, 590, 'كيف احترقت هيندنبورغ؟', F(50), RED)
im.save('Hindenburg-Arabic-Thumbnail-C.jpg', quality=92)
s = Image.new('RGB', (1920, 360)); [s.paste(Image.open(f'Hindenburg-Arabic-Thumbnail-{k}.jpg').resize((640, 360)), (i * 640, 0)) for i, k in enumerate('ABC')]; s.save('prev_ar.jpg')
