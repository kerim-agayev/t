# Kanal 4: haftanın olayı

Bu klasör dördüncü, bağımsız kanal. `kanal/`, `kanal_2/`, `kanal_3/` dosyalarını değiştirme. Ortak tercihler kökteki `../CLAUDE.md` içinde: kısa Türkçe cevap, video dili İngilizce, onaylı adımlar, anahtar yalnız `../.env` içinde, commit/push yalnız istenince.

## Niş ve vaat (kullanıcı, 2026-11-28)
- **Her hafta bir video:** o haftanın en çok konuşulan önemli olayı araştırılıp anlatılır.
- **Konu araştırması haftalık yapılır;** önceden konu listesi çıkarma.
- **Öneriler (onaylanmadı):** alan önceliği bilim, matematik, teknoloji; süre 5-7 dk; izleyici haberi duymuş ama anlamamış İngilizce izleyici; vaat "What actually happened, and why it matters".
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
- `video.mp4` GitHub'a gönderilmez (`.gitignore`).

## Bu bilgisayar
i5-3317U, 5.9 GB: aynı anda iki ağır iş yok. Yaklaşık 7 dakikalık video: taslak 10 dk, 1440p final 50-65 dk.
