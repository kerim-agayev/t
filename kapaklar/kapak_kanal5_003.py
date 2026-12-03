"""New thumbnail, channel 5 video 003 (chess Turk), 18th-century playbill / engraving style.
Run from repo root: kanal/.venv/Scripts/python kapaklar/kapak_kanal5_003.py
Renders the video's own Three.js cutaway (our model, 1857-account reconstruction) from a temp copy of the scene
with a cover shot, no floor and a magenta key background, then turns it into a sepia line engraving.
Text "A MAN INSIDE": video says a grown adult hid inside in Maelzel's America
(kanal_5/003-chess-turk/sahneler.py Players: "the answer is C: a grown adult"; ARASTIRMA.md row 21)."""
import shutil
import subprocess
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "kanal_5/003-chess-turk"
OUT = ROOT / "kapaklar/kanal5_003_chess_turk.png"
W, H, S = 1280, 720, 2              # draw at 2x, downsample at the end
F = "C:/Windows/Fonts/"


def render_scene():
    tmp = Path(tempfile.mkdtemp())
    for n in ("index.html", "zaman.json"):
        shutil.copy(SRC / n, tmp / n)
    shutil.copytree(SRC / "lib", tmp / "lib")
    p = tmp / "lib/cekimler.js"
    s = p.read_text(encoding="utf-8")
    s = s.replace("  3: { set: 'oda', cam: [-16,", "  4: { set: 'oda', cam: [16, 8, 12.5, -0.2, 2.6, -0.3], s: () => kesit({ duvar: 1, adam: 2, h: 0.55, vur: { adam: 0.1 } }), kat: [], ui: () => {} },\n  3: { set: 'oda', cam: [-16,", 1)
    p.write_text(s, encoding="utf-8")
    p = tmp / "lib/sahne.js"
    s = p.read_text(encoding="utf-8")
    s = s.replace("  for (let i = -30; i <= 30; i++) {\n    const p = ekle(", "  const temiz = new URLSearchParams(location.search).has('temiz');\n  for (let i = -30; i <= 30; i++) {\n    const p = ekle(", 1)
    s = s.replace("    p.position.z = (i % 3) * 2;", "    p.position.z = (i % 3) * 2; if (temiz) p.visible = false;", 1)
    s = s.replace("  const ek = ekKur(scene);", "  const ek = ekKur(scene);\n  if (temiz) { scene.background = new THREE.Color(0xff00ff); scene.fog.near = 900; scene.fog.far = 1000; }", 1)
    s = s.replace("scene.fog.near = I.sis[0]; scene.fog.far = I.sis[1];", "if (!temiz) { scene.fog.near = I.sis[0]; scene.fog.far = I.sis[1]; }", 1)
    p.write_text(s, encoding="utf-8")
    subprocess.run(["node", str(ROOT / "kanal_5/araclar/render.mjs"), str(tmp / "index.html"), "--stills", "0.5",
                    "--out", str(tmp / "out"), "--width", "1920", "--height", "1080", "--query", "kapak=4&temiz=1",
                    "--timeout", "180"], check=True)
    im = Image.open(tmp / "out/frame_000.50s.png").convert("RGB")
    shutil.rmtree(tmp, ignore_errors=True)
    return im


