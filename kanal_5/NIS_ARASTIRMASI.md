# Kanal 5 niş araştırması (2026-11-29)

Durum: **kullanıcı A'yı seçti (2026-11-29).** İlk 50 video `CLAUDE.md` içinde. Talep ölçümü hâlâ eksik.

## Koşullar
- 5-10 dakika, İngilizce, Three.js ile 3D.
- Diğer kanallarla çakışmasın: 1 uzay ve ölçek, 2 zihin tuzakları, 3 kolaylaşan zor fikirler, 4 haftanın olayı.

## Veri
### a) YouTube Data API analizi (2026-11-27, `../NIS_ARASTIRMASI.md` bölüm 8)
Küçük kanal (100 bin abone altı) medyan izlenmesi: ölçek karşılaştırma 111.162 (ilk 5 kanal payı %64), psikoloji 76.356, uzay 8.720, "ne olurdu" 634, mühendislik 295, bilim tarihi 262. Sorgular 3D'ye özel değildi.

### b) YouTube araması, tek sorgu (2026-11-29, "how it works 3d animation")
Chrome bağlantısı koptuğu için toplama **yarım kaldı**; yalnız ilk sorgunun ilk 6 sonucu elde var: 1.455.898 (1 ay, Demystifying Science), 493.780 (2 hafta, Exploded Works), 26.070 ve 24.311 (aynı kanal, 3 hafta), 488 (3 hafta), 54 (11 gün). Çok küçük örnek: yayılım geniş, medyan çıkarılamaz.

### c) Rakipler (üçüncü taraf sayfaları)
- Animagraffs yaklaşık 1,9 milyon abone ([HypeAuditor](https://hypeauditor.com/youtube/UCnZeeKO8qVdtkrA4-uKhtTw/), [Prepublish](https://prepublish.ai/youtube-channel/animagraffs)).
- Jared Owen kendi sitesine göre 1,4 milyon ([site](https://jaredowen3d.com/)).
- Antik makine anlatan 3D örnek var: trireme videosu ([Open Culture](https://www.openculture.com/2026/08/how-ancient-greek-warships-worked-the-engineering-of-the-trireme-explained-in-3d-animation.html)). İzlenme verisi bulunamadı.

### d) Kural
YouTube, şablon gibi tekrar eden seri üretim içeriğe para vermiyor ([Tubefilter](https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/), [TechCrunch](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/); arama özetinden). Her videoda farklı sahne ve anlatı gerekli.

## Adaylar (puanlar öznel, 5 üzerinden)
| | Niş | Talep kanıtı | Rekabet baskısı | Three.js uyumu | Doğruluk riski |
|---|---|---|---|---|---|
| A | **Tarihin zekice makineleri, 3D'de çalışırken** (antik çağ - 1900) | 2 (ölçülmedi) | 2 | 5 | 3 (yeniden kurgu belirsizliği) |
| B | Günlük makineler nasıl çalışır | 5 | 5 (güçlü büyük kanallar) | 5 | 2 |
| C | Mühendislik kazaları 3D | 3 | 3 | 4 | 5 (can kaybı, hassasiyet) |
| D | Ölçek ve boyut karşılaştırma 3D | 5 (API verisi) | 4 | 5 | 2; kanal 1 ile çakışma, şablon riski |

**Öneri: A.** Dişli, makara, su ve taş kodla iyi çizilir; her videonun hazır hikâyesi var (sorun, zekice çözüm, sınama); büyük kanallarla doğrudan yarış daha az. Zayıf yanı: talep ölçülmedi. İlk 8 videodan sonra Studio verisine göre B'ye genişlenebilir.

## Eksik
Adaylar için izlenme, küçük kanal başarısı ve abone verisi. Tamamlamak için Chrome bağlantısı ya da `../.env` içinde `YOUTUBE_API_KEY` (betik: `../analiz/altnis.py`, yeni sorgularla).
