---
name: cizgi-karakter
description: Anlatım videolarında karakter gerektiğinde kullan. Basit kodla çizilen figür (varsayılan) veya yapay zekâyla üretilmiş tek bir karakter görselini canlandırma - çizilerek belirme, renk, göz kırpma, konuşan ağız, baş ve el hareketi, kukla yürüyüşü. "Sprouts tarzı karakter", "konuşan/yürüyen karakter", "bu resmi canlandır" isteklerinde de kullan.
---

# Çizgi karakter

## 1. Önce karar ver: gerçekten ayrıntılı karakter gerekiyor mu?
- **Varsayılan basit figür** (`basitFigur`, kodla; ücretsiz, hızlı). Referans tarzda da videoların çoğu basittir (kullanıcı gözlemi: ayrıntılı karakter 4-5 videodan birinde).
- **Ayrıntılı karakter** yalnız konu bir kişinin yüzü, duygusu veya hikâyesi üzerindeyse; videonun birkaç ana sahnesinde. Her videoya zorla koyma.
- Karakter bilgi taşımıyorsa koyma. Gerçek bir kişiyi temsil ediyormuş gibi gösterme.

## 2. Ayrıntılı karakter görseli alma
**Kullanıcı tercihi (2026-11-29): görselleri kullanıcı kendisi üretir.** Gerekince İngilizce prompt'ları dosya adlarıyla ver (hazır örnek: `t/karakterler/yesil-kazak/PROMPTLAR.md`), dosyaları `t/karakterler/<ad>/pozlar/` içine iste. Ücretli görsel API'sini kullanıcı istemeden çağırma; `gorsel_uret.py` yalnız o zaman.
Ücretsiz yol: kullanıcıya İngilizce prompt ver, o ChatGPT veya Gemini uygulamasında üretip dosyayı getirsin. **29.11.2026 kontrolü: Gemini görsel modellerinin API'de ücretsiz katmanı yok; ücretsiz ChatGPT hesabı API kredisi vermiyor.** Limit aşmak için birden fazla hesap veya anahtar döndürme kurma. Ücretli API ancak kullanıcı tutarı onaylarsa. 29.11.2026 denemesi: ücretsiz Gemini anahtarı geçerli ama 8 görsel modelinin hepsi 429 ve `limit: 0` verdi. Faturalandırma açılırsa betik: `motor/gorsel_uret.py <referans.png> <çıktı.png> "<poz>"` (başarılı üretim yolu henüz denenmedi).

Temel prompt (karakteri değiştir, tarz cümlesini koru):
```
Original cartoon character for an educational video. Loose hand-drawn black ink line art with varying line weight, light grey shading, one accent colour (green sweater), plain white background. Adult with short messy hair, expressive eyebrows, large hands. Full body, three-quarter view, relaxed standing pose. No text.
```
Her ek görsel için ilk görseli ekleyip tek poz iste:
`Same character, same line style and colours, full body, plain white background, one image. Pose: <thinking with hand on chin | surprised | sitting at a desk | walking, side view, left leg forward | walking, side view, legs passing>.`
Ağız için: `Same image, only change: mouth closed.`

Görsel koşulları: düz beyaz zemin, tam boy, el ve ayaklar kadrajda, gövdeyle örtüşmeyen kol (ayrı oynayacaksa), yazı yok. Gelince bak: parmaklar, gözler, önceki pozla tutarlılık.

## 3. Karakter kiti: `t/karakterler/<ad>/`
`karakter.png` + `karakter.json`. Örnek ve alan adları: `t/karakterler/yesil-kazak/karakter.json` (1024x1536).
| Alan | Anlam |
|---|---|
| `bolgeler`, `cizimSirasi` | çizilme sırası için kutular `[x0,y0,x1,y1]`; sonraki kutu öncekini ezer |
| `bas`, `basMerkez` | baş ve boyun çokgeni (yaka çizgisinin üstü), dönme noktası |
| `el`, `elMerkez` | beyaz zemine karşı duran ön kol ve el, kol ağzındaki dönme noktası |
| `gozler`, `agiz`, `agizKose`, `tenNoktasi` | göz ve ağız çokgenleri, ağız köşeleri, boyama rengi alınacak ten noktası |
| `bacakUst`, `bacaklar`, `ayakY`, `tabanY`, `merkezX` | kalça hizası, iki bacak çokgeni (hizadan 35 px yukarı başlar, zemindeki çizili gölgeyi dışarıda bırakır), ayakkabı üstü, taban |

