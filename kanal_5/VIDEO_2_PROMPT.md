# Görev: Kanal 5, video 2: "How Did Romans Lift Huge Stones Without Engines?" (listedeki #2)

Sen video 1'i (Antikythera) yapan Claude'un devamısın; o oturumları hatırlamıyorsun. Kullanıcı video 1 için **"müthişti"** dedi (2026-11-29). **Aynı titizlik, aynı ya da daha iyi kalite.**
Kurallar `CLAUDE.md` içinde (başındaki katı kurallar üstündür). `VIDEO_1_PROMPT.md` dosyasını okuman gerekmez.

## Çalışma biçimi
- Kullanıcıya Türkçe ve kısa; az token. Videodaki her şey İngilizce.
- **İki onay kapısı:** (1) konu analizi + senaryo + seslendirme metni + sahne kareleri + kapak / başlık + `PAKET.md`; (2) onaydan sonra ses ve video. Video 1'in onayları bu videoya geçmez.
- 1. onayda sor (güvenli varsayılanla): efekt ve müzik (varsayılan yok), ses (varsayılan video 1 ile aynı), çözünürlük (varsayılan 1080p30), render yeri.
- Yalnız `t/kanal_5/` içinde yaz; video klasörü `002-roman-crane/`. Commit / push yalnız istenince. Anahtar yazdırılmaz.

## Önce oku (bu sırayla, başkasını gerektikçe)
1. `t/.claude/skills/hikaye-senaryo/SKILL.md` ve `references/arastirma.md` (**ilk iş bu skill**)
2. `001-antikythera/ARASTIRMA.md` ve `sahneler.py`: yalnız biçim örneği olacak kadar (`TEXT`, `DUYGU`, `SESLE`, `ARA`, `TABLO`, `META`)
3. `araclar/` betiklerinin baş açıklamaları. 3D için `cinematic-3d-video` ve gerektikçe `threejs-*` skill'leri

## Video 1'in verdiği söz
Son cümle: "Next time: how did Romans lift huge stones without any engine?" Bu video o soruyu gerçekten yanıtlamalı. Kapanıştaki vinç çizimi yalnız temsiliydi; kaynak sayma.

