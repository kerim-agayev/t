"""Kapak adayları (1280x720).  ../.venv/Scripts/python kapak.py -> kapak_A.png, kapak_B.png, onizleme/kapaklar.png
Sağ alt köşe boş (YouTube süre etiketi)."""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

H = Path(__file__).parent
sys.path.insert(0, str(H.parent))
from manim import *  # noqa: E402

from gazete import Gazete  # noqa: E402
from tahta import P  # noqa: E402


class A(Gazete):
    theme = "negatif"

    def construct(self):
        rng = np.random.default_rng(8)
        for r in range(20):                                            # soyut kod duvarı
            x, y = -8 + .5 * rng.integers(0, 4), 4.3 - r * .44
            while x < 8:
                w = rng.uniform(.3, 1.9)
                self.add(Line(P(x, y), P(x + w, y), color=self.c["gray"], stroke_width=11, stroke_opacity=.28))
                x += w + .22
        self.add(self.daire_tram(6.8, P(4.5, -.3), .12, "red"))
        self.add(self.onay(2.2, P(4.5, -.1), 100, "bg"), self.onay(2.2, P(4.5, -.1), 74, "ink"))
        for m in (self.sol("CHECKED.", -7.4, 2.75, 128, weight=BOLD), self.sol("BUT", -7.4, .05, 165, "red", weight=BOLD),
                  self.sol("WHY?", -7.4, -2.75, 185, "red", weight=BOLD)):
            self.add(m.set_stroke(self.c["bg"], 26, background=True))


class B(Gazete):
    def construct(self):
        self.add(self.tram(16, 9, lambda x, y: .02 + .34 * np.clip((1 - y) / 2, 0, 1) ** 1.6))
        yazilar = [self.orta("17,000,000", 0, 2.2, 215, "red", weight=BOLD), self.sol("LINES", -7.4, -.6, 150, weight=BOLD),
                   self.sol("AT RELEASE", -7.4, -3.0, 100, weight=BOLD)]
        for m in yazilar:
            self.add(m.set_stroke(self.c["bg"], 26, background=True))
        self.add(self.insan(4.0, P(4.4, -3.9)), self.orta("?", 6.2, -.8, 170, "red", weight=BOLD).set_stroke(self.c["bg"], 22, background=True))


if __name__ == "__main__":
    sayfa = Image.new("RGB", (1280, 1640), (60, 60, 60))
    for i, S in enumerate((A, B)):
        with tempconfig({"dry_run": True, "pixel_width": 1280, "pixel_height": 720, "verbosity": "ERROR", "media_dir": str(H / "media")}):
            s = S()
            s.render()
            s.renderer.update_frame(s, ignore_skipping=True)
            im = Image.fromarray(s.renderer.get_frame()).convert("RGB")
        im.save(H / f"kapak_{S.__name__}.png")
        sayfa.paste(im, (0, i * 728))
        sayfa.paste(im.resize((320, 180), Image.LANCZOS), (i * 330, 1458))   # telefondaki küçük boyut
    sayfa.save(H / "onizleme/kapaklar.png")
    print("OK")
