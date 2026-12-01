"""Video 5: In 1859, a Solar Storm Made Telegraphs Spark. Sources in ARASTIRMA.md, narration in metin.py.
Style "night wire": aurora curtains and a telegraph wire on the night board, slips and stamps on the paper board.
(in kanal/) .venv/Scripts/python render.py 005-solar-storm taslak ; cue frames: 005-solar-storm/denetim.py"""
import inspect
import os
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path[:0] = [str(HERE.parent), str(HERE)]

import numpy as np                                        # noqa: E402
from manim import *                                       # noqa: E402
from mutagen.mp3 import MP3                               # noqa: E402

from gorsel import *                                      # noqa: E402,F403
from kalem import Defter                                  # noqa: E402
from metin import DUYGU, SCENES, TEXT, TITLE              # noqa: E402,F401
from tahta import P, sketch, text                         # noqa: E402

META = {"baslik": TITLE, "notlar": "See metin.py.", "keep_script": True}
SAHNE = {key: (title, board, " / ".join(r[2] for r in rows), "") for key, title, board, rows in SCENES}


# Outlines simplified from Natural Earth 1:50m (public domain), as (lon, lat)
QUEBEC = [(-64.6, 60.3), (-64.8, 59.5), (-64.3, 59.0), (-64.8, 58.9), (-63.5, 58.8), (-64.4, 58.1), (-63.6, 57.7), (-64.1, 56.3),
          (-63.1, 55.3), (-63.7, 54.6), (-67.4, 55.1), (-67.2, 54.6), (-67.8, 54.1), (-66.9, 53.4), (-67.1, 52.8), (-66.4, 53.0),
          (-66.4, 52.2), (-65.1, 52.2), (-64.6, 51.6), (-63.7, 53.1), (-63.8, 52.0), (-57.1, 52.0), (-57.1, 51.4), (-58.5, 51.3),
          (-60.1, 50.3), (-66.5, 50.2), (-69.7, 48.2), (-71.0, 48.5), (-69.9, 48.2), (-70.0, 47.7), (-74.3, 45.2), (-78.9, 46.5),
          (-79.6, 47.5), (-79.5, 51.5), (-78.9, 51.2), (-78.4, 52.3), (-79.7, 54.7), (-77.8, 55.3), (-76.5, 56.5), (-76.9, 57.8),
          (-78.5, 58.7), (-77.3, 60.0), (-77.6, 60.8), (-78.2, 60.8), (-77.5, 61.6), (-78.1, 62.3), (-73.7, 62.5), (-71.4, 61.2),
          (-69.5, 61.0), (-69.7, 60.1), (-70.7, 60.0), (-69.7, 59.9), (-69.3, 59.3), (-70.2, 58.8), (-68.4, 58.7), (-68.4, 58.2),
          (-69.0, 57.9), (-66.4, 58.8), (-66.0, 58.4)]
AUSTRALIA = [(143.2, -12.0), (143.8, -14.3), (145.3, -14.9), (146.4, -19.0), (148.8, -20.3), (149.7, -22.4), (150.6, -22.4),
             (153.2, -26.0), (153.6, -28.7), (152.9, -31.4), (149.9, -37.5), (146.4, -39.1), (144.9, -37.9), (143.5, -38.8),
             (141.4, -38.4), (139.8, -37.2), (139.3, -35.4), (138.2, -35.6), (138.1, -34.2), (136.9, -35.2), (137.8, -32.6),
             (135.6, -34.9), (134.2, -32.5), (131.1, -31.5), (125.9, -32.3), (123.5, -33.9), (119.9, -34.0), (117.9, -35.1),
             (115.0, -34.3), (115.7, -31.7), (113.2, -26.2), (113.8, -26.5), (113.5, -25.6), (114.2, -26.3), (113.4, -24.4),
             (114.0, -21.9), (114.1, -22.5), (116.7, -20.7), (121.0, -19.6), (122.3, -17.1), (123.0, -16.4), (123.6, -17.5),
             (123.6, -16.2), (124.8, -16.4), (124.4, -15.5), (126.1, -14.0), (127.5, -14.0), (128.1, -15.3), (129.6, -15.1),
             (130.6, -12.4), (132.7, -12.1), (132.0, -11.2), (136.5, -12.0), (135.5, -14.9), (140.5, -17.6), (142.2, -10.9)]


def q(t):
    return max(1, round(t * 30)) / 30