## Araştırma ipuçları (hafızadan, **doğrulanmadı**; çürütmeye çalış)
- Vitruvius, *De Architectura* 10. kitap: makaralı kaldırma düzenekleri (birincil, çeviri).
- Vatikan'daki Haterii kabartması: insan yürüten tekerlekli vinç betimi.
- Heron, *Mechanica*; bloklardaki kaldırma izleri (lewis deliği, maşa deliği, kaldırma çıkıntıları).
- J. J. Coulton, "Lifting in early Greek architecture", *JHS* 1974 (vinç Romalılardan önce; "Romalılar icat etti" deme).
- L. Lancaster, Trajan Sütunu'nun inşası, *AJA* 1999: en ağır bloklar tek bir çarklı vinçle kaldırılmış olamayabilir.
- Başlangıç noktası (kaynak yerine geçmez): [treadwheel crane](https://en.wikipedia.org/wiki/Treadwheel_crane). **Kapasite rakamları çelişiyor, modern tahmin.**
- Şüpheli klişeler: tek vinçle onlarca ton, "köleler yürüttü" (kim yürüttüğüne kanıt ara), Baalbek taşları (kaldırma kanıtı mı?), "kayıp teknoloji".

Her iddiada asıl metni aç; düzeyi (birincil / yazar / ikincil / özet) ve tarihi `ARASTIRMA.md` içine yaz. Açamadığını doğrulandı sayma; reddeden siteyi zorlama. İndirilenler scratchpad'de ayrı boş klasöre; PDF için `araclar/pdftext.py`. Müze fotoğrafı ve yayımlanmış çizim kopyalama.

## Hikâye
- Omurga **Ç (Çöz):** imkânsız görünen iş → izleyici tahmin eder (A/B/C, geri sayım) → ama → zekice parça (kaldıraç / tekerlek-aks → makara → çarklı vinç) → çalıştır → en ağır taşlarda yetmiyor → sınır ve açık sorular → tahmine dönüş → soru → köprü (#3 Mekanik Türk).
- 6-8 dk (video 1: 64 cümle = 7:02). Cümle ≤135 karakter. 3 kanca taslağı, birini seç. Fikri önce en basit hâliyle göster, sonra büyüt. Zirve: vinç tam çalışırken tek plan. 3 başlık, 3 kapak; videoda olmayanı vaat etme.
- Yapım tarifi verme; fizik ve tarih anlat.

## Görsel
- Aynı atölye tarzı, kanıt etiketleri (`evidence` / `reconstruction` / `guess` / `illustration`), parça vurgusu. Video 1'e göre yeni olan: **insan figürü ile ölçek**, halat ve makaralar, ağır taş; video 1'den iyi bir görsel fikir öner (ör. canlı kuvvet göstergesi).
- Klasör kendi kendine yeter: `001-antikythera/lib/` içinden genel parçaları kopyala (tahminen `stage.js`, `math.js`, `katman.js`, `ui.js`, `three/`; bakıp doğrula), makineye özel olanları yeniden yaz. **001'i değiştirme.**
- **Mekanik testi** (video 1'deki dişli testinin karşılığı): tekerlek / aks oranı, halat kolu sayısı, halat boyu ve taşın yükselme hızını betikle hesapla; ekrandaki hareket bu hesaptan gelsin. İdeal sayıları "sürtünmesiz" diye etiketle. Halat parçaların içinden geçmesin.
- `window.seek(t)` saf; rastgelelik tohumlu; görüntüye altyazı yok; alt %15 boş.

## Hat (`t/kanal_5/` içinde, `PYTHONUTF8=1`, `.venv/Scripts/python -u`; ağır komut `sh araclar/sira.sh <komut>`)
`zaman.py <k> taslak` → `kare.py <k>` ve `--denetim` → `kapak` → `belge.py <k>` → **1. onay** → `ortam.py kredi` → `ortam.py araclar/eleven.py <k>` → `ses_kontrol.py` (uv ile, betiğin başındaki komut) → `ortam.py araclar/zaman.py <k> final` → kare denetimi → `video.py <k> taslak` → `final_kontrol.py <k> aralik|teknik taslak.mp4` → `video.py <k> taslak --boy 1920x1080 --fps 30 --olc <Sahne>` → `video.py <k> final` → `final_kontrol.py <k> kare|aralik|teknik|senkron` → `belge.py`, `PAKET.md` bölümleri → kopya: Masaüstü `videolar/kanal 5/02 - roman crane.mp4` (doğrula) → `CLAUDE.md` Durum.
Betiklerde video 1'e özel sabit kalmış olabilir; ilk kullanımda kontrol et ve 001'i bozmadan genelleştir.

## Denetim (video 1'deki düzey, eksiksiz)
- 1. onaydan önce: kendi cümle / ekran yazısı / çizim ↔ kaynak turun + sonuçlarını görmeyen bağımsız denetçi alt ajan ("çürütmeye çalış"). Bulguyu asıl metinden doğrula; büyük değişiklikte denetçiyi yeniden çalıştır (video 1'de son düzeltmeler bağımsız denetlenmedi; bu kez denetlensin).
- Tüm cümle karelerine gözle bak; yeni ibre / durak anlarını ayrıca kare al. Final video: kare, aralık, teknik, senkron.

## Video 1'den dersler
- Otomatik yerleşim denetimi **yazının 3D parça veya çizgi üstüne binmesini yakalamadı** (video 1'de iki küçük kusur kaldı): karelerde gözle ara ve düzelt.
- Ekran zamanlarını sözcük zamanlarına göre ayarla (`media/sozcuk.json` örneği), sonra kareyle denetle.
- ElevenLabs cümleleri arasında ses farkı oluyor (bir cümle ≈3 dB kısık kaldı): cümle düzeylerini ölç, sapanı finalden önce düzelt veya yeniden üret.
- Yazıya dökme "helped"i "help" duydu; senkronda rakam / yazı farkı zararsız. Yabancı ad ve yıl geçen cümleleri iki modelle dinle (eski projede ses motoru Almancaya kaydı).
- Metin değişince ses, `zaman.json`, `altyazi.srt`, kareler, bölümler birlikte yenilenir.
- Bash içinde ters bölülü Python metni bozulabiliyor: düzenleme betiğini dosyaya yaz.

## Bilgisayar
Bu PC zayıf (i5-3317U, 5,9 GB): tek ağır iş, uzunlar arka planda, yoklama; önce süre tahmini. Video 1 ölçümü: 1080p30 final 85 dk, 274 MB; `--denetim` ≈9 dk; final `senkron` >10 dk. Daha ağır sahne daha yavaş olur, ölç. Planda sonraki render'lar işyerindeki RTX 3060'lı PC'deydi: oraya geçmek için commit / push gerekir, kullanıcıya sor.
ElevenLabs kredisi tüm kanallarla ortak (starter; video 1 sırasında kalan ≈19.000 karakter notu): üretmeden önce sorgula.
