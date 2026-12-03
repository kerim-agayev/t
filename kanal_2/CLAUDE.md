# Kanal 2 (evde; ikinci YouTube kanalı)

## Visual toolkit: boards + 3D in every video (user, 2026-12-03; mandatory, overrides older single-style notes)
The channel started as whiteboard / darkboard sketch only. Now every video mixes tools: keep the channel's board/sketch look where it explains best (diagrams, numbers, steps), and add **moving 3D** (Blender, Three.js) for the key objects, events and the visual peak, plus other installed skills where they fit (`bang-motion`, `map-animation`, `still-image-editing`, `manim-*`, `earshot`, `hareketli-sahne`). Pick the tool per scene; plan at least one strong 3D moment in the first 30 s. Why: videos with 3D get watched more (user observation; check against Studio retention). Render budget, GPU guard and rights rules still apply.

Bu klasör **kanal 1'den bağımsız**. Evdeki Claude yalnız `kanal_2/` içinde çalışır; `kanal/` klasörü kanal 1'dir (Chalk Orbit), ona dokunma. Ortak kurallar için kökteki `CLAUDE.md` geçerli (Türkçe ve kısa cevap, az token, kaynaklı bilgi, anahtar dosyaya yazılmaz, commit/push yalnız istenince).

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

## Niş ve tarz (kullanıcı seçti, 2026-11-27)
- **Niş:** İngilizce **"zihnin tuzakları"**: psikoloji deneyleri, sosyoloji, felsefe. Defterde anlatım.
- **İzleyici:** kendi kararlarını ve toplumu merak eden, ders almamış İngilizce izleyici.
- **Vaat:** her videoda izleyici önce kendi cevabını verir, sonra şaşırır veya fikrini sınar.
- **Süre:** 8-10 min when the topic supports it, some videos 10-15 min, never padded (root `CLAUDE.md`, "Video length"). Şimdilik yalnız uzun video.
- **Tarz:** `kalem.py` defter ve gece zemini, kalemle çizme ve yazma. Basit çöp adam, simge, kart, tablo, grafik; ayrıntılı karakter kodla çizilmez (ulaşılamadı); gerekiyorsa `cizgi-karakter` skill'i. Her video öncekilerden farklı ve daha iyi olsun; kanal 1 ile aynı renk ve yazı düzeni olmasın (ilk videoda kullanıcıya 2-3 örnek kare seçtir).
- **Ad adayları (müsaitliği bakılmadı):** Mind Margins, The Thinking Notebook, Pencil Paradox.

- **Marka (hazır):** `marka/profil_800.png` ve `marka/banner_2560x1440.png` ("Mind Margins", slogan "What would you really do?"; kaynak görseller Gemini üretimi, aynı klasörde). Renkler: kâğıt #F5EEDB, mürekkep #1F2A44, turkuaz #1F8A80, mandalina #F28C28.

## Veri ve sınırları
- Önceki API analizi (kökteki `NIS_ARASTIRMASI.md`): küçük kanallarda psikoloji medyan izlenmesi yüksek çıkmıştı; örneklem küçük, gelir ölçülmedi.
- 2026-11-27 web taraması: bu nişte tek tek başlık talebi veya rakip izlenmesi **ölçülemedi**. İlk 8 videodan sonra sırayı YouTube Studio verisine göre değiştir.

## Hikâye omurgaları (`hikaye-senaryo` skill'i ile)
| Kod | Tür | Omurga |
|---|---|---|
| D | Deney | sahne → **"sen ne yapardın?" duraklaması** → sonuç → ama neden? → tekrar edildi mi? → günlük hayat |
| T | Tuzak | izleyiciyi tuzağa düşür → göster → mekanizma → nerede karşına çıkar → nasıl fark edersin (sınırıyla) |
| P | Bulmaca | soru → herkesin sezgisi → sına → küçük sayılarla "aha" → yeni, daha zor soru |
| F | Felsefe ikilemi | seçim yaptır → bir ayrıntıyı değiştir → çelişkiyi göster → iki güçlü cevap → izleyiciye bırak |
| S | Toplum | tek kişinin küçük kuralı → ama herkes yaparsa → büyük sonuç → gerçek örnek ve model sınırı |
| G | Gerçek mi? | meşhur anlatı sahnesi → çatlak → ne oldu → bugün ne biliyoruz |

