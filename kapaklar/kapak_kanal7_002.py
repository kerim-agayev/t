"""New thumbnail, channel 7 video 002 (Sputnik). Run: ../kanal/.venv/Scripts/python kapak_kanal7_002.py
Style: generic retro space-age screen print (3 inks on cream paper, grain, slight misregistration).
Text: BEEP. BEEP. 1957. Facts: beeping radio pulses (ARASTIRMA: two transmitters, pulses 0.2-0.6 s); launch 4 Oct 1957 (ARASTIRMA, Launch and orbit)."""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H, S = 1280, 720, 2            # draw masks at 2x, then downsample
OUT = sys.argv[1] if len(sys.argv) > 1 else "kanal7_002_sputnik.png"
rng = np.random.default_rng(57)

PAPER = np.array([238, 226, 198]) / 255
NAVY = np.array([28, 52, 72]) / 255
RED = np.array([214, 66, 42]) / 255
GOLD = np.array([232, 166, 52]) / 255


def mask():
    m = Image.new("L", (W * S, H * S), 0)
    return m, ImageDraw.Draw(m)


def font(size, wght=700, wdth=75):
    f = ImageFont.truetype("C:/Windows/Fonts/bahnschrift.ttf", size * S)
    try:
        f.set_variation_by_axes([wght, wdth])
    except Exception:
        pass
    return f


def finish(m, dx=0, dy=0):
    """Downsample a mask, offset it (misregistration), roughen edges with ink noise."""
    a = np.asarray(m.resize((W, H), Image.LANCZOS), float) / 255
    a = np.roll(np.roll(a, dy, 0), dx, 1)
    speck = rng.random((H, W))
    a = a * (0.86 + 0.14 * speck)                     # uneven ink coverage
    return np.clip(a, 0, 1)


# ---------- geometry ----------
EC = (600 * S, 1790 * S); ER = 1240 * S              # curved Earth, top edge near y = 550
SC = (905, 250); SR = 82                             # Sputnik sphere (1x coords)

# ---------- GOLD layer: orbit line, Earth halftone band, year ----------
g, dg = mask()
# orbit: thick dashed arc through the satellite
ox, oy, orx, ory = 640 * S, 700 * S, 760 * S, 470 * S
for k in range(0, 360, 4):
    if k % 8:
        continue
    t0, t1 = np.radians(180 + k * 0.5), np.radians(180 + (k + 2.4) * 0.5)
    pts = [(ox + orx * np.cos(t), oy + ory * np.sin(t)) for t in np.linspace(t0, t1, 6)]
    dg.line(pts, fill=255, width=7 * S)
