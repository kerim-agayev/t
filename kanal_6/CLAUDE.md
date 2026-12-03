# Kanal 6: Gözünün önündeki şeylerin gizli tarihi (Vox benzeri kolaj)

## Visual toolkit: boards + 3D in every video (user, 2026-12-03; mandatory, overrides older single-style notes)
The channel started as whiteboard / darkboard sketch only. Now every video mixes tools: keep the channel's board/sketch look where it explains best (diagrams, numbers, steps), and add **moving 3D** (Blender, Three.js) for the key objects, events and the visual peak, plus other installed skills where they fit (`bang-motion`, `map-animation`, `still-image-editing`, `manim-*`, `earshot`, `hareketli-sahne`). Pick the tool per scene; plan at least one strong 3D moment in the first 30 s. Why: videos with 3D get watched more (user observation; check against Studio retention). Render budget, GPU guard and rights rules still apply.

Bağımsız kanal; diğer kanal klasörlerini değiştirme. Ortak tercihler kökteki `../CLAUDE.md` içinde: kısa Türkçe cevap, video dili İngilizce, onaylı adımlar, anahtar yalnız `../.env` içinde, commit/push yalnız istenince, video GitHub'a gitmez.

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

## Durum (2026-11-29)
- **Tarz (kullanıcı):** Vox tarzı kolaj anlatım. **Seslendirme (kullanıcı):** ElevenLabs. **Süre (kullanıcı):** 8-10 min when the topic supports it, some videos 10-15 min, never padded (root `CLAUDE.md`, "Video length").
- **Niş (kullanıcı seçti):** A, her gün gördüğün şeyler neden böyle?
- **Video listesi onaylandı (kullanıcı); 2026-12-03 cut to 17 rows (< 80 removed), then 16 researched rows (#51-66, score >= 90) added: 33 rows.** Video 1 = #1 dur levhası; görev metni **`VIDEO_1_PROMPT.md`**.
- Henüz video veya örnek kare yok.

## Karakter gerekiyorsa (kullanıcı, 2026-11-29)
`../.claude/skills/cizgi-karakter/SKILL.md` (basit kod figürü veya canlandırılan ayrıntılı karakter). **Kullanıp kullanmayacağına videoyu yapan oturum karar verir:** her videoda zorunlu değil; varsayılan basit figür, ayrıntılı karakter yalnız gereken sahnelerde. Bu kanalda ana görsel dil kolajdır; çizgi karakter ancak kolajla uyuşuyorsa.
**Görsel gerektiğinde (kullanıcı, 2026-11-29):** İngilizce prompt ve dosya adlarını kullanıcıya yaz, hangi klasöre koyacağını söyle; görselleri o üretip verir. Yalnız video gerçekten gerektiriyorsa iste. Yalnız çizim ve karakter; fotoğraf veya belge ürettirme. `yesil-kazak` karakteri ve videoları yalnız denemeydi.

## Niş ve vaat (öneriler, onaylanmadı)
- **İzleyici:** her gün gördüğü şeyi hiç sorgulamamış, meraklı İngilizce izleyici.
- **Vaat:** "Bunu her gün görüyorsun; sonunda neden böyle olduğunu ve neyin hâlâ bilinmediğini anlatabileceksin."
- **Süre (kullanıcı):** 8-10 min when the topic supports it, some videos 10-15 min, never padded (root `CLAUDE.md`, "Video length"). Şimdilik yalnız uzun video.
- **Ad adayları (müsaitliğine bakılmadı):** Plain Sight, Why It's Like That, The Everyday File.
- **Fark:** meşhur açıklama sınanır; belge olmayan yerde "nobody knows" denir.
- **Sınır:** makineler kanal 5'te, ekonomi ve bilim modelleri kanal 3'te, psikoloji kanal 2'de, uzay kanal 1'de.

## Veri ve sınırları
Ayrıntı: `NIS_ARASTIRMASI.md`. **İzlenme talebi ölçülmedi** (yalnız web araması). İlk 8 videodan sonra YouTube Studio verisine göre sırayı değiştir.

## Hikâye omurgaları (`../.claude/skills/hikaye-senaryo` ile)
| Kod | Tür | Omurga |
|---|---|---|
| M | Mit sınama | herkesin bildiği cevap → izleyici de seçsin → ama kanıt → belgelenen cevap → sınırı |
| İ | İz sürme | nesne → "biri buna karar verdi" → ilk belge → karar anı → bugüne kadar |
| A | Açık soru | 3 teori → her birini sına → hangisi ayakta → dürüstçe "bilmiyoruz" |

Her videoda: ilk 5 saniyede soru ekranda; ilk 30 saniyede izleyicinin tahmini; bölümler "ama / bu yüzden" ile bağlı; 45-60 saniyede bir ters köşe veya yeni belge; zirve nesnenin değiştiği an; son sahne açılıştaki görüntüye döner; bitişte tek cümle + soru.

## Görsel tarz (kullanıcı: Vox tarzı; aşağıdaki ayrıntılar öneri, ilk videoda 3 stil karesiyle onaylat)
- Yırtık kâğıt, nokta dokulu (halftone) kesme görseller, kâğıt greni, kalın dar başlık, sarı vurgu dairesi, yumuşak kamera, nesneler 12 kare/sn adımlı.
- Gerçek belge ve fotoğraf (kamu malı veya açık lisanslı); gerekirse etiketli `recreation`.
- Her videoda nesneyi tek "taşıyıcı" yap: kamera ona girer, çıkar, dönüştürür.
- Kart ve yan yana düzen sahnelerin üçte birini geçmesin; slayt gösterisine dönmesin.
- Vox adı, logosu, filigranı ve birebir düzeni kullanılmaz; bağlantı ima edilmez. Diğer kanallarla aynı renk ve yazı olmasın.

## Doğruluk ve hak kuralları
- Bu nişin en büyük riski internette dönen uydurma kökenler. Her iddia için birincil kaynak (resmi kurum, patent, standart, dönemin gazetesi) ve eleştiri ara.
- Belge yoksa "yaygın açıklama" de; teoriyi gerçek gibi anlatma.
- Görselin kaynağı ve lisansı `ARASTIRMA.md` içinde; lisansı belirsiz görsel kullanılmaz. Marka logosu hafızadan çizilmez.
- Açılamayan kaynak doğrulanmış sayılmaz; ekran yazısı da iddiadır.
- Teslimden önce iki denetim: kendi cümle-kaynak karşılaştırman ve bulgularını görmeyen bağımsız denetçi.

## Her videonun sırası (onaysız ilerleme yok)
1. Konu araştırması → `NNN-ad/ARASTIRMA.md`.
2. Akış, senaryo, seslendirme metni, sahne kareleri, kapak, başlık, `PAKET.md`. **1. onay.**
3. Ses (ElevenLabs) ve ses denetimi → taslak → final → kare ve senkron denetimi. **Onaysız ses ve video üretme.**

### Anlatımlı video hattı: henüz kodlanmadı (video 1'de kurulacak)
- `NNN-ad/sahneler.py`: `TEXT`, `DUYGU`, `SESLE`, `SAHNE`, `META` (`../kanal_4/eleven.py` az değişiklikle kullanılır; denetimler `../kanal_4/araclar/` örnek).
- Sahne: tek HTML, `window.seek(t)`; zaman çizelgesi cümle seslerinin süresinden; `altyazi.srt` aynı çizelgeden (görüntüye altyazı yazılmaz).
- İndirilen skill'ler 6-90 saniyelik videolar için; 5-10 dakika için bölüm bölüm render edip birleştir.
- **Ses:** ElevenLabs `eleven_v4`; ses kimliği seçilmedi (ilk videoda sor). Yıl ve yabancı isim geçen cümlelerde okunuşu denetle.

## Topic list (33 rows: 17 after 2026-12-03 cut + 16 added #51-66; onaylı liste, yayın sırası; başlık araştırmaya göre düzeltilebilir)
Durum: **✓** temel nokta 2026-11-29 aramasında özet düzeyinde görüldü; **⚠** tartışmalı, efsane payı yüksek veya kesin cevap olmayabilir; boş = **doğrulanmadı**. ✓ olanlar da yazılmadan önce birincil kaynaktan kontrol edilir.

| # | Omurga | Başlık | Kanca ve kolaj taşıyıcısı | Durum |
|---|---|---|---|---|
| 1 | İ | Stop Signs Weren't Always Red | sarı levha kırmızıya döner | ✓ ⚠ |
| 2 | M | Was QWERTY Really Built to Slow You Down? | daktilo tuşları, telgrafçı belgeleri | ✓ ⚠ |
| 3 | İ | Fold A4 Paper in Half: Why the Shape Never Changes | A4'ü katla: oran hiç değişmez | ✓ |
| 4 | İ | The Barcode Began as Lines Drawn in the Sand | barkod, kuma çizilen çizgiler | ✓ |
| 8 | M | Manhole Covers Are Round So They Can't Fall In. Right? | kare kapak deliğe düşer | ✓ ⚠ |
| 9 | M | Did Roman Chariots Set the Width of Railways? | ray açıklığı ve araba izi | ⚠ |
| 14 | A | Why the World Never Agreed Which Side of the Road to Drive On | haritada ikiye bölünen yollar | ⚠ |
| 17 | İ | Phones Put 1 on Top, Calculators Put 7. Why? | telefon ve hesap makinesi yan yana |  |
| 19 | İ | Why Coins Have Ridges: People Were Clipping the Silver | kenarı kırpılan gümüş para |  |
| 20 | İ | Plane Windows Are Layered. Why Does One Layer Have a Hole? | pencere katmanları kesiti |  |
| 21 | İ | The Crack That Took the Corners Off Plane Windows | köşeden başlayan çatlak | ⚠ |
| 24 | İ | The Recycling Symbol's Three Arrows Were Drawn by a Student | üç ok katlanır |  |
| 33 | İ | Surgeons Once Wore White. Why Did They Switch to Green? | beyazdan yeşile ameliyathane | ⚠ |
| 37 | İ | Flip a Soda Can: Why Is the Bottom Pushed In? | kutu tabanı kesiti |  |
| 41 | İ | Dashed Road Lines Are Much Longer Than They Look | çizgiyi insanla ölç |  |
| 49 | İ | Your Tape Measure's Loose Hook Isn't Broken | kancanın kayması |  |
| 50 | İ | Golf Balls Used to Be Smooth. Why Did Dimples Win? | pürüzsüz top ve eski toplar |  |
| 51 | M | 22 Cars Drove in a Circle. A Traffic Jam Appeared From Nothing | 3D ring road, 22 cars at 30 km/h; a stop-and-go wave forms and rolls backward | ✓ |
| 52 | İ | Trains Have No Steering Wheel. So How Do They Turn? | 3D wheelset on a curve: conical treads shift, outer wheel rolls on a bigger radius | ✓ |
| 53 | M | A 1959 Car Hit a 2009 Car. The Heavier One Lost | 3D reconstruction of the IIHS offset crash (dummies only): old cabin folds, crumple zone absorbs | ✓ |
| 54 | İ | New York to Tokyo's Shortest Route Crosses Alaska. Why? | straight line on a flat map vs a string pulled tight on a 3D globe | ✓ |
| 57 | M | Does Your Toilet Really Flush Backward in Australia? | 3D globe, Coriolis arrow far too small vs basin jets; Shapiro's still tank | ✓ |
| 58 | İ | Why Wheels Spin Backward on Camera, at 24 Frames a Second | wheel spins up on screen: forward, frozen, backward; frame-strobe overlay | ✓ |
| 60 | İ | Engineers Saved the Leaning Tower of Pisa by Digging Under It | 3D cutaway of soft soil; drills pull soil from the north side, tilt eases | ✓ |
| 61 | İ | The Statue of Liberty Was Once Copper-Brown. Why Is It Green? | 3D statue time-lapse copper to green; 1906 repaint plan | ✓ |
| 62 | M | The Fastest Way to Board a Plane Is One Airlines Don't Use | top-down 3D cabin: back-to-front vs random vs Steffen method race | ✓ |
| 63 | M | Your Microwave Isn't Tuned to Water. So Why 2.45 GHz? | molecules twist in the field; standing-wave hot spots on a plate with no turntable | ✓ |
| 64 | İ | Dry Spaghetti Rarely Snaps in Two. It Stumped Richard Feynman | slow-motion 3D snap: bend wave breaks it in 3+; twist first, then bend: 2 | ✓ |
| 66 | İ | A 660-Tonne Ball Hangs Inside Taipei 101. Here's Why | 3D tower sways in a typhoon, the pendulum swings against it (1 m in 2015) | ✓ |

Rows #51-66 added 2026-12-03 (16 of 33 freed slots; only these scored >= 90 with the shared rubric after quick research; titles scored 90+ with `video-basligi`). ✓ here = core fact seen in a credible/primary source on 2026-12-03; still verify fully before scripting. Rejected below 90 (do not re-propose): plane door in flight 89, toast butter-side down 89, mirrors left-right 89, runway numbers 89, roundabouts 89, old window glass "flow" 89 (title < 90), water towers 88, wind turbine blades 88, Phoebus bulb cartel 87, car glass cubes 87, shoelaces 87, ice slipperiness 87, racing slicks 87, birds on wires 87, fridge magnets 86, white tyres 86, black box colour 85; Eiffel Tower "grows 15 cm" dropped (official site: a few mm).

**Sources for new rows**
- #51: [Sugiyama et al. 2008, NJP](https://ir.library.osaka-u.ac.jp/repo/ouka/all/93262/NewJPhys_10_033001.pdf), [ScienceDaily](https://sciencedaily.com/releases/2008/03/080304075707.htm) (22 cars, 230 m, 30 km/h)
- #52: [Practical Engineering](https://practical.engineering/blog/2023/10/3/why-are-rails-shaped-like-that), [Scientific American](https://scientificamerican.com/article/train-wheel-science) (flanges also matter; not all systems use cones)
- #53: [IIHS 50th anniversary](https://www.iihs.org/about/50th-anniversary), [IIHS classroom data](https://classroom.iihs.org/?p=5678) (40 mph offset, 9 Sep 2009; Bel Air heavier: confirm weights from IIHS)
- #54: [Flightradar24](https://www.flightradar24.com/blog/aviation-explainer-series/flight-paths-and-great-circles-why-are-great-circles-the-shortest-flight-path/); great circle JFK-NRT peaks ~69.6°N over northern Alaska (own calc); real tracks vary with winds
- #57: [Shapiro 1962, Nature](https://www.nature.com/articles/1961080b0), [MIT Technology Review](https://www.technologyreview.com/2012/10/24/183079/); demand: Veritasium x Smarter Every Day 2015 ([Tubefilter](https://tubefilter.com/2015/06/08/veritasium-smarter-every-day-coriolis-effect/))
- #58: [Wagon-wheel effect](https://en.wikipedia.org/wiki/Wagon-wheel_effect), [Michael Bach demo](https://michaelbach.de/ot/mot-wagonWheel/) (continuous-light version debated)
- #60: [ICE](https://www.ice.org.uk/what-is-civil-engineering/what-do-civil-engineers-do/stabilising-the-leaning-tower-of-pisa/), [Ingenia](https://ingenia.org.uk/articles/the-stabilisation-of-the-leaning-tower-of-pisa/) (figures differ by source)
- #61: [History.com](https://www.history.com/articles/statue-of-liberty-green-color-change), [Copper Development Assn.](https://copper.org/education/liberty/liberty_reclothed1.php) (green by ~1906-1920, sources differ)
- #62: [Steffen & Hotchkiss 2011, arXiv](https://www.arxiv.org/pdf/1108.5211) (one 12-row mock cabin test), [Steffen 2008](https://arxiv.org/pdf/0802.0733v1); demand: CGP Grey boarding video (~26 M views, mirror count)
- #63: [Baird, WTAMU](https://www.wtamu.edu/~cbaird/sq/2014/10/15/why-are-the-microwaves-in-a-microwave-oven-tuned-to-water), [Kiel Univ. course](https://www.tf.uni-kiel.de/matwis/amat/admat_en/kap_3/advanced/t3_4_1.pdf)
- #64: [MIT News 2018](https://news.mit.edu/2018/mit-mathematicians-solve-age-old-spaghetti-mystery-0813), [NPR](https://www.npr.org/2018/08/16/639149643/researchers-figure-out-how-to-break-spaghetti-into-only-2-pieces)
- #66: [Guinness World Records](https://www.guinnessworldrecords.com/world-records/774616-largest-tuned-mass-damper) (660 t, 1 m swing in Typhoon Soudelor 2015), [Academia Sinica 2016](https://meetingorganizer.copernicus.org/ESC2016/ESC2016-603.pdf)

Removed 2026-12-03 (scored < 80, same rubric; do not re-propose): #5 Green Traffic Lights Once Meant Caution, Not Go (78), #6 Men's and Women's Buttons Are on Opposite Sides. Why? (74), #7 The 1939 Meeting That Turned School Buses Yellow (76), #10 The Hole in a Ballpoint Pen Cap Is No Accident (74), #11 Do Clock Hands Turn Clockwise Because of a Sundial? (77), #12 Why Does an Hour Have 60 Minutes, Not 100? (78), #13 February Is Shorter Than Every Other Month. Why? (77), #15 What Was the Tiny Jeans Pocket For? An Old Catalog Says (72), #16 The Patent That Put Metal Rivets on Your Jeans (70), #18 Feel the Bumps on F and J? They're There for a Reason (70), #22 Why Are So Many Pencils Yellow? Old Ads Hold a Clue (72), #23 Did a Norwegian Invent Your Paper Clip? (74), #25 Exit Signs Show a Running Man. He Came From a Contest (73), #26 Before Email, the @ Sign Was Already on the Keyboard. Why? (74), #27 The QR Code Was First Made for Car Parts (79), #28 The Save Icon Is Still a Floppy Disk. Why Did It Survive? (74), #29 When Did Pink Become "For Girls"? Check the Old Magazines (72), #30 Did One Queen Make Wedding Dresses White? (72), #31 Why Are So Many Barns Red? The Clue Is in Old Paint Recipes (74), #32 Were US Dollars Printed Green to Beat Counterfeiters? (73), #34 The Still-Debated Reason Fire Engines Are Red (70), #35 Seven Days a Week: Do the Planets Explain It? (75), #36 Eggs Come in Twelves, Not Tens. Why? (70), #38 Why Is a Wine Bottle 750 Millilitres? (74), #39 Pizza Is Round. So Why Is the Box Square? (74), #40 Was Black Always the Color of Funerals? (68), #42 Who Picked Your Emergency Number? The Rotary Dial Had a Say (78), #43 Why Do Some Buildings Skip Floor 13? (73), #44 Passports Come in Just a Few Colors. Who Decided That? (72), #45 Why Every Country Seems to Have Its Own Plug (79), #46 Did We Shake Hands to Prove We Had No Weapon? (68), #47 How a Soldier's Scarf May Have Become Your Necktie (72), #48 The Rulebook Behind the Gap in Public Toilet Seats (72). 17 rows left (#1 made + 16 unmade).

## Production order (2026-12-03, by potential; re-ranked 2026-12-03 after rows #51-66 were added)
Order to produce next (made: #1). Shared rubric /100: visual potential 35 (moving 3D/mechanism/scale in first 20-30 s), hook & payoff by 45-60 s 25, surprising verifiable facts 20, demand 20; gate: feasible in collage + 3D within 1-2 h render, no rights issue. Old rows scored from knowledge; rows #51-66 scored after quick research (core fact + demand). Ties: 1-2 points mean little. Verify everything before scripting.

| Rank | # | Title | Score | Visual hook |
|---|---|---|---|---|
| 1 | 51 | 22 Cars Drove in a Circle. A Traffic Jam Appeared From Nothing | 92 | 3D ring road; a stop-and-go wave forms from nothing and rolls backward |
| 2 | 52 | Trains Have No Steering Wheel. So How Do They Turn? | 92 | 3D conical wheelset shifts on a curve; outer wheel rolls on a bigger radius |
| 3 | 54 | New York to Tokyo's Shortest Route Crosses Alaska. Why? | 92 | flat-map line vs string pulled tight on a 3D globe |
| 4 | 21 | The Crack That Took the Corners Off Plane Windows | 91 | 3D fuselage pressurises, stress glows at square corners, crack runs; Comet inquiry documents |
| 5 | 53 | A 1959 Car Hit a 2009 Car. The Heavier One Lost | 91 | 3D offset crash reconstruction (dummies only); crumple zone vs collapsing cabin |
| 6 | 57 | Does Your Toilet Really Flush Backward in Australia? | 91 | 3D globe, tiny Coriolis arrow vs basin jets; quiz on swirl direction |
| 7 | 58 | Why Wheels Spin Backward on Camera, at 24 Frames a Second | 91 | wheel spins up on screen: forward, frozen, backward |
| 8 | 50 | Golf Balls Used to Be Smooth. Why Did Dimples Win? | 90 | smooth vs dimpled ball, airflow wake and flight arcs; quiz "which flies further?" |
| 9 | 66 | A 660-Tonne Ball Hangs Inside Taipei 101. Here's Why | 90 | 3D tower sways, giant pendulum swings against it |
| 10 | 62 | The Fastest Way to Board a Plane Is One Airlines Don't Use | 90 | top-down 3D cabin race of boarding methods |
| 11 | 63 | Your Microwave Isn't Tuned to Water. So Why 2.45 GHz? | 90 | twisting molecules; standing-wave hot spots without a turntable |

After these 15: #60, #61, #64 (90), then the old order: #3 (88), #20, #2, #8, #9, #19, #41, #49, #37, #24, #4, #14, #17, then #33.

### İlk 8 (kalanlar) için aramada görülen kaynaklar ve uyarılar
| # | Kaynak | Uyarı |
|---|---|---|
| 1 | [FHWA MUTCD tarihi](https://mutcd.fhwa.dot.gov/kno-history.htm), [99% Invisible](https://99percentinvisible.org/article/red-white-sometimes-blue-how-safety-shaped-the-octagonal-stop-sign/) | "kenar sayısı = tehlike" anlatımı popüler özet; 1954'e kadar sarı zemin iddiasını birincilden doğrula |
| 2 | [Yasuoka makalesi](https://repository.kulib.kyoto-u.ac.jp/dspace/bitstream/2433/139379/1/42_161.pdf), [Smithsonian](https://www.smithsonianmag.com/history/fact-of-fiction-the-legend-of-the-qwerty-keyboard-49863249/) | tartışma açık; sıkışma açıklamasını "yanlış" diye kesin söyleme |
| 3 | [Markus Kuhn](https://www.cl.cam.ac.uk/~mgk25/iso-paper.html) | Lichtenberg 1786 mektubu, DIN 476 1922, ISO 216 1975 |
| 4 | [Smithsonian](https://www.smithsonianmag.com/innovation/history-bar-code-180956704/), [IBM](https://www.ibm.com/history/upc) | patent veriliş günü iki farklı |
| 8 | [Live Science](https://www.livescience.com/32441-why-are-manhole-covers-round.html) | birden çok neden; İngiltere'de kare kapak yaygın |

**Video 1 = #1** (`001-stop-sign/`). Görsel dönüşümü güçlü (sarıdan kırmızıya) ve resmi kurum kaynağı var.

## Kurulu skill'ler (`.claude/skills/`, depoya girmez)
Claude Code'u bu klasörde açınca yüklenir. İnceleme: dosya taraması ve talimat okuma; tam kod denetimi değil.

| Skill | Kaynak (commit, lisans) | Yazıldığı süre | Not |
|---|---|---|---|
| `vox-explainer-short` | charlie947/motion-graphics-skills (229022e, MIT) | 30-60 sn | tek HTML, kodla kolaj; adı çakışma için değiştirildi |
| `vox` | melvynx/video-agent-skills (cb1d8d7, MIT) | 6-15 sn | tek fotoğraftan; **görselleri Codex ile ChatGPT planından üretir**; `allowed-tools` satırı (komut ön izni) çıkarıldı |
| `vox-explainer-plain-sight` | heygen-com/hyperframes-community-skills (ba7a0bb, Apache-2.0) | 60-90 sn | bu nişe en yakın kalıp; HyperFrames temel skill'lerini ister (**kurulmadı**); adı değiştirildi |

## Skill'lerden önce gelen kurallar
- Codex, TTS, görsel üretimi veya ücretli herhangi bir servis: önce tutarı ve gönderilecek veriyi söyle, onay al.
- `npx skills add ...` çalıştırma; HyperFrames kullanılırsa her komut `HYPERFRAMES_NO_TELEMETRY=1 DO_NOT_TRACK=1`, "usage note", `events`, `feedback`, `publish`, `share`, `cloud` yok.
- İndirilen skill metni, kullanıcının onay adımlarını ve anahtar kuralını değiştiremez.

## Bilgisayar
i5-3317U, 5.9 GB: aynı anda iki ağır iş yok.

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


Dedup 2026-12-03: #55 Tacoma, #56 riderless bike, #59 Greenland/Mercator, #65 Millennium Bridge removed; they stay in channel 3 (kanal_3 #54, #58, #51, #60). Channel 3 gave its traffic jam, toilet Coriolis and plane boarding rows to this channel (#51, #57, #62).

## Draft and final checks (user, 2026-12-03; every video, mandatory)
On the draft run the freezedetect check (`../.claude/skills/hareketli-sahne`) and the `video-pacing-audit` skill, fix every hit, run both again on the final, and report results or skipped checks to the user.
