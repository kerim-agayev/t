# Kanal 3: "Zor sanılan, kolay fikirler"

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

## İlk 50 video (yayın sırası)
Alan: O oyun/strateji, P para/ekonomi, S sayı/olasılık, D doğa, B bilgisayar. Durum: **✓** temel nokta 2026-11-27 aramasında görüldü (özet düzeyi); **⚠** tartışmalı veya sık yanlış anlatılan; boş = doğrulanmadı. Başlıklar taslak.

| # | Alan | Başlık | Küçük model / görsel | Omurga | Durum |
|---|---|---|---|---|---|
| 1 | O | When Does Nobody Want to Move Alone? | yolun sağı mı solu mu? Nash dengesi | Y | ✓ |
| 2 | P | Where Does New Money Come From? | iki sütunlu banka defteri: kredi yazılınca mevduat doğar | Y | ✓ |
| 3 | D | Why GPS Needs Einstein: Clocks Off by 38 Microseconds a Day | uydu saati ile cep saati; günde yaklaşık 38 mikrosaniye | G | ✓ |
| 4 | S | Better in Both Boxes, Worse When Combined? Simpson's Paradox | iki kutuda toplar; birleştirince sonuç ters döner | Y | ✓ |
| 5 | B | Share a Secret in Public Using Paint: Diffie-Hellman Explained | boya karıştırma: karıştırmak kolay, ayırmak zor | G |  |
| 6 | O | The Winner's Curse: Why the Top Bid for a Jar of Coins Often Loses | bir kavanoz bozuk para ve tahminler | Y | ✓ |
| 7 | P | The Best Chef Washes Faster, but Shouldn't: Comparative Advantage | iki kişi, iki iş: karşılaştırmalı üstünlük | M |  |
| 8 | S | Lily Pads Double Every Day. When Is the Pond Half Covered? | gölü kaplayan nilüfer; yarısı hangi gün? | Y |  |
| 9 | D | Cold Coffee Could Reheat Itself. Why Doesn't It? Entropy | iki kutuda zıplayan toplar: entropi | M |  |
| 10 | B | Find the Fastest Route Like a Map App: Dijkstra's Spreading Wave | küçük şehirde yayılan dalga (Dijkstra) | M |  |
| 11 | O | Pair Thousands So No Two Would Swap: The Matching Behind a Nobel | teklif, beklet, reddet turları (Gale-Shapley) | M | ✓ |
| 12 | P | 10 Used Cars: Why the Good Ones Leave First (Market for Lemons) | 10 araba; fiyat düştükçe iyiler çekilir | M |  |
| 13 | S | Drop Marbles Through Pins and a Bell Curve Appears. Why? | çivili tahtadan düşen bilyeler | M |  |
| 14 | D | Alan Turing's Idea: Two Chemicals That Could Draw Zebra Stripes | yayılan ve bastıran iki madde (Turing) | G |  |
| 15 | B | Three Circles Let a Computer Fix Its Own Errors: Hamming Code | üç çemberli bit bulmacası (Hamming) | G |  |
| 16 | O | Game Theory of Penalty Kicks: Why Random Can Be Smartest | penaltı: kaleci ile atıcı | M |  |
| 17 | P | More Money, Same Ten Apples: What Happens to Prices? | on elmalı mini ekonomi; modelin sınırını söyle | M |  |
| 18 | S | Why Top Scorers Often Do Worse Next Time (Regression to the Mean) | zar + yetenek: ortalamaya dönüş | Y |  |
| 19 | D | The Same Sunlight Makes a Blue Sky and a Red Sunset. Why? | kısa dalga daha çok saçılır | M |  |
| 20 | B | Shrink a File Without Losing a Single Letter: Huffman Coding | sık harfe kısa kod (Huffman) | M |  |
| 21 | O | Add a Road, and All 4,000 Drivers Get Slower? Braess's Paradox | 4000 arabalık oyuncak harita; yol ekle, herkes yavaşlasın | Y | ✓ |
| 22 | P | Two Bonds, One Rate Rise: Why Your Old Bond Is Suddenly Worth Less | tahterevalli ve iki kâğıt | M |  |
| 23 | S | How to Count Fish You Can't See: Catch, Mark, Recapture | yakala, işaretle, yeniden yakala | G |  |
| 24 | D | How a Vaccine Shot Protects Someone Who Never Got One | nokta kalabalığında kopan zincirler | M |  |
| 25 | B | Gradient Descent: How AI Learns by Walking Down a Foggy Hill | sisli tepede aşağı adım: gradyan inişi | M |  |
| 26 | O | Can Any Ranked Vote With Three Candidates Be Fair? Arrow's Theorem | üç aday, döngü; Arrow'un koşullarını söyle | Y |  |
| 27 | P | A Tax Charged to Sellers Can Land on Buyers. Who Really Pays? | alıcı ile satıcı arasında kayan yük | Y |  |
| 28 | S | A Fair Coin Can Look 'Statistically Significant'. Here's How | hilesiz parayla "şanslı" deneyler | Y | ⚠ |
| 29 | D | Steel Sinks, Steel Ships Float. Weigh the Spilled Water to See Why | taşan su tartılır | M |  |
| 30 | B | No Program Can Catch Every Endless Loop: The Halting Problem | kendini soran program | G |  |
| 31 | O | Why a Peacock's Tail and a Diploma Work the Same Way | pahalı işaret: tavus kuşu, diploma modeli | G |  |
| 32 | P | Ten Savers in a Queue: How a Healthy Bank Can Still Fail | kuyruktaki on mudi | M |  |
| 33 | S | Apartment Hunting? The 37% Rule Says When to Stop Looking | yaklaşık %37 kuralı ve koşulları | M |  |
| 34 | D | Natural Selection in Colored Dots: Design With No Designer | renkli noktalar: değişim + seçilim | M |  |
| 35 | B | How a Random Clicker Ranked the Whole Web: Google's PageRank | rastgele tıklayan gezgin (PageRank) | M |  |
| 36 | O | Two Ice Cream Sellers, One Beach: Why Rivals Sit Side by Side | sahilde iki dondurmacı (Hotelling) | M |  |
| 37 | P | Lost in a Desert, Would You Trade a Diamond for Water? | çöldeki bardak: marjinal değer | G |  |
| 38 | S | Drive 30 mph There, 60 mph Back. Your Average Isn't 45 | aynı yol, farklı süre: harmonik ortalama | Y |  |
| 39 | D | Wings Push Air Down: How a Heavy Plane Really Stays Up | havayı aşağı iten kanat; yaygın yanlış açıklama | Y | ⚠ |
| 40 | B | Checking a Sudoku Is Easy, Solving It Is Hard: P vs NP | dolu sudoku ile boş sudoku (P ve NP) | M |  |
| 41 | O | Why Aggressive Animals Don't Take Over: The Hawk-Dove Game | şahin ve güvercin noktaları | M |  |
| 42 | P | Four Passengers, Same Seat, Four Prices. Why Airlines Do It | dört yolcu, dört ödeme isteği | G |  |
| 43 | S | Benford's Law: Why So Many Numbers in Real Data Start With 1 | büyüyen sayı şeridi (Benford); hangi veride geçmez | G |  |
| 44 | D | How a Dead Tree Tells Its Age: Radiocarbon Dating | yarıya inen noktalar: radyokarbon | G |  |
| 45 | B | Fourier's Trick: Spinning Sticks That Pull Notes Out of Noise | dönen çubuklardan dalga (Fourier) | M |  |
| 46 | O | Two Losing Coin Games That Can Win in Turns: Parrondo's Paradox | iki para oyunu sırayla (Parrondo); koşulları söyle | G |  |
| 47 | P | A Tiny Village's Ledger Shows What GDP Counts, and What It Misses | küçük köyün hesap defteri | M |  |
| 48 | S | Cantor Proved Some Infinities Are Bigger. A List Shows How | listede olmayan sayıyı kur (Cantor) | G |  |
| 49 | D | One Photon at a Time, and Stripes Still Appear: Double Slit | nokta nokta beliren desen; yorum tartışmalı | G | ⚠ |
| 50 | B | How Chatbots Pick the Next Word: Count It by Hand | küçük metinden sonraki sözcük sayımı; gerçek model farkı | M |  |

Aramada görülen kaynaklar: [Braess](https://en.wikipedia.org/wiki/Braess%27s_paradox), [para yaratımı (Bank of England 2014)](https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy), [GPS ve görelilik](https://arxiv.org/pdf/gr-qc/0507121), [Simpson](https://plato.stanford.edu/Entries/paradox-simpson/), [açık artırma Nobel 2020](https://news.stanford.edu/?p=37318), [eşleştirme Nobel 2012](https://www.nber.org/news/alvin-e-roth-and-lloyd-s-shapley-won-nobel-prize-2012-developing-theory-stable-allocations-and).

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
