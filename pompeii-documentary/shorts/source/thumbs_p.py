# Pompeii Shorts thumbnails (1080x1920): a 9:16 frame from the film, two big Hindi lines, a red tag.
import subprocess
from PIL import Image, ImageDraw, ImageFont, ImageEnhance, ImageFilter
S = '/tmp/claude-0/s/574460277321/scratchpad'
HI = '/usr/share/fonts/truetype/freefont/FreeSansBold.ttf'; IN = '/usr/share/fonts/opentype/inter/'
Y, W, RED = (255, 214, 0), (255, 255, 255), (214, 30, 30)
T = {'perupt': ('एक दिन में', 'ग़ायब शहर', 'POMPEII 79 AD', 1.15, 'PD3', 8, 0.55),
     'ppliny': ('बचाने गया,', 'नहीं लौटा', 'PLINY THE ELDER', 1.5, 'PD7', 7, 0.55),
     'pherc': ('300', 'कंकाल', 'HERCULANEUM', 1.1, 'PE4', 10, 0.5),
     'pcasts': ('ये मूर्तियाँ', 'नहीं हैं', 'POMPEII CASTS', 1.1, 'PI2', 1, 0.38),
     'pvesuv': ('आज भी', 'ज़िंदा है', 'VESUVIUS', 1.2, 'PJ1', 6, 0.5)}
def fit(d, txt, path, size, maxw):
    while d.textlength(txt, font=ImageFont.truetype(path, size)) > maxw: size -= 4
    return ImageFont.truetype(path, size)
for k, (l1, l2, tag, br, sh, ft, cx) in T.items():
    c = int(ft * 24 // 168 * 168); x = min(max(cx * 1920 - 303.75, 0), 1920 - 607.5)
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-ss', str(ft - c / 24), '-i', f'{S}/c/out/pq/{sh}_{c:03d}.mov', '-frames:v', '1',
                    '-vf', f'crop=608:1080:{x:.0f}:0,scale=1080:1920:flags=lanczos', f'f_{k}.png'], check=True)
    im = Image.open(f'f_{k}.png').convert('RGB')
    im = ImageEnhance.Brightness(im).enhance(br); im = ImageEnhance.Contrast(im).enhance(1.25); im = ImageEnhance.Color(im).enhance(1.2)
    sh_ = Image.new('L', im.size, 0); sd = ImageDraw.Draw(sh_)
    for y in range(1920): sd.line([(0, y), (1080, y)], fill=int(min(255, max(0, 1 - y / 700) ** 1.4 * 200 + min(1, max(0, (y - 1480) / 220)) * 225)))
    im = Image.composite(Image.new('RGB', im.size), im, sh_); d = ImageDraw.Draw(im)
    f1 = fit(d, l1, HI, 170, 1000); f2 = fit(d, l2, HI, 170, 1000)
    for (txt, f, y, col) in [(l1, f1, 150, W), (l2, f2, 360, Y)]:
        g = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(g).text((548, y + 10), txt, font=f, fill=(0, 0, 0, 220), anchor='ma', stroke_width=10, stroke_fill=(0, 0, 0, 220))
        im.paste(g.filter(ImageFilter.GaussianBlur(10)), (0, 0), g.filter(ImageFilter.GaussianBlur(10)))
        d.text((540, y), txt, font=f, fill=col, anchor='ma', stroke_width=9, stroke_fill=(0, 0, 0))
    ft_ = fit(d, tag, IN + 'Inter-Black.otf', 72, 900); l, t, r, b = d.textbbox((540, 1700), tag, font=ft_, anchor='ma')
    d.rectangle((l - 30, t - 18, r + 30, b + 18), fill=RED); d.text((540, 1700), tag, font=ft_, fill=W, anchor='ma')
    im.save(f'Thumbnail-{k}.jpg', quality=92)
s = Image.new('RGB', (5 * 360, 640)); [s.paste(Image.open(f'Thumbnail-{k}.jpg').resize((360, 640)), (i * 360, 0)) for i, k in enumerate(T)]; s.save('prev_thumbs.jpg')
