"""Video 1: AI Helped Prove It. Can Humans Understand It?  Metin SENARYO.md ile aynı olmalı (metin_denetle.py)."""
import numpy as np
from manim import *
from scipy.special import expi

from gazete import DAKTILO, KALEM, Gazete
from tahta import P

TEXT = {
    "Kanca": [
        "In November 2026, a computer checked a proof of one of the most famous unsolved problems in mathematics.",
        "The verdict: correct.",
        "There's just one strange thing.",
        "On November 22, mathematician Daniel Litt wrote that the proof was exceedingly likely to be correct, but that no human understood it yet.",
        "So how can something be known, if nobody fully understands it?",
    ],
    "Soru": [
        "Start with prime numbers: two, three, five, seven, eleven. Whole numbers greater than one that divide only by one and themselves.",
        "They show up in an irregular way. Sometimes two arrive close together, sometimes there's a long gap.",
        "Mathematicians can still estimate how many primes there are up to any size. But how far off can that estimate be?",
        "In 1859, Bernhard Riemann proposed an idea that, if true, keeps that error tightly under control.",
        "It says that certain special points of a function, infinitely many of them, all sit on one straight line.",
        "Computers have checked more than twelve trillion of those points. Every one was on the line.",
        "But checking examples is not a proof. The next point could always be the exception.",
    ],
    "Olay": [
        "On November 20, a mathematician named Levent Alpöge released a proof.",
        "He works at Anthropic, and he built it together with the company's AI, Claude.",
        "So did the AI just solve it alone? Not according to the accounts we have.",
        "The work took about six weeks of back and forth.",
        "One mathematician stressed that he didn't just push a button and wait.",
        "But listen to how Alpöge describes the end: Claude far outpaced me near the finish line.",
        "He says he guided them to the right setup. Then Claude began to leave him in awe.",
        "Another mathematician, Ken Ono, called it a landmark: it really doesn't get bigger than this.",
    ],
    "Guven": [
        "The proof wasn't published as an article. It was published as code.",
        "The first release was about seventeen million lines, in a language called Lean. Five days later, a much shorter version appeared.",
        "In Lean, every step of an argument has to follow strict logical rules, and a small program checks each one.",
        "The checker doesn't care who wrote a step, or whether it sounds convincing. If one link fails, the proof is rejected.",
        "But what if the code proves the wrong sentence? So people compared it with a standard statement of the Riemann Hypothesis that experts had already vetted. Match.",
        "And what if the checker has a bug? So they used several different checkers, written in different programming languages.",
        "The day after the release, the teams behind Lean and its math library announced full confidence that the proof is correct.",
        "But one group had pushed back the day before. The Association for Human Mathematics said that, at that time, no mathematician could confirm with full certainty that the proof was correct.",
        "So that confidence didn't depend on someone understanding the whole proof. It came largely from machine checks, set up and reviewed by people.",
    ],
    "Eksik": [
        "For mathematicians, that's only half the job. A proof is also supposed to show why something is true.",
        "Within days, long written accounts began to appear, some of them made with AI help. As of November thirtieth, we found none that had been independently verified.",
        "On release day, Alpöge himself called the argument incredibly long, and predicted it would be massively simplified.",
        "He also wrote that, on his path, he had just taken a step, and that he intends to do his best to understand it, and to write it properly.",
        "So the hardest part may be shifting, from finding an answer to understanding it.",
    ],
    "Degismeyen": [
        "You may have seen posts saying this breaks the encryption that protects the internet. Scientific American asked what it means for encryption, and its answer was: nothing much.",
        "A common lock, called RSA, depends on how hard it is to split a huge number back into its prime factors. The magazine explains that this result doesn't give a way to break it.",
        "And the famous one million dollar prize? Not yet.",
        "Before the Clay Institute will even consider it, it needs publication in a qualifying outlet, at least two years since then, and general acceptance by mathematicians.",
    ],
    "Gelecek": [
        "So what could this mean for the rest of us? Nobody knows yet. But three questions are worth watching.",
        "First: does this speed carry over to other fields? Math has a rare advantage: here, a computer could check the answer.",
        "A new medicine can't be approved by a proof checker. It normally has to be tested in people.",
        "And the researcher Gary Marcus argues it's not at all obvious that this success will generalize to open-ended problems.",
        "Second: what happens when we rely on answers we can't follow? Checked code is one thing. An ordinary chatbot reply is not checked like this.",
        "The International AI Safety Report warns that people may over-rely on AI outputs, even when they are wrong.",
        "Third: who gets to do this? One estimate says that at the end of 2025, five tech companies held about seventy-one percent of the world's AI computing power.",
        "And people? The same safety report notes studies finding declining employment for early-career workers in the most exposed occupations, while other studies found no evidence of a link between an occupation's AI exposure and employment in that occupation.",
        "If beginners do less of the hard work, how will tomorrow's experts learn to understand?",
    ],
    "Fener": [
        "Alpöge wrote that losing this problem felt like losing a guiding light. But he also saw in it a dawn of something far greater.",
    ],
    "Bitis": [
        "Maybe both are true. A machine can now help tell us that something is true.",
        "Understanding why is still our job, at least for now.",
        "So here's my question for you: would you trust an answer that no one can fully explain yet? Tell me why.",
    ],
}
DUYGU = {"Kanca_0": "[mysterious]", "Kanca_2": "[curious]", "Soru_2": "[curious]", "Soru_6": "[suspenseful]", "Olay_2": "[curious]",
         "Olay_5": "[impressed]", "Olay_7": "[amazed]", "Guven_3": "[serious]", "Guven_4": "[suspenseful]", "Guven_7": "[serious]",
         "Eksik_0": "[thoughtful]", "Eksik_4": "[thoughtful]", "Degismeyen_2": "[amused]", "Gelecek_0": "[curious]",
         "Gelecek_5": "[serious]", "Gelecek_8": "[thoughtful]", "Fener_0": "[wistful]", "Bitis_1": "[warmly]", "Bitis_2": "[curious]"}
