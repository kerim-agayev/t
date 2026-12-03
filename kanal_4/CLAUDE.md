# Kanal 4: haftanın olayı

## Visual toolkit: boards + 3D in every video (user, 2026-12-03; mandatory, overrides older single-style notes)
The channel started as whiteboard / darkboard sketch only. Now every video mixes tools: keep the channel's board/sketch look where it explains best (diagrams, numbers, steps), and add **moving 3D** (Blender, Three.js) for the key objects, events and the visual peak, plus other installed skills where they fit (`bang-motion`, `map-animation`, `still-image-editing`, `manim-*`, `earshot`, `hareketli-sahne`). Pick the tool per scene; plan at least one strong 3D moment in the first 30 s. Why: videos with 3D get watched more (user observation; check against Studio retention). Render budget, GPU guard and rights rules still apply.

Bu klasör dördüncü, bağımsız kanal. `kanal/`, `kanal_2/`, `kanal_3/` dosyalarını değiştirme. Ortak tercihler kökteki `../CLAUDE.md` içinde: kısa Türkçe cevap, video dili İngilizce, onaylı adımlar, anahtar yalnız `../.env` içinde, commit/push yalnız istenince.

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
- Anahtar yalnız `t/.env` içinde. Video dosyası GitHub'a yalnız kullanıcı açıkça isteyince gönderilir. Commit ve push yalnız istenince.
- Bu bilgisayarda aynı anda tek ağır iş; başka oturumun süreçlerine ve kanal klasörlerine dokunma.

## Karakter gerekiyorsa (kullanıcı, 2026-11-29)
`../.claude/skills/cizgi-karakter/SKILL.md` (basit kod figürü veya canlandırılan ayrıntılı karakter). **Kullanıp kullanmayacağına videoyu yapan oturum karar verir:** her videoda zorunlu değil; varsayılan basit figür, ayrıntılı karakter yalnız gereken sahnelerde.
**Görsel gerektiğinde (kullanıcı, 2026-11-29):** İngilizce prompt ve dosya adlarını kullanıcıya yaz, hangi klasöre koyacağını söyle; görselleri o üretip verir. Yalnız video gerçekten gerektiriyorsa iste. Yalnız çizim ve karakter; fotoğraf veya belge ürettirme. `yesil-kazak` karakteri ve videoları yalnız denemeydi.

## Niş ve vaat (kullanıcı, 2026-11-28)
- **Her hafta bir video:** o haftanın en çok konuşulan önemli olayı araştırılıp anlatılır.
- **Konu araştırması haftalık yapılır;** önceden konu listesi çıkarma.
- **Öneriler (onaylanmadı):** alan önceliği bilim, matematik, teknoloji; süre 8-10 min when the topic supports it, some videos 10-15 min, never padded (root `CLAUDE.md`, "Video length"); izleyici haberi duymuş ama anlamamış İngilizce izleyici; vaat "What actually happened, and why it matters".
- **Ad adayları (müsaitliğine bakılmadı):** The Week Explained, This Week's Big Question, Behind the Headline.

## Videolar
| # | Hafta | Konu | Durum |
|---|---|---|---|
| 1 | 28.11.2026 haftası | **Riemann hipotezi** (kullanıcı seçti) | başlanmadı; araştırma yapılmadı |

Video 1 notu: bu hafta neden konuşulduğu **henüz araştırılmadı**. Önce neyin duyurulduğunu birincil kaynaktan bul. Bir kanıt iddiası varsa hakem ve uzman durumunu ayrıca doğrula; doğrulanmadıysa "çözüldü" deme.

## Haftalık akış
Kullanıcı **"kanal 4: bu haftanın videosu"** deyince başla. Haber eskidiği için hedef 3-5 günde yayın.

1. **Konu araştırması** (o günün tarihiyle web araması): 3 aday. Her biri için ne oldu, tarih, en az iki bağımsız güvenilir kaynak, birincil kaynak var mı, çizimle anlatılır mı. Birini öner; **kullanıcı seçer.** (Video 1 seçili, bu adımda yalnız olay araştırılır.)
2. **Derin araştırma** -> `NNN-ad/ARASTIRMA.md`: birincil kaynak + eleştiri/karşı görüş; her iddiaya düzey (birincil / ikincil / özet) ve "şu tarih itibarıyla".
3. `hikaye-senaryo` skill'i: senaryo, metin, resimler, kapak, başlık, `PAKET.md`. **1. onay.**
4. Ses, ses denetimi, taslak, final, kare ve senkron denetimi. Onaysız ses ve video üretme.
5. **Yayın günü** durumu yeniden kontrol et (düzeltme, geri çekme, yeni açıklama). Değiştiyse metni güncelle.

