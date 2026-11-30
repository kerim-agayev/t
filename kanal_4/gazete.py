"""Kanal 4 görünümü: iki renk baskılı gazete (siyah + kırmızı), nokta tramı, kırmızı kalem notu, damga.
theme = "baski" (gri kâğıt) veya "negatif" (siyah sayfa). Kare x ±8, y ±4.5; önemli içerik y > ALT (alt %15 boş)."""
from pathlib import Path

import manimpango
import numpy as np
from manim import *

from kalem import Ciz
from tahta import P, THEMES, Tahta, sketch

for f in sorted((Path(__file__).parent / "fonts").glob("*.ttf")):      # hepsi SIL OFL 1.1 (fonts/OFL-*.txt)
    manimpango.register_font(str(f))
SERIF, DAKTILO, KALEM = "Old Standard TT", "Courier Prime", "Covered By Your Grace"
THEMES["baski"] = dict(bg="#dcd9d1", ink="#1c1a19", red="#c9241b", gray="#6d6963")
THEMES["negatif"] = dict(bg="#171615", ink="#ebe7dd", red="#ff5243", gray="#8f8a82")
ALT = -3.15


def yazi(s, color, size=40, font=SERIF, **kw):
    with tempconfig({"pixel_width": 16000}):                           # Pango satır kaydırmasın
        return Text(s, font=font, color=color, font_size=96, **kw).scale(size / 96)


def resim(rgba, boy):
    m = ImageMobject(rgba)
    m.height = boy
    return m


