"""3 kapak taslağı. (bu klasörde) PYTHONPATH=.. ../.venv/Scripts/python -m manim -s -r 1280,720 kapak.py A B C"""
from manim import *

from sahneler import GOVDE, HEPSI, KANAT, KUYRUK, Sahne
from tahta import FONT, P


class Kapak(Sahne):
    def setup(self):
        super().setup()
        self.camera.frame_center = ORIGIN
        self.zemin.move_to(ORIGIN)

    def yazi(self, s, renk, h, pos):
        return Text(s, font=FONT, color=self.c[renk], font_size=96).scale_to_fit_height(h).set_stroke(self.c[renk], 5).move_to(pos)


class A(Kapak):                 # zırhı nereye? delikli uçak ve üç seçenek
    def construct(self):
        o = P(2.7, .15)
        s = 1.5
        self.add(self.ucak(o, s, 9), self.delikler(o, HEPSI, s, .17))
        for harf, hedef, yer in (("A", (2.45, .3), (6.5, 2.6)), ("B", (-.02, -.7), (-.35, -2.55)), ("C", (-1.25, .9), (-.55, 3.1))):
            self.add(DashedLine(o + s * P(*hedef), P(*yer), color=self.c["teal"], stroke_width=10).set_z_index(4),
                     Circle(.68, color=self.c["teal"], stroke_width=11).set_fill(self.c["card"], 1).move_to(P(*yer)).set_z_index(5),
                     self.yazi(harf, "orange", .8, P(*yer)).set_z_index(6))
        self.add(self.yazi("ARMOR", "ink", 1.35, P(-5.0, 1.15)), self.yazi("WHERE?", "orange", 1.45, P(-4.9, -.75)))


class B(Kapak):                 # dönen ve dönmeyen
    def construct(self):
        o1, o2 = P(-3.8, -2.15), P(3.8, .55)
        self.add(self.ucak(o1, .86, 8), self.delikler(o1, KANAT + GOVDE + KUYRUK, .86, .12))
        g = self.ucak(o2, 1.05, 8, "teal", 0)
        for p in g.family_members_with_points():
            self.add(DashedVMobject(p, num_dashes=22))
        self.add(self.yazi("MISSING", "teal", 1.4, P(-3.8, 2.85)), self.yazi("PLANES", "ink", 1.4, P(-3.8, 1.15)),
                 self.yazi("?", "orange", 2.3, P(3.8, .15)).set_z_index(5))


class C(Kapak):                 # gerçek mi?
    def construct(self):
        o = P(3.2, .3)
        s = 1.4
        self.add(self.ucak(o, s, 9), self.delikler(o, HEPSI, s, .18))
        damga = VGroup(self.kart(5.0, 1.9, P(3.2, -.35), "red", 14), self.yazi("REAL?", "red", 1.15, P(3.2, -.35))).rotate(.16, about_point=P(3.2, -.35))
        self.add(damga.set_z_index(8))
        self.add(self.yazi("FAMOUS", "ink", 1.35, P(-4.5, 1.2)), self.yazi("STORY", "orange", 1.55, P(-4.5, -.7)))
