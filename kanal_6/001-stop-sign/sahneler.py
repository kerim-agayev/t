"""Kanal 6, video 1: Stop Signs Weren't Always Red. Kaynaklar ARASTIRMA.md; sahne planı plan.py; çizim sahne/*.js.

(kanal_6/ içinde) .venv/Scripts/python araclar/zaman.py 001-stop-sign taslak
Metin değişince: zaman.py -> kare.py -> belge.py yeniden."""

TEXT = {
    "Hook": [
        "You know this shape: eight sides, bright red, one word.",
        "But for almost thirty years, the standard American stop sign was yellow.",
        "So why yellow? Make a guess before we open the old rulebooks.",
        "A: nobody had thought of red. B: red paint kept fading. C: red was too hard to see at night.",
        "Pick your letter now.",
    ],
    "Chaos": [
        "Go back to the 1910s, years before there was a national rulebook for road signs.",
        "Federal highway history puts the first stop sign in Detroit, in 1915.",
        "And one historian of these rules found little coordination from one place to the next.",
    ],
    "Trip": [
        "In 1922, three men from Minnesota, Wisconsin and Indiana toured several states, hunting for a common system.",
        "In 1923, a regional group of state highway departments heard their findings and agreed on a plan.",
        "A circle meant a railroad crossing. An octagon meant stop. Diamonds and squares asked for caution.",
        "And the color? Not yellow, and not red. In that plan, signs were black on white.",
    ],
    "Shape": [
        "So why eight sides? You'll often hear this: the more sides a sign has, the greater the danger.",
        "The circle, with endless sides, marks railroads. Next comes the eight-sided stop. Then the diamond, with four.",
        "But a square has four sides too, and it got a different job. Counting sides can't tell those two apart.",
        "The ranking itself is documented. One historian says circles and octagons got the top spots partly for wasting the most material.",
        "They would also be the shapes installed least often.",
        "And since signs were barely lit, the idea was that drivers could read the shape when they couldn't read the words.",
    ],
    "Code": [
        "Color is where it gets strange. In December 1924, a national street and highway safety conference met in Washington.",
        "Its chairman was the Secretary of Commerce, Herbert Hoover.",
        "The conference recommended a color code, and in it, red meant stop.",
        "It called for white lettering on red, and for red stop signs at the entrances to through highways.",
        "That is today's color scheme, thirty years early. So cross out answer A.",
    ],
    "Yellow": [
        "But a few weeks earlier, the state highway officials had made a different choice.",
        "For signs that light up, they chose red. For signs that don't, they advised a light background, preferably lemon yellow.",
        "Their reason: an unlit sign only works if drivers can see it at night, in their headlights.",
        "In 1927, the first national manual, written for rural highways, showed it: a yellow octagon with a black STOP.",
    ],
    "Night": [
        "But black on yellow had its own night problem: the black letters couldn't be made to glow.",
        "So some signs got a black band across the middle, with STOP in white. That made three colors.",
        "In 1930, a national manual for city streets recommended red letters on yellow instead.",
        "Why not white on red? At night, it said, the red wasn't clearly visible, and lit letters showed white, not red.",
        "In 1935, the first manual for both city streets and highways kept stop signs yellow, with black or red letters.",
        "On signs lit by reflectors, little red ones were meant to spell out STOP.",
        "The same manual said government tests had confirmed that black on yellow was the best color combination.",
    ],
    "Turn": [
        "Then, in September 1954, a short update to the national manual turned the stop sign red, with white letters.",
        "It also explained the yellow. That choice, it said, is generally understood to rest largely on one thing.",
        "By that account, there were no red pigments that wouldn't fade in the open. That's answer B.",
        "But notice those words: generally understood. This is 1954, explaining a decision made decades earlier.",
        "The earlier reasons we saw are about something else: what a driver could actually see.",
        "Both may have mattered. In the period documents I opened, night visibility appears in 1924, fading in 1954.",
    ],
    "Why": [
        "California hadn't waited. It had solved the durability problem with porcelain enamel and used red for years.",
        "By 1954, dependable red finishes had arrived, and highway departments appeared to be leaning toward red.",
        "A federal history adds that the new fade-resistant finishes could also provide visibility at night.",
        "Red also matched the red traffic light. Stop signs still had to be lit or reflective, at least in their letters.",
        "Yellow was dropped, along with the versions with contrasting bands. Extra messages like STATE HIGHWAY were banned.",
        "Here's the twist. That same update added a new sign to the national manual: yield. And yield was yellow.",
        "Yield didn't change to red and white until 1971.",
    ],
    "World": [
        "So is the red octagon universal? Not quite.",
        "A United Nations treaty on road signs, from 1968, offered countries two designs for stop.",
        "One is a red octagon with white lettering. The other is a circle with a red border and a triangle inside.",
        "And Japan's stop sign is neither: a red triangle pointing down. Newer ones add the word STOP.",
    ],
    "Close": [
        "So back to the sign on your corner. The red you obey without thinking had to win twice.",
        "People had to be able to see it. And the color had to last.",
        "What everyday object do you think used to look completely different? Tell me in the comments.",
        "Next time: the keyboard under your fingers. Was it really built to slow you down?",
    ],
}