class Gazete(Tahta):
    theme = "baski"

    def setup(self):
        super().setup()
        self.camera.frame_center = ORIGIN
        self.zemin = self._kagit().set_z_index(-100)
        self.add(self.zemin)

    def _kagit(self):
        h, w = 900, 1600
        rng = np.random.default_rng(4)
        img = np.array(ManimColor(self.c["bg"]).to_rgb()) * 255 + rng.normal(0, 3, (h, w))[..., None]
        for _ in range(900):                                           # kâğıt lifi
            y, x, n = rng.integers(h), rng.integers(w - 14), rng.integers(4, 14)
            img[y, x:x + n] += rng.choice([-13, 9])
        return resim(np.dstack([np.clip(img, 0, 255).astype(np.uint8), np.full((h, w), 255, np.uint8)]), 9.0)

    def t(self, s, renk="ink", size=40, font=SERIF, **kw):
        return yazi(s, self.c[renk], size, font, **kw)

    def ust(self, bolum, sag="NOVEMBER 2026"):
        """Sayfa üstü: bölüm adı, tarih, kalın + ince çizgi."""
        a, b = self.t(bolum.upper(), "red", 24, weight=BOLD), self.t(sag, "ink", 24)
        a.move_to(P(-7.3 + a.width / 2, 4.08))
        b.move_to(P(7.3 - b.width / 2, 4.08))
        return VGroup(a, b, Line(P(-7.3, 3.8), P(7.3, 3.8), color=self.c["ink"], stroke_width=7),
                      Line(P(-7.3, 3.69), P(7.3, 3.69), color=self.c["ink"], stroke_width=1.5))

    def temsili(self, s="Illustration"):
        t = self.t(s, "gray", 22, slant=ITALIC)
        return t.move_to(P(7.3 - t.width / 2, -2.95))

    def tram(self, w, h, ton, renk="ink", ara=13, px=110):
        """Nokta tramı. ton(x, y) -> 0..1 koyuluk; x, y -1..1 arası numpy dizileri."""
        W, H = int(w * px), int(h * px)
        y, x = np.mgrid[0:H, 0:W].astype(float)
        u, v = (x + y) / np.sqrt(2) / ara, (x - y) / np.sqrt(2) / ara  # 45 derece ızgara
        cu, cv = np.floor(u) + .5, np.floor(v) + .5
        cx, cy = (cu + cv) * ara / np.sqrt(2), (cu - cv) * ara / np.sqrt(2)
        k = np.clip(ton(cx / W * 2 - 1, 1 - cy / H * 2), 0, 1)
        alfa = np.clip((np.sqrt(k) * .62 - np.hypot(u - cu, v - cv)) * ara + .5, 0, 1) * (k > .01)
        img = np.zeros((H, W, 4), np.uint8)
        img[..., :3] = (np.array(ManimColor(self.c[renk]).to_rgb()) * 255).astype(np.uint8)
        img[..., 3] = (alfa * 255).astype(np.uint8)
        return resim(img, h)

    def kalemle(self, *noktalar, w=9, renk="red"):
        """Kırmızı kalem çizgisi (yumuşak, elle)."""
        return sketch(VMobject(color=self.c[renk], stroke_width=w).set_points_smoothly([P(*n) for n in noktalar]), .012)

    def onay(self, olcek, pos, w=26, renk="red"):
        m = VMobject(color=self.c[renk], stroke_width=w, joint_type=LineJointType.ROUND, cap_style=CapStyleType.ROUND)
        m.set_points_as_corners([P(-.9, .05), P(-.35, -.6), P(1.05, .95)])
        return m.scale(olcek).move_to(pos)

    def damga(self, s, renk="red", size=60, aci=-.12):
        t = self.t(s, renk, size, DAKTILO, weight=BOLD)
        dis = RoundedRectangle(width=t.width + .7, height=t.height + .6, corner_radius=.08, color=self.c[renk], stroke_width=9)
        ic = RoundedRectangle(width=t.width + .48, height=t.height + .38, corner_radius=.05, color=self.c[renk], stroke_width=2)
        return VGroup(dis, ic, t).rotate(aci)

    def insan(self, boy, pos, renk="ink"):
        """Basit dolgulu figür (kimseyi temsil etmez). pos = ayak tabanı."""
        def kol(*n, w):
            return VMobject(stroke_width=w, joint_type=LineJointType.ROUND, cap_style=CapStyleType.ROUND).set_points_as_corners([P(*q) for q in n])
        k = boy * 100                                                  # 1 birim = 100 kalınlık puanı
        cizgi = [((0, .44), (0, .6), .2), ((-.05, .42), (-.07, .06), .085), ((.05, .42), (.07, .06), .085),
                 ((-.13, .63), (-.19, .36), .065), ((.13, .63), (.19, .36), .065), ((-.1, .63), (.1, .63), .1)]
        def kat(ek, renk_):
            return VGroup(*[kol(p, q, w=(w + ek) * k).set_stroke(renk_) for p, q, w in cizgi],
                          Circle(.105 + ek / 2, stroke_width=0).set_fill(renk_, 1).move_to(P(0, .87)))
        return VGroup(kat(.05, self.c["bg"]), kat(0, self.c[renk])).scale(boy, about_point=ORIGIN).shift(pos)

    # ---- yerleşim ----
    def sol(self, s, x, y, size=40, renk="ink", font=SERIF, **kw):
        """Sol kenarı x, dikey ortası y olan yazı (çok satır: \n)."""
        m = self.t(s, renk, size, font, **kw)
        return m.move_to(P(x + m.width / 2, y))

    def orta(self, s, x, y, size=40, renk="ink", font=SERIF, **kw):
        return self.t(s, renk, size, font, **kw).move_to(P(x, y))

    def kutu(self, w, h, pos, renk="ink", kalinlik=4):
        return Rectangle(width=w, height=h, color=self.c[renk], stroke_width=kalinlik).set_fill(self.c["bg"], 1).move_to(pos)

    def daire_tram(self, boy, pos, ton=.22, renk="ink"):
        return self.tram(boy, boy, lambda x, y: np.where(np.hypot(x, y) < .97, ton + .38 * (1 - y) / 2, 0), renk).move_to(pos)

    def alinti(self, s, kim, size=64, y=.8, vurgu=None):
        """Sayfa boyu alıntı: kırmızı tırnak, metin, kaynak satırı. vurgu: altı çizilecek satır no. (metin, kaynak, çizgi) döner."""
        satir = s.split("\n")
        m = VGroup(*[self.sol(x, -5.6, y + ((len(satir) - 1) / 2 - i) * size * .0165, size, weight=BOLD) for i, x in enumerate(satir)])
        tirnak = self.sol("“", -7.3, m.get_top()[1] - .25, 170, "red", weight=BOLD)
        k = self.sol(kim, -5.6, m.get_bottom()[1] - .85, 30, "gray", slant=ITALIC)
        c = VGroup()
        if vurgu is not None:
            x0, x1, yy = m[vurgu].get_left()[0], m[vurgu].get_right()[0], m[vurgu].get_bottom()[1] - .13
            c = self.kalemle((x0, yy), (x0 + (x1 - x0) * .3, yy + .05), (x0 + (x1 - x0) * .7, yy - .04), (x1 + .1, yy + .04))
        return VGroup(tirnak, m), k, c

    # ---- hareket: say() adımı ne kadar uzun olursa olsun doğal hızda biter ----
    @staticmethod
    def _hizli(anim, sn=.6):
        anim.adim = lambda rt: setattr(anim, "rate_func", lambda t: smooth(min(1, t * max(rt, sn) / sn)))
        return anim

    def gel(self, *m):
        return self._hizli(FadeIn(Group(*m), shift=UP * .15))

    def vur(self, m):
        """Damga basılır gibi iner."""
        return self._hizli(FadeIn(m, scale=1.7), .28)

    def ciz(self, *m):
        anim = Ciz(VGroup(*m))
        anim.adim = lambda rt: setattr(anim, "adim_sn", rt)
        return anim

    def temizle(self, *kalan):
        """Yeni sayfa: zemin, sayfa üstü ve kalanlar dışında her şey silinir."""
        sabit = {id(x) for m in (self.zemin, getattr(self, "bant", None), *kalan) if m is not None for x in m.get_family()}
        eski = [m for m in self.mobjects if id(m) not in sabit]
        if eski:
            self.play(*[FadeOut(m) for m in eski], run_time=.3)

    def ac(self, bolum):
        self.bant = self.ust(bolum)
        self.add(self.bant)

    def end(self):
        self.play(*[FadeOut(m) for m in self.mobjects if m is not self.zemin], run_time=.5)
