"""Thumbnail: channel 6 video 001 "Stop Signs Weren't Always Red".
Pop-art colour-block poster: 1927 yellow octagon -> 1954 red octagon.
Facts: kanal_6/001-stop-sign/ARASTIRMA.md rows 21 (1927 manual: yellow octagon, black STOP)
and 28 (Sept 1954 revision: red background, white STOP).
Run: kanal/.venv/Scripts/python kapaklar/kapak_kanal6_001.py
"""
import math
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFont

S = 2  # supersample
W, H = 1280 * S, 720 * S
OUT = Path(__file__).with_name("kanal6_001_stop_sign.png")
F = "C:/Windows/Fonts/"
INK = (18, 14, 22)
BLUE, BLUE_DOT = (28, 64, 214), (70, 120, 255)
MINT, MINT_DOT = (20, 205, 190), (120, 245, 225)
YEL, RED = (255, 206, 0), (226, 22, 38)


def font(name, px):
    return ImageFont.truetype(F + name, px * S)


def halftone(img, poly_mask, dot, spacing=22, rmax=7.5, origin=(0, 0)):
    """Dots grow toward `origin` corner; drawn only inside mask."""
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    sp = spacing * S
    diag = math.hypot(W, H)
    for j, y in enumerate(range(0, H + sp, sp)):
        off = sp // 2 if j % 2 else 0
        for x in range(-sp, W + sp, sp):
            cx = x + off
            t = 1 - math.hypot(cx - origin[0], y - origin[1]) / diag
            r = rmax * S * max(0.12, t) ** 1.3
            d.ellipse([cx - r, y - r, cx + r, y + r], fill=dot)
    img.paste(layer, (0, 0), ImageChops.multiply(layer.split()[3], poly_mask))


def octagon(cx, cy, r, rot):
    return [(cx + r * math.cos(math.radians(22.5 + 45 * i + rot)),
             cy + r * math.sin(math.radians(22.5 + 45 * i + rot))) for i in range(8)]


def sign(img, cx, cy, r, rot, fill, word_col, ring_col):
    d = ImageDraw.Draw(img)
    sh = 16 * S  # hard comic drop shadow
    d.polygon(octagon(cx + sh, cy + sh, r, rot), fill=INK)
    d.polygon(octagon(cx, cy, r, rot), fill=INK)
    d.polygon(octagon(cx, cy, r - 11 * S, rot), fill=ring_col)
    d.polygon(octagon(cx, cy, r - 22 * S, rot), fill=fill)
    # glossy pop highlight band
    hl = Image.new("RGBA", img.size, (0, 0, 0, 0))
    hd = ImageDraw.Draw(hl)
    hd.polygon(octagon(cx, cy, r - 22 * S, rot), fill=(255, 255, 255, 255))
    band = Image.new("L", img.size, 0)
    bd = ImageDraw.Draw(band)
    bd.ellipse([cx - r * 1.6, cy - r * 2.25, cx + r * 0.9, cy - r * 0.35], fill=70)
    hl.putalpha(Image.composite(band, Image.new("L", img.size, 0), hl.split()[3]))
    img.alpha_composite(hl)
    # word, rotated with the sign
    txt = Image.new("RGBA", (int(r * 2), int(r * 2)), (0, 0, 0, 0))
    td = ImageDraw.Draw(txt)
    fnt = font("impact.ttf", int(r / S * 0.62))
    td.text((r, r), "STOP", font=fnt, fill=word_col, anchor="mm")
    txt = txt.rotate(-rot, resample=Image.BICUBIC)
    img.alpha_composite(txt, (int(cx - r), int(cy - r)))


def outlined(img, xy, text, fnt, fill, stroke=12, shadow=12, anchor="mm"):
    d = ImageDraw.Draw(img)
    x, y = xy
    d.text((x + shadow * S, y + shadow * S), text, font=fnt, fill=INK, anchor=anchor,
           stroke_width=stroke * S, stroke_fill=INK)
    d.text((x, y), text, font=fnt, fill=fill, anchor=anchor, stroke_width=stroke * S, stroke_fill=INK)


def main():
    img = Image.new("RGBA", (W, H), MINT + (255,))
    # diagonal colour-block split
    split = [(0, 0), (int(W * 0.56), 0), (int(W * 0.44), H), (0, H)]
    left = Image.new("L", (W, H), 0)
    ImageDraw.Draw(left).polygon(split, fill=255)
    right = Image.eval(left, lambda v: 255 - v)
    img.paste(Image.new("RGBA", (W, H), BLUE + (255,)), (0, 0), left)
    halftone(img, left, BLUE_DOT + (255,), origin=(0, H))
    halftone(img, right, MINT_DOT + (255,), origin=(W, 0))
    d = ImageDraw.Draw(img)
    d.line([split[1], split[2]], fill=INK, width=14 * S)

    # comic burst behind the arrow
    cx, cy = W * 0.5, H * 0.56
    pts = []
    for i in range(28):
        a = math.radians(i * 360 / 28)
        rr = (175 if i % 2 else 108) * S
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a) * 0.9))
    d.polygon([(x + 10 * S, y + 10 * S) for x, y in pts], fill=INK)
    d.polygon(pts, fill=(255, 255, 255), outline=INK, width=8 * S)

    # signs
    sign(img, int(W * 0.25), int(H * 0.585), 238 * S, -9, YEL, INK, INK)
    sign(img, int(W * 0.75), int(H * 0.56), 238 * S, 8, RED, (255, 255, 255), (255, 255, 255))

    # arrow (yellow era -> red)
    d = ImageDraw.Draw(img)
    ax, ay = cx, cy
    arrow = [(-92, -32), (22, -32), (22, -76), (104, 0), (22, 76), (22, 32), (-92, 32)]
    a_pts = [(ax + x * S, ay + y * S) for x, y in arrow]
    d.polygon([(x + 8 * S, y + 8 * S) for x, y in a_pts], fill=INK)
    d.polygon(a_pts, fill=RED, outline=INK, width=7 * S)

    # years
    yf = font("impact.ttf", 150)
    outlined(img, (int(W * 0.235), int(H * 0.135)), "1927", yf, YEL)
    outlined(img, (int(W * 0.765), int(H * 0.135)), "1954", yf, (255, 255, 255))

    img = img.convert("RGB").resize((1280, 720), Image.LANCZOS)
    img.save(OUT)
    print(OUT)


if __name__ == "__main__":
    main()
