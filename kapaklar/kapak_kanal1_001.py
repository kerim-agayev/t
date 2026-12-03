"""New thumbnail, channel 1 video 001 (black holes). Run: ../kanal/.venv/Scripts/python kapak_kanal1_001.py
Facts on it are from kanal/001-black-holes/SENARYO.md: asteroid-mass hole ~ atom-sized horizon (theory),
TON 618 estimates 40-66 billion Suns (lower number used)."""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1280, 720
rng = np.random.default_rng(7)


def disk_image(cx, cy, rs, incl=0.22):
    """Stylised black hole: shadow, tilted accretion disk, lensed back arc. Returns float RGB."""
    y, x = np.mgrid[0:H, 0:W].astype(float)
    x, y = (x - cx) / rs, (y - cy) / rs
    r = np.hypot(x, y)
    a = np.arctan2(y, x)
    dopp = np.clip(1 - 0.35 * x / 2.5, 0.5, 1.5)   # approaching side (left) brighter
    # flat disk seen almost edge-on: radius in the disk plane
    rd = np.hypot(x, y / incl)
    ad = np.arctan2(y / incl, x)
    streak = 0.72 + 0.28 * np.sin(16 * rd + 2.5 * np.sin(3 * ad))
    disk = np.clip((rd - 1.25) * 3, 0, 1) * np.exp(-((rd - 1.75) / 0.85) ** 2) * streak * dopp
    disk[(y < 0) & (r < 1.0)] = 0                   # back half hidden by the shadow
    # lensed image of the far side: bright arc over the top, faint under
    ring_r = 1.18 + 0.12 * np.clip(-y, 0, 1)
    arc = np.exp(-((r - ring_r) / 0.09) ** 2) * (0.35 + 0.65 * np.clip(-y / np.maximum(r, 1e-6), 0, 1)) * dopp
    photon = np.exp(-((r - 1.04) / 0.025) ** 2) * 0.9
    e = np.clip(disk * 1.3 + arc * 1.2 + photon, 0, None)
    e[(r < 1.0) & ~((y > 0) & (disk > 0))] *= 0      # shadow is pure black unless the front disk crosses it
    return e


def colorize(e):
    e = np.clip(e, 0, 3)
    stops = np.array([[0, 0, 0], [120, 20, 5], [235, 95, 20], [255, 190, 80], [255, 245, 220]], float)
    t = np.clip(e / 1.6, 0, 1) * (len(stops) - 1)
    i = np.minimum(t.astype(int), len(stops) - 2)
    f = (t - i)[..., None]
    return stops[i] * (1 - f) + stops[i + 1] * f


# background: deep space with stars
bg = np.zeros((H, W, 3))
bg[:] = (6, 7, 16)
for _ in range(500):
    sx, sy, b = rng.integers(0, W), rng.integers(0, H), rng.uniform(60, 230)
    bg[sy, sx] = b

big = colorize(disk_image(900, 360, 215))
small = colorize(disk_image(200, 470, 16, incl=0.3))
yy, xx = np.mgrid[0:H, 0:W]
bg[np.hypot(xx - 900, yy - 360) < 215] = 0         # no stars inside the shadow
img = np.maximum(bg, np.maximum(big, small))
base = Image.fromarray(img.clip(0, 255).astype(np.uint8))
glow = base.filter(ImageFilter.GaussianBlur(18))
out = Image.fromarray(np.clip(np.asarray(base, float) + 0.55 * np.asarray(glow, float), 0, 255).astype(np.uint8))

d = ImageDraw.Draw(out)
F = "C:/Windows/Fonts/ariblk.ttf"


def label(text, xy, size, fill, anchor="la"):
    font = ImageFont.truetype(F, size)
    d.text(xy, text, font=font, fill=fill, anchor=anchor, stroke_width=max(4, size // 14), stroke_fill=(0, 0, 0))


# tiny hole: ring + arrow + label
label("ATOM", (200, 250), 96, (255, 214, 70), "ms")
label("SIZED?", (200, 330), 62, (255, 255, 255), "ms")
d.line((200, 350, 200, 420), fill=(255, 214, 70), width=6)
d.polygon([(186, 412), (214, 412), (200, 436)], fill=(255, 214, 70))
# giant: number
label("40 BILLION SUNS", (860, 680), 60, (255, 255, 255), "ms")

out.save("kanal1_001_black_holes.png")
print("saved")
