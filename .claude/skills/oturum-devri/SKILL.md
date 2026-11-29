---
name: oturum-devri
description: Oturum şişince token harcamamak için işi yeni oturuma devret. Büyük bir aşama veya onay adımı bitince, ağır bir aşama (araştırma, görsel kontrolü, üretim) başlamadan, bağlam uzayıp sıkıştırma uyarısı çıkınca ya da kullanıcı "devret", "devam dosyası", "clear yapacağım", "session şişti" deyince kullan. Tüm kanallarda geçerli.
---

# Oturum devri

## Ne zaman
Kendin öner, kullanıcının sormasını bekleme:
- bir aşama veya onay adımı bitti ve sırada ağır bir aşama var;
- çok sayıda dosya, web sayfası, görsel veya uzun komut çıktısı okundu;
- sıkıştırma / bağlam uyarısı çıktı ya da konuşma belirgin uzadı;
- kullanıcı istedi.

Bağlam boyutunu kesin ölçemezsin; kullanıcı `/context` ile görebilir. Küçük veya bitmek üzere olan işte devir önerme. İşi ortadan kesme: yazılan dosyayı tamamla, çalışan render veya alt ajan varsa bunu devir notuna yaz.

## Nasıl
1. Kalıcı bilgiyi yerine yaz: araştırma `ARASTIRMA.md`, metin `SENARYO.md`, kanal kuralı o kanalın `CLAUDE.md` dosyasına. Devir dosyasına kopyalama, yolunu ver.
2. `<kanal>/DEVAM.md` dosyasını baştan yaz (eskisinin üstüne; en fazla yaklaşık 60 satır):
   - **Görev:** kullanıcının isteği, kendi sözlerine sadık.
   - **Kararlar ve onaylar:** ne onaylandı, ne onaylanmadı.
   - **Biten:** dosya yollarıyla.
   - **Sıradaki adımlar:** numaralı; ilk adım hemen yapılabilir olsun.
   - **Yasaklar ve bekleyen onaylar.**
   - **Doğrulanmayanlar, sorunlar,** arka planda çalışan işler.
   - Tarih.
3. API anahtarı veya sır yazma (depo herkese açık). Yapılmayanı yapılmış gösterme.
4. Kullanıcıya kısa Türkçe yaz: `/clear` yapıp aşağıdaki promptu yeni oturuma yapıştırmasını iste. Prompt kod bloğunda, tek parça, kopyalanabilir:

```
t/<kanal>/DEVAM.md dosyasını oku ve kaldığın yerden devam et. Önce yalnız o dosyayı ve orada "oku" denen dosyaları oku. Cevaplar kısa Türkçe, az token.
```
`/clear` komutunu sen çalıştıramazsın; kullanıcı yapar.

## Yeni oturumda
`DEVAM.md` oku, listelenmeyen dosyaları gerekmedikçe açma, "sıradaki adımlar"dan sürdür. Onay yalnız dosyada onaylandı yazıyorsa geçerlidir. Sonraki devirde dosyayı yeniden yaz.
