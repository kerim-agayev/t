"""New thumbnail, channel 1 video 003 (Moon). Run: ../kanal/.venv/Scripts/python kapak_kanal1_003.py
Style: painterly split screen of one moonlit coastline: left with the full Moon, right the same sky empty.
Text "NOW" / "1.3 SEC LATER": kanal/003-moon/SENARYO.md scene 1 ("for about one point three seconds,
you would have no idea") and scene 3; ARASTIRMA.md: light ~1.28 s over 384,400 km. Darker sky with more
faint stars on the right: SENARYO.md scene 4 ("The sky gets darker, and faint stars have less glare")."""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1280, 720
HOR = 405                                    # horizon y
MX, MY, MR = 320, 292, 74                    # Moon on the left half
rng = np.random.default_rng(11)
yy, xx = np.mgrid[0:H, 0:W].astype(float)


def noise(scale, seed, octaves=4):
    """Multi-octave value noise in [0, 1], same field for both halves."""
    g = np.random.default_rng(seed)
    out = np.zeros((H, W))
    amp, tot = 1.0, 0.0
    for o in range(octaves):
        n = max(2, int(W / scale * 2 ** o))
        m = max(2, int(H / scale * 2 ** o))
        small = Image.fromarray((g.random((m, n)) * 255).astype(np.uint8))
        out += amp * np.asarray(small.resize((W, H), Image.BICUBIC), float) / 255
        tot += amp
        amp *= 0.5
    return out / tot


