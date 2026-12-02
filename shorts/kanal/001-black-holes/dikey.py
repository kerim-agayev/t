"""Shorts for video 1 (Every Type of Black Hole). Narration = the video's verified ElevenLabs lines; facts: kanal/001-black-holes/ARASTIRMA.md.
uv run --no-project -p 3.13 --with faster-whisper python -X utf8 shorts/yap.py shorts/kanal/001-black-holes Short1 [kare]"""
import sys
from pathlib import Path

from manim import *

from dikey_tahta import KANAL, Dikey
from tahta import P

sys.path.insert(0, str(KANAL / "001-black-holes"))
from sahneler import circ, dot, hole, person  # noqa: E402
import numpy as np  # noqa: E402


class Short1(Dikey):
    """Fall_0-4 + first sentence of Fall_5 (cut: ses/Fall_5a.wav). Source: NASA black holes page (ARASTIRMA.md row 14, note line 41)."""
    theme, video = "beyaz", "001-black-holes"

    def construct(self):
        c = self.c
        t = self.title("Falling in, feet first")
        h = hole(1.2, P(0, -.6), c["red"])
        p = person(P(-.3, 1.5), c["ink"], 1.8)
        self.add(h, p)                    # scene visible from frame 1 (hook)
        self.say("Fall_0", [Write(t), p.animate.shift(DOWN * .15)])
        feet = Arrow(P(2.3, 1.7), P(2.3, -.2), color=c["red"], stroke_width=10, buff=0)
        head = Arrow(P(2.3, 4.4), P(2.3, 3.6), color=c["blue"], stroke_width=7, buff=0)
        self.say("Fall_1", p.animate.shift(DOWN * .35), [Create(feet), Create(head)])
        name = self.label("spaghettification", "red", P(0, 5.0), 52)
        self.say("Fall_2", p.animate.stretch(2.0, 1, about_edge=UP).stretch(.35, 0), Write(name))
        ring = DashedVMobject(Circle(1.7, color=c["blue"], stroke_width=5).move_to(P(0, -.6)), num_dashes=30)
        hz = self.label("horizon", "blue", P(-2.6, .9), 36)
        self.say("Fall_3", [Create(ring), Write(hz)])
        giant = hole(2.6, P(0, .8), c["red"])
        calm = person(P(0, 3.5), c["ink"], 1.6)
        label = self.title("giant: cross it in one piece").set_color(c["green"])
        self.say("Fall_4", FadeOut(t, name, feet, head, ring, hz, h, p), [GrowFromCenter(giant), Create(calm), Write(label)],
                 calm.animate.shift(DOWN * 2.9).set_color(c["bg"]))
        self.say("Fall_5a", Write(self.label("...but no way back out", "red", P(0, 5.3), 44)), extra=.6, metin="You still would not come back.")



