# Kanal 3 devam notu (2026-11-29, ses ve sahne hazır, sırada final render)

## Görev (kullanıcı)
"Git kapsamlı bir araştırma yap, kanal 3 oyun teorisi için; en az token ile en iyi sonuç. Önce tüm hazırlıkları yap... **Videoya başlamadan önce benden izin iste.**" Hedef: "aha, oyun teorisi aslında basitmiş". Tek `cizgi-karakter` karakteri (görselleri kullanıcı üretti).
Token az gitsin: oturum uzayınca / ağır aşama öncesi kendin devret.

## Onaylar
- Onaylı: senaryo, başlık "When Does Nobody Want to Move Alone?", kapak A "WHY STAY?", masa A, 95 karelik sayfa, ses **Chris** (`iP95p4xoKVk53GoZ742B`), tam ElevenLabs sesi, **final video** (29.11, soruyla).
- Onaysız: kanal adı.

## Biten
- Ses: 95 cümle `001-nash/ses/` ve `001-nash/sahne/ses/` (6907 karakter). `sahne.json`, `ses.wav`, `altyazi.srt` (sahne içinde) yenilendi. Süre 496,4 sn (kanal hedefi 5-8 dk'yı 16 sn aşıyor).
- whisper base.en + small.en: n1 yeniden üretildi, düzeldi. Diğer farklar yazım / sayı biçimi (aşağıdaki a7, d1 hariç).
- Yeni sürelerle 95 kareye bakıldı, sorun görülmedi (s11 sonu: geçiş anı, ara karelerle bakıldı).
- Hız ölçümü: 15 sn parça, 4,9 kare/sn -> tam render (14891 kare) tahmini 55-60 dk.

## Sıradaki adımlar
1. Başka ağır iş var mı bak (python / node / ffmpeg süreçleri). **29.11 20:07'de kanal_5 render'ı çalışıyordu**: bitene kadar bekle (`Wait-Process`, arka planda), ona dokunma. Boş bellek ~1 GB.
2. Final render (PowerShell, `001-nash/sahne` çalışma klasörü, `Start-Process` ile gizli ve loglu):
   `node ../../../.claude/skills/cizgi-karakter/motor/render.mjs index.html --out ../video.mp4 --width 1920 --height 1080 --fps 30 --audio ses.wav`
   İlerleme satırları `render.err.log` dosyasına gider. Yoklama yapma; `Wait-Process` ile bildirim bekle.
3. Final denetimi: cümle kareleri, geçişlerde hareketli kare, videonun sesi yazıya dökülüp senkron.
4. `altyazi.srt` (001-nash'e kopyala), bölümler, kapak A, `PAKET.md` (Fredoka atfı, yapay görsel beyanı, YouTube yapay içerik kuralı yayın günü kontrol).
5. Videoyu `Masaüstü/videolar/kanal 3/01 - kisa ingilizce ad.mp4` olarak kopyala, boyutu doğrula (kök `CLAUDE.md`).

## Oku
`kanal_3/CLAUDE.md`. Gerekirse: `SENARYO.md` (başlık, kapak, açıklama), `sahne/sahneler.js` (sahne değişecekse), `SENARYO.md` + `metin.json` birlikte (metin değişecekse).

## Ortam
(kanal_3 içinde) Python: `../kanal_2/.venv/Scripts/python.exe -B`, `PYTHONUTF8=1` (kanal_2'ye yazma). Ses denetimi: `araclar/ses_kontrol.py` başındaki komut (95 cümle 10 dk'yı aşar). Kareler: `sahne/kareler.py`. Aynı anda tek ağır iş.

## Doğrulanmayanlar, sorunlar
- Kullanıcıya dinletilecek: a7 metinde "worse place", iki üretimde de dökümde "worst place"; d1 adları (Van Huyck, Battalio, Beil) okunuşu doğrulanmadı. Claude kulakla dinleyemez.
- w4 yalnız Wikipedia. Nobel basın açıklaması denetçiye 403 verdi (ilk oturumda okunmuştu). Rakip videolar izlenmedi.
- Hareket video olarak izlenmedi. Sahne düzeltmesi sonrası bağımsız denetim tekrarlanmadı. Başlık, kapak denetlenmedi.
- İlk render denemesi kullanıcı araç çağrısını durdurunca kesildi (~50. kare); `video.mp4` yok, kendi arka plan işimiz yok.
