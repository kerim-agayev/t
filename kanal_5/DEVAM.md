# Kanal 5 devir notu (2026-11-29, video 2: 1. onay sunulmaya hazır, son küçük denetim kaldı)

## Görev (kullanıcı)
"Video müthişti… kanal 5, 2. video ile aynı titizlikle devam edelim."
Kullanıcı ayrıca (29.11): oturum uzayınca kendin `DEVAM.md` yaz, o `/clear` yapacak; token az harcansın.

## Oku
1. `002-roman-crane/PAKET.md`
2. `VIDEO_2_PROMPT.md` yalnız "Çalışma biçimi" ve "Hat" bölümleri
3. Gerekirse: `002-roman-crane/sahneler.py`, `ARASTIRMA.md` (sonunda "Denetim 1"), `lib/cekimler.js`. Kare sayfalarının hepsini yeniden açma.

## Kararlar ve onaylar
- Video 2 için **hiçbir onay yok** (metin, ses, video).

## Biten
- `002-roman-crane/`: `sahneler.py` (73 cümle, taslak 7:43,0), `lib/` 3D sahne, `mekanik_test.mjs` (hepsi tamam), taslak ses + `zaman.json` + `altyazi.srt`, `SENARYO.md`, `SESLENDIRME.md`, `PAKET.md` (bölümler güncel), `kapak/kapak_1..3.png` (öneri 1, "NO ENGINE").
- Denetim: kendi turum + bağımsız denetçi 3 tur (iki metin turu, bir kare turu); bulgular işlendi.
- Kareler: 71 cümlelik tam tur gözle temiz; sonra değişen Wheel_4, Windlass_1, Grip_1, Known_4-6 tek tek bakıldı.

## Sıradaki adımlar
1. `sh araclar/sira.sh env PYTHONUTF8=1 .venv/Scripts/python -u araclar/kare.py 002-roman-crane --denetim` (arka planda, ≈5-10 dk) ve `kare.py 002-roman-crane Wheel_4` (başlığı son kareden sonra iki satır yapıldı, görülmedi).
2. İstenirse tam kare turu (`kare.py 002-roman-crane`; `onizleme/sayfa_*.png` şu an 71 cümlelik eski tur).
3. **1. onay** için sun: konu analizi (ARASTIRMA.md), 3 başlık, 3 kapak, kare sayfaları, süre; sor: efekt/müzik (varsayılan yok), ses (video 1 ile aynı), 1080p30, render yeri. Denetim sınırlarını da yaz (aşağıda).
4. Onaydan sonra `VIDEO_2_PROMPT.md` "Hat": kredi → ElevenLabs → ses denetimi → final zaman → ekran zamanlarını sözcük zamanlarıyla ayarla → kare denetimi → video.

## Yasaklar
Yalnız `t/kanal_5/` içinde yaz (istisna: biten videonun `videolar` kopyası). 001'i değiştirme. `t/.env` yazdırılmaz. Commit/push yalnız istenince. Onaysız ElevenLabs sesi ve video yok. Başka oturumların süreçlerine dokunma (bu PC'de başka render'lar çalışıyor; hep `sira.sh`).

## Doğrulanmayanlar, sorunlar
- Denetçinin 3. turundan sonraki değişiklikler (Known_4-6 yeni cümleler ve kartlar, Wheel_4, levye, TABLO) **yalnız Claude kontrol etti**.
- Hareket (yürüme, halat akışı, ırgat) durağan karelerden denetlenemedi; taslak/final videoda bak.
- Lancaster 1999 makalesi okunamadı (yalnız yayıncı özeti); Trimble 2018 yalnız Different Visions alıntısıyla; Pierattini ve Mekanik Türk yalnız özet; Heron doğrudan okunmadı.
- ElevenLabs kredisi (29.11 sorgusu): kalan 16.056; video 2 ≈6.790 karakter.
- İndirilen kaynak metinleri eski scratchpad'de (`...\ca93bc2d-9d43-48ed-b968-d1a1d223a763\scratchpad\kaynak\`), kalmayabilir; bağlantılar `ARASTIRMA.md` içinde.
- Arka planda çalışan işim yok (yarıda kesilen `--denetim` süreçleri durduruldu).