class Short2(Dikey):
    """What_4 + Rule_0-3. Sources: NASA (same orbit), ARASTIRMA.md 'Hesaplar' (2.95 km per Sun; Earth ~1.8 cm across)."""
    theme, video = "beyaz", "001-black-holes"

    def construct(self):
        c = self.c
        t = self.title("Swap the Sun for a black hole")
        mid = P(0, 2.0)
        orbit = DashedVMobject(Circle(2.6, color=c["gray"], stroke_width=4).move_to(mid), num_dashes=44)
        sun = circ(.75, mid, c["yellow"], 6, .85)
        earth = dot(mid + RIGHT * 2.6, c["blue"], .2)
        self.add(orbit, sun, earth)
        cold = self.label("colder · same orbit", "blue", P(0, -1.3), 44)
        self.say("What_4", [Write(t), Transform(sun, hole(.2, mid, c["red"], 5))],
                 [Rotate(earth, TAU * .75, about_point=mid), Write(cold)])
        t2 = self.title("One rule for size")
        mass = self.label("mostly: mass", "yellow", P(0, 2.4), 56)
        self.say("Rule_0", FadeOut(t, orbit, sun, earth, cold), [Write(t2), Write(mass)])
        h1 = hole(.6, P(-2.2, 3.9), c["red"])
        r1 = self.ln(P(-2.2, 3.9), P(-1.6, 3.9), "yellow", 7)
        a = self.label("1 Sun|radius ≈ 3 km", "ink", P(1.1, 3.9), 42)
        self.say("Rule_1", [FadeOut(mass), GrowFromCenter(h1)], [Create(r1), Write(a)])
        h2 = hole(1.2, P(-2.0, 1.0), c["red"])
        r2 = self.ln(P(-2.0, 1.0), P(-.8, 1.0), "yellow", 7)
        b = self.label("2 Suns|radius ≈ 6 km", "ink", P(1.3, 1.0), 42)
        self.say("Rule_2", GrowFromCenter(h2), [Create(r2), Write(b)])
        earth = circ(1.6, P(0, 3.1), c["blue"], 6, .3)
        e = self.label("Earth", "blue", P(0, 3.1), 48)
        arrow = Arrow(P(0, 1.3), P(0, .1), color=c["ink"], stroke_width=7, buff=0)
        marble = hole(.2, P(0, -.6), c["red"], 5)
        m = self.label("≈ 1.8 cm across", "red", P(0, -1.4), 46)
        self.say("Rule_3", [FadeOut(h1, r1, a, h2, r2, b), FadeIn(earth), Write(e)], Create(arrow), [GrowFromCenter(marble), Write(m)], extra=.6)


class Short3(Dikey):
    """Monster_0-5. Sources: ARASTIRMA.md rows 24-25 (TON 618 estimates; Voyager 1 one light-day, ~173 AU) and calc row 37 (radius ~800 AU)."""
    theme, video = "siyah", "001-black-holes"

    def construct(self):
        c = self.c
        t = self.title("The monster: TON 618")
        mid = P(0, 1.0)
        glow = VGroup(*[Circle(r, color=c["yellow"], stroke_width=30, stroke_opacity=o).move_to(mid) for r, o in [(.6, 1), (.95, .5), (1.35, .2)]])
        jet = VGroup(self.ln(mid + UP * .6, mid + UP * 3.0, "blue", 10), self.ln(mid + DOWN * .6, mid + DOWN * 2.8, "blue", 10))
        self.add(glow)
        self.say("Monster_0", [Write(t), glow.animate.scale(1.08)], Create(jet))
        est = self.label("≈ 40 to 66 billion Suns|(estimates differ)", "yellow", P(0, 5.0), 42)
        self.say("Monster_1", [FadeOut(jet), Write(est)])
        R = 3.0
        big = hole(R, mid, c["red"])
        radius = self.ln(mid, mid + R * P(np.cos(-.55), np.sin(-.55)), "yellow", 8)
        au = self.label("radius ≈ 800 ×|Earth–Sun distance", "ink", P(0, 5.0), 42)
        self.say("Monster_2", [FadeOut(glow, est), GrowFromCenter(big)], [Create(radius), Write(au)])
        reach = mid + R * 173 / 803 * LEFT                       # to scale: 173 / 803
        path = self.ln(mid, reach, "blue", 10)
        v = dot(reach, c["blue"], .14)
        vl = self.label("Voyager 1: 1 light-day", "blue", P(0, 5.0), 44)
        pointer = Arrow(P(-.9, 4.6), reach, color=c["blue"], stroke_width=5, buff=.15)
        self.say("Monster_3", [FadeOut(radius, au), Write(vl), Create(pointer)], [Create(path), FadeIn(v)])
        n = self.label("≈ 173 Earth–Sun|distances|in ≈ 49 years", "blue", mid + DOWN * 1.35, 38)
        self.say("Monster_4", Write(n))
        full = DashedLine(mid, mid + R * LEFT, color=c["yellow"], stroke_width=6)
        five = self.label("≈ 1/5 of the way", "yellow", mid + P(-.5, .75), 40)
        self.add(path, v)
        self.say("Monster_5", Create(full), [Write(five), Indicate(v, scale_factor=2)], extra=.5)
