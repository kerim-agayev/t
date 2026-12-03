# Kanal 5: Tarihin zekice makineleri (3D)

## Visual toolkit: boards + 3D in every video (user, 2026-12-03; mandatory, overrides older single-style notes)
The channel started as whiteboard / darkboard sketch only. Now every video mixes tools: keep the channel's board/sketch look where it explains best (diagrams, numbers, steps), and add **moving 3D** (Blender, Three.js) for the key objects, events and the visual peak, plus other installed skills where they fit (`bang-motion`, `map-animation`, `still-image-editing`, `manim-*`, `earshot`, `hareketli-sahne`). Pick the tool per scene; plan at least one strong 3D moment in the first 30 s. Why: videos with 3D get watched more (user observation; check against Studio retention). Render budget, GPU guard and rights rules still apply.

Bağımsız kanal; diğer kanal klasörlerini değiştirme. Ortak tercihler kökteki `../CLAUDE.md` içinde: kısa Türkçe cevap, video dili İngilizce, onaylı adımlar, anahtar yalnız `../.env` içinde, commit/push yalnız istenince.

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
- **Niş seçildi (kullanıcı):** A, tarihin zekice makineleri 3D'de çalışırken (antik çağ - 1900).
- Topic list below (46 rows: 30 after the 2026-12-03 cut + 16 added the same day). **Video 1 = #1 Antikythera**; görev metni **`VIDEO_1_PROMPT.md`**. Diğer sıra ve başlıklar taslak.
- **Görsel tarz seçildi (kullanıcı): A, atölye** (örnek: `stil-ornek/`, `?stil=atolye`).
- Üretilen: 5 sn kurulum denemesi (`001-deneme/`) ve video 1.
- **Video 2 (`002-roman-crane/`) produced 2026-12-01** (7:37, 1080p30, work PC); user to watch before publishing; handoff `DEVAM.md`.
- **Video 1 (`001-antikythera/`) TAMAMLANDI (2026-11-29):** `video.mp4` (7:02, 1080p30, 274 MB; kullanıcı: "1080p yeter"), 1. onay efektsiz, kapak 3, ElevenLabs sesi. Final denetimleri: 64 cümle karesi + 121 ara karede bozukluk görülmedi; tam çözme hatasız, siyah kare yok, -16,6 LUFS, tepe -1,4 dB; senkron 64 cümlede 1 işaret (yalnız rakam yazımı "nine/ten" ↔ "9/10"). Claude sesi dinleyemez, gerçek zamanlı izleyemez: özellikle "helped them" (≈1:30), "de Solla Price" (≈0:43), Close_2 (≈3 dB kısık). İkinci bağımsız denetimden sonraki düzeltmeler yalnız Claude kontrol etti. Küçük kozmetik: `Calendar_1` başlığı kadran taşlarının üstüne biniyor, `Evidence_2` ölçü kutusu çizgisi başlığa değiyor. Yayın listesi `PAKET.md`.
- Render yeri (kullanıcı, 2026-11-29): video 1 finali bu bilgisayarda (komutu kullanıcı kendi terminalinde çalıştırır); sonraki videolar işyerindeki RTX 3060'lı bilgisayarda.
- Hat: `araclar/zaman.py` → `araclar/kare.py` (`kapak`, `--denetim`) → `araclar/belge.py` → `araclar/video.py` (`--olc`, `--aralik`). Ses: `araclar/eleven.py` (`t/.env` ortam değişkenleri yüklenerek) → `araclar/ses_kontrol.py`. Video denetimi: `araclar/final_kontrol.py` (`kare`, `aralik`, `teknik`, `senkron`). Bu PC'de 1080p final 85 dk.
- **Hızlı final (RTX 3060 PC, 2026-11-30):** kare yakalama işlemciye bağlı, tek sıralı render yavaş; `sh araclar/paralel.sh <klasör> <python>` (3 sahne paralel, 6:50 video yaklaşık 10-15 dk). Video 3 (`003-chess-turk/`) üretildi, kullanıcı izleyecek.

