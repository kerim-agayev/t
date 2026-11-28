# Kanal 6 niş araştırması (2026-11-29)

Durum: **kullanıcı A'yı seçti (2026-11-29).** İlk 50 video `CLAUDE.md` içinde. Görsel tarz: Vox benzeri kolaj. Talep ölçümü hâlâ eksik.

## Yöntem ve sınır
Yalnız web aramaları. **YouTube'dan doğrudan izlenme verisi çekilmedi** (Chrome bağlı değil, API anahtarı yok). Kaynakların çoğu pazarlama blogu; puanlar öznel.

## Veri
- Half as Interesting (tasarım ve "neden böyle" konuları da işliyor): 2,9 milyon üstü abone (Wikipedia, Mayıs 2026). [İstatistik](https://socialblade.com/youtube/handle/halfasinteresting)
- Phil Edwards: yaklaşık 540 bin abone ([Social Blade](https://socialblade.com/youtube/handle/philedwardsinc), Ekim 2026; sayfa kanalın konusunu söylemiyor).
- Harita anlatımı: biçim büyük kanallarda tutuyor; rekabet için kaynaklar çelişiyor ([vidpros](https://vidpros.com/youtube-niches-with-low-competition/), [cliptude](https://cliptude.com/docs/youtube-niches/)).
- İşletme ve marka tarihi RPM tahmini 8-18 $, tarih 3-12 $: üçüncü taraf, denetlenmemiş ([Fliki](https://fliki.ai/blog/best-faceless-youtube-niches), [Glock Media](https://www.glockmedia.com/Glock-Media-Blog/faceless-youtube-niches-breaking-out-november-2026)).
- 27.11.2026 API analizi (`../NIS_ARASTIRMASI.md`): küçük kanal medyanı "dünya ve coğrafya" 5.171, "bilim tarihi" 262. Sorgular bu adaylara özel değildi.

## Adaylar (5 üzerinden, öznel)
| | Niş | Talep işareti | Rekabet baskısı | Vox tarzına uyum | Doğruluk ve hak riski |
|---|---|---|---|---|---|
| A | Gözünün önündeki şeylerin gizli tarihi ("neden böyle?") | 3 | 3 | 5 | 2 (yaygın efsaneler) |
| B | Haritalar ve sınırlar neden böyle | 4 | 4 | 4 | 4 (siyaset) |
| C | Marka ve şirket hikâyeleri | 4 | 5 | 4 | 4 (marka, kişi iddiaları) |
| D | Yemeklerin tarihi ve düzeni | 2 (ölçülmedi) | 2 | 4 | 3 |

**Öneri: A.** Kolaj dili gerçek arşiv görsellerine ve tek nesneye yakınlaşmaya dayanıyor; indirilen skill'lerden biri tam bu kalıp için yazılmış. Reklam açısından sakin konular. Kanal 5 ile çakışmamak için makineler dışarıda.

A için örnek başlıklar (hiçbiri araştırılmadı): Why Are School Buses That Yellow? · Why Is a Stop Sign an Octagon? · Why Do Keyboards Say QWERTY? · Why Is A4 Paper Such an Odd Size? · Why Do Barcodes Look Like That?

## Eksik
Adayların izlenme ve küçük kanal verisi: `../.env` içinde `YOUTUBE_API_KEY` olursa `../analiz/altnis.py` yeni sorgularla çalıştırılabilir.
