# Durum: video 1 (29.11.2026, final üretildi)

## Tamam
- 1. onay (29.11.2026): stil A, başlık 1, kapak 1, kanal 2 sesi, ses efektleri.
- ElevenLabs sesi: `ses/` (55 cümle). Metin değişmedikçe yeniden üretme; kredi harcanır (üretim sonrası kalan 19.113).
- Zaman çizelgesi final sesten: 5:49,7 (`zaman.json`, `altyazi.srt`, `media/anlatim.wav`).
- Efektli karışım: `media/karisim.wav` (`araclar/sfx.py`, `efekt.py`).
- `PAKET.md` bölümleri final süreye göre; etiketler eklendi.

## Sırada
1. (Tamam, 13:25) Ses denetimi: 55 cümle yazıya döküldü. base.en 6 cümleyi işaretledi; 4 tanesi yalnız yazılış (thirty ~ 30,
   rulebook ~ rule book), Why_4 ve World_3 small.en ile tam eşleşti. Yeniden üretilen cümle yok
   (`ses_denetim_base.log`, `ses_denetim_small.log`).
2. (Tamam) `kare.py --denetim` 0 uyarı (Turn_4 ve Trip_3 yerleşimi düzeltildi), 55 cümle karesine bakıldı.
3. (Tamam) Taslak ve geçiş kontrolü.
4. (Tamam) Final `video.mp4`: 1080p30, 10492 kare, 349,73 sn, 355 MB, render 50 dk.
5. (Tamam) 55 final cümle karesi ve sahne geçişi kareleri (`media/kontrol/`); senkron 55/55 (sorunlu 0); tam çözme hatasız;
   -16,5 LUFS, tepe -1,2 dBFS; siyah ve donuk kare yok; 1,5 sn üstü sessizlik yalnız sonda (347,3-349,7).
6. **Kullanıcıda:** videoyu baştan sona izle ve dinle, sonra `PAKET.md` yayın listesi.

Her ağır işten önce çalışan `node`, `ffmpeg`, `python` süreçlerine bak (başka oturumlar bu bilgisayarı kullanıyor).
Anahtar `t/.env` içinde: Git Bash, `kanal_6/` içinde `set -a; . <(tr -d '\r' < ../.env); set +a`.