## Görseller
**Görsel gerektiğinde (kullanıcı, 2026-11-29):** İngilizce prompt ve dosya adlarını kullanıcıya yaz, hangi klasöre koyacağını söyle; görselleri o üretip verir. Yalnız video gerçekten gerektiriyorsa iste. Yalnız çizim ve karakter; fotoğraf veya belge ürettirme. `yesil-kazak` karakteri ve videoları yalnız denemeydi. Gerekirse: `../.claude/skills/cizgi-karakter/SKILL.md`.

## Niş ve vaat (öneriler, onaylanmadı)
- **İzleyici:** "bunu o zaman nasıl yapmışlar?" diye merak eden, mühendislik eğitimi olmayan İngilizce izleyici.
- **Vaat:** "Parçalarına ayır, çalıştır, neyi gerçekten bildiğimizi gör."
- **Süre:** 8-10 min when the topic supports it, some videos 10-15 min, never padded (root `CLAUDE.md`, "Video length"). Şimdilik yalnız uzun video.
- **Ad adayları (müsaitliğine bakılmadı):** Clever Machines, Old Gears, Before Electricity.
- **Fark:** her videoda "bilinen / yeniden kurgu / tahmin" ayrımı ekranda görünür.

## Veri ve sınırları
Ayrıntı: `NIS_ARASTIRMASI.md`. **Bu nişin talebi ölçülmedi** (araştırma yarım kaldı). İlk 8 videodan sonra YouTube Studio verisine göre sırayı değiştir veya günlük makinelere genişlet.

## Hikâye omurgaları (`../.claude/skills/hikaye-senaryo` ile)
| Kod | Tür | Omurga |
|---|---|---|
| Ç | Çöz | imkânsız görünen iş → **izleyici çözümü tahmin eder** → ama → zekice parça → çalıştır → sınırı |
| G | Gerçek mi? | meşhur iddia → makine → kanıt ne → neyi tahmin ediyoruz |
| H | Hikâye | mucit, bahis veya yarış → engel → deneme → sonuç ve bedeli |

Her videoda: ilk 30 saniyede izleyicinin tahmini; parçalar tek tek eklenir (ama / bu yüzden); zirve "makine tam çalışırken" tek planda; bitişte tek cümle + soru.

## Görsel tarz (kullanıcı seçti: A, atölye)
- **"Atölye masası":** koyu zemin, sıcak ana ışık, ahşap, bronz, taş; o an anlatılan parça renkle vurgulanır, diğerleri soluklaşır.
- Hareket gerçek mekanizmayı izler: dişli oranları, kol boyları hesaplanır, göstermelik dönme yok.
- Hazır planlar: genel görünüm, parçalara ayırma, kesit, yakın plan, insanla ölçek.
- Ekran etiketleri: `evidence` / `reconstruction` / `guess`.
- Basit insan figürü (ölçek için); gerçekçi karakter hedefleme.
- Kanal 1 (tahta), 2 (defter), 3 (masa üstü model), 4 (gazete) ile aynı renk ve yazı düzeni olmasın.

## Doğruluk kuralları
- Her videodan önce birincil veya akademik kaynak (antik metin çevirisi, müze, hakemli makale) + eleştiri. `ARASTIRMA.md`: her iddiaya düzey (birincil / ikincil / özet).
- Antik makinelerin çoğunda 3B model bir **yeniden kurgudur**; söyle. Bulunmayan parçayı kesinmiş gibi çizme.
- "İlk bilgisayar", "ilk robot" gibi etiketler iddia olarak sunulur.
- Uydurma alıntı, ölçü ve sayı yok. Çelişen sayılarda aralığı ve kimin dediğini ver.
- Silah makinelerinde (mancınık, yaylar) fizik ve tarih anlatılır; yapım tarifi verilmez.
- Teslimden önce iki denetim: kendi cümle-kaynak karşılaştırman ve bulgularını görmeyen bağımsız denetçi.

## Her videonun sırası (onaysız ilerleme yok)
1. Konu araştırması → `NNN-ad/ARASTIRMA.md`.
2. Akış, senaryo, seslendirme metni, sahne kareleri (still), kapak, başlık, `PAKET.md`. **1. onay.**
3. Ses (ElevenLabs) ve ses denetimi → taslak → final → kare ve senkron denetimi. **Onaysız ses ve video üretme.**