N1, N2, N3 = noise(300, 1), noise(60, 2), noise(25, 3, 3)
wave = noise(18, 4, 3)
wave = np.asarray(Image.fromarray((wave * 255).astype(np.uint8)).resize((W // 6, H)).resize((W, H), Image.BICUBIC), float) / 255  # stretched sideways
FINE = np.asarray(Image.fromarray((noise(6, 5, 2) * 255).astype(np.uint8)).resize((W // 4, H)).resize((W, H), Image.BICUBIC), float) / 255
hills = HOR - 18 - 34 * N1[HOR] - 10 * N2[HOR]          # far headland profile along x
ramp = np.clip((xx[0] - 330) / 240, 0, 1) ** 2 * (3 - 2 * np.clip((xx[0] - 330) / 240, 0, 1))
hills = (HOR - 6 - 8 * N2[HOR]) * (1 - ramp) + hills * ramp     # low on the left, rising gently to the right
shore = 610 - 35 * np.sin(xx[0] / W * np.pi * 1.2 + 0.4) - 10 * N2[600]


def scene(moon):
    L = 1.0 if moon else 0.0
    t = np.clip((yy) / HOR, 0, 1)[..., None]
    top = np.array([10, 16, 44]) if moon else np.array([3, 4, 13])
    low = np.array([46, 70, 112]) if moon else np.array([16, 22, 42])
    img = top * (1 - t) + low * t
    if moon:   # moon halo lights the sky
        d = np.hypot(xx - MX, yy - MY)
        img += (np.exp(-(d / 230) ** 2) * 0.9 + np.exp(-(d / 110) ** 2) * 0.6)[..., None] * np.array([70, 90, 120])
    # stars: more and brighter without the Moon's glare
    n_st = 260 if moon else 900
    sx, sy = rng.integers(0, W, n_st), rng.integers(0, HOR - 40, n_st)
    for x, y in zip(sx, sy):
        b = rng.uniform(40, 120) if moon else rng.uniform(70, 230)
        if moon and np.hypot(x - MX, y - MY) < 260:
            b *= 0.25
        img[y, x] += b
        if not moon and b > 190 and x + 1 < W and y + 1 < H:
            img[y, x + 1] += b * 0.4
            img[y + 1, x] += b * 0.4
    if not moon:   # faint Milky Way band
        band = np.exp(-(((yy - 0.45 * (xx - 640) - 120) / 70) ** 2)) * (0.4 + 0.6 * N2) * (yy < HOR)
        img += band[..., None] * np.array([40, 42, 60])
    # wispy clouds, silver-lit by the Moon
    cl = np.clip((N1 * 0.6 + N2 * 0.4 - 0.55) * 4, 0, 1) * ((yy > 250) & (yy < HOR - 20))
    img = img * (1 - 0.5 * cl[..., None]) + cl[..., None] * (np.array([120, 135, 160]) if moon else np.array([8, 10, 18])) * 0.5
    # Moon disc with maria
    if moon:
        d = np.hypot(xx - MX, yy - MY)
        disc = d < MR
        maria = np.clip((noise(40, 9, 3) - 0.5) * 3, 0, 1)
        limb = np.sqrt(np.clip(1 - (d / MR) ** 2, 0, 1))
        lum = (0.82 + 0.18 * limb) * (1 - 0.32 * maria)
        img[disc] = (np.array([252, 248, 232])[None] * lum[disc][:, None])
        edge = np.clip(1 - np.abs(d - MR) / 1.5, 0, 1)
        img += edge[..., None] * 60
    # sea
    sea = yy >= HOR
    depth = np.clip((yy - HOR) / (H - HOR), 0, 1)
    seacol = (np.array([22, 36, 66]) if moon else np.array([9, 12, 24]))[None, None] * (1 - 0.4 * depth[..., None])
    ripple = (wave - 0.5) * (26 if moon else 8)
    seacol = seacol + ripple[..., None]
    if moon:   # glitter path under the Moon, widening toward the viewer
        wpath = 14 + (yy - HOR) * 0.45
        path = np.exp(-((xx - MX) / wpath) ** 2)
        sparkle = np.clip((FINE - 0.5) * 5, 0, 1) ** 1.5
        seacol += (path * (0.35 + 1.6 * sparkle))[..., None] * np.array([210, 215, 200])
    else:      # faint star glints on the water
        seacol += (np.clip((wave - 0.8) * 4, 0, 1) * (rng.random((H, W)) > 0.995))[..., None] * 60
    img = np.where(sea[..., None], seacol, img)
    # far headland silhouette (sits on the horizon)
    head = (yy < HOR + 2) & (yy > hills[None, :])
    hcol = (np.array([16, 22, 38]) if moon else np.array([2, 3, 6]))
    rim = np.clip(1 - (yy - hills[None, :]) / 4, 0, 1) * head * L
    img = np.where(head[..., None], hcol + rim[..., None] * np.array([70, 80, 100]) + (N3[..., None] - 0.5) * 10, img)
    # beach and foam
    beach = yy > shore[None, :]
    foam = np.exp(-((yy - shore[None, :]) / 4) ** 2) * (0.6 + 0.4 * N3)
    sand = (np.array([78, 82, 96]) if moon else np.array([22, 23, 30])) * (0.8 + 0.4 * N2[..., None]) * (1 - 0.35 * np.clip((yy - shore) / 110, 0, 1))[..., None]
    img = np.where(beach[..., None], sand, img)
    img += foam[..., None] * (np.array([190, 200, 215]) if moon else np.array([45, 50, 62]))
    # dark foreground rocks in the corners
    rock = (yy > 655 - 70 * np.exp(-((xx - 70) / 110) ** 2) - 30 * N2) & (xx < 260)
    rock |= (yy > 660 - 90 * np.exp(-((xx - 1220) / 130) ** 2) - 30 * N2) & (xx > 1000)
    rcol = (np.array([14, 16, 24]) if moon else np.array([2, 2, 4])) + (N3[..., None] - 0.5) * (30 * L + 6)
    img = np.where(rock[..., None], rcol, img)
    return np.clip(img, 0, 255)


def paint(arr, seed, n=70000):
    """Cheap brush pass: short strokes in the local colour, mostly horizontal, longer on the sea."""
    src = Image.fromarray(arr.astype(np.uint8))
    S = 2
    big = src.resize((W * S, H * S), Image.BICUBIC)
    d = ImageDraw.Draw(big)
    g = np.random.default_rng(seed)
    px = np.asarray(src)
    star = (px.mean(axis=2) - np.asarray(src.filter(ImageFilter.GaussianBlur(3)), float).mean(axis=2)) > 18
    for _ in range(n):
        x, y = g.integers(0, W), g.integers(0, H)
        if np.hypot(x - MX, y - MY) < MR + 6:
            continue                                  # keep the Moon crisp
        if star[y, x]:
            continue
        c = tuple(int(v) for v in np.clip(px[y, x].astype(int) + g.integers(-6, 7, 3), 0, 255))
        if y >= HOR:
            ln, ang, w = g.uniform(6, 16), g.normal(0, 0.06), g.uniform(1.5, 3)
        else:
            ln, ang, w = g.uniform(4, 10), g.normal(0, 0.35), g.uniform(2, 3.5)
        dx, dy = np.cos(ang) * ln / 2, np.sin(ang) * ln / 2
        d.line(((x - dx) * S, (y - dy) * S, (x + dx) * S, (y + dy) * S), fill=c, width=int(w * S))
    out = np.asarray(big.resize((W, H), Image.LANCZOS), float)
    # keep stars and the Moon sharp: take the max with the unpainted image where it is much brighter
    bright = (arr.mean(axis=2) - out.mean(axis=2)) > 45
    out[bright] = arr[bright]
    return out


lit = paint(scene(True), 21)
dark = paint(scene(False), 22)
img = lit.copy()
img[:, W // 2:] = dark[:, W // 2:]
# canvas grain
img += (rng.random((H, W)) - 0.5)[..., None] * 8
out = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8))
glow = out.filter(ImageFilter.GaussianBlur(14))
out = Image.fromarray(np.clip(np.asarray(out, float) + 0.3 * np.asarray(glow, float), 0, 255).astype(np.uint8))

d = ImageDraw.Draw(out)
d.line((W // 2, 0, W // 2, H), fill=(245, 245, 250), width=6)

F = "C:/Windows/Fonts/impact.ttf"


def text(xy, s, size, fill, anchor):
    font = ImageFont.truetype(F, size)
    sh = Image.new("L", out.size, 0)
    ImageDraw.Draw(sh).text((xy[0] + 5, xy[1] + 7), s, font=font, anchor=anchor, fill=230)
    sh = sh.filter(ImageFilter.GaussianBlur(9))
    out.paste((0, 0, 0), (0, 0), sh)
    ImageDraw.Draw(out).text(xy, s, font=font, fill=fill, anchor=anchor)


text((W // 4, 165), "NOW", 150, (255, 250, 235), "ms")
text((3 * W // 4, 165), "1.3 SEC", 150, (255, 255, 255), "ms")
text((3 * W // 4, 300), "LATER", 120, (255, 205, 80), "ms")

out.save("kanal1_003_moon.png")
print("saved")
