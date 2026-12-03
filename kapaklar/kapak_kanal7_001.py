"""Thumbnail: channel 7 video 001 "How the Berlin Wall Worked, and How It Opened".
Graphic aerial map: dark stylised city (procedural streets, not traced), the Wall as a glowing
red line around a simplified West Berlin, a break of light at a northern crossing.
Text: 28 YEARS / 1 NIGHT. ARASTIRMA.md: sealed night to 13 Aug 1961; opened night of 9 Nov 1989
(Bornholmer Strasse, ~20,000 cross in the next hour). 13 Aug 1961 -> 9 Nov 1989 = 28 years.
Map is approximate and schematic.
Run: kanal/.venv/Scripts/python kapaklar/kapak_kanal7_001.py
"""
import math
from pathlib import Path
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

S = 2
W, H = 1280 * S, 720 * S
OUT = Path(__file__).with_name("kanal7_001_berlin_wall.png")
BG = (9, 12, 20)
rng = np.random.default_rng(1961)
CX, CY = 860 * S, 360 * S  # city centre


def P(x, y):
    return (x * S, y * S)


def wobble(pts, amp, n=6):
    """Subdivide a polyline and jitter it so it reads hand-made, not traced."""
    out = []
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        for k in range(n):
            t = k / n
            out.append((x0 + (x1 - x0) * t + rng.normal(0, amp), y0 + (y1 - y0) * t + rng.normal(0, amp)))
    out.append(pts[-1])
    return out


def streets(d):
    # radial arterials
    for i in range(16):
        a = math.radians(i * 22.5 + rng.uniform(-6, 6))
        r0, r1 = 40 * S, 900 * S
        pts = [(CX + r * math.cos(a + 0.06 * math.sin(r / 90 / S)), CY + r * math.sin(a + 0.06 * math.sin(r / 90 / S)))
               for r in np.linspace(r0, r1, 30)]
        d.line(pts, fill=(46, 54, 74), width=4 * S)
    # ring roads
    for rr in (120, 250, 420, 600):
        pts = [(CX + rr * S * 1.15 * math.cos(t) * (1 + 0.05 * math.sin(3 * t)),
                CY + rr * S * 0.9 * math.sin(t) * (1 + 0.05 * math.cos(2 * t)))
               for t in np.linspace(0, 2 * math.pi, 120)]
        d.line(pts, fill=(48, 58, 80), width=3 * S)
    # local blocks: jittered grid patches with varying angles
    for _ in range(260):
        bx, by = rng.uniform(-200, 1480) * S, rng.uniform(-100, 820) * S
        ang = rng.uniform(0, math.pi)
        ca, sa = math.cos(ang), math.sin(ang)
        size, step = rng.uniform(40, 90) * S, rng.uniform(11, 18) * S
        for k in np.arange(-size, size, step):
            for (u0, v0, u1, v1) in ((k, -size, k, size), (-size, k, size, k)):
                d.line([(bx + u0 * ca - v0 * sa, by + u0 * sa + v0 * ca),
                        (bx + u1 * ca - v1 * sa, by + u1 * sa + v1 * ca)], fill=(24, 29, 42), width=S)


def main():
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    streets(d)

    # river: a slow band from east to west through the centre (schematic)
    river = [(W + 40 * S, 300 * S)]
    for x in np.linspace(1280, -40, 40):
        river.append((x * S, (330 + 45 * math.sin(x / 140) + 25 * math.sin(x / 57)) * S))
    d.line(river, fill=(22, 48, 72), width=22 * S, joint="curve")
    d.line(river, fill=(30, 66, 96), width=8 * S, joint="curve")

    # simplified West Berlin outline (left part of frame); right edge = inner-city wall
    west = [P(-60, -40), P(560, -40), P(600, 60), P(690, 95), P(735, 160), P(712, 240), P(760, 300),
            P(748, 380), P(790, 450), P(770, 540), P(820, 620), P(860, 760), P(-60, 760)]
    wall = wobble(west[1:-1], 2.5 * S)

    # tint: West warmer, East cooler, so the cut reads as two halves
    tint = Image.new("L", (W, H), 0)
    ImageDraw.Draw(tint).polygon(west, fill=255)
    warm = Image.new("RGB", (W, H), (30, 16, 20))
    cool = Image.new("RGB", (W, H), (6, 14, 28))
    img = ImageChops.add(img, Image.composite(warm, cool, tint))

    # gap in the wall where the crossing opens (northern part of the inner border)
    gi = int(len(wall) * 0.22)
    seg_a, seg_b = wall[:gi], wall[gi + 3:]
    gap = wall[gi + 1]

    glow = Image.new("RGB", (W, H), (0, 0, 0))
    gd = ImageDraw.Draw(glow)
    for seg in (seg_a, seg_b):
        gd.line(seg, fill=(255, 30, 30), width=34 * S, joint="curve")
    gd.ellipse([gap[0] - 38 * S, gap[1] - 38 * S, gap[0] + 38 * S, gap[1] + 38 * S], fill=(255, 215, 140))
    for rad, k in ((60, 1.0), (22, 1.0), (8, 0.9)):
        img = ImageChops.add(img, glow.filter(ImageFilter.GaussianBlur(rad * S)).point(lambda v, k=k: int(v * k)))
    d = ImageDraw.Draw(img)
    for seg in (seg_a, seg_b):
        d.line(seg, fill=(255, 60, 50), width=12 * S, joint="curve")
        d.line(seg, fill=(255, 190, 170), width=4 * S, joint="curve")
    d.ellipse([gap[0] - 16 * S, gap[1] - 16 * S, gap[0] + 16 * S, gap[1] + 16 * S], fill=(255, 250, 230))

    # darken the left for text
    shade = Image.new("L", (W, H), 0)
    sd = ImageDraw.Draw(shade)
    for x in range(0, W, 4):
        v = int(max(0.0, 1 - x / (W * 0.5)) ** 1.4 * 200)
        sd.rectangle([x, 0, x + 4, H], fill=v)
    img = Image.composite(Image.new("RGB", (W, H), BG), img, shade)

    # small district labels
    lf = ImageFont.truetype("C:/Windows/Fonts/bahnschrift.ttf", 30 * S)
    lf.set_variation_by_name("Bold")
    d = ImageDraw.Draw(img)
    d.text(P(560, 470), "WEST", font=lf, fill=(200, 170, 170), anchor="mm")
    d.text(P(1010, 470), "EAST", font=lf, fill=(150, 175, 205), anchor="mm")

    # headline
    def big(px, text, xy, fill, glow_col=None):
        f = ImageFont.truetype("C:/Windows/Fonts/bahnschrift.ttf", px * S)
        f.set_variation_by_name("Bold Condensed")
        nonlocal img
        if glow_col:
            g = Image.new("RGB", (W, H), (0, 0, 0))
            ImageDraw.Draw(g).text(xy, text, font=f, fill=glow_col, anchor="ls")
            img = ImageChops.add(img, g.filter(ImageFilter.GaussianBlur(18 * S)))
        dd = ImageDraw.Draw(img)
        dd.text((xy[0] + 6 * S, xy[1] + 6 * S), text, font=f, fill=(0, 0, 0), anchor="ls")
        dd.text(xy, text, font=f, fill=fill, anchor="ls")

    big(190, "28 YEARS", P(48, 300), (255, 64, 56), glow_col=(170, 20, 20))
    big(190, "1 NIGHT", P(48, 520), (255, 246, 228), glow_col=(150, 120, 60))

    img.resize((1280, 720), Image.LANCZOS).save(OUT)
    print(OUT)


if __name__ == "__main__":
    main()
