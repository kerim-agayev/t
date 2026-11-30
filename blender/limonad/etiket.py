"""Etiket dokusu (etiket.png): uv run --with pillow python etiket.py
Lobster.ttf (OFL) depoda yok: https://github.com/google/fonts/raw/main/ofl/lobster/Lobster-Regular.ttf"""
import math, random
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

random.seed(2)
W, H = 1400, 1370
F = "C:/Windows/Fonts/"
img = Image.new("RGBA", (W, H), (0, 0, 0, 0))

def sekil(i):
    """kalkan bicimi: hafif kemerli ust, yuvarlak alt koseler"""
    pts = [(i + (W - 2*i) * t, i + 150 - 150 * math.sin(math.pi * t) ** 0.8) for t in [k / 60 for k in range(61)]]
    r = 230
    cx, cy = W - i - r, H - i - r
    pts += [(cx + r * math.cos(a), cy + r * math.sin(a)) for a in [k * math.pi / 40 for k in range(21)]]
    cx = i + r
    pts += [(cx + r * math.cos(a), cy + r * math.sin(a)) for a in [math.pi / 2 + k * math.pi / 40 for k in range(21)]]
    return pts

d = ImageDraw.Draw(img)
d.polygon(sekil(0), fill=(238, 224, 197, 255))
d.line(sekil(48) + sekil(48)[:1], fill=(120, 82, 55, 255), width=7, joint="curve")
for _ in range(26000):  # kraft kagit dokusu
    x, y = random.randrange(W), random.randrange(H)
    if img.getpixel((x, y))[3]:
        k = random.randint(-22, 14)
        d.point((x, y), fill=(232 + k, 217 + k, 188 + k, 255))

def yazi(s, y, font, size, genislik, renk, kalin=0):
    font = font if "/" in font else F + font
    f = ImageFont.truetype(font, size)
    while f.getlength(s) > genislik:
        size -= 4
        f = ImageFont.truetype(font, size)
    d.text((W / 2, y), s, font=f, fill=renk, anchor="mm", stroke_width=kalin, stroke_fill=renk)

kahve = (62, 34, 22, 255)
LOBSTER = Path(__file__).with_name("Lobster.ttf").as_posix()
yazi("Moruq", 300, LOBSTER, 360, 960, kahve, 1)
yazi("Limonadı", 585, LOBSTER, 360, 1100, kahve, 1)

def yaprak(cx, cy, uz, aci):
    pts = []
    for yon in (1, -1):
        for k in range(21):
            t = k / 20 if yon == 1 else 1 - k / 20
            w = math.sin(math.pi * t) * uz * 0.30 * yon * (1 + 0.12 * (k % 2))
            pts.append((cx + math.cos(aci) * uz * t - math.sin(aci) * w, cy + math.sin(aci) * uz * t + math.cos(aci) * w))
    d.polygon(pts, fill=(88, 150, 52, 255))
    d.line([(cx, cy), (cx + math.cos(aci) * uz * .9, cy + math.sin(aci) * uz * .9)], fill=(190, 220, 130, 255), width=6)

# limon dilimi
lx, ly, R = 850, 900, 150
for r, c in ((R, (240, 196, 40)), (R - 14, (253, 244, 205)), (R - 28, (247, 214, 70))):
    d.ellipse((lx - r, ly - r, lx + r, ly + r), fill=c + (255,))
for k in range(8):
    a = k * math.pi / 4 + .2
    d.line([(lx, ly), (lx + (R - 22) * math.cos(a), ly + (R - 22) * math.sin(a))], fill=(253, 244, 205, 255), width=9)

yaprak(620, 830, 175, -2.5)
yaprak(630, 825, 185, -1.45)
yaprak(645, 835, 150, -0.55)

def ahududu(cx, cy, r):
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(160, 20, 68, 255))
    s = r * 0.27
    for j in range(-4, 5):
        for i in range(-4, 5):
            x, y = cx + (i + (j % 2) * .5) * s * 1.55, cy + j * s * 1.4
            if (x - cx) ** 2 + (y - cy) ** 2 < (r * .9) ** 2:
                d.ellipse((x - s, y - s, x + s, y + s), fill=(214, 45, 100, 255), outline=(150, 18, 62, 255), width=3)
                d.ellipse((x - s * .55, y - s * .6, x - s * .05, y - s * .1), fill=(245, 135, 170, 255))

ahududu(575, 940, 120)
ahududu(755, 975, 100)
yazi("Təbii və Təravətli", 1175, "segoeui.ttf", 140, 970, kahve, 1)
img.save(Path(__file__).with_name("etiket.png"))
