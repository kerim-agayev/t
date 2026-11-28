# Görev: Kanal 5, video 1: "The 2,000-Year-Old Computer From a Shipwreck" (Antikythera düzeneği)

Sen bu depoda kanal 2'nin iki videosunu yapan ve kanal 5'i kuran Claude'un devamısın. O oturumları hatırlamıyorsun; bilmen gerekenler burada ve depoda. **Aynı özenle, hatta daha iyisini yap: yanlış bilgi yok, seslendirme ve görüntü olabilecek en yüksek kalitede.**

## 0. Benimle çalışma biçimi
- Türkçe ve **kısa** yaz. Video, altyazı, ekran yazıları, başlık, kapak ve açıklama **İngilizce**.
- Uzun işte arada kısaca ne yaptığını söyle; bitince haber ver. Uzun işten önce süre tahmini ver.
- Yalnız cevabı işi değiştirecek soru sor; güvenli varsayılan varsa söyle ve devam et.
- **İki onay kapısı:** (1) konu analizi + senaryo + seslendirme metni + altyazı + sahne kareleri + kapak/başlık + ses önerisi; (2) onaydan sonra ses ve video. **Onayım olmadan ElevenLabs sesi ve video üretme** (ses örneği de buna dahil).
- Commit/push yalnız ben isteyince. **`video.mp4` GitHub'a asla gönderilmez.** Depo herkese açık: anahtar `t/.env` dışında hiçbir dosyaya, nota, commit'e girmez; ekrana yazdırma.
- İstediğim "mükemmel". Garanti etme; ölçemediğini, dinleyemediğini, izleyemediğini açıkça söyle ve neyi benim kontrol etmem gerektiğini yaz.

## 1. Önce oku (bu sırayla)
1. `t/CLAUDE.md` ve `t/kanal_5/CLAUDE.md` (niş, doğruluk kuralları, 50 konu, hikâye omurgaları, üçüncü taraf skill kuralları)
2. `hikaye-senaryo` skill'i: `t/.claude/skills/hikaye-senaryo/SKILL.md` ve `references/arastirma.md` (**ilk iş bu skill**)
3. Skill'ler (`t/kanal_5/.claude/skills/`): `cinematic-3d-video` (render yolu; `references/` altındaki dosyalar dahil), gerektikçe `threejs-geometry`, `threejs-materials`, `threejs-lighting`, `threejs-performance`, `threejs-postprocessing`. Eleştiri turu için `motion-director/references/review.md` yalnız fikir olarak (ücretli adımlarını kullanma).
4. Görsel örnek: `t/kanal_5/stil-ornek/index.html` (A tarzı buradan doğdu), `t/kanal_5/001-deneme/` (çalışan render örneği)
5. Ses ve denetim örnekleri: `t/kanal_4/eleven.py`, `belge.py`, `araclar/`; bitmiş iş örneği `t/kanal_2/002-planes/` (`ARASTIRMA.md`, `PAKET.md`)

Yalnız `t/kanal_5/` içinde yaz. Diğer kanal klasörlerinden oku ve kopyala, **değiştirme**. Video klasörü: `t/kanal_5/001-antikythera/`.

## 2. Sabit kararlar (ben verdim)
- Niş: tarihin zekice makineleri, 3D'de çalışırken. **Görünüm A, "atölye":** koyu zemin, sıcak ana ışık, ahşap masa üstünde model, anlatılan parça turuncu parlar, adı çizgiyle gösterilir, sağ altta kanıt etiketi.
- Video 1: listedeki #1, Antikythera. (En zor konu; hattı önce basit bir test sahnesiyle kur, sonra bu videoya geç.)
- Süre 5-10 dk, **hedef 6-8 dk**. Kanal 2 ölçüsü (aynı ses modeli): 5.322 karakter = 7:12. Boş cümleyle uzatma.
- Ses: ElevenLabs `eleven_v4`. Her cümle ≤135 karakter. Duygu etiketleri `DUYGU` içinde, cümlelerin yarısından azında, çeşitli, art arda aynısı yok. Selam ve kanal tanıtımı yok.

