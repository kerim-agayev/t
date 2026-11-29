# Kanal 5 devir notu (2026-11-29, video 2 araştırması bitti)

## Görev (kullanıcı)
"Video müthişti… kanal 5, 2. video ile aynı titizlikle devam edelim."

## Oku
1. `VIDEO_2_PROMPT.md` (görevin tamamı)
2. `002-roman-crane/ARASTIRMA.md` (kaynaklar, iddialar, hesaplar, akış taslağı)
3. `CLAUDE.md` (katı kurallar; `t/kanal_5/` klasöründen açılmadıysa)
4. Biçim için gerektiği kadar: `001-antikythera/sahneler.py` baş kısmı; `araclar/` baş açıklamaları. `hikaye-senaryo` skill'i

## Kararlar ve onaylar
- Video 2: #2 Roma vinci, klasör `002-roman-crane/`.
- **Video 2 için henüz hiçbir onay yok** (metin, ses, video).
- Güvenli varsayılanla ilerlenen akış: `ARASTIRMA.md` sonundaki 10 adım. Omurga Ç. Tahmin sorusu: "taşı 1 m kaldırmak için ne kadar yürünür? A 1 m, B 10 m, C 60 m" (cevap C: Haterii kabartmasının Coulton okuması, 12 kat çark × 5 halat kolu).

## Biten
- Video 1: `001-antikythera/video.mp4`; kopyası Masaüstü `videolar/kanal 5/01 - antikythera.mp4`. Kullanıcı beğendi. Yayınlandığı bilinmiyor. **001'i değiştirme.**
- Video 2: `002-roman-crane/ARASTIRMA.md`.

## Sıradaki adımlar
1. Kullanıcıya kısa konu analizi ve akışı bildir (ARASTIRMA.md içinde; bu oturumda sohbette verildi mi kontrol gerekmez, 1. onayda yine sunulacak).
2. `002-roman-crane/SENARYO.md` (3 kanca, 3 başlık, 3 kapak) → `sahneler.py` (64 cümle civarı, 6-8 dk, cümle ≤135 karakter).
3. Mekanik testi (n=1/3/5 halat kolu, çark/aks 12, halat boyu, yükselme hızı) → 3D sahne (`001-antikythera/lib` içinden genel parçaları kopyala) → taslak ses → kareler ve `--denetim` → kapak → `belge.py` → `PAKET.md`.
4. İki tur denetim (kendi turun + bağımsız denetçi alt ajan) → **1. onay** için sun; onayda sor: efekt/müzik (varsayılan yok), ses (video 1 ile aynı), 1080p30, render yeri.
5. Sahne/kare aşamasından önce gerekirse yeniden `oturum-devri`.

## Yasaklar
Yalnız `t/kanal_5/` içinde yaz (istisna: biten videonun `videolar` kopyası). `t/.env` yazdırılmaz. Commit/push yalnız istenince. Onaysız ElevenLabs sesi ve video yok. Başka oturumların süreçlerine ve dosyalarına dokunma.

## Doğrulanmayanlar, sorunlar
- Lancaster 1999 **okunamadı** (403); yalnız özet. Ayrıntılarını kesin söyleme.
- Pierattini 2019 yalnız özet; Britannica / Mekanik Türk yalnız arama özeti (köprü cümlesini genel tut).
- Heron *Mechanica* doğrudan okunmadı (Coulton aktarımı). Lewis için ikincil kaynak.
- İndirilen metinler oturumun geçici klasöründeydi; kalmayabilir, bağlantılar `ARASTIRMA.md` içinde.
- Depoda commit edilmemiş değişiklikler var (video 1 ve başka kanallar; dal `kanal2-video1`). Commit istenmedi.
- Arka planda çalışan iş yok.
