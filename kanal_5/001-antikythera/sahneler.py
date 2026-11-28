"""Kanal 5, video 1: The 2,000-Year-Old Computer From a Shipwreck. Kaynaklar ARASTIRMA.md.
TEXT: altyazı metni (sahne -> cümle). SESLE: sese gönderilen yazılış. DUYGU: yalnız sese giden etiket.
ARA: cümleden sonra bilerek bırakılan sessizlik (sn). Görüntü: lib/cekimler.js (aynı cümle kimlikleri)."""

TEXT = {
    "Hook": [
        "In 1900, sponge divers found an ancient shipwreck off the small Greek island of Antikythera.",
        "Its cargo held fine statues and glass. It also held corroded lumps of bronze.",
        "In 1902, at a museum in Athens, one find was noticed among the unsorted pieces. It had gear wheels.",
        "What was it? A, a clock. B, a tool for steering ships. C, a model of the sky.",
        "Pick one now, and keep your answer in mind.",
    ],
    "Computer": [
        "You may have heard it called the world's first computer.",
        "In 1959, the historian Derek de Solla Price published an article called An Ancient Greek Computer.",
        "But you can't program it. It's closer to a calculator made of wheels, probably turned by hand.",
        "Nor can anyone show it was first. Work this refined suggests that earlier, simpler devices existed.",
        "So set the label aside. What was actually found?",
    ],
    "Evidence": [
        "Today it is in 82 pieces, and perhaps only a third of the original survives.",
        "Among them are 30 bronze gear wheels. 27 sit packed inside the largest piece, called Fragment A.",
        "The whole case was probably about the size of a shoebox.",
        "In 2005, a team took 3D X-ray scans, and found thousands of letters hidden inside.",
        "The scans also helped them work out tooth counts, even on broken wheels.",
        "From now on, watch the colors. Solid bronze means a part that survives, redrawn by us.",
        "Pale blue means a published reconstruction. Dashed lines mean a guess, or something still debated.",
    ],
    "Gears": [
        "Here's the one trick behind it all. Take a wheel with 20 teeth, driving one with 40.",
        "Each tooth of the small wheel pushes along one tooth of the big one.",
        "So when the small wheel goes around twice, the big one goes around once.",
        "Chain several pairs together, and their ratios multiply.",
        "So if you can count the teeth, you can work out what a machine was calculating.",
        "On a broken wheel, researchers fit a circle through the teeth that remain, and estimate the rest.",
    ],
    "Moon": [
        "Now the real thing. Researchers read one turn of this big four-spoked wheel as one year.",
        "Follow one path: 64 teeth drive 38, then 48 drive 24, then 127 drive 32.",
        "Multiply those ratios, and the last wheel turns exactly 254 times in 19 years.",
        "In 19 years, the Moon circles the sky, against the stars, almost exactly 254 times.",
        "And that odd wheel with 127 teeth? It's half of 254. The astronomy is in the tooth counts.",
    ],
    "Wobble": [
        "But the real Moon doesn't move evenly. It speeds up, then slows down.",
        "The answer here: two wheels with 50 teeth each, on axles that don't quite line up.",
        "A pin on one wheel fits into a slot on the other.",
        "Their centers are only about a millimeter apart, so the pin slides along the slot as they turn.",
        "One wheel turns steadily. Its partner runs a little ahead, then a little behind.",
        "Both ride on a far bigger wheel, which goes around about once in nine years.",
        "That slowly shifts where in the sky the Moon moves fastest, just as the real Moon does.",
        "It's a mechanical version of a Moon theory linked to Hipparchus, from the second century BC.",
    ],
    "Calendar": [
        "Turn it over. A spiral of five turns counts 235 lunar months, a calendar spanning 19 years.",
        "A sliding pin rides in the groove, so the pointer finds the right month on the right turn.",
        "The month names belong to a calendar family from the city of Corinth and its colonies.",
        "And a small dial turns once in four years, marking athletic games, including the Olympics.",
    ],
    "Eclipse": [
        "Below is a second spiral, with 223 months. After that span, similar eclipses come around again.",
        "Marks in some months say an eclipse of the Moon or the Sun is possible, and give an hour.",
        "Remember the huge wheel carrying the pin and slot? It was counted at 223 teeth. One wheel, two jobs.",
        "But each 223-month round ends about 8 hours past a whole number of days.",
        "So a little three-part dial says whether to add nothing, 8 hours, or 16.",
    ],
    "Planets": [
        "Writing on the front mentions long planet cycles: 462 years for Venus, and 442 for Saturn.",
        "But the gearing that would have moved the planets is almost entirely gone.",
        "In 2021, a team at University College London proposed nested rings for the Sun, Moon and planets.",
        "Its authors say it matches clues on the big wheel and in the writing. A lone 63-tooth wheel gets a job: Venus.",
        "It's clever, and it's still a proposal. Others have built it differently. So we draw it dashed.",
        "Now turn the input, and watch it all move together.",
    ],
    "Debate": [
        "But could the real one turn smoothly? Its teeth are simple triangles, unevenly spaced.",
        "In 2025, two researchers in Argentina simulated it, using errors measured on the surviving wheels.",
        "With those errors, their virtual machine jammed in nine runs out of ten.",
        "Their own warning: corrosion and scan limits may make the errors look worse than they were.",
        "Their paper is a preprint. How well the machine ran when new is still an open question.",
        "Also debated: was one front ring marked for a 365-day year, or a lunar year of about 354 days?",
        "And its age: estimates run from the late 200s BC to about 60 BC, near the sinking.",
        "Who built it? Unknown. Archimedes? The kind of Moon theory inside seems to be later than him.",
    ],
    "Close": [
        "So, your guess. The evidence points to C: a model of the sky.",
        "Nothing shows it kept time by itself, or steered a ship. Someone turned it, and a small sky moved.",
        "That's the wonder: ideas about the heavens, turned into teeth you can count.",
        "If divers found one missing piece, would you pick the planet gears, or the maker's name?",
        "Next time: how did Romans lift huge stones without any engine?",
    ],
}

