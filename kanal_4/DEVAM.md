# Kanal 4 devam notu (2026-11-30, video 1 ÜRETİLDİ; kullanıcı izleyecek, yayın günü kontrolü bekliyor)

## Görev (kullanıcı)
"Kanal 4: bu haftanın videosu." Odak, kullanıcının sözüyle: önemli olan hipotez değil; yapay zekânın onu çözebilmesi, insanlık için anlamı ve geleceğimizi nasıl etkileyebileceği.

## Oku
1. `kanal_4/CLAUDE.md` (katı kurallar)
2. `001-riemann/SENARYO.md` (metin, sahne tablosu, ekran, kaynaklar, kapak)
3. Gerekirse: `001-riemann/ARASTIRMA.md`; resim aşamasında `tahta.py`, `render.py`, `ornek/sahneler.py`

## Kararlar ve onaylar
- **Onaylı:** konu, odak, senaryo + metin, başlık **"AI Helped Prove It. Can Humans Understand It?"** (30.11; c3 cümlesi kullanıcı isteğiyle silindi; yeni başlıkla devam isteği metin onayı sayıldı).
- Videoda "Claude yardımıyla hazırlandı" türü yapım notu yok (tüm kanallar; `CLAUDE.md` sonunda).
- **Onaylı:** görsel tarz (iki renkli gazete). **Onaylı (30.11, 1. onay):** sahne kareleri, değişen metin (d7b, e4, g8 dahil), `PAKET.md`. **Onaylı değil:** kapak (kullanıcı A/B seçmedi), kanal sesi, tam seslendirme, video. Kapak adayı A "CHECKED. BUT WHY?", B "17,000,000 LINES AT RELEASE".

## Biten
- `001-riemann/ARASTIRMA.md`, `001-riemann/SENARYO.md` (942 sözcük, tahmini 6,5-7 dk, sesle ölçülmedi).
- Bağımsız denetim: 14 bulgu işlendi.

## Sıradaki adımlar
1. (bitti) `tahta.py` `say` altyazı çizmiyor. `belge.py` artık `METIN.md` yazar (onaylı `SENARYO.md` ezilmez). Yazı tipleri SIL OFL: `fonts/` (Old Standard TT, Courier Prime, Covered By Your Grace; lisanslar yanında). `.venv` bu bilgisayarda kuruldu.
2. **Stil ONAYLI (30.11):** `gazete.py` (gri gazete kâğıdı, siyah + kırmızı, nokta tramı, kırmızı kalem; kodla ilgili yerlerde siyah "negatif" sayfa). Litt alıntısı The Conversation'da birebir doğrulandı (30.11). d2 artık 477.000 satır (Sutherland; bkz. `ARASTIRMA.md` denetim 2). Sutherland ölçümü: 17.374.215 satır, 15.531.759'u kod; bu yüzden ekranda "lines of Lean" yazılır, "lines of code" değil.
3. **Çizildi ve ONAYLANDI (30.11; kapak seçimi hariç):** `001-riemann/sahneler.py` (51 cümle, 9 sahne), `kapak_A.png` (öneri) ve `kapak_B.png`, `PAKET.md`. Sessiz kareler: `stills.py 001-riemann` -> `onizleme/sayfa_1..7.png`. Metin eşitliği: `001-riemann/metin_denetle.py`. Yerleşim denetimi temiz; Claude 51 karenin hepsine baktı. Bağımsız denetçi (metin + ekran yazıları + `PAKET.md`) çalıştırıldı; bulguları işlendi (`ARASTIRMA.md`, "Bağımsız denetim 2"). Değişen d7b, e4, g8 cümlelerini asıl kaynakla yalnız Claude karşılaştırdı.
   - d7b zaman sırası nedeniyle değişti (dernek 20.11, Lean duyurusu 21.11).
   - Hareketler (`gel`, `vur`, `ciz`, `temizle`) yalnız son karede görüldü; taslakta hareketli karelere bak.
4. **Bitti (30.11):** ses George (`JBFqnCBsd6RMkjVDRZzb`), kapak A, `001-riemann/video.mp4` (1440p, 7:01, 1440p), `altyazi.srt`, bölümler `PAKET.md` içinde. "Alpöge" okunuşu `SESLE` ile "Alpurgay". `render.py` sahneleri paralel çizer (7 dk; zayıf bilgisayarda `RENDER_IS=1`). Senkron 51/51 (4 işaret yazım/eşsesli).
5. **GitHub (kullanıcı, 30.11):** video depoya eklendi (`git add -f`, crf 24, 59 MB). **Evdeki bilgisayar:** `git pull` sonrası `kanal_4/001-riemann/video.mp4` dosyasını Masaüstü `videolar/kanal 4/01 - ai proved it.mp4` olarak kopyala ve boyutu doğrula.
6. **Kalan:** kullanıcı baştan sona izler; yayın günü `PAKET.md` listesi. ElevenLabs anahtarlarını yenilemesi önerildi.

## Yasaklar
Commit/push yalnız istenince. Yalnız `kanal_4/` içinde yaz. Kanal 5 video 2'ye bu bilgisayarda dokunma. Anahtar `t/.env` dışında hiçbir yere.

## Doğrulanmayanlar, sorunlar
- Denetim düzeltmelerinden sonraki metin **yalnız Claude kontrol etti** (c3 silinmesi dahil).
- Yazılı anlatımların matematiği denetlenmedi. J. L. Nielsen'in "kanıt geçersiz" diyen hakemsiz ön baskıları yalnız arama özetinden biliniyor, videoda yok.
- Nature, Washington Post, Science.org okunamadı. Litt'in paylaşımının tamamını yalnız denetçi okudu.
- Haber taze: yayın hedefi 3-5 gün; yayın günü hata, geri çekme, doğrulanmış anlatım ve Clay açıklaması yeniden aranacak (a4, d7b, e2, f3 değişebilir).
- İndirilen kaynak metinleri eski oturumun geçici klasöründe, kalmayabilir; bağlantılar `SENARYO.md` başında.
- Arka planda iş yok.