# Cümleden sonra ek mola (sn): izleyicinin tahmini için geri sayım
ARA = {"Hook_4": 3.0}

# Yalnız ElevenLabs'e gider; altyazıda görünmez. Cümlelerin yarısından azında, art arda tekrar yok.
DUYGU = {
    "Hook_1": "[mysterious]", "Hook_2": "[playfully]", "Hook_4": "[warmly]",
    "Chaos_0": "[thoughtful]", "Trip_0": "[curious]", "Trip_3": "[surprised]",
    "Shape_0": "[curious]", "Shape_2": "[amused]", "Shape_5": "[thoughtful]",
    "Code_0": "[mysterious]", "Code_3": "[impressed]", "Yellow_0": "[serious]",
    "Night_0": "[thoughtful]", "Night_3": "[curious]",
    "Turn_0": "[dramatic]", "Turn_3": "[suspenseful]", "Turn_5": "[serious]",
    "Why_0": "[amused]", "Why_5": "[surprised]",
    "World_0": "[curious]", "World_3": "[impressed]",
    "Close_0": "[warmly]", "Close_3": "[playfully]",
}

# Sese farklı yazılış (yıllar sözcükle, büyük harfli sözcükler küçük); altyazı TEXT'ten gelir.
_OKUNUS = {
    "1910s": "nineteen-tens", "1915": "nineteen fifteen", "1922": "nineteen twenty-two",
    "1923": "nineteen twenty-three", "1924": "nineteen twenty-four", "1927": "nineteen twenty-seven",
    "1930": "nineteen thirty", "1935": "nineteen thirty-five", "1954": "nineteen fifty-four",
    "1968": "nineteen sixty-eight", "1971": "nineteen seventy-one",
    "STATE HIGHWAY": "State Highway", "STOP": "stop",
}


def _sesle():
    sonuc = {}
    for sahne, satirlar in TEXT.items():
        for i, metin in enumerate(satirlar):
            yeni = metin
            for a, b in _OKUNUS.items():
                yeni = yeni.replace(a, b)
            if yeni != metin:
                sonuc[f"{sahne}_{i}"] = yeni
    return sonuc


SESLE = _sesle()

SAHNE = {
    "Hook": ("Tanıdık nesne, sonra çelişki ve izleyicinin tahmini", "Standart levha sarıydı; neden?"),
    "Chaos": ("Ulusal kural yokken", "Ortak sistem nasıl kuruldu?"),
    "Trip": ("1922 gezisi ve 1923 planı", "Şekil seçildi; renk siyah-beyaz"),
    "Shape": ("Neden sekiz kenar: yaygın anlatım sınanır", "Kenar sayısı tek başına açıklamıyor"),
    "Code": ("1924 konferansı kırmızıyı önerdi", "A şıkkı elenir"),
    "Yellow": ("Birkaç hafta önce eyalet yetkilileri sarıyı seçmişti", "Gece görünürlüğü"),
    "Night": ("Sarının da gece sorunu: bant, kırmızı harf, düğme", "1935: sarı-siyah en iyi bileşim"),
    "Turn": ("Zirve: 1954'te kırmızı ve solma açıklaması", "B sonradan, C erken"),
    "Why": ("1954'te neden o an; yield ters köşesi", "Yield 1971'e dek sarı"),
    "World": ("Sekizgen evrensel mi?", "Hayır: antlaşmada iki model, Japonya"),
    "Close": ("Açılış karesine dönüş, ana cümle, soru", "QWERTY köprüsü"),
}

