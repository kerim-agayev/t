"""Video 2: The Planes That Never Came Back. Kaynaklar ARASTIRMA.md. Tarz: ../marj.py + kenar boşluğunda kanıt defteri.
(kanal_2/ içinde) .venv/Scripts/python stills.py 002-planes   -> video üretmeden her cümlenin karesi"""
from manim import *

from marj import NOT_X, Marj
from tahta import P

TEXT = {
    "Hook": [
        "This plane just made it home. Each red dot is a hole. I made up the dots, to give you a puzzle.",
        "You may armor only one area. A, the wings. B, the body. C, the engines.",
        "Armor is heavy, so you get just one. Choose now, and remember your letter.",
        "You may know the famous answer. But what's real, what was added, and can a picture even answer it?",
    ],
    "Story": [
        "Here's how it's often told. It's World War Two, and planes come home full of holes.",
        "Officers want armor where the holes are. Then Abraham Wald, a mathematician, speaks up.",
        "Put it where the holes aren't, he says. Planes hit there are the ones you never see.",
        "In some versions, extra engine armor appears from then on.",
        "So let's open the file.",
    ],
    "Papers": [
        "The man was real. Wald left Austria in 1938, and during the war worked in a statistics group at Columbia.",
        "In 1943, he wrote memos on judging how vulnerable planes are, from the damage on survivors.",
        "A US naval research center reprinted all eight memos in 1980.",
        "Inside: equations, tables, examples. No meeting with officers, no famous reply, no picture of a plane.",
        "The famous red-dot plane is modern. Cameron Moll says he drew an early version around 2005, with fictitious dots.",
    ],
    "Witness": [
        "So was it all invented? No.",
        "W. Allen Wallis, who had led Wald's research group, looked back in 1980.",
        "The military, he wrote, was inclined to protect the parts showing the most hits on returning planes.",
        "Wald, he added, assumed on good evidence that combat hits were spread evenly over the planes.",
        "A memory from decades later, but from someone close to the work.",
        "So what did Wald actually do?",
    ],
    "Method": [
        "One memo works an example Wald calls hypothetical: practice numbers, not war records.",
        "400 planes fly out. 359 come back, so 41 are lost.",
        "The returning planes carry 202 hits. Engines make up about 27 percent of the area facing enemy fire.",
        "If shots land by size, and engine hits are nothing special, engines should show about 54.",
        "They show 39.",
        "From the returning planes' hit counts, plus the 41 lost, he finds a plane survives a hit about 85 percent of the time.",
        "Scale that by the shortfall, 39 instead of 54, and surviving an engine hit drops to about 61 percent.",
        "For a fuselage hit, his figure is about 95. A number, not just a gap.",
        "The sum assumes untouched planes always return, and earlier hits don't change the risk of the next one.",
        "A later memo, on other practice data, says vulnerability findings can guide where armor goes.",
    ],
    "Worlds": [
        "Now the catch. Suppose the returning planes have clean engines.",
        "Maybe an engine hit is so deadly that no plane hit there gets home.",
        "Or maybe nothing ever hits the engines at all.",
        "Wald wrote that returning planes alone cannot give you both where hits land and how deadly they are.",
        "So for each part, he took it as known where shots land: from how guns spread fire, or from dummy bullets.",
        "My own toy model: 12 planes, each hit once.",
        "Shots spread evenly: four hit the wings, four the body, and four the engines.",
        "Now take away the ones that fall: three with engine hits, and one with a body hit.",
        "The eight that return show four wing holes, three body holes, and one engine hole.",
        "Now bring back the four that never came home. Three were hit in the engines.",
    ],
    "Saved": [
        "So did the armor go on, and save planes in that war? Slow down here.",
        "In 1984, Marc Mangel and Francisco Samaniego wrote that Wald's work was used in World War Two.",
        "In the same journal issue, answering people who asked, they were more careful.",
        "We do not know whether it was used then, they wrote, though it was produced early enough to be available.",
        "They did report a later use: in Vietnam, a study using his methods led to changes that helped the A-4 survive.",
    ],
    "Sea": [
        "The trap is far older than planes. Over two thousand years ago, Cicero told of a man called Diagoras.",
        "A friend points to pictures from people who made vows in storms and got home safe. Surely the gods care?",
        "Yes, says Diagoras, because there are no pictures anywhere of those who were wrecked and drowned.",
    ],
    "Funds": [
        "Money hides it too. One study followed 2,071 diversified American stock funds from 1962 to 1995.",
        "By the end, 725 were gone, mostly merged or shut down.",
        "The vanished funds had done worse than the survivors, by about 4 percentage points a year.",
        "Judge by survivors alone, over more than 15 years, and yearly results look too good, by about 1 percentage point.",
    ],
    "Cats": [
        "Now you decide. In 1987, two vets reported on 132 cats brought to a New York hospital after high falls.",
        "Injuries rose with height up to about seven floors. Above that, they stopped rising, and fractures got rarer.",
        "A: after falling a while, cats relax and spread out. B: the worst cases never reached the vet. Pick one.",
        "The vets suggested A, and called it speculation. Later critics suggested B.",
        "A doctor there disputed B. This study can't settle it: cats never brought in aren't in it.",
        "And a 2004 study of 119 cats found more severe injuries in falls from seven floors or higher.",
    ],
    "Close": [
        "Back to your letter. C is the famous answer, and in Wald's practice numbers, engines were most vulnerable too.",
        "But I left out a fourth answer: I can't tell yet. How many never came back? Where do shots land?",
        "From my invented dots alone, none of your letters can be proven right.",
        "So keep this: before you trust what you see, ask who never made it into the picture.",
        "Which letter did you pick, and what would you ask now? Tell me below.",
        "Next time: three doors, one car. You pick, and a host who knows where it is always opens another, empty door. Switch?",
    ],
}

# sese giden duygu etiketleri (altyazıda görünmez)
DUYGU = {
    "Hook_0": "[playfully]", "Hook_2": "[warmly]", "Hook_3": "[mysterious]",
    "Story_0": "[dramatic]", "Story_3": "[warmly]", "Story_4": "[mysterious]",
    "Papers_3": "[surprised]",
    "Witness_0": "[curious]", "Witness_2": "[serious]", "Witness_5": "[curious]",
    "Method_4": "[surprised]", "Method_6": "[impressed]", "Method_8": "[thoughtful]",
    "Worlds_0": "[serious]", "Worlds_3": "[thoughtful]", "Worlds_5": "[curious]", "Worlds_9": "[awe]",
    "Saved_0": "[thoughtful]", "Saved_3": "[serious]",
    "Sea_0": "[curious]", "Sea_2": "[amused]",
    "Funds_2": "[serious]",
    "Cats_0": "[playfully]", "Cats_3": "[curious]",
    "Close_1": "[mysterious]", "Close_3": "[thoughtful]", "Close_4": "[warmly]", "Close_5": "[excited]",
}

# yalnız sese giden yazılış (altyazı TEXT'ten gelir): yıl rakamla yazılınca ses Almancaya kayıyordu
SESLE = {
    "Papers_0": "The man was real. Wald left Austria in nineteen thirty-eight, and during the war worked in a statistics group at Columbia.",
}