ARA = {"Hook_4": 3.4, "Planets_5": 5.5, "Close_4": 0.6}

# Etiket yalnız sese gider. Cümlelerin yarısından azı, art arda aynısı yok.
DUYGU = {
    "Hook_0": "[mysterious]", "Hook_2": "[curious]", "Hook_4": "[playfully]",
    "Computer_0": "[thoughtful]", "Computer_4": "[curious]",
    "Evidence_0": "[serious]", "Evidence_3": "[impressed]",
    "Gears_0": "[warmly]", "Gears_4": "[curious]",
    "Moon_2": "[impressed]", "Moon_4": "[amazed]",
    "Wobble_0": "[suspenseful]", "Wobble_4": "[amazed]", "Wobble_6": "[awe]",
    "Calendar_0": "[curious]",
    "Eclipse_2": "[surprised]",
    "Planets_1": "[serious]", "Planets_5": "[excited]",
    "Debate_0": "[suspenseful]", "Debate_4": "[thoughtful]",
    "Close_0": "[warmly]", "Close_2": "[wistful]", "Close_4": "[playfully]",
}

# Okunuş: yıllar ve sayılar yazıyla (motorun dil kaymasına karşı).
SESLE = {
    "Hook_0": "In nineteen hundred, sponge divers found an ancient shipwreck off the small Greek island of Antikythera.",
    "Hook_2": "In nineteen oh two, at a museum in Athens, one find was noticed among the unsorted pieces. It had gear wheels.",
    "Computer_1": "In nineteen fifty-nine, the historian Derek de Solla Price published an article called An Ancient Greek Computer.",
    "Evidence_0": "Today it is in eighty-two pieces, and perhaps only a third of the original survives.",
    "Evidence_1": "Among them are thirty bronze gear wheels. Twenty-seven sit packed inside the largest piece, called Fragment A.",
    "Evidence_3": "In two thousand and five, a team took three D X-ray scans, and found thousands of letters hidden inside.",
    "Gears_0": "Here's the one trick behind it all. Take a wheel with twenty teeth, driving one with forty.",
    "Moon_1": "Follow one path: sixty-four teeth drive thirty-eight, then forty-eight drive twenty-four, then a hundred and twenty-seven drive thirty-two.",
    "Moon_2": "Multiply those ratios, and the last wheel turns exactly two hundred and fifty-four times in nineteen years.",
    "Moon_3": "In nineteen years, the Moon circles the sky, against the stars, almost exactly two hundred and fifty-four times.",
    "Moon_4": "And that odd wheel with a hundred and twenty-seven teeth? It's half of two hundred and fifty-four. The astronomy is in the tooth counts.",
    "Wobble_1": "The answer here: two wheels with fifty teeth each, on axles that don't quite line up.",
    "Wobble_7": "It's a mechanical version of a Moon theory linked to Hipparchus, from the second century B C.",
    "Calendar_0": "Turn it over. A spiral of five turns counts two hundred and thirty-five lunar months, a calendar spanning nineteen years.",
    "Eclipse_0": "Below is a second spiral, with two hundred and twenty-three months. After that span, similar eclipses come around again.",
    "Eclipse_2": "Remember the huge wheel carrying the pin and slot? It was counted at two hundred and twenty-three teeth. One wheel, two jobs.",
    "Eclipse_3": "But each two hundred and twenty-three month round ends about eight hours past a whole number of days.",
    "Eclipse_4": "So a little three-part dial says whether to add nothing, eight hours, or sixteen.",
    "Planets_0": "Writing on the front mentions long planet cycles: four hundred and sixty-two years for Venus, and four hundred and forty-two for Saturn.",
    "Planets_2": "In twenty twenty-one, a team at University College London proposed nested rings for the Sun, Moon and planets.",
    "Planets_3": "Its authors say it matches clues on the big wheel and in the writing. A lone sixty-three tooth wheel gets a job: Venus.",
    "Debate_1": "In twenty twenty-five, two researchers in Argentina simulated it, using errors measured on the surviving wheels.",
    "Debate_5": "Also debated: was one front ring marked for a three hundred and sixty-five day year, or a lunar year of about three hundred and fifty-four days?",
    "Debate_6": "And its age: estimates run from the late two hundreds B C to about sixty B C, near the sinking.",
}