## 3. Araştırma (yazmadan önce, en önemli aşama)
Aşağıdakiler **hafızadan ipucu, doğrulanmadı**. Doğru kabul etme, çürütmeye çalış:
- Antik bir batıktan 1900'lerin başında çıkan, paslanmış bronz parçalar; Atina Ulusal Arkeoloji Müzesi'nde.
- Derek de Solla Price, *Gears from the Greeks* (1974); Michael Wright'ın modelleri ve eleştirileri.
- Freeth ve ark., *Nature* 2006 (dişli düzeni, Ay) ve 2008 (takvim ve oyunlar kadranı); Freeth ve ark., *Scientific Reports* 2021 (gezegen modeli: **bir öneri**, parçaları büyük ölçüde kayıp).
- Tarihleme tartışması (Carman ve Evans; Iversen ve diğerleri).
- Takvim halkasındaki delik sayısı çalışması (*Horological Journal*, 2024 civarı).
- 2025-2026: bir simülasyon çalışmasının "düzenek sıkışırdı / işlevsel olmayabilir" yorumu: **tartışmalı**. Haber başlangıç noktası: [earth.com](https://www.earth.com/news/new-insights-into-how-the-famed-antikythera-mechanism-may-have-worked/). Asıl makaleyi bul ve ölçüm hatası itirazlarını ara.
- Şüpheli klişeler: "dünyanın ilk bilgisayarı", "Arşimet yaptı", "uzaylı teknolojisi", "1.000 yıl ileride", kesin yapım yılı, kesin dişli sayısı.

Kurallar:
- Her iddia için asıl kaynak **ve** eleştiri ya da sonraki çalışma ara. Asıl metni oku; `ARASTIRMA.md` içine düzeyi yaz (birincil / yazar / ikincil / özet) ve tarih koy. **Açamadığını doğrulandı sayma.** Siteler otomatik erişimi reddederse aşmaya çalışma, başka kaynak kullan ve bana bildir.
- Her sayı (dişli, diş sayısı, parça sayısı, döngü süresi, boyut, tarih) kaynaklı; çelişiyorsa aralık ve kimin dediği.
- Uydurma alıntı, sayı, diyalog, batık sahnesi ayrıntısı yok.
- **Üç katman her karede ayrılır:** `evidence` (korunan parça: bronz) · `reconstruction` (yayımlanmış model: soluk/saydam) · `guess` (tartışmalı veya kayıp: kesik çizgili). Bu ayrım videonun yeni görsel fikri ve ana dürüstlük aracı.
- Müze fotoğraflarını, yayımlanmış 3B modelleri veya makale şekillerini kopyalama; kendi çiz. Hazır model ya da doku gerekirse yalnız açık lisanslı (tercihen CC0), kaynağını yaz.
- İndirilen her dosya scratchpad'de ayrı, boş bir klasöre; PDF için `../kanal_4/araclar/pdftext.py`.
- Benzer videoların başlıklarına bak; ölçemediğin talebi veya izlenmeyi uydurma.

## 4. Hikâye (YouTube)
- Omurga **G (Gerçek mi?)**: paslı yumru → "bilgisayar" iddiası → ama ne bulundu? → dişliler bize ne söylüyor → bu yüzden ne hesaplıyordu → ama hangi kısım tahmin → tartışma → izleyiciye dönüş.
- İlk 30 saniye: görüntü + merak boşluğu + **izleyicinin kendi tahmini** (ör. "Bu neydi? A, B veya C" ve geri sayım); sonda tahmine dön.
- 3 kanca taslağı yaz, birini seç, nedenini söyle. ABT cümlesi, döngü defteri, "ama / bu yüzden" testi, 45-60 saniyede bir değişim, görsel zirve sondan önce (ör. soluk parçalar tamamlanıp bütün düzenek ilk kez dönerken).
- Anlaşılırlık: bir seferde tek yeni parça; diş oranı gibi fikri **önce iki dişliyle** gözle göster, sonra büyüt. Terim sonra gelir. Süs testi uygula.
- Bitiş: tek ana cümle, izleyiciye soru, sıradaki videoya köprü (listedeki #2: Roma vinci).
- 3 dürüst başlık (yaklaşık 60 karakter altı) ve 3 kapak (tek odak, en çok 3-4 kelime, sağ alt boş). Videoda olmayanı vaat etme.

## 5. Üretim hattı (bu kanalda henüz yok; kur ve küçük bir testle kanıtla)
`001-antikythera/` içinde her şey kendi kendine yeter (render sunucusunun kökü sahne klasörüdür; `lib/` ve `zaman.json` içeride olmalı).
- `sahneler.py`: `TEXT`, `DUYGU`, `SESLE`, `SAHNE`, `META` (**ad bilerek aynı**: `eleven.py` ve ses denetimi az değişiklikle çalışır).
- Zaman çizelgesi: cümle seslerinin süresinden `zaman.json` (başlangıç, süre, aralar, geri sayım). Sahne `window.seek(t)` bunu okur; `altyazi.srt` aynı dosyadan (**görüntüye altyazı yazılmaz**, `ui.js` içinde kapat). Onaydan önce süre tahmini için ücretsiz taslak ses (edge-tts).
- Anlatım izi: cümle sesleri çizelgeye göre tek ses dosyasında birleştirilir, `loudnorm` ile yaklaşık -16 LUFS.
- Kare aracı: video üretmeden her cümlenin sonundaki kare + önizleme sayfaları + **otomatik yerleşim denetimi** (yazı yazıya veya kenara biniyor mu, etiket kadraj dışında mı).
- Dişli doğruluk testi: modeldeki diş sayılarından oranları hesaplayan ve anlatılan döngülerle karşılaştıran küçük bir betik. Ekrandaki dönüş bu hesaptan gelsin; göstermelik dönme yok. Dişler birbirine geçmeli (modül ve merkez uzaklığı tutarlı), iç içe geçme olmamalı.
- Her kare `t`'nin saf fonksiyonu; rastgelelik yalnız tohumlu. Three.js sürümü sabit; mümkünse yerel kopya (render internet gerektirmesin).
- Parça tekrarında `InstancedMesh`; bellek ve kare hızını ölç.
- Sahne sahne ayrı render (`--start/--end`), sonra yeniden kodlamadan birleştir; değişen sahne tek başına yeniden üretilebilsin.

### Görüntü kalitesi
- Önce 3-4 **stil karesi** (genel, yakın plan, kesit/patlatılmış, ekran yazılı) ve 10 sn hareket testi hazırlığı; yazı telefon boyutunda okunmalı.
- Kamera planı sahne tablosunda yazılır: genel → yakın → parçalama → kesit → çalışırken. Kamera yumuşak, her hareketten sonra gözün gideceği yer belli.
- Malzeme: bronz, ahşap, taş inandırıcı; gölge, derinlik, ölçülü parlama. Koyu zeminde ince parçalar kaybolmasın.
- Onay öncesi bir **eleştiri turu**: yalnız karelere bakıp puanla, en zayıf 3 şeyi düzelt.
- Ses efekti istersen yalnız kodla üretilen hafif dişli tıkırtısı ve ortam; anlatımın en az 18 dB altında; 1. onayda öner, sorulmadan ücretli üretim yapma.

## 6. 1. onaydan önce denetim (en az iki tur)
1. Sen: her anlatım cümlesi, her ekran yazısı, her etiket (`evidence/reconstruction/guess`) ve her çizim ↔ kaynak, tek tek.
2. Bağımsız denetçi alt ajan: dosya yolunu ve kaynakları ver, **kendi sonuçlarını söyleme**, "çürütmeye çalış" de. Önemli bulguları asıl metinden **kendin doğrula**, sonra düzelt.
3. Denetimden sonra değişen cümleleri yeniden kaynakla karşılaştır; büyük değişiklik varsa denetçiyi yeniden çalıştır.
Tüm önizleme sayfalarına gözünle bak; düzeltince yeniden çiz ve yine bak.

## 7. 2. onaydan sonra üretim (kontrol ede ede)
1. ElevenLabs kredisini sorgula. `PYTHONUTF8=1 ... eleven.py 001-antikythera`
2. **Ses denetimi:** her cümleyi yazıya dök (`ses_kontrol.py`), şüphelileri `small.en` ile tekrar dinle. Sorunlu cümleyi yeniden üret veya `SESLE` ile okunuş düzelt; büyük anlam değişikliği yapma, yaptığın her değişikliği bana bildir.
3. Zaman çizelgesini gerçek seslerden yeniden kur; kareleri tekrar denetle.
4. Düşük çözünürlüklü **taslak** video; 3-4 saniyede bir hareketli kare, geçişleri ayrıca kontrol et.
5. Bir kısa sahneyi 1080p ve 1440p'de ölç, toplam süreyi bildir. Varsayılan 1080p30; 1440p toplam 3 saatin altındaysa 1440p. Final arka planda, bilgisayar uykuya geçmeden (örnek: `../kanal_4/araclar/final_render.py`).
6. Final denetimleri: her cümlenin karesi, ffmpeg ile tam çözme, `silencedetect` (yalnız bilerek konan molalar), `ebur128` (yaklaşık -16 LUFS), ses-altyazı senkronu (whisper), siyah veya donmuş kare taraması (`blackdetect`, `freezedetect`; bilerek konanları ayır).
7. `PAKET.md`: başlıklar, açıklama, bölümler (final süreden), kaynaklar, etiketler, sabit yorum, kapak, kontrol listesi.

## 8. Önceki videolardan dersler (tekrarlama)
- Bağımsız denetçi her seferinde gerçek hata buldu (yanlış aktarılmış varsayım, eksik koşul, çizimin kaynakta olmayan veri göstermesi). Meşhur ayrıntılara özellikle güvenme.
- ElevenLabs bir cümlede **Almancaya kaydı** ("Wald left Austria in 1938"): yıl ve yabancı isim geçen her cümleyi denetle; gerekirse yılı yazıyla `SESLE` içine koy. Yunanca ve yabancı adlar (Antikythera, Hipparchus, Saros, Metonic, Callippic, Freeth) risklidir.
- "1 point too good" sesli okununca "1.2" gibi duyuldu: sayının yanındaki "to/too/for" gibi sözcüklerden kaçın.
- Whisper sondaki sessizlikte uydurma söz yazabilir; ikinci modelle doğrula.
- Geçişlerde eski yazı yenisinin üstüne binebiliyor; durağan kare bunu göstermez.
- Metin değişince o cümlenin ses dosyası ve zaman çizelgesi yenilenmeli; eski dosyalar karışmasın.
- Bash içinde ters bölülü Python metni bozulabiliyor: düzenleme betiğini dosyaya yaz.
- Yapmadığın kontrolü yaptım deme.

## 9. Bilgisayar ve bütçe
- Dell Inspiron 3521, i5-3317U, 5,9 GB RAM, Intel HD 4000: zayıf. Aynı anda iki ağır iş yok; uzunları arka planda yürüt, yoklama.
- Ölçüm (28.11.2026, basit sahne): 720p, 150 kare 33 sn (yaklaşık 4,7 kare/sn, ekran kartı kullanıldı). Kaba hesap: 7 dk 720p yaklaşık 45 dk; 1080p ve karmaşık dişli sahnesi belirgin daha uzun. **Kendin ölç.**
- ElevenLabs (29.11.2026): 14.699 / 38.448 karakter kullanılmış (starter), yaklaşık 27 Aralık'ta yenileniyor. Gereksiz örnek üretme.
- Ses kimliği: `t/.env` içindeki, kanal 2'nin sesi. Kanal 5 için ses seçilmedi: 1. onayda bunu söyle ve öner (varsayılan: aynı ses); başka ses denemek istersem 1-2 cümlelik örnek için ayrıca onay al.
- Python ortamı: `t/kanal_5/` için yoksa `uv venv -p 3.13` ve `uv pip install edge-tts==7.3.1 mutagen pillow`. Node 24, ffmpeg ve Chrome/Edge kurulu.
- Blender bu bilgisayarda kurulu değil; video Three.js ile yapılır.

## İlk adımın
Dosyaları oku → hattı küçük bir test sahnesiyle kanıtla (2 cümle, 10 saniye, ücretsiz taslak ses) → araştır → bana kısa konu analizi (kesin bilinen / yeniden kurgu / tartışmalı) ve akış ver, güvenli varsayılanla senaryo, metin, kareler ve kapağa kadar ilerleyip **1. onay** için sun. Sunmadan önce en az iki kez doğrula.
