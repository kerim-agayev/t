"""Channel 1 board style in a 9:16 frame (9 wide x 16 tall, y -8..8). Safe area for drawings: x within +-3.3, y -1.9..6.6;
captions are burned later around y=-2.75 (px 1290); keep y < -4.8 (Shorts UI) and the right edge clear."""
import sys
from pathlib import Path

from manim import *
from mutagen import File

from tahta import P, Tahta, text

config.frame_width, config.frame_height = 9.0, 16.0
KANAL = Path(__file__).resolve().parents[2] / "kanal"


class Dikey(Tahta):
    video = ""                           # e.g. "001-black-holes": sentence audio comes from kanal/<video>/ses

    def setup(self):
        super().setup()
        self.camera.frame_center = ORIGIN

    def ses(self, ad):
        yerel = Path(self.modul.__file__).parent / "ses" / f"{ad}.wav"     # cut sentence (part of an original line)
        return yerel if yerel.exists() else KANAL / self.video / "ses" / f"{ad}.mp3"

    def say(self, ad, *steps, extra=0.25, metin=None):
        """Plays one sentence audio; steps share its length (as in Tahta.say)."""
        f = self.ses(ad)
        dur = File(str(f)).info.length
        self.add_sound(str(f))
        if metin is None:                     # script text -> media/<Scene>.txt, yap.py fixes misheard caption words with it
            sahne, i = ad.rsplit("_", 1)
            metin = sys.modules["sahneler"].TEXT[sahne][int(i)]
        kayit = Path(self.modul.__file__).parent / "media" / f"{type(self).__name__}.txt"
        kayit.parent.mkdir(exist_ok=True)
        self.metinler = getattr(self, "metinler", []) + [metin]
        kayit.write_text(" ".join(self.metinler), encoding="utf-8")
        used = 0
        for step in steps:
            anims = step if isinstance(step, (list, tuple)) else [step]
            rt = round(dur * .92 / len(steps) * 30) / 30
            self.play(*anims, run_time=rt)
            used += rt
        self.wait(max(1 / 30, dur + extra - used))

    def title(self, s, y=6.4, size=52):
        t = text(s, self.c["ink"], size).move_to(P(0, y))
        if t.width > 7.6:
            t.scale_to_fit_width(7.6)
        return VGroup(t, self.ln(t.get_corner(DL) + DOWN * .12, t.get_corner(DR) + DOWN * .12, "yellow", 7))

    def label(self, s, color, pos, size=40):
        """Multi-line labels as separate lines (one Text with \n renders too small)."""
        return VGroup(*[text(x, self.c[color], size) for x in s.split("|")]).arrange(DOWN, buff=.14).move_to(pos)