SESLE = {'Olay_0': 'On November 20, a mathematician named Levent Alpurgay released a proof.', 'Olay_5': 'But listen to how Alpurgay describes the end: Claude far outpaced me near the finish line.', 'Eksik_2': 'On release day, Alpurgay himself called the argument incredibly long, and predicted it would be massively simplified.', 'Fener_0': 'Alpurgay wrote that losing this problem felt like losing a guiding light. But he also saw in it a dawn of something far greater.'}   # okunus: Alpöge (yalniz sese gider)
SAHNE = {
    "Kanca": ("The strange part", "baskı", "onay işareti ve insan", "anlamadan nasıl doğru?"),
    "Soru": ("The question", "baskı", "asallar ve çizgi", "AMA örnek kanıt değil"),
    "Olay": ("What happened", "baskı", "insan ve yapay zekâ", "kim çözdü?"),
    "Guven": ("The check", "negatif", "kod, zincir, denetleyiciler", "nasıl güveniyoruz?"),
    "Eksik": ("What is missing", "baskı", "CHECKED ve WHY", "AMA neden doğru?"),
    "Degismeyen": ("What did not change", "baskı", "kilit ve ödül", "AMA bunlar değişmedi"),
    "Gelecek": ("Three questions", "baskı", "üç soru", "BU YÜZDEN bizim için ne demek?"),
    "Fener": ("An end and a dawn", "negatif", "ışık ve gün doğumu", "son mu, başlangıç mı?"),
    "Bitis": ("Your turn", "baskı", "damga, kitap, soru", "izleyiciye soru"),
}
META = {"baslik": "AI Helped Prove It. Can Humans Understand It?", "notlar": "Kaynaklar: SENARYO.md ve ARASTIRMA.md."}


def asallar(n):
    return [p for p in range(2, n + 1) if all(p % d for d in range(2, int(p ** .5) + 1))]


def soru_isareti(s, x, y, size=90):
    return s.orta("?", x, y, size, "red", KALEM)


def kagit(s, w, h, pos, satir=8, kod=False, tohum=0):
    """Yazı veya kod sayfası simgesi (soyut satırlar)."""
    rng = np.random.default_rng(tohum)
    g = VGroup(s.kutu(w, h, pos))
    for i in range(satir):
        x = pos[0] - w / 2 + .25 + (.25 * rng.integers(0, 4) if kod else 0)
        y = pos[1] + h / 2 - .35 - i * (h - .6) / max(satir - 1, 1)
        son = pos[0] + w / 2 - .25
        g.add(Line(P(x, y), P(x + (son - x) * (rng.uniform(.35, .95) if kod else (.6 if i == satir - 1 else 1)), y),
                   color=s.c["ink"], stroke_width=6, stroke_opacity=.75))
    return g


def cizgi_ve_noktalar(s, x0, ekseni=True, ust=3.35, alt=-2.6, b=.105):
    """Kritik şerit, çizgi ve ilk üç sıfır çifti (yükseklikler ölçekli)."""
    y0 = .35
    serit = s.tram(2.2, 6, lambda x, y: np.full_like(x, .16)).move_to(P(x0, y0))
    cizgi = s.kalemle((x0, alt), (x0 + .02, .3), (x0, ust), w=8)
    nokta = VGroup(*[Dot(P(x0, y0 + i * z * b), radius=.15, color=s.c["ink"]) for z in (14.1347, 21.0220, 25.0109) for i in (1, -1)]).set_z_index(2)
    eksen = Line(P(x0 - 1.65, y0), P(min(x0 + 3.8, 7.2), y0), color=s.c["ink"], stroke_width=3) if ekseni else VGroup()
    return serit, eksen, cizgi, nokta


