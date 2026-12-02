# Kanal 6: Gözünün önündeki şeylerin gizli tarihi (Vox benzeri kolaj)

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
- **50 video listesi onaylandı (kullanıcı).** Video 1 = #1 dur levhası; görev metni **`VIDEO_1_PROMPT.md`**.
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

## İlk 50 video (onaylı liste, yayın sırası; başlık araştırmaya göre düzeltilebilir)
Durum: **✓** temel nokta 2026-11-29 aramasında özet düzeyinde görüldü; **⚠** tartışmalı, efsane payı yüksek veya kesin cevap olmayabilir; boş = **doğrulanmadı**. ✓ olanlar da yazılmadan önce birincil kaynaktan kontrol edilir.

| # | Omurga | Başlık | Kanca ve kolaj taşıyıcısı | Durum |
|---|---|---|---|---|
| 1 | İ | Stop Signs Weren't Always Red | sarı levha kırmızıya döner | ✓ ⚠ |
| 2 | M | Was QWERTY Really Built to Slow You Down? | daktilo tuşları, telgrafçı belgeleri | ✓ ⚠ |
| 3 | İ | Fold A4 Paper in Half: Why the Shape Never Changes | A4'ü katla: oran hiç değişmez | ✓ |
| 4 | İ | The Barcode Began as Lines Drawn in the Sand | barkod, kuma çizilen çizgiler | ✓ |
| 5 | M | Green Traffic Lights Once Meant Caution, Not Go | demiryolu fenerleri | ✓ |
| 6 | A | Men's and Women's Buttons Are on Opposite Sides. Why? | iki gömlek, üç teori | ✓ ⚠ |
| 7 | İ | The 1939 Meeting That Turned School Buses Yellow | 1939 renk numuneleri | ✓ |
| 8 | M | Manhole Covers Are Round So They Can't Fall In. Right? | kare kapak deliğe düşer | ✓ ⚠ |
| 9 | M | Did Roman Chariots Set the Width of Railways? | ray açıklığı ve araba izi | ⚠ |
| 10 | İ | The Hole in a Ballpoint Pen Cap Is No Accident | kalem kapağı yakın plan |  |
| 11 | A | Do Clock Hands Turn Clockwise Because of a Sundial? | gölge ve kadran | ⚠ |
| 12 | İ | Why Does an Hour Have 60 Minutes, Not 100? | kil tabletlerden saate | ⚠ |
| 13 | M | February Is Shorter Than Every Other Month. Why? | yırtılan takvim yaprakları | ⚠ |
| 14 | A | Why the World Never Agreed Which Side of the Road to Drive On | haritada ikiye bölünen yollar | ⚠ |
| 15 | İ | What Was the Tiny Jeans Pocket For? An Old Catalog Says | eski katalog sayfası |  |
| 16 | İ | The Patent That Put Metal Rivets on Your Jeans | perçin ve patent |  |
| 17 | İ | Phones Put 1 on Top, Calculators Put 7. Why? | telefon ve hesap makinesi yan yana |  |
| 18 | İ | Feel the Bumps on F and J? They're There for a Reason | F ve J'ye parmak |  |
| 19 | İ | Why Coins Have Ridges: People Were Clipping the Silver | kenarı kırpılan gümüş para |  |
| 20 | İ | Plane Windows Are Layered. Why Does One Layer Have a Hole? | pencere katmanları kesiti |  |
| 21 | İ | The Crack That Took the Corners Off Plane Windows | köşeden başlayan çatlak | ⚠ |
| 22 | A | Why Are So Many Pencils Yellow? Old Ads Hold a Clue | reklam kupürleri | ⚠ |
| 23 | M | Did a Norwegian Invent Your Paper Clip? | ataş şekilleri ve patentler | ⚠ |
| 24 | İ | The Recycling Symbol's Three Arrows Were Drawn by a Student | üç ok katlanır |  |
| 25 | İ | Exit Signs Show a Running Man. He Came From a Contest | tabela yarışması |  |
| 26 | İ | Before Email, the @ Sign Was Already on the Keyboard. Why? | eski tuş takımı |  |
| 27 | İ | The QR Code Was First Made for Car Parts | QR'ın üç köşesi |  |
| 28 | M | The Save Icon Is Still a Floppy Disk. Why Did It Survive? | disket küçülüp simge olur |  |
| 29 | A | When Did Pink Become "For Girls"? Check the Old Magazines | eski dergi sayfaları | ⚠ |
| 30 | M | Did One Queen Make Wedding Dresses White? | 1840 gravürü | ⚠ |
| 31 | A | Why Are So Many Barns Red? The Clue Is in Old Paint Recipes | boya tarifleri | ⚠ |
| 32 | A | Were US Dollars Printed Green to Beat Counterfeiters? | mürekkep ve sahtecilik | ⚠ |
| 33 | İ | Surgeons Once Wore White. Why Did They Switch to Green? | beyazdan yeşile ameliyathane | ⚠ |
| 34 | A | The Still-Debated Reason Fire Engines Are Red | itfaiye renkleri | ⚠ |
| 35 | M | Seven Days a Week: Do the Planets Explain It? | gezegen adları ve takvim | ⚠ |
| 36 | İ | Eggs Come in Twelves, Not Tens. Why? | on ikilik sayma | ⚠ |
| 37 | İ | Flip a Soda Can: Why Is the Bottom Pushed In? | kutu tabanı kesiti |  |
| 38 | İ | Why Is a Wine Bottle 750 Millilitres? | şişe ölçüleri | ⚠ |
| 39 | İ | Pizza Is Round. So Why Is the Box Square? | düz karton açılır |  |
| 40 | M | Was Black Always the Color of Funerals? | yas giysisi gravürleri | ⚠ |
| 41 | İ | Dashed Road Lines Are Much Longer Than They Look | çizgiyi insanla ölç |  |
| 42 | İ | Who Picked Your Emergency Number? The Rotary Dial Had a Say | eski çevirmeli kadran |  |
| 43 | A | Why Do Some Buildings Skip Floor 13? | asansör düğmeleri | ⚠ |
| 44 | İ | Passports Come in Just a Few Colors. Who Decided That? | pasport yelpazesi | ⚠ |
| 45 | İ | Why Every Country Seems to Have Its Own Plug | dünya prizleri kolajı |  |
| 46 | M | Did We Shake Hands to Prove We Had No Weapon? | antik kabartmalar, silah teorisi | ⚠ |
| 47 | İ | How a Soldier's Scarf May Have Become Your Necktie | asker atkısından kravata | ⚠ |
| 48 | İ | The Rulebook Behind the Gap in Public Toilet Seats | oturak şeması ve yönetmelik |  |
| 49 | İ | Your Tape Measure's Loose Hook Isn't Broken | kancanın kayması |  |
| 50 | İ | Golf Balls Used to Be Smooth. Why Did Dimples Win? | pürüzsüz top ve eski toplar |  |

