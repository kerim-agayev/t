# Thumbnail A "SAME SIZE?" for kanal_3/003-greenland-africa (1280x720).
# Map rings come from kanal_3/003-greenland-africa/kapak_is/geo.json (d3 geoMercator, Natural Earth 50m via world-atlas).
import json, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops

W, H = 2560, 1440  # drawn at 2x, downscaled at the end
D = json.load(open(sys.argv[1]))
OUT = sys.argv[2]
NAVY, LAND, CORAL, TEAL, BRASS = (14, 30, 58), (78, 94, 118), (255, 112, 84), (38, 196, 178), (214, 172, 84)

def bbox(rings):
    xs = [p[0] for r in rings for p in r]; ys = [p[1] for r in rings for p in r]
    return min(xs), min(ys), max(xs), max(ys)

ax0, ay0, ax1, ay1 = bbox(D['af'])
k = 1120 / (ay1 - ay0)                  # Africa height in px
ox, oy = 2330 - ax1 * k, 1420 - ay1 * k  # Africa's bottom-right anchor
T = lambda r, dx=0, dy=0: [((x * k + ox + dx), (y * k + oy + dy)) for x, y in r]

gx0, gy0, gx1, gy1 = bbox(D['gr'])
# Same Mercator scale, Greenland only translated: right edge 150 px left of Africa, vertically centred on Africa.
gdx = (ax0 * k + ox - 150) - (gx1 * k + ox)
gdy = ((ay0 + ay1) / 2 * k + oy) - ((gy0 + gy1) / 2 * k + oy)

img = Image.new('RGB', (W, H), NAVY)
# soft radial light behind the pair
glow = Image.new('L', (W, H), 0); ImageDraw.Draw(glow).ellipse((500, 200, 2500, 1600), fill=90)
img = Image.composite(Image.new('RGB', (W, H), (34, 62, 104)), img, glow.filter(ImageFilter.GaussianBlur(260)))
d = ImageDraw.Draw(img)
for r in D['grat']:
    d.line(T(r), fill=(30, 52, 88), width=2)
for r in D['land']:
    if len(r) > 2: d.polygon(T(r), fill=LAND)

def shape(rings, col, dx=0, dy=0):
    m = Image.new('L', (W, H), 0); md = ImageDraw.Draw(m)
    for r in rings:
        if len(r) > 2: md.polygon(T(r, dx, dy), fill=255)
    halo = m.filter(ImageFilter.GaussianBlur(40))
    img.paste(Image.new('RGB', (W, H), col), (0, 0), halo.point(lambda v: v * 0.55))
    edge = m.filter(ImageFilter.MaxFilter(9))
    img.paste(Image.new('RGB', (W, H), (8, 16, 32)), (0, 0), edge)
    img.paste(Image.new('RGB', (W, H), col), (0, 0), m)

shape(D['af'], TEAL)
shape(D['gr'], CORAL, gdx, gdy)

# brass ruler between them, spanning Africa's height
d = ImageDraw.Draw(img)
rx = int(ax0 * k + ox - 75) - 10
top, bot = int(ay0 * k + oy), int(ay1 * k + oy)
d.rectangle((rx - 26, top, rx + 26, bot), fill=BRASS, outline=(90, 66, 20), width=4)
for i, y in enumerate(range(top, bot, 28)):
    d.line((rx - 26, y, rx - 26 + (34 if i % 5 == 0 else 18), y), fill=(90, 66, 20), width=4)

# vignette
v = Image.new('L', (W, H), 0); ImageDraw.Draw(v).ellipse((-500, -400, W + 500, H + 400), fill=255)
img = Image.composite(img, Image.new('RGB', (W, H), (4, 8, 18)), v.filter(ImageFilter.GaussianBlur(220)))

# words: 2, huge, outlined
d = ImageDraw.Draw(img)
f = ImageFont.truetype('C:/Windows/Fonts/impact.ttf', 300)
def word(xy, s, col):
    d.text((xy[0] + 10, xy[1] + 14), s, font=f, fill=(0, 0, 0))
    d.text(xy, s, font=f, fill=col, stroke_width=14, stroke_fill=(10, 10, 16))
word((70, 30), 'SAME', (255, 255, 255))
word((70, 330), 'SIZE?', (255, 214, 40))

img = img.resize((1280, 720), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2, 60, 2))
img.save(OUT, optimize=True)
img.resize((160, 90), Image.LANCZOS).save(OUT.replace('.png', '_160.png'))
print('saved', OUT)
