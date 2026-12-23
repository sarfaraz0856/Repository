# On-screen guide for the dub line: a generic player-settings menu showing Settings > Audio track > language.
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import math, sys
W, H, S = 1920, 1080, 2
IN = '/usr/share/fonts/opentype/inter/'; HI = '/usr/share/fonts/truetype/freefont/FreeSansBold.ttf'
im = Image.new('RGBA', (W * S, H * S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
f = lambda p, s: ImageFont.truetype(p, s * S)
def gear(cx, cy, r, col):
    pts = []
    for k in range(48):
        a = k / 48 * 2 * math.pi; rr = r if (k // 3) % 2 == 0 else r * 0.78
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    d.polygon(pts, fill=col); d.ellipse((cx - r * 0.36, cy - r * 0.36, cx + r * 0.36, cy + r * 0.36), fill=(30, 30, 30, 235))
# panel on the right
x0, y0, x1, y1 = 1180 * S, 240 * S, 1820 * S, 860 * S
sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle((x0 + 10 * S, y0 + 16 * S, x1 + 10 * S, y1 + 16 * S), 28 * S, fill=(0, 0, 0, 140))
im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(20 * S)))
d.rounded_rectangle((x0, y0, x1, y1), 28 * S, fill=(28, 28, 28, 232))
d.text(((x0 + x1) / 2, y0 + 62 * S), 'भाषा कैसे बदलें?', font=f(HI, 46), fill=(255, 205, 80, 255), anchor='mm')
rows = [('1', 'Settings', 'सेटिंग्स पर टैप करें'), ('2', 'Audio track', 'ऑडियो ट्रैक चुनें'), ('3', 'Your language', 'अपनी भाषा चुनें')]
y = y0 + 140 * S
for i, (n, en, hi) in enumerate(rows):
    d.rounded_rectangle((x0 + 30 * S, y, x1 - 30 * S, y + 112 * S), 18 * S, fill=(255, 255, 255, 22) if i != 1 else (255, 205, 80, 60))
    d.ellipse((x0 + 52 * S, y + 28 * S, x0 + 108 * S, y + 84 * S), fill=(214, 30, 30, 255))
    d.text((x0 + 80 * S, y + 56 * S), n, font=f(IN + 'Inter-Black.otf', 32), fill='white', anchor='mm')
    if i == 0: gear(x0 + 160 * S, y + 56 * S, 28 * S, (255, 255, 255, 255))
    elif i == 1:
        for k, hh in enumerate([18, 34, 26, 40, 22]): d.rounded_rectangle((x0 + (138 + k * 10) * S, y + (56 - hh / 2) * S, x0 + (144 + k * 10) * S, y + (56 + hh / 2) * S), 3 * S, fill='white')
    else: d.text((x0 + 160 * S, y + 56 * S), 'अ', font=f(HI, 46), fill='white', anchor='mm')
    d.text((x0 + 215 * S, y + 32 * S), en, font=f(IN + 'Inter-Bold.otf', 34), fill='white', anchor='lm')
    d.text((x0 + 215 * S, y + 80 * S), hi, font=f(HI, 28), fill=(220, 220, 220, 255), anchor='lm')
    y += 132 * S
d.text(((x0 + x1) / 2, y1 - 46 * S), 'हिन्दी  •  English  •  Español  •  Português  •  …', font=f(HI, 26), fill=(200, 200, 200, 255), anchor='mm')
im.resize((W, H), Image.LANCZOS).save(sys.argv[1])