META = {
    "baslik": "Stop Signs Weren't Always Red",
    "omurga": "İ (iz sürme) + mit sınaması (A/B/C tahmini)",
    "abt": "Stop signs are red today AND we obey them without thinking, BUT for almost thirty years the standard one "
           "was yellow, THEREFORE we follow the old rulebooks to see what had to change.",
    "kanca": [
        ("H1 (seçildi)", "You know this shape: eight sides, bright red, one word. But for almost thirty years, the "
         "standard American stop sign was yellow.",
         "Herkesin bildiği nesne, ilk saniyede ekranda soru, sonra tek ve belgeli çelişki."),
        ("H2", "There is nothing wrong with this sign. A hundred years ago, there would have been.",
         "Reddedildi: belirsiz ve 'yanlış olurdu' iddiasının kaynağı yok."),
        ("H3", "In 1924, a national conference said stop signs should be red. So why did they turn out yellow?",
         "Reddedildi: A şıkkını baştan ele veriyor ve bağlam istiyor."),
    ],
    "dongu": [
        ("Neden sarı? (Hook_2)", "Yellow_1-2, Night_6, Turn_1-5"),
        ("A / B / C hangisi? (Hook_3)", "A: Code_4; B: Turn_2; C: Yellow_2, Night_3, Turn_5"),
        ("Neden sekiz kenar? (Shape_0)", "Shape_3-5"),
        ("Peki neden 1954'te kırmızı oldu? (Turn_0)", "Why_0-4"),
        ("Bilerek açık bırakılan: klavye (Close_3)", "video 2"),
    ],
}

KAYNAK = {
    "FHWA": "FHWA, MUTCD tarihi (mutcd.fhwa.dot.gov/kno-history.htm), ikincil (resmi kurum özeti)",
    "H1": "H. Gene Hawkins Jr., ITE Journal, Temmuz 1992 (1. bölüm), yazar / ikincil",
    "H3": "H. Gene Hawkins Jr., ITE Journal, Kasım 1992 (3. bölüm), yazar / ikincil",
    "K1924": "First National Conference on Street and Highway Safety raporu, 15-16 Aralık 1924 (ROSA P 73357), birincil",
    "R1927": "AASHO kırsal yol işaretleri el kitabı, Ocak 1927 (ROSA P 75572), birincil",
    "S1930": "Manual on Street Traffic Signs, Signals and Markings, 15 Eylül 1930 (ROSA P 73360), birincil",
    "M1935": "MUTCD 1935, Eylül 1937 baskısı (ROSA P 75590), birincil",
    "M1954": "1954 Revisions to the MUTCD, Eylül 1954 (ROSA P 75598), birincil",
    "VIYANA": "Convention on Road Signs and Signals, Viyana, 8 Kasım 1968 (UNTS cilt 1091), birincil",
    "JAPON": "Japonya polis broşürü (Kyoto) ve MLIT belgesi (13.04.2017), birincil",
    "TEXAS": "Texas Section ASCE, yield levhasının gelişimi (texasce.org), ikincil",
    "J1925": "Joint Board on Interstate Highways raporu, 30 Ekim 1925 (Wikisource dökümü), birincil",
    "MOEUR": "Richard C. Moeur, Manual of Traffic Signs: Were Yield signs ever yellow? (trafficsign.us), yazar",
    "PI": "99% Invisible (NYT Magazine'deki 'kenar sayısı' anlatımını aktarır), ikincil",
    "FOTO": "Wikimedia Commons fotoğrafı (ayrıntı GORSELLER.md)",
    "MUTCD11": "Güncel MUTCD, 11. baskı, Bölüm 2B, birincil",
    "-": "olgu iddiası yok (soru veya yönlendirme)",
}

