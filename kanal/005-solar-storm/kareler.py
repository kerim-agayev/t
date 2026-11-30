"""Sample frames, one per scene (static compositions) -> onizleme/NN.png and onizleme.png.
(in kanal/) .venv/Scripts/python 005-solar-storm/kareler.py [numbers...]"""
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path[:0] = [str(HERE.parent), str(HERE)]

import numpy as np                                        # noqa: E402
from manim import *                                       # noqa: E402

from gorsel import *                                      # noqa: E402,F403
from kalem import Defter                                  # noqa: E402
from tahta import P, sketch, text                         # noqa: E402


class Kare(Defter):
    title, stamp = "", None

    def construct(self):
        t, d = self.baslik(self.title, self.stamp)
        self.add(t)
        if d:
            self.add(d)
        self.draw(self.c)

    def put(self, s, color, pos, size=28):
        m = text(s, self.c.get(color, color), size).move_to(P(*pos))
        self.add(m)
        return m

    def tag(self, s, pos=(5.2, -3.3)):
        self.put(s, "gray", pos, 20)


class K01(Kare):
    theme, title, stamp = "gece", "A spark in Washington", "28 Aug 1859"

    def draw(self, c):
        ink = c["ink"]
        # window with sky and the wire leaving for Richmond
        self.add(aurora(4, ((1.1, .9, "red"),), .9, .4).stretch_to_fit_width(3.1).stretch_to_fit_height(2.5).move_to(P(-5.2, .95)))
        self.add(poly([(-6.75, -.3), (-3.65, -.3), (-3.65, 2.2), (-6.75, 2.2)], ink, w=6), seg((-5.2, -.3), (-5.2, 2.2), ink, 4))
        self.put("to Richmond", "yellow", (-5.2, 2.55), 24)
        floor = -3.0
        self.add(seg((-7.2, floor), (7.2, floor), c["gray"], 4))
        # old man opposite, Royce leaning over the desk toward the sounder
        self.add(path([(5.9, -.9), (5.9, floor), (5.9, -2.15), (5.0, -2.15), (5.0, floor)], c["blue"], 5))
        self.add(person((5.2, -.55), c["blue"], (5.45, -2.15), [(4.55, -1.75), (4.9, -1.9)], (4.6, -2.2), (4.55, floor), .36))
        self.add(path([(-2.05, -.95), (-2.05, floor), (-2.05, -2.15), (-1.15, -2.15), (-1.15, floor)], c["gray"], 6))
        self.add(person((.55, .1), ink, (-1.6, -2.05), [(.05, -1.0), (-.8, -1.75)], (-.75, -2.2), (-.7, floor), .4))
        self.add(poly([(-.45, -1.35), (3.3, -1.35), (3.3, -1.12), (-.45, -1.12)], ink, WOOD, 1))
        self.add(seg((-.2, -1.35), (-.2, floor), WOOD, 10), seg((3.05, -1.35), (3.05, floor), WOOD, 10))
        self.add(poly([(-.3, -1.12), (.55, -1.12), (.55, -.98), (-.3, -.98)], ink, "#7f8a96", 1), poly([(1.55, -1.12), (2.65, -1.12), (2.65, -.62), (1.55, -.62)], ink, WOOD, 1),
                 circle(.15, (2.1, -.87), ink, 3, BRASS, 1))
        # sounder on the wall, ground wire
        self.add(magnet((2.15, .05), ink), seg((1.4, .05), (2.95, .05), WOOD, 9))
        self.add(curve([(2.7, .15), (3.75, -.5), (3.65, -1.8), (3.75, -3.0)], COPPER), ground((3.75, -3.0), c["gray"], 4))
        self.add(curve([(1.6, .8), (-.3, 2.25), (-2.1, 2.0), (-3.65, 1.35), (-6.75, 1.75)], COPPER))
        self.add(bolt((.92, .3), (1.55, .5), 7, 7, .16), spark((1.12, .34), .5))
        self.put("Royce", "ink", (-1.75, .15), 28)
        self.put("receiver", "gray", (2.45, 1.4), 24)
        self.add(slip(["\"...a spark of fire jump", "from my forehead\"", "Royce, 1859"], (5.15, 1.1), 22, tilt=.04))
        self.tag("illustration", (6.1, -3.35))


