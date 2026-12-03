"""New thumbnail, channel 5 video 001 (Antikythera), technical blueprint / patent-drawing style.
Run from repo root: kanal/.venv/Scripts/python kapaklar/kapak_kanal5_001.py
Facts on it (kanal_5/001-antikythera/sahneler.py, ARASTIRMA.md):
- "30 GEARS": Evidence_1 "Among them are 30 bronze gear wheels. 27 sit packed inside ... Fragment A" (ARASTIRMA row: 30 gears, 27 in A).
- Tooth counts 64, 38, 48, 24, 127, 32: Moon_1 path (K1, K2: b2, c1, c2, d1, d2, e2); several are best estimates (ARASTIRMA row 36),
  so the drawing carries a small "schematic / best estimates" note. Gear sizes follow tooth count; layout and fragment outline are schematic."""
import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "kapaklar/kanal5_001_antikythera.png"
W, H, S = 1280, 720, 2
F = "C:/Windows/Fonts/"
LINE = (236, 244, 255, 255)
FAINT = (150, 190, 235, 255)
BLUE = (18, 56, 118)


def font(size, var="Bold"):
    f = ImageFont.truetype(F + "bahnschrift.ttf", size)
    f.set_variation_by_name(var)
    return f


def background(rng):
    w, h = W * S, H * S
    y, x = np.mgrid[0:h, 0:w]
    v = ((x - w * 0.62) / w) ** 2 + ((y - h * 0.5) / h) ** 2
    base = np.zeros((h, w, 3))
    base[:] = BLUE
    base *= (1.12 - 0.75 * v)[..., None]
    blot = Image.fromarray((rng.random((h // 60, w // 60)) * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)
    blot = np.asarray(blot.filter(ImageFilter.GaussianBlur(40)), float) / 255
    base *= (0.94 + 0.1 * blot)[..., None]
    base += rng.normal(0, 3.5, (h, w))[..., None]
    img = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8)).convert("RGBA")
    g = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(g)
    step = 20 * S
    for i in range(0, w, step):
        d.line([i, 0, i, h], fill=(170, 200, 240, 34 if i % (5 * step) else 60), width=S if i % (5 * step) else 2 * S)
    for j in range(0, h, step):
        d.line([0, j, w, j], fill=(170, 200, 240, 34 if j % (5 * step) else 60), width=S if j % (5 * step) else 2 * S)
    return Image.alpha_composite(img, g)


def gear_poly(cx, cy, n, module, rot=0.0):
    """Outline of an n-tooth spur gear (trapezoid teeth). Pitch radius = module * n / 2."""
    rp = module * n / 2
    ra, rd = rp + module, rp - 1.25 * module
    pts = []
    for k in range(n):
        a0 = rot + 2 * math.pi * k / n
        p = 2 * math.pi / n
        for frac, r in ((0.0, rd), (0.12, rd), (0.3, ra), (0.55, ra), (0.73, rd), (1.0, rd)):
            a = a0 + frac * p
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts, rp, rd


def draw_gear(d, cx, cy, n, module, rot=0.0, spokes=4, fill=BLUE + (255,), w=2 * S):
    pts, rp, rd = gear_poly(cx, cy, n, module, rot)
    d.polygon(pts, fill=fill, outline=LINE, width=w)
    rim = rd - 0.16 * rd - 6 * S
    hub = max(0.16 * rp, 10 * S)
    if spokes and rim > hub + 12 * S:
        d.ellipse([cx - rim, cy - rim, cx + rim, cy + rim], outline=LINE, width=w)
        sw = max(0.12 * rp, 7 * S)
        for k in range(spokes):                        # spoke edges, gap between spokes stays as open window
            a = rot * 0.5 + math.pi / 4 + 2 * math.pi * k / spokes
            for side in (-1, 1):
                ox, oy = -math.sin(a) * sw / 2 * side, math.cos(a) * sw / 2 * side
                d.line([cx + hub * math.cos(a) + ox, cy + hub * math.sin(a) + oy,
                        cx + rim * math.cos(a) + ox, cy + rim * math.sin(a) + oy], fill=LINE, width=w)
    d.ellipse([cx - hub, cy - hub, cx + hub, cy + hub], outline=LINE, width=w)
    d.ellipse([cx - 4 * S, cy - 4 * S, cx + 4 * S, cy + 4 * S], fill=LINE)
    # pitch circle, dashed (drafting convention)
    for k in range(0, 360, 6):
        a0, a1 = math.radians(k), math.radians(k + 3)
        d.arc([cx - rp, cy - rp, cx + rp, cy + rp], k, k + 3, fill=FAINT, width=S)
    return rp


def centre_line(d, cx, cy, r):
    for (x0, y0, x1, y1) in ((cx - r, cy, cx + r, cy), (cx, cy - r, cx, cy + r)):
        L = math.hypot(x1 - x0, y1 - y0)
        segs = [(0, 0.38), (0.44, 0.48), (0.52, 0.56), (0.62, 1.0)]
        for a, b in segs:
            d.line([x0 + (x1 - x0) * a, y0 + (y1 - y0) * a, x0 + (x1 - x0) * b, y0 + (y1 - y0) * b], fill=FAINT, width=S)


def label(d, x, y, tx, ty, txt, f):
    """Leader line with a dot, ending in a boxed tooth-count label."""
    d.ellipse([x - 5 * S, y - 5 * S, x + 5 * S, y + 5 * S], fill=LINE)
    d.line([x, y, tx, ty], fill=LINE, width=2 * S)
    l, t, r, b = d.textbbox((0, 0), txt, font=f)
    pad = 7 * S
    bx = tx if tx >= x else tx - (r - l) - 2 * pad
    d.rectangle([bx, ty - (b - t) / 2 - pad, bx + (r - l) + 2 * pad, ty + (b - t) / 2 + pad], fill=BLUE + (255,), outline=LINE, width=2 * S)
    d.text((bx + pad - l, ty - (b - t) / 2 - t), txt, font=f, fill=LINE)


def arrow(d, x0, y0, x1, y1, w):
    d.line([x0, y0, x1, y1], fill=LINE, width=w)
    for (ax, ay, bx, by) in ((x0, y0, x1, y1), (x1, y1, x0, y0)):
        a = math.atan2(by - ay, bx - ax)
        L = 16 * S
        d.polygon([(ax, ay), (ax + L * math.cos(a + 0.3), ay + L * math.sin(a + 0.3)),
                   (ax + L * math.cos(a - 0.3), ay + L * math.sin(a - 0.3))], fill=LINE)


def fragment_outline(d, cx, cy, rx, ry, rng):
    """Irregular corroded-lump outline (schematic, not a trace of the real piece), dashed."""
    n = 220
    noise = np.zeros(n)
    for k, amp in ((3, 0.07), (5, 0.05), (9, 0.035), (17, 0.02), (31, 0.012)):
        ph = rng.uniform(0, 2 * math.pi)
        noise += amp * np.cos(k * np.linspace(0, 2 * math.pi, n, endpoint=False) + ph)
    pts = []
    for i in range(n):
        a = 2 * math.pi * i / n
        pts.append((cx + rx * (1 + noise[i]) * math.cos(a), cy + ry * (1 + noise[i]) * math.sin(a)))
    for i in range(n):
        if i % 4 < 3:
            d.line([pts[i], pts[(i + 1) % n]], fill=LINE, width=3 * S)
    return pts


def main():
    rng = np.random.default_rng(11)
    img = background(rng)
    d = ImageDraw.Draw(img)
    m = 3.3 * S                                   # module: same tooth size on every wheel, so sizes follow tooth counts
    small = font(22 * S, "Bold SemiCondensed")
    tiny = font(15 * S, "SemiBold SemiCondensed")

    # gear train of the Moon path, 64 -> 38 | 48 -> 24 | 127 -> 32  (| = same axle)
    E = (958 * S, 352 * S)                                     # 127 + 24 axle
    r127, r24 = m * 127 / 2, m * 24 / 2
    r48, r38, r64, r32 = m * 48 / 2, m * 38 / 2, m * 64 / 2, m * 32 / 2
    a = math.radians(200)
    C = (E[0] + (r24 + r48) * math.cos(a), E[1] + (r24 + r48) * math.sin(a))    # 48 + 38 axle
    a = math.radians(125)
    B = (C[0] + (r38 + r64) * math.cos(a), C[1] + (r38 + r64) * math.sin(a))    # 64
    a = math.radians(-35)
    D = (E[0] + (r127 + r32) * math.cos(a), E[1] + (r127 + r32) * math.sin(a))  # 32

    fragment_outline(d, 935 * S, 380 * S, 318 * S, 300 * S, rng)
    centre_line(d, *E, r127 + 30 * S)
    draw_gear(d, *E, 127, m, rot=0.02, spokes=4)
    draw_gear(d, *D, 32, m, rot=0.1, spokes=0)
    draw_gear(d, *C, 48, m, rot=0.05, spokes=4)
    draw_gear(d, *B, 64, m, rot=0.0, spokes=4)
    draw_gear(d, *C, 38, m, rot=0.2, spokes=0)
    draw_gear(d, *E, 24, m, rot=0.0, spokes=0)

    # dimension line across the 127 wheel
    yy = E[1] + r127 + 30 * S
    d.line([E[0] - r127, E[1] + 20 * S, E[0] - r127, yy + 10 * S], fill=FAINT, width=S)
    d.line([E[0] + r127, E[1] + 20 * S, E[0] + r127, yy + 10 * S], fill=FAINT, width=S)
    arrow(d, E[0] - r127, yy, E[0] + r127, yy, 2 * S)
    t = "127 T"
    l, tt, r, b = d.textbbox((0, 0), t, font=small)
    d.rectangle([E[0] - (r - l) / 2 - 8 * S, yy - 16 * S, E[0] + (r - l) / 2 + 8 * S, yy + 16 * S], fill=BLUE + (255,))
    d.text((E[0] - (r - l) / 2 - l, yy - (b - tt) / 2 - tt), t, font=small, fill=LINE)

    # tooth-count call-outs
    label(d, B[0] - r64 * 0.55, B[1] + r64 * 0.55, B[0] - r64 - 30 * S, B[1] + r64 + 22 * S, "64 T", small)
    label(d, C[0] - r38 * 0.4, C[1] - r38 * 0.55, C[0] - 150 * S, C[1] - r48 - 60 * S, "38 T | 48 T", small)
    label(d, D[0] - r32 * 0.3, D[1] - r32 * 0.5, D[0] - r32 - 40 * S, D[1] - r32 - 40 * S, "32 T", small)
    label(d, 680 * S, 590 * S, 600 * S, 640 * S, "FRAGMENT A", small)

    # big label
    big = font(330 * S, "Bold Condensed")
    mid = font(150 * S, "Bold Condensed")
    x0 = 62 * S
    d.text((x0 - 6 * S, 40 * S), "30", font=big, fill=(255, 255, 255, 255))
    d.text((x0 + 2 * S, 345 * S), "GEARS", font=mid, fill=(255, 255, 255, 255))
    l, t, r, b = d.textbbox((x0 + 2 * S, 345 * S), "GEARS", font=mid)
    d.line([x0 + 6 * S, b + 22 * S, r, b + 22 * S], fill=LINE, width=4 * S)
    d.line([x0 + 6 * S, b + 34 * S, r, b + 34 * S], fill=FAINT, width=S)

    # small drafting notes (honesty note: schematic, some counts are best estimates)
    d.text((x0 + 6 * S, b + 52 * S), "FIG. 1  MOON GEAR PATH", font=tiny, fill=LINE)
    d.text((x0 + 6 * S, b + 76 * S), "SCHEMATIC. SOME TOOTH COUNTS ARE BEST ESTIMATES", font=tiny, fill=FAINT)

    # sheet border
    mg = 18 * S
    d.rectangle([mg, mg, W * S - mg, H * S - mg], outline=LINE, width=3 * S)
    d.rectangle([mg + 8 * S, mg + 8 * S, W * S - mg - 8 * S, H * S - mg - 8 * S], outline=FAINT, width=S)
    for k in range(1, 16):
        x = mg + k * (W * S - 2 * mg) / 16
        d.line([x, mg, x, mg + 8 * S], fill=LINE, width=S)

    out = img.convert("RGB").filter(ImageFilter.GaussianBlur(0.6)).resize((W, H), Image.LANCZOS)
    out.save(OUT)
    print(OUT)


if __name__ == "__main__":
    main()
