# Devam görevi: Kanal 5, video 1 (Antikythera): videoyu bitir

## Kullanıcının talimatı (2026-11-29)
"Renderi bitir ve en az tokenla yapabileceğin en iyi videoyu ortaya çıkar."
Onay durumu: kullanıcı 1. onayı verdi ("onay, efektsiz devam et"); ses ve video üretimi onaylı. Ses efekti ve müzik yok. Kapak 3 seçildi.

## Çalışma biçimi
- Türkçe ve kısa yaz. Araştırmayı, senaryoyu, denetçi ajanları tekrarlama; yalnız aşağıdaki işi yap. Gereken dosya dışında okuma.
- Uzun işi arka planda çalıştır, yoklama. Önce süre tahmini ver.
- Bu zayıf bilgisayarda tek ağır iş: ağır komutu `sh araclar/sira.sh <komut>` ile çalıştır (öteki oturumların render'ı bitince başlar). Onların süreçlerine ve klasörlerine dokunma.
- Yalnız `t/kanal_5/` içinde yaz. Anahtarı (`t/.env`) yazdırma. Commit/push yalnız istenince; `video.mp4` GitHub'a gitmez.
- Katı kurallar `CLAUDE.md` başında. Yapmadığın kontrolü yaptım deme.

## Biten
- `ses/` 64 ElevenLabs satırı (`eleven_v4`, kanal 2 sesi; plan starter, kalan ≈19.000 karakter). Yazıya dökme (base.en + şüpheliler small.en) ve dil algılama yapıldı, sorun görülmedi.
- Tek metin değişikliği: "Debated too" → "Also debated" (satır yeniden üretildi, dinlendi).
- `zaman.json`, `altyazi.srt`, `media/anlatim.wav` gerçek sesten (7:02,3; -16,6 LUFS).
- Ekran zamanları sözcük zamanlarına göre ayarlandı (`media/sozcuk.json`; `lib/cekimler.js`, `lib/sahne.js`; önceki hâl `media/yedek_lib/`). **Kareyle denetlenmedi.**

## Kalan (sırayla)
Komutlar `t/kanal_5/` içinde, `PYTHONUTF8=1`, Python: `.venv/Scripts/python -u`.
1. `araclar/kare.py 001-antikythera` → 6 sayfaya bak, uyarıları düzelt.
2. Yeni ibre durakları: `araclar/kare.py 001-antikythera t=246.18,248.90,282.25,283.19,284.24,304.08,306.15,366.10,369.60`. Beklenen: Calendar_3 sonda ibre ve parlayan etiket **year 1 (Olympia)**; Eclipse_4 sırayla ibre ve etiket **+0, +8, +16**; Planets_2 halkalar sonda tam; Debate_5 önce 365, sonra 354-355 kartı.
3. `araclar/kare.py 001-antikythera --denetim` (≈9 dk, 0 uyarı olmalı).
4. `araclar/video.py 001-antikythera taslak` → `araclar/final_kontrol.py 001-antikythera aralik taslak.mp4` (sayfalara bak: geçiş, takılma, üst üste yazı), `... teknik taslak.mp4`. Bu betik henüz hiç çalıştırılmadı.
5. Süre ölç: `araclar/video.py 001-antikythera taslak --boy 1920x1080 --fps 30 --olc Moon`. Toplamı bildir. Varsayılan 1080p30; 1440p toplamı 3 saatin altındaysa 1440p.
6. Final: `araclar/video.py 001-antikythera final` arka planda (kesilirse biten sahneler `media/` içinde kalır; `--sahne Ad ...` ile devam). Kullanıcı isterse kendi terminalinde çalıştırır: `.\.venv\Scripts\python.exe -u araclar\video.py 001-antikythera final`.
7. Final denetimi: `final_kontrol.py` `kare`, `aralik`, `teknik`, `senkron` (senkron komutu betiğin başında). Beklenen sessizlikler: Hook sonu geri sayım (3,4 sn), Planets sonu (5,5 sn), video sonu.
8. `araclar/belge.py 001-antikythera`; `PAKET.md`: bölümler 0:00 What was it? · 0:37 A computer? · 1:04 What survives · 1:47 The gear trick · 2:17 The Moon gears · 2:57 Pin and slot · 3:43 The calendar · 4:10 Eclipses · 4:45 The planets: a proposal · 5:31 Open questions · 6:29 Your guess; ses satırı "henüz üretilmedi" → ElevenLabs starter (29.11.2026'da sorgulandı); "taslak, onay bekliyor" ifadelerini güncelle. `CLAUDE.md` "Durum" bölümünü güncelle.

## Teslimde söyle
- Sesi kulakla dinleyemiyorum, videoyu gerçek zamanlı izleyemiyorum: kullanıcı baştan sona izlemeli.
- Özellikle dinlensin: "helped them" (Evidence_4, ≈1:30; model "help" duydu), "de Solla Price" (≈0:43), Close_2 öbür cümlelerden ≈3 dB kısık.
- İkinci bağımsız denetimden sonraki düzeltmeler yalnız Claude tarafından kontrol edildi. Yayın listesi `PAKET.md` içinde.