class Sahne(Defter):
    title, stamp = "", None

    def construct(self):
        t, self.damga = self.baslik(self.title, self.stamp)
        self.head = t
        self.add(t)
        if self.damga:
            self.add(self.damga)
        self.sahne()
        for m in list(self.mobjects):
            if m is not self.zemin:
                m.clear_updaters(recursive=True)
        self.end()

    # ---- narration sync ----
    def anlat(self, i, *steps, extra=.35):
        """Cue i. Each step = (start: word in the sentence or fraction, anims or lambda[, seconds | "full"])."""
        name = type(self).__name__
        f = HERE / "ses" / f"{name}_{i}.mp3"
        dur = MP3(f).info.length
        self.add_sound(str(f))
        self._zaman(i, dur)
        s, t0 = TEXT[name][i], self.renderer.time
        starts = [(s.index(w) / len(s) if isinstance(w, str) else w) * dur * .95 for w, *_ in steps]
        for k, (_, anims, *rt) in enumerate(steps):
            gap = starts[k] - (self.renderer.time - t0)
            if gap > 1 / 30:
                self.wait(q(gap))
            avail = max((starts[k + 1] if k + 1 < len(steps) else dur) - (self.renderer.time - t0), .35)
            if inspect.isfunction(anims):
                anims = anims()
            anims = list(anims) if isinstance(anims, (list, tuple)) else [anims]
            want = rt[0] if rt else (3.2 if any(hasattr(a, "adim") for a in anims) else 1.0)
            run = q(avail if want == "full" else min(avail, want))
            for a in anims:
                getattr(a, "adim", lambda r: None)(run)
            self.play(*anims, run_time=run)
        self.wait(q(dur + extra - (self.renderer.time - t0)))
        if os.environ.get("KARE"):                          # cue check: still of the finished cue
            self.renderer.update_frame(self, ignore_skipping=True)
            out = HERE / "media/cue"
            out.mkdir(parents=True, exist_ok=True)
            self.renderer.camera.get_image().convert("RGB").save(out / f"{name}_{i}.png")

    # ---- shared parts ----
    def col(self, name):
        return self.c.get(name, name)

    def put(self, s, color, pos, size=28):
        return text(s, self.col(color), size).move_to(P(*pos))

    def tag(self, s, pos=(5.2, -3.35)):
        return self.put(s, "gray", pos, 20)

    def out(self, *mobs, t=None):
        for m in mobs:
            m.clear_updaters(recursive=True)
        return [FadeOut(m) for m in mobs]

    def content(self, keep=()):
        """Everything on the board except paper, pen, title and the listed objects."""
        skip = {id(m) for m in (self.zemin, self.kalem, self.head, *keep) if m is not None}
        found = {}

        def walk(m):
            if id(m) in skip:
                return
            if any(id(x) in skip for x in m.get_family()):
                for child in m.submobjects:
                    walk(child)
            else:
                found[id(m)] = m
        for m in self.mobjects:
            walk(m)
        return list(found.values())

    def clear_board(self, keep=()):
        mobs = self.content(keep)
        if mobs:
            self.play(*self.out(*mobs), run_time=.5)
        self.damga = None

    def new_stamp(self, s):
        old, (_, self.damga) = self.damga, self.baslik("x", s)
        return [FadeIn(self.damga, scale=1.4)] + ([FadeOut(old)] if old else [])

    def flow(self, wires, n=3, speed=.22, color="#ffe27a"):
        """Current dots running along the wire curves."""
        tracks = [np.array([w.point_from_proportion(a) for a in np.linspace(0, 1, 90)]) for w in wires]
        g = VGroup(*[VGroup(glow((0, 0), .2, color, .55, 4), Dot(ORIGIN, radius=.075, color=color)) for _ in tracks for _ in range(n)])
        g.t = 0.0

        def move(m, dt):
            m.t += dt
            for j, d in enumerate(m):
                tr = tracks[j // n]
                d.move_to(tr[int(((j % n + .5) / n + m.t * speed) % 1 * (len(tr) - 1))])
        move(g, 0)
        g.add_updater(move)
        return g

    def drift(self, m, amp=.3, rate=.6):
        """Slow sideways shimmer of an aurora layer."""
        m.stretch_to_fit_width(16.8)
        home, m.t = m.get_center().copy(), 0.0

        def move(a, dt):
            a.t += dt
            a.move_to(home + P(amp * np.sin(rate * a.t), 0))
        m.add_updater(move)
        return m

    def flicker(self, pos, r=.5, color="#ffe27a"):
        m = spark(pos, r, color=color)
        m.t = 0.0

        def move(g, dt):
            g.t += dt
            g.become(spark(pos, r, seed=int(g.t * 9) + 3, color=color))
        m.add_updater(move)
        return m

    def stars(self, n=45, seed=3, y=(-.5, 2.6)):
        rng = np.random.default_rng(seed)
        return VGroup(*[Dot(P(a, b), radius=.025, color=self.c["ink"]) for a, b in rng.uniform((-7.2, y[0]), (7.2, y[1]), (n, 2))])

    # ---- the Washington room (Hook, its callbacks) ----
    def room(self):
        ink, floor = self.c["ink"], -3.0
        r = {}
        r["sky"] = aurora(4, ((1.1, .9, "red"),), .9, .4).stretch_to_fit_width(3.1).stretch_to_fit_height(2.5).move_to(P(-5.2, .95))
        r["window"] = VGroup(poly([(-6.75, -.3), (-3.65, -.3), (-3.65, 2.2), (-6.75, 2.2)], ink, w=6), seg((-5.2, -.3), (-5.2, 2.2), ink, 4))
        r["furniture"] = VGroup(
            seg((-7.2, floor), (7.2, floor), self.c["gray"], 4),
            path([(-2.05, -.95), (-2.05, floor), (-2.05, -2.15), (-1.15, -2.15), (-1.15, floor)], self.c["gray"], 6),
            poly([(-.45, -1.35), (3.3, -1.35), (3.3, -1.12), (-.45, -1.12)], ink, WOOD, 1),
            seg((-.2, -1.35), (-.2, floor), WOOD, 10), seg((3.05, -1.35), (3.05, floor), WOOD, 10))
        r["desk"] = VGroup(poly([(-.3, -1.12), (.55, -1.12), (.55, -.98), (-.3, -.98)], ink, "#7f8a96", 1),
                           poly([(1.55, -1.12), (2.65, -1.12), (2.65, -.62), (1.55, -.62)], ink, WOOD, 1), circle(.15, (2.1, -.87), ink, 3, BRASS, 1))
        r["sounder"] = VGroup(magnet((2.15, .05), ink), seg((1.4, .05), (2.95, .05), WOOD, 9))
        r["gwire"] = VGroup(curve([(1.5, .15), (1.15, .5), (.98, .2), (1.2, -.35), (2.4, -.55), (3.65, -1.2), (3.65, -2.2), (3.75, floor)], COPPER),
                            ground((3.75, floor), self.c["gray"], 4))
        r["line"] = curve([(1.6, .8), (-.3, 2.25), (-2.1, 2.0), (-3.65, 1.35), (-6.75, 1.75)], COPPER)
        r["upright"] = person((-1.15, .05), ink, (-1.6, -2.05), [(.05, -1.0), (-.8, -1.75)], (-.75, -2.2), (-.7, floor), .4)
        r["lean"] = person((.55, .1), ink, (-1.6, -2.05), [(.05, -1.0), (-.8, -1.75)], (-.75, -2.2), (-.7, floor), .4)
        r["old"] = VGroup(path([(5.9, -.9), (5.9, floor), (5.9, -2.15), (5.0, -2.15), (5.0, floor)], self.c["blue"], 5),
                          person((5.2, -.55), self.c["blue"], (5.45, -2.15), [(4.55, -1.75), (4.9, -1.9)], (4.6, -2.2), (4.55, floor), .36))
        return r


class Hook(Sahne):
    theme, title, stamp = "gece", "A spark in Washington", "28 Aug 1859"

    def sahne(self):
        r = self.room()
        who = r["upright"].copy()
        name = self.put("Frederick Royce", "ink", (-2.0, .85))
        city = self.put("to Richmond", "yellow", (-5.2, 2.55), 24)
        self.add(r["sky"])
        illus = self.tag("illustration", (6.1, -3.35))
        self.anlat(0, (0, self.ciz(r["window"], r["furniture"], r["desk"], r["sounder"])),
                   ("A telegraph operator", [self.ciz(who)], 1.6), ("Frederick", [FadeIn(name)]),
                   ("trying to reach", [self.ciz(r["line"])], 1.4), ("Richmond", [FadeIn(city), FadeIn(illus)], .6))
        rec = self.put("sounder (receiver)", "gray", (2.75, 1.4), 24)
        gw = self.put("ground wire", "gray", (2.95, -.25), 22)
        zap = self.flicker((1.0, .25), .55)
        self.anlat(1, (0, [FadeOut(name), Transform(who, r["lean"].copy())], 1.4), ("receiver", [FadeIn(rec)], .5),
                   ("his forehead", [self.ciz(r["gwire"]), FadeIn(gw)], .9),
                   ("The shock", [FadeIn(zap, scale=.3)], .25))
        old_lbl = self.put("old man", "blue", (5.35, .15), 24)
        arc = bolt((.92, .3), (1.55, .5), 7, 7, .16)
        quote = slip(["An old man \"said that he saw", "a spark of fire jump", "from my forehead\"", "Royce, 1859"], (5.15, 1.8), 19, tilt=.04)
        self.play(*self.out(zap), run_time=.3)
        zap2 = self.flicker((1.12, .34), .45)
        self.anlat(2, (0, [FadeIn(r["old"]), FadeIn(old_lbl)]), ("spark of fire", [FadeIn(arc, scale=.4), FadeOut(rec)], .3),
                   ("from Royce's", [FadeIn(zap2), FadeIn(quote, scale=1.2)], .7))
        self.play(*self.out(arc, quote, gw, zap2), run_time=.4)
        bubble = VGroup(Ellipse(width=3.5, height=1.75, color=self.c["ink"], stroke_width=4).set_fill(self.c["bg"], 1).move_to(P(-1.3, 1.75)),
                        Circle(.14, color=self.c["ink"], stroke_width=3).move_to(P(-1.25, .68))).set_z_index(3)
        storm = VGroup(*[Circle(r_, stroke_width=0).set_fill("#93a0b8", 1).move_to(P(x, y)) for x, y, r_ in
                         ((-2.0, 2.0, .24), (-1.65, 2.1, .32), (-1.28, 2.0, .24))],
                       bolt((-1.65, 1.85), (-1.9, 1.35), 4, 4, .1, w=4)).set_z_index(4)
        where = self.put("Richmond?", "ink", (-.75, 1.55), 24).set_z_index(4)
        quiet = self.put("no rattle, no crack at the instrument", "yellow", (.2, -3.38), 26)
        why = self.put("?", "yellow", (3.55, 1.0), 110)
        self.anlat(3, (0, [Transform(who, r["upright"].copy())]), ("thought", [FadeIn(bubble)], .7),
                   ("storm", [FadeIn(storm), FadeIn(where)], .8), ("But his magnet", [FadeIn(quiet)], .8),
                   ("So where", [FadeOut(bubble, storm, where, quiet), FadeIn(why, scale=1.8)], .8))
        scene = Group(*self.content([self.damga, illus, why]))
        sky = self.stars(70, 9, (-1.0, 2.7))
        sun = VGroup(glow((5.4, 1.6), 1.5, "#ffb347", .85), circle(.62, (5.4, 1.6), "#ffd166", 5, "#f59a23", 1))
        trail = DashedVMobject(curve([(-5.9, -1.45), (-3.2, .9), (.6, 1.9), (4.55, 1.65)], COPPER, 6), num_dashes=34)
        dist = self.put("about 150 million km", "yellow", (.2, 1.15), 40)
        sl = self.put("Sun", "ink", (5.4, .55), 28)
        ns = self.tag("not to scale", (3.9, -3.35))
        self.anlat(4, (0, [FadeOut(why), scene.animate.scale(.34).move_to(P(-4.9, -2.1))], 1.6),
                   ("out of the room", [FadeIn(sky), self.ciz(trail)], 1.8), ("and up", [FadeIn(sun), FadeIn(sl), FadeIn(ns)], .8),
                   ("about a hundred", [self.yaz(dist)], 1.6))


class Telegraph(Sahne):
    theme, title, stamp = "defter", "How a telegraph works", "1859"

    def sahne(self):
        ink = self.c["ink"]
        globe = earth((0, -.45), 2.1, ink)
        loops = VGroup(*[sketch(Ellipse(width=w, height=h, color=COPPER, stroke_width=6), .02, k).rotate(a).move_to(P(0, -.45))
                         for k, (w, h, a) in enumerate(((5.3, 1.5, .25), (5.0, 2.3, -.55), (4.6, 3.6, 1.2)))])
        count = self.put("more than 150,000 km of telegraph wire", "ink", (0, 2.4), 36)
        art = self.tag("illustration", (5.9, -3.35))
        self.anlat(0, (0, [FadeIn(globe), FadeIn(art)], .6), ("the world had strung", [self.ciz(loops)], 2.6),
                   ("more than", [self.yaz(count)], 1.8))
        self.play(*self.out(globe, loops, count, art), run_time=.4)
        soil = VGroup(seg((-7.0, -1.6), (7.0, -1.6), "#8a6f4a", 5),
                      Rectangle(width=14, height=1.85, stroke_width=0).set_fill("#b8935f", .28).move_to(P(0, -2.55)))
        bat = battery((-5.4, -.9), ink, 4)
        mag = magnet((5.2, -1.6), ink)
        lever = mag[-2]
        pivot = P(5.75, -.65)
        lever.rotate(-14 * DEGREES, about_point=pivot)
        poles = VGroup(*[pole(x, -1.6, 2.9) for x in (-1.2, 1.0, 3.2)])
        line = wire([(-1.48, 1.27), (.72, 1.27), (2.92, 1.27), (4.93, -.85)], .25)
        direct = wire([(-4.7, -.4), (-1.48, 1.27)], .2)
        dots = self.flow([*direct, *line])
        l_bat, l_cur = self.put("battery", "ink", (-5.4, .15)), self.put("current", "yellow", (.95, 1.75), 30)
        self.anlat(1, (0, [FadeIn(soil)], .6), ("A battery", [self.ciz(bat), FadeIn(l_bat)], 1.4),
                   ("into a long", [self.ciz(poles, direct, line)], 1.8), (.88, [FadeIn(dots), FadeIn(l_cur)], .5))
        k_up, k_dn = key((-3.0, -1.6), ink), key((-3.0, -1.6), ink, down=True)
        k = k_up.copy()
        lead = seg((-4.7, -.4), (-3.55, -1.15), COPPER, 4)
        w = wire([(-2.32, -1.22), (-1.48, 1.27)], 0)
        l_key = self.put("key", "ink", (-3.0, -.55))
        dots2 = self.flow([*w, *line])
        coil = glow((5.2, -1.1), 1.0, "#ffd166", .8).set_z_index(-1)
        click = self.put("click!", "red", (6.35, .35), 40)
        l_mag = self.put("magnet", "ink", (4.4, -2.0), 28)
        self.play(*self.out(dots, direct, l_cur), run_time=.3)
        self.anlat(2, (0, [FadeIn(k), FadeIn(lead), FadeIn(w), FadeIn(l_key), FadeIn(mag), FadeIn(l_mag)], .5),
                   ("Tap", [Transform(k, k_dn.copy())], .35), ("circuit", [FadeIn(dots2), FadeIn(l_cur)], .5),
                   ("into a magnet", [FadeIn(coil)], .5),
                   ("which pulls", [lever.animate(rate_func=rush_into).rotate(14 * DEGREES, about_point=pivot)], .3),
                   ("with a click", [FadeIn(click, scale=2)], .3))
        gl = VGroup(seg((-6.1, -.55), (-6.55, -1.6), COPPER, 4), seg((-6.55, -1.6), (-6.55, -1.9), COPPER, 4), ground((-6.55, -1.9), ink),
                    seg((5.95, -1.55), (6.4, -1.9), COPPER, 4), ground((6.4, -1.9), ink))
        back = DashedVMobject(curve([(6.1, -2.4), (3.5, -3.05), (0, -3.2), (-3.5, -3.05), (-6.3, -2.4)], self.c["blue"], 6), num_dashes=40)
        arrow = Arrow(P(.7, -3.2), P(-.7, -3.2), buff=0, color=self.c["blue"], stroke_width=6, max_tip_length_to_length_ratio=.3)
        loop = self.put("the Earth completes the loop", "blue", (0, -2.5), 30)
        self.play(*self.out(click), run_time=.3)
        self.anlat(3, (0, self.ciz(gl)), ("and the Earth", [self.ciz(back, arrow)], 1.4), ("completes", [self.yaz(loop)], 1.2))
        again = self.flow([*w, *line], 4, .5, "#ff8a3d")
        mark = self.put("?", "red", (1.0, 2.35), 70)
        ill = self.tag("illustration", (5.9, 2.4))
        self.anlat(4, (0, [Transform(k, k_up.copy()), lever.animate.rotate(-14 * DEGREES, about_point=pivot),
                           *self.out(dots2, coil, l_cur)], .6),
                   ("But that week", [FadeIn(ill)], .6), ("something else", [FadeIn(again), FadeIn(mark, scale=2),
                                       lever.animate(rate_func=there_and_back).rotate(14 * DEGREES, about_point=pivot)], .7))
        self.wait(.5)


class August(Sahne):
    theme, title, stamp = "gece", "The sky on fire", "28 Aug · 7:30 pm"

    def sahne(self):
        c = self.c
        low = aurora(11, ((-.6, .7, "red"),), .8)
        stars = self.stars()
        hills = mountains([(-8.2, -1.9), (-6.0, -.9), (-4.4, -1.7), (-2.0, .15), (.1, -1.6), (2.3, -.75), (4.6, -2.1), (6.4, -1.4), (8.2, -2.0)])
        houses = VGroup()
        for x in (-5.9, -5.1):
            houses.add(poly([(x - .3, -3.0), (x + .3, -3.0), (x + .3, -2.55), (x, -2.28), (x - .3, -2.55)], c["ink"], "#101b2d", 1, 4),
                       Square(.16, stroke_width=0).set_fill(c["yellow"], 1).move_to(P(x, -2.75)))
        folk = VGroup(person((-3.4, -2.0), c["ink"], (-3.45, -2.62), [(-2.75, -1.75), (-3.8, -2.65)], r=.22, w=5).scale(.9, about_point=P(-3.4, -3.2)),
                      person((-2.45, -2.15), c["ink"], (-2.45, -2.75), r=.2, w=5))
        vermont = self.put("Vermont", "ink", (-4.6, 2.3), 34)
        north = self.put("north", "gray", (-2.0, .6), 24)
        said = slip(["Vermont: \"a large fire", "behind the mountain\""], (3.7, -2.55), 28, tilt=-.04)
        ill = self.tag("illustration", (-6.3, -3.38))
        self.anlat(0, (0, [FadeIn(stars), self.ciz(hills, houses)], 2.0), ("Vermont", [FadeIn(vermont), self.ciz(folk), FadeIn(ill)], 1.4),
                   ("big fire", [FadeIn(low), FadeIn(said, scale=1.2)], .9), ("to the north", [FadeIn(north)], .5))
        high = self.drift(aurora(11, ((-.2, 1.0, "red"), (1.0, .75, "red"), (-1.0, .35, "violet")), 1.0))
        word = self.put("the aurora", "ink", (3.4, 2.35), 44)
        blood = self.put("blood red · streaks shooting up", "red", (3.4, 1.55), 28)
        self.anlat(1, (0, [FadeOut(low, said, north, vermont), FadeIn(high, shift=UP * .6)], 1.4), ("aurora", [FadeIn(word)], .6),
                   ("blood red", [FadeIn(blood)], .6))
        self.clear_board()

        def au(lon, lat):
            return (-3.6 + (lon - 133.4) * .109, -.3 + (lat + 25) * .12)
        land = poly([au(*p) for p in AUSTRALIA], c["ink"], "#27503c", 1, 4)
        sx, sy = au(151.2, -33.87)
        dot = VGroup(Dot(P(sx, sy), radius=.12, color=c["yellow"]), self.put("Sydney", "yellow", (sx + .9, sy - .15), 30).set_z_index(3))
        other = self.put("the other side of the world", "ink", (-3.6, 2.2), 28)
        monday = slip(["Monday, 29 August", "local time"], (-3.6, -3.15), 22)
        k = key((3.1, -1.7), c["ink"], down=True).scale(1.5, about_point=P(3.1, -1.7))
        rng = np.random.default_rng(12)
        jam = path([(x, -.1 + float(rng.uniform(-.5, .5)) * (k % 7 > 2)) for k, x in enumerate(np.linspace(1.7, 4.6, 46))], c["red"], 4)
        jl = self.put("instruments jammed", "red", (3.1, -2.35), 30)
        south = aurora(17, ((.9, .8, "red"), (1.6, .5, "violet")), .9, -.6).set_z_index(-50)
        sl = self.put("evening: the southern lights", "yellow", (3.3, 1.5), 32)
        tg = self.tag("illustration · simplified map, mainland only", (4.6, -3.35))
        self.anlat(2, (0, [FadeIn(land), FadeIn(other), *self.new_stamp("29 Aug · Sydney")], .8),
                   ("already Monday", [FadeIn(monday), FadeIn(tg)], .6), ("In Sydney", [FadeIn(dot)], .6),
                   ("telegraph instruments", [self.ciz(k, jam), FadeIn(jl)], 1.3), ("southern lights", [FadeIn(south), FadeIn(sl)], .9))
        self.clear_board()
        big = key((-2.2, -1.7), c["ink"], down=True).scale(2.2, about_point=P(-2.2, -1.7))
        frame = VGroup(poly([(1.5, -1.9), (2.2, -1.9), (2.2, .35), (1.5, .35)], c["ink"], "#69717e", 1, 6),
                       poly([(1.5, -1.9), (4.3, -1.9), (4.3, -1.35), (1.5, -1.35)], c["ink"], "#69717e", 1, 6))
        table = seg((-5.0, -1.95), (5.4, -1.95), WOOD, 14)
        place = self.put("Springfield, Massachusetts", "ink", (0, 2.2), 38)
        lk, lf = self.put("key", "ink", (-3.2, -2.5)), self.put("iron frame", "ink", (3.0, -2.5))
        flame = VGroup(glow((.75, -.25), .75, "#ff8a3d", .8),
                       poly([(-.15, -.45), (.45, .05), (.85, -.1), (1.5, .15), (1.05, -.35), (.5, -.35)], "#ff7a3d", "#ffb347", .95, 3),
                       poly([(.15, -.38), (.6, -.08), (1.2, -.05), (.75, -.28)], "#fff0b0", "#fff0b0", 1, 2))
        smoke = VGroup(*[curve([(x, .35), (x - .3, .8), (x + .2, 1.15), (x - .1, 1.6)], "#aab2bf", 6) for x in (.6, 1.1)])
        sm = self.put("smell of scorched wood and paint", "gray", (4.55, .75), 24)
        ill = self.tag("illustration", (6.1, -3.35))
        self.anlat(3, (0, [FadeIn(place), *self.new_stamp("28 Aug · evening")], .6),
                   ("a flame", [self.ciz(table, big, frame)], 1.3), ("jumped", [FadeIn(flame, scale=.3), FadeIn(ill)], .4),
                   ("key", [FadeIn(lk)], .4), ("iron frame", [FadeIn(lf)], .5), ("People", [self.ciz(smoke), FadeIn(sm)], 1.4))
        self.clear_board()
        k = key((-3.0, -1.7), c["ink"], down=True).scale(1.8, about_point=P(-3.0, -1.7))
        coils = magnet((3.2, -1.7), c["ink"]).scale(1.8, about_point=P(3.2, -1.7))
        table = seg((-6.0, -1.95), (6.0, -1.95), WOOD, 14)
        place = self.put("Pittsburgh", "ink", (0, 2.2), 38)
        stream = VGroup(self.flicker((-1.7, -.6), .85), self.flicker((-.85, -.1), .55, "#fff2b0"), self.flicker((-2.35, .1), .4))
        hot = glow((3.2, -.75), 1.6, "#ff4a30", .9).set_z_index(-1)
        l1 = self.put("\"streams of fire\" at the key", "yellow", (-3.1, -2.6), 28)
        l2 = self.put("coils too hot to hold", "red", (3.2, -2.6), 28)
        ill = self.tag("illustration", (6.1, -3.35))
        self.anlat(4, (0, [FadeIn(place), *self.new_stamp("28 Aug · night")], .6), ("the manager", [self.ciz(table, k, coils)], 1.4),
                   ("streams of fire", [*[FadeIn(m, scale=.3) for m in stream], FadeIn(l1), FadeIn(ill)], .5),
                   ("coils", [FadeIn(hot), FadeIn(l2)], .8))
        self.clear_board()
        bat = battery((-3.8, -.4), c["ink"], 4).scale(1.6, about_point=P(-3.8, -.4))
        cross = Cross(Square(2.6), stroke_color=c["red"], stroke_width=14).move_to(P(-3.8, -.35))
        quote = slip(["\"These effects could not", "have been produced", "by the batteries.\"", "E. W. Culgan, Pittsburgh"],
                     (3.0, -.2), 32, tilt=.03)
        self.anlat(5, (0, self.ciz(bat)), ("The batteries", [Create(cross)], .6), ("could not", [FadeIn(quote, scale=1.3)], .6))
        self.wait(.6)


class Carrington(Sahne):
    theme, title, stamp = "defter", "Two white lights on the Sun", "Sep 1859"

    def sahne(self):
        ink = self.c["ink"]

        def page(day, date, color):
            box = sketch(Rectangle(width=2.6, height=2.7, color=ink, stroke_width=5)).set_fill("#fffaf0", 1)
            head = Rectangle(width=2.6, height=.62, stroke_width=0).set_fill(self.c["red"], .85).move_to(box.get_top() + DOWN * .31)
            return VGroup(box, head, text(day, "#ffffff", 26).move_to(head),
                          text(date, color, 56).move_to(box.get_center() + DOWN * .3)).move_to(P(2.2, -.2))
        cal = page("Sunday", "Aug 28", ink)
        tele = VGroup(poly([(-6.6, 1.15), (-3.7, .3), (-3.5, .85), (-6.45, 1.85)], ink, BRASS, .8, 5),
                      seg((-5.1, .75), (-5.9, -2.9), WOOD, 9), seg((-5.1, .75), (-4.3, -2.9), WOOD, 9))
        pose = person((-2.65, -1.35), ink, (-2.75, -2.35), [(-2.1, -1.55), (-3.15, -2.2)], r=.3, w=5)
        who = self.put("Richard Carrington", "ink", (-3.9, 2.45), 30)
        what = self.put("recording sunspots", "blue", (2.2, -2.35), 30)
        self.add(cal)
        self.anlat(0, ("Thursday", [Transform(cal, page("Thursday", "Sep 1", self.c["red"]))], .7),
                   ("an English", self.ciz(tele, pose)), ("Richard", [FadeIn(who)], .6), ("recording", [FadeIn(what)], .6))
        center, R = (2.1, -.35), 2.9
        plate = poly([(-1.25, -3.35), (5.45, -3.35), (5.45, 2.65), (-1.25, 2.65)], "#9c8c66", "#ead9a6", .65, 5)
        disk = circle(R, center, "#c58a1b", 6, "#f6e3a4", 1)
        rays = VGroup(*[DashedVMobject(Line(P(-3.55, .55), P(*e), color=self.c["yellow"], stroke_width=4), num_dashes=18)
                        for e in ((-1.25, 2.2), (-1.25, -2.6))])
        dim = DoubleArrow(P(-.8, -.45), P(5.0, -.45), buff=0, color=ink, stroke_width=5, tip_length=.25)
        dl = self.put("Sun image: about 28 cm", "ink", (2.1, .0), 32)
        pl = self.put("pale glass plate", "ink", (.15, -3.05), 24).set_z_index(3)
        self.play(*self.out(cal, what), run_time=.4)
        self.anlat(1, (0, [FadeIn(plate)], .6), ("threw an image", [self.ciz(rays, disk)], 1.8),
                   ("about twenty-eight", [FadeIn(dim), FadeIn(dl)], .7), ("onto", [FadeIn(pl)], .6))
        rng = np.random.default_rng(8)

        def spot(x, y, r):
            return VGroup(circle(r * 1.7, (x, y), "#8a6a3a", 2, "#9b7a45", .75), circle(r, (x, y), "#2b2118", 2, "#2b2118", 1))
        group = VGroup(*[spot(*s) for s in ((1.35, .55, .24), (1.95, .72, .15), (2.55, .48, .2), (2.05, .22, .09), (1.65, .95, .07), (2.9, .68, .08))],
                       *[spot(rng.uniform(.9, 3.2), rng.uniform(.1, 1.0), .03) for _ in range(10)])
        rest = VGroup(spot(2.35, 1.65, .065), spot(.7, -1.6, .08), spot(3.6, -1.15, .05))
        jup = DashedVMobject(Circle(1.2, color=self.c["blue"], stroke_width=5), num_dashes=34).move_to(P(2.05, .57))
        jl = self.put("Jupiter", "blue", (3.9, -.25))
        ea = circle(.11, (2.85, 1.65), self.c["blue"], 3, self.c["blue"], .9)
        el = self.put("Earth", "blue", (3.6, 1.75), 24)
        sch = self.tag("zoomed view · positions schematic", (2.9, -3.05)).set_z_index(3)
        surface = poly([(-1.17, -3.27), (5.37, -3.27), (5.37, 2.57), (-1.17, 2.57)], "#f6e3a4", "#f6e3a4", 1, 2)
        zoom = self.put("zoomed in: only part of the Sun", "blue", (2.1, 2.25), 26)
        self.play(*self.out(dim, dl), run_time=.3)
        self.anlat(2, (0, [FadeOut(disk), FadeIn(surface), FadeIn(zoom), FadeIn(group), FadeIn(rest), FadeIn(sch), FadeOut(pl)], .9), ("Jupiter", [self.ciz(jup), FadeIn(jl)], 1.3),
                   ("cover", [FadeIn(ea, scale=2), FadeIn(el)], .7))
        spots = {"A": ((1.5, .25), .46), "B": ((2.85, 1.05), .38)}

        def patch(pos, s):
            x, y = pos
            return VGroup(glow(pos, s * 1.8, "#ffffff", .95),
                          poly([(x - s, y), (x - s * .3, y + s * .45), (x + s, y + s * .15), (x + s * .2, y - s * .4)], "#d6453b", "#ffffff", 1, 5))
        pa, pb = [patch(*spots[k]) for k in "AB"]
        la, lb = self.put("A", "red", (.85, .13), 34), self.put("B", "red", (3.47, .93), 34)
        clk = clock((6.35, -.2), 11, 18, ink, .7)
        ct = self.put("11:18", "red", (6.35, -1.25), 32)
        self.play(*self.out(jup, jl, ea, el, who), run_time=.3)
        self.anlat(3, (0, [FadeIn(clk), FadeIn(ct), *self.new_stamp("1 Sep · 11:18")], .6),
                   ("two patches", [FadeIn(pa, scale=2.2), FadeIn(pb, scale=2.2), FadeIn(la), FadeIn(lb)], .5))
        moving = [group, rest, pa, pb, la, lb]
        leak = self.put("stray light?", "red", (-4.2, 2.45), 36)
        nudge = self.put("nudge the image: they move with it", "blue", (-4.3, -3.38), 22)
        self.anlat(4, (0, [FadeIn(leak)], .7), ("He nudged", [*[m.animate.shift(P(.4, -.2)) for m in moving], FadeIn(nudge)], 1.0),
                   ("and saw", [m.animate.shift(P(-.4, .2)) for m in moving], 1.0))
        away = pose.copy().shift(P(-4.6, 0))
        dial = VGroup(circle(.55, (6.35, -2.4), ink, 4), self.put("60 s", "ink", (6.35, -2.4), 22))
        sweep = Arc(.68, PI / 2, -TAU, arc_center=P(6.35, -2.4), color=self.c["red"], stroke_width=8)
        wit = self.put("fetching a witness", "ink", (-4.0, -3.38), 26)
        self.play(*self.out(leak, nudge), run_time=.3)
        self.anlat(5, (0, [pose.animate.shift(P(-4.6, 0)), FadeIn(wit)], .9),
                   ("He was back", [FadeIn(dial), Create(sweep, rate_func=linear)], 1.4),
                   ("within", [Transform(pose, away.copy().shift(P(4.6, 0)))], .8),
                   ("fading", [pa.animate.set_opacity(.4), pb.animate.set_opacity(.4)], .8))
        ghosts = VGroup(*[DashedVMobject(Circle(.3, color=self.c["red"], stroke_width=4), num_dashes=10).move_to(P(*spots[k][0])) for k in "AB"])
        shift = P(.95, .2)                  # 35,000 miles at this zoom
        lc, ld = self.put("C", "red", (2.7, -.05), 34), self.put("D", "red", (4.35, 1.5), 34)
        arrows = VGroup(*[Arrow(P(*spots[k][0]), P(*spots[k][0]) + shift, buff=0, color=self.c["red"], stroke_width=7,
                                max_tip_length_to_length_ratio=.4) for k in "AB"]).set_z_index(6)
        ghosts.set_z_index(6)
        far = VGroup(self.put("5 minutes", "red", (-4.2, 2.6), 34), self.put("about 56,000 km", "red", (-4.2, 2.0), 34))
        gone = self.put("11:23 · gone", "red", (6.35, -1.25), 28)
        self.play(*self.out(dial, sweep, wit), run_time=.3)
        self.anlat(6, (0, [Transform(clk, clock((6.35, -.2), 11, 23, ink, .7)), FadeOut(ct), FadeIn(ghosts), FadeIn(far[0]), lb.animate.move_to(P(2.45, 1.5)),
                           pa.animate.shift(shift), pb.animate.shift(shift)], 1.6),
                   ("it was gone", [FadeOut(pa, pb), FadeIn(gone), *self.new_stamp("1 Sep · 11:23")], .7),
                   ("the patches had", [FadeIn(arrows), FadeIn(lc), FadeIn(ld)], .8), ("fifty-six", [FadeIn(far[1])], .7))
        self.clear_board()

        def view(x, name, place, star=False):
            g = VGroup(sketch(Rectangle(width=6.0, height=5.3, color="#9c8c66", stroke_width=4)).set_fill("#fbf4dd", 1).move_to(P(x, -.45)),
                       circle(1.15, (x, .35), "#c58a1b", 5, "#f6e3a4", 1), spot(x - .25, .4, .13), spot(x + .3, .55, .09),
                       *([glow((x - .1, .75), .65, "#ffffff", .95), spark((x - .1, .75), .42, 8, 3, "#e0a106")] if star else
                         [glow((x - .45, .25), .55, "#ffffff", .95), glow((x + .45, .72), .45, "#ffffff", .95),
                          spark((x - .45, .25), .26, 8, 1, "#e0a106"), spark((x + .45, .72), .2, 8, 2, "#e0a106")]))
            book = VGroup(sketch(Rectangle(width=1.7, height=1.15, color=ink, stroke_width=4)).set_fill("#ffffff", 1),
                          *[Line(P(-.65, y), P(.65, y), color=self.c["gray"], stroke_width=3) for y in (.28, 0, -.28)]).move_to(P(x, -1.75))
            return VGroup(g, book, self.put(name, "ink", (x, 1.8), 32), self.put(place, "blue", (x, -2.75), 24))
        left, right = view(-3.7, "Carrington", "his own notes"), view(3.7, "Richard Hodgson", "at Highgate, his own notes", True)
        wall = DashedVMobject(Line(P(0, -3.1), P(0, 2.2), color=self.c["red"], stroke_width=7), num_dashes=16)
        no = self.put("no comparing notes first", "red", (0, 2.6), 30)
        ill = self.tag("schematic", (6.6, -3.4))
        self.anlat(7, (0, [FadeIn(left, shift=RIGHT * .4)]), ("Richard Hodgson", [FadeIn(right, shift=LEFT * .4), FadeIn(ill)], .8),
                   ("Carrington was careful", [self.ciz(wall)], 1.2), ("not to compare", [FadeIn(no)], .6))
        self.wait(.5)


class Needles(Sahne):
    theme, title, stamp = "defter", "One swallow", "Kew · 1-2 Sep"

    def sahne(self):
        ink = self.c["ink"]
        panel = VGroup(poly([(-6.6, -1.1), (6.6, -1.1), (6.6, 2.35), (-6.6, 2.35)], "#5a4a38", "#2c2620", 1, 6),
                       *[Line(P(-6.6, -1.1 + k * .575), P(6.6, -1.1 + k * .575), color="#6b5d4a", stroke_width=1.5) for k in range(1, 6)])
        rng = np.random.default_rng(5)
        pts = []
        for x in np.linspace(-6.35, 6.35, 330):
            y = .75 + .03 * rng.normal() + .62 * np.exp(-((x + 3.6) / .16) ** 2)
            if x > .9:
                k = min(1, (x - .9) / 1.3)
                y += k * (.95 * np.sin(2.9 * x) * np.exp(-((x - 3.4) / 2.6) ** 2) - .8 * np.exp(-((x - 3.9) / 1.2) ** 2) + .13 * rng.normal())
            pts.append((x, float(np.clip(y, -.95, 2.2))))
        parts = [[p for p in pts if p[0] <= -4.15], [p for p in pts if -4.2 <= p[0] <= -2.9], [p for p in pts if p[0] >= -2.95]]

        def trace(ps, secs):
            line = path(ps, "#ffe9a8", 4)
            tip = Dot(P(*ps[0]), radius=.11, color="#fff6cc")
            tip.add_updater(lambda d: d.move_to(line.get_end()) if len(line.points) else None)
            self.add(tip)
            return line, tip
        m_c = (4.6, -2.45)
        needle = Line(P(m_c[0] - .55, m_c[1] - .25), P(m_c[0] + .55, m_c[1] + .25), color=self.c["red"], stroke_width=9)
        meter = VGroup(circle(.75, m_c, ink, 5, "#fffaf0", 1), needle, Dot(P(*m_c), radius=.08, color=ink))
        ml = self.put("magnetic needle", "ink", (2.1, -2.45), 26)
        kew = self.put("Kew: magnetism recorded on photographic paper", "ink", (-1.6, 2.65), 26)
        ill = self.tag("illustration, not the Kew record", (-4.8, -3.38))
        a, tip = trace(parts[0], 0)
        self.anlat(0, (0, [FadeIn(panel)], .6), ("instruments", [FadeIn(meter), FadeIn(ml), FadeIn(ill)], .8),
                   ("photographing", [Create(a, rate_func=linear), FadeIn(kew)], "full"))
        tip.clear_updaters()
        b, tip2 = trace(parts[1], 0)
        self.remove(tip)

        def mark(x, s):
            return VGroup(DashedVMobject(Line(P(x, -1.1), P(x, -1.55), color=self.c["red"], stroke_width=4), num_dashes=4),
                          self.put(s, "red", (x, -1.85)))
        t1 = mark(-3.6, "about 11:20, 1 Sep")
        fl = self.put("just as the flare appeared", "ink", (-3.5, -2.5), 26)
        self.anlat(1, (0, [FadeIn(t1)], .6), ("just as", [FadeIn(fl)], .6),
                   ("the trace jumped", [Create(b, rate_func=linear), needle.animate(rate_func=there_and_back).rotate(.55)], 1.3))
        tip2.clear_updaters()
        d, tip3 = trace(parts[2], 0)
        self.remove(tip2)
        t2 = mark(1.0, "before dawn, 2 Sep")
        st = self.put("great magnetic storm", "red", (3.6, 2.65), 28)
        wiggle = needle.copy()
        self.play(*self.out(fl, kew), run_time=.3)
        self.anlat(2, (0, [Create(d, rate_func=linear),
                           UpdateFromAlphaFunc(needle, lambda m, al: m.become(wiggle.copy().rotate(.8 * np.sin(17 * al) * al)))], "full"),
                   (.55, [FadeIn(t2), FadeIn(st)], .7))
        self.remove(tip3)
        quote = slip(["\"One swallow does", "not make a summer.\""], (-2.6, -3.0), 30, tilt=.03)
        bx, by = .4, -2.95
        bird = VGroup(poly([(bx, by), (bx + .55, by + .12), (bx + 1.35, by + .75), (bx + .85, by + .05), (bx + 1.15, by - .08),
                            (bx + 1.75, by + .05), (bx + 1.2, by - .22), (bx + 1.7, by - .5), (bx + .95, by - .3), (bx + .7, by - .72),
                            (bx + .45, by - .24), (bx + .1, by - .14)], ink, "#2a62b8", .9, 4), Dot(P(bx + .2, by - .02), radius=.035, color="#ffffff"))
        blame = self.put("was the flare to blame?", "blue", (-1.1, 2.65), 28)
        fl_lbl = self.put("the flare", "ink", (-5.0, 2.65), 28)
        self.play(*self.out(meter, ml, ill), run_time=.3)
        ill2 = self.tag("illustration, not the Kew record", (4.8, -3.38))
        self.anlat(3, (0, [FadeIn(blame), FadeIn(fl_lbl), FadeIn(ill2)], .6), ("Carrington would", [FadeOut(blame)], .5),
                   ("One swallow", [FadeIn(quote, scale=1.2), FadeIn(bird, shift=LEFT * 2.5)], 1.4))
        sun = VGroup(circle(.45, (-5.2, -2.75), "#c58a1b", 5, "#f6c453", 1), spark((-5.05, -2.62), .24, 8, 1, "#ffffff"),
                     self.put("flare", "ink", (-5.2, -3.4), 28))
        link = VGroup(DashedVMobject(Line(P(-4.5, -2.75), P(3.0, -2.75), color=ink, stroke_width=6), num_dashes=26))
        end = self.put("magnetic storm", "ink", (5.2, -2.75), 28)
        later = self.put("linked firmly only in the 20th century", "red", (-.4, -2.2), 32)
        self.play(*self.out(quote, bird, t1, t2), run_time=.4)
        self.anlat(4, (0, [FadeIn(sun), FadeIn(end)], .8), ("flares and", self.ciz(link)),
                   ("twentieth", [FadeIn(later)], .7))
        self.wait(.5)


class Breakfast(Sahne):
    theme, title, stamp = "gece", "Breakfast after midnight", "1-2 Sep"

    def sahne(self):
        c, ink = self.c, self.c["ink"]
        hills = mountains([(-8.2, -.9), (-5.6, .45), (-4.1, -.5), (-2.2, -.05), (-.3, -1.35), (1.8, -.2), (3.2, -.8), (5.5, .65), (8.2, -.7)],
                          "#0d1728", "#6c86b8")
        earth_ = poly([(-8.2, -2.2), (8.2, -2.35), (8.2, -5.2), (-8.2, -5.2)], "#4a5c78", "#152033", 1, 4)
        stars = self.stars(50, 6, (.3, 2.6))
        sky = self.drift(aurora(21, ((1.2, .9, "red"), (.15, 1.0, "green"), (-.7, .5, "violet")), 1.1))
        again = self.put("Thursday night: it returns", "ink", (-3.9, 2.3), 32)
        self.anlat(0, (0, [FadeIn(stars), self.ciz(hills, earth_)], 1.6), ("the sky lit up", [FadeIn(sky, shift=UP * .7), FadeIn(again)], 1.6))
        reader = person((-.9, -1.0), ink, (-.9, -2.2), [(.0, -1.55), (-.25, -1.85)], r=.34, w=6)
        paper = VGroup(poly([(-.15, -1.95), (1.35, -1.75), (1.4, -.85), (-.1, -1.05)], ink, "#f3ead2", 1, 4),
                       *[seg((.05, y), (1.15, y + .15), "#6b6455", 4) for y in (-1.72, -1.52, -1.32, -1.15)])
        beam = glow((.6, -1.35), 1.3, "#d8ffe0", .35).set_z_index(-1)
        clk = clock((5.4, 1.55), 1, 0, ink, .75)
        ct = self.put("about 1 am", "yellow", (5.4, .45), 30)
        np_ = self.put("newspaper reports: print readable by sky light", "ink", (-2.6, 2.3), 28)
        ill = self.tag("illustration", (6.2, -3.4))
        self.anlat(1, (0, [FadeOut(again), FadeIn(np_), FadeIn(ill)], .6), ("one in", [FadeIn(clk), FadeIn(ct)], .7),
                   ("ordinary print", [self.ciz(reader, paper)], 1.3), ("by its light", [FadeIn(beam)], .7))
        self.play(*self.out(reader, paper, beam, clk, ct, np_, ill, self.damga), run_time=.5)
        self.damga = None
        beds, bed_l = VGroup(), []
        for x, y in ((-5.2, -2.75), (-3.0, -3.05)):
            beds.add(poly([(x - 1.0, y - .22), (x + .8, y - .22), (x + .95, y + .05), (x + .7, y + .24), (x - .9, y + .18)], ink, "#4b3a5c", 1, 4),
                     circle(.2, (x + .95, y + .1), ink, 3, "#6b5a45", 1), seg((x - .4, y - .2), (x - .35, y + .19), ink, 3))
        fire = VGroup(glow((-.4, -2.75), 1.3, "#ff8a3d", .7),
                      *[poly([(x - .17, -3.0), (x + .04, -3.0 + h), (x + .2, -3.0)], col, col, .95, 3)
                        for x, h, col in ((-.65, .55, "#ff7a3d"), (-.4, .8, "#ffd166"), (-.15, .5, "#ff7a3d"))],
                      seg((-.9, -3.1), (.1, -2.92), WOOD, 9), seg((-.9, -2.92), (.1, -3.1), WOOD, 9))
        pan = VGroup(seg((-.55, -2.15), (.75, -1.9), "#c9ccd2", 6),
                     Ellipse(width=.95, height=.26, color="#c9ccd2", stroke_width=5).set_fill("#3a3f4a", 1).move_to(P(-.6, -2.17)),
                     Dot(P(-.75, -2.13), radius=.09, color="#ffd166"))
        cook = person((1.4, -1.25), ink, (1.55, -2.3), [(.75, -1.9), (1.95, -2.2)], (.95, -2.55), (1.15, -3.05), .3, 5)
        up = person((3.6, -1.15), ink, (3.6, -2.15), [(4.2, -.75), (3.0, -.7)], r=.3, w=5)
        place = self.put("Rocky Mountains", "ink", (-4.7, 2.3), 34)
        clk = clock((5.6, 1.8), 12, 7, ink, .65)
        ct = self.put("just after midnight", "yellow", (5.0, .75), 28)
        say = slip(["Is it day already?"], (5.3, -.12), 24, tilt=.05)
        ill = self.tag("illustration · speech is not a quote", (4.6, -3.4))
        self.anlat(2, (0, [FadeIn(place), FadeIn(ill)], .6), ("campers", self.ciz(beds)), ("just after", [FadeIn(clk), FadeIn(ct)], .7),
                   ("Some decided", [FadeIn(up, shift=UP * .4), FadeIn(say, scale=1.2)], .8),
                   ("started making", [FadeIn(fire), self.ciz(cook, pan)], 1.5))
        self.clear_board()

        def m(lon, lat):
            return ((lon + 81) * .2, (lat - 10) * .18 - .5)
        coast = [(-108, 23), (-97.8, 23), (-97, 20.5), (-95, 18.5), (-91, 18.7), (-90, 21.3), (-87, 21.4), (-87.7, 18), (-88.5, 16), (-83.4, 15.2),
                 (-83.7, 12.4), (-83.6, 10.9), (-82.4, 9.4), (-79.6, 9.5), (-77.4, 8.7), (-75.5, 10.6), (-71.5, 12.3), (-62, 10.7), (-52, 5),
                 (-50, 1), (-50, -6), (-81, -6), (-80, 1), (-77.4, 4), (-78.2, 8.2), (-80, 7.3), (-82.5, 8.2), (-85.7, 10), (-87.7, 13),
                 (-92, 14.4), (-97, 15.8), (-105.5, 20)]
        land = poly([m(*p) for p in coast], "#8fd694", "#27503c", 1, 4)
        eq = DashedVMobject(Line(P(-6.8, m(0, 0)[1]), P(6.8, m(0, 0)[1]), color=c["yellow"], stroke_width=5), num_dashes=40).set_z_index(2)
        el = self.put("equator", "yellow", (-5.6, m(0, 0)[1] + .35), 28)
        sx, sy = m(-83.82, 11.53)
        sx += .1
        ship = VGroup(poly([(sx - .02, sy + .09), (sx + .62, sy + .09), (sx + .5, sy - .09), (sx + .12, sy - .09)], ink, WOOD, 1, 3),
                      seg((sx + .3, sy + .09), (sx + .3, sy + .69), ink, 4),
                      poly([(sx + .33, sy + .67), (sx + .33, sy + .19), (sx + .64, sy + .19)], ink, "#e9e4d4", 1, 3)).set_z_index(3)
        glow_ = aurora(41, ((1.5, .7, "red"),), .8, -.2)
        name = self.put("ship Sabine, 11.5° N", "ink", (sx + 2.9, sy + 1.15), 30).set_z_index(3)
        am = self.put("Central America", "green", (-4.2, -.35), 28).set_z_index(3)
        ill = self.tag("schematic map", (-5.9, -3.4))
        self.anlat(3, (0, [self.ciz(land)], 1.6), ("a ship's", [FadeIn(ship, scale=1.8), FadeIn(name), FadeIn(ill), *self.new_stamp("2 Sep")], .8),
                   ("the glow", [FadeIn(glow_)], .8), ("Central", [FadeIn(am)], .6), ("less than", [Create(eq), FadeIn(el)], 1.2))
        self.wait(.5)


class NoBattery(Sahne):
    theme, title, stamp = "defter", "No battery needed", "2 Sep · morning"

    def sahne(self):
        ink = self.c["ink"]

        def station(x):
            sgn = 1 if x < 0 else -1
            desk = VGroup(key((x, -1.35), ink), seg((x - 1.4, -1.35), (x + 1.4, -1.35), WOOD, 9),
                          person((x - sgn * 1.0, .15), ink, (x - sgn * 1.2, -1.0), [(x - sgn * .1, -.85), (x - sgn * 1.0, -.95)],
                                 (x - sgn * .45, -1.05), (x - sgn * .45, -1.35), .3, 5))
            gnd = VGroup(seg((x - sgn * .55, -1.55), (x - sgn * .55, -1.9), COPPER, 4), ground((x - sgn * .55, -1.9), ink))
            bx = x + sgn * 1.55
            bat = battery((bx, -2.75), ink, 3, .3)
            lead = seg((bx, -2.15), (bx - sgn * .35, -1.4), COPPER, 4)
            cross = Cross(Square(.4), stroke_color=self.c["red"], stroke_width=6).move_to(P(bx + .1 * sgn, -1.75))
            return desk, gnd, bat, lead, cross
        bos, bgnd, bbat, blead, bx_ = station(-5.6)
        por, pgnd, pbat, plead, px_ = station(5.6)
        poles = VGroup(*[pole(x, -1.9, 3.1) for x in (-2.8, 0, 2.8)])
        line = wire([(-4.8, -.9), (-3.08, 1.07), (-.28, 1.07), (2.52, 1.07), (4.8, -.9)], .25)
        bl, pl = self.put("Boston", "ink", (-6.2, -2.75), 34), self.put("Portland", "ink", (6.2, -2.75), 34)
        stub = VGroup(poles[0], line[0], line[1])
        junk = tape((.4, -.35), 4.6, "-  . .---- . -..   --- .  -- -.....- ", self.c["red"])
        clk = clock((.4, -2.3), 8, 0, ink, .75)
        bad = self.put("wires almost useless", "red", (3.8, -2.3), 30)
        art = self.tag("illustration", (3.0, -3.55))
        self.anlat(0, (0, [FadeIn(bl), FadeIn(art)], .5), ("telegraph office", self.ciz(bos, bbat, blead)), ("eight", [FadeIn(clk)], .6),
                   ("the wires", [self.ciz(stub), FadeIn(junk), FadeIn(bad)], 1.3))
        idea = self.put("batteries off, wires to the ground", "blue", (1.6, -2.3), 32)
        self.play(*self.out(clk, bad, junk), run_time=.4)
        self.anlat(1, ("Take", [blead.animate.shift(P(.25, -.3)), FadeIn(bx_, scale=2)], .8),
                   ("and connect", [self.ciz(bgnd)], 1.2), ("straight", [FadeIn(idea)], .6))
        s1 = slip(["Boston: \"Please cut off your battery,", "and let us see if we cannot work", "with the auroral current alone.\""],
                  (-3.0, 2.0), 19, tilt=.02)
        self.play(*self.out(idea), run_time=.5)
        self.anlat(2, (0, [FadeIn(poles[1]), FadeIn(poles[2]), FadeIn(line[2]), FadeIn(line[3]), FadeIn(por), FadeIn(pbat), FadeIn(plead),
                           FadeIn(pl)], 1.2), ("please cut", [FadeIn(s1, scale=1.2)], .5))
        s2 = slip(["Portland: \"I will do so.", "Will you do the same?\""], (3.2, 2.0), 19, tilt=-.02)
        s3 = slip(["Boston: \"I have already done so...", "How do you receive my writing?\""], (-2.9, -.1), 19, tilt=-.015)
        self.anlat(3, (0, [FadeIn(s2, scale=1.2), plead.animate.shift(P(-.25, -.3)), FadeIn(px_, scale=2), FadeIn(pgnd)], .8),
                   ("I have already", [FadeIn(s3, scale=1.2)], .8))
        s4 = slip(["Portland: \"Very well indeed; much better", "than when the batteries were on...\""], (3.0, -.1), 19, tilt=.02)
        good = tape((0, -2.6), 4.6, "-..- .- - -.. . -- .. ")
        gl = self.put("clean signal", "blue", (0, -3.2), 28)
        dots = self.flow(line, 3)
        self.anlat(4, (0, [FadeIn(s4, scale=1.2)], .5), ("came the", [FadeIn(dots)], .6), ("Much better", [FadeIn(good), FadeIn(gl)], .8))
        t1 = self.put("more than 2 hours", "red", (0, -.2), 46)
        t2 = self.put("about 175 km, batteries off", "ink", (0, -1.05), 32)
        self.play(*self.out(s1, s2, s3, s4, gl), run_time=.4)
        self.anlat(5, (0, [FadeIn(t1, scale=1.4)], .6), ("a line", [FadeIn(t2)], .7),
                   ("on current", [good.animate.shift(P(0, -.1))], .6))
        self.wait(.8)


class Cloud(Sahne):
    theme, title = "gece", "Light first, then the cloud"

    def sahne(self):
        c, ink = self.c, self.c["ink"]
        sun = VGroup(glow((-8.0, .5), 3.9, "#ffb347", .85), circle(2.5, (-8.0, .5), "#ffd166", 6, "#f59a23", 1))
        home = earth((6.35, .5), .62, ink)
        el = self.put("Earth", "ink", (6.35, -.45))
        flare = self.flicker((-5.75, 1.55), .7, "#ffffff")
        rays = VGroup(*[DashedVMobject(Line(P(-5.25, 1.55 + d), P(5.4, 1.55 + d), color=c["yellow"], stroke_width=3, stroke_opacity=.8),
                                       num_dashes=40) for d in (-.3, 0, .3)])
        fl = self.put("solar flare: radiation", "ink", (-3.0, 2.4), 28)
        speed = self.put("at light speed: about 8 minutes", "yellow", (2.7, 2.4), 28)
        ns = self.tag("not to scale", (6.3, -3.38))
        ask = self.put("what was going on?", "ink", (.2, -.9), 44)
        self.anlat(0, (0, [FadeIn(sun), FadeIn(home), FadeIn(el), FadeIn(ask), FadeIn(ns)], .8),
                   ("A solar flare", [FadeOut(ask), FadeIn(flare, scale=.3), FadeIn(fl)], .6),
                   ("It moves", [Create(rays, rate_func=linear)], 1.6), ("eight", [FadeIn(speed)], .6))
        flare.clear_updaters()
        cl = cloud((-3.0, -.15), 1.7, 1.25)
        start = cl.copy().scale(.25).move_to(P(-5.4, -.15))
        n1 = self.put("coronal mass ejection", "#ff9d5c", (-.2, .95), 32)
        n2 = self.put("a billion tons or more of charged gas", "#ff9d5c", (.6, .3), 24)
        n3 = self.put("with its own magnetic field", "ink", (.9, -.35), 26)
        for m_ in (n2, n3):
            m_.shift(P(2.2 - m_.get_center()[0], 0))
        n1.move_to(P(2.2, .95))
        self.play(*self.out(flare, fl), run_time=.3)
        cur = start.copy()
        self.anlat(1, ("hurl out", [FadeIn(cur)], .5), (.3, [Transform(cur, cl)], 2.0), ("a coronal", [FadeIn(n1)], .6),
                   ("a billion", [FadeIn(n2)], .6), ("its own", [FadeIn(n3)], .6))
        bars = []
        for y, name, ln, col, val in ((-2.35, "usually", 7.4, "gray", "several days"), (-3.1, "1859", 2.0, "red", "less than 18 hours")):
            bar = poly([(-4.2, y - .2), (-4.2 + ln, y - .2), (-4.2 + ln, y + .2), (-4.2, y + .2)], c[col], c[col], .85, 3)
            v = self.put(val, col, (0, y))
            v.move_to(P(-4.2 + ln + .35 + v.width / 2, y))
            bars.append((self.put(name, "ink", (-5.3, y)), bar, v))
        self.play(*self.out(n1, n2, n3), run_time=.4)
        self.anlat(2, (0, [FadeIn(bars[0][0])], .5), ("several days", [GrowFromEdge(bars[0][1], LEFT), FadeIn(bars[0][2])], 1.2),
                   ("In eighteen", [FadeIn(bars[1][0])], .5), ("less than", [GrowFromEdge(bars[1][1], LEFT), FadeIn(bars[1][2])], .8))
        arrow = Arrow(P(-.8, -.15), P(1.1, -.15), buff=0, color="#ff9d5c", stroke_width=8)
        fast = self.put("> 2,000 km every second", "yellow", (2.6, -1.2), 38)
        avg = self.put("on average", "ink", (2.6, -1.78), 26)
        self.anlat(3, (0, [FadeIn(avg), cur.animate.shift(P(.35, 0))], .7), ("more than", [FadeIn(arrow), FadeIn(fast, scale=1.4)], .8))
        self.wait(.5)


class Twist(Sahne):
    theme, title = "defter", "Wait. Check the date"

    def sahne(self):
        c, ink = self.c, self.c["ink"]
        r = self.room()
        room = Group(r["window"], r["furniture"], r["desk"], r["sounder"], r["gwire"], r["line"], r["lean"], r["old"],
                     spark((1.0, .25), .55, color="#e0a106"))
        room.scale(.8).shift(P(0, -.25))
        stamp = self.baslik("x", "28 Aug 1859")[1].scale(1.7).move_to(P(3.2, 2.1))
        self.anlat(0, (0, [FadeIn(room)], .9), ("the date", [FadeIn(stamp, scale=2.2)], .5))
        xs = {d: -6.0 + 2.0 * i for i, d in enumerate(("27", "28", "29", "30", "31", "1", "2"))}
        axis = VGroup(seg((-6.7, -1.0), (6.7, -1.0), ink, 6), *[seg((x, -1.2), (x, -.8), ink, 5) for x in xs.values()])
        days = VGroup(*[self.put(("Sep " if d in ("1", "2") else "Aug ") + d, "ink", (x, -1.6), 26) for d, x in xs.items()])
        sp = VGroup(spark((xs["28"], .15), .65, color="#e0a106"), self.put("Royce's spark", "ink", (xs["28"], 1.15)))
        fx = xs["1"]
        flare = VGroup(glow((fx, .15), .95, "#ff8a3d", .8), circle(.5, (fx, .15), "#c58a1b", 5, "#f6c453", 1), spark((fx + .16, .3), .26, 8, 1, "#ffffff"),
                       self.put("Carrington's flare", "ink", (fx, 1.15)))
        back = CurvedArrow(P(fx - .3, 1.65), P(xs["28"] + .25, 1.65), angle=PI / 3.2, color=c["gray"], stroke_width=7)
        cross = Cross(Square(.75), stroke_color=c["red"], stroke_width=10).move_to(P((fx + xs["28"]) / 2, 2.4))
        self.play(*self.out(room, stamp), run_time=.5)
        self.anlat(1, (0, [FadeIn(axis), FadeIn(days), FadeIn(sp)], .8), ("Carrington saw", [FadeIn(flare)], .8),
                   ("That flare", [Create(back)], .8), ("could not", [Create(cross)], .5))
        unseen = VGroup(DashedVMobject(Circle(.5, color=c["blue"], stroke_width=5), num_dashes=16).move_to(P(xs["27"], -2.6)),
                        text("?", c["blue"], 36).move_to(P(xs["27"], -2.6)))
        ua = CurvedArrow(P(xs["27"] + .65, -2.6), P(xs["28"] + .2, -1.95), angle=PI / 4, color=c["blue"], stroke_width=6)
        ul = self.put("unrecorded eruption, probably ~Aug 27 (inferred)", "blue", (.4, -2.75), 26)
        s1 = self.put("storm 1", "blue", (xs["28"] + 1.5, .15), 28)
        two = self.put("two storms", "red", (4.3, -3.35), 40)
        self.play(*self.out(back, cross), run_time=.3)
        self.anlat(2, (0, [FadeIn(s1), FadeIn(two)], .6), ("An earlier", [FadeIn(unseen)], .8),
                   ("probably", [self.ciz(ua), FadeIn(ul)], 1.4))
        ca = CurvedArrow(P(fx + .55, -.15), P(xs["2"], -.75), angle=-PI / 3, color=c["red"], stroke_width=7)
        cl = VGroup(DashedVMobject(Ellipse(width=.85, height=.55, color=c["red"], stroke_width=4), num_dashes=14).move_to(P(5.15, -.12)),
                    self.put("cloud (inferred)", "gray", (6.35, .35), 18))
        s2 = self.put("storm 2", "red", (5.15, 1.75), 28)
        pan = VGroup(seg((4.0, 2.55), (4.9, 2.75), ink, 6),
                     Ellipse(width=.8, height=.26, color=ink, stroke_width=5).set_fill("#6b6f78", 1).move_to(P(3.75, 2.5)),
                     Dot(P(3.65, 2.53), radius=.09, color="#ffd166"))
        bat = VGroup(battery((6.2, 2.45), ink, 3, .26), Cross(Square(.7), stroke_color=c["red"], stroke_width=7).move_to(P(6.2, 2.5)),
                     self.put("no battery", "ink", (6.3, 3.2), 24))
        pan.add(self.put("breakfast", "ink", (4.2, 3.2), 24))
        self.anlat(3, (0, [Create(ca)], .8), ("second", [FadeIn(cl), FadeIn(s2)], .8), ("the breakfast", [FadeIn(pan, scale=1.6)], .6),
                   ("the telegraph", [FadeIn(bat, scale=1.6)], .6))
        self.wait(.6)


class Induction(Sahne):
    theme, title = "gece", "From sky to wire"

    def sahne(self):
        c, ink = self.c, self.c["ink"]
        ex = 2.6
        home = earth((ex, -.35), .9, ink)

        def field(squeeze=0.0, wob=0.0):
            g = VGroup()
            for side in (-1, 1):
                for k, w in enumerate((1.5, 2.4, 3.3)):
                    wx = w * (1 - squeeze * (side < 0))
                    pts = [(ex + side * (wx * max(np.cos(a), 0) + wob * np.sin(5 * a + k)), -.35 + (.75 + .55 * k) * np.sin(a) * 1.15)
                           for a in np.linspace(-PI / 2, PI / 2, 40)]
                    g.add(VMobject(color=c["blue"], stroke_width=4).set_points_smoothly([P(*p) for p in pts]))
            return g
        lines = field()
        e_arrow = Arrow(P(ex - 2.05, -1.2), P(ex - 2.05, .5), buff=0, color=c["blue"], stroke_width=11)
        el = self.put("Earth's field", "blue", (ex, -2.95), 28)
        cl = cloud((-4.3, -.35), 1.55, 1.35, "#ff9d5c", .34)
        c_arrow = Arrow(P(-2.9, .5), P(-2.9, -1.2), buff=0, color=c["red"], stroke_width=11)
        cll = self.put("cloud's field: opposite", "red", (-4.2, -2.35), 28)
        energy = VGroup(*[Arrow(P(-1.75, y), P(-.7, y), buff=0, color=c["yellow"], stroke_width=8) for y in (.35, -.35, -1.05)])
        en = self.put("energy", "yellow", (-1.2, 1.0), 30)
        ns = self.tag("schematic, not to scale", (5.6, -3.38))
        self.anlat(0, (0, [FadeIn(cl), FadeIn(home), FadeIn(lines), FadeIn(el), FadeIn(ns)], .9),
                   ("pours energy", [FadeIn(energy, shift=RIGHT * .5), FadeIn(en)], .9),
                   ("especially", [FadeIn(c_arrow), FadeIn(cll)], .6), ("opposite", [FadeIn(e_arrow)], .6))
        self.play(*self.out(c_arrow, cll, e_arrow, energy, en), run_time=.3)
        self.anlat(1, (0, [UpdateFromAlphaFunc(lines, lambda m_, a: m_.become(field(.38 * min(1, 2 * a), .1 * np.sin(23 * a) * (a < .99))))], "full"))
        self.clear_board()
        soil = poly([(-7.3, -1.1), (7.3, -1.1), (7.3, -3.35), (-7.3, -3.35)], "#8a7355", "#3b3126", 1, 5)
        waves = VGroup(*[curve([(x, y) for x, y in zip(np.linspace(-6.8, 6.8, 60), y0 + .17 * np.sin(np.linspace(0, 11 * PI, 60) + y0))],
                               c["blue"], 4) for y0 in (.1, .75, 1.4)])
        wl = self.put("changing magnetic field", "blue", (0, 2.3), 34)
        efield = VGroup(*[Arrow(P(x, -2.2), P(x + 1.15, -2.2), buff=0, color=c["yellow"], stroke_width=7, max_tip_length_to_length_ratio=.3)
                          for x in np.arange(-5.6, 6.0, 1.6)])
        ef = self.put("electric field in the ground", "yellow", (0, -2.85), 30)
        art = self.tag("illustration", (6.2, -3.65))
        self.anlat(2, (0, [FadeIn(soil), FadeIn(art), self.ciz(waves)], 1.6), ("A changing", [FadeIn(wl)], .6),
                   ("creates", [*[GrowArrow(a) for a in efield], FadeIn(ef)], 1.2))
        rock = self.put("rock that resists the current", "ink", (0, -1.55), 26)
        poles = VGroup(*[pole(x, -1.1, 1.65) for x in (-6.0, -3.0, 0.0, 3.0, 6.0)])
        line = wire([(x, .52) for x in (-6.0, -3.0, 0.0, 3.0, 6.0)], .2)
        gnd = VGroup()
        for x in (-6.0, 6.0):
            gx = x + (.75 if x > 0 else -.75)
            gnd.add(seg((x + .28, .52), (gx, -1.1), COPPER, 4), ground((gx, -1.35), ink, 5))
        dots = self.flow(line, 3, .3)
        easy = self.put("the wire: an easier path", "ink", (-3.6, 1.15), 28)
        bar = poly([(-6, 1.65), (6, 1.65), (6, 1.95), (-6, 1.95)], c["yellow"], c["yellow"], .75, 3)
        vl = self.put("longer wire, more voltage", "yellow", (0, 2.45), 32)
        self.play(*self.out(waves, wl), run_time=.3)
        self.anlat(3, (0, [FadeIn(rock)], .6), ("a long, grounded", self.ciz(poles, line, gnd)), ("easier", [FadeIn(dots), FadeIn(easy)], .7),
                   ("And the longer", [GrowFromEdge(bar, LEFT), FadeIn(vl)], "full"))
        ticks = VGroup(*[Line(P(-6 + .12 * k, -.82), P(-6 + .12 * k, -.66 if k % 10 else -.55), color=c["gray"], stroke_width=2) for k in range(101)])
        over = self.put("some storms, poorly conducting rock: can exceed 10 V per km", "ink", (0, 1.2), 28)
        brace = path([(-6, 1.65), (-6, 1.85), (6, 1.85), (6, 1.65)], c["yellow"], 5)
        eq = self.put("100 km  ×  10 V per km  =  1,000 V", "yellow", (0, 2.35), 40)
        mod = self.tag("modern example, not an 1859 measurement", (4.6, 3.35))
        self.play(*self.out(bar, vl, easy), run_time=.3)
        self.anlat(4, (0, [FadeIn(mod)], .5), ("ten volts per", [FadeIn(over)], .7), ("Over a hundred", [Create(ticks), Create(brace)], 1.4),
                   ("adds up", [self.yaz(eq)], 1.6))
        self.clear_board()
        y0, h = -1.9, 1.45

        def Y(v):
            return y0 + h * v
        zero = seg((-6.2, y0), (5.9, y0), c["gray"], 4)
        zl = self.put("no current", "gray", (-5.4, y0 - .35), 24)
        base = DashedVMobject(Line(P(-6.2, Y(1)), P(5.9, Y(1)), color=c["blue"], stroke_width=5), num_dashes=40)
        bl = self.put("battery level", "blue", (6.8, Y(1) + .3), 22)
        xs = np.linspace(-6.2, 5.9, 240)
        ph = (xs + 6.2) / 12.1 * 5 * PI

        def wave(offset):
            return path([(x, Y(offset + .95 * np.sin(p))) for x, p in zip(xs, ph)], c["yellow"], 6)
        both = wave(0)
        hi = self.put("too strong", "red", (xs[24], Y(1.95) + .35), 28)
        lo = self.put("cancelled", "red", (xs[72], y0 - .4), 28)
        ill = self.tag("illustration", (6.4, -3.38))
        rev = self.put("auroral current: waves that kept reversing", "yellow", (1.0, 2.55), 28)
        tot = self.put("total current: battery + aurora", "yellow", (1.0, 2.55), 28)
        rev2 = rev.copy()
        self.anlat(5, (0, [FadeIn(zero), FadeIn(zl), FadeIn(ill), *self.new_stamp("Boston · 2 Sep")], .6),
                   ("waves", [FadeIn(rev), Create(both, rate_func=linear)], 1.6),
                   ("With batteries", [FadeIn(base), FadeIn(bl), Transform(both, wave(1)), FadeOut(rev), FadeIn(tot)], 1.2),
                   ("one wave added", [FadeIn(hi)], .5), ("the next", [FadeIn(lo)], .5))
        alone = wave(0)
        marks = VGroup()
        for k in range(5):                                   # stretches where the wave alone is strong enough
            a = (k * PI + .65) / (5 * PI) * 12.1 - 6.2
            b = ((k + 1) * PI - .65) / (5 * PI) * 12.1 - 6.2
            marks.add(Line(P(a, y0 + 1.75), P(b, y0 + 1.75), color=c["green"], stroke_width=14))
        ok = self.put("strong enough in either direction, for stretches at a time", "green", (0, .45), 28)
        off = self.put("batteries off", "blue", (6.8, Y(.45)), 22)
        self.anlat(6, (0, [FadeOut(base, bl, hi, lo, tot), FadeIn(rev2), Transform(both, alone)], 1.2), ("Take", [FadeIn(off)], .5),
                   ("for stretches", [Create(marks), FadeIn(ok)], 1.4))
        self.wait(.6)


class Again(Sahne):
    theme, title = "defter", "How strong was it?"

    def sahne(self):
        c, ink = self.c, self.c["ink"]
        axis = VGroup(seg((-6.4, 1.2), (6.4, 1.2), ink, 4), seg((-6.4, -3.0), (-6.4, 1.7), ink, 4))
        pts = []
        rng = np.random.default_rng(2)
        for x in np.linspace(-6.4, 6.4, 240):
            near = np.exp(-((x + .3) / .55) ** 2)
            dip = 3.7 * (near if x < -.3 else .75 * near + .25 * np.exp(-(x + .3) / 2.4))
            pts.append((x, 1.2 - dip + .06 * rng.normal()))
        trace = path(pts, c["blue"], 6)
        bom = self.put("Bombay magnetometer", "ink", (2.6, 2.2), 32)
        plunge = self.put("an enormous plunge", "red", (3.3, -2.2), 32)
        ill = self.tag("illustration, not the record", (4.9, -3.38))
        self.anlat(0, (0, [FadeIn(axis), FadeIn(ill)], .6), ("A magnetometer", [FadeIn(bom)], .6),
                   ("recorded", [Create(trace, rate_func=linear)], 1.8), ("enormous", [FadeIn(plunge)], .6))
        self.clear_board()
        base = -2.2
        floor = seg((-6.2, base), (1.0, base), ink, 6)
        bars = []
        for x, h, col, val, who in ((-4.6, 900 * .0024, "blue", "about 850-1,050", "hourly averages"),
                                    (-.8, 1760 * .0024, "red", "about 1,760", "peak estimate, 2003")):
            bar = VGroup(poly([(x - .85, base), (x + .85, base), (x + .85, base + h), (x - .85, base + h)], c[col], c[col], .35, 6),
                         *[seg((x - .75, base + k - .18), (x + .75, base + k + .1), c[col], 3) for k in np.arange(.3, h - .1, .3)])
            bars.append((bar, VGroup(self.put(val, col, (x, base + h + .4), 32), self.put(who, "ink", (x, base - .45), 24))))
        unit = self.put("storm strength (Dst index, nanotesla below zero)", "ink", (-2.6, -3.3), 24)
        same = slip(["same Bombay record,", "read in different ways"], (4.1, 1.2), 32, tilt=.035)
        ex = self.put("extreme,", "ink", (4.1, -.7), 40)
        nu = self.put("but probably not unique", "ink", (4.1, -1.5), 34)
        self.anlat(1, (0, [FadeIn(floor), FadeIn(unit)], .6), ("estimates", [GrowFromEdge(bars[0][0], DOWN), FadeIn(bars[0][1])], .9),
                   ("differ", [GrowFromEdge(bars[1][0], DOWN), FadeIn(bars[1][1])], .9), ("partly", [FadeIn(same, scale=1.2)], .7),
                   ("It was extreme", [FadeIn(ex)], .5), ("but probably", [FadeIn(nu)], .6))
        self.clear_board()

        def qc(lon, lat):
            return (-2.2 + (lon + 68.4) * .174, -2.65 + (lat - 45.2) * .29)
        quebec = poly([qc(*p) for p in QUEBEC], ink, "#2f3b52", 1, 5)
        rng = np.random.default_rng(4)
        towns = ((-73.6, 45.75, 13), (-71.4, 46.95, 7), (-75.5, 45.85, 3), (-72.4, 46.4, 4), (-71.9, 45.75, 3), (-71.2, 48.35, 3),
                 (-68.6, 48.3, 2), (-78.6, 48.2, 2), (-66.5, 50.35, 1))
        spots = [qc(lon + rng.normal(0, .45), lat + abs(rng.normal(0, .18))) for lon, lat, n in towns for _ in range(n)]
        lamps = VGroup(*[VGroup(glow(p, .22, "#ffd166", .7, 4), Dot(P(*p), radius=.07, color="#ffe9a8")) for p in spots])
        ql = self.put("Quebec", "ink", (-2.6, -3.1), 34)
        weak = self.put("a weaker storm", "blue", (4.1, 2.0), 36)
        clk = clock((4.1, -.1), 2, 45, ink, .9)
        ct = self.put("about 2:45 am", "red", (4.1, -1.45), 32)
        fail = self.put("power grid fails", "red", (4.1, -2.2), 36)
        ill = self.tag("simplified map · lights illustrative", (4.9, -3.38))
        dark = VGroup(*[Dot(P(*p), radius=.07, color="#7a8396") for p in spots])
        self.anlat(2, (0, [FadeIn(weak)], .6), ("March", [*self.new_stamp("13 Mar 1989"), self.ciz(quebec)], 1.6),
                   (.4, [FadeIn(lamps), FadeIn(ql), FadeIn(ill)], .7), ("at about", [FadeIn(clk), FadeIn(ct)], .7),
                   ("Quebec's", [FadeOut(lamps), FadeIn(dark), FadeIn(fail)], .8))
        people = self.put("about 6 million people", "ink", (4.9, .7), 30)
        hours = self.put("for roughly 9 hours", "ink", (4.9, -.25), 30)
        self.play(*self.out(weak, clk, ct, fail), run_time=.4)
        self.anlat(3, (0, [FadeIn(people, scale=1.3)], .6), ("for roughly", [FadeIn(hours, scale=1.3)], .6))
        self.wait(.5)


class Miss(Sahne):
    theme, title, stamp = "gece", "The one that missed", "23 July 2012"

    def sahne(self):
        c, ink = self.c, self.c["ink"]
        sun = np.array((-2.2, -.35))
        R = 2.75
        orbit = DashedVMobject(Circle(R, color=c["gray"], stroke_width=4), num_dashes=60).move_to(P(*sun))
        star = VGroup(glow(tuple(sun), 1.25, "#ffb347", .85), circle(.65, tuple(sun), "#ffd166", 5, "#f59a23", 1))
        a_s, a_e = np.deg2rad(55), np.deg2rad(-45)
        st = sun + R * np.array((np.cos(a_s), np.sin(a_s)))
        ea = sun + R * np.array((np.cos(a_e), np.sin(a_e)))

        def arrow(target, col, dashed):
            d = (target - sun) / R
            a = Line(P(*(sun + d * .85)), P(*(sun + d * 1.75)), color=col, stroke_width=8)
            tip = Triangle(color=col, fill_opacity=1).scale(.17).rotate(np.arctan2(d[1], d[0]) - PI / 2).move_to(P(*(sun + d * 1.88)))
            return VGroup(DashedVMobject(a, num_dashes=5) if dashed else a, tip)
        mid = sun + (st - sun) * .93
        cl = cloud(tuple(mid), 1.15, .85, "#ff9d5c", .4, 3)
        small = cl.copy().scale(.25).move_to(P(*(sun + (st - sun) * .3)))
        far = cl.copy().move_to(P(*(sun + (st - sun) * 1.1)))
        ob = self.put("Earth's orbit", "gray", (-5.9, 1.85), 26)
        ns = self.tag("not to scale · angles schematic", (4.9, -3.38))
        cur = small.copy()
        self.anlat(0, (0, [FadeIn(star), Create(orbit), FadeIn(ob), FadeIn(ns)], 1.2),
                   ("a giant", [FadeIn(cur)], .5), ("tore", [Transform(cur, far, rate_func=linear)], "full"))
        home = earth(tuple(ea), .4, ink)
        el = self.put("Earth", "ink", (ea[0] + .95, ea[1] - .35))
        sc = spacecraft(tuple(st), ink, .85).set_z_index(3)
        sl = self.put("NASA's STEREO-A", "ink", (st[0] + 2.45, st[1] + .35))
        first = arrow(st, "#ff9d5c", False)
        self.anlat(1, (0, [FadeIn(home), FadeIn(el)], .7), ("The cloud", [Transform(cur, cl), FadeIn(first)], .9),
                   ("a NASA", [FadeIn(sc, scale=1.8), FadeIn(sl)], .7), ("measured", [Indicate(sc, color="#ffd166")], 1.0))
        ghost = DashedVMobject(Ellipse(width=2.0, height=1.5, color=c["red"], stroke_width=5), num_dashes=26).move_to(P(*(sun + (ea - sun) * .8)))
        second = arrow(ea, c["red"], True)
        wk = self.put("one week earlier?", "red", (2.45, -1.75))
        baker = self.put("Daniel Baker", "ink", (4.6, .2), 32)
        self.anlat(2, (0, [FadeIn(baker)], .6), ("one week", [FadeIn(wk)], .6), ("Earth would", [Create(second), Create(ghost)], 1.3))
        quote = slip(["\"If it had hit, we would still", "be picking up the pieces\"", "Daniel Baker, 2014"], (4.5, -.15), 28, tilt=-.03)
        self.anlat(3, ("we would", [FadeOut(baker), FadeIn(quote, scale=1.3)], .6))
        self.clear_board()
        ask = self.put("chance of a Carrington-class storm hitting, per decade", "ink", (0, 2.2), 32)

        def X(p):
            return -6.0 + p * .8
        axis = VGroup(seg((X(0), -.8), (X(15), -.8), ink, 6),
                      *[VGroup(seg((X(p), -1.0), (X(p), -.6), ink, 5), self.put(f"{p}%", "ink", (X(p), -1.4), 26)) for p in (0, 5, 10, 15)])
        split = self.put("scientists disagree", "yellow", (0, -2.7), 40)
        level = self.put("both: Dst of 850 nanotesla below zero, or stronger", "gray", (0, 1.7), 22)
        band = Line(P(X(.46), -.8), P(X(1.88), -.8), color=c["blue"], stroke_width=26)
        low = VGroup(Dot(P(X(.92), -.8), radius=.17, color=c["blue"]), Arrow(P(X(.92) + .35, .55), P(X(.92), -.5), buff=0, color=c["blue"], stroke_width=6),
                     self.put("about 0.9%", "blue", (X(.92) + 1.0, 1.15), 36),
                     self.put("2019 study (range 0.46-1.88)", "blue", (X(.92) + 1.45, .65), 24).shift(P(.35, 0)))
        high = VGroup(Dot(P(X(12), -.8), radius=.17, color=c["red"]), Arrow(P(X(12), .35), P(X(12), -.5), buff=0, color=c["red"], stroke_width=6),
                      self.put("about 12%", "red", (X(12), 1.15), 36), self.put("Riley, 2012", "red", (X(12), .65), 24))
        low[1].become(Arrow(P(X(.92), .35), P(X(.92), -.5), buff=0, color=c["blue"], stroke_width=6))
        self.anlat(4, (0, [FadeIn(ask), FadeIn(level), FadeIn(axis), *self.new_stamp("estimates")], .8), ("Scientists", [FadeIn(split)], .6),
                   ("about one", [FadeIn(band), FadeIn(low)], .8), ("about twelve", [FadeIn(high)], .8))
        self.wait(.6)


class Watch(Sahne):
    theme, title = "gece", "An early warning"

    def sahne(self):
        c, ink = self.c, self.c["ink"]
        view = (-1.4, -.35)
        disk = VGroup(circle(2.75, view, "#c9a25a", 8, "#050a14", 1), circle(.95, view, ink, 5, "#1d2433", 1),
                      Circle(.45, color="#ffd166", stroke_width=3).move_to(P(*view)))
        sc = spacecraft((4.7, .6), ink, 1.3)
        tl = self.put("a telescope in space", "ink", (4.7, -.45), 28)
        cov = self.put("covered Sun", "gray", (-1.4, -1.65), 22)

        def burst(a):
            return VGroup(*[Arc(1.05 + 1.45 * a - .22 * k, -.55 - .25 * a, 1.2 + .4 * a, arc_center=P(*view), color="#ff9d5c",
                                stroke_width=9 - 2 * k) for k in range(3)])
        er = burst(0)
        we = self.put("today: we are watching", "yellow", (4.6, 2.2), 34)
        ill = self.tag("illustration", (6.2, -3.38))
        self.anlat(0, (0, [FadeIn(we)], .6), ("Telescopes", [FadeIn(sc), FadeIn(tl), FadeIn(disk), FadeIn(cov), FadeIn(ill)], 1.0),
                   ("see an", [FadeIn(er), UpdateFromAlphaFunc(er, lambda m, a: m.become(burst(a)))], "full"))
        self.clear_board()
        sun = VGroup(glow((-8.0, -.2), 3.2, "#ffb347", .8), circle(2.0, (-8.0, -.2), "#ffd166", 6, "#f59a23", 1))
        sc = spacecraft((-.55, -.2), ink, 1.15).set_z_index(3)
        home = earth((5.6, -.2), .85, ink)
        names = VGroup(self.put("Sun", "ink", (-6.9, -2.9)), self.put("Earth", "ink", (5.6, -1.4)))
        sl = self.put("NOAA SOLAR-1", "ink", (-.8, 1.85), 30)
        dim = path([(-.55, -2.05), (-.55, -2.25), (5.6, -2.25), (5.6, -2.05)], c["gray"], 4)
        dl = self.put("about 1.5 million km", "ink", (2.5, -2.75), 30)
        lanes = [curve([(-5.7, y), (-3.0, y + .08), (-.9, y)], "#ffb347", 2) for y in (-.85, -.2, .45)]
        dots = self.flow(lanes, 4, .35, "#ffb347")
        wl = self.put("solar wind", "#ffb347", (-3.4, -1.45), 28)
        ns = self.tag("not to scale", (6.1, -3.38))
        self.anlat(1, (0, [FadeIn(sun), FadeIn(home), FadeIn(names), FadeIn(ns)], .8), ("one and a half", [self.ciz(dim), FadeIn(dl)], 1.2),
                   ("spacecraft", [FadeIn(sc, scale=1.6), FadeIn(sl)], .8), ("sample", [FadeIn(dots), FadeIn(wl)], .8))
        cl = cloud((-2.9, -.2), 1.85, 1.55, "#ff9d5c", .34)
        come = cl.copy().scale(.4).move_to(P(-6.0, -.2))

        def shock(x):
            return Arc(2.1, -.75, 1.5, arc_center=P(x - 2.1, -.2), color="#ffe27a", stroke_width=10)
        sh = shock(-3.9)
        waves = VGroup(*[Arc(r, -PI / 7, 2 * PI / 7, arc_center=P(.1, -.2), color=c["green"], stroke_width=7 - k) for k, r in enumerate((.55, .95, 1.35))])
        ray = DashedVMobject(Line(P(1.7, -.2), P(4.55, -.2), color=c["green"], stroke_width=5), num_dashes=12)
        warn = self.put("warning", "green", (3.15, .25), 30)
        mins = self.put("15-60 minutes", "yellow", (3.7, 2.15), 44)
        less = self.put("less for the fastest clouds", "yellow", (3.7, 1.45), 26)
        shl = self.put("shock", "yellow", (.2, -1.35), 24)
        self.play(*self.out(wl), run_time=.3)
        self.anlat(2, (0, [FadeIn(come), FadeIn(sh)], .4), (.1, [Transform(come, cl), Transform(sh, shock(-.15))], 2.4),
                   ("that point", [Create(waves), Create(ray), FadeIn(warn), FadeIn(shl)], 1.2),
                   ("fifteen", [FadeIn(mins, scale=1.4)], .6), ("and less", [FadeIn(less)], .6))
        self.clear_board()
        sky = self.drift(aurora(4, ((1.7, .9, "red"), (2.5, .5, "violet")), .85, .6))
        r = self.room()
        room = Group(r["sky"], r["window"], r["furniture"], r["desk"], r["sounder"], r["gwire"], r["line"], r["lean"])
        room.shift(P(0, -.35))
        zap = self.flicker((1.0, -.1), .6)
        zap.t = 0
        name = self.put("Frederick Royce, 1859", "ink", (5.45, .5), 28)
        none = self.put("no warning", "red", (5.45, -.4), 40)
        ill = self.tag("illustration", (6.2, -1.5))
        self.anlat(3, (0, [FadeIn(sky), FadeIn(room), FadeIn(name), FadeIn(ill)], .9), ("no warning", [FadeIn(none)], .6),
                   ("Just a spark", [FadeIn(zap, scale=.2)], .6))
        self.clear_board()
        poles = VGroup(*[pole(x, -3.1, 2.4) for x in (-6.0, -2.0, 2.0, 6.0)])
        line = wire([(x, -.85) for x in (-6.0, -2.0, 2.0, 6.0)], .3)
        dots = self.flow(line, 3)
        ask = VGroup(self.put("With only that last warning,", "ink", (0, 2.1), 44),
                     self.put("what would you protect first?", "yellow", (0, 1.1), 56))
        tell = self.put("tell me in the comments", "blue", (0, .0), 32)
        self.anlat(4, (0, [self.ciz(poles, line)], .9), ("what would", [FadeIn(dots), self.yaz(ask)], 2.0), ("Tell me", [FadeIn(tell)], .6))
        self.wait(1.2)
