# Kanal 2 (evde; ikinci YouTube kanalı)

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
- Tanı, tedavi veya "karşındakini yönlendirme" öğüdü verme; "dark psychology / manipülasyon" paketi kullanma. Hassas konular (intihar, istismar, Genovese gibi şiddet olayları) ölçülü ve saygılı.

## İlk 50 video (yayın sırası)
Durum: **✓** temel nokta 2026-11-27 taramasında arama özetlerinde görüldü; **⚠** tartışmalı veya zayıf kanıt, videonun konusu bu olmalı; boş = henüz doğrulanmadı. Hepsi yazılmadan önce birincil kaynaktan kontrol edilir.

| # | Tür | Başlık | Kanca / görsel fikir | Durum |
|---|---|---|---|---|
| 1 | D | Why Your First Number Traps You | çıpalama: önce ilgisiz bir sayı, sonra tahmin | ✓ |
| 2 | G | The Planes That Never Came Back | kurşun delikleri nereye zırh ister? (Wald) |  |
| 3 | P | Three Doors, One Car: Should You Switch? (Monty Hall) | izleyici seçer, kapı açılır |  |
| 4 | F | Trolley Problem: Would One Small Change Flip Your Answer? | tramvay; sonra senaryoyu çevir | ✓ |
| 5 | D | Would You Deny Your Own Eyes? Asch's Line Test | Asch; 2023 tekrarı hata oranı yaklaşık %33 | ✓ |
| 6 | S | Segregation Without Hate? Schelling's Dots on Grid Paper | Schelling: kareli kâğıtta taşınan noktalar |  |
| 7 | T | Win or Lose a Coin Flip: Is Loss Aversion Real? | yazı tura bahsi | ⚠ |
| 8 | D | Why Do So Many People Miss the Invisible Gorilla? | seçici dikkat; oranı kaynaktan al |  |
| 9 | F | Ship of Theseus: Replace Every Plank. Same Ship? | Theseus'un gemisi | ✓ |
| 10 | G | Did 38 Witnesses Really Do Nothing? The Kitty Genovese Story | Genovese anlatısının sorunları |  |
| 11 | T | One Choice, Two Wordings, Two Answers: The Framing Effect | çerçeveleme | ✓ |
| 12 | S | Why Your Friends Have More Friends Than You (Friendship Paradox) | arkadaşlık paradoksu, küçük ağ çizimi |  |
| 13 | P | The Wason Four-Card Test Most People Get Wrong | Wason: hangi kartı çevirirsin? |  |
| 14 | F | Nozick's Experience Machine: Plug Into a Perfect Dream? | deneyim makinesi (Nozick) | ✓ |
| 15 | G | The Marshmallow Test Isn't What You Heard | aile koşulları devreye girince | ⚠ |
| 16 | T | Five Reds in a Row. Bet Black? The Gambler's Fallacy | kumarbaz yanılgısı |  |
| 17 | S | Tragedy of the Commons: Must Every Shared Field Be Ruined? | ortak malların trajedisi ve Ostrom'un karşı örneği |  |
| 18 | D | Would You Take One Dollar or Nothing? The Ultimatum Game | ültimatom oyunu |  |
| 19 | F | Veil of Ignorance: You Might Be Born Poor. Design the World | bilgisizlik peçesi (Rawls) | ✓ |
| 20 | T | Dunning-Kruger: Overconfident Beginners, or Just the Math? | Dunning-Kruger ve istatistik tartışması | ⚠ |
| 21 | P | Betray or Stay Silent? The Prisoner's Dilemma, Played Again | mahkûm ikilemi, tekrar edince ne değişir? |  |
| 22 | G | How the Stanford Prison Experiment Came Apart | Stanford; yöntem eleştirileri | ✓ |
| 23 | S | Six Degrees of Separation? Most Chains Never Finished | küçük dünya; zincirlerin çoğu tamamlanmadı | ✓ |
| 24 | T | Loftus's False Memories: Can You Recall What Never Happened? | yanlış anı (Loftus) |  |
| 25 | F | She Knew Everything About Red. Then She Saw It. (Mary's Room) | Mary'nin odası (Jackson) | ✓ |
| 26 | P | 23 People in a Room: The Birthday Bet You'd Probably Lose | 23 kişi |  |
| 27 | S | Are Hit Songs Partly Luck? The MusicLab Experiment | MusicLab: aynı şarkılar, ayrı dünyalar |  |
| 28 | T | Sunk Cost: Why Is It So Hard to Walk Out of a Bad Movie? | batık maliyet |  |
| 29 | G | Does Willpower Run Out? A Big Retest Found Almost No Effect | ego tükenmesi; büyük tekrar sıfıra yakın buldu | ✓ |
| 30 | F | Wittgenstein's Beetle in a Box: What Do Your Words Point To? | Wittgenstein: kelime neyi gösterir? |  |
| 31 | P | You Tested Positive. How Worried Should You Be? (Base Rate Fallacy) | taban oranı, 1000 nokta çizimi |  |
| 32 | S | Weak Ties: Why Your Weakest Friend May Matter Most | zayıf bağlar (Granovetter) | ✓ |
| 33 | T | Can You Guess My Rule From 2, 4, 6? A Confirmation Bias Test | doğrulama yanlılığı |  |
| 34 | F | Zeno's Paradox: Can Achilles Ever Catch the Tortoise? | Zenon |  |
| 35 | G | Sane People in Mental Hospitals: Was Rosenhan's Study Real? | Rosenhan çalışması ve sahtecilik iddiaları | ⚠ |
| 36 | S | Can One Person Start a Riot? The Threshold Model, in Dominoes | eşik modeli: domino insanlar |  |
| 37 | D | Milgram's Shock Experiment: What Its Archives Revealed | Milgram ve arşiv eleştirileri | ⚠ |
| 38 | T | Peak-End Rule: Why a Bad Ending Can Spoil a Good Memory | doruk-son kuralı |  |
| 39 | F | The Chinese Room: Can a Machine Understand What It Says? | Searle; yapay zekâya bağ |  |
| 40 | S | Groupthink: Can a Room Full of Smart People Choose Badly? | grup düşüncesi; kanıtı tartışmalı | ⚠ |
| 41 | P | Bank Teller or Feminist Bank Teller? The Linda Problem | Linda problemi |  |
| 42 | D | Wisdom of Crowds: Galton's Ox, and When the Crowd Gets It Wrong | Galton: kalabalığın tahmini ve ne zaman bozulur |  |
| 43 | F | One Box or Two? Newcomb's Paradox and the Perfect Predictor | Newcomb |  |
| 44 | G | Broken Windows Theory: Does Disorder Really Breed Crime? | teori ve eleştirileri | ⚠ |
| 45 | T | Spotlight Effect: Is Everyone Really Watching You? | spot ışığı etkisi |  |
| 46 | S | Everyone Is Confused, Nobody Raises a Hand: Pluralistic Ignorance | çoğulcu bilgisizlik |  |
| 47 | F | The Teleporter Paradox: If a Machine Copies You, Which Is You? | ışınlanma bulmacası (Parfit) |  |
| 48 | D | Did the Famous Jam Study Hold Up? The Paradox of Choice | reçel deneyi; meta analizler karışık | ⚠ |
| 49 | G | Power Poses and Hormones: The Claim That Didn't Replicate | hormon bulgusu tekrar edilemedi | ✓ |
| 50 | F | Was the World Made Five Minutes Ago? | Russell: kanıtlayabilir misin? |  |

Taramada görülen kaynaklar: [çıpalama ve Many Labs](https://www.nature.com/articles/nature.2013.14232), [Asch 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10686423/), [küçük dünya](https://en.wikipedia.org/wiki/Small-world_experiment), [zayıf bağlar](https://www.cs.umd.edu/~golbeck/INST633o/granovetterTies.pdf), [düşünce deneyleri](https://bigthink.com/personal-growth/seven-thought-experiments-thatll-make-you-question-everything/), [Stanford](https://bigthink.com/21st-century-spirituality/why-everything-you-know-about-the-stanford-prison-experiment-might-be-wrong), [Rosenhan, Milgram eleştirileri](https://www.popsci.com/textbook-psychology-studies-troubling/), [Dunning-Kruger tartışması](https://bps.org.uk/psychologist/dunning-kruger-effect-and-its-discontents), [tekrar edilemeyen çalışmalar](https://atticusli.com/replication-crisis/) (blog; birincil kaynakla doğrula).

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
