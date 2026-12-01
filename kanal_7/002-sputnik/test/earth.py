# Model-globe texture from Natural Earth land (public domain). Run: python earth.py -> ../media/earth.png
import json, os
from PIL import Image, ImageDraw, ImageFilter
H = os.path.dirname(os.path.abspath(__file__))
W, Ht = 4096, 2048
px = lambda ring: [((x + 180) / 360 * W, (90 - y) / 180 * Ht) for x, y in ring]
mask = Image.new("L", (W, Ht), 0)
d = ImageDraw.Draw(mask)
for f in json.load(open(os.path.join(H, "land.geojson"), encoding="utf-8"))["features"]:
    g = f["geometry"]
    for poly in ([g["coordinates"]] if g["type"] == "Polygon" else g["coordinates"]):
        d.polygon(px(poly[0]), fill=255)
        for hole in poly[1:]:
            d.polygon(px(hole), fill=0)
img = Image.new("RGB", (W, Ht), (24, 62, 82))
img.paste((52, 104, 118), mask=mask.filter(ImageFilter.GaussianBlur(14)))  # coastal glow
noise = Image.effect_noise((W // 4, Ht // 4), 40).resize((W, Ht), Image.BICUBIC)
land = Image.composite(Image.new("RGB", (W, Ht), (196, 178, 132)), Image.new("RGB", (W, Ht), (150, 140, 98)), noise)
img.paste(land, mask=mask)
d = ImageDraw.Draw(img)
d.bitmap((0, 0), mask.filter(ImageFilter.FIND_EDGES), fill=(238, 228, 196))
grid = Image.new("L", (W, Ht), 0)
g = ImageDraw.Draw(grid)
for lon in range(0, 361, 15):
    g.line([(lon / 360 * W, 0), (lon / 360 * W, Ht)], fill=45, width=2)
for lat in range(0, 181, 15):
    g.line([(0, lat / 180 * Ht), (W, lat / 180 * Ht)], fill=45, width=2)
img.paste((230, 236, 224), mask=grid)
img.save(os.path.join(H, "..", "media", "earth.png"))
