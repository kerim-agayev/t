"""Shorts for video 1 (Every Type of Black Hole). Narration = the video's verified ElevenLabs lines; facts: kanal/001-black-holes/ARASTIRMA.md.
uv run --no-project -p 3.13 --with faster-whisper python -X utf8 shorts/yap.py shorts/kanal/001-black-holes Short1 [kare]"""
import sys
from pathlib import Path

from manim import *

from dikey_tahta import KANAL, Dikey
from tahta import P

sys.path.insert(0, str(KANAL / "001-black-holes"))
from sahneler import hole, person  # noqa: E402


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
        self.say("Fall_5a", Write(self.label("...but no way back out", "red", P(0, 5.3), 44)), extra=.6)