class K02(Kare):
    theme, title = "defter", "How a telegraph works"

    def draw(self, c):
        ink = c["ink"]
        self.add(seg((-7.0, -1.6), (7.0, -1.6), "#8a6f4a", 5))
        self.add(Rectangle(width=14, height=1.85, stroke_width=0).set_fill("#b8935f", .28).move_to(P(0, -2.55)))
        self.add(battery((-5.4, -.9), ink, 4), key((-3.0, -1.6), ink, down=True), magnet((5.2, -1.6), ink))
        for x in (-1.2, 1.0, 3.2):
            self.add(pole(x, -1.6, 2.9))
        w = wire([(-2.32, -1.22), (-1.48, 1.27)], 0)
        line = wire([(-1.48, 1.27), (.72, 1.27), (2.92, 1.27), (4.93, -.85)], .25)
        self.add(w, line, current(line, 4), seg((-4.7, -.4), (-3.55, -1.15), COPPER, 4))
        self.add(seg((-6.1, -.55), (-6.55, -1.6), COPPER, 4), ground((-6.55, -1.9), ink), seg((-6.55, -1.6), (-6.55, -1.9), COPPER, 4))
        self.add(seg((5.95, -1.55), (6.4, -1.9), COPPER, 4), ground((6.4, -1.9), ink))
        back = DashedVMobject(curve([(6.1, -2.4), (3.5, -3.05), (0, -3.2), (-3.5, -3.05), (-6.3, -2.4)], c["blue"], 6), num_dashes=40)
        self.add(back, Arrow(P(.7, -3.2), P(-.7, -3.2), buff=0, color=c["blue"], stroke_width=6, max_tip_length_to_length_ratio=.3))
        for s, x, y in (("battery", -5.4, .15), ("key", -3.0, -.55), ("magnet: click!", 5.35, .15)):
            self.put(s, "ink", (x, y), 28)
        self.put("current", "yellow", (.95, 1.75), 30)
        self.put("the Earth completes the loop", "blue", (0, -2.5), 30)


class K03(Kare):
    theme, title, stamp = "gece", "The sky on fire", "28 Aug · 7:30 pm"

    def draw(self, c):
        self.add(aurora(11, ((-.2, 1.0, "red"), (1.0, .75, "red"), (-1.0, .35, "violet")), 1.0))
        self.add(self_stars := VGroup(*[Dot(P(x, y), radius=.025, color=c["ink"]) for x, y in
                                        np.random.default_rng(3).uniform((-7, -.5), (7, 2.6), (45, 2))]))
        self.add(mountains([(-8.2, -1.9), (-6.0, -.9), (-4.4, -1.7), (-2.0, .15), (.1, -1.6), (2.3, -.75), (4.6, -2.1), (6.4, -1.4), (8.2, -2.0)]))
        for x in (-5.9, -5.1):
            self.add(poly([(x - .3, -3.0), (x + .3, -3.0), (x + .3, -2.55), (x, -2.28), (x - .3, -2.55)], c["ink"], "#101b2d", 1, 4))
            self.add(Square(.16, stroke_width=0).set_fill(c["yellow"], 1).move_to(P(x, -2.75)))
        self.add(person((-3.4, -2.0), c["ink"], (-3.45, -2.62), [(-2.75, -1.75), (-3.8, -2.65)], r=.22, w=5).scale(.9, about_point=P(-3.4, -3.2)))
        self.add(person((-2.45, -2.15), c["ink"], (-2.45, -2.75), r=.2, w=5))
        self.add(slip(["Vermont: \"a large fire", "behind the mountain\"?"], (3.7, -2.55), 28, tilt=-.04))
        self.tag("illustration", (-6.3, -3.35))