Her videoda: ilk 30 saniyede izleyicinin kendi cevabı; bölümler "ama / bu yüzden" ile bağlı; 45-60 saniyede bir tahmin, ters köşe veya mekân değişimi; açılan her soru kapanır; bitişte tek cümle + izleyiciye soru; skill'deki denetim araçlarından geçir.

## Doğruluk kuralları (bu nişin en büyük riski)
- Her deney için **özgün makale + tekrar/eleştiri** ara. Tartışmalıysa videoda söyle; bu kanalın farkı olsun.
- Uydurma alıntı, uydurma yüzde yok. "Bilim kanıtladı" deme; "bu çalışmada" de.
- Felsefede "doğru cevap" dayatma; iki tarafı en güçlü haliyle ver.
- Tanı, tedavi veya "karşındakini yönlendirme" öğüdü verme; "dark psychology / manipülasyon" paketi kullanma. Hassas konular (intihar, istismar, şiddet olayları) ölçülü ve saygılı.

## Topic list (21 rows: 13 of the original 50 kept after the 2026-12-03 cut + 8 new #51-58; numbers unchanged, gaps are removed rows)
Durum: **✓** temel nokta 2026-11-27 taramasında arama özetlerinde görüldü; **⚠** tartışmalı veya zayıf kanıt, videonun konusu bu olmalı; boş = henüz doğrulanmadı. Hepsi yazılmadan önce birincil kaynaktan kontrol edilir.

