"""New thumbnail, channel 1 video 002 (Voyager). Run: ../kanal/.venv/Scripts/python kapak_kanal1_002.py
Style: minimal scale-line poster: Earth, one long measured line, a detailed Voyager far away.
Fact: "about twenty-six billion kilometers away" (kanal/002-voyager/SENARYO.md scene 2;
ARASTIRMA.md: ~25.9 billion km on 18.11.2026, NASA light-day page)."""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1280, 720
S = 4                                   # supersampling for the vector parts
rng = np.random.default_rng(3)
LY = 500                                # y of the scale line
EX, PX = 70, 1000                       # Earth x, probe x

# --- background: near-black with a faint cold vignette, sparse dim stars
yy, xx = np.mgrid[0:H, 0:W].astype(float)
r = np.hypot((xx - 640) / 900, (yy - 380) / 600)
bg = np.zeros((H, W, 3))
bg[:] = np.array([4, 6, 14]) + np.array([10, 14, 28])[None, None] * np.clip(1 - r, 0, 1)[..., None]
for _ in range(260):
    sx, sy = rng.integers(0, W), rng.integers(0, H)
    b = rng.uniform(25, 120) * (rng.random() < 0.9) + rng.uniform(120, 200) * (rng.random() < 0.1)
    bg[sy, sx] = np.clip(bg[sy, sx] + b, 0, 255)
# Earth glow
eg = np.exp(-(((xx - EX) ** 2 + (yy - LY) ** 2) / (2 * 26.0 ** 2)))
bg += eg[..., None] * np.array([40, 110, 255]) * 0.9
base = Image.fromarray(bg.clip(0, 255).astype(np.uint8)).resize((W * S, H * S), Image.BICUBIC)

d = ImageDraw.Draw(base)
s = lambda v: int(round(v * S))
AMBER = (255, 190, 70)

# --- the scale line: thin, with many fine ticks and a crowded "inner" corner near Earth
d.line((s(EX + 12), s(LY), s(PX - 70), s(LY)), fill=AMBER, width=s(2.2))
for i, x in enumerate(np.arange(EX + 60, PX - 90, 26)):
    h = 9 if i % 5 == 0 else 4
    d.line((s(x), s(LY - h), s(x), s(LY + h)), fill=(255, 190, 70, 255) if i % 5 == 0 else (150, 115, 50), width=s(1.4))
for x in (EX + 16, EX + 19, EX + 23, EX + 30):      # Moon, Sun, planets: all squeezed next to Earth
    d.line((s(x), s(LY - 7), s(x), s(LY + 7)), fill=(255, 230, 170), width=s(1.2))
# end caps
for x in (EX + 12, PX - 70):
    d.line((s(x), s(LY - 18), s(x), s(LY + 18)), fill=AMBER, width=s(2.5))
# Earth: small blue dot with a bright rim
d.ellipse((s(EX - 9), s(LY - 9), s(EX + 9), s(LY + 9)), fill=(70, 150, 255))
d.ellipse((s(EX - 9), s(LY - 9), s(EX + 3), s(LY + 3)), fill=(150, 205, 255))
d.ellipse((s(EX - 6), s(LY - 7), s(EX + 1), s(LY + 0)), fill=(235, 245, 255))


# --- Voyager, dish facing Earth (left), drawn at supersampled scale
def poly(pts, fill, outline=None, w=1.0):
    d.polygon([(s(x), s(y)) for x, y in pts], fill=fill, outline=outline, width=s(w) if outline else 0)


def bar(x0, y0, x1, y1, w, fill):
    d.line((s(x0), s(y0), s(x1), s(y1)), fill=fill, width=s(w))


cx, cy = PX + 10, LY - 40              # dish centre
# magnetometer boom (very long, thin) up and to the right
bar(cx + 40, cy - 10, cx + 250, cy - 230, 1.6, (170, 170, 180))
for k in range(1, 14):
    t = k / 14
    x, y = cx + 40 + 210 * t, cy - 10 - 220 * t
    bar(x - 2, y - 2, x + 2, y + 2, 1.0, (120, 120, 130))