# sahne -> (bölüm adı, tahta, ekranda, soru / bağ)
SAHNE = {
    "Hook": ("Where would you add armor?", "defter", "uçak eskizi, A/B/C, kenar notu, geri sayım, üç soru", "açar: harfin doğru mu? hikâye gerçek mi?"),
    "Story": ("The story as told", "defter", "uçaklar, subaylar, Wald balonu ('as retold')", "bu yüzden: dosyayı açalım"),
    "Papers": ("What the memos show", "defter", "1943 notu; olmayanlar listesi; modern kırmızı nokta eskizi", "ama: hepsi uydurma mı?"),
    "Witness": ("One witness", "defter", "Wallis alıntısı; eşit dağılmış isabet", "bu yüzden: Wald ne yaptı?"),
    "Method": ("Wald's worked example", "defter", "400/359; alan ve delik payı; 54'e 39; 0,85 -> 0,61", "ama: yalnız dönenlerden bu bilinir mi?"),
    "Worlds": ("The planes you cannot see", "defter", "iki dünya; 12 uçaklık oyuncak model; hayaletler (zirve)", "kapanır: boş motorların sırrı; ama: zırh takıldı mı?"),
    "Saved": ("Did it save planes?", "defter", "1984 makalesi ile aynı yazarların yanıtı; A-4", "kapanır: efsanenin sonu; bu yüzden: tuzak nerede daha var?"),
    "Sea": ("An old answer from the sea", "defter", "adak resimleri ve boş çerçeveler", "ve para?"),
    "Funds": ("Funds that vanished", "defter", "100 noktada 35'i silinir; 4 ve 1 puan", "bu yüzden: bir de sen karar ver"),
    "Cats": ("Falling cats", "defter", "bina, A/B seçimi, geri sayım, 'can't tell', 2004 çalışması", "açık bırakılır: veri çözemiyor"),
    "Close": ("Your letter", "defter", "ilk uçak; D seçeneği; ana cümle; üç kapı", "kapanır: harfin; köprü: video 3"),
}

META = {
    "baslik": "The Planes That Never Came Back",
    "notlar": """Omurga: **G (Gerçek mi?)**: izleyici seçer → meşhur anlatı → çatlak (notlarda sahne ve resim yok) → tanık → Wald'ın gerçek hesabı → yalnız dönenler yetmez → zirve: dönmeyen uçaklar → zırh takıldı mı (bilinmiyor) → günlük hayat (deniz, fonlar, kediler) → izleyicinin harfi.

**Kanca taslakları (3):**
1. **(seçildi)** "This plane just made it home. Each red dot is a hole... You may armor only one area." Neden: ilk saniyede görüntü, izleyici hemen seçiyor (video 1 köprüsünün cevabı), merak boşluğu ardından açılıyor, uydurma anlatı sahnesi gerektirmiyor.
2. "The most famous picture of this story was drawn about sixty years after the events." Güçlü ama seçimi geciktiriyor ve cevabı erken veriyor.
3. "Officers want armor where the holes are. A mathematician says no." Meşhur sahneyi en başta gerçekmiş gibi kurar; dürüstlük için elendi.

**Döngü defteri:** harfim doğru mu? (Hook → Close) · hikâye gerçek mi? (Hook → Papers, Witness, Saved) · Wald ne yaptı? (Witness → Method) · boş motor ne demek? (Worlds → hayaletler) · zırh savaşta kullanıldı mı? (Method sonu / Saved: bilinmiyor) · kediler (Cats: açık olduğu söylenerek kapanır) · sonraki video: üç kapı.

**Bağlar:** seç → ama hikâye kâğıtta ne kadar var? → bu yüzden dosya → ama tamamen uydurma da değil (tanık) → bu yüzden hesap → ama yalnız dönenler yetmez → bu yüzden ikinci bilgi ve dönmeyenler → ama savaşta işe yaradı mı? → tuzak eski ve her yerde → bu yüzden harfine dön.
**Denetim:** zirve 'dönmeyen uçaklar' (yaklaşık %60), yeniden kanca 'catch'; somut önce, "survivorship bias" terimi videoda bilerek yok (başlık etiketinde var); süs olarak Wald'ın ölümü, Luftwaffe el kitabı, Berger yorumu atıldı.

ABT: Wald'ın uçak hikâyesi gerçek bir soruna dayanıyor **ve** harika anlatılıyor, **ama** meşhur sahne ve çizim notlarda yok, savaşta kullanılıp kullanılmadığı da belirsiz, **bu yüzden** gördüğün veriye güvenmeden önce resme hiç giremeyenleri sormak gerekiyor.""",
}

# uçak içi koordinatlar (ölçek 1): delik yerleri
KANAT = [(-2.75, .32), (-2.35, .12), (-2.05, .5), (-1.95, .12), (1.95, .55), (2.25, .22), (2.7, .28), (.62, .2), (-.68, .55), (2.0, .0)]
GOVDE = [(.05, 1.45), (-.12, .95), (.14, .45), (-.08, -.15), (.1, -.7), (-.1, -1.15), (.08, -1.55)]
KUYRUK = [(-.7, -1.78), (.85, -1.8)]
MOTOR = [(1.25, 1.0)]
HEPSI = KANAT + GOVDE + KUYRUK + MOTOR


class Sahne(Marj):
    # ---- uçak ----
    def ucak(self, o, s=1.0, kalin=5, renk="ink", dolgu=1.0):
        """Yukarıdan iki motorlu uçak eskizi; o = merkez, genişlik 6.4*s, boy yaklaşık 4.4*s."""
        c = self.c[renk]

        def sekil(pts):
            g = Polygon(*[P(*q) for q in pts], color=c, stroke_width=kalin)
            return g.set_fill(self.c["card"], dolgu)

        kanat = sekil([(-3.2, .05), (-3.15, .45), (-.35, .95), (.35, .95), (3.15, .45), (3.2, .05), (.35, -.2), (-.35, -.2)])
        kuyruk = sekil([(-1.2, -1.95), (-1.15, -1.65), (-.2, -1.35), (.2, -1.35), (1.15, -1.65), (1.2, -1.95), (0, -1.9)])
        govde = sekil([(0, 2.2), (.24, 2.0), (.34, 1.5), (.34, -.4), (.14, -2.05), (0, -2.2), (-.14, -2.05), (-.34, -.4),
                       (-.34, 1.5), (-.24, 2.0)])
        motorlar, pervane = VGroup(), VGroup()
        for x in (-1.25, 1.25):
            motorlar.add(sekil([(x - .17, 1.45), (x + .17, 1.45), (x + .27, 1.2), (x + .25, .6), (x + .12, .3), (x - .12, .3),
                                (x - .25, .6), (x - .27, 1.2)]))
            pervane.add(Line(P(x - .52, 1.55), P(x + .52, 1.55), color=c, stroke_width=kalin))
        return VGroup(kanat, kuyruk, govde, motorlar, pervane).scale(s, about_point=ORIGIN).shift(o)

    def delikler(self, o, yerler, s=1.0, r=.1, renk="red"):
        return VGroup(*[Dot(o + s * P(x, y), radius=r, color=self.c[renk]) for x, y in yerler]).set_z_index(3)

    # ---- kenar boşluğu: izleyicinin notu + kanıt defteri ----
    KAYIT = [("Wald's memos", "ON PAPER", "teal"), ("officer scene", "NOT IN MEMOS", "red"), ("red-dot plane", "MODERN", "orange"),
             ("military leaned", "RECALLED", "teal"), ("used in WW2?", "UNKNOWN", "orange")]

    def notum(self):
        return self.kenar_notu(["my armor:", "____"], 2.85)

    def damga(self, k):
        ad, hukum, renk = self.KAYIT[k]
        y = 1.55 - 1.12 * k
        a = self.t(ad, 28, "ink", P(NOT_X + .05, y + .22))
        b = self.t(hukum, 36, renk, P(NOT_X + .05, y - .23))
        if b.width > 2.05:
            b.scale_to_fit_width(2.05)
        cizgi = self.kart(2.3, .98, P(NOT_X + .05, y), renk, 4)
        return VGroup(cizgi, a, b).rotate(.025 if k % 2 else -.025, about_point=P(NOT_X + .05, y))

    def kenar(self, n):
        """Sahne başında kenar boşluğunu önceki sahnedeki haliyle koyar (geçişte silinmez)."""
        self.kalici = [self.notum()] + [self.damga(k) for k in range(n)]
        self.add(*self.kalici)

    def kaydet(self, k):
        d = self.damga(k)
        self.kalici.append(d)
        return FadeIn(d, scale=1.35)

    def end(self):
        kalsin = [self.zemin, self.kalem, *getattr(self, "kalici", [])]
        self.play(*[FadeOut(m) for m in self.mobjects if all(m is not k for k in kalsin)], run_time=.6)

    # ---- küçük öğeler ----
    def etiket(self, s, pos, renk="gray", size=32):
        return self.t(s, size, renk, pos)

    def kutu_yazi(self, satirlar, w, h, pos, renk="ink", size=46, kalin=5, ara=.22):
        yazi = VGroup(*[self.t(s, size, renk) for s in satirlar]).arrange(DOWN, buff=ara).move_to(pos)
        return VGroup(self.kart(w, h, pos, renk, kalin), yazi)

    def carpi(self, o, r=.28, renk="red", w=11):
        return VGroup(self.cizgi(o + P(-r, -r), o + P(r, r), renk, w, 0), self.cizgi(o + P(-r, r), o + P(r, -r), renk, w, 0))