class K04(Kare):
    theme, title, stamp = "defter", "Two white lights on the Sun", "1 Sep · 11:18"

    def draw(self, c):
        ink = c["ink"]
        center, R = (2.1, -.35), 2.9
        self.add(poly([(-1.25, -3.35), (5.45, -3.35), (5.45, 2.65), (-1.25, 2.65)], "#9c8c66", "#ead9a6", .65, 5))
        self.add(circle(R, center, "#c58a1b", 6, "#f6e3a4", 1))
        rng = np.random.default_rng(8)

        def spot(x, y, r):
            self.add(circle(r * 1.7, (x, y), "#8a6a3a", 2, "#9b7a45", .75), circle(r, (x, y), "#2b2118", 2, "#2b2118", 1))
        for x, y, r in ((1.35, .55, .24), (1.95, .72, .15), (2.55, .48, .2), (2.05, .22, .09), (1.65, .95, .07), (2.9, .68, .08)):
            spot(x, y, r)
        for _ in range(10):
            spot(rng.uniform(.9, 3.2), rng.uniform(.1, 1.0), .03)
        spot(2.35, 1.65, .065)
        spot(.7, -1.6, .08)
        spot(3.6, -1.15, .05)
        for x, y, s, name in ((1.5, .25, .46, "A"), (2.85, 1.05, .38, "B")):
            self.add(glow((x, y), s * 1.8, "#ffffff", .95), poly([(x - s, y), (x - s * .3, y + s * .45), (x + s, y + s * .15), (x + s * .2, y - s * .4)],
                                                                  "#d6453b", "#ffffff", 1, 5))
            self.put(name, "red", (x + (-.65 if name == "A" else .62), y - .12), 34)
        self.add(DashedVMobject(Circle(1.2, color=c["blue"], stroke_width=5), num_dashes=34).move_to(P(2.05, .57)))
        self.put("Jupiter", "blue", (3.9, -.25), 28)
        self.add(circle(.11, (2.85, 1.65), c["blue"], 3, c["blue"], .9))
        self.put("Earth", "blue", (3.6, 1.75), 24)
        # telescope projecting onto the plate
        self.add(poly([(-6.6, 1.15), (-3.7, .3), (-3.5, .85), (-6.45, 1.85)], ink, BRASS, .8, 5))
        self.add(seg((-5.1, .75), (-5.9, -2.9), WOOD, 9), seg((-5.1, .75), (-4.3, -2.9), WOOD, 9))
        for end in ((-1.25, 2.2), (-1.25, -2.6)):
            self.add(DashedVMobject(Line(P(-3.55, .55), P(*end), color=c["yellow"], stroke_width=4), num_dashes=18))
        self.add(person((-2.65, -1.35), ink, (-2.75, -2.35), [(-2.1, -1.55), (-3.15, -2.2)], r=.3, w=5))
        self.put("pale glass plate", "ink", (.15, -3.05), 24)
        self.put("Sun image:", "ink", (6.4, 1.75), 28)
        self.put("28 cm", "ink", (6.4, 1.25), 28)
        self.add(clock((6.35, -.2), 11, 18, ink, .7))
        self.put("11:18", "red", (6.35, -1.25), 32)
        self.tag("positions", (6.45, -2.55))
        self.tag("schematic", (6.45, -3.0))


class K05(Kare):
    theme, title, stamp = "defter", "One swallow", "Kew · 1-2 Sep"

    def draw(self, c):
        ink = c["ink"]
        self.add(poly([(-6.6, -1.1), (6.6, -1.1), (6.6, 2.35), (-6.6, 2.35)], "#5a4a38", "#2c2620", 1, 6))
        for k in range(1, 6):
            self.add(Line(P(-6.6, -1.1 + k * .575), P(6.6, -1.1 + k * .575), color="#6b5d4a", stroke_width=1.5))
        rng = np.random.default_rng(5)
        pts = []
        for x in np.linspace(-6.35, 6.35, 330):
            y = .75 + .03 * rng.normal()
            y += .62 * np.exp(-((x + 3.6) / .16) ** 2)
            if x > .9:
                k = min(1, (x - .9) / 1.3)
                y += k * (.95 * np.sin(2.9 * x) * np.exp(-((x - 3.4) / 2.6) ** 2) - .8 * np.exp(-((x - 3.9) / 1.2) ** 2) + .13 * rng.normal())
            pts.append((x, float(np.clip(y, -.95, 2.2))))
        line = path(pts, "#ffe9a8", 4)
        self.add(path(pts, "#ffd166", 11).set_stroke(opacity=.22), line)
        for x, s, col in ((-3.6, "about 11:20, 1 Sep", "red"), (1.0, "before dawn, 2 Sep", "red")):
            self.add(DashedVMobject(Line(P(x, -1.1), P(x, -1.55), color=c[col], stroke_width=4), num_dashes=4))
            self.put(s, col, (x, -1.85), 28)
        self.put("the flare", "ink", (-3.6, 2.65), 28)
        self.put("great magnetic storm", "ink", (3.5, 2.65), 28)
        self.add(slip(["\"One swallow does", "not make a summer.\""], (-2.4, -2.85), 30, tilt=.03))
        bx, by = 1.0, -2.8                                  # swallow
        self.add(poly([(bx, by), (bx + .55, by + .12), (bx + 1.35, by + .75), (bx + .85, by + .05), (bx + 1.15, by - .08),
                       (bx + 1.75, by + .05), (bx + 1.2, by - .22), (bx + 1.7, by - .5), (bx + .95, by - .3), (bx + .7, by - .72),
                       (bx + .45, by - .24), (bx + .1, by - .14)], ink, "#2a62b8", .9, 4))
        self.add(Dot(P(bx + .2, by - .02), radius=.035, color="#ffffff"))
        self.tag("illustration, not the Kew record", (5.1, -3.2))