# Earth atmosphere band (halftone dots fading upward)
for yy in range(440, 620, 9):
    for xx in range(0, W, 9):
        d = np.hypot(xx * S - EC[0], yy * S - EC[1]) / S - ER / S
        if 0 < d < 60:
            r = 3.6 * (1 - d / 60)
            if r > 0.4:
                ox2 = xx + (4 if (yy // 9) % 2 else 0)
                dg.ellipse([(ox2 - r) * S, (yy - r) * S, (ox2 + r) * S, (yy + r) * S], fill=255)
f_year = font(120, 700, 100)
dg.text((64 * S, 380 * S), "1957", font=f_year, fill=255)

# ---------- RED layer: radio rings, big type ----------
r_, dr = mask()
for i, rad in enumerate([130, 185, 245, 310]):
    w = 14 - i * 2
    bb = [(SC[0] - rad) * S, (SC[1] - rad) * S, (SC[0] + rad) * S, (SC[1] + rad) * S]
    dr.arc(bb, -75, 60, fill=255, width=w * S)       # rings radiate ahead (to the right)
f_big = font(185, 700, 75)
dr.text((58 * S, 22 * S), "BEEP.", font=f_big, fill=255)
dr.text((58 * S, 200 * S), "BEEP.", font=f_big, fill=255)

# ---------- NAVY layer: Earth, satellite silhouette, type shadow ----------
n, dn = mask()
dn.ellipse([EC[0] - ER, EC[1] - ER, EC[0] + ER, EC[1] + ER], fill=255)
# satellite: sphere + four swept-back antennas (trail toward lower left)
cx, cy = SC
for ang, ln in [(197, 270), (204, 330), (214, 285), (221, 345)]:
    a = np.radians(ang)
    sx, sy = cx + SR * 0.7 * np.cos(a), cy + SR * 0.7 * np.sin(a) * -1
    ex, ey = cx + ln * np.cos(a), cy - ln * np.sin(a)
    dn.line([sx * S, sy * S, ex * S, ey * S], fill=255, width=9 * S)
    dn.ellipse([(ex - 7) * S, (ey - 7) * S, (ex + 7) * S, (ey + 7) * S], fill=255)
dn.ellipse([(cx - SR) * S, (cy - SR) * S, (cx + SR) * S, (cy + SR) * S], fill=255)
# type shadow (navy offset under red letters)
dn.text((67 * S, 31 * S), "BEEP.", font=f_big, fill=255)
dn.text((67 * S, 209 * S), "BEEP.", font=f_big, fill=255)

# knock-outs in navy: sphere highlight (paper shows through), seam line
hl, dh = mask()
dh.ellipse([(cx - 52) * S, (cy - 58) * S, (cx - 4) * S, (cy - 18) * S], fill=255)
dh.arc([(cx - SR + 6) * S, (cy - 22) * S, (cx + SR - 6) * S, (cy + 22) * S], 0, 180, fill=255, width=3 * S)
# keep the red letters' own area off the navy shadow so the shadow reads as an offset print
redtxt, drt = mask()
drt.text((56 * S, 20 * S), "BEEP.", font=f_big, fill=255)
drt.text((56 * S, 198 * S), "BEEP.", font=f_big, fill=255)

A_gold = finish(g, 2, -1)
A_red = finish(r_, -2, 1)
rt = np.asarray(redtxt.filter(ImageFilter.MaxFilter(9)).resize((W, H), Image.LANCZOS), float) / 255
A_navy = finish(n, 0, 0) * (1 - finish(hl)) * (1 - rt)   # shadow sits behind the red type
A_gold = A_gold * (1 - np.asarray(redtxt.filter(ImageFilter.MaxFilter(41)).resize((W, H), Image.LANCZOS), float) / 255)   # orbit dashes stop at the type
A_gold = A_gold * (1 - np.asarray(n.resize((W, H), Image.LANCZOS), float) / 255 * (np.mgrid[0:H, 0:W][0] < 420))   # dashes pass behind the satellite

# Earth surface halftone in gold over navy -> continents-free, just a lit limb
yy, xx = np.mgrid[0:H, 0:W].astype(float)
d_earth = np.hypot(xx - EC[0] / S, yy - EC[1] / S) - ER / S
limb = np.clip(1 - (-d_earth) / 70, 0, 1) * (d_earth < 0)
dots = (np.hypot((xx % 10) - 5, (yy % 10) - 5) < 3.4 * limb).astype(float)

# ---------- compose: multiply inks on paper ----------
img = np.ones((H, W, 3)) * PAPER
grain = rng.normal(0, 1, (H, W))
grain = np.asarray(Image.fromarray(((grain * 30) + 128).clip(0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.7)), float) / 255 - 0.5
img *= (1 + grain[..., None] * 0.10)
fib = rng.random((H // 4, W // 4))
fib = np.asarray(Image.fromarray((fib * 255).astype(np.uint8)).resize((W, H), Image.BICUBIC), float) / 255
img *= (0.95 + 0.05 * fib[..., None])


def ink(img, a, col):
    return img * (1 - a[..., None] + a[..., None] * col)


A_navy = A_navy * (1 - dots)            # knock out the limb dots, then print them gold
A_gold = np.maximum(A_gold, dots * 0.92)
img = ink(img, A_navy, NAVY)
img = ink(img, A_gold, GOLD)
img = ink(img, A_red, RED)
# slight vignette, worn print
v = 1 - 0.18 * (((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2) / 2
img *= v[..., None]
out = Image.fromarray((img.clip(0, 1) * 255).astype(np.uint8))
out.save(OUT)
print("saved", OUT)