class Hook(Sahne):
    def construct(self):
        self.kalici = []
        o = P(-1.15, .25)
        u = self.ucak(o)
        d = self.delikler(o, HEPSI)
        eskiz = self.etiket("sketch: holes I made up", P(-1.15, -2.75))
        self.say(0, self.ciz(u), [FadeIn(d, lag_ratio=.15), FadeIn(eskiz)])

        def secenek(harf, ad, y, hedef, cikis):
            kart = self.kart(3.6, 1.15, P(5.35, y), "teal", 6)
            yazi = VGroup(self.t(harf, 72, "orange", P(4.15, y)), self.t(ad, 52, "ink", P(5.75, y)))
            ip = DashedLine(P(*cikis), o + P(*hedef), color=self.c["teal"], stroke_width=6, dash_length=.16).set_z_index(2)
            halka = self.halka(.4, o + P(*hedef), "teal", 6).set_z_index(4)
            return VGroup(kart, yazi, ip, halka)

        a = secenek("A", "wings", 2.2, (2.45, .3), (3.5, 2.0))
        b = secenek("B", "body", -.05, (.08, -.7), (3.5, -.2))
        c = secenek("C", "engines", -2.3, (1.25, .9), (3.5, -2.1))
        self.say(1, FadeIn(a), FadeIn(b), FadeIn(c))
        nott = self.notum()
        self.kalici.append(nott)
        soru = self.etiket("pick one!", P(1.7, 2.95), "orange", 64)
        self.say(2, FadeIn(nott, shift=RIGHT * .5), self.yaz(soru))
        self.play(FadeOut(soru), run_time=.3)
        self.geri_say(5, P(1.9, 2.7))
        sol = VGroup(u, d, eskiz)
        uc = VGroup(self.kutu_yazi(["what is real?"], 6.6, 1.25, P(1.3, 1.8), "teal", 58),
                    self.kutu_yazi(["what was added?"], 6.6, 1.25, P(1.3, .1), "orange", 58),
                    self.kutu_yazi(["can a picture answer it?"], 8.4, 1.25, P(1.3, -1.6), "ink", 58))
        self.say(3, [FadeOut(VGroup(sol, a, b, c)), FadeIn(uc[0], shift=RIGHT * .5)], FadeIn(uc[1], shift=RIGHT * .5),
                 FadeIn(uc[2], shift=RIGHT * .5))
        self.end()


class Story(Sahne):
    def construct(self):
        self.kenar(0)
        bas = self.baslik("How it's often told")
        surum = self.etiket("the popular version", P(5.6, 3.4), "gray", 34)
        yerler = [P(-3.0, .7), P(.9, -.55), P(4.9, .75)]
        filo = VGroup(*[VGroup(self.ucak(p, .5, 4), self.delikler(p, KANAT[::2] + GOVDE[::2] + KUYRUK, .5, .07)) for p in yerler])
        savas = self.etiket("World War II", P(1.0, -2.55), "ink", 54)
        self.say(0, [self.yaz(bas), FadeIn(surum)], FadeIn(filo, lag_ratio=.3, shift=DOWN * .5), FadeIn(savas))
        subay = VGroup(self.adam(P(-3.8, -2.55), 1.1), self.adam(P(-2.5, -2.55), 1.1))
        sapka = VGroup(*[self.kart(.62, .17, P(x, -.12), "ink", 4, "teal") for x in (-3.8, -2.5)])
        s_ad = self.etiket("officers", P(-3.15, -3.05), "ink", 36)
        s_soz = self.kutu_yazi(["\"armor the holes!\""], 4.8, 1.2, P(-2.0, .9), "ink", 48)
        wald = self.adam(P(4.8, -2.55), 1.2, "teal")
        w_ad = self.etiket("Abraham Wald", P(4.8, -3.05), "teal", 36)
        self.say(1, [FadeOut(filo), FadeOut(savas), FadeIn(subay), FadeIn(sapka), FadeIn(s_ad)], FadeIn(s_soz), [FadeIn(wald), FadeIn(w_ad)])
        o = P(.9, -1.3)
        u = VGroup(self.ucak(o, .55, 4), self.delikler(o, KANAT + GOVDE + KUYRUK, .55, .07))
        w_soz = self.kutu_yazi(["\"where the holes", "aren't\""], 4.8, 2.0, P(3.9, 1.3), "teal", 56, 6)
        s_yeni = self.kutu_yazi(["\"armor the holes!\""], 4.8, 1.2, P(-2.0, .95), "gray", 48)
        isaret = VGroup(*[self.halka(.33, o + .55 * P(x, .9), "orange", 8) for x in (-1.25, 1.25)]).set_z_index(5)
        self.say(2, [FadeOut(s_soz), FadeIn(s_yeni), FadeIn(w_soz, scale=1.2)], [FadeIn(u), Create(isaret)])
        son = VGroup(self.kutu_yazi(["...and engines get", "armor ever after"], 8.0, 2.5, P(1.3, .45), "orange", 66, 6),
                     self.etiket("as some versions tell it", P(1.3, -1.55), "gray", 40))
        self.say(3, [FadeOut(VGroup(subay, sapka, s_ad, s_yeni, wald, w_ad, u, w_soz, isaret)), FadeIn(son[0])], FadeIn(son[1]))
        kapak_alt = self.kart(7.2, 3.7, P(1.3, -.45), "ink", 6, "bg")
        kulak = self.kart(2.4, .8, P(-1.1, 1.65), "ink", 6, "bg")
        ad = self.etiket("THE FILE", P(1.3, -.45), "ink", 110)
        self.say(4, [FadeOut(son), FadeIn(kulak), FadeIn(kapak_alt), self.yaz(ad)])
        self.end()


