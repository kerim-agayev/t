# Contact sheets: python sayfa.py -> kareler/sayfa_N.jpg (3 x 6 per sheet), kareler/onizleme.jpg (all)
import glob, os
from PIL import Image, ImageDraw
fs = sorted(glob.glob(os.path.join(os.path.dirname(__file__), "kareler", "[0-9][0-9].png")))
def sheet(files, cols, w, out):
    h = w * 9 // 16
    c = Image.new("RGB", (cols * w + (cols - 1) * 6, ((len(files) + cols - 1) // cols) * (h + 6)), (255, 255, 255))
    d = ImageDraw.Draw(c)
    for i, f in enumerate(files):
        x, y = i % cols * (w + 6), i // cols * (h + 6)
        c.paste(Image.open(f).convert("RGB").resize((w, h)), (x, y))
        d.rectangle([x, y + h - 18, x + 26, y + h], fill="black"); d.text((x + 6, y + h - 15), os.path.basename(f)[:2], fill="yellow")
    c.save(os.path.join(os.path.dirname(fs[0]), out), quality=86)
for k in range(0, len(fs), 18):
    sheet(fs[k:k + 18], 3, 640, f"sayfa_{k // 18 + 1}.jpg")
sheet(fs, 6, 480, "onizleme.jpg")