def paper(w, h, rng):
    """Aged laid paper: warm base, blotchy foxing, soft vignette, fibres."""
    base = np.zeros((h, w, 3))
    base[:] = (236, 219, 184)
    blot = Image.fromarray((rng.random((h // 40, w // 40)) * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)
    blot = np.asarray(blot.filter(ImageFilter.GaussianBlur(30)), float) / 255
    base *= (0.93 + 0.09 * blot)[..., None]
    fine = rng.normal(0, 5, (h, w))
    base += fine[..., None]
    y, x = np.mgrid[0:h, 0:w]
    v = ((x - w / 2) / (w / 2)) ** 2 + ((y - h / 2) / (h / 2)) ** 2
    base *= (1 - 0.18 * np.clip(v - 0.35, 0, 1))[..., None]
    base[..., 2] -= 10 * np.clip(v - 0.5, 0, 1)
    return base


def engrave(rgb, alpha):
    """Tone -> ink coverage with three crossing hatch layers plus contour lines."""
    a = np.asarray(rgb, float) / 255
    lum = 0.30 * a[..., 0] + 0.59 * a[..., 1] + 0.11 * a[..., 2]
    lum = 0.78 * lum + 0.22 * a.max(axis=2)            # coloured surfaces (red robe, wood) read lighter
    lum = np.clip((lum - 0.07) / 0.82, 0, 1) ** 1.2
    h, w = lum.shape
    y, x = np.mgrid[0:h, 0:w].astype(float)
    sp = 7.0
    ink = np.zeros_like(lum)

    def hatch(angle, thresh, width):
        th = np.deg2rad(angle)
        d = (x * np.cos(th) + y * np.sin(th)) / sp
        f = np.abs(d - np.round(d))                   # 0 at line centre
        dark = np.clip((thresh - lum) / thresh, 0, 1)  # how far below this layer's threshold
        return np.clip((dark * width - f) * 6, 0, 1)

    ink = np.maximum(ink, hatch(35, 0.82, 0.55))
    ink = np.maximum(ink, hatch(-35, 0.55, 0.55))
    ink = np.maximum(ink, hatch(90, 0.30, 0.6))
    ink = np.maximum(ink, (lum < 0.08) * 1.0)
    # contours from luminance and alpha edges
    L = Image.fromarray((lum * 255).astype(np.uint8))
    e1 = np.asarray(L.filter(ImageFilter.FIND_EDGES), float) / 255
    A = Image.fromarray((alpha * 255).astype(np.uint8))
    e2 = np.asarray(A.filter(ImageFilter.FIND_EDGES).filter(ImageFilter.MaxFilter(3)), float) / 255
    edge = np.clip(e1 * 2.2 - 0.12, 0, 1)
    ink = np.maximum(ink, edge)
    ink = np.maximum(ink, e2)
    return ink * alpha


def text_img(txt, font, size, sx=1.0, sy=1.0, fill=(0, 0, 0, 255)):
    f = ImageFont.truetype(font, size)
    l, t, r, b = f.getbbox(txt)
    im = Image.new("RGBA", (r - l + 4, b - t + 4), (0, 0, 0, 0))
    ImageDraw.Draw(im).text((2 - l, 2 - t), txt, font=f, fill=fill)
    return im.resize((int(im.width * sx), int(im.height * sy)), Image.LANCZOS)


def main():
    rng = np.random.default_rng(3)
    Wb, Hb = W * S, H * S
    src = render_scene()                                   # 1920x1080, magenta key
    a = np.asarray(src, float)
    key = np.clip(((a[..., 0] - a[..., 1]) + (a[..., 2] - a[..., 1])) / 2, 0, 255)   # magenta-ness
    alpha = 1 - np.clip((key - 60) / 90, 0, 1)
    ys, xs = np.where(alpha > 0.5)
    x0, x1, y0, y1 = xs.min() - 10, xs.max() + 10, ys.min() - 10, ys.max() + 10
    crop = src.crop((x0, y0, x1, y1))
    al = Image.fromarray((alpha * 255).astype(np.uint8)).crop((x0, y0, x1, y1))
    th = int(Hb * 0.82)                                    # figure height on the 2x canvas
    tw = int(crop.width * th / crop.height)
    crop = crop.resize((tw, th), Image.LANCZOS)
    al = np.asarray(al.resize((tw, th), Image.LANCZOS), float) / 255
    ink = engrave(crop, al)

    canvas = paper(Wb, Hb, rng)
    sepia = np.array([58, 34, 20], float)
    ox, oy = int(Wb * 0.56), int(Hb * 0.07)
    reg = canvas[oy:oy + th, ox:ox + tw]
    canvas[oy:oy + th, ox:ox + tw] = reg * (1 - ink[..., None]) + sepia * ink[..., None]
    img = Image.fromarray(np.clip(canvas, 0, 255).astype(np.uint8)).convert("RGBA")
    d = ImageDraw.Draw(img)

    # ornate double frame with corner rosettes
    ink_c = (58, 34, 20, 255)
    m = 26 * S
    d.rectangle([m, m, Wb - m, Hb - m], outline=ink_c, width=7 * S)
    d.rectangle([m + 14 * S, m + 14 * S, Wb - m - 14 * S, Hb - m - 14 * S], outline=ink_c, width=2 * S)
    for cx, cy in [(m + 7 * S, m + 7 * S), (Wb - m - 7 * S, m + 7 * S), (m + 7 * S, Hb - m - 7 * S), (Wb - m - 7 * S, Hb - m - 7 * S)]:
        d.ellipse([cx - 16 * S, cy - 16 * S, cx + 16 * S, cy + 16 * S], fill=(236, 219, 184, 255), outline=ink_c, width=3 * S)
        d.ellipse([cx - 7 * S, cy - 7 * S, cx + 7 * S, cy + 7 * S], fill=ink_c)

    # playbill type block (left): A / MAN / INSIDE
    red = (150, 28, 18, 255)
    left, right = 70 * S, 690 * S
    colw = right - left
    t1 = text_img("A MAN", F + "timesbd.ttf", 200 * S, 1.0, 1.0, ink_c)
    t1 = t1.resize((colw, int(t1.height * colw / t1.width)), Image.LANCZOS)
    t2 = text_img("INSIDE", F + "georgiab.ttf", 200 * S, 1.0, 1.0, red)
    t2 = t2.resize((colw, int(t2.height * colw / t2.width * 1.25)), Image.LANCZOS)
    y = 150 * S
    rule = lambda yy, wdt: d.rectangle([left, yy, right, yy + wdt], fill=ink_c)
    rule(y - 34 * S, 5 * S)
    rule(y - 24 * S, 2 * S)
    img.alpha_composite(t1, (left, y))
    y += t1.height + 26 * S
    # small ornament row between the lines
    cx = (left + right) // 2
    d.line([left + 40 * S, y, cx - 30 * S, y], fill=ink_c, width=3 * S)
    d.line([cx + 30 * S, y, right - 40 * S, y], fill=ink_c, width=3 * S)
    d.polygon([(cx, y - 14 * S), (cx + 14 * S, y), (cx, y + 14 * S), (cx - 14 * S, y)], fill=red)
    y += 30 * S
    img.alpha_composite(t2, (left, y))
    y += t2.height + 22 * S
    rule(y, 2 * S)
    rule(y + 10 * S, 5 * S)

    img = img.convert("RGB").resize((W, H), Image.LANCZOS)
    img.save(OUT)
    print(OUT)


if __name__ == "__main__":
    main()