### İlk 8 için aramada görülen kaynaklar ve uyarılar
| # | Kaynak | Uyarı |
|---|---|---|
| 1 | [FHWA MUTCD tarihi](https://mutcd.fhwa.dot.gov/kno-history.htm), [99% Invisible](https://99percentinvisible.org/article/red-white-sometimes-blue-how-safety-shaped-the-octagonal-stop-sign/) | "kenar sayısı = tehlike" anlatımı popüler özet; 1954'e kadar sarı zemin iddiasını birincilden doğrula |
| 2 | [Yasuoka makalesi](https://repository.kulib.kyoto-u.ac.jp/dspace/bitstream/2433/139379/1/42_161.pdf), [Smithsonian](https://www.smithsonianmag.com/history/fact-of-fiction-the-legend-of-the-qwerty-keyboard-49863249/) | tartışma açık; sıkışma açıklamasını "yanlış" diye kesin söyleme |
| 3 | [Markus Kuhn](https://www.cl.cam.ac.uk/~mgk25/iso-paper.html) | Lichtenberg 1786 mektubu, DIN 476 1922, ISO 216 1975 |
| 4 | [Smithsonian](https://www.smithsonianmag.com/innovation/history-bar-code-180956704/), [IBM](https://www.ibm.com/history/upc) | patent veriliş günü iki farklı |
| 5 | [traffic light history](https://en.wikipedia.org/wiki/History_of_traffic_lights) | 1868 Londra'da yeşil "dikkat"; ilk elektrikli işaretin sahibi tartışmalı |
| 6 | [Smithsonian](https://www.smithsonianmag.com/smart-news/mens-shirts-button-on-the-right-why-do-womens-button-on-the-left-180957361/) | kimse kesin bilmiyor |
| 7 | [Smithsonian](https://www.smithsonianmag.com/history/history-how-school-buses-became-yellow-180973041/) | renk adı kaynaktan kaynağa değişiyor; federal zorunluluk değil |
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
