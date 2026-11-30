"""python stills.py <video-klasörü> [Sahne ...]   SES VE VİDEO ÜRETMEDEN her cümlenin son karesi + yerleşim denetimi.
Çıktı: media/kare/<Sahne>_<n>.png; onizleme/sayfa_<k>.png (yalnız tüm sahneler çalışınca)."""
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).parent
klasor = (HERE / sys.argv[1]).resolve()
secili = sys.argv[2:]
sys.path[:0] = [str(HERE), str(klasor)]
from manim import Text, tempconfig  # noqa: E402

import sahneler  # noqa: E402
from gazete import ALT  # noqa: E402

kare_dir = klasor / "media/kare"
kare_dir.mkdir(parents=True, exist_ok=True)
sorunlar, kareler = [], []


def metinler(m):
    if isinstance(m, Text):
        if max((s.get_fill_opacity() for s in m.family_members_with_points()), default=0) > .3:
            yield m
        return
    for alt in m.submobjects:
        yield from metinler(alt)


def denetle(sahne, ad):
    govde = [t for m in sahne.mobjects for t in metinler(m)]
    for i, a in enumerate(govde):
        x0, x1, y0, y1 = a.get_left()[0], a.get_right()[0], a.get_bottom()[1], a.get_top()[1]
        isim = repr(a.original_text)
        if x0 < -7.6 or x1 > 7.6 or y1 > 4.35 or y0 < ALT:
            sorunlar.append(f"{ad}: taşma {isim} x={x0:.2f}..{x1:.2f} y={y0:.2f}..{y1:.2f}")
        for b in govde[i + 1:]:
            gx = min(x1, b.get_right()[0]) - max(x0, b.get_left()[0])
            gy = min(y1, b.get_top()[1]) - max(y0, b.get_bottom()[1])
            if gx > .06 and gy > .06:
                sorunlar.append(f"{ad}: çakışma {isim} / {b.original_text!r} ({gx:.2f}x{gy:.2f})")


for ad in sahneler.TEXT:
    if secili and ad not in secili:
        continue

    class Kare(getattr(sahneler, ad)):
        def setup(self):
            super().setup()
            self.renderer._original_skipping_status = True
            self.renderer.skip_animations = True
            self.sira = []

        def say(self, i, *steps, extra=0.3):
            self.sira.append(i)
            for step in steps:
                anims = step if isinstance(step, (list, tuple)) else [step]
                for x in anims:
                    getattr(x, "adim", lambda r: None)(2.0)
                self.play(*anims, run_time=2.0)
            self.renderer.update_frame(self, ignore_skipping=True)
            isim = f"{ad}_{i}"
            yol = kare_dir / f"{isim}.png"
            Image.fromarray(self.renderer.get_frame()).convert("RGB").save(yol)
            kareler.append((isim, yol))
            denetle(self, isim)

    with tempconfig({"dry_run": True, "pixel_width": 1280, "pixel_height": 720, "frame_rate": 10, "disable_caching": True,
                     "media_dir": str(klasor / "media"), "verbosity": "ERROR", "progress_bar": "none"}):
        s = Kare()
        s.render()
    if s.sira != list(range(len(sahneler.TEXT[ad]))):
        sorunlar.append(f"{ad}: cümle sırası {s.sira}, beklenen 0..{len(sahneler.TEXT[ad]) - 1}")
    print("sahne", ad, flush=True)

if not secili:
    sayfa_dir = klasor / "onizleme"
    sayfa_dir.mkdir(exist_ok=True)
    for eski in sayfa_dir.glob("sayfa_*.png"):
        eski.unlink()
    yazi = ImageFont.truetype(str(HERE / "fonts/CourierPrime-Bold.ttf"), 20)
    W, H = 800, 450
    for k in range(0, len(kareler), 8):
        grup = kareler[k:k + 8]
        sayfa = Image.new("RGB", (2 * (W + 8) + 8, (len(grup) + 1) // 2 * (H + 30) + 8), (60, 60, 60))
        d = ImageDraw.Draw(sayfa)
        for n, (isim, yol) in enumerate(grup):
            x, y = 8 + (n % 2) * (W + 8), 8 + (n // 2) * (H + 30)
            sayfa.paste(Image.open(yol).resize((W, H), Image.LANCZOS), (x, y))
            d.text((x + 4, y + H + 4), isim, font=yazi, fill=(255, 255, 255))
        sayfa.save(sayfa_dir / f"sayfa_{k // 8 + 1}.png")
    print(len(kareler), "kare")
print("\n".join(sorunlar) if sorunlar else "yerleşim denetimi: sorun yok")