| # | Tür | Başlık | Kanca / görsel fikir | Durum |
|---|---|---|---|---|
| 1 | D | Why Your First Number Traps You | çıpalama: önce ilgisiz bir sayı, sonra tahmin | ✓ |
| 2 | G | The Planes That Never Came Back | kurşun delikleri nereye zırh ister? (Wald) |  |
| 3 | P | Three Doors, One Car: Should You Switch? (Monty Hall) | izleyici seçer, kapı açılır |  |
| 4 | F | Trolley Problem: Would One Small Change Flip Your Answer? | tramvay; sonra senaryoyu çevir | ✓ |
| 5 | D | Would You Deny Your Own Eyes? Asch's Line Test | Asch; 2023 tekrarı hata oranı yaklaşık %33 | ✓ |
| 6 | S | Segregation Without Hate? Schelling's Dots on Grid Paper | Schelling: kareli kâğıtta taşınan noktalar |  |
| 8 | D | Why Do So Many People Miss the Invisible Gorilla? | seçici dikkat; oranı kaynaktan al |  |
| 9 | F | Ship of Theseus: Replace Every Plank. Same Ship? | Theseus'un gemisi | ✓ |
| 21 | P | Betray or Stay Silent? The Prisoner's Dilemma, Played Again | mahkûm ikilemi, tekrar edince ne değişir? |  |
| 22 | G | How the Stanford Prison Experiment Came Apart | Stanford; yöntem eleştirileri | ✓ |
| 23 | S | Six Degrees of Separation? Most Chains Never Finished | küçük dünya; zincirlerin çoğu tamamlanmadı | ✓ |
| 26 | P | 23 People in a Room: The Birthday Bet You'd Probably Lose | 23 kişi |  |
| 37 | D | Milgram's Shock Experiment: What Its Archives Revealed | Milgram ve arşiv eleştirileri | ⚠ |
| 51 | P | 100 Prisoners, 100 Boxes: A Plan That Saves Them 31% of the Time | 3D room of 100 boxes; random guessing ~0, then the loop strategy draws cycles; viewer guesses odds first | ✓ |
| 52 | D | Smoke Fills the Room. Nobody Moves. Would You? (Bystander Effect) | 3D waiting room fills with smoke; viewer decides; then 2019 CCTV twist: help in ~9 of 10 real conflicts | ✓ |
| 53 | T | The Room That Makes People Shrink as They Walk (Ames Room) | 3D Ames room through the peephole, person shrinks crossing it; camera orbits to reveal the trapezoid | ✓ |
| 54 | T | Which Way Is She Spinning? It Says Nothing About Your Brain | own 3D silhouette dancer (not Kayahara's GIF); viewer picks direction; lighting reveals both; left/right-brain myth busted | ✓ |
| 55 | T | Squares A and B Are the Same Gray. Why Can't You See It? | own 3D checkerboard + cylinder shadow; strip joins A and B at 10 s; local contrast, soft shadow edges | ✓ |
| 56 | T | A Hollow Mask Looks Solid to Almost Everyone. Why? | rotating 3D mask, hollow side flips to a face; Dima 2009 small study: patients with schizophrenia saw it hollow | ✓ ⚠ |
| 57 | T | The Horizon Moon Looks Huge. A Camera Says It Isn't | moonrise over a 3D skyline, measured disc overlay stays the same; competing explanations, cause still debated | ✓ ⚠ |
| 58 | T | The Impossible Triangle Exists. Walk Around It to See How | 3D tribar looks closed, camera orbits to the gap (East Perth sculpture idea); Reutersvärd 1934, Penroses 1958 | ✓ |

Rows #51+ added 2026-12-03 (score >= 90, researched; 8 of 37 freed slots; no other candidate honestly reached 90). ⚠ on #56: n = 13 patients, not a diagnostic test; #57: horizon/zenith size equal on camera, the cause of the illusion is unsettled; say so.

Sources for new rows:
- #51: https://en.wikipedia.org/wiki/100_prisoners_problem (≈31.18%, 1-(H100-H50)); demand: Veritasium 2022 ≈18M views https://www.veritasium.com/videos/2022/7/5/the-riddle-that-seems-impossible-even-if-you-know-the-answer
- #52: Latané & Darley 1968, JPSP 10(3) doi:10.1037/h0026570 (75% alone vs ~10% with passive confederates; check paper) https://opentextbc.ca/socialpsychology/chapter/how-the-social-context-influences-helping/ ; Philpot et al. 2020 Am. Psychologist https://ore.exeter.ac.uk/repository/handle/10871/37604
- #53: https://en.wikipedia.org/wiki/Ames_room (date 1934/1946 conflicts), https://isle.hanover.edu/isle3/Ch07DepthSize/Ch07AmesRoom.html
- #54: https://en.wikipedia.org/wiki/Spinning_dancer (Kayahara 2003, Bach viewed-from-above bias), https://theness.com/neurologicablog/?p=2636
- #55: https://persci.mit.edu/gallery/checkershadow/description
- #56: https://www.ucl.ac.uk/news/2009/apr/hollow-mask-illusion-fails-fool-schizophrenia-patients
- #57: https://science.nasa.gov/earth/moon/the-moon-illusion-why-does-the-moon-look-so-big-sometimes/ , https://en.wikipedia.org/wiki/Moon_illusion
- #58: https://en.wikipedia.org/wiki/Penrose_triangle , https://en.wikipedia.org/wiki/Oscar_Reutersv%C3%A4rd

Removed 2026-12-03 (scored < 80, same rubric as "Production order"; do not re-propose): #7 Win or Lose a Coin Flip: Is Loss Aversion Real? (72), #10 Did 38 Witnesses Really Do Nothing? The Kitty Genovese Story (70), #11 One Choice, Two Wordings, Two Answers: The Framing Effect (73), #12 Why Your Friends Have More Friends Than You (Friendship Paradox) (76), #13 The Wason Four-Card Test Most People Get Wrong (76), #14 Nozick's Experience Machine: Plug Into a Perfect Dream? (70), #15 The Marshmallow Test Isn't What You Heard (77), #16 Five Reds in a Row. Bet Black? The Gambler's Fallacy (78), #17 Tragedy of the Commons: Must Every Shared Field Be Ruined? (75), #18 Would You Take One Dollar or Nothing? The Ultimatum Game (73), #19 Veil of Ignorance: You Might Be Born Poor. Design the World (71), #20 Dunning-Kruger: Overconfident Beginners, or Just the Math? (78), #24 Loftus's False Memories: Can You Recall What Never Happened? (74), #25 She Knew Everything About Red. Then She Saw It. (Mary's Room) (66), #27 Are Hit Songs Partly Luck? The MusicLab Experiment (74), #28 Sunk Cost: Why Is It So Hard to Walk Out of a Bad Movie? (70), #29 Does Willpower Run Out? A Big Retest Found Almost No Effect (70), #30 Wittgenstein's Beetle in a Box: What Do Your Words Point To? (60), #31 You Tested Positive. How Worried Should You Be? (Base Rate Fallacy) (79), #32 Weak Ties: Why Your Weakest Friend May Matter Most (70), #33 Can You Guess My Rule From 2, 4, 6? A Confirmation Bias Test (75), #34 Zeno's Paradox: Can Achilles Ever Catch the Tortoise? (79), #35 Sane People in Mental Hospitals: Was Rosenhan's Study Real? (72), #36 Can One Person Start a Riot? The Threshold Model, in Dominoes (77), #38 Peak-End Rule: Why a Bad Ending Can Spoil a Good Memory (71), #39 The Chinese Room: Can a Machine Understand What It Says? (73), #40 Groupthink: Can a Room Full of Smart People Choose Badly? (69), #41 Bank Teller or Feminist Bank Teller? The Linda Problem (74), #42 Wisdom of Crowds: Galton's Ox, and When the Crowd Gets It Wrong (79), #43 One Box or Two? Newcomb's Paradox and the Perfect Predictor (70), #44 Broken Windows Theory: Does Disorder Really Breed Crime? (72), #45 Spotlight Effect: Is Everyone Really Watching You? (68), #46 Everyone Is Confused, Nobody Raises a Hand: Pluralistic Ignorance (67), #47 The Teleporter Paradox: If a Machine Copies You, Which Is You? (76), #48 Did the Famous Jam Study Hold Up? The Paradox of Choice (71), #49 Power Poses and Hormones: The Claim That Didn't Replicate (70), #50 Was the World Made Five Minutes Ago? (62).

## Production order (2026-12-03, by potential)
Produce next in this order (made: 1, 2). Shared rubric, 100 pts: visual potential 35 (shown in motion, moving 3D in first 20-30 s), hook & payoff by 45-60 s 25, surprising verifiable facts 20, demand 20; gate: feasible in channel style/tools within 1-2 h render, no rights issues. Scores are estimates from knowledge, not research; facts still need primary sources.

Re-ranked 2026-12-03 with new rows #51-58 (researched); equal scores ordered to spread topic types (illusions not back to back).

| Rank | # | Title | Score | Visual hook |
|---|---|---|---|---|
| 1 | 51 | 100 Prisoners, 100 Boxes: A Plan That Saves Them 31% of the Time | 92 | 3D room of 100 boxes; loops draw in; odds jump from ~0 to 31% |
| 2 | 53 | The Room That Makes People Shrink as They Walk (Ames Room) | 91 | person shrinks crossing the room; camera orbits to the trapezoid |
| 3 | 52 | Smoke Fills the Room. Nobody Moves. Would You? (Bystander Effect) | 91 | 3D room fills with smoke; viewer decides; CCTV twist |
| 4 | 54 | Which Way Is She Spinning? It Says Nothing About Your Brain | 91 | 3D silhouette dancer; viewer picks; lighting reveals both directions |
| 5 | 57 | The Horizon Moon Looks Huge. A Camera Says It Isn't | 90 | moonrise over a 3D skyline; measured disc stays the same size |
| 6 | 55 | Squares A and B Are the Same Gray. Why Can't You See It? | 90 | 3D checkerboard; a strip joins A and B at 10 s |
| 7 | 58 | The Impossible Triangle Exists. Walk Around It to See How | 90 | 3D tribar closed from one view; camera orbits to the gap |
| 8 | 56 | A Hollow Mask Looks Solid to Almost Everyone. Why? | 90 | rotating mask; hollow side flips into a face |
| 9 | 3 | Three Doors, One Car: Should You Switch? (Monty Hall) | 89 | 3D doors swing open; viewer picks; 1,000 simulated games stack into 2/3 |
| 10 | 4 | Trolley Problem: Would One Small Change Flip Your Answer? | 89 | 3D tram on rails, lever then footbridge; viewer votes twice |
| 11 | 8 | Why Do So Many People Miss the Invisible Gorilla? | 88 | viewer runs a recreated pass-counting test first (original clip not used) |
| 12 | 26 | 23 People in a Room: The Birthday Bet You'd Probably Lose | 85 | 23 figures, 253 pair-lines draw in; probability curve climbs past 50% |
| 13 | 21 | Betray or Stay Silent? The Prisoner's Dilemma, Played Again | 84 | Axelrod-style tournament animated; tit-for-tat climbs the table |
| 14 | 9 | Ship of Theseus: Replace Every Plank. Same Ship? | 83 | 3D ship rebuilt plank by plank; second ship assembled from old planks |
| 15 | 6 | Segregation Without Hate? Schelling's Dots on Grid Paper | 82 | dots move live on the grid; mild rule ends in stark clusters |

Below top 15 (old scores): #5 Asch 82, #22 Stanford 81, #37 Milgram 81, #23 Six degrees 80. New topics must score 90+.

Taramada görülen kaynaklar: [çıpalama ve Many Labs](https://www.nature.com/articles/nature.2013.14232), [Asch 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10686423/), [küçük dünya](https://en.wikipedia.org/wiki/Small-world_experiment), [düşünce deneyleri](https://bigthink.com/personal-growth/seven-thought-experiments-thatll-make-you-question-everything/), [Stanford](https://bigthink.com/21st-century-spirituality/why-everything-you-know-about-the-stanford-prison-experiment-might-be-wrong), [Milgram eleştirileri](https://www.popsci.com/textbook-psychology-studies-troubling/).

## Kurulum ve deneme
```bash
cd kanal_2
uv venv -p 3.13 && uv pip install -r requirements.txt     # bir kez
.venv/Scripts/python render.py ornek taslak                # -> ornek/onizleme.png
```

## Her videonun sırası (onaysız ilerleme yok)
1. `.claude/skills/hikaye-senaryo` skill'i: konu, akış, senaryo.
2. `kanal_2/NNN-ad/` aç: `ARASTIRMA.md` (her iddiaya kaynak), `sahneler.py` (`TEXT`, `DUYGU`, `SAHNE`, `META`, sahne sınıfları; örnek yapı: `../kanal/002-voyager/sahneler.py`).
3. `python render.py NNN-ad taslak` (geçici ücretsiz ses) -> `python belge.py NNN-ad` -> `onizleme.png` kontrolü, `kapak.py`, `PAKET.md`. **Kullanıcı onayı.**
4. `python eleven.py NNN-ad` (ElevenLabs; ortam değişkenleri) -> `render.py NNN-ad final` -> `belge.py` -> her cümlede ses var mı, senkron, kareler.

İlk iş: **"kanal_2 ile 1. videoya başla"** denince 1 numaralı videodan başla; önce kanal adı ve görünüm örneklerini onaylat.

## Durum
- **Video 1** (`001-first-number/`, 2026-11-28): final üretildi (6:41); kullanıcı izleyip yayınlayacak. `video.mp4` depoya girmez.
- **Video 2** (`002-planes/`, 2026-11-28): final üretildi (7:12, kapak A); kullanıcı izleyip yayınlayacak. `eleven.py`: `SESLE` ile sese altyazıdan farklı yazılış (yıl Almanca okunuyordu).
- Denetim araçları `araclar/`: ses ve final kontrolü (whisper), uyku engelli final render, PDF metni.

## Motor
- Video 1'den itibaren görünüm `marj.py` (kenar boşluklu defter, Patrick Hand). `stills.py <klasör>`: video üretmeden her cümlenin karesi, yerleşim denetimi, `SENARYO.md`/`altyazi.srt` (tahmini zaman).
- `tahta.py` (sade tahta), `kalem.py` (defter/gece dokusu, kalemle çizme-yazma, taramalı boyama), `render.py`, `eleven.py` (`eleven_v4`, duygu etiketleri; kullanım kökteki `CLAUDE.md` "Ses ve duygu etiketleri"), `belge.py`.
- Bu dosyalar kanal 1'den kopyalandı; burada serbestçe değiştirebilirsin.
- Görsel tarz kuralları ve tuzaklar: `../STIL_REHBERI.md`. Her video öncekilerden farklı ve daha iyi olsun.
- Kanalın renk ve yazı tipini ilk videoda kullanıcıya seçtir; kanal 1 ile aynı görünmesin.
- **Ses (kullanıcı seçti, 2026-11-27):** ElevenLabs `8GmsjNWRZ3Rk8VmRpvBZ`, model `eleven_v4`, duygu etiketli. Anahtar ve ses kimliği `../.env` içinde (git dışı).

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

## Draft and final checks (user, 2026-12-03; every video, mandatory)
On the draft run the freezedetect check (`../.claude/skills/hareketli-sahne`) and the `video-pacing-audit` skill, fix every hit, run both again on the final, and report results or skipped checks to the user.