class Papers(Sahne):
    def construct(self):
        self.kenar(0)
        bas = self.baslik("What the memos show")
        wald = self.adam(P(-2.8, -2.35), 1.45, "teal")
        ad = self.etiket("Abraham Wald", P(-2.8, -2.95), "teal", 44)
        y1 = self.kutu_yazi(["1938: leaves Austria"], 6.6, 1.3, P(3.1, 1.2), "ink", 54)
        y2 = self.kutu_yazi(["war: Statistical", "Research Group,", "Columbia University"], 6.6, 2.7, P(3.1, -1.15), "teal", 50)
        self.say(0, [self.yaz(bas), FadeIn(wald), FadeIn(ad)], FadeIn(y1), FadeIn(y2))
        arka = VGroup(*[self.kart(5.9, 5.3, P(.05 + .09 * k, -.35 + .09 * k)) for k in range(4, -1, -1)])
        baslik = VGroup(*[self.t(s, 38, "ink") for s in ("A METHOD OF ESTIMATING", "PLANE VULNERABILITY", "BASED ON DAMAGE", "OF SURVIVORS")]
                        ).arrange(DOWN, buff=.22).move_to(P(.05, .5))
        kim = VGroup(self.etiket("Abraham Wald", P(.05, -1.35), "teal", 40), self.etiket("memos, 1943", P(.05, -2.05), "orange", 52))
        self.say(1, [FadeOut(VGroup(wald, ad, y1, y2)), FadeIn(arka)], self.yaz(baslik), [FadeIn(kim), self.kaydet(0)])
        yeni = VGroup(self.etiket("reprinted", P(5.3, 1.1), "gray", 44), self.etiket("1980", P(5.3, .15), "orange", 100),
                      self.etiket("8 memos", P(5.3, -1.0), "ink", 60), self.etiket("Center for Naval Analyses", P(5.3, -2.0), "gray", 28))
        self.say(2, FadeIn(yeni[:2]), FadeIn(yeni[2:]))
        sayfa = VGroup(arka, baslik, kim, yeni)
        ust = self.etiket("equations · tables · examples", P(1.3, 2.25), "teal", 56)

        def yok(s, y):
            return VGroup(self.kart(8.4, 1.15, P(1.5, y)), self.t(s, 52, "ink", P(1.95, y)), self.carpi(P(-1.9, y), .25))

        liste = VGroup(yok("a meeting with officers", .75), yok("the famous reply", -.75), yok("a picture of a plane", -2.25))
        self.say(3, [FadeOut(sayfa), FadeIn(ust)], FadeIn(liste[0], shift=RIGHT * .4), FadeIn(liste[1], shift=RIGHT * .4),
                 [FadeIn(liste[2], shift=RIGHT * .4), self.kaydet(1)])
        o = P(-2.15, -.05)
        u = self.ucak(o, .66, 4)
        rng = np.random.default_rng(5)
        yer = [KANAT[i] for i in range(10)] + GOVDE + KUYRUK + [(x + .12, y - .1) for x, y in KANAT[1::2]] + [
            (float(a), float(b)) for a, b in zip(rng.uniform(-.2, .2, 6), rng.uniform(-1.2, 1.7, 6))]
        d = self.delikler(o, yer, .66, .075)
        etk = self.etiket("my redraw of the modern idea", P(-2.15, -2.0), "gray", 30)
        moll = VGroup(self.etiket("Cameron Moll", P(3.8, 2.3), "ink", 58), self.etiket("early version: c. 2005", P(3.8, 1.4), "orange", 52))
        alinti = VGroup(self.kart(6.9, 3.5, P(3.8, -.8), "orange", 6),
                        VGroup(*[self.t(x, 46, "ink") for x in ("\"...fictitious red dots", "on a poorly-chosen",
                                                                 "commercial aircraft outline\"")]).arrange(DOWN, buff=.28).move_to(P(3.8, -.75)))
        kaynak = self.etiket("Moll, on his own site", P(3.8, -2.95), "gray", 32)
        self.say(4, [FadeOut(VGroup(ust, liste)), self.ciz(u), FadeIn(etk)], [FadeIn(d, lag_ratio=.1), FadeIn(moll), self.kaydet(2)],
                 [FadeIn(alinti[0]), self.yaz(alinti[1]), FadeIn(kaynak)], extra=1.0)
        self.end()


class Witness(Sahne):
    def construct(self):
        self.kenar(3)
        bas = self.baslik("One witness")
        q = self.etiket("all invented?", P(1.3, .9), "ink", 100)
        hayir = self.etiket("No.", P(1.3, -1.1), "teal", 150)
        self.say(0, [self.yaz(bas), FadeIn(q)], FadeIn(hayir, scale=1.8))
        kisi = self.adam(P(-2.7, -2.35), 1.5)
        ad = self.etiket("W. Allen Wallis", P(2.6, 1.25), "ink", 80)
        g1 = self.etiket("had led Wald's research group", P(2.6, -.1), "teal", 48)
        g2 = self.etiket("looking back in 1980", P(2.6, -1.25), "orange", 52)
        self.say(1, [FadeOut(VGroup(q, hayir)), FadeIn(kisi), FadeIn(ad)], FadeIn(g1), FadeIn(g2))
        kart = self.kart(11.2, 4.6, P(1.3, .15), "teal", 7)
        soz = VGroup(*[self.t(s, 58, "ink") for s in ("\"The military was inclined", "to provide protection for those parts",
                                                       "that on returning planes", "showed the most hits.\"")]).arrange(DOWN, buff=.3
                                                                                                                         ).move_to(P(1.3, .2))
        kim = self.etiket("Wallis, 1980  (as quoted by economist Timothy Taylor)", P(1.3, -2.75), "gray", 34)
        self.say(2, [FadeOut(VGroup(kisi, ad, g1, g2)), FadeIn(kart)], self.yaz(soz), FadeIn(kim))
        o = P(-1.35, -.1)
        u = self.ucak(o)
        esit = [(x, y) for x, y in [(-2.6, .25), (-1.9, .38), (-1.25, 1.0), (-1.25, .45), (-.65, .35), (0, 1.55), (0, .75), (0, -.05),
                                    (0, -.85), (.65, .35), (1.25, 1.0), (1.25, .45), (1.9, .38), (2.6, .25), (-.7, -1.72), (.7, -1.72)]]
        d = self.delikler(o, esit)
        yazi = VGroup(self.etiket("Wald's assumption:", P(4.85, .8), "gray", 42), self.etiket("hits spread", P(4.85, -.2), "ink", 66),
                      self.etiket("evenly", P(4.85, -1.35), "teal", 80))
        eskiz = self.etiket("sketch: all planes, incl. the lost", P(-1.35, -2.8), "gray", 32)
        self.say(3, [FadeOut(VGroup(kart, soz, kim)), self.ciz(u)], [FadeIn(d, lag_ratio=.1), FadeIn(eskiz)], FadeIn(yazi))
        an = VGroup(self.etiket("1943", P(-1.7, .7), "ink", 100), self.ok(P(.2, .7), P(2.4, .7), "orange", 10, .35),
                    self.etiket("1980", P(4.3, .7), "orange", 100))
        alt = VGroup(self.etiket("the work", P(-1.7, -.6), "gray", 46), self.etiket("the memory", P(4.3, -.6), "gray", 46),
                     self.etiket("a witness, not a transcript", P(1.3, -2.1), "teal", 54))
        self.say(4, [FadeOut(VGroup(u, d, yazi, eskiz)), FadeIn(an), FadeIn(alt[:2])], [FadeIn(alt[2]), self.kaydet(3)])
        o2 = P(1.3, -.55)
        u2 = VGroup(self.ucak(o2, .72), self.delikler(o2, KANAT + GOVDE + KUYRUK, .72, .08))
        soru = self.etiket("so what did Wald do?", P(1.3, 2.2), "orange", 74)
        self.say(5, [FadeOut(VGroup(an, alt)), FadeIn(u2), FadeIn(self.etiket("sketch", P(1.3, -2.85)))], self.yaz(soru))
        self.end()