# cümle: (düzen, hareket, ekranda ne var, damga, kaynak anahtarları)
# damga: B = original document, Y = recreation, P = popular explanation, F = fotoğraf / harita künyesi
_P = {
    "Hook_0": ("foto", "yaklaşma+çizim", "Bugünkü dur levhası fotoğrafı; sekiz kenar tek tek çizilir; WAS IT ALWAYS RED?, 8 SIDES, RED, 1 WORD", "F", "FOTO MUTCD11"),
    "Hook_1": ("levha", "boya+zaman çizgisi", "Levha rulo gibi sarıya boyanır; 1927-1954 çizgisi; ALMOST 30 YEARS; YELLOW", "Y", "R1927 M1954 H1"),
    "Hook_2": ("belge", "kapak düşmesi", "WHY YELLOW?, sarı levha; 1927, 1930 ve 1954 el kitabı kapakları", "B Y", "R1927 S1930 M1954"),
    "Hook_3": ("kart", "sırayla gelme", "A/B/C tahmin kartları ve küçük çizimleri", "-", "-"),
    "Hook_4": ("kart", "geri sayım", "PICK ONE; 3-2-1 halkası", "-", "-"),
    "Chaos_0": ("foto", "geri çekilme", "Detroit sokağı (1905-1915) nokta baskı; 1910s; NO NATIONAL RULEBOOK", "F", "FOTO H1 FHWA"),
    "Chaos_1": ("alıntı", "kayarak giriş", "Aynı fotoğraf baskısı ('no sign shown'); FHWA cümlesi; DETROIT; 1915", "Y", "FHWA H1"),
    "Chaos_2": ("harita", "parçaların ayrılması", "Hawkins alıntısı; ABD haritasının parçaları ayrılır (benzetme, ekranda recreation); PLACE TO PLACE", "Y", "H1"),
    "Trip_0": ("harita", "eyalet vurgusu", "FALL 1922; Minnesota, Wisconsin, Indiana ve üç ad", "F", "H1 FHWA"),
    "Trip_1": ("harita", "kamera yaklaşması", "1923; Mississippi Valley Association of State Highway Departments kartı; PLAN AGREED", "Y", "H1 FHWA"),
    "Trip_2": ("yan-yana", "sırayla belirme", "Daire = demiryolu geçidi, sekizgen = STOP, elmas ve kare = CAUTION", "Y", "H1 FHWA"),
    "Trip_3": ("levha", "eleme", "Boş beyaz sekizgen, siyah kenar; WHAT COLOR?; sarı ve kırmızı numuneler çarpılanır; BLACK ON WHITE", "Y", "H1 FHWA"),
    "Shape_0": ("levha", "kenar sayma", "Boş sekizgenin kenarları 1-8 numaralanır; WHY EIGHT?; MORE SIDES = MORE DANGER?", "P", "PI"),
    "Shape_1": ("şema", "basamak", "Tehlike oku; daire (∞, railroad), sekizgen (8, stop), elmas (4)", "P", "PI H1"),
    "Shape_2": ("yan-yana", "karşılaştırma", "Elmas ve kare, ikisinde de 4; elmas: precaution at all times, kare: now and then, a little extra care", "Y", "H1"),
    "Shape_3": ("şema", "kesme", "THE RANKING: DOCUMENTED, sonra iki kare sacdan daire ve sekizgen kesilir; MOST CUTTING, MOST WASTE; ACCORDING TO HAWKINS", "Y", "H1"),
    "Shape_4": ("şema", "seçme", "Çok sayıda elmas/kare arasında birkaç daire ve sekizgen; 'illustration, not a count'", "Y", "H1 FHWA"),
    "Shape_5": ("gece", "far ışığı", "Gece: yazı okunmaz, sekizgen dış çizgisi seçilir; BARELY LIT", "Y", "FHWA H1"),
    "Code_0": ("belge", "kapak ve dilimler", "1924 konferans raporu kapağı; başlık, Washington D C ve tarih dilimleri", "B", "K1924"),
    "Code_1": ("foto", "kesme kalkışı", "1924 fotoğrafında soldaki Hoover ayrılır; SECRETARY OF COMMERCE; kapaktaki Chairman satırı", "F B", "K1924 FOTO"),
    "Code_2": ("belge", "fosforlu", "Renk kodu satırları; 'Red for Stop' vurgulanır; RED = STOP", "B Y", "K1924"),
    "Code_3": ("belge+numune", "fosforlu", "Beyaz harf ve ana yol girişindeki kırmızı dur levhası satırları; kırmızı numune (colors only)", "B Y", "K1924"),
    "Code_4": ("yan-yana", "ok ve çarpı", "1924 önerisi ve 1954 standardı; 30 YEARS; A kartı çarpılanır", "Y", "K1924 M1954"),
    "Yellow_0": ("yan-yana", "kayarak giriş", "A FEW WEEKS EARLIER: Kasım 1924 eyalet yetkilileri sarı, Aralık 1924 güvenlik konferansı kırmızı", "Y", "J1925 K1924 H1"),
    "Yellow_1": ("gece", "sırayla yanma", "1924 tavsiyesi: ışıklı işarette kırmızı (yanan lamba), ışıksız levhada limon sarısı zemin, siyah yazı", "Y", "J1925"),
    "Yellow_2": ("gece", "yol akışı", "Farlar ışıksız sarı levhayı aydınlatır; 1924 tavsiyesinin gerekçe cümlesi (yeniden dizildi)", "Y", "J1925"),
    "Yellow_3": ("belge", "renk doldurma", "1927 levha çizimi (sarı sonradan eklendi, ekranda yazılı) ve renk maddesi", "B Y", "R1927"),
    "Night_0": ("gece", "halka", "Gece sarı levha; siyah harfler parlamaz; 1930 alıntısı", "Y", "S1930"),
    "Night_1": ("gece", "bant", "Siyah bant kayar, STOP beyaz olur; 1-2-3 renk numunesi", "Y", "S1930"),
    "Night_2": ("belge", "fosforlu", "1930 renk listesi 'Stop: red letters on yellow'; sarı üstüne kırmızı harfli levha", "B Y", "S1930"),
    "Night_3": ("gece-şema", "solma", "1930 gerekçe satırları; kırmızı zemin gecede söner; LETTERS: WHITE, NOT RED", "B Y", "S1930"),
    "Night_4": ("belge", "dizilme", "1935 kapağı ve renk tablosu; siyah harfli ve kırmızı harfli sarı levha", "B Y", "M1935"),
    "Night_5": ("gece", "düğmeler", "Kırmızı yansıtıcı düğmeler STOP yazar; beyazlar siyah kenarın hemen içinde", "Y", "M1935"),
    "Night_6": ("belge", "fosforlu kayma", "1935 metni: devlet testleri, siyah-sarı en iyi bileşim", "B", "M1935"),
    "Turn_0": ("levha", "boya (zirve)", "SEPTEMBER 1954; sarı levha kırmızıya boyanır; 1954 kapağı", "Y B", "M1954"),
    "Turn_1": ("belge", "kamera yaklaşması", "1954 açıklama paragrafı; 'generally understood' satırı vurgulanır", "B", "M1954"),
    "Turn_2": ("kart", "solma", "Solan kırmızı (temsili); 1954 alıntısı; B kartı daire içine", "Y", "M1954"),
    "Turn_3": ("belge+zaman", "geri ok", "'generally understood' büyütülür; 1954'ten 1920'lere ok; DECADES LATER", "B", "M1954 H1"),
    "Turn_4": ("belge", "satır satır", "1924 tavsiyesi (yeniden dizildi), 1930 (kırmızı zemin gecede) ve 1935 (yüksek hızda görme) satırları", "B Y", "J1925 S1930 M1935"),
    "Turn_5": ("zaman", "iğneler", "Zaman çizgisi: gece görünürlüğü 1924 ve 1930, solma 1954; 'in the period documents I opened'", "Y", "J1925 S1930 M1954"),
    "Why_0": ("harita", "belge ve numune", "California; parlak kırmızı numune (temsili); 1954 satırı", "B F", "M1954"),
    "Why_1": ("şema", "dönme", "1954 satırı; yedi levhadan altısı kırmızıya döner (eğilim çizimi, sayım değil)", "B Y", "M1954"),
    "Why_2": ("gece-şema", "farın açılması", "Federal tarih alıntısı (yeniden dizildi); farda parlayan kırmızı levha", "Y", "FHWA"),
    "Why_3": ("şema", "ışık yanması", "Trafik ışığında kırmızı, kırmızı levha; harflerde yansıma; STILL: LIT OR REFLECTIVE", "Y", "M1954 M1935"),
    "Why_4": ("yan-yana", "çarpılama", "Sarı, bantlı ve STATE HIGHWAY yazılı sarı levhalar çarpılanır; 1954 satırı", "B Y", "M1954"),
    "Why_5": ("belge+levha", "fosforlu", "1954 yield maddesi; yeni sarı üçgen, siyah kenarlı", "B Y", "M1954"),
    "Why_6": ("levha", "boya", "Sarı üçgen kırmızı-beyaza döner; 1971", "Y", "MOEUR TEXAS H3"),
    "World_0": ("levha", "küre çizimi", "Kırmızı sekizgen ve küre; UNIVERSAL? NOT QUITE", "Y", "VIYANA JAPON"),
    "World_1": ("kart", "boş yuvalar", "Antlaşma adı ve tarihi (yeniden dizildi); iki boş yuva", "Y", "VIYANA"),
    "World_2": ("yan-yana", "çizim", "Model B,2a ve B,2b (antlaşma metninden çizim)", "Y", "VIYANA"),
    "World_3": ("foto", "kesme kalkışı", "Japonya fotoğrafı; ters kırmızı üçgen ve 止まれ, yeni levhalarda STOP", "F Y", "JAPON FOTO"),
    "Close_0": ("foto", "geri çekilme", "Açılış fotoğrafı tersine açılır; YOUR CORNER, RED, WON TWICE", "F", "FOTO"),
    "Close_1": ("foto", "simge", "SEEN (göz) ve LASTS (güneş)", "F", "S1930 M1954"),
    "Close_2": ("kart", "çerçeve çizimi", "İzleyiciye soru ve boş çerçeve", "-", "-"),
    "Close_3": ("şema", "tuşlar", "QWERTY klavye çizimi; BUILT TO SLOW YOU DOWN?", "Y", "-"),
}
PLAN = {k: dict(zip(("duzen", "hareket", "ekran", "damga", "kaynak"), v)) for k, v in _P.items()}
