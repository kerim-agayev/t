# Kanal 3: "Zor sanılan, kolay fikirler"

## Visual toolkit: boards + 3D in every video (user, 2026-12-03; mandatory, overrides older single-style notes)
The channel started as whiteboard / darkboard sketch only. Now every video mixes tools: keep the channel's board/sketch look where it explains best (diagrams, numbers, steps), and add **moving 3D** (Blender, Three.js) for the key objects, events and the visual peak, plus other installed skills where they fit (`bang-motion`, `map-animation`, `still-image-editing`, `manim-*`, `earshot`, `hareketli-sahne`). Pick the tool per scene; plan at least one strong 3D moment in the first 30 s. Why: videos with 3D get watched more (user observation; check against Studio retention). Render budget, GPU guard and rights rules still apply.

Bu klasör üçüncü, bağımsız kanal. `kanal/` ve `kanal_2/` dosyalarını değiştirme. Kullanıcı tercihleri (kısa Türkçe cevap, az token, video dili İngilizce, onaylı adımlar, anahtar yazma yasağı) kökteki `CLAUDE.md` içinde.

## Language (user, 2026-11-30)
Talk to the user **only in Turkish** (short). Write **everything else in English** to save tokens: .md files (CLAUDE.md, DEVAM.md, research, script, package notes), code and comments, commit messages, memory, agent prompts. Translate an older Turkish file only when rewriting it anyway. Overrides older notes.

## KATI KURALLAR (kullanıcı, 2026-11-29)
İstisnasız geçerli; bu dosyada veya görev metinlerinde çelişen eski not varsa bu bölüm üstündür. Yapılamayan denetim gizlenmez, kullanıcıya yazılır. Token tasarrufu için doğruluk ve uyum denetimi atlanmaz.

**1. Doğru bilgi: izleyiciye yanlış bilgi verilemez**
- Her olgu, sayı, tarih, ad ve alıntı (anlatım, ekran yazısı, grafik, çizim, başlık, kapak, açıklama, sabit yorum) açılıp okunmuş gerçek kaynağa dayanır. Asıl kaynağı ve eleştiriyi ya da farklı görüşü ara.
- `ARASTIRMA.md`: iddia, kaynak, düzey (birincil / yazar / ikincil / özet), tarih. Hafıza, arama özeti, konu listesi ve eski not doğrulama sayılmaz.
- Doğrulanamayan videoya girmez veya açıkça "bilinmiyor / tartışmalı" diye söylenir. Uydurma sayı, alıntı, olay, diyalog yok. Verinin ve modelin sınırı söylenir.
- 1. onaydan önce iki denetim: kendi cümle-kaynak karşılaştırman ve sonuçlarını görmeyen bağımsız denetçi alt ajan. Bulguyu asıl metinden doğrula; değişen cümleyi yeniden denetle.
- Güncel veri yayın günü yeniden kontrol edilir.

**2. Seslendirme görüntüyle uyuşur**
- Her cümlede ekranda o anda anlatılan şey görünür. Sayı, ad, yön, renk, adet ve sıra; ses, ekran ve kaynakta aynıdır.
- Görüntü, kaynağın desteklemediği bir şey iddia etmez. Temsili çizim ve yeniden kurgu ekranda etiketlenir.
- Sahne tablosunda her cümlenin karşısında ekran ve kaynak yazar.
- Onaydan önce her cümlenin karesine tek tek bak. Final videoda yeniden: cümle kareleri, geçişlerde hareketli kare, sesi yazıya dökerek senkron denetimi.
- Metin değişirse ses, zaman çizelgesi, görüntü, `altyazi.srt` ve bölümler birlikte yenilenir.

**3. Ses**
- Her cümle yazıya dökülüp metinle karşılaştırılır (sayı, yıl, özel ad, dil kayması, eksik veya fazla sözcük). Sorunlu cümle yeniden üretilir.

**4. Dürüst teslim**
- Yapmadığın denetimi yaptım deme. Claude sesi kulakla dinleyemez, videoyu gerçek zamanlı izleyemez: teslimde bunu ve kontrol edilmeyenleri yaz; kullanıcı yayından önce baştan sona izler.
- Başlık, kapak ve açıklama videoda olmayanı vaat etmez.
- Eski videolar bu denetimlerden geçmiş sayılmaz; yayınlanacaksa eksik olanı söyle.
- Yayından sonra hata fark edilirse hemen bildir ve düzeltme öner (sabit yorum, açıklama notu, gerekirse yeniden yükleme).

