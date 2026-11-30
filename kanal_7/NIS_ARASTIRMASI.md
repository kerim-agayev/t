# Kanal 7 ön araştırması: büyük siyasi ve sarsıcı tarih olayları (2026-11-30)

Durum: **kullanıcı A'yı + Blender'ı seçti (2026-11-30)**; kanal kuruldu, güncel liste `CLAUDE.md` içinde (bölüm 6'daki 8 aday eskidir). "Siyahi olaylar" = siyasi / sarsıcı olaylar diye yorumlandı.

## İstek (kullanıcı)
Çok önemli tarihi olaylar (Kennedy suikastı, İkiz Kuleler vb.); beyaz ve siyah tahta çizimleri, Vox tarzı, Blender veya Three.js, gerçek resimler: karışık. Video dili İngilizce (depo kuralı).

## 1. Talep: küçük örnek
YouTube arama sayfaları, 2026-11-30, ABD/İngilizce; sorgu başına ilk sayfa (10-20 sonuç). Arama popüler videoları öne çıkarır; **pazar medyanı değildir**, yeni kanalın alacağı izlenmeyi göstermez. Shorts ve podcastler karışık.

| Sorgu | Medyan | Öne çıkan |
|---|---|---|
| JFK assassination explained | 1,08 M | Johnny Harris 17,9 M (28 dk, 3 yıl); Simple History 6,3 M |
| JFK assassination 3d animation | 82 B | eski 3D canlandırmalar 10,2 M ve 6,6 M |
| 9/11 explained documentary | 2,0-2,3 M | son ~1 yılda uzun videolar da var |
| 9/11 minute by minute 3d animation | 1 B | ama Statikos "How the Twin Towers fell, minute by minute" 615 B (3 hafta, 40 dk) |
| Chernobyl disaster explained animation | 2,3-2,9 M | Infographics Show "minute by minute" 6,3 M |
| Berlin Wall explained | 450-650 B | Vox 6,7 M; neo "How the Berlin Wall Worked" 9,4 M (2 yıl) |
| Cuban Missile Crisis explained | 0,8-1,1 M | TED-Ed, Extra History |
| Assassination of Franz Ferdinand | 590 B | The Great War, Simple History |
| Pearl Harbor 3d animation | 610 B | son 1 yılda güçlü örnek görülmedi |
| Watergate explained | 910 B | yeni örnek zayıf (19 B) |

Yorum (benim): ilgi yüksek, rekabet de çok güçlü. Dikkat çeken biçim "bu şey nasıl işledi / nasıl çöktü / dakika dakika": mekanizmayı gösteren anlatım. YouTube Data API ile ölçüm yapılmadı (anahtar yok).

## 2. Para kazanma ve yayın riskleri
Resmi sayfalar 2026-11-30'da alt ajanla okundu; ben ayrıca açmadım. Kurulumda yeniden doğrulanacak.
- [Reklam uyumu](https://support.google.com/youtube/answer/6162278) (uzun sayfanın bir kısmı özetten): eğitim / belgesel bağlamı önemli. Savaş eğitim videosunda tamamen bulanıklaştırılmış ceset reklam alabiliyor; belirgin yaralı ceset sınırlı reklam; çatışma görüntüsü ve anlatımı ayrıntılıysa reklamsız olabiliyor. Terör: eğitim dışı odak reklamsız; kapakta örgüt ve lider görüntüsünden kaçın. Hassas olayı istismar eden içerik para kazanamaz.
- [Kanal para kazanma](https://support.google.com/youtube/answer/1311392) (15 Temmuz 2025): seri üretim, şablon, anlatısız slayt, başkasının metnini yalnız okuma yok. Özgün senaryo ve her videoda farklı kurgu gerekli.
- [Yapay içerik beyanı](https://support.google.com/youtube/answer/14328491): gerçek olay veya yer görüntüsünü değiştirmek, olmamış gerçekçi sahne üretmek beyan ister; belirgin animasyon istemez. **Gerçekçi 3D canlandırmadan kaçın.** Yapay anlatıcı sesi sayfada ele alınmıyor.
- [Adil kullanım](https://support.google.com/youtube/answer/9783148): kaynak göstermek tek başına yetmez; Content ID adil kullanıma karar veremez.

## 3. Gerçek görsel hakları
- ABD federal çalışanlarının eserleri genelde kamu malı; **ajansa özel kişilerce verilen fotoğraflar telifli olabilir**: her görselin künyesi tek tek ([FEMA](https://en.wikipedia.org/wiki/FEMA_Photo_Library), [NIST yayınları](https://archive.org/details/NIST_9-11_Release_36); arama özeti).
- **Zapruder filmi telifli** (The Sixth Floor Museum, [koleksiyon sayfası](https://www.jfk.org/collections-archive/zapruder-film-2); arama özeti): lisanssız kullanılmaz.
- 9/11 haber görüntüleri (ağlar, ajanslar, serbest muhabirler) telifli sayılmalı; kısa kullanım da dava konusu olmuş ([Lexology](https://www.lexology.com/library/detail.aspx?g=83573008-d703-42a3-9702-9c815670a7a5); özet). Kural önerisi: yalnız hakkı belli görsel; gerisi kendi çizimimiz.
- JFK belgeleri: 2025'te kalan kayıtlar açıldı ([NARA](https://www.archives.gov/research/jfk/release-2025); özet). Aramada "kim yaptı"yı değiştiren bulgu görülmedi.

## 4. Doğruluk (en büyük risk)
- Her iki örnek olay da komplo teorisi yüklü. Resmi rapor + sonraki inceleme + eleştiri birlikte; kanıtın ne gösterdiği ve neyin bilinmediği ayrılır.
- Can kaybı olan olaylarda: düşen insan, ceset, çarpma anının dramatik tekrarı yok; kurban üzerinden kapak yok.
- Yaşayan kişiler hakkında doğrulanmamış suçlama yok.

## 5. Tarz seçenekleri
| | Yaklaşım | Artı | Eksi |
|---|---|---|---|
| A (öneri) | **Dosya masası:** siyah/beyaz tahta çizimi + gerçek fotoğraf ve belge kolajı; Three.js yalnız "nasıl oldu" sahnelerinde (maket, harita, kesit) | karışık tarz, gerçekçilik beyanı riski düşük, üretim orta | üç dili tutarlı tutmak tasarım ister |
| B | Blender ağırlıklı canlandırma | güçlü görüntü | yavaş, gerçekçi sahne riski, hassasiyet |
| C | Yalnız tahta çizimi | hızlı | kanal 1'e benzer, fark az |

Kanal 4 (gazete) ve kanal 6 (Vox kolaj) ile renk ve yazı düzeni ayrışmalı.

## 6. Aday ilk konular (olgular **doğrulanmadı**)
1. JFK: Dallas'ta altı saniye, kanıt ne diyor
2. İkiz Kuleler neden çöktü (yapı mühendisliği, NIST)
3. Berlin Duvarı nasıl işliyordu, nasıl açıldı
4. Küba füze krizi: 13 gün
5. Çernobil: o gece
6. Saraybosna 1914: yanlış sapak anlatısı ve gerçek
7. Watergate: bir kapı bandından istifaya
8. Pearl Harbor: uyarılar neden kaçtı

Öneri: ilk video 3 (talep var, görsel mekanizma güçlü, komplo ve telif yükü 1 ve 2'den az görünüyor; arşiv hakları henüz kontrol edilmedi).

## Yapılmayanlar
Abone / gelir verisi, API ölçümü, görsel arşivlerin tek tek lisans kontrolü, ad ve marka araştırması, stil örneği.
