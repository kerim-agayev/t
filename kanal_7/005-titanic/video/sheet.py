# python sheet.py <glob> <out.jpg> [cols] : contact sheet with file names
import sys, glob, os
from PIL import Image, ImageDraw
fs = sorted(glob.glob(sys.argv[1])); cols = int(sys.argv[3]) if len(sys.argv) > 3 else 4; w, h = 640, 360
c = Image.new("RGB", (cols * (w + 6), (len(fs) + cols - 1) // cols * (h + 6)), "white"); d = ImageDraw.Draw(c)
for i, f in enumerate(fs):
    x, y = i % cols * (w + 6), i // cols * (h + 6)
    c.paste(Image.open(f).convert("RGB").resize((w, h)), (x, y))
    n = os.path.splitext(os.path.basename(f))[0]
    d.rectangle([x, y + h - 18, x + 8 + 7 * len(n), y + h], fill="black"); d.text((x + 4, y + h - 15), n, fill="yellow")
c.save(sys.argv[2], quality=86)