**5. Altyazı**
- Uzun videoda görüntüye altyazı yazılmaz; yalnız `altyazi.srt` üretilir, kullanıcı YouTube'a yükler. Ekran etiketleri ve başlıklar kalabilir.
- Karenin alt %15'ine önemli içerik koyma (izleyicinin açtığı altyazı orayı kapatır).
- Motor hâlâ altyazı çiziyorsa (`tahta.py` / `marj.py` `say`, HTML `ui.js`) yeni videodan önce kapat. Bitmiş videoyu istenmeden yeniden üretme. Shorts'ta görüntüye altyazı yalnız kullanıcı isterse.

**6. Haklar, güvenlik, onay**
- Görsel, müzik, ses efekti, font ve 3D modelin lisansı belli olmalı; gereken atıf `PAKET.md` içinde. Belirsizse kullanma. Fotoğraf veya belge uydurulmaz; gerçek sanılacak yapay görsel yok.
- Kişi veya şirket hakkında doğrulanmamış suçlama, sağlık / yatırım / hukuk öğüdü yok.
- `PAKET.md` yayın listesine: YouTube'un yapay veya değiştirilmiş içerik beyanı kuralını yayın günü kontrol et.
- İki onay kapısı: onaysız ElevenLabs sesi ve video üretme. Üretmeden önce ortak krediyi sorgula.
- Anahtar yalnız `t/.env` içinde. Video dosyası GitHub'a gönderilmez. Commit ve push yalnız istenince.
- Bu bilgisayarda aynı anda tek ağır iş; başka oturumun süreçlerine ve kanal klasörlerine dokunma.

## Karakter gerekiyorsa (kullanıcı, 2026-11-29)
`../.claude/skills/cizgi-karakter/SKILL.md` (basit kod figürü veya canlandırılan ayrıntılı karakter). **Kullanıp kullanmayacağına videoyu yapan oturum karar verir:** her videoda zorunlu değil; varsayılan basit figür, ayrıntılı karakter yalnız gereken sahnelerde.
**Görsel gerektiğinde (kullanıcı, 2026-11-29):** İngilizce prompt ve dosya adlarını kullanıcıya yaz, hangi klasöre koyacağını söyle; görselleri o üretip verir. Yalnız video gerçekten gerektiriyorsa iste. Yalnız çizim ve karakter; fotoğraf veya belge ürettirme. `yesil-kazak` karakteri ve videoları yalnız denemeydi.

## Niş ve vaat (2026-11-27)
- **Niş:** oyun teorisi, ekonomi, istatistik, fizik/biyoloji, bilgisayar: **kulağa zor gelen ama küçük bir modelle kolaylaşan** fikirler.
- **İzleyici:** meraklı, ders almamış veya derste anlamamış İngilizce izleyici.
- **Vaat:** "Zor sanıyordun; sonunda kendin anlatabileceksin." Formül yok veya en sonda, tek satır.
- **Süre:** 8-10 min when the topic supports it, some videos 10-15 min, never padded (root `CLAUDE.md`, "Video length"). Bir video = bir fikir.
- **Ad adayları (müsaitliğine bakılmadı):** Suddenly Simple, The Small Model, Oh That's It.
- **Kanal 2 ile sınır:** mahkûm ikilemi, Monty Hall, doğum günü, taban oranı, kumarbaz yanılgısı, ortak mallar, ültimatom, Schelling orada; burada yapma.

## Veri ve sınırları
- 2026-11-27 web taraması: karmaşık konuları anlatan büyük kanallar var (Kurzgesagt, 3Blue1Brown, Vox), yani rekabet güçlü. **İzlenme, gelir ve tek tek başlık talebi ölçülmedi**; kaynakların çoğu pazarlama blogu.
- Fark: her videoda aynı "elle sayılabilen küçük model" ve modelin sınırının söylenmesi.
- İlk 8 videodan sonra sırayı YouTube Studio verisine göre değiştir.

## Görsel tarz (öneri; ilk videoda 2-3 örnek kareyle onaylat)
- **"Masa üstü model":** yukarıdan görülen düz renkli masa; sayılabilir parçalar (bilye, jeton, kart, oyuncak araba, blok). Parçalar hareket eder, sayaçlar canlı değişir. Kalem yalnız ok ve not için.
- Kanal 1 (tahta/uzay) ve kanal 2 (defter) ile aynı renk, zemin ve yazı düzeni olmasın.
- Aynı nesne video boyunca aynı anlamı taşır. Sayılar ekranda hesaplanır; elle uydurulmuş grafik yok.
- Kodlanmadı: masa teması ve parça sınıfları ilk videoda yazılacak.

