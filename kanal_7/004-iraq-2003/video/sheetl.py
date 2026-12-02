# python sheetl.py out.jpg n n n ... : contact sheet of chosen stills (3 columns)
import sys, os
from PIL import Image, ImageDraw
ns = sys.argv[2:]; w, h = 640, 360; H = os.path.dirname(os.path.abspath(__file__)); rows = (len(ns) + 2) // 3
c = Image.new("RGB", (3 * (w + 4), rows * (h + 4)), "white"); d = ImageDraw.Draw(c)
for j, n in enumerate(ns):
    x, y = j % 3 * (w + 4), j // 3 * (h + 4); c.paste(Image.open(f"{H}/kareler/{int(n):03d}.jpg").convert("RGB").resize((w, h)), (x, y)); d.rectangle([x, y, x + 40, y + 16], fill="black"); d.text((x + 4, y + 2), n, fill="yellow")
c.save(sys.argv[1], quality=85)