### Konu seçme ölçütü
- Gerçekten o hafta konuşuluyor (kaynakla göster; talebi veya izlenmeyi uydurma).
- Birincil kaynağa ulaşılıyor (makale, resmi duyuru, kurum).
- 5-7 dakikada çizimle anlatılıyor; bir ay sonra da merak ediliyor.
- Kaçın: süren trajediler, parti siyaseti, sağlık veya yatırım öğüdü, kişiler hakkında doğrulanmamış suçlama.

## Doğruluk kuralları (haber nişinin en büyük riski)
- **İddia, duyuru, ön baskı, hakemli yayın, bağımsız doğrulama** ayrı şeylerdir; videoda hangisi olduğu söylenir ve ekranda görünür.
- Uydurma alıntı, sayı, diyalog yok. Açılamayan kaynak doğrulanmış sayılmaz.
- Çizim veri gibi görünmesin ("sketch" etiketi). Ekran yazısı da iddiadır.
- Başlık ve kapakta videoda olmayan vaat yok; doğrulanmamış sonuç soru olarak yazılır.
- Teslimden önce iki denetim: kendi cümle-kaynak karşılaştırman ve bulgularını görmeyen bağımsız bir denetçi alt ajan.

## Görsel tarz (ilk videoda 2-3 örnek kareyle onaylat)
- Öneri **"haftalık gazete sayfası":** manşet, sütunlar, kırmızı kalem notları, "claimed / checked" damgaları.
- Kanal 1 (tahta), kanal 2 (defter, marj) ve kanal 3 (masa üstü) ile aynı renk, zemin ve yazı düzeni olmasın.
- **Kodlanmadı:** bu görünümün sınıfları ilk videoda yazılacak. `../kanal_2/stills.py` (videosuz kare + yerleşim denetimi) `marj.py` görünümüne bağlı; yeni görünüme uyarlanarak kopyalanabilir.

## Kurulum
`.venv` yoksa `kanal_4/` içinde bir kez:
```bash
uv venv -p 3.13 && uv pip install -r requirements.txt
.venv/Scripts/python render.py ornek taslak      # kurulum denemesi
```

## Üretim komutları (`kanal_4/` içinde, Git Bash)
```bash
PYTHONUTF8=1 .venv/Scripts/python render.py NNN-ad taslak
set -a; . <(tr -d '\r' < ../.env); set +a
PYTHONUTF8=1 .venv/Scripts/python eleven.py NNN-ad
PYTHONUTF8=1 uv run --no-project -p 3.13 --with faster-whisper python -X utf8 -I araclar/ses_kontrol.py NNN-ad
PYTHONUTF8=1 .venv/Scripts/python -u araclar/final_render.py NNN-ad > final.log 2>&1      # arka planda
PYTHONUTF8=1 uv run --no-project -p 3.13 --with pillow python -X utf8 -I araclar/final_kontrol.py NNN-ad kare
PYTHONUTF8=1 uv run --no-project -p 3.13 --with faster-whisper python -X utf8 -I araclar/final_kontrol.py NNN-ad senkron
```
- **Ses:** kanal 4 için seçilmedi; ilk videoda sor. `.env` içindeki `ELEVENLABS_VOICE_ID` kanal 2'nin sesi; başka ses seçilirse komuttan önce `ELEVENLABS_VOICE_ID=...` ile değiştir. Model `eleven_v4`; duygu etiketleri ve `SESLE` (yalnız sese giden yazılış) `sahneler.py` içinde.
- Sesi gönderdikten sonra yıl ve yabancı isim geçen cümlelere dikkat: kanal 2'de motor bir cümlede Almancaya kaydı.
- `video.mp4` `.gitignore` içinde; yalnız kullanıcı isteyince `git add -f` ile gönderilir (100 MB altı; video 1 gönderildi, 30.11).

## Bu bilgisayar
i5-3317U, 5.9 GB: aynı anda iki ağır iş yok. Yaklaşık 7 dakikalık video: taslak 10 dk, 1440p final 50-65 dk.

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