class K06(Kare):
    theme, title, stamp = "gece", "Breakfast after midnight", "2 Sep · just past 12"

    def draw(self, c):
        ink = c["ink"]
        self.add(aurora(21, ((1.2, .9, "red"), (.15, 1.0, "green"), (-.7, .5, "violet")), 1.1))
        self.add(mountains([(-8.2, -.9), (-5.6, .45), (-4.1, -.5), (-2.2, -.05), (-.3, -1.35), (1.8, -.2), (3.2, -.8), (5.5, .65), (8.2, -.7)],
                           "#0d1728", "#6c86b8"))
        self.add(poly([(-8.2, -2.2), (8.2, -2.35), (8.2, -5.2), (-8.2, -5.2)], "#4a5c78", "#152033", 1, 4))
        for x, y in ((-5.2, -2.75), (-3.0, -3.05)):          # bedrolls: the party slept in the open air
            self.add(poly([(x - 1.0, y - .22), (x + .8, y - .22), (x + .95, y + .05), (x + .7, y + .24), (x - .9, y + .18)], ink, "#4b3a5c", 1, 4),
                     circle(.2, (x + .95, y + .1), ink, 3, "#6b5a45", 1), seg((x - .4, y - .2), (x - .35, y + .19), ink, 3))
        self.add(glow((-.4, -2.75), 1.3, "#ff8a3d", .7))
        for x, h, col in ((-.65, .55, "#ff7a3d"), (-.4, .8, "#ffd166"), (-.15, .5, "#ff7a3d")):
            self.add(poly([(x - .17, -3.0), (x + .04, -3.0 + h), (x + .2, -3.0)], col, col, .95, 3))
        self.add(seg((-.9, -3.1), (.1, -2.92), WOOD, 9), seg((-.9, -2.92), (.1, -3.1), WOOD, 9))
        self.add(seg((-.55, -2.15), (.75, -1.9), "#c9ccd2", 6),
                 Ellipse(width=.95, height=.26, color="#c9ccd2", stroke_width=5).set_fill("#3a3f4a", 1).move_to(P(-.6, -2.17)),
                 Dot(P(-.75, -2.13), radius=.09, color="#ffd166"))
        self.add(person((1.4, -1.25), ink, (1.55, -2.3), [(.75, -1.9), (1.95, -2.2)], (.95, -2.55), (1.15, -3.05), .3, 5))
        self.add(person((3.6, -1.15), ink, (3.6, -2.15), [(4.2, -.75), (3.0, -.7)], r=.3, w=5))
        self.add(slip(["\"Is it day already?\""], (4.9, 1.15), 26, tilt=.05))
        self.put("Rocky Mountains", "ink", (-4.7, 2.3), 30)
        self.tag("illustration · speech is not a quote", (4.6, -3.35))


class K07(Kare):
    theme, title, stamp = "defter", "No battery needed", "2 Sep · morning"

    def draw(self, c):
        ink = c["ink"]
        for x, name in ((-5.6, "Boston"), (5.6, "Portland")):
            sgn = 1 if x < 0 else -1
            self.add(key((x, -1.35), ink), seg((x - 1.4, -1.35), (x + 1.4, -1.35), WOOD, 9))
            self.add(person((x - sgn * 1.0, .15), ink, (x - sgn * 1.2, -1.0), [(x - sgn * .1, -.85), (x - sgn * 1.0, -.95)],
                            (x - sgn * .45, -1.05), (x - sgn * .45, -1.35), .3, 5))
            self.put(name, "ink", (x * 1.1, 2.5), 34)
            self.add(seg((x - sgn * .55, -1.55), (x - sgn * .55, -1.9), COPPER, 4), ground((x - sgn * .55, -1.9), ink))
            bx = x + sgn * 1.55
            self.add(battery((bx, -2.75), ink, 3, .3))
            self.add(seg((bx, -2.15), (bx - sgn * .35, -1.75), COPPER, 4), Cross(Square(.4), stroke_color=c["red"], stroke_width=6).move_to(P(bx + .1 * sgn, -1.75)))
        for x in (-2.8, 0, 2.8):
            self.add(pole(x, -1.9, 3.1))
        line = wire([(-4.8, -.9), (-3.08, 1.07), (-.28, 1.07), (2.52, 1.07), (4.8, -.9)], .25)
        self.add(line, current(line, 3))
        self.add(slip(["\"Please cut off your battery.\""], (-2.55, 1.75), 21, tilt=.025))
        self.add(slip(["\"Very well indeed...\""], (2.35, 1.75), 21, tilt=-.025))
        self.add(tape((0, -.3), 4.6, "-..- .- - -.. . -- .. "))
        self.put("more than 2 hours", "red", (0, -2.55), 36)
        self.put("about 175 km, batteries off", "ink", (0, -3.15), 28)