# RTG boom down-right with three finned cylinders
bar(cx + 50, cy + 25, cx + 175, cy + 130, 3.5, (150, 150, 160))
for k in range(3):
    t = 0.55 + k * 0.17
    x, y = cx + 50 + 125 * t, cy + 25 + 105 * t
    d.ellipse((s(x - 13), s(y - 13), s(x + 13), s(y + 13)), fill=(70, 70, 78))
    for a in np.linspace(0, np.pi, 6, endpoint=False):
        dx, dy = 17 * np.cos(a), 17 * np.sin(a)
        bar(x - dx * 0.8, y - dy * 0.8, x + dx * 0.8, y + dy * 0.8, 1.6, (80, 80, 90))
    d.ellipse((s(x - 8), s(y - 8), s(x + 8), s(y + 8)), fill=(110, 110, 120))
# science boom up-right with the scan platform (cameras)
bar(cx + 55, cy - 20, cx + 150, cy - 95, 3.5, (160, 160, 170))
poly([(cx + 135, cy - 120), (cx + 175, cy - 120), (cx + 175, cy - 85), (cx + 135, cy - 85)], (205, 165, 70))
poly([(cx + 175, cy - 112), (cx + 205, cy - 112), (cx + 205, cy - 98), (cx + 175, cy - 98)], (60, 60, 70))   # camera
poly([(cx + 175, cy - 95), (cx + 198, cy - 95), (cx + 198, cy - 86), (cx + 175, cy - 86)], (85, 85, 95))
d.ellipse((s(cx + 200), s(cy - 112), s(cx + 210), s(cy - 98)), fill=(20, 20, 30))
# bus: ten-sided body seen from the side, gold foil with dark seams
poly([(cx + 18, cy - 34), (cx + 78, cy - 30), (cx + 78, cy + 30), (cx + 18, cy + 34)], (190, 145, 50))
for k, x in enumerate(np.linspace(cx + 24, cx + 72, 5)):
    bar(x, cy - 32, x, cy + 32, 1.0, (120, 88, 30))
poly([(cx + 18, cy - 34), (cx + 78, cy - 30), (cx + 78, cy - 22), (cx + 18, cy - 24)], (240, 205, 110))
# dish: big white paraboloid seen at an angle, rim + inner shading
d.ellipse((s(cx - 36), s(cy - 100), s(cx + 36), s(cy + 100)), fill=(120, 126, 140))       # back shell
for k in range(14):                                                                     # concave bowl: lit left rim to shaded centre
    f = k / 13
    rx, ry = 33 - 24 * f, 97 - 34 * f
    off = 4 * f
    c = int(205 - 95 * f)
    d.ellipse((s(cx - rx + off), s(cy - ry), s(cx + rx + off), s(cy + ry)), fill=(c, c + 4, c + 14))
d.ellipse((s(cx - 36), s(cy - 100), s(cx + 36), s(cy + 100)), outline=(235, 238, 245), width=s(3))
# feed horn on struts, pointing at Earth
fx = cx - 62
for oy in (-70, 0, 70):
    bar(cx - 20, cy + oy, fx + 4, cy, 1.4, (210, 210, 220))
poly([(fx - 8, cy - 7), (fx + 8, cy - 5), (fx + 8, cy + 5), (fx - 8, cy + 7)], (230, 230, 238))
# small gold record on the bus
d.ellipse((s(cx + 56), s(cy + 2), s(cx + 72), s(cy + 18)), fill=(225, 170, 60), outline=(120, 85, 25), width=s(1))

img = base.resize((W, H), Image.LANCZOS)
# soft bloom so the probe and line glow slightly
arr = np.asarray(img, float)
glow = np.asarray(img.filter(ImageFilter.GaussianBlur(10)), float)
img = Image.fromarray(np.clip(arr + 0.45 * glow * 0.55, 0, 255).astype(np.uint8))

# --- type: one huge number, clean (no stroke), amber unit
d = ImageDraw.Draw(img)
F = "C:/Windows/Fonts/seguibl.ttf"
big = ImageFont.truetype(F, 178)
mid = ImageFont.truetype(F, 178)
x0, y0 = 62, 40
d.text((x0, y0), "26 BILLION", font=big, fill=(255, 255, 255))
d.text((x0, y0 + 178), "KM", font=mid, fill=AMBER)

img.save("kanal1_002_voyager.png")
print("saved")