class Method(Sahne):
    def construct(self):
        self.kenar(4)
        bas = self.baslik("Wald's worked example")
        dikkat = self.kutu_yazi(["HYPOTHETICAL"], 3.9, .85, P(5.55, 3.38), "red", 42, 5)
        buyuk = self.kutu_yazi(["practice numbers,", "not war records"], 9.0, 3.0, P(1.3, .0), "red", 78, 7)
        self.say(0, [self.yaz(bas), FadeIn(dikkat)], FadeIn(buyuk, scale=1.15))
        noktalar = VGroup(*[Dot(P(-4.35 + .235 * (k % 25), 2.0 - .29 * (k // 25)), radius=.075,
                                color=self.c["teal"] if k < 359 else self.c["red"]) for k in range(400)])
        s1 = VGroup(self.etiket("400", P(4.7, 1.55), "ink", 96), self.etiket("fly out", P(4.7, .6), "gray", 40))
        s2 = VGroup(self.etiket("359", P(3.5, -.55), "teal", 90), self.etiket("come back", P(3.5, -1.3), "teal", 40))
        s3 = VGroup(self.etiket("41", P(6.4, -.55), "red", 90), self.etiket("lost", P(6.4, -1.3), "red", 40))
        self.say(1, [FadeOut(buyuk), FadeIn(noktalar, lag_ratio=.01), FadeIn(s1)], [FadeIn(s2), FadeIn(s3)])
        X = (-2.3, 2.5)
        bas1 = VGroup(self.t("part", 40, "gray", P(X[0], 2.35)), self.t("share of area", 40, "gray", P(X[1], 2.35)))
        tablo = []
        for i, (a, b) in enumerate((("engines", "27%"), ("fuselage", "35%"), ("fuel system", "15%"), ("other parts", "23%"))):
            y = 1.35 - 1.0 * i
            tablo.append(VGroup(self.t(a, 52, "ink", P(X[0], y)), self.t(b, 58, "teal", P(X[1], y))))
        vurgu = self.kart(8.6, .92, P(-.1, 1.35), "orange", 6).set_fill(opacity=0)
        toplam = self.etiket("returning planes: 202 hits", P(1.3, -2.8), "orange", 56)
        sut_a = VGroup(bas1, *tablo)
        self.say(2, [FadeOut(VGroup(noktalar, s1, s2, s3)), FadeIn(toplam)], FadeIn(sut_a), Create(vurgu))
        x0, tam = -1.6, 7.0

        def cubuk(n, y, renk, ad):
            w = tam * n / 54
            r = Rectangle(width=w, height=.78, stroke_width=0).set_fill(self.c[renk], 1).move_to(P(x0 + w / 2, y))
            return VGroup(self.t(ad, 46, "ink", P(-3.3, y)), r, self.t(str(n), 66, renk, P(x0 + w + .65, y)))

        ust = self.etiket("engine hits on the returning planes", P(1.3, 2.25), "ink", 50)
        b54 = cubuk(54, .75, "gray", "expected")
        sart = self.etiket("if shots land by size and engines are nothing special", P(1.3, -2.55), "gray", 36)
        self.say(3, [FadeOut(VGroup(toplam, sut_a, vurgu)), FadeIn(ust)], [GrowFromEdge(b54[1], LEFT), FadeIn(b54[0]), FadeIn(b54[2])],
                 FadeIn(sart))
        b39 = cubuk(39, -.75, "orange", "seen")
        self.say(4, [GrowFromEdge(b39[1], LEFT), FadeIn(b39[0]), FadeIn(b39[2])])
        sayim = VGroup(*[VGroup(self.kart(2.1, 1.75, P(-3.25 + 2.28 * k, 1.15)), self.t(n, 62, "ink", P(-3.25 + 2.28 * k, 1.45)),
                                self.t(a, 32, "gray", P(-3.25 + 2.28 * k, .7)))
                         for k, (n, a) in enumerate((("240", "no hits"), ("68", "1 hit"), ("29", "2 hits"), ("12", "3 hits"), ("10", "4 hits")))])
        kayip = self.etiket("+ 41 lost", P(1.3, -.35), "red", 52)
        seksen = VGroup(self.t("survives a hit", 44, "gray", P(1.3, -1.35)), self.t("≈ 85%", 110, "teal", P(1.3, -2.45)))
        self.say(5, [FadeOut(VGroup(ust, b54, sart, b39)), FadeIn(sayim, lag_ratio=.15)], FadeIn(kayip), FadeIn(seksen, scale=1.3))
        formul = self.t("85%  ×  39 / 54", 90, "ink", P(1.3, 1.7))
        esit = VGroup(self.t("engine hit: plane survives", 52, "gray", P(1.3, .05)), self.t("≈ 61%", 170, "orange", P(1.3, -1.65)))
        self.say(6, [FadeOut(VGroup(sayim, kayip, seksen)), self.yaz(formul)], FadeIn(esit[0]), FadeIn(esit[1], scale=1.5))
        taban, boy = -2.12, 3.5

        def dikey(x, v, renk, ad):
            h = boy * v / 100
            r = Rectangle(width=2.4, height=h, stroke_width=0).set_fill(self.c[renk], 1).move_to(P(x, taban + h / 2))
            return VGroup(r, self.t(f"≈ {v}%", 68, renk, P(x, taban + h + .5)), self.t(ad, 46, "ink", P(x, taban - .5)))

        k1, k2 = dikey(-1.4, 61, "orange", "engine hit"), dikey(3.8, 95, "teal", "fuselage hit")
        zemin = self.cizgi(P(-3.6, taban), P(6.0, taban), "ink", 5, 0)
        bas2 = self.etiket("plane survives:", P(1.3, 2.6), "gray", 44)
        basili = self.etiket("figures as printed in the memo", P(1.3, -3.2), "gray", 30)
        self.say(7, [FadeOut(VGroup(formul, esit)), Create(zemin), FadeIn(bas2), FadeIn(basili)], GrowFromEdge(k1[0], DOWN), FadeIn(k1[1:]),
                 [GrowFromEdge(k2[0], DOWN), FadeIn(k2[1:])])
        sart1 = self.kutu_yazi(["an untouched plane", "always returns"], 8.6, 2.0, P(1.3, .75), "teal", 54)
        sart2 = self.kutu_yazi(["earlier hits don't change", "the risk of the next one"], 8.6, 2.0, P(1.3, -1.65), "orange", 54)
        ust2 = self.etiket("assumed in this sum:", P(1.3, 2.4), "gray", 48)
        self.say(8, [FadeOut(VGroup(zemin, bas2, k1, k2, basili)), FadeIn(ust2)], FadeIn(sart1, shift=RIGHT * .5),
                 FadeIn(sart2, shift=RIGHT * .5))
        zirh = VGroup(self.kart(11.2, 3.6, P(1.3, .0), "teal", 7),
                      VGroup(*[self.t(x, 64, "ink") for x in ("\"...can be used as guides", "for locating protective armor...\"")]
                             ).arrange(DOWN, buff=.35).move_to(P(1.3, .05)))
        sonraki = self.etiket("Wald, a later memo (1943), another hypothetical data set", P(1.3, -2.5), "gray", 36)
        self.say(9, [FadeOut(VGroup(sart1, sart2, ust2)), FadeIn(zirh[0])], self.yaz(zirh[1]), FadeIn(sonraki))
        self.end()


class Worlds(Sahne):
    YER = {"W": (-2.35, .27), "B": (0, -.35), "E": (1.25, .9)}
    TUR = "WBEWBEWEBWEB"                       # her uçağın tek isabeti
    DUSEN = (2, 5, 8, 10)                      # üç motor, bir gövde

    def construct(self):
        self.kenar(4)
        bas = self.baslik("The catch")
        o = P(1.3, -.2)
        temiz = KANAT + GOVDE + KUYRUK
        u = VGroup(self.ucak(o), self.delikler(o, temiz))
        isaret = VGroup(*[self.halka(.62, o + P(x, .9), "orange", 8) for x in (-1.25, 1.25)]).set_z_index(5)
        yazi = self.etiket("returning planes: clean engines", P(1.3, 2.4), "orange", 52)
        eskiz = self.etiket("sketch", P(1.3, -2.85))
        self.say(0, [self.yaz(bas), FadeIn(u), FadeIn(eskiz)], [Create(isaret), FadeIn(yazi)])

        def dunya(x, no, a, b, renk):
            kart = self.kart(5.9, 5.55, P(x, -.2), renk, 5)
            ad = self.t(f"explanation {no}", 36, "gray", P(x, 2.15))
            soz = VGroup(self.t(a, 46, renk), self.t(b, 46, renk)).arrange(DOWN, buff=.18).move_to(P(x, 1.2))
            c = P(x, -1.05)
            uc = VGroup(self.ucak(c, .62, 4), self.delikler(c, temiz, .62, .07))
            return VGroup(kart, ad, soz, uc)

        sol = dunya(-1.8, 1, "every engine hit", "is fatal", "orange")
        sag = dunya(4.5, 2, "engines never", "get hit", "teal")
        ikiz = self.etiket("sketches", P(1.3, -3.22), "gray", 28)
        self.say(1, [FadeOut(VGroup(u, isaret, yazi, eskiz)), FadeIn(sol), FadeIn(ikiz)])
        self.say(2, FadeIn(sag))
        soz = VGroup(self.kart(11.4, 3.5, P(1.3, .45), "ink", 6),
                     VGroup(*[self.t(s, 58, "ink") for s in ("\"...impossible to estimate both...", "from the damage",
                                                              "to returning planes only.\"")]).arrange(DOWN, buff=.28).move_to(P(1.3, .5)))
        ikisi = VGroup(self.etiket("both = where hits land + how deadly they are", P(1.3, -1.95), "teal", 46),
                       self.etiket("Wald, memo of 1943", P(1.3, -2.75), "gray", 34))
        self.say(3, [FadeOut(sol), FadeOut(sag), FadeOut(ikiz), FadeIn(soz[0])], self.yaz(soz[1]), FadeIn(ikisi))
        hedef = P(-1.4, -.45)
        tahta_ = VGroup(*[self.halka(r, hedef, "ink", 5) for r in (2.0, 1.35, .7)])
        rng = np.random.default_rng(3)
        izler = VGroup(*[Dot(hedef + P(float(a), float(b)), radius=.09, color=self.c["red"]) for a, b in rng.normal(0, .75, (26, 2))
                         if a * a + b * b < 3.6])
        k1 = self.kutu_yazi(["how the guns", "spread their fire"], 5.4, 1.9, P(4.35, .75), "teal", 50)
        k2 = self.kutu_yazi(["or: fire", "dummy bullets"], 5.4, 1.9, P(4.35, -1.55), "orange", 50)
        cizim = self.etiket("sketch", P(-1.4, -2.85))
        ipucu = self.etiket("missing piece: where do shots land?", P(1.3, 2.45), "ink", 52)
        self.say(4, [FadeOut(VGroup(soz, ikisi)), FadeIn(ipucu), Create(tahta_), FadeIn(cizim)],
                 [FadeIn(k1), FadeIn(izler, lag_ratio=.1)], FadeIn(k2))

        yer = [P(-3.6 + 1.97 * (k % 6), 1.15 - 1.8 * (k // 6)) for k in range(12)]
        planlar = [self.ucak(yer[k], .285, 3.5) for k in range(12)]
        nokta = [self.delikler(yer[k], [self.YER[t]], .285, .13) for k, t in enumerate(self.TUR)]
        oyuncak = self.etiket("toy model: my numbers, not data", P(1.3, 2.45), "red", 46)
        self.say(5, [FadeOut(VGroup(tahta_, izler, k1, k2, ipucu, cizim)), FadeIn(oyuncak)], FadeIn(VGroup(*planlar), lag_ratio=.12))

        def sayac(w, b, e, y=-2.2, renk="ink", on="hits"):
            return VGroup(self.t(f"{on}:", 46, "gray", P(-3.5, y)), self.t(f"wings {w}", 56, renk, P(-1.05, y)),
                          self.t(f"body {b}", 56, renk, P(2.15, y)), self.t(f"engines {e}", 56, "orange", P(5.45, y)))

        ilk = sayac(4, 4, 4)
        self.say(6, *[FadeIn(VGroup(*[nokta[k] for k, t in enumerate(self.TUR) if t == h]), scale=2.0) for h in "WBE"], FadeIn(ilk))
        giden = [VGroup(planlar[k], nokta[k]) for k in self.DUSEN]
        self.say(7, [FadeOut(ilk)], [FadeOut(g, shift=DOWN * 1.1, scale=.5) for g in giden])
        gorunen = sayac(4, 3, 1, on="seen")
        self.say(8, FadeIn(gorunen[:2]), FadeIn(gorunen[2]), FadeIn(gorunen[3], scale=1.5))
        hayalet, cerceve = VGroup(), VGroup()
        for k in self.DUSEN:
            g = self.ucak(yer[k], .285, 5, "teal", .0)
            kesik = VGroup(*[DashedVMobject(p, num_dashes=11, dashed_ratio=.68) for p in g.family_members_with_points()])
            cerceve.add(self.kart(1.9, 1.55, yer[k], "teal", 6).set_fill(self.c["teal"], .22))
            hayalet.add(VGroup(kesik, self.delikler(yer[k], [self.YER[self.TUR[k]]], .285, .15)))
        baslik2 = self.etiket("toy model: the four that never came back", P(1.3, 2.45), "teal", 52)
        giden_say = sayac(0, 1, 3, y=-3.05, renk="teal", on="lost")
        self.say(9, [FadeOut(oyuncak), FadeIn(baslik2)], [FadeIn(cerceve, lag_ratio=.3), FadeIn(hayalet, lag_ratio=.3, shift=UP * .6)],
                 FadeIn(giden_say, scale=1.15), extra=.9)
        self.end()


class Saved(Sahne):
    def construct(self):
        self.kenar(4)
        bas = self.baslik("Did it save planes?")
        o = P(1.3, -.55)
        u = self.ucak(o, .8)
        zirh = VGroup(*[self.kart(.62, 1.1, o + .8 * P(x, .9), "teal", 8).set_fill(self.c["teal"], .6) for x in (-1.25, 1.25)]).set_z_index(3)
        soru = self.etiket("armor on... in that war?", P(1.3, 2.2), "orange", 70)
        eskiz = self.etiket("sketch", P(1.3, -2.85))
        self.say(0, [self.yaz(bas), FadeIn(u), FadeIn(eskiz)], [FadeIn(zirh, shift=DOWN), self.yaz(soru)])

        def sayfa(y, h, ust, satirlar, renk, boyut=52):
            kart = self.kart(11.4, h, P(1.3, y), renk, 6)
            a = self.t(ust, 34, "gray", P(1.3, y + h / 2 - .42))
            b = VGroup(*[self.t(s, boyut, "ink") for s in satirlar]).arrange(DOWN, buff=.18).move_to(P(1.3, y - .28))
            return VGroup(kart, a, b)

        ilk = sayfa(1.55, 2.15, "Mangel & Samaniego, 1984: the article", ["\"...was used in World War II...\""], "ink")
        self.say(1, [FadeOut(VGroup(u, zirh, soru, eskiz)), FadeIn(ilk[:2])], self.yaz(ilk[2]))
        yanit = sayfa(-1.35, 3.1, "same authors, same issue: their reply",
                      ["\"We do not know whether it was used", "during World War II, although it was produced",
                       "early enough in the war to have been available.\""], "orange", 44)
        ok = self.ok(P(6.2, .5), P(6.2, .22), "orange", 8, .2)
        dikkatli = self.etiket("more careful this time", P(1.3, -1.6), "orange", 62)
        self.say(2, [FadeIn(yanit[:2]), Create(ok)], FadeIn(dikkatli))
        self.say(3, [FadeOut(dikkatli), self.yaz(yanit[2])], self.kaydet(4))
        vn = VGroup(self.etiket("a later use they report", P(1.3, 2.0), "gray", 46), self.etiket("Vietnam War", P(1.3, .75), "ink", 90),
                    self.kutu_yazi(["A-4 aircraft: structural changes", "that improved its survival"], 10.2, 2.2, P(1.3, -1.35), "teal", 56, 6))
        self.say(4, [FadeOut(VGroup(ilk, yanit, ok)), FadeIn(vn[0]), FadeIn(vn[1])], FadeIn(vn[2], scale=1.1))
        self.end()


class Sea(Sahne):
    def gemi(self, o, s=1.0, renk="ink"):
        govde = Polygon(*[P(*q) for q in ((-1.0, 0), (1.0, 0), (.62, -.42), (-.62, -.42))], color=self.c[renk], stroke_width=5)
        govde.set_fill(self.c["orange"], .55)
        direk = Line(P(0, 0), P(0, 1.25), color=self.c[renk], stroke_width=5)
        yelken = Polygon(P(.08, 1.2), P(.08, .18), P(.85, .18), color=self.c[renk], stroke_width=5).set_fill(self.c["card"], 1)
        return VGroup(govde, direk, yelken).scale(s, about_point=ORIGIN).shift(o)

    def dalga(self, y, x0, x1, renk="teal"):
        g = VMobject(color=self.c[renk], stroke_width=7)
        xs = np.linspace(x0, x1, 120)
        g.set_points_smoothly([P(x, y + .14 * np.sin(3.2 * x)) for x in xs])
        return g

    def construct(self):
        self.kenar(5)
        bas = self.baslik("An old answer from the sea")
        gemi = self.gemi(P(-1.7, -.5), 1.6).rotate(.16)
        deniz = VGroup(self.dalga(-1.35, -4.5, 7.2), self.dalga(-2.15, -4.5, 7.2))
        yazar = VGroup(self.etiket("Cicero", P(3.9, 1.7), "ink", 90), self.etiket("over 2,000 years ago", P(3.9, .65), "gray", 44),
                       self.etiket("Diagoras", P(3.9, -.35), "teal", 66))
        self.say(0, [self.yaz(bas), FadeIn(deniz), FadeIn(gemi)], FadeIn(yazar[:2]), FadeIn(yazar[2]))

        def resim(x, y, batik=False):
            if batik:
                k = DashedVMobject(self.kart(2.3, 1.65, P(x, y), "gray", 5, "bg"), num_dashes=34)
                return VGroup(k, self.t("?", 70, "gray", P(x, y)))
            return VGroup(self.kart(2.3, 1.65, P(x, y), "orange", 7), self.gemi(P(x, y - .22), .55), self.dalga(y - .55, x - .85, x + .85))

        ust = VGroup(*[resim(-3.4 + 2.55 * k, 1.35) for k in range(4)])
        dost = self.adam(P(6.75, -.25), 1.15)
        soz = self.kutu_yazi(["surely the gods care?"], 6.4, 1.2, P(2.9, -1.35), "ink", 50)
        etk = self.etiket("pictures from those who came home", P(.4, -.05), "orange", 40)
        self.say(1, [FadeOut(VGroup(gemi, deniz, yazar)), FadeIn(ust, lag_ratio=.25), FadeIn(etk)], [FadeIn(dost), FadeIn(soz)])
        alt = VGroup(*[resim(-3.4 + 2.55 * k, -1.7, True) for k in range(4)])
        yok = self.etiket("nowhere any pictures of the drowned", P(1.3, -3.05), "teal", 50)
        self.say(2, [FadeOut(VGroup(dost, soz)), FadeIn(self.etiket("sketch", P(6.85, -.05), "gray", 28))],
                 FadeIn(alt, lag_ratio=.25), self.yaz(yok))
        self.end()


class Funds(Sahne):
    def construct(self):
        self.kenar(5)
        bas = self.baslik("Funds that vanished")
        noktalar = [Dot(P(-4.15 + .52 * (k % 10), 2.2 - .52 * (k // 10)), radius=.19, color=self.c["teal"]) for k in range(100)]
        grup = VGroup(*noktalar)
        s1 = VGroup(self.etiket("2,071", P(4.4, 1.7), "ink", 120), self.etiket("diversified US stock funds", P(4.5, .6), "ink", 44),
                    self.etiket("1962 to 1995", P(4.4, -.3), "gray", 48), self.etiket("each dot ≈ 1%", P(-1.8, -3.1), "gray", 32))
        self.say(0, [self.yaz(bas), FadeIn(grup, lag_ratio=.02)], FadeIn(s1))
        sec = np.random.default_rng(8).choice(100, 35, replace=False)
        s2 = VGroup(self.etiket("725 gone", P(4.4, 1.3), "red", 110), self.etiket("mostly merged", P(4.4, .1), "ink", 56),
                    self.etiket("or shut down", P(4.4, -.75), "ink", 56))
        self.say(1, [FadeOut(s1[:3]), FadeIn(s2[0])], [noktalar[k].animate.set_color(self.c["gray"]).set_opacity(.3) for k in sec],
                 FadeIn(s2[1:]))
        s3 = VGroup(self.etiket("the vanished:", P(4.4, 1.35), "ink", 56), self.etiket("≈ 4 points", P(4.4, -.05), "red", 110),
                    self.etiket("a year worse", P(4.4, -1.45), "ink", 56))
        self.say(2, [FadeOut(s2), FadeIn(s3[0])], FadeIn(s3[1], scale=1.5), FadeIn(s3[2]))
        s4 = VGroup(self.etiket("survivors only:", P(4.4, 1.75), "ink", 56), self.etiket("≈ 1 point", P(4.4, .45), "orange", 108),
                    self.etiket("a year too good", P(4.4, -.75), "ink", 56), self.etiket("(spans over 15 years)", P(4.4, -1.8), "gray", 38))
        self.say(3, [FadeOut(s3), *[FadeOut(noktalar[k]) for k in sec], FadeIn(s4[0])], FadeIn(s4[1], scale=1.4), FadeIn(s4[2:]))
        self.end()


class Cats(Sahne):
    def kedi(self, o, s=1.0):
        bas = self.halka(.5, ORIGIN, "ink", 6).set_fill(self.c["orange"], .75)
        kulak = VGroup(*[Polygon(P(k * .48, .18), P(k * .46, .78), P(k * .1, .47), color=self.c["ink"], stroke_width=6)
                         .set_fill(self.c["orange"], .75) for k in (-1, 1)])
        goz = VGroup(*[Dot(P(k * .18, .08), radius=.065, color=self.c["ink"]) for k in (-1, 1)])
        biyik = VGroup(*[Line(P(k * .2, -.14 + d), P(k * .82, -.14 + 2.2 * d), color=self.c["ink"], stroke_width=3)
                         for k in (-1, 1) for d in (-.07, .05)])
        return VGroup(kulak, bas, goz, biyik).scale(s, about_point=ORIGIN).shift(o)

    def construct(self):
        self.kenar(5)
        bas = self.baslik("Falling cats")
        bina = VGroup(self.kart(2.6, 5.7, P(-2.9, -.35), "ink", 6))
        for k in range(9):
            for dx in (-.55, .55):
                bina.add(self.kart(.55, .38, P(-2.9 + dx, -2.8 + .61 * k), "ink", 3, "bg"))
        kedi = self.kedi(P(-.45, 1.7), .85).rotate(-.35)
        s1 = VGroup(self.etiket("132 cats", P(3.8, 1.2), "ink", 100), self.etiket("seen at a New York animal hospital", P(3.8, .0), "gray", 40),
                    self.etiket("vets' report, 1987", P(3.8, -1.1), "teal", 56))
        self.say(0, [self.yaz(bas), FadeIn(bina), FadeIn(kedi, shift=DOWN * .8)], FadeIn(s1[:2]), FadeIn(s1[2]))
        cizgi = DashedLine(P(-4.5, 1.15), P(-1.2, 1.15), color=self.c["red"], stroke_width=8)
        yedi = self.etiket("≈ 7 floors", P(-.2, .65), "red", 38)
        alt = self.kutu_yazi(["up to there:", "injuries rise with height"], 6.5, 2.1, P(4.4, -1.35), "ink", 46)
        ust = self.kutu_yazi(["above: no further rise,", "fewer fractures"], 6.5, 2.1, P(4.4, 1.35), "orange", 46, 6)
        az = self.etiket("only 22 cats fell higher", P(4.4, 0), "gray", 34)
        self.say(1, [FadeOut(s1), FadeOut(kedi), Create(cizgi), FadeIn(yedi)], FadeIn(alt), [FadeIn(ust), FadeIn(az)])

        def secim(harf, a, b, y, renk):
            return VGroup(self.kart(8.4, 2.0, P(1.7, y), renk, 6), self.t(harf, 110, renk, P(-1.55, y)),
                          self.t(a, 56, "ink", P(2.4, y + .38)), self.t(b, 56, "ink", P(2.4, y - .42)))

        a = secim("A", "cats relax", "and spread out", .95, "teal")
        b = secim("B", "worst cases never", "reached the vet", -1.45, "orange")
        why = self.etiket("why?", P(1.7, 2.6), "ink", 70)
        self.say(2, [FadeOut(VGroup(bina, cizgi, yedi, alt, ust, az)), FadeIn(why)], FadeIn(a, shift=RIGHT * .5), FadeIn(b, shift=RIGHT * .5))
        self.geri_say(4, P(6.8, -.25))
        ea = self.etiket("the vets: \"we speculate\"", P(1.7, 2.45), "teal", 48)
        eb = self.etiket("later critics", P(1.7, -2.9), "orange", 48)
        self.say(3, [FadeOut(why), FadeIn(ea)], FadeIn(eb))
        acik = self.kutu_yazi(["CAN'T TELL"], 6.4, 1.6, P(1.7, 1.75), "red", 90, 9)
        n1 = self.etiket("a doctor at the hospital disputed B", P(1.7, -.1), "ink", 50)
        n2 = VGroup(self.etiket("cats never brought in", P(1.7, -1.35), "orange", 62),
                    self.etiket("are not in this study", P(1.7, -2.35), "orange", 62))
        self.say(4, [FadeOut(VGroup(a, b, ea, eb)), FadeIn(n1)], FadeIn(acik, scale=1.6), FadeIn(n2))
        yeni = VGroup(self.etiket("another study, 2004: 119 cats", P(1.7, 1.9), "gray", 48),
                      self.kutu_yazi(["7th floor or higher:", "more severe injuries"], 9.4, 3.0, P(1.7, -.4), "teal", 70, 7))
        self.say(5, [FadeOut(VGroup(acik, n1, n2)), FadeIn(yeni[0])], FadeIn(yeni[1], scale=1.1))
        self.end()


class Close(Sahne):
    def construct(self):
        self.kenar(5)
        bas = self.baslik("Your letter")
        o = P(-1.15, -.15)
        u = VGroup(self.ucak(o), self.delikler(o, HEPSI))
        harfler = VGroup()
        for harf, hedef, yer in (("A", (2.45, .3), (2.55, -1.35)), ("B", (.08, -.7), (1.35, -2.1)), ("C", (1.25, .9), (2.3, 2.0))):
            harfler.add(VGroup(DashedLine(o + P(*hedef), P(*yer), color=self.c["teal"], stroke_width=6),
                               self.halka(.43, P(*yer), "teal", 6).set_fill(self.c["card"], 1), self.t(harf, 60, "orange", P(*yer))))
        harfler.set_z_index(4)
        cevap = VGroup(self.etiket("C:", P(5.5, 1.35), "orange", 90), self.etiket("the famous answer", P(5.5, .25), "ink", 44),
                       self.etiket("in Wald's practice", P(5.5, -.8), "teal", 44), self.etiket("numbers, too", P(5.5, -1.55), "teal", 44))
        halka = self.halka(1.25, self.kalici[0].get_center(), "teal", 9).stretch(.98, 0).stretch(.55, 1).set_z_index(5)
        self.say(0, [self.yaz(bas), FadeIn(u), FadeIn(harfler), Create(halka)], FadeIn(cevap[:2]), FadeIn(cevap[2:]))
        d = VGroup(self.kart(10.2, 1.7, P(1.3, 1.6), "red", 8), self.t("D", 100, "red", P(-2.6, 1.6)),
                   self.t("\"I can't tell yet\"", 76, "ink", P(2.0, 1.6)))
        q1 = self.kutu_yazi(["how many never came back?"], 10.2, 1.25, P(1.3, -.55), "teal", 56)
        q2 = self.kutu_yazi(["where do shots land?"], 10.2, 1.25, P(1.3, -2.2), "orange", 56)
        self.say(1, [FadeOut(VGroup(u, harfler, cevap, halka)), FadeIn(d, scale=1.3)], FadeIn(q1, shift=RIGHT * .5),
                 FadeIn(q2, shift=RIGHT * .5))
        o2 = P(1.3, -.35)
        u2 = VGroup(self.ucak(o2), self.delikler(o2, HEPSI))
        damga = self.kutu_yazi(["NOT PROVABLE"], 6.4, 1.5, P(1.3, .0), "red", 80, 9).rotate(.12).set_z_index(6)
        etk = self.etiket("my invented dots", P(1.3, 2.45), "gray", 46)
        self.say(2, [FadeOut(VGroup(d, q1, q2)), FadeIn(u2), FadeIn(etk)], FadeIn(damga, scale=1.8))
        s = VGroup(self.etiket("before you trust what you see,", P(1.3, 1.7), "ink", 72),
                   self.etiket("ask who never made it", P(1.3, .15), "teal", 90), self.etiket("into the picture.", P(1.3, -1.35), "teal", 90))
        self.say(3, [FadeOut(VGroup(u2, damga, etk)), self.yaz(s[0])], self.yaz(s[1]), self.yaz(s[2]))
        yorum = VGroup(self.kart(9.4, 3.2, P(1.3, .25), "teal", 7), self.t("A, B or C?", 100, "ink", P(1.3, .85)),
                       self.t("what would you ask now?", 58, "teal", P(1.3, -.55)))
        kuyruk = Polygon(P(-1.0, -1.34), P(-1.9, -2.5), P(.0, -1.34), color=self.c["teal"], stroke_width=7).set_fill(self.c["card"], 1)
        self.say(4, [FadeOut(s), FadeIn(yorum[0]), FadeIn(kuyruk)], self.yaz(yorum[1]), FadeIn(yorum[2]))
        kapilar, sayilar = VGroup(), VGroup()
        for k, x in enumerate((-2.4, 1.3, 5.0)):
            kapi = VGroup(self.kart(2.6, 4.0, P(x, -.55), "ink", 7, "teal" if k < 2 else "bg"))
            if k < 2:
                kapi.add(Dot(P(x + .9, -1.15), radius=.14, color=self.c["orange"]), self.t(str(k + 1), 120, "card", P(x, .15)))
            kapilar.add(kapi)
        acik = Polygon(P(3.7, 1.45), P(4.55, 1.05), P(4.55, -2.75), P(3.7, -2.5), color=self.c["ink"], stroke_width=7)
        acik.set_fill(self.c["teal"], 1)
        bos = VGroup(self.t("no car", 50, "gray", P(5.45, -.1)))
        soru = self.etiket("next: would you switch?", P(1.3, 2.4), "orange", 70)
        kural = self.etiket("the host knows, and always opens an empty one", P(1.3, -3.13), "ink", 38)
        self.say(5, [FadeOut(VGroup(yorum, kuyruk)), FadeIn(kapilar[:2]), FadeIn(kapilar[2])], [FadeIn(acik), FadeIn(bos), FadeIn(kural)],
                 self.yaz(soru))
        self.wait(1.5)