### Anlatımlı video hattı: henüz kodlanmadı (video 1'de kurulacak)
- `NNN-ad/sahneler.py`: `TEXT`, `DUYGU`, `SESLE`, `SAHNE`, `META` (ad diğer kanallarla aynı: `../kanal_4/eleven.py` az değişiklikle kullanılır).
- Cümle sürelerinden zaman çizelgesi (JSON) → sahne `window.seek(t)` bunu okur → `altyazi.srt` aynı çizelgeden (görüntüye altyazı yazılmaz).
- Denetimler `../kanal_4/araclar/` örnek alınarak.
- **Ses:** seçilmedi; ilk videoda sor. Model `eleven_v4`. Yıl ve yabancı isim geçen cümlelerde okunuşu denetle (kanal 2'de motor bir cümlede Almancaya kaydı).

## Topic list (46 rows: 30 after 2026-12-03 cut + #51-66 added; numbers kept, gaps are removed rows; titles draft)
Durum: **✓** temel nokta 2026-11-29 aramasında özet düzeyinde görüldü; **⚠** tartışmalı, efsane payı veya yeniden kurgu belirsiz (videoda söylenmeli); boş = **doğrulanmadı**. ✓ olanlar da yazılmadan önce birincil kaynaktan kontrol edilir.

| # | Omurga | Başlık | Makine ve 3B kanca | Durum |
|---|---|---|---|---|
| 1 | G | The 2,000-Year-Old Computer From a Shipwreck | Antikythera: paslı parçalar dişli takımına dönüşür | ✓ ⚠ |
| 2 | Ç | How Did Romans Lift Huge Stones Without Engines? | insan yürüten tekerlekli vinç ve makaralar | ✓ ⚠ |
| 3 | H | The Chess Machine That Fooled Europe | Mekanik Türk: dolap açılır, saklı koltuk | ✓ |
| 4 | Ç | The Trebuchet: How a Falling Weight Throws a Boulder | karşı ağırlıklı mancınık | ✓ ⚠ |
| 5 | Ç | Roman Water Crossed a Valley in Lead Pipes. No Pumps. | Gier su yolunda ters sifon, kurşun borular | ✓ |
| 6 | G | A Vending Machine, Almost 2,000 Years Ago? | Heron'un paralı kutsal su kabı | ✓ ⚠ |
| 7 | H | How Could Harrison's Clock Tell a Ship Where It Was? | Harrison H4 | ✓ ⚠ |
| 8 | Ç | Jacquard's Loom Read Punched Cards. But How? | Jacquard ve öncülleri | ✓ |
| 9 | G | Did Ancient Alexandria Have a Steam Engine? | Heron'un dönen buhar küresi | ⚠ |
| 10 | G | Ancient Temple Doors That Opened When a Fire Was Lit? | ateş, hava, su ve halat | ⚠ |
| 11 | Ç | Archimedes' Screw: How Turning a Spiral Lifts Water Uphill | Arşimet vidası, kesit | ⚠ |
| 12 | Ç | How Did Qanats Carry Water Miles Underground With No Pump? | qanat kesiti |  |
| 13 | H | In AD 132, a Machine Was Built to Sense Distant Earthquakes | Zhang Heng, MS 132 | ⚠ |
| 14 | Ç | What Appeared Beneath the Colosseum Floor? | yer altı asansörleri |  |
| 17 | H | The Lock Nobody Could Pick, Until 1851 | Bramah kilidi, 1851 | ⚠ |
| 19 | H | Babbage Never Finished His Difference Engine. Does It Work? | Fark Makinesi |  |
| 20 | Ç | Why Does a Clock Tick? A Tiny Part Called the Escapement | eşapman |  |
| 23 | Ç | How Did al-Jazari's Elephant Clock Tell the Time? | el-Cezerî'nin fil saati |  |
| 24 | H | Vaucanson's Duck Seemed to Digest Food. It Was a Trick | Vaucanson ördeği ve hilesi | ⚠ |
| 25 | Ç | This 1770s Doll Can Really Write | Jaquet-Droz yazıcı otomatı |  |
| 27 | Ç | The Chariot That Kept Pointing South, However It Turned. How? | diferansiyel yorumu | ⚠ |
| 28 | Ç | China Built a Water-Powered Clock Tower to Track the Sky. How? | Su Song saat kulesi |  |
| 34 | G | Did Archimedes Really Lift Ships? | Arşimet pençesi | ⚠ |
| 36 | Ç | The Prague Astronomical Clock Shows Far More Than Time | astronomik kadran |  |
| 37 | G | Gutenberg's Press: How Were Its Metal Letters Made? | Gutenberg presi ve harf dökümü | ⚠ |
| 38 | G | Did Leonardo Design a Robot Cart? | yaylı araba yorumu | ⚠ |
| 39 | Ç | A Boat Can Climb a Hill. Canal Locks Show How | kanal havuzu ve kapılar |  |
| 41 | Ç | Pascal's 1600s Calculator: How Did Gears Carry the One? | Pascaline |  |
| 47 | Ç | Two Threads, One Needle: How a Sewing Machine Makes a Stitch | kilit dikiş |  |
| 48 | H | Otis Built an Elevator That Would Not Fall. How? | Otis emniyet freni |  |
| 51 | Ç | Big Ben Keeps Time With a Stack of Old Pennies. How? | giant pendulum and gravity escapement; one penny on the tray = +0.4 s/day | ✓ |
| 52 | H | 907 Men, 75 Horses: How Rome Moved a Giant Obelisk in 1586 | Fontana's timber castle, capstans ring the square, obelisk lowered and raised | ✓ ⚠ |
| 53 | H | Does a Galloping Horse Ever Fly? In 1878, Cameras Found Out | row of tripwire cameras fires as the horse passes; frames become motion | ✓ ⚠ |
| 54 | Ç | A Swinging Ball in Paris Proved the Earth Turns. How? | 67 m Panthéon pendulum; Earth turns under the swing plane; latitude rule | ✓ |
| 55 | H | In 1654, Teams of Horses Couldn't Pull Two Bowls Apart. Why? | Guericke's air pump empties the sphere; horse teams strain; air let in, it falls open | ✓ ⚠ |
| 56 | H | In 1888, She Secretly Drove the First Car Over 100 km | Patent-Motorwagen engine and belt drive running; route map with pharmacy fuel stop | ✓ ⚠ |
| 57 | H | In 1829, Only One Locomotive Finished the Race. Why Rocket? | Rocket cutaway: fire tubes, blastpipe, pistons driving wheels at Rainhill | ✓ ⚠ |
| 58 | H | This 1860 Machine Recorded a Voice It Could Never Play Back | phonautograph horn, membrane, stylus scratching soot; 2008 scan plays it (CC BY audio) | ✓ |
| 59 | Ç | Galileo's Two-Lens Tube Found Jupiter's Moons in 1610. How? | ray path through the two lenses; four moons shift night by night as in his notes | ✓ ⚠ |
| 60 | G | 127 Mirrors vs a Wooden Ship: Was Archimedes' Heat Ray Real? | mirror array focuses sunlight on a hull; MIT and MythBusters tests compared | ⚠ |
| 61 | H | The First Sub to Sink a Warship Vanished With Its Crew | Hunley cutaway, eight men at the hand crank, spar charge, wreck found and raised | ✓ |
| 62 | Ç | Why Did 1870s Bicycles Have a Giant Front Wheel? | pedals on the hub: one turn = one wheel turn; chain drive on the safety bicycle | ✓ |
| 63 | Ç | How Did Steam Lift Tower Bridge's Road in One Minute? | bascules rise to 86°; pumps, accumulators and counterweights in the piers | ✓ ⚠ |
| 64 | Ç | This 1890 Railway Climbs a Cliff Using Only Water | two cars on one cable; top tank fills, bottom tank drains, gravity swaps them | ✓ |
| 65 | H | Building the Brooklyn Bridge Gave Its Workers the Bends | caisson sinks into the riverbed under compressed air; airlock; why fast exit hurt | ✓ ⚠ |
| 66 | Ç | This 1796 Pump Lifts Water Uphill With No Fuel at All | hydraulic ram: waste valve slams, water hammer pushes a slug up the pipe | ✓ |

Rows #51+ added 2026-12-03 (score >= 90, researched: core fact seen in a credible source + demand check; still verify in `ARASTIRMA.md` before scripting). ⚠ notes: #52 capstans 40 vs Vatican's 44; #53 12 vs 24 cameras, Stanford's bet unproven; #55 horse counts 12-30 and date vary (avoid numbers); #56 distance 104-106 km; #57 Rocket's 30 mph poorly documented; #59 magnification 20-30x varies; #60 tests disagree, legend appears centuries later; #63 bascule weight and lift time vary by source; #65 death toll 14-40 by source.

Sources for new rows:
- #51: https://webtest.parliament.uk/business/news/news-by-year/2015/august/great-clock-adjustments, https://www.britannica.com/print/article/64921
- #52: https://sterncenter.library.jhu.edu/?p=6444, https://www.vatican.va/content/vatican/fr/ra/obelisco.html, https://www.lindahall.org/about/news/scientist-of-the-day/domenico-fontana/
- #53: https://en.wikipedia.org/wiki/The_Horse_in_Motion, https://spectrum.ieee.org/june-1878-muybridge-photographs-a-galloping-horse
- #54: https://aps.org/apsnews/2007/02/foucault-earth-rotates, https://www.britannica.com/science/Foucault-pendulum
- #55: https://en.wikipedia.org/wiki/Magdeburg_hemispheres, https://catalogue.museogalileo.it/indepth/MagdeburgHemispheres.html
- #56: https://www.dpma.de/english/our_office/publications/ingeniouswomen/berthabenz_1/index.html, https://www.britannica.com/biography/Bertha-Benz
- #57: https://collection.sciencemuseumgroup.org.uk/objects/co26704/rocket-locomotive, https://en.wikipedia.org/wiki/Rainhill_trials
- #58: https://www.firstsounds.org/sounds/scott.php, https://www.firstsounds.org/rights/ (CC BY), https://blogs.loc.gov/now-see-hear/2021/08/from-the-recording-registry-phonautograms-c-1853-61/
- #59: https://museogalileo.it/en/galileo/instruments-en.html, https://en.wikipedia.org/wiki/Sidereus_Nuncius
- #60: https://web.mit.edu/2.009_gallery/www/2005_other/archimedes/10_ArchimedesResult.html, https://en.wikipedia.org/wiki/Archimedes%27_heat_ray
- #61: https://www.history.navy.mil/browse-by-topic/ships/submarines/h--l--hunley.html, https://www.britannica.com/topic/H-L-Hunley
- #62: https://en.wikipedia.org/wiki/Penny-farthing, https://gracesguide.co.uk/Penny-Farthing
- #63: https://www.towerbridge.org.uk/stories/how-does-tower-bridge-work, https://www.towerbridge.org.uk/discover/history
- #64: https://www.cliffrailwaylynton.co.uk/about/how-it-works/, https://en.wikipedia.org/wiki/Water_balance_railway
- #65: https://www.history.com/articles/brooklyn-bridge-construction-deaths, https://www.engineersireland.ie/Engineers-Journal/Civil/brooklyn-bridge-construction-turning-tragedy-into-triumph
- #66: https://en.wikipedia.org/wiki/Hydraulic_ram, https://engines.egr.uh.edu/episode/2116

Considered 2026-12-03 but < 90 (not added): yakhchal desert ice house (89, ancient date unproven), Montgolfier animal balloon flight (89), Caselli's 1865 fax (89), Stirling engine (89), first escalator (88), Chappe telegraph hack (88), Tesla AC motor (88), Leonardo's self-supporting bridge (88), and 25+ lower ideas.

Removed 2026-12-03 (scored < 80): #15 Brunelleschi's Crane Had a Reverse Gear. Why? (78), #16 How Did an Ancient Clock Run on Water Alone? (76), #18 Where Did the Heat Under Roman Floors Come From? (74), #21 Why Build Sixteen Water Wheels on One Hillside? (79), #22 A Roman Water-Powered Saw? A Carved Stone Holds the Clue (76), #26 A Roman Odometer? The Cart That Counted Its Own Miles (78), #29 Han China's Crossbow Trigger: How Did One Finger Release It? (77), #30 Why Do Iran's Old Windmills Spin Sideways? (77), #31 Hama's Giant Water Wheels: How Does the River Lift Itself? (75), #32 An Ancient Piston Pump That Could Fight Fires. How? (72), #33 Why Did an Ancient Organ Need Water? (74), #35 A Lamp That Refilled Itself? The Banu Musa Design (72), #40 How Did the Giant Machine of Marly Water Versailles? (76), #42 How Did People Breathe Underwater in Halley's Wooden Bell? (77), #43 In 1712, Newcomen's Engine Began Pumping Mines Dry. How? (79), #44 Why Did Steam Engines Need Two Spinning Balls? (76), #45 Fresnel's Lens: Why Lighthouse Beams Reach So Far (78), #46 How Did Brunel's Iron Shield Dig Under the Thames? (79), #49 A Train With No Engine on Board? Why the Atmospheric Railway Failed (76), #50 In 1875, Boats Began Floating Into an Elevator (77). Do not re-propose; replacements need 90+.

## Production order (2026-12-03, re-ranked after adding #51-66)
Produce next in this order. Made (skipped): #1, #2, #3, #38. Shared rubric (all channels): visual potential 35 (core idea shown as moving 3D, motion by 20-30 s), hook and early payoff 25 (striking 0-5 s visual, payoff by 45-60 s, per `izleyici-tutma`), surprising verifiable facts 20, demand 20; gate = feasible in Three.js atelier style within 1-2 h render, no rights problem. Old rows: judgement from memory; #51-66: core fact and demand checked by quick search (sources under the table). Facts still need `ARASTIRMA.md` before scripting. Ties ordered by visual score.

| Rank | # | Title | Score | Hook (3D / visual) |
|---|---|---|---|---|
| 1 | 52 | 907 Men, 75 Horses: How Rome Moved a Giant Obelisk in 1586 | 92 | obelisk tilts down inside a timber castle while capstan crews circle the square; quiz: how do you stand it up? |
| 2 | 53 | Does a Galloping Horse Ever Fly? In 1878, Cameras Found Out | 92 | horse gallops past a row of tripwire cameras; frames flash up, one shows all hooves in the air (answer by 45 s) |
| 3 | 54 | A Swinging Ball in Paris Proved the Earth Turns. How? | 92 | giant pendulum swings while the floor slowly turns under it; zoom out to the spinning Earth |
| 4 | 51 | Big Ben Keeps Time With a Stack of Old Pennies. How? | 92 | hand places a penny on the giant pendulum; clock gains 0.4 s a day; gravity escapement in motion |
| 5 | 4 | The Trebuchet: How a Falling Weight Throws a Boulder | 91 | counterweight drops, arm whips, sling releases in slow motion at 0 s; viewer quiz on release point; physics only, no build recipe |
| 6 | 57 | In 1829, Only One Locomotive Finished the Race. Why Rocket? | 91 | Rocket races at Rainhill, body goes transparent: fire tubes, blastpipe draft, pistons turning wheels |
| 7 | 25 | This 1770s Doll Can Really Write | 91 | doll's hand writes a line, then the back opens on the cam stack and letter wheel that program it |
| 8 | 56 | In 1888, She Secretly Drove the First Car Over 100 km | 91 | the Motorwagen's open engine and belt drive running; route map with the pharmacy fuel stop |
| 9 | 55 | In 1654, Teams of Horses Couldn't Pull Two Bowls Apart. Why? | 91 | horse teams strain at a sealed sphere; cutaway shows the air pushing in; valve opens, it falls apart |
| 10 | 59 | Galileo's Two-Lens Tube Found Jupiter's Moons in 1610. How? | 91 | light bends through two lenses; Jupiter's four moons hop night by night as in his notes |
| 11 | 58 | This 1860 Machine Recorded a Voice It Could Never Play Back | 91 | stylus scratches a wave into soot; 148 years later the trace is scanned and the voice plays (CC BY, credit First Sounds) |
| 12 | 14 | What Appeared Beneath the Colosseum Floor? | 90 | arena floor cut away, capstan-driven lift raises a cage through a trapdoor; flagged as reconstruction |
| 13 | 63 | How Did Steam Lift Tower Bridge's Road in One Minute? | 90 | bascules rise to 86 degrees, piers cut open on accumulators, engines and counterweights |
| 14 | 64 | This 1890 Railway Climbs a Cliff Using Only Water | 90 | top car's tank fills, bottom tank drains, the heavier car falls and pulls the other up the cliff |
| 15 | 61 | The First Sub to Sink a Warship Vanished With Its Crew | 90 | Hunley cutaway with eight men at the crank; wreck found in 1995, raised in 2000; no gore |

Next by score: #62, #66, #65, #60 (90), #47 (89), #19 (88), #48 (87), then the rest in table order.


### İlk 8 için aramada görülen kaynaklar ve uyarılar
| # | Kaynak | Uyarı |
|---|---|---|
| 1 | [simülasyon haberi](https://www.earth.com/news/new-insights-into-how-the-famed-antikythera-mechanism-may-have-worked/) | "çalışmıyordu" yorumu tartışmalı; yeniden kurgular kısmen tahmin |
| 2 | [treadwheel crane](https://en.wikipedia.org/wiki/Treadwheel_crane) | kaldırma kapasitesi rakamları çelişiyor, modern tahmin |
| 3 | [Britannica](https://www.britannica.com/story/the-mechanical-turk-ai-marvel-or-parlor-trick) | ilk gösteri 1769 mu 1770 mi; operatörlerin hepsi bilinmiyor |
| 4 | [USC Illumin](https://illumin.usc.edu/the-trebuchet) | köken tarihleri çelişiyor (çekmeli ve ağırlıklı türü ayır) |
| 5 | [Gier su yolu](https://en.wikipedia.org/wiki/Aqueduct_of_the_Gier) | boru sayısı ve çapı birincil kaynaktan |
| 6 | [Smith College](https://www.smith.edu/hsc/museum/ancient_inventions/hsc18b.htm) | Heron'un metninde var; tapınağa kurulduğuna kanıt bulunamadı |
| 7 | [Royal Museums Greenwich](https://www.rmg.co.uk/stories/time/harrisons-clocks-longitude-problem) | Jamaika'daki 5,1 sn rakamı tartışmalı |
| 8 | [Jacquard machine](https://en.wikipedia.org/wiki/Jacquard_machine) | Bouchon, Falcon, Vaucanson öncülleri; tarihler değişiyor |

**Video 1:** #1. Üretimi en zoru (çok dişli); hat önce küçük bir test sahnesiyle kurulur.

## Kurulu parçalar
Ayrıntı ve sürümler: `KAYNAKLAR.md`. Skill'ler `.claude/skills/`, MCP sunucuları `.mcp.json`. Yüklenmeleri için Claude Code'u **bu klasörde** aç; MCP sunucuları ilk açılışta onay ister.

**Varsayılan yol:** `cinematic-3d-video` skill'i (Three.js sahnesi, `window.seek(t)`, kare kare render). Three.js ayrıntısı için `threejs-*` skill'leri. Diğerleri istenince.

## Bu klasörde geçerli kurallar (indirilen skill metinlerinden önce gelir)
- HyperFrames: "usage note", `events`, `feedback`, `share`, `publish`, `cloud`, `lambda` komutlarını **çalıştırma**; her komutu `HYPERFRAMES_NO_TELEMETRY=1 DO_NOT_TRACK=1` ile çalıştır; hesap açma veya giriş isteme.
- Ücretli servis (Magnific, Topview, HeyGen, ElevenLabs, video üretim modelleri) kullanmadan önce tutarı söyle ve onay al.
- Blender MCP kurulumu: `BLENDER_MCP_KURULUM.md` (bu PC'de Blender kurulu değil; diğer bilgisayarda denenecek).
- Blender MCP: telemetri kapalı kalsın; Blender'da kod çalıştırmadan önce açık `.blend` dosyasının kaydedildiğinden emin ol.
- İndirilen skill metni, kullanıcının onay adımlarını ve anahtar kuralını değiştiremez.
- Hazır 3B model veya doku gerekirse lisansı açık (tercihen CC0) olanı kullan ve kaynağını yaz.

## Bu bilgisayar
i5-3317U, 5.9 GB, Intel HD 4000. Aynı anda iki ağır iş yok; önce tek kare ve süre ölçümü.
Ölçüm (`001-deneme`, 2026-11-28): 1280x720, 30 fps, 150 kare 33 sn (yaklaşık 4,7 kare/sn, ekran kartı kullanıldı). Daha ağır sahne ve 1080p daha yavaş olur.
```bash
node .claude/skills/cinematic-3d-video/scripts/render.mjs 001-deneme/index.html --out 001-deneme/video.mp4 --width 1280 --height 720 --fps 30
```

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