## Hikâye omurgası (`hikaye-senaryo` skill'i ile)
Ortak iskelet:
1. **Kanca:** imkânsız görünen sonuç, ekranda (ilk 5 sn).
2. **Tahmin:** izleyici cevabını seçer.
3. **Küçük model:** en az parçayla kur; terim henüz yok.
4. **Ama:** model beklentiyi bozar. **Bu yüzden:** bir parça ekle veya say (2-3 tur).
5. **"Aha" (zirve):** tek karede neden; giriş görüntüsüne dön.
6. **Adı şimdi söyle:** terim ödül olarak gelir.
7. **Gerçek dünya + sınır:** modelin nerede tutmadığı.
8. **Bitiş:** tek cümle (videonun ABT özeti) + izleyiciye soru.

| Kod | Omurga | Fark |
|---|---|---|
| Y | Yanlış inanç (Muller) | yaygın cevabı söylet, sınat, çürüt |
| M | Model kur | parça ekledikçe ama / bu yüzden zinciri |
| G | Gizem | "bu nasıl mümkün?" → yetmeyen fikir → zekice çözüm → sınama |

Örnek ABT (Braess, #21): "Daha çok yol trafiği azaltır sanırız **ve** yeni yol yaparız, **ama** herkes kendi için en hızlı yolu seçer, **bu yüzden** bazı ağlarda yeni yol herkesi yavaşlatır."

Denetim: skill'deki "ama / bu yüzden", ABT, döngü defteri, yeniden kanca, bilgi boşluğu, SUCCESs, Mayer.

## Doğruluk kuralları
- Her videodan önce birincil kaynak (makale, ders kitabı, resmi kurum). Uydurma sayı ve alıntı yok.
- Model ile gerçek dünyayı ayır: "bu modelde" de.
- **#21:** Braess matematikte gösterilir; Seul ve 42. Cadde örneklerinde kanıt zayıf ve başka etkenler var, "kanıtladı" deme.
- Ekonomi, aşı ve siyaset yakın konularda taraf tutma; yatırım veya sağlık öğüdü verme.

## Topic list (32: 14 kept of the first 50 + 18 added 2026-12-03; numbers unchanged, gaps are removed rows)
Alan: O oyun/strateji, P para/ekonomi, S sayı/olasılık, D doğa, B bilgisayar. Durum: **✓** temel nokta 2026-11-27 aramasında görüldü (özet düzeyi); **⚠** tartışmalı veya sık yanlış anlatılan; boş = doğrulanmadı. Başlıklar taslak.

| # | Alan | Başlık | Küçük model / görsel | Omurga | Durum |
|---|---|---|---|---|---|
| 1 | O | When Does Nobody Want to Move Alone? | yolun sağı mı solu mu? Nash dengesi | Y | ✓ |
| 2 | P | Where Does New Money Come From? | iki sütunlu banka defteri: kredi yazılınca mevduat doğar | Y | ✓ |
| 3 | D | Why GPS Needs Einstein: Clocks Off by 38 Microseconds a Day | uydu saati ile cep saati; günde yaklaşık 38 mikrosaniye | G | ✓ |
| 9 | D | Cold Coffee Could Reheat Itself. Why Doesn't It? Entropy | iki kutuda zıplayan toplar: entropi | M |  |
| 13 | S | Drop Marbles Through Pins and a Bell Curve Appears. Why? | çivili tahtadan düşen bilyeler | M |  |
| 14 | D | Alan Turing's Idea: Two Chemicals That Could Draw Zebra Stripes | yayılan ve bastıran iki madde (Turing) | G |  |
| 16 | O | Game Theory of Penalty Kicks: Why Random Can Be Smartest | penaltı: kaleci ile atıcı | M |  |
| 19 | D | The Same Sunlight Makes a Blue Sky and a Red Sunset. Why? | kısa dalga daha çok saçılır | M |  |
| 21 | O | Add a Road, and All 4,000 Drivers Get Slower? Braess's Paradox | 4000 arabalık oyuncak harita; yol ekle, herkes yavaşlasın | Y | ✓ |
| 25 | B | Gradient Descent: How AI Learns by Walking Down a Foggy Hill | sisli tepede aşağı adım: gradyan inişi | M |  |
| 29 | D | Steel Sinks, Steel Ships Float. Weigh the Spilled Water to See Why | taşan su tartılır | M |  |
| 39 | D | Wings Push Air Down: How a Heavy Plane Really Stays Up | havayı aşağı iten kanat; yaygın yanlış açıklama | Y | ⚠ |
| 45 | B | Fourier's Trick: Spinning Sticks That Pull Notes Out of Noise | dönen çubuklardan dalga (Fourier) | M |  |
| 49 | D | One Photon at a Time, and Stripes Still Appear: Double Slit | nokta nokta beliren desen; yorum tartışmalı | G | ⚠ |
| 51 | S | Greenland Looks as Big as Africa. Africa Is 14 Times Bigger | orange peel won't lie flat; 3D globe unrolls to Mercator, Greenland shrinks back (Gauss) | Y | ✓ |
| 53 | S | 43 Quintillion Rubik's Cube Positions, All Solvable in 20 Moves | 3D cube scrambles; position count, superflip needs 20; 2010 proof (35 CPU-years) | G | ✓ |
| 54 | D | 1940: The Tacoma Bridge Twisted Apart, but Not From Resonance | 3D deck twisting in wind; swing-push resonance vs self-excited flutter (Billah & Scanlan 1991) | Y | ✓ ⚠ |
| 55 | S | 350,757 Coin Flips Show a Toss Isn't Quite 50-50 | 3D coin wobbles (precession), lands same side ~50.8%; heads vs tails still 50% | Y | ✓ |
| 56 | D | Race 3 Balls Down 3 Ramps: Why the Straight One Loses | 3D ramps race: straight, steep curve, cycloid wins (brachistochrone, Bernoulli 1696) | G | ✓ |
| 57 | D | In 1985, a Spinning Nut in Space Kept Flipping Over. Why? | 3D wing nut / phone spun about 3 axes; middle axis flips (intermediate axis theorem) | G | ✓ ⚠ |
| 58 | D | An Empty Bike Balances Itself. It's Not the Spinning Wheels | 3D riderless bike steers into its fall; 2011 no-gyro, no-trail test bike | Y | ✓ |
| 60 | D | Metronomes Sync by Themselves. In 2000, a Bridge Did Too | metronomes on a rolling board fall into step; Millennium Bridge walkers sway in step | M | ✓ |
| 61 | D | Let Go of a Hanging Slinky. Why Doesn't the Bottom Fall? | 3D slow-motion drop; collapse wave travels down, bottom waits (~0.3 s in one study) | G | ✓ |
| 62 | D | Make a Person 10 Times Taller and Their Bones Can't Hold. Why? | 3D cubes scale: weight x1000, bone area x100 (Galileo 1638) | M | ✓ |
| 63 | S | Drop Needles on Lined Paper and Pi Appears. Why? | 3D needles rain on lines, crossing count turns into pi; Lazzarini's too-perfect 1901 result | M | ✓ |
| 64 | B | 10,000 Dominoes Added Two Numbers. That's How Your Computer Works | 3D domino OR/AND gates, then a falling 4-bit adder (Parker 2012) | M | ✓ |
| 66 | D | Why Sunflower Seeds Spiral in Fibonacci Numbers (Mostly) | seeds placed at 137.5° vs slightly off, gaps open; 2016 citizen count: not all Fibonacci | Y | ✓ |
| 67 | D | The Butterfly Effect Began With One Rounded Number in 1961 | two 3D double pendulums diverge; Lorenz's 0.506127 vs 0.506 rerun | G | ✓ |
| 68 | D | How Roberto Carlos's 1997 Free Kick Bent So Late | 3D spinning ball, Magnus force, path curls tighter as it slows (2010 "spinning ball spiral") | G | ✓ ⚠ |

Rows #51+ added 2026-12-03 (score >= 90 on the shared rubric, core fact and demand checked by web search at summary/abstract level; titles scored 90+ with `video-basligi`). 18 of 36 free slots filled: no other candidate honestly reached 90. Still verify every claim from primary sources per video. Notes: #54 a minority still models it with nonlinear resonance, say so; #57 the "kept secret" story is unverified, do not use; #63 call Lazzarini's result "suspiciously exact", not "faked"; #68 some physicists call the kick a near-unrepeatable fluke; #61 0.3 s is one study's slinky, not universal; #62 is a model ("in this model").
Dropped below 90 (do not re-propose without new angle): 52! deck order (89), Gömböc (topic 90, no 90+ title), Seven Bridges (88), Galton's ox (88), wagon-wheel effect (87), bullwhip effect (86), paper folding (close to removed #8).

Sources for new rows:
- #51: https://npr.org/2026/01/07/nx-s1-5668482/greenland-mercator-map-size-distortion, https://www.wolfram.com/language/11/geo-computation/area-distortion-by-a-projection.html
- #53: https://cube20.org/
- #54: https://legacy-www.math.harvard.edu/archive/21b_fall_03/tacoma/physicstoday.pdf (Billah & Scanlan, Am. J. Phys. 59, 118, 1991)
- #55: https://arxiv.org/abs/2310.04153 (JASA 2025)
- #56: https://mathshistory.st-andrews.ac.uk/HistTopics/Brachistochrone/
- #57: https://en.wikipedia.org/wiki/Tennis_racket_theorem, https://thatsmaths.com/2019/12/12/the-intermediate-axis-theorem/
- #58: https://www.scientificamerican.com/article/self-stable-bike/ (Kooijman et al., Science 332, 339, 2011)
- #60: https://en.wikipedia.org/wiki/Millennium_Bridge,_London, https://plus.maths.org/content/millennial-wobbles, Pantaleone Am. J. Phys. 70, 992 (2002) doi:10.1119/1.1501118
- #61: https://ar5iv.labs.arxiv.org/html/1110.4368 (Cross & Wheatland), https://vanderbei.princeton.edu/tex/slinky/slinky.pdf
- #62: https://galileoandeinstein.phys.virginia.edu/lectures/scaling.html
- #63: https://en.wikipedia.org/wiki/Buffon%27s_needle_problem, https://www.gtfp.cs.rhul.ac.uk/pulskamp/Buffon/lazzarini.pdf
- #64: https://en.wikipedia.org/wiki/Domino_computer
- #66: https://pmc.ncbi.nlm.nih.gov/articles/PMC4892450 (Swinton & Ochu 2016)
- #67: https://aps.org/publications/apsnews/200301/history.cfm, https://www.technologyreview.com/2011/02/22/196987/when-the-butterfly-effect-took-flight/
- #68: https://physicsworld.com/a/brazilian-wondergoal-was-no-fl/ (Dupeux et al., New J. Phys. 2010, doi:10.1088/1367-2630/12/9/093004)

Removed 2026-12-03 (scored < 80 on the shared rubric; do not re-propose): #4 Better in Both Boxes, Worse When Combined? Simpson's Paradox (76), #5 Share a Secret in Public Using Paint: Diffie-Hellman Explained (79), #6 The Winner's Curse: Why the Top Bid for a Jar of Coins Often Loses (72), #7 The Best Chef Washes Faster, but Shouldn't: Comparative Advantage (70), #8 Lily Pads Double Every Day. When Is the Pond Half Covered? (74), #10 Find the Fastest Route Like a Map App: Dijkstra's Spreading Wave (78), #11 Pair Thousands So No Two Would Swap: The Matching Behind a Nobel (74), #12 10 Used Cars: Why the Good Ones Leave First (Market for Lemons) (73), #15 Three Circles Let a Computer Fix Its Own Errors: Hamming Code (74), #17 More Money, Same Ten Apples: What Happens to Prices? (72), #18 Why Top Scorers Often Do Worse Next Time (Regression to the Mean) (72), #20 Shrink a File Without Losing a Single Letter: Huffman Coding (72), #22 Two Bonds, One Rate Rise: Why Your Old Bond Is Suddenly Worth Less (66), #23 How to Count Fish You Can't See: Catch, Mark, Recapture (74), #24 How a Vaccine Shot Protects Someone Who Never Got One (77), #26 Can Any Ranked Vote With Three Candidates Be Fair? Arrow's Theorem (74), #27 A Tax Charged to Sellers Can Land on Buyers. Who Really Pays? (66), #28 A Fair Coin Can Look 'Statistically Significant'. Here's How (72), #30 No Program Can Catch Every Endless Loop: The Halting Problem (72), #31 Why a Peacock's Tail and a Diploma Work the Same Way (72), #32 Ten Savers in a Queue: How a Healthy Bank Can Still Fail (77), #33 Apartment Hunting? The 37% Rule Says When to Stop Looking (76), #34 Natural Selection in Colored Dots: Design With No Designer (78), #35 How a Random Clicker Ranked the Whole Web: Google's PageRank (76), #36 Two Ice Cream Sellers, One Beach: Why Rivals Sit Side by Side (77), #37 Lost in a Desert, Would You Trade a Diamond for Water? (68), #38 Drive 30 mph There, 60 mph Back. Your Average Isn't 45 (70), #40 Checking a Sudoku Is Easy, Solving It Is Hard: P vs NP (78), #41 Why Aggressive Animals Don't Take Over: The Hawk-Dove Game (77), #42 Four Passengers, Same Seat, Four Prices. Why Airlines Do It (72), #43 Benford's Law: Why So Many Numbers in Real Data Start With 1 (77), #44 How a Dead Tree Tells Its Age: Radiocarbon Dating (76), #46 Two Losing Coin Games That Can Win in Turns: Parrondo's Paradox (73), #47 A Tiny Village's Ledger Shows What GDP Counts, and What It Misses (62), #48 Cantor Proved Some Infinities Are Bigger. A List Shows How (77), #50 How Chatbots Pick the Next Word: Count It by Hand (78).

## Production order (re-ranked 2026-12-03 with rows #51-68, by potential)
Produce the unmade topics in this order next (made: #1 `001-nash`, #2 `002-new-money`). Shared rubric for all channels, /100: visual potential 35 (shown in motion, moving 3D in the first 20-30 s), hook and payoff by 45-60 s 25, surprising verifiable facts 20, demand 20; gate: feasible in the table-top style within a 1-2 h render, no rights issues. Old rows scored from knowledge; rows #51+ after a quick web check. Facts and titles are verified per video. Ties broken by moving-3D strength and topic variety.

| Rank | # | Title | Score | Visual hook |
|---|---|---|---|---|
| 1 | 51 | Greenland Looks as Big as Africa. Africa Is 14 Times Bigger | 94 | 3D globe peels flat into Mercator, Greenland swells then shrinks back beside Africa |
| 2 | 54 | 1940: The Tacoma Bridge Twisted Apart, but Not From Resonance | 92 | 3D deck twisting in the wind; myth (resonance) busted by 60 s |
| 3 | 53 | 43 Quintillion Rubik's Cube Positions, All Solvable in 20 Moves | 92 | 3D cube scrambles and solves; superflip as the 20-move case |
| 4 | 3 | Why GPS Needs Einstein: Clocks Off by 38 Microseconds a Day | 91 | 3D Earth with orbiting satellites; two clocks drifting apart, position error grows on a map |
| 5 | 55 | 350,757 Coin Flips Show a Toss Isn't Quite 50-50 | 91 | 3D wobbling coin in slow motion; tally converges to ~50.8% same side |
| 6 | 57 | In 1985, a Spinning Nut in Space Kept Flipping Over. Why? | 91 | 3D nut/phone spun on each axis; only the middle axis flips |
| 7 | 56 | Race 3 Balls Down 3 Ramps: Why the Straight One Loses | 91 | 3D ramp race in the first 5 s, viewer picks the winner |
| 8 | 58 | An Empty Bike Balances Itself. It's Not the Spinning Wheels | 91 | 3D riderless bike wobbles and steers itself upright |
| 9 | 64 | 10,000 Dominoes Added Two Numbers. That's How Your Computer Works | 90 | 3D domino gates falling, then a 4-bit adder run |
| 10 | 60 | Metronomes Sync by Themselves. In 2000, a Bridge Did Too | 90 | metronomes drift into step on a rolling board; bridge sways with walkers |
| 11 | 61 | Let Go of a Hanging Slinky. Why Doesn't the Bottom Fall? | 90 | 3D slow-motion slinky drop, bottom hangs still |
| 12 | 62 | Make a Person 10 Times Taller and Their Bones Can't Hold. Why? | 90 | 3D figure scales up, cubes show weight x1000 vs bone x100 |

After these 15: #63, #66, #67, #68 (90 each), then #39 (88), #13 (87), #21 (86), #14 (85), #19 (85), #29 (84), #49 (83), #25 (83), #16 (82), #45 (81), #9 (80).

Aramada görülen kaynaklar: [Braess](https://en.wikipedia.org/wiki/Braess%27s_paradox), [para yaratımı (Bank of England 2014)](https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy), [GPS ve görelilik](https://arxiv.org/pdf/gr-qc/0507121).

## Kurulum ve deneme
```bash
cd kanal_3
uv venv -p 3.13 && uv pip install -r requirements.txt     # bir kez
.venv/Scripts/python render.py ornek taslak                # -> ornek/onizleme.png
```

## Her videonun sırası (onaysız ilerleme yok)
1. `.claude/skills/hikaye-senaryo` skill'i: konu, akış, senaryo.
2. `kanal_3/NNN-ad/` aç: `ARASTIRMA.md` (her iddiaya kaynak), `sahneler.py` (`TEXT`, `DUYGU`, `SAHNE`, `META`, sahne sınıfları; örnek yapı: `../kanal/002-voyager/sahneler.py`).
3. `python render.py NNN-ad taslak` (geçici ücretsiz ses) -> `python belge.py NNN-ad` -> `onizleme.png` kontrolü, `kapak.py`, `PAKET.md`. **Kullanıcı onayı.**
4. `python eleven.py NNN-ad` (ElevenLabs; ortam değişkenleri) -> `render.py NNN-ad final` -> `belge.py` -> her cümlede ses var mı, senkron, kareler.

Sıra değişikliği (kullanıcı, 2026-11-29): ilk video Nash dengesi, Braess #21.

İlk iş: **"kanal_3 ile 1. videoya başla"** denince 1 numaralı videodan başla; önce kanal adı ve görünüm örneklerini onaylat.

## Motor
- `tahta.py`, `kalem.py`, `render.py`, `eleven.py` (`eleven_v4`, duygu etiketleri; kökteki `CLAUDE.md`), `belge.py`: kanal 2'den kopyalandı, burada serbestçe değiştirilebilir.
- Tarz kuralları ve tuzaklar: `../STIL_REHBERI.md`. Her video öncekilerden farklı ve daha iyi olsun.

## Oturum devri (kullanıcı, 2026-11-29; tüm kanallar)
Oturum şişmesin: aşama bitince, ağır aşama başlamadan veya konuşma uzayınca **kendin** `../.claude/skills/oturum-devri/SKILL.md` skill'ini uygula: kanal klasörüne `DEVAM.md` yaz, kullanıcıya `/clear` sonrası yapıştıracağı promptu ver. Klasörde `DEVAM.md` varsa işe onu okuyarak başla.

## No next-video teasers, no AI notes (user, 2026-11-30; all channels)
Overrides older notes, including any "bridge to the next video" line in story rules, skills or prompt files.
- Never announce an upcoming video: no "Next time...", "In the next video...", next-topic card, silhouette or question in narration, on-screen text, subtitles, thumbnail, description or pinned comment. End on the main sentence and/or a question to the viewer. YouTube end screens linking already published videos are fine.
- Never say that a video was made, written, voiced or illustrated with AI (Claude, ElevenLabs, image models etc.): not in narration, on-screen text, subtitles, thumbnail, title, description, tags or pinned comment, and do not suggest it. Facts that are the topic itself (e.g. a model named in a news story) stay.
- YouTube's altered/synthetic content disclosure is a Studio setting, not video text: keep it in the `PAKET.md` publish checklist and check the rule on publish day.
- Do not re-render or trim finished videos unless the user asks.

## Audience retention (user, 2026-12-03; all channels, mandatory)
Every new script must follow `.claude/skills/izleyici-tutma/SKILL.md`: read it before writing the hook and first 2 minutes, and check the script against its rules before approval. Measured on our channel: about half the viewers leave in 0:15-0:50 when the hook is followed by background or chronology. Striking moving visual in 0-5 s, question and stakes by 30 s, first real payoff (answer, reveal or viewer quiz) by 45-60 s, a visual event every 45-60 s. After a video is 7+ days public, measure it with `analiz/youtube_stats.py` and update the skill.


Dedup 2026-12-03: #52 phantom traffic jam, #59 toilet Coriolis, #65 plane boarding moved to channel 6 (kanal_6 #51, #57, #62); channel 6 dropped its copies of Tacoma, riderless bike, Greenland/Mercator and Millennium Bridge, which stay here (#54, #58, #51, #60).

## Draft and final checks (user, 2026-12-03; every video, mandatory)
On the draft run the freezedetect check (`../.claude/skills/hareketli-sahne`) and the `video-pacing-audit` skill, fix every hit, run both again on the final, and report results or skipped checks to the user.