# sahne -> (bölüm adı, kamera planı, ekranda, açılan/kapanan soru)
SAHNE = {
    "Hook": ("What was it?", "yakın (paslı parça) → hafif geri; seçenek kartları", "parça A'nın bizim çizimimiz, A/B/C, geri sayım",
             "S1 açılır: bu ne? (kapanış: Close_0)"),
    "Computer": ("A computer?", "parça çevresinde yavaş yay", "1959 başlık kartı, 'program yok', 'ilk mi?'",
                 "ama: etiket kanıt değil → ne bulundu?"),
    "Evidence": ("What survives", "geri → parça A kesiti → üç katman örneği", "82 parça, 30 dişli, kutu ölçüsü, tarama, renk anahtarı",
                 "bu yüzden: dişler sayılabiliyor → S2: sayılar ne söylüyor?"),
    "Gears": ("The gear trick", "karşıdan, iki dişli → zincir → kırık yay", "20/40, oran, 'ratios multiply', yay + oturtulan çember",
              "bu yüzden: gerçek zincir"),
    "Moon": ("The Moon train", "patlatılmış düzenek, zincir boyunca yakın", "64/38, 48/24, 127/32, sayaç 254 / 19 yıl",
             "S2 kapanır (254) → ama Ay düzgün gitmez: S3"),
    "Wobble": ("Pin and slot", "arkadan çok yakın: pim-yuva → geri: taşıyıcı çark", "pim, yuva, 1.1 mm, hız göstergesi, ~9 yıl",
               "S3 kapanır; tema: tek büyük çark (Eclipse'te geri döner)"),
    "Calendar": ("The back: calendar", "arkaya dönüş, üst kadran yakın", "235 ay, 5 tur, pim, Korint, 4 yıl oyun kadranı",
                 "bu yüzden aynı yüzde tutulmalar"),
    "Eclipse": ("Eclipses", "alt kadran → büyük 223 çark → küçük kadran", "223 ay, Σ/H işaretleri, +0/+8/+16",
                "ama: ön yüzde gezegen yazıları → S4: gezegenler?"),
    "Planets": ("The planets: a proposal", "öne dönüş; kesik halkalar; zirve: tüm düzenek geri çekilmiş dönüyor",
                "462/442, kesik çizgili halkalar, r1, 'proposal'", "S4 kapanır (öneri). Görsel zirve → ama gerçekten döner miydi?"),
    "Debate": ("Open questions", "dişli yakın (abartılı hata) → ön halka → zaman çizgisi", "2025 ön baskı 30 deneme %90, 365/≈354, İÖ ~200–60",
               "S5 açılır ve 'açık' olarak kapanır"),
    "Close": ("Your guess", "bütün düzenek yavaş dönüş → sıradaki: vinç", "A/B/C, C seçili; ana cümle; soru; sıradaki video",
              "S1 kapanır; izleyiciye soru; köprü"),
}

META = {
    "baslik": "The 2,000-Year-Old Computer From a Shipwreck",
    "notlar": """- **Biçim:** gerçek vaka / "Gerçek mi?" (omurga G). Görünüm A "atölye".
- **ABT:** Bir batıktan çıkan paslı bronzda dişliler vardı VE taramalar dişlerini saydırdı, AMA makinenin çoğu kayıp, BU YÜZDEN hangi çarkın ne hesapladığını (takvim, Ay, tutulma) güvenle söyleyip gerisini (gezegenler, çalışıp çalışmadığı) öneri ve tartışma olarak gösteriyoruz.
- **Kanca (seçilen):** olayın kendisi + izleyicinin tahmini (A saat / B yön aracı / C gökyüzü modeli) + geri sayım; sonda tahmine dönüş.
  Elenen 1: "This machine knew when an eclipse could happen" (vaat erken ve kesin; merak boşluğu küçük).
  Elenen 2: "Why would anyone cut a wheel with 127 teeth?" (güçlü ama ilk 5 sn'de yabancı soru; Moon_4'te yeniden kanca olarak kullanıldı).
- **Döngü defteri:** S1 "bu ne?" Hook_3 → Close_0 · S2 "dişler ne söylüyor?" Evidence_4 → Moon_2/3 · S3 "Ay düzensiz" Wobble_0 → Wobble_6 · S4 "gezegenler?" Planets_0 → Planets_4 · S5 "gerçekten çalışır mıydı?" Debate_0 → Debate_4 (cevap: açık).
- **Zirve:** Planets_5, soluk ve kesik parçalar tamamlanıp bütün düzenek ilk kez birlikte döner (5,5 sn sözsüz).
- **Ana cümle:** Close_2.""",
}