class K08(Kare):
    theme, title = "gece", "Light first, then the cloud"

    def draw(self, c):
        self.add(glow((-8.0, .5), 3.9, "#ffb347", .85), circle(2.5, (-8.0, .5), "#ffd166", 6, "#f59a23", 1))
        for dy in (-.75, 0, .75):
            self.add(DashedVMobject(Line(P(-5.25, 1.55 + dy * .4), P(5.4, 1.55 + dy * .4), color=c["yellow"], stroke_width=3, stroke_opacity=.8), num_dashes=40))
        self.put("light: about 8 minutes", "yellow", (.3, 2.45), 30)
        self.add(cloud((-2.5, -.15), 1.75, 1.25))
        self.add(Arrow(P(-.55, -.15), P(1.35, -.15), buff=0, color="#ff9d5c", stroke_width=8))
        self.put("a cloud of charged gas", "#ff9d5c", (-2.4, -1.7), 28)
        self.add(earth((6.35, .5), .62, c["ink"]))
        self.put("Earth", "ink", (6.35, -.45), 28)
        for y, name, ln, col, val in ((-2.35, "usually", 7.4, "gray", "several days"), (-3.1, "1859", 2.0, "red", "less than 18 hours")):
            self.put(name, "ink", (-5.3, y), 28)
            self.add(poly([(-4.2, y - .2), (-4.2 + ln, y - .2), (-4.2 + ln, y + .2), (-4.2, y + .2)], c[col], c[col], .85, 3))
            m = self.put(val, col, (0, y), 28)
            m.move_to(P(-4.2 + ln + .35 + m.width / 2, y))
        self.tag("not to scale", (6.3, -3.35))


class K09(Kare):
    theme, title = "defter", "Wait. Check the date"

    def draw(self, c):
        ink = c["ink"]
        xs = {d: -6.0 + 2.0 * i for i, d in enumerate(("27", "28", "29", "30", "31", "1", "2"))}
        self.add(seg((-6.7, -1.0), (6.7, -1.0), ink, 6))
        for d, x in xs.items():
            self.add(seg((x, -1.2), (x, -.8), ink, 5))
            self.put(("Sep " if d in "12" and len(d) == 1 else "Aug ") + d, "ink", (x, -1.6), 26)
        self.add(spark((xs["28"], .15), .65, color="#e0a106"))
        self.put("Royce's spark", "ink", (xs["28"], 1.15), 28)
        fx = xs["1"]
        self.add(glow((fx, .15), .95, "#ff8a3d", .8), circle(.5, (fx, .15), "#c58a1b", 5, "#f6c453", 1), spark((fx + .16, .3), .26, 8, 1, "#ffffff"))
        self.put("Carrington's flare", "ink", (fx, 1.15), 28)
        back = CurvedArrow(P(fx - .3, 1.65), P(xs["28"] + .25, 1.65), angle=PI / 3.2, color=c["gray"], stroke_width=7)
        mid = (fx + xs["28"]) / 2
        self.add(back, Cross(Square(.75), stroke_color=c["red"], stroke_width=10).move_to(P(mid, 2.4)))
        unseen = DashedVMobject(Circle(.5, color=c["blue"], stroke_width=5), num_dashes=16).move_to(P(xs["27"], -2.6))
        self.add(unseen, text("?", c["blue"], 36).move_to(P(xs["27"], -2.6)))
        self.add(CurvedArrow(P(xs["27"] + .65, -2.6), P(xs["28"] + .2, -1.95), angle=PI / 4, color=c["blue"], stroke_width=6))
        self.put("an earlier eruption (inferred)", "blue", (-1.2, -2.75), 28)
        self.add(CurvedArrow(P(fx + .55, -.15), P(xs["2"], -.75), angle=-PI / 3, color=c["red"], stroke_width=7))
        self.put("storm 2", "red", (xs["2"] + .45, .85), 28)
        self.add(DashedVMobject(Ellipse(width=.85, height=.55, color=c["red"], stroke_width=4), num_dashes=14).move_to(P(5.15, -.12)))
        self.put("cloud (inferred)", "gray", (6.45, .4), 18)
        self.put("two storms", "red", (4.2, -2.95), 40)