class Kanca(Gazete):
    def construct(self):
        self.ac("The strange part")
        w, h = .76, .62
        takvim = VGroup(self.kutu(5.9, 4.6, P(-4.2, .85)), Rectangle(width=5.9, height=.95, stroke_width=0).set_fill(self.c["red"], 1).move_to(P(-4.2, 2.67)))
        ay = self.t("NOVEMBER 2026", "bg", 36, weight=BOLD).move_to(P(-4.2, 2.67))
        gunler = VGroup(*[self.orta(str(d), -4.2 + ((d - 1) % 7 - 3) * w, 1.75 - (d - 1) // 7 * h, 26) for d in range(1, 31)])   # 1 Kasım 2026 pazar
        daire, tik = self.daire_tram(4.9, P(3.9, .85)), self.onay(1.5, P(3.9, 1.0), 40)
        alt = self.orta("The Riemann Hypothesis: one of math’s most famous unsolved problems", 0, -2.45, 32)
        self.say(0, [self.gel(takvim, ay, gunler)], [self.gel(daire), self.ciz(tik)], self.gel(alt))

        self.temizle()
        d = self.damga("CORRECT", size=150, aci=.09).move_to(P(0, .7))
        self.say(1, [self.gel(self.tram(14.6, 5.6, lambda x, y: .03 + .3 * np.clip(np.abs(x), 0, 1) ** 2).move_to(P(0, .7)),
                              self.orta("the computer check", 0, -2.65, 38, slant=ITALIC)), self.vur(d)])

        self.temizle()
        self.say(2, self.gel(self.daire_tram(5.1, P(-3.6, .6)), self.onay(1.5, P(-3.6, .8), 40)),
                 [self.gel(self.insan(4.2, P(3.4, -2.5))), self.gel(soru_isareti(self, 5.3, 1.4, 190), self.temsili())])

        self.temizle()
        n1, n2 = self.sol("1", -7.2, 2.35, 120, "red", weight=BOLD), self.sol("2", -7.2, -.75, 120, "red", weight=BOLD)
        s = [("“The Lean-formalized proof", 2.85), ("of the Riemann hypothesis is", 2.15), ("exceedingly likely", 1.45), ("to be correct.”", .8)]
        q = [self.sol(x, -6.05, y, 42, weight=BOLD if i > 1 else NORMAL) for i, (x, y) in enumerate(s)]
        q2 = [self.sol("“No human", -6.05, -.45, 62, weight=BOLD), self.sol("understands it yet.”", -6.05, -1.35, 62, weight=BOLD)]
        x0, x1, y = q2[1].get_left()[0], q2[1].get_right()[0], q2[1].get_bottom()[1] - .08
        alt = self.kalemle((x0, y), (x0 + 1.8, y + .05), (x1 - 1.5, y - .04), (x1 + .1, y + .04))
        self.say(3, self.gel(self.sol("Daniel Litt, mathematician · Nov 22, 2026", -6.05, -2.5, 28, "gray", slant=ITALIC),
                             Line(P(1.85, 3.35), P(1.85, -2.75), color=self.c["ink"], stroke_width=1.5), n1, *q, self.daire_tram(5.1, P(4.75, .75)), self.onay(1.5, P(4.6, 1.3), 40)),
                 [self.gel(n2, *q2, self.insan(2.6, P(5.95, -2.85)), soru_isareti(self, 7.1, -1.25, 80), self.temsili().shift(LEFT * 2.4)),
                  self.ciz(alt)])

        self.temizle()
        self.say(4, self.gel(self.sol("Known.", -7.2, 1.7, 120, weight=BOLD)),
                 [self.gel(self.sol("But not fully\nunderstood?", -7.2, -1.0, 84, "red", weight=BOLD)),
                  self.gel(self.daire_tram(5.8, P(4.5, .4)), self.t("?", "bg", 330, weight=BOLD).move_to(P(4.5, .4)).set_stroke(self.c["ink"], 5))])
        self.end()


class Soru(Gazete):
    def construct(self):
        self.ac("The question")
        bas = self.sol("Prime numbers", -7.2, 2.7, 72, weight=BOLD)
        kare, sayi = [], []
        for n in range(1, 13):
            x, asal = -6.6 + 1.2 * (n - 1), n in (2, 3, 5, 7, 11)
            sayi.append(self.orta(str(n), x, .6, 54, "ink" if asal else "gray", weight=BOLD if asal else NORMAL))
            if asal:
                kare.append(Circle(.52, color=self.c["red"], stroke_width=8).move_to(P(x, .6)))
        self.say(0, self.gel(bas, *sayi), self.ciz(*kare),
                 self.gel(self.sol("Whole numbers greater than 1 that divide", -7.2, -1.35, 44),
                          self.sol("only by 1 and themselves.", -7.2, -2.15, 44, "red", weight=BOLD)))

        self.temizle()
        aralik = [p for p in asallar(130) if p >= 100]                 # 101 103 107 109 113 127
        assert aralik == [101, 103, 107, 109, 113, 127]
        X = lambda n: -7 + (n - 100) * 14 / 30
        eksen = Line(P(-7.2, -.9), P(7.2, -.9), color=self.c["ink"], stroke_width=4)
        tirnak = VGroup(*[Line(P(X(n), -1), P(X(n), -.8), color=self.c["gray"], stroke_width=3) for n in range(100, 131)])
        dik = VGroup(*[Line(P(X(p), -.9), P(X(p), 1.1), color=self.c["ink"], stroke_width=12) for p in aralik])
        ad = [self.orta(str(p), X(p), -1.4, 28, weight=BOLD) for p in aralik]
        yakin = self.kalemle((X(101), 1.35), (X(102), 1.55), (X(103), 1.35), w=7)
        uzak = self.kalemle((X(113), 1.35), (X(118), 1.65), (X(122), 1.65), (X(127), 1.35), w=7)
        self.say(1, self.gel(eksen, tirnak, dik, *ad, self.sol("The primes from 100 to 130", -7.2, -2.5, 34)),
                 [self.ciz(yakin), self.gel(self.sol("close together", -7.1, 2.2, 56, "red", KALEM))],
                 [self.ciz(uzak), self.gel(self.orta("a long gap", X(120), 2.3, 56, "red", KALEM))])

        self.temizle()
        N, sx, sy, ox, oy = 100, .082, .155, -6.5, -2.0                # gerçek veri: pi(x) ve logaritmik integral li(x)
        G = lambda x, y: P(ox + x * sx, oy + y * sy)
        basamak, say = [G(0, 0)], 0
        for p in asallar(N):
            basamak += [G(p, say), G(p, say + 1)]
            say += 1
        assert say == 25
        basamak.append(G(N, say))
        merdiven = VMobject(color=self.c["ink"], stroke_width=6).set_points_as_corners(basamak)
        tahmin = VMobject(color=self.c["red"], stroke_width=6).set_points_smoothly([G(x, float(expi(np.log(x)))) for x in np.linspace(2, N, 60)])
        li = float(expi(np.log(N)))
        ek = VGroup(Line(G(0, 0), G(N + 4, 0), color=self.c["ink"], stroke_width=3), Line(G(0, 0), G(0, 33), color=self.c["ink"], stroke_width=3))
        fark = VGroup(*[Line(G(N, a) + P(.3 + dx, 0), G(N, b) + P(.3 + ex, 0), color=self.c["red"], stroke_width=6)
                        for a, b, dx, ex in [(say, li, 0, 0), (say, say, -.12, .12), (li, li, -.12, .12)]])
        self.say(2, self.gel(ek, self.sol("0", ox - .1, oy - .35, 26), self.orta("100", ox + N * sx, oy - .35, 26)),
                 [self.ciz(merdiven), self.gel(self.sol("actual count: 25", 2.9, 1.1, 38))],
                 [self.ciz(tahmin), self.gel(self.sol("smooth estimate", 2.9, 3.1, 38, "red"))],
                 [self.gel(fark), self.gel(self.sol("how far off?", 3.2, 2.15, 60, "red", KALEM)),
                  self.gel(self.sol("Primes up to 100. The estimate is the logarithmic integral.", ox, -2.85, 26, "gray", slant=ITALIC))])

        self.temizle()
        sinir = lambda u: .2 + 1.15 * np.sqrt(u)                       # temsili: sınır, sayılar büyüdükçe genişler
        f = lambda u: sinir(u) * (.5 * np.sin(31 * u) + .25 * np.sin(83 * u + 1))
        band = self.tram(7.4, 2.8, lambda x, y: np.where(np.abs(y) * 1.4 < sinir(np.clip((x + 1) / 2, 0, 1)), .2, 0)).move_to(P(3.5, .4))
        hata = VMobject(color=self.c["ink"], stroke_width=6).set_points_smoothly([P(-.2 + 7.4 * i / 140, .4 + f(i / 140)) for i in range(141)])
        kenar = [self.kalemle(*[(-.2 + 7.4 * u, .4 + i * sinir(u)) for u in np.linspace(0, 1, 12) ** 2], w=8) for i in (1, -1)]
        self.say(3, self.gel(self.sol("1859", -7.2, 2.2, 150, "red", weight=BOLD), self.sol("Bernhard\nRiemann", -7.2, -.2, 64, weight=BOLD)),
                 [self.gel(band), self.ciz(hata)],
                 [self.ciz(*kenar), self.gel(self.sol("If true: the error stays within tight limits", -.2, -1.75, 30), self.temsili())])

        self.temizle()
        serit, eksen, cizgi, nokta = cizgi_ve_noktalar(self, 3.4)
        ok = [self.kalemle((4.9, 2.7), (4.4, 2.6), (3.62, 2.2), w=5), self.kalemle((3.85, 2.42), (3.6, 2.19), (3.92, 2.1), w=5)]
        self.say(4, [self.gel(serit, eksen), self.gel(nokta)],
                 self.gel(self.sol("Infinitely many", -7.2, 2.6, 78, weight=BOLD), self.sol("special points.", -7.2, 1.55, 78, weight=BOLD)),
                 [self.ciz(cizgi), self.gel(self.sol("One straight line?", -7.2, .3, 78, "red", weight=BOLD)),
                  self.gel(self.sol("Riemann’s idea, 1859: every one of", -7.2, -1.0, 34), self.sol("these points sits on the same line.", -7.2, -1.6, 34),
                           self.orta("the line", 5.9, 2.75, 50, "red", KALEM), *ok, self.temsili())])

        self.temizle()
        serit, _, cizgi, nokta = cizgi_ve_noktalar(self, 6.1, False)
        self.say(5, self.gel(self.sol("More than", -7.2, 2.7, 50), self.sol("12,000,000,000,000", -7.2, 1.3, 84, weight=BOLD),
                             self.sol("points checked by computers", -7.2, .05, 44), serit, cizgi, nokta, self.temsili()),
                 [self.gel(self.sol("All on the line", -7.2, -1.7, 78, "red", weight=BOLD)), self.ciz(self.onay(.6, P(.9, -1.65), 22))])

        self.temizle()
        serit, eksen, cizgi, nokta = cizgi_ve_noktalar(self, 3.4, b=.08)
        sapan = VGroup(DashedVMobject(Circle(.3, color=self.c["red"], stroke_width=7), num_dashes=10)).move_to(P(4.1, 2.95))
        self.say(6, self.gel(serit, eksen, cizgi, nokta, self.sol("Examples", -7.2, 2.2, 92, weight=BOLD),
                             self.sol("are not a proof.", -7.2, .95, 78, weight=BOLD), self.temsili()),
                 [self.ciz(sapan), self.gel(soru_isareti(self, 5.0, 2.75, 100), self.sol("The next one could be\nthe exception.", -7.2, -1.2, 52, "red"),
                                            self.sol("hypothetical", 4.75, 1.65, 44, "red", KALEM))])
        self.end()


class Olay(Gazete):
    def claude(self, pos, w=2.6):
        return VGroup(self.kutu(w, 1.5, pos, "red", 8), self.t("Claude", "red", 48, weight=BOLD).move_to(pos))

    def construct(self):
        self.ac("What happened")
        self.say(0, self.gel(self.sol("November 20", -7.2, 2.5, 64, "red", weight=BOLD)),
                 self.gel(self.sol("Levent", -7.2, .95, 96, weight=BOLD), self.sol("Alpöge", -7.2, -.45, 96, weight=BOLD)),
                 [self.gel(kagit(self, 4.0, 5.2, P(4.6, .45), 14, True, 3)),
                  self.gel(self.sol("releases a proof", -7.2, -2.1, 54), self.temsili("Illustration").shift(LEFT * 5))])

        self.temizle()
        insan = self.insan(3.4, P(-4.1, -1.3))
        self.say(1, self.gel(insan, self.orta("Levent Alpöge", -4.1, -1.9, 44, weight=BOLD), self.orta("mathematician at Anthropic", -4.1, -2.6, 34)),
                 [self.gel(self.orta("+", 0, .4, 150, "red", weight=BOLD)),
                  self.gel(self.claude(P(4.1, .4), 3.6), self.orta("Anthropic’s AI", 4.1, -1.9, 44, weight=BOLD), self.temsili())])

        self.temizle()
        solo = self.orta("SOLO?", 0, 1.1, 210, weight=BOLD)
        self.say(2, self.gel(solo, self.orta("Did the AI solve it alone?", 0, 3.1, 40)),
                 [self.ciz(self.kalemle((-5, .2), (-1, 1.3), (2, .9), (5.1, 2.0), w=24)),
                  self.gel(self.orta("Not according to the accounts we have", 0, -1.9, 50, "red", weight=BOLD))])

        self.temizle()
        x0, x1 = -5.6, 5.6
        yol = VMobject(color=self.c["ink"], stroke_width=7).set_points_smoothly(
            [P(x0 + (x1 - x0) * i / 12, .5 + (1.0 if i % 2 else -1.0) * (0 if i in (0, 12) else 1)) for i in range(13)])
        self.say(3, self.gel(self.orta("Oct 6", x0, -1.6, 40, font=DAKTILO, weight=BOLD), self.orta("Nov 16", x1, -1.6, 40, font=DAKTILO, weight=BOLD),
                             Line(P(x0, -1.1), P(x1, -1.1), color=self.c["ink"], stroke_width=5),
                             Dot(P(x0, -1.1), .14, color=self.c["red"]), Dot(P(x1, -1.1), .14, color=self.c["red"]),
                             self.orta("Alpöge", -6.6, 1.5, 32), self.orta("Claude", -6.6, -.5, 32, "red")),
                 [self.ciz(yol), self.gel(self.orta("About six weeks, back and forth", 0, 2.85, 56, weight=BOLD), self.temsili())])

        self.temizle()
        dugme = VGroup(Ellipse(width=4.4, height=1.9, stroke_width=0).set_fill(self.c["ink"], 1).move_to(P(4.4, -.7)),
                       Ellipse(width=3.4, height=1.4, color=self.c["bg"], stroke_width=5).set_fill(self.c["red"], 1).move_to(P(4.4, -.2)))
        carpi = [self.kalemle((2.4, 1.4), (4.2, -.2), (6.5, -2.0), w=20, renk="ink"), self.kalemle((6.5, 1.4), (4.5, -.2), (2.4, -2.0), w=20, renk="ink")]
        self.say(4, self.gel(dugme, self.sol("He did not just", -7.2, 2.1, 52), self.temsili()),
                 [self.gel(self.sol("“push a button\nand wait”", -7.2, .25, 76, weight=BOLD),
                           self.sol("Bryna Kra, mathematician", -7.2, -2.3, 30, "gray", slant=ITALIC)), self.ciz(*carpi)])

        self.temizle()
        q, k, c = self.alinti("Claude far outpaced me\nnear the finish line.”", "Levent Alpöge, note of November 20, 2026", 76, 1.5, 0)
        dama = VGroup(*[Square(.3, stroke_width=0).set_fill(self.c["ink"], 1).move_to(P(-7.15 + .3 * i, -2.3 - .3 * j))
                        for i in range(49) for j in range(2) if (i + j) % 2])
        self.say(5, self.gel(dama, k), [self.gel(q), self.ciz(c)])

        self.temizle()
        yer = Line(P(-7.2, -1.35), P(7.2, -1.35), color=self.c["ink"], stroke_width=6)
        insan, kutu = self.insan(2.3, P(-3.2, -1.3)), self.claude(P(-5.8, -.5), 2.7)
        hiz = [Line(P(1.0 - i * .2, -.1 - .4 * i), P(2.5, -.1 - .4 * i), color=self.c["red"], stroke_width=7) for i in range(3)]
        self.say(6, self.gel(yer, insan, kutu, self.sol("He guided them to the right setup.", -7.2, 2.85, 50), self.temsili()),
                 [self._hizli(Transform(kutu, self.claude(P(4.4, -.5), 2.7)), 1.6),
                  self.gel(self.sol("Then Claude “began to leave me in awe.”", -7.2, 1.9, 50, "red", weight=BOLD), *hiz,
                           self.sol("Levent Alpöge, November 20", -7.2, -2.3, 30, "gray", slant=ITALIC))])

        self.temizle()
        q, k, c = self.alinti("As a mathematical landmark,\nit really doesn’t get\nbigger than this.”", "Ken Ono, mathematician (Axiom Math, University of Virginia)", 70, 1.1, 2)
        self.say(7, [self.gel(k), self.gel(q)], self.ciz(c))
        self.end()


class Guven(Gazete):
    theme = "negatif"

    def zincir(self, y=.5, kirik=None):
        halka = VGroup()
        for i in range(7):
            e = RoundedRectangle(width=2.25, height=1.15, corner_radius=.55, color=self.c["ink"], stroke_width=14).move_to(P(-5.55 + 1.85 * i, y))
            if i == kirik:
                e = VGroup(Line(e.get_center() + P(-.85, .55), e.get_center() + P(-.15, .55)), Line(e.get_center() + P(-.85, -.55), e.get_center() + P(-.3, -.55)),
                           Line(e.get_center() + P(.35, .75), e.get_center() + P(.95, .45)), Line(e.get_center() + P(.2, -.75), e.get_center() + P(.95, -.5)))
                e.set_stroke(self.c["red"], 14)
            halka.add(e)
        return halka

    def construct(self):
        self.ac("The check")
        sol_, sag = kagit(self, 3.4, 4.2, P(-4.2, .8), 9), kagit(self, 5.2, 4.2, P(3.9, .8), 11, True, 5)
        ok = [self.kalemle((-1.9, .8), (-.9, 1.0), (.8, .8), w=12), self.kalemle((.35, 1.2), (.85, .8), (.35, .4), w=12)]
        self.say(0, [self.gel(sol_, self.orta("Article", -4.2, -2.1, 52, weight=BOLD), self.temsili()),
                     self.ciz(self.kalemle((-6.1, -1.3), (-4.2, .7), (-2.3, 2.9), w=16))],
                 [self.ciz(*ok), self.gel(sag, self.orta("Code", 3.9, -2.1, 52, "red", weight=BOLD))])

        self.temizle()
        rng, doku = np.random.default_rng(2), VGroup()
        for r in range(12):                                            # soyut satır dokusu: gerçek kod değil
            x, y = -7.3 + .35 * rng.integers(0, 5), 3.4 - r * .25
            while x < 7:
                w = min(rng.uniform(.2, 1.5), 7.3 - x)
                doku.add(Line(P(x, y), P(x + w, y), color=self.c["gray"], stroke_width=7, stroke_opacity=.3))
                x += w + .16
        n = self.orta("17,000,000", 0, 1.75, 190, weight=BOLD).set_stroke(self.c["bg"], 14, background=True)
        tam = 14.6
        u = Rectangle(width=tam, height=.5, stroke_width=0).set_fill(self.c["ink"], 1).move_to(P(0, -1.0))
        k = Rectangle(width=tam * 477_124 / 17_374_215, height=.5, stroke_width=0).set_fill(self.c["red"], 1)
        k.move_to(P(-7.3 + k.width / 2, -2.3))
        self.say(1, self.gel(doku, n, self.orta("lines of Lean in the first release, approx.", 0, .1, 34, font=DAKTILO)),
                 self.gel(u, self.sol("Nov 20", -7.3, -.5, 30, font=DAKTILO, weight=BOLD),
                          self.temsili("Bars to scale. Code texture: illustration")),
                 self.gel(k, self.sol("Nov 25", -7.3, -1.8, 30, "red", DAKTILO, weight=BOLD),
                          self.sol("about 477,000 lines, the “readable” version", -6.75, -2.3, 34)))

        self.temizle()
        z = self.zincir()
        tik = [self.onay(.3, P(-5.55 + 1.85 * i, .5), 12) for i in range(7)]
        self.say(2, self.gel(z, self.sol("Every step must follow strict rules.", -7.2, 2.75, 56, weight=BOLD), self.temsili()),
                 [self.ciz(*tik), self.gel(self.sol("A small program checks each one.", -7.2, -1.7, 56, "red", weight=BOLD))])

        self.temizle()
        self.say(3, self.gel(self.sol("Who wrote it?  Does it sound convincing?", -7.2, 2.85, 46), self.sol("The checker doesn’t care.", -7.2, 2.0, 46, "red", weight=BOLD),
                             self.zincir(.2), self.temsili()),
                 [self.gel(VGroup(
                     BackgroundRectangle(self.zincir(.2)[4], color=self.c["bg"], fill_opacity=1, buff=.2), self.zincir(.2, 4)[4],
                     self.zincir(.2)[3], self.zincir(.2)[5])),
                  self.vur(self.damga("REJECTED", size=84, aci=.06).move_to(P(0, -1.85)))])

        self.temizle()
        a = VGroup(self.kutu(6.2, 2.5, P(-4.2, .9)), self.orta("What the code proves", -4.2, 1.5, 38, weight=BOLD), self.orta("Riemann Hypothesis", -4.2, .5, 40, font=DAKTILO).scale(.8))
        b = VGroup(self.kutu(6.2, 2.5, P(4.2, .9)), self.orta("Standard statement", 4.2, 1.5, 38, weight=BOLD),
                   self.orta("Riemann Hypothesis", 4.2, .5, 40, font=DAKTILO).scale(.8))
        self.say(4, self.gel(a, self.sol("The right sentence?", -7.2, 2.95, 46, "red", weight=BOLD)),
                 self.gel(b, self.orta("vetted by experts", 4.2, -.8, 34, slant=ITALIC), self.temsili()),
                 [self.gel(self.orta("=", 0, .9, 110, "red", weight=BOLD)), self.vur(self.damga("MATCH", size=84, aci=.06).move_to(P(0, -1.9)))])

        self.temizle()
        ad = ["Lean’s kernel", "nanoda", "con-leche", "lean4lean"]
        kut = [VGroup(self.kutu(3.3, 2.6, P(-5.55 + 3.7 * i, .5)), self.orta(s, -5.55 + 3.7 * i, 1.25, 34, weight=BOLD)) for i, s in enumerate(ad)]
        tik = [self.onay(.5, P(-5.55 + 3.7 * i, .1), 20) for i in range(4)]
        self.say(5, self.gel(self.sol("A bug in the checker?", -7.2, 2.75, 56, "red", weight=BOLD)),
                 [self.gel(*kut), self.ciz(*tik)],
                 self.gel(self.sol("Several checkers, different programming languages", -7.2, -1.6, 44, weight=BOLD),
                          self.sol("Four of the checks reported by Andrew Sutherland, MIT", -7.2, -2.5, 28, "gray", slant=ITALIC)))

        self.temizle()
        q, k, c = self.alinti("We have full confidence\nthat Alpöge’s proof of the\nRiemann Hypothesis is correct…”",
                              "Lean FRO and the Mathlib Initiative · November 21, 2026", 58, 1.2, 0)
        self.say(6, [self.gel(k), self.gel(q)], self.ciz(c))

        self.temizle()
        self.say(7, self.gel(self.sol("November 20: one group pushes back", -7.2, 2.85, 46, "red", weight=BOLD),
                             self.sol("Association for Human Mathematics, statement received November 20, 2026", -7.2, -2.5, 28, "gray", slant=ITALIC)),
                 self.gel(self.kutu(14.4, 3.9, P(0, .1)), self.sol("At that time, no mathematician could", -6.6, 1.35, 50),
                          self.sol("“confirm with full certainty\nthat the proof is correct.”", -6.6, -.35, 68, weight=BOLD)))

        self.temizle()
        insanlar = [self.insan(2.0, P(-6.2 + 1.5 * i, -2.2)) for i in range(3)]
        makine = VGroup(self.kutu(4.6, 2.0, P(4.6, -1.2), "red", 8), self.t("machine checks", "red", 42, weight=BOLD).move_to(P(4.6, -1.2)))
        ok = [self.kalemle((-2.2, -1.2), (-.5, -1.05), (2.0, -1.2), w=12), self.kalemle((1.5, -.8), (2.05, -1.2), (1.5, -1.6), w=12)]
        self.say(8, self.gel(self.sol("Confidence didn’t depend on someone", -7.2, 2.7, 56, weight=BOLD), self.sol("understanding the whole proof.", -7.2, 1.8, 56, weight=BOLD)),
                 [self.gel(*insanlar, makine, self.temsili()), self.ciz(*ok), self.gel(self.orta("set up and review", -.2, -.45, 44, "ink", KALEM))])
        self.end()


class Eksik(Gazete):
    def construct(self):
        self.ac("What is missing")
        self.say(0, [self.gel(self.orta("CHECKED", -3.75, 2.1, 84, weight=BOLD)), self.ciz(self.onay(1.1, P(-3.75, -.6), 36))],
                 [self.gel(Line(P(0, 3.3), P(0, -2.7), color=self.c["ink"], stroke_width=3), self.orta("WHY", 3.75, 2.1, 84, weight=BOLD)),
                  self.gel(self.orta("?", 3.75, -.7, 230, "red", weight=BOLD))])

        self.temizle()
        yigin = VGroup(*[self.kutu(4.6, .26, P(4.5 + .12 * np.sin(i * 2.3), -2.45 + .29 * i), kalinlik=3) for i in range(18)])
        self.say(1, [self.gel(yigin, self.temsili().shift(LEFT * 5.2)),
                     self.gel(self.sol("Long written accounts", -7.2, 2.65, 60, weight=BOLD), self.sol("some made with AI help", -7.2, 1.8, 42))],
                 self.gel(self.sol("Independently verified:", -7.2, .2, 46), self.sol("none found", -7.2, -.8, 84, "red", weight=BOLD),
                          self.sol("as of November 30, 2026", -7.2, -1.9, 34, slant=ITALIC)))

        self.temizle()
        uzun = Rectangle(width=14.4, height=.7, stroke_width=0).set_fill(self.c["ink"], 1).move_to(P(0, 1.35))
        kisa = DashedVMobject(Rectangle(width=2.6, height=.7, color=self.c["red"], stroke_width=7), num_dashes=24).move_to(P(-5.9, -1.35))
        self.say(2, self.gel(uzun, self.sol("“incredibly long”", -7.2, 2.6, 64, weight=BOLD),
                             self.sol("Levent Alpöge, November 20", -7.2, -2.45, 30, "gray", slant=ITALIC)),
                 [self.ciz(kisa), self.gel(self.sol("his prediction:", -7.2, .35, 40), self.sol("“massively simplified”", -4.2, -1.35, 64, "red", weight=BOLD),
                                           self.temsili("Illustration, not to scale"))])

        self.temizle()
        bas = VGroup(*[Rectangle(width=1.3, height=.62 * (i + 1), stroke_width=0).set_fill(self.c["ink"], 1) for i in range(5)])
        for i, b in enumerate(bas):
            b.move_to(P(1.4 + 1.3 * i, -2.6 + .31 * (i + 1)))
        self.say(3, self.gel(bas, self.insan(1.7, P(1.4, -1.92)), self.temsili().shift(LEFT * 7.2)),
                 self.gel(self.sol("“…in my view of my path", -7.2, 2.7, 50), self.sol("I have just taken a step.”", -7.2, 1.85, 60, weight=BOLD),
                          self.sol("Levent Alpöge, November 20", -7.2, 1.0, 30, "gray", slant=ITALIC)),
                 self.gel(self.sol("Next: understand it.", -7.2, -.4, 50, "red", weight=BOLD), self.sol("Write it properly.", -7.2, -1.25, 50, "red", weight=BOLD)))

        self.temizle()
        ok = [self.kalemle((-2.6, 0), (-1.6, .25), (-.3, 0), w=16), self.kalemle((-.9, .55), (-.25, 0), (-.9, -.55), w=16)]
        self.say(4, self.gel(self.orta("The hardest part may be shifting", 0, 2.75, 46)),
                 [self.gel(self.orta("FIND", -4.9, 0, 96, "gray", weight=BOLD)), self.ciz(*ok),
                  self.gel(self.tram(7.0, 4.0, lambda x, y: .12 + .2 * (1 + x) / 2, "red").move_to(P(3.75, 0)),
                           self.orta("UNDERSTAND", 3.75, 0, 62, weight=BOLD).set_stroke(self.c["bg"], 12, background=True))])
        self.end()


class Degismeyen(Gazete):
    def kilit(self, pos, b=1.0):
        g = VGroup(Arc(1.0, 0, PI, color=self.c["ink"], stroke_width=34).move_to(P(0, 1.45)),
                   Line(P(-1, .95), P(-1, .3), color=self.c["ink"], stroke_width=34), Line(P(1, .95), P(1, .3), color=self.c["ink"], stroke_width=34),
                   RoundedRectangle(width=3.3, height=2.5, corner_radius=.25, stroke_width=0).set_fill(self.c["ink"], 1).move_to(P(0, -.9)),
                   Circle(.3, stroke_width=0).set_fill(self.c["bg"], 1).move_to(P(0, -.65)),
                   Rectangle(width=.24, height=.8, stroke_width=0).set_fill(self.c["bg"], 1).move_to(P(0, -1.15)))
        return g.scale(b).move_to(pos)

    def construct(self):
        self.ac("What did not change")
        self.say(0, self.gel(self.daire_tram(5.6, P(4.5, .35), .1, "red"), self.kilit(P(4.5, .4)), self.sol("Does it break\nencryption?", -7.2, 2.0, 72, weight=BOLD), self.temsili()),
                 [self.gel(self.sol("“nothing much”", -7.2, -.7, 80, "red", weight=BOLD)),
                  self.gel(self.sol("Scientific American, on what it means for encryption", -7.2, -2.1, 28, "gray", slant=ITALIC))])

        self.temizle()
        assert 9967 * 9973 == 99400891 and {9967, 9973} <= set(asallar(9973))
        ok = [self.kalemle((-1.2, 1.2), (-.2, 1.35), (1.2, 1.2), w=12), self.kalemle((.7, 1.6), (1.25, 1.2), (.7, .8), w=12)]
        self.say(1, self.gel(self.sol("RSA", -7.2, 2.95, 50, "red", weight=BOLD), self.sol("99,400,891", -7.2, 1.2, 76, weight=BOLD),
                             self.sol("a tiny example; real ones are huge", -7.2, .15, 30, "gray", slant=ITALIC)),
                 [self.ciz(*ok), self.gel(self.orta("?  ×  ?", 4.4, 1.25, 110, weight=BOLD), self.orta("which two primes?", 4.4, .15, 34))],
                 self.gel(self.sol("This result doesn’t give a way to break it.", -7.2, -1.5, 52, "red", weight=BOLD),
                          self.sol("As explained by Scientific American", -7.2, -2.45, 28, "gray", slant=ITALIC)))

        self.temizle()
        self.say(2, self.gel(self.orta("$1,000,000", 0, 1.5, 180, weight=BOLD)), self.vur(self.damga("NOT YET", size=92, aci=.07).move_to(P(0, -1.6))))

        self.temizle()
        kosul = ["Published in a qualifying outlet", "At least two years since publication", "General acceptance by mathematicians"]
        sat = [[Square(.8, color=self.c["red"], stroke_width=8).move_to(P(-6.7, 1.45 - 1.4 * i)), self.sol(k, -5.8, 1.45 - 1.4 * i, 52, weight=BOLD)]
               for i, k in enumerate(kosul)]
        self.say(3, self.gel(self.sol("Before the Clay Institute will even consider it:", -7.2, 2.9, 42)), *[self.gel(*s) for s in sat],
                 self.gel(self.sol("Clay Mathematics Institute, prize rules", -7.2, -2.65, 28, "gray", slant=ITALIC)))
        self.end()


class Gelecek(Gazete):
    def no(self, n, s):
        return self.sol(str(n), -7.2, 2.6, 110, "red", weight=BOLD), self.sol(s, -6.1, 2.6, 50, weight=BOLD)

    def construct(self):
        self.ac("Three questions")
        uc = [self.gel(self.orta(str(i + 1), -4.8 + 4.8 * i, .5, 230, "red", weight=BOLD), self.orta(s, -4.8 + 4.8 * i, -1.9, 46, weight=BOLD))
              for i, s in enumerate(["Other fields?", "Trust?", "Who gets to?"])]
        self.say(0, self.gel(self.orta("What could this mean for the rest of us?", 0, 2.9, 46)), uc)

        self.temizle()
        self.say(1, self.gel(*self.no(1, "Does this speed carry over?")),
                 [self.gel(self.kutu(6.6, 3.6, P(-3.8, -.4)), self.orta("Math: here, a computer", -3.8, .85, 36, weight=BOLD),
                           self.orta("could check the answer", -3.8, .3, 36, weight=BOLD)), self.ciz(self.onay(.75, P(-3.8, -1.1), 26))],
                 self.gel(self.kutu(6.6, 3.6, P(3.8, -.4)), self.orta("Other fields", 3.8, .6, 40, weight=BOLD), self.orta("?", 3.8, -1.1, 130, "red", weight=BOLD)))

        self.temizle()
        hap = VGroup(RoundedRectangle(width=3.4, height=1.4, corner_radius=.7, stroke_width=0).set_fill(self.c["ink"], 1),
                     Rectangle(width=.12, height=1.4, stroke_width=0).set_fill(self.c["bg"], 1)).rotate(.5).move_to(P(-5.0, 1.1))
        kod = VGroup(self.kutu(4.2, 1.5, P(1.6, 1.2)), self.orta("proof checker", 1.6, 1.2, 38, font=DAKTILO, weight=BOLD).scale(.85))
        carpi = [self.kalemle((4.5, 2.1), (5.4, 1.2), (6.3, .3), w=20), self.kalemle((6.3, 2.1), (5.4, 1.2), (4.5, .3), w=20)]
        self.say(2, [self.gel(hap, kod, self.orta("A new medicine", -5.0, 2.9, 38, weight=BOLD), self.temsili()), self.ciz(*carpi)],
                 self.gel(*[self.insan(1.9, P(-6.6 + 1.25 * i, -2.5)) for i in range(5)],
                          self.sol("Normally has to be", .1, -1.2, 50, "red", weight=BOLD), self.sol("tested in people", .1, -2.0, 50, "red", weight=BOLD)))

        self.temizle()
        q, k, c = self.alinti("…it’s not at all obvious that\nwhatever Alpöge did has\nthe generality many people\nare hoping for.”",
                              "Gary Marcus, cognitive scientist, on open-ended problems (Science News)", 58, 1.2, 0)
        self.say(3, [self.gel(k), self.gel(q)], self.ciz(c))

        self.temizle()
        self.say(4, self.gel(*self.no(2, "Can we rely on answers we can’t follow?")),
                 [self.gel(self.kutu(6.6, 3.4, P(-3.8, -.3)), self.orta("Checked code", -3.8, .8, 40, weight=BOLD)), self.ciz(self.onay(.75, P(-3.8, -.9), 26))],
                 self.gel(self.kutu(6.6, 3.4, P(3.8, -.3)), self.orta("Ordinary chatbot reply", 3.8, .8, 40, weight=BOLD),
                          self.orta("not checked", 3.8, -.5, 54, "red", weight=BOLD), self.orta("like this", 3.8, -1.3, 54, "red", weight=BOLD)))

        self.temizle()
        q, k, c = self.alinti("People may over-rely\non AI outputs, even when\nthey are wrong”", "International AI Safety Report 2026", 72, 1.1, 2)
        self.say(5, [self.gel(k), self.gel(q)], self.ciz(c))

        self.temizle()
        aci = TAU * .71
        r, m = 2.25, P(4.7, -.55)
        dilim = Sector(radius=r, start_angle=PI / 2 - aci, angle=aci, stroke_width=0).set_fill(self.c["red"], 1).move_arc_center_to(m)
        cember = Circle(r, color=self.c["ink"], stroke_width=6).move_to(m)
        self.say(6, self.gel(*self.no(3, "Who gets to do this?")),
                 self.gel(self.daire_tram(2 * r, m), dilim, cember, self.t("71%", "bg", 76, weight=BOLD).move_to(m + P(.35, -.6)),
                          self.sol("of the world’s AI computing power", -7.2, .05, 40, weight=BOLD), self.sol("Five companies: about 71%", -7.2, .9, 50, "red", weight=BOLD),
                          self.sol("Amazon, Google, Meta, Microsoft, Oracle", -7.2, -1.0, 34),
                          self.sol("Estimate by Epoch AI, end of 2025 (Q4)", -7.2, -2.3, 28, "gray", slant=ITALIC)))

        self.temizle()
        asagi = [self.kalemle((-3.8, .9), (-3.75, 0), (-3.8, -.75), w=16), self.kalemle((-4.35, -.2), (-3.8, -.8), (-3.25, -.2), w=16)]
        self.say(7, self.gel(self.sol("And people? The evidence is mixed.", -7.2, 2.85, 50, "red", weight=BOLD),
                             self.sol("International AI Safety Report 2026", -7.2, -2.85, 28, "gray", slant=ITALIC)),
                 [self.gel(self.kutu(6.8, 4.3, P(-3.8, -.1)), self.orta("Some studies", -3.8, 1.55, 40, weight=BOLD),
                           self.orta("early-career workers,", -3.8, -1.25, 32), self.orta("most exposed occupations", -3.8, -1.75, 32)), self.ciz(*asagi)],
                 self.gel(self.kutu(6.8, 4.3, P(3.8, -.1)), self.orta("Other studies", 3.8, 1.55, 40, weight=BOLD), self.orta("no evidence of a link", 3.8, .1, 46, weight=BOLD),
                          self.orta("an occupation’s AI exposure", 3.8, -1.25, 32), self.orta("and its employment", 3.8, -1.75, 32)))

        self.temizle()
        uzman = self.insan(3.9, P(5.2, -2.2), "gray")
        ok = [self.kalemle((1.9, -1.4), (2.8, -1.1), (3.9, -1.0), w=10), self.kalemle((3.4, -.6), (3.95, -1.0), (3.4, -1.4), w=10)]
        self.say(8, self.gel(self.sol("Less of the", -7.2, 2.6, 58, weight=BOLD), self.sol("hard work…", -7.2, 1.7, 58, weight=BOLD), self.insan(1.8, P(1.0, -2.2)),
                             self.orta("beginner", 1.0, -2.65, 30), self.temsili().shift(LEFT * 12.4)),
                 [self.ciz(*ok), self.gel(uzman, self.sol("how will tomorrow’s", -7.2, .2, 50, "red", weight=BOLD), self.sol("experts learn?", -7.2, -.6, 50, "red", weight=BOLD),
                                                        self.orta("expert?", 5.2, -2.65, 30), soru_isareti(self, 6.5, 1.3, 120))])
        self.end()


class Fener(Gazete):
    theme = "negatif"

    def construct(self):
        self.ac("An end and a dawn")
        m = P(-4.9, .6)
        isik = self.daire_tram(3.4, m, .05)
        fener = VGroup(Circle(.5, stroke_width=0).set_fill(self.c["ink"], 1).move_to(m))
        ufuk = Line(P(-7.3, -1.9), P(7.3, -1.9), color=self.c["ink"], stroke_width=5)
        gunes = self.tram(7.0, 3.5, lambda x, y: np.where(np.hypot(x, (y + 1) / 2) < .97, .75 - .5 * (y + 1) / 2, 0), "red").move_to(P(3.4, -.13))
        self.say(0, self.gel(ufuk, isik, fener, self.sol("“a loss of a principal", -2.6, 2.85, 46), self.sol("guiding light”", -2.6, 2.1, 46, weight=BOLD),
                             self.sol("Levent Alpöge, November 20", -7.2, -2.9, 28, "gray", slant=ITALIC), self.temsili()),
                 [FadeOut(isik), fener.animate.set_fill(self.c["gray"], .35), self.gel(gunes),
                  self.gel(self.sol("“one dawn across science of something far greater”", -7.2, -2.35, 44, "red", weight=BOLD))])
        self.end()


class Bitis(Gazete):
    def construct(self):
        self.ac("Your turn")
        self.say(0, self.gel(self.orta("Maybe both are true.", 0, 2.8, 52)),
                 [self.gel(self.orta("A machine can now help tell us that something is true.", 0, -2.35, 42)),
                  self.vur(self.damga("CORRECT", size=130, aci=.09).move_to(P(0, .4)))])

        self.temizle()
        m = P(4.0, -.9)
        kitap = VGroup(*[Polygon(m, m + P(s * 2.6, .45), m + P(s * 2.6, -1.0), m + P(0, -1.45), color=self.c["ink"], stroke_width=7).set_fill(self.c["bg"], 1)
                         for s in (-1, 1)],
                       *[Line(m + P(s * .35, -.18 - .28 * i), m + P(s * 2.25, .14 - .28 * i), color=self.c["ink"], stroke_width=5) for s in (-1, 1) for i in range(3)])
        self.say(1, self.gel(self.daire_tram(5.4, P(4.0, .5), .05), self.insan(3.4, P(4.0, -1.6)), kitap, self.temsili().shift(LEFT * 7.2)),
                 self.gel(self.sol("Understanding", -7.2, 1.8, 84, weight=BOLD), self.sol("why", -7.2, .35, 110, "red", weight=BOLD),
                          self.sol("is still our job,", -7.2, -1.1, 54), self.sol("at least for now.", -7.2, -1.9, 54)))

        self.temizle()
        self.say(2, self.gel(self.sol("Would you trust an answer", -7.2, 2.5, 68, weight=BOLD), self.sol("no one can fully explain yet?", -7.2, 1.45, 68, weight=BOLD)),
                 [self.gel(self.sol("Tell me why.", -7.2, -.6, 100, "red", KALEM)), self.ciz(self.kalemle((-7.2, -1.6), (-4.8, -1.45), (-1.3, -1.6), w=10))],
                 extra=1.5)
        self.end()