Ölçme yöntemi (az token): ilgili bölgeleri koordinat çizgili tek bir kırpma sayfasında büyütüp bir kez bak; çokgenleri oradan yaz; sonra baş, el, göz, ağız, yürüyüş için 4 yakın kare kontrol et. Yeni kit başına bir kez yapılır.

## 4. Sahne kurma (`t/` içinde, Git Bash)
```bash
M=.claude/skills/cizgi-karakter/motor
PYTHONUTF8=1 python $M/hazirla.py karakterler/<ad> <sahne>                          # numpy, pillow
PYTHONUTF8=1 uv run --no-project --with edge-tts,numpy python $M/konus.py <sahne>    # metin.json -> sahne.json, ses.wav, altyazi.srt
cd <sahne> && node <depo>/.claude/skills/cizgi-karakter/motor/render.mjs index.html --stills 1,5,9 --sheet --out stills --width 1920 --height 1080
node <depo>/.claude/skills/cizgi-karakter/motor/render.mjs index.html --out video.mp4 --width 1920 --height 1080 --fps 30 --audio ses.wav
```
`<depo>` = `t/` klasörünün tam yolu. Sahne klasörü sunucunun köküdür. `render.mjs` MIT lisanslıdır (`motor/render.LICENSE`). Node 22+, ffmpeg, Chrome veya Edge gerekir. Bu bilgisayarda 1080p yaklaşık 3 kare/sn.

Örnek sahne: **`ornek/sahne.html`** (30 sn: yürüyüş, konuşma, göz kırpma, ampul, basit figür) ve `ornek/metin.json`. Yeni sahnede `index.html` olarak kopyala.

### Motor (`motor/karakter.js`)
- `const k = await yukle()`
- `k.poz({kirp, ag, basAci, elAci, faz, guc})`: kare tuvali. `ag` 1 açık, 0 kapalı; `konus.py` ağız eğrisini `sahne.agiz[kare]` olarak verir. Yürüyüş: `guc` 0-1, `faz = PI * gidilen_yol / (2 * k.ADIM * olcek)` (ayak kaymaz).
- `k.ciz(p)`, `k.boya(p)`, `k.kalemNoktasi(p)`: çizilerek belirme ve renk.
- `k.yerlestir(ctx, tuval, x, zemin, olcek, {ayna})`
- `yol(ctx, noktalar, p, kalinlik, renk)`, `yay(...)`, `basitFigur(ctx, x, zemin, boy, {p, renk, salla, mutlu})`

## 5. Sınırlar (kullanıcıya söyle)
- Tek görselle **yürüyüş kukla yürüyüşüdür**: 3/4 duruşta bacaklar bükülür. Gerçek adım için yandan görünüm kareleri gerekir.
- Poz değişmez; yeni poz = yeni görsel + yeni kit. Motor tek 3/4 duruş için yazıldı; oturma gibi pozlarda yürüyüş ve el katmanı kullanılmaz.
- Ağız ve göz boyanarak üretilir; konuşma ses yüksekliğine göredir, harf harf dudak uyumu yoktur.
- Çarpımlı yerleştirme: **karakterin arkasına çizilen şeyler yüzünden görünür.** Dekoru karakter yoluna koyma veya ön planda (karakterden sonra) çiz.
- Bacaklar çapraz geçerken kısa süre üst üste biner.

## 6. Kurallar
Kanalın `CLAUDE.md` KATI KURALLAR'ı geçerli: ses-görüntü uyumu, görüntüye altyazı yok, alt %15'te önemli içerik yok, onaysız ElevenLabs sesi yok (taslak `edge-tts`; onaylı sesler `<sahne>/ses/<id>.mp3` olarak konur). Yapay zekâ görselini "elle çizildi" diye sunma. Aynı kalıbı her videoda tekrarlama.