class K10(Kare):
    theme, title = "gece", "From sky to wire"

    def draw(self, c):
        ink = c["ink"]
        self.add(aurora(31, ((2.0, .7, "green"), (2.6, .5, "red")), .85, .9))
        self.add(poly([(-7.3, -1.1), (7.3, -1.1), (7.3, -3.35), (-7.3, -3.35)], "#8a7355", "#3b3126", 1, 5))
        for x in np.arange(-5.6, 6.0, 1.6):
            self.add(Arrow(P(x, -2.2), P(x + 1.15, -2.2), buff=0, color=c["blue"], stroke_width=7, max_tip_length_to_length_ratio=.3))
        self.put("electric field in the ground", "blue", (0, -2.85), 28)
        xs = (-6.0, -3.0, 0.0, 3.0, 6.0)
        for x in xs:
            self.add(pole(x, -1.1, 1.65))
        line = wire([(x, .52) for x in xs], .2)
        self.add(line, current(line, 3))
        for x in (-6.0, 6.0):
            self.add(seg((x + .28, .52), (x + (.75 if x > 0 else -.75), -1.1), COPPER, 4),
                     ground((x + (.75 if x > 0 else -.75), -1.35), ink, 5))
        for k in range(101):
            x = -6 + 12 * k / 100
            self.add(Line(P(x, -.82), P(x, -.66 if k % 10 else -.55), color=c["gray"], stroke_width=2))
        self.add(path([(-6, 1.05), (-6, 1.25), (6, 1.25), (6, 1.05)], c["yellow"], 5))
        self.put("100 km  ×  10 V per km  =  1,000 V", "yellow", (0, 1.75), 40)
        self.put("each kilometer: about 10 V", "ink", (0, -1.6), 26)
        self.tag("modern example (some storms, poorly conducting rock), not 1859", (2.2, 2.6))


class K11(Kare):
    theme, title = "defter", "How strong was it?"

    def draw(self, c):
        ink = c["ink"]
        base = -2.2
        self.add(seg((-6.2, base), (1.0, base), ink, 6))
        for x, h, col, val, who in ((-4.6, 950 * .0024, "blue", "about 850-1,050", "hourly averages"),
                                    (-.8, 1760 * .0024, "red", "about 1,760", "peak estimate, 2003")):
            self.add(poly([(x - .85, base), (x + .85, base), (x + .85, base + h), (x - .85, base + h)], c[col], c[col], .35, 6))
            for k in np.arange(.3, h - .1, .3):
                self.add(seg((x - .75, base + k - .18), (x + .75, base + k + .1), c[col], 3))
            self.put(val, col, (x, base + h + .4), 32)
            self.put(who, "ink", (x, base - .45), 24)
        self.put("storm strength (Dst index, nanotesla below zero)", "ink", (-2.6, -3.2), 24)
        self.add(slip(["same Bombay record,", "read in different ways"], (4.1, 1.2), 32, tilt=.035))
        self.put("extreme,", "ink", (4.1, -.7), 40)
        self.put("but probably not unique", "ink", (4.1, -1.5), 34)


