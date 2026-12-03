"""New thumbnail, channel 7 video 003 (Hiroshima decision). Run: ../kanal/.venv/Scripts/python kapak_kanal7_003.py
Style: stark monochrome editorial timeline on black, one red accent (the order). No imagery of the bombing.
Text: WHOSE CALL? (video's closing question, SENARYO line 100). Dates, all from kanal_7/003-hiroshima/ARASTIRMA.md:
10 May Target Committee list (s.2, D11); 31 May Interim Committee (s.3, D18); 16 Jun scientific panel (s.3, D25);
3 Jul Szilard petition (s.3, SZIL); 25 Jul order, dated on the scan (s.6, D60); 6 Aug attack on Hiroshima (s.7, D63)."""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H, S = 1280, 720, 2
OUT = sys.argv[1] if len(sys.argv) > 1 else "kanal7_003_hiroshima.png"
F = "C:/Windows/Fonts/"
RED = (200, 28, 30)

img = Image.new("RGB", (W * S, H * S), (10, 10, 10))
d = ImageDraw.Draw(img)


def font(name, size):
    return ImageFont.truetype(F + name, size * S)


# ---- headline (left) ----
fh = font("georgiab.ttf", 150)
d.text((62 * S, 120 * S), "WHOSE", font=fh, fill=(242, 240, 234))
d.text((62 * S, 290 * S), "CALL?", font=fh, fill=(242, 240, 234))
# thin editorial rule under the headline
d.rectangle([66 * S, 478 * S, 560 * S, 481 * S], fill=(90, 90, 90))
fs = font("georgiai.ttf", 34)
d.text((66 * S, 498 * S), "Six dates, 1945", font=fs, fill=(150, 150, 150))

# ---- timeline (right) ----
X = 800                                   # spine x
rows = [("10 MAY", "TARGET LIST"), ("31 MAY", "INTERIM COMMITTEE"), ("16 JUN", "SCIENTIFIC PANEL"),
        ("3 JUL", "SZILARD PETITION"), ("25 JUL", "THE ORDER"), ("6 AUG", "ATTACK")]
ys = [70, 150, 230, 310, 418, 560]
d.line([X * S, 52 * S, X * S, 580 * S], fill=(70, 70, 70), width=2 * S)
fd = font("consolab.ttf", 30)
fl = font("consola.ttf", 24)
for (date, lab), y in zip(rows, ys):
    if date == "25 JUL":
        # the one accent: the order
        d.ellipse([(X - 16) * S, (y - 16) * S, (X + 16) * S, (y + 16) * S], fill=RED)
        fbig = font("consolab.ttf", 74)
        d.text(((X + 36) * S, (y - 46) * S), date, font=fbig, fill=RED)
        d.text(((X + 40) * S, (y + 36) * S), lab, font=font("consolab.ttf", 32), fill=(242, 240, 234))
        # red bracket from the order down to 6 Aug
        d.line([(X - 34) * S, y * S, (X - 34) * S, 560 * S], fill=RED, width=3 * S)
        d.line([(X - 34) * S, y * S, (X - 18) * S, y * S], fill=RED, width=3 * S)
        d.line([(X - 34) * S, 560 * S, (X - 10) * S, 560 * S], fill=RED, width=3 * S)
    else:
        g = 200 if date == "6 AUG" else 150
        d.ellipse([(X - 7) * S, (y - 7) * S, (X + 7) * S, (y + 7) * S], fill=(g, g, g))
        d.text(((X + 30) * S, (y - 22) * S), date, font=fd, fill=(g, g, g))
        d.text(((X + 30) * S, (y + 12) * S), lab, font=fl, fill=(g - 50, g - 50, g - 50))

img = img.resize((W, H), Image.LANCZOS)
# film grain + soft vignette
a = np.asarray(img, float)
rng = np.random.default_rng(45)
gr = np.asarray(Image.fromarray((rng.normal(128, 40, (H, W))).clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6)), float) - 128
a += gr[..., None] * 0.10
yy, xx = np.mgrid[0:H, 0:W]
v = 1 - 0.35 * (((xx - W * 0.45) / W) ** 2 + ((yy - H * 0.45) / H) ** 2)
a *= v[..., None]
Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(OUT)
print("saved", OUT)