class K12(Kare):
    theme, title, stamp = "gece", "The one that missed", "23 July 2012"

    def draw(self, c):
        sun = np.array((-2.2, -.35))
        R = 2.75
        self.add(DashedVMobject(Circle(R, color=c["gray"], stroke_width=4), num_dashes=60).move_to(P(*sun)))
        self.add(glow(tuple(sun), 1.25, "#ffb347", .85), circle(.65, tuple(sun), "#ffd166", 5, "#f59a23", 1))
        ang_s, ang_e = np.deg2rad(55), np.deg2rad(-45)
        st = sun + R * np.array((np.cos(ang_s), np.sin(ang_s)))
        ea = sun + R * np.array((np.cos(ang_e), np.sin(ang_e)))
        mid = sun + (st - sun) * .93
        self.add(cloud(tuple(mid), 1.15, .85, "#ff9d5c", .4, 3), spacecraft(tuple(st), c["ink"], .85))
        for target, col, dashed in ((st, "#ff9d5c", False), (ea, c["red"], True)):
            d = (target - sun) / R
            a = Line(P(*(sun + d * .85)), P(*(sun + d * 1.75)), color=col, stroke_width=8)
            tip = Triangle(color=col, fill_opacity=1).scale(.17).rotate(np.arctan2(d[1], d[0]) - PI / 2).move_to(P(*(sun + d * 1.88)))
            self.add(DashedVMobject(a, num_dashes=5) if dashed else a, tip)
        ghost = sun + (ea - sun) * .8
        self.add(DashedVMobject(Ellipse(width=2.0, height=1.5, color=c["red"], stroke_width=5), num_dashes=26).move_to(P(*ghost)))
        self.add(earth(tuple(ea), .4, c["ink"]))
        self.put("STEREO-A", "ink", (st[0] + 1.9, st[1] + .35), 28)
        self.put("Earth", "ink", (ea[0] + .95, ea[1] - .35), 28)
        self.put("one week earlier?", "red", (2.35, -1.75), 28)
        self.add(slip(["\"If it had hit, we would still", "be picking up the pieces\"", "Daniel Baker, 2014"], (4.5, -.35), 28, tilt=-.03))
        self.tag("not to scale · angles are schematic", (4.6, -3.35))


class K13(Kare):
    theme, title = "gece", "An early warning"

    def draw(self, c):
        ink = c["ink"]
        self.add(glow((-8.0, -.2), 3.2, "#ffb347", .8), circle(2.0, (-8.0, -.2), "#ffd166", 6, "#f59a23", 1))
        self.add(cloud((-2.9, -.2), 1.85, 1.55, "#ff9d5c", .34))
        self.add(spacecraft((-.55, -.2), ink, 1.15))
        self.add(earth((5.6, -.2), .85, ink))
        for k, r in enumerate((.55, .95, 1.35)):
            self.add(Arc(r, -PI / 7, 2 * PI / 7, arc_center=P(.1, -.2), color=c["green"], stroke_width=7 - k))
        self.add(DashedVMobject(Line(P(1.7, -.2), P(4.55, -.2), color=c["green"], stroke_width=5), num_dashes=12))
        self.put("warning", "green", (3.15, .25), 30)
        self.put("Solar One", "ink", (-.5, 1.0), 30)
        self.add(path([(-.55, -2.05), (-.55, -2.25), (5.6, -2.25), (5.6, -2.05)], c["gray"], 4))
        self.put("about 1.5 million km", "ink", (2.5, -2.75), 30)
        self.put("15-60 minutes", "yellow", (3.7, 2.15), 44)
        self.put("less for the fastest clouds", "yellow", (3.7, 1.45), 26)
        self.tag("not to scale", (-6.0, -3.35))


def sheet(files, out):
    from PIL import Image
    w, h, gap = 960, 540, 10
    rows = (len(files) + 1) // 2
    page = Image.new("RGB", (2 * w + gap, rows * h + (rows - 1) * gap), (200, 40, 40))
    for i, f in enumerate(files):
        page.paste(Image.open(f).convert("RGB").resize((w, h)), ((i % 2) * (w + gap), (i // 2) * (h + gap)))
    page.save(out)


if __name__ == "__main__":
    out = HERE / "onizleme"
    out.mkdir(exist_ok=True)
    wanted = [int(a) for a in sys.argv[1:]] or range(1, 14)
    for n in wanted:
        with tempconfig({"pixel_width": 1920, "pixel_height": 1080, "frame_rate": 30, "save_last_frame": True,
                         "disable_caching": True, "media_dir": str(HERE / "media"), "verbosity": "ERROR"}):
            scene = globals()[f"K{n:02}"]()
            scene.render()
            scene.renderer.camera.get_image().convert("RGB").save(out / f"{n:02}.png")
        print("frame", n, flush=True)
    files = sorted(out.glob("[0-9][0-9].png"))
    sheet(files, HERE / "onizleme.png")
    print("sheet", len(files))
