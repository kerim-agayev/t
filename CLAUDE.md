# Kodla çizilen anlatımlı videolar (YouTube kanalı hazırlığı)

Bu depo 2026-11-26/27 çalışmasının tamamı. Başka bilgisayardaki Claude Code buradan aynen devam edebilsin diye yazıldı.

## Language (user, 2026-11-30)
Talk to the user **only in Turkish** (short). Write **everything else in English** to save tokens: .md files (CLAUDE.md, DEVAM.md, research, script, package notes), code and comments, commit messages, memory, agent prompts. Translate an older Turkish file only when rewriting it anyway. Overrides older notes.

## Amaç ve kullanıcı tercihleri
- Hedef: YouTube kanalı. **Tarz ve niş seçildi (2026-11-27), aşağıdaki "Kanal" bölümü.** Önceki klasörler deneme çalışmaları.
- Kullanıcıyla Türkçe ve **kısa** cevap. **En az token** ile en iyi sonuç. Video dili İngilizce.
- Büyük işten önce tek kare / önizleme sayfası ile onay al; render'ı arka planda çalıştır, yoklama; gereksiz alt ajan ve görsel kontrolü yok (katı kurallardaki denetimler gereklidir).
- API anahtarlarını dosyaya veya commit'e yazma (**bu depo herkese açık**).
- **Görsel üretimi (kullanıcı, 2026-11-29):** karakter ve benzeri yapay zekâ görsellerini kullanıcı kendisi üretir; oturum İngilizce prompt ve dosya adı verir. Ücretli görsel API'si istenmeden kullanılmaz (`.claude/skills/cizgi-karakter/SKILL.md`).
- **Biten videolar (kullanıcı, 2026-11-29; tüm kanallar):** final denetimlerinden sonra videoyu Masaüstündeki `videolar/kanal N/` klasörüne `NN - kisa ingilizce ad.mp4` adıyla **kopyala** (asıl dosya kanal klasöründe kalır); boyutu/içeriği doğrula ve teslimde yolu yaz. Video yeniden üretilirse kopyayı da güncelle.
  - **Home PC only (user, 2026-12-02):** the copy rule applies only on the user's home PC. On the work PC (i5-12400F, RTX 3060; no Desktop `videolar` folder) never copy and never ask: give the channel-folder path; push to GitHub only when the user asks.

## Evde sıfırdan başlama (git clone sonrası)
Gerekenler (PATH'te): [uv](https://docs.astral.sh/uv/), ffmpeg, internet; Windows (Segoe Print yazı tipi). Blender yalnız 3D sahne gerekirse.
```bash
git clone https://github.com/kerim-agayev/t.git && cd t/kanal
uv venv -p 3.13 && uv pip install -r requirements.txt                  # bir kez
.venv/Scripts/python render.py ornek taslak                            # kurulum denemesi -> ornek/onizleme.png
```
Sonra Claude Code'u `t/` klasöründe aç ve yaz: ne istiyorsan (ses değiştirme adımları: `kanal/001-black-holes/SESLENDIRME.md`). Yeni video için sıra: bu dosya → `hikaye-senaryo` skill'i → `STIL_REHBERI.md`.

## Sekiz kanal
- **Kanal 1 = `kanal/`** (aşağıdaki "Kanal" bölümü, Chalk Orbit): kullanıcı buna bu bilgisayardaki oturumda devam ediyor.
- **Kanal 2 = `kanal_2/`**: evde ayrı bir kanal için; talimatlar `kanal_2/CLAUDE.md`. 
- **Kanal 3 = `kanal_3/`**: "zor sanılan, kolay fikirler" (oyun teorisi, ekonomi, bilim); 50 konu ve talimatlar `kanal_3/CLAUDE.md`.
- **Kanal 4 = `kanal_4/`**: haftanın en önemli olayı, haftalık araştırma; ilk video Riemann hipotezi; talimatlar `kanal_4/CLAUDE.md`.
- **Kanal 5 = `kanal_5/`**: tarihin zekice makineleri, Three.js ile 3D; 50 konu ve talimatlar `kanal_5/CLAUDE.md`.
- **Kanal 6 = `kanal_6/`**: her gün gördüğün şeyler neden böyle (Vox tarzı kolaj, ElevenLabs, 8-15 min); onaylı 50 konu `kanal_6/CLAUDE.md`, video 1 görevi `kanal_6/VIDEO_1_PROMPT.md`.
- **Kanal 7 = `kanal_7/`**: 1900-2026 büyük siyasi olaylar, "dosya masası" tarzı (tahta + gerçek belge kolajı + Three.js/Blender maket); 50 konu ve talimatlar `kanal_7/CLAUDE.md`.
- **Kanal 8 = `kanal_8/`**: 1900 öncesi tarih (imparatorluklar, savaşlar, çöküşler), hareketli harita + Blender/Three.js + dönem sanatı kolajı; peer analizi ve 50 konu `kanal_8/CLAUDE.md`.
- Klasörler birbirinin dosyasını değiştirmez.
- **Katı kurallar (doğru bilgi, ses-görüntü uyumu, gömülü altyazı yok, haklar, onay):** her kanalın `CLAUDE.md` başında, kanal 1 için `kanal/CLAUDE.md`. Video işine başlamadan o dosyayı oku; istisnasız uygula.

## Kanal
- **Marka:** ad "Chalk Orbit" (öneri; müsaitliği kontrol edilmedi). `kanal/marka/profil_800.png` ve `banner_2560x1440.png` yüklemeye hazır (kaynak görseller ChatGPT üretimi, aynı klasörde).
- **Niş:** İngilizce "uzay ve ölçek, tahtada": evrenle ilgili merak sorularını çizerek anlatmak. Veri ve sınırları: `NIS_ARASTIRMASI.md`.
- **Tarz:** varsayılan beyaz + siyah tahta animasyonu. Sahne için başka tarz açıkça daha iyiyse kullan: seçim kuralı ve tarz anlatımı **`STIL_REHBERI.md`**.
- **Üretim:** `kanal/` (ortak `tahta.py`, `render.py`; her video `kanal/NNN-ad/` içinde `BRIF.md`, `ARASTIRMA.md`, `SENARYO.md`, `sahneler.py`). Video sesi: ElevenLabs `eleven_v4` + duygu etiketleri (`kanal/eleven.py`, `sahneler.DUYGU`); video 1 sesi Daniel (`onwK4e9ZLuTAKqWW03F9`).
- **Video 4 durumu (2026-11-27):** `kanal/004-star-distance/` üretildi (kapak A, Daniel sesi, 8:35). Kullanıcı izleyip yayınlayacak; yayın günü Gaia DR4'ü kontrol et. Sıradaki: video 5. Final 100 MB'ı geçerse `ffmpeg -crf 24 -tune animation` ile küçült (GitHub sınırı).
- **Video 3 durumu (2026-11-27):** `kanal/003-moon/` üretildi (kapak A, Daniel sesi). Kullanıcı izleyip yayınlayacak. Sıradaki: video 4.
- **Yeni görsel tarz (video 3'ten itibaren, kullanıcı: her video öncekilerden farklı ve daha iyi olsun, gereken yerde kalemle çizme/yazma efekti):** `kanal/kalem.py`, ayrıntı `STIL_REHBERI.md`.
- **Video 2 durumu (2026-11-27):** `kanal/002-voyager/` üretildi (kapak A). Yayın günü veri kesintisinin son durumunu kontrol et. Belgeler `kanal/belge.py` ile üretilir.
- **Video 1 durumu (2026-11-27):** üretildi (kapak C). **Bekleyen:** kullanıcı izleyip dinleyecek, sonra yayın (`kanal/001-black-holes/PAKET.md`).
- **Yayın:** şimdilik yalnız uzun video (kullanıcı, 2026-11-27; Shorts istenince). Plan: haftada 1 uzun video (süre: "Video length" bölümü) + her birinden 2-3 dikey Shorts (30-45 sn, tek soru tek cevap; dikey ayrıca render edilir, kırpılmaz; dikey şablon henüz yok).
- **Kurallar:** her sayı ve iddia kaynaklı, yazmadan önce doğrulanır; kapakta videoda olmayan vaat yok; art arda aynı başlık kalıbı yok.
- İlk 8 videodan sonra YouTube Studio verisine göre sıra ve türler güncellenir.

### Ses ve duygu etiketleri (ElevenLabs `eleven_v4`)
- Her videonun `sahneler.py` dosyasında `DUYGU = {"Sahne_n": "[etiket]"}`; `eleven.py` etiketi cümlenin başına ekler. **Etiket altyazıda görünmez**, `TEXT` içine yazma.
- Etiketler köşeli parantezde serbest İngilizce sözcük. Kullanılanlar: `[curious]` `[mysterious]` `[amazed]` `[excited]` `[warmly]` `[playfully]` `[amused]` `[surprised]` `[suspenseful]` `[dramatic]` `[serious]` `[thoughtful]` `[wistful]` `[softly]` `[impressed]` `[awe]` `[whispers]`. Örnek almak için ElevenLabs belgeleri: [audio tags](https://elevenlabs.io/docs/help-center/product/core-capabilities/text-to-speech/how-do-audio-tags-work-with-eleven-v3-and-v4).
- **Her videoda aynı dağılımı kopyalama:** etiketi sahnenin duygusuna göre seç (kanca: merak/gizem; dönüş: ciddi; zirve: hayranlık; bitiş: sıcak). Cümlelerin yarısından azına koy; art arda aynı etiketi tekrarlama; `[softly]`/`[whispers]` seyrek (sesi kısar, gerekirse ffmpeg ile birkaç dB yükselt).
- Ses: Daniel `onwK4e9ZLuTAKqWW03F9` (kanal sesi). Konuya göre başka ses veya etiket denenecekse önce kısa örnek üretip kullanıcıya dinlet (kredi harcar).
- Etiket veya metin değişince `eleven.py` yalnız o satırları yeniden üretir. Claude sesi dinleyemez: duyguyu ve okunuşu kullanıcı kontrol eder.
- Anahtar ortam değişkeninde (`ELEVENLABS_API_KEY`); dosyaya, commit'e, mümkünse sohbete yazılmaz. Para kazanılacaksa ses ücretli planda üretilir.
- Taslak sesi `render.py` ücretsiz edge-tts ile üretir; final öncesi `eleven.py` çalıştır, sonra `render.py <klasör> final`.

### YouTube'a API ile yükleme (kurulmadı; kullanıcı isteyince)
2026-11-27'de soruldu. Aşağıdakiler genel bilgiye dayanıyor: **kurmadan önce güncel resmi dokümandan doğrula.**
- MCP gerekmez: YouTube Data API v3 ile küçük bir betik (topluluk MCP'lerine kanal yazma yetkisi verme).
- API ile: video, başlık, açıklama, etiket, bölümler, kapak (telefonla doğrulanmış kanal), altyazı, oynatma listesi, yayın zamanlama, yorum yazma.
- Elle (Studio): bitiş ekranı, kartlar, kapak A/B testi, para kazanma, yorum sabitleme.
- Gerekli: Google Cloud'da OAuth istemcisi (API anahtarı yetmez) ve tarayıcıda kullanıcının bir kez onayı. İstemci sırrı ve yetki dosyası repoya girmez (önce `.gitignore`).
- Sınır: denetimden geçmemiş yeni API projelerinden yüklenen videolar gizli kalıyor. Denetim yoksa Studio'dan elle yükle, metinleri videonun `PAKET.md` dosyasından al.
- Yükleme ve yayınlama her seferinde kullanıcı onayıyla.

### Türler ve hikâye omurgaları
| Kod | Tür | Süre | Omurga |
|---|---|---|---|
| Tur | Küçükten büyüğe tur | 8-10 dk | tek ana soru; her durak "ama daha tuhafı var" ile bağlanır |
| Ö | Gerçek ölçek | 6-8 dk | tek tanıdık referans; her adımda sezgi kırılır; zirvede hepsi tek karede |
| N | Ne olurdu? | 6-8 dk | "bu yüzden... ama..." zinciri; saniyeden milyon yıla |
| B | Nasıl biliyoruz? | 6-8 dk | dedektif: imkânsız görünen soru → yetmeyen fikir → zekice çözüm → sınama |
| O | Olay ve nadirlikler | 8-10 dk | olayın ortasından sahne → ne gördüler → açıklama → bugün ne demek |

### İlk 50 video (yayın sırası)
Başlıklar taslak. 2, 5, 16, 25, 30, 35, 40, 41, 50 numaralardaki temel iddialar 2026-11-27'de arama özetlerinden kontrol edildi; 17'deki toplam, bilinen ortalama çaplardan hesaplandı. Diğerleri doğrulanmadı; her videodan önce birincil kaynaktan kontrol et. Talep tek tek ölçülmedi.

| # | Tür | Başlık | Kanca / görsel fikir |
|---|---|---|---|
| 1 | Tur | Every Type of Black Hole, From Tiny to Monstrous | bir kara delik ne kadar küçük veya büyük olabilir? |
| 2 | Ö | The Farthest Thing Humans Ever Sent | Voyager 1: 18 Kasım 2026'da bir ışık günü uzakta (güncel) |
| 3 | N | What If the Moon Disappeared? | gelgit, gece, eksen: adım adım kayıplar |
| 4 | B | How Do You Measure a Star You Can Never Reach? | parmak denemesiyle paralaks |
| 5 | O | In 1859, a Solar Storm Made Telegraphs Spark | olayın ortasından: kıvılcım saçan telgraf |
| 6 | Tur | Why Are Some Stars Blue and Others Red? | renk ve sıcaklık merdiveni |
| 7 | Ö | Shrink the Sun to a Ball. Where Do the Planets End Up? | Güneş küçülünce gezegenler nerede kalır? |
| 8 | N | If the Sun Vanished, You Wouldn't Notice for 8 Minutes | ilk 8 dakika hiçbir şey fark edilmez |
| 9 | B | How Did Someone Measure Earth With a Stick? | Eratosthenes'in gölgesi |
| 10 | O | Sky Events You May Only See Once | nadirlik merdiveni |
| 11 | O | The Last Seconds Before a Giant Star Explodes as a Supernova | saniye saniye çöküş |
| 12 | B | If Stars Are Everywhere, Why Is the Night Sky Dark? | "sonsuz yıldız varsa neden karanlık?" |
| 13 | N | What If You Fell Into a Black Hole? | iki gözlemci, iki farklı hikâye |
| 14 | B | Starlight Hides a Barcode That Tells Us What Stars Are Made Of | ışığın barkodu |
| 15 | O | What Flattened a Forest at Tunguska in 1908? | Tunguska 1908 |
| 16 | N | Will We Crash Into Andromeda? It's Now a Coin Flip | yazı tura: 10 milyar yılda yaklaşık yarı yarıya (2025 çalışması) |
| 17 | Ö | Can All the Planets Fit Between Earth and the Moon? | ortalama çaplarla sığar (~380.000 km); ekvator çapıyla sığmaz, söyle |
| 18 | N | If Earth Stopped Spinning, the Air Wouldn't | atmosfer dönmeye devam eder |
| 19 | B | The Universe Has an Age. How Did We Find It? | filmi geriye sarmak |
| 20 | O | The Signal That Made an Astronomer Write "Wow!" | tek satırlık kâğıt çıktısı |
| 21 | B | Why Did Pluto Fail One of the Three Tests for a Planet? | üç şart, biri eksik |
| 22 | Ö | Voyager Took 49 Years to Go One Light-Day. How Far Is a Light-Year? | video 2'ye geri bağ: bir ışık günü bile yaklaşık 49 yıl sürdü |
| 23 | N | What Would Your Sky Look Like If Earth Had Rings? | farklı şehirlerden gökyüzü |
| 24 | B | How Do You Weigh a Planet? With a Wire That Barely Twists | Cavendish'in burulma düzeneği |
| 25 | O | Three Objects Have Entered Our Solar System From Another Star | 1I, 2I, 3I (yayın öncesi sayıyı yeniden kontrol et) |
| 26 | N | NASA Crashed Into an Asteroid. Could That Save Earth One Day? | bir çarpışma denemesi: DART |
| 27 | Ö | Space Is Full of Stars. So Why Is It So Empty? | yıldızlar arası ölçek |
| 28 | N | Does Jupiter Really Protect Earth? | kalkan mı, sapan mı? |
| 29 | B | How Do We Know What's Inside Earth? Earthquakes X-Ray It | deprem dalgalarıyla röntgen |
| 30 | O | Billions of Planets May Be Drifting Without a Sun | tahminler trilyonlara çıkıyor, belirsizliği söyle |
| 31 | N | How Close Would a Supernova Have to Be to Hurt Us? | uzaklığa göre sonuç halkaları |
| 32 | Ö | If the Universe Were One Year Old, When Did You Appear? | takvim yaprakları |
| 33 | N | Could Life Survive on a Planet With Two Suns? | kararlı yörünge şartı |
| 34 | B | Why Is Light From Distant Galaxies Stretched Red? | kızıla kayma |
| 35 | O | Betelgeuse Will Explode. Will We See It? | NASA: büyük olasılıkla ~100.000 yıl içinde |
| 36 | Tur | The Strangest Planets We've Found | giderek tuhaflaşan sıra |
| 37 | Ö | What Would a Teaspoon of Neutron Star Weigh? | terazide dağlar |
| 38 | N | Double Earth's Size. Could Your Body Still Stand Up? | yerçekimi ve beden |
| 39 | B | How a Tiny Dip in Starlight Reveals Planets We Can't See | yıldız ışığındaki minik düşüş |
| 40 | O | The 2022 Gamma-Ray Burst So Bright It Blinded Our Detectors | GRB 221009A |
| 41 | B | Did the Gold in Your Ring Come From Colliding Stars? | çarpışan nötron yıldızları; magnetar payı tartışmalı |
| 42 | Ö | How Big Can a Star Get? | tahtaya sığmayan çember |
| 43 | N | Jump Into a Hole Through Earth. Why Would You Come Back? | düşüp geri gelen yolcu |
| 44 | B | Why Do Scientists Fire Lasers at the Moon? | Ay'daki aynalar |
| 45 | O | In 2015, We Heard Two Black Holes Collide | "duyduk" benzetmesini açıkla |
| 46 | B | Why Doesn't the Moon Cause an Eclipse Every Month? | eğik yörünge |
| 47 | Ö | The Universe Has a Visible Edge. Is There a Real One? | gözlenebilir sınır ile gerçek kenar farkı |
| 48 | N | What Would You See Near Light Speed? | ışık hızına neden ulaşılamaz |
| 49 | B | How Did We Photograph a Black Hole? | Dünya boyunda teleskop |
| 50 | O | One Day, Total Solar Eclipses Will End | NASA: yaklaşık 600 milyon yıl sonra (tahminler değişiyor) |

Kontrol kaynakları: [Carrington](https://www.history.com/articles/a-perfect-solar-superstorm-the-1859-carrington-event), [Voyager 1 ışık günü](https://svs.gsfc.nasa.gov/15120), [Andromeda 2025](https://esahubble.org/news/heic2508/), [yıldızlararası cisimler](https://arxiv.org/abs/2602.08956), [başıboş gezegenler](https://universetoday.com/162522/there-could-be-trillions-of-rogue-planets-wandering-the-milky-way), [Betelgeuse](https://science.nasa.gov/universe/what-is-betelgeuse-inside-the-strange-volatile-star), [GRB 221009A](https://www.nasa.gov/universe/nasa-missions-study-what-may-be-a-1-in-10000-year-gamma-ray-burst), [altın ve magnetarlar](https://www.simonsfoundation.org/2025/04/29/flares-from-magnetized-stars-can-forge-planets-worth-of-gold-other-heavy-elements/), [son tam tutulma](https://www.space.com/37627-total-solar-eclipse-earth-moon-alignment-future.html).

## Her yeni videonun iş sırası (önce `.claude/skills/hikaye-senaryo` skill'i)
1. **Konu** seç: niş, izleyici, konsept, görsel tarz.
2. **Akış:** yaklaşık süre, başlık + kapak, kanca, konu sırası, bitiş.
3. **Senaryo:** sahne sahne ne olacağı.
4. **Seslendirme metni:** süreyle uyumlu.
5. **Resimler:** videodan önce stil örneği ve sahne kareleri.
6. **Video:** ses → taslak → final.

- Adımlar onayla ilerler; senaryo ve resimler onaylanmadan video üretme.
- Storytelling teknikleri her adımda uygulanır. **Tek kalıba sıkıştırma:** anlatı biçimi konuya, konsepte (matematik, Sprouts tarzı, yağlı boya...) ve kanal nişine göre değişir.
- Genel teknikler hep aynı: güçlü ve dürüst kanca, merak boşluğu, "ama / bu yüzden" bağları, somut anlatım, görsel zirve, net bitiş, uydurma bilgi yok.

## Klasörler (kronolojik)
| Yol | İçerik | Yöntem |
|---|---|---|
| `pandas_groupby.html` | ilk durağan resim (fosforlu çizgileri görünmez: bilinen hata) | SVG |
| `pandas_video/` | 72 sn pandas groupby videosu | A hattı |
| `motor/` | 4 zamanlı motor, açık + koyu tema, hareketli piston | A hattı |
| `pavlov/` | Pavlov / klasik koşullanma, hareketli karakter, zil sesi | A hattı |
| `yetenek_testi/` | 76 sn, 6 tarz: veri yarışı, teknik akış, matematik, dev yazılı bilgi, çöp adam, whiteboard | tek `render(t)` |
| `lydia/` | **4,5 dk Lydia Fairchild vakası, 16 tahta (güncel ve en iyi hat)** | B hattı |
| `sprouts/` | Sprouts tarzı denemeler: SVG kareleri ve Open Peeps (`openpeeps/`: `npm ci`, `node render.js`). Sonuç henüz istenen çizer kalitesinde değil | SVG, react-peeps |
| `trigonometri/` | **5 dk trigonometri, beyaz + siyah tahta** | Manim |
| `yagliboya/` | 24 sn Van Gogh tarzı İstanbul gecesi, kodla fırça darbeleri | Pillow + numpy |
| `vroid/erteleme/` | **3 dk 3D anime karakterli psikoloji hikâyesi** (hazır CC0 VRM modeli) | three.js + three-vrm |
| `vroid/mino/` | Tamamen kodla kurulan özgün chibi karakter (video onay bekliyor) | three.js |
| `blender/` | **30 sn 3D domino zinciri (1 cm → 22 m)**, sesli ve yazılı | Blender 5.1 + Python |
| `NIS_ARASTIRMASI.md` | Dünya geneli niş, gelir ve alt niş araştırması | |
| `kanal/` | **Kanal videoları: ortak tahta şablonu, örnek, 001 brifi** | Manim |
| `STIL_REHBERI.md` | Tahta tarzı kuralları ve hangi sahnede hangi tarz | |
| `analiz/` | Alt niş istatistik betiği (`YOUTUBE_API_KEY` ortam değişkeni) | YouTube Data API |
| `YONTEM_RAPORU.md` | A hattının ayrıntılı raporu ve Pillow yöntemiyle karşılaştırma | |

## B hattı (elle çizim hikâyeleri; kanal videolarında `kanal/` kullanılır)
Motor: [whiteboard-video-skill](https://github.com/Matteoikarieth96/whiteboard-video-skill) (MIT, commit `8358f53`), `lydia/skill/` içine kopyalandı; kodu gözden geçirildi, global kurulmadı. Üzerine kendi karakter setimiz eklendi.

```bash
cd lydia
cd skill/scripts && npm ci && cd ../..      # bir kez (puppeteer-core)
pip install edge-tts
export PYTHONIOENCODING=utf-8
export CHROME_PATH="C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
python proje/build.py                       # metin -> script.json + audio/*.mp3
python skill/scripts/make_audio.py proje    # narration.wav + timeline.json
node skill/scripts/render.js proje sheet    # tüm tahtalar tek önizleme (onay al)
node skill/scripts/render.js proje full     # proje/out/lydia_fairchild.mp4
```

Yeni konu: `proje/` klasörünü kopyala; `build.py` içindeki `SCRIPT` (sahne -> cümleler) ve `scenes.js` (sahne -> çizimler) değişir, eski `audio/` silinir.
- `scenes.js` yardımcıları: `say(A, satır, ...)` (satır süresine yayar), `person` (saç, ruh hali, gözlük), `baby`, `dna`, `paper`, `tube`, `cell`, `title`, `yes/no/arr/q`. API: `skill/references/drawing-api.md`.
- Dosyayı IIFE içinde tut: motorun global adlarıyla (`f`, `line`, `rect`...) çakışıyor.
- Yazılar `H-150` üstünde kalsın (altyazı alanı). Kesikli çizgi desteklenmiyor.
- Metin değişince yalnız o satırın `audio/<sahne>_<n>.mp3` dosyasını sil. Kendi kaydını aynı adla koyabilirsin.
- Yapılmadı: kamera yakınlaştırma, kelime bazlı senkron (ElevenLabs `with-timestamps` ile mümkün), Rough.js.

## Manim hattı (matematik) ve yağlı boya
```bash
cd trigonometri
uv venv -p 3.13 && uv pip install manim==0.22.1 edge-tts==7.3.1 mutagen   # bir kez
export PYTHONIOENCODING=utf-8 PYTHONWARNINGS=ignore
.venv/Scripts/python video.py            # eksik sesleri üretir
.venv/Scripts/python render.py taslak    # hızlı taslak; final: render.py
cd ../yagliboya
../trigonometri/.venv/Scripts/python video.py kare 10   # resim.png
../trigonometri/.venv/Scripts/python video.py           # video.mp4 (sessiz, uzun sürer)
```
- LaTeX yok: yalnız `Text` (`MathTex` kullanma). Segoe Print alt simge çizemez.
- `Text` 48+ puntoda uzun satırı kaydırıyor; altyazı 32 punto çizilip küçültülür.
- Yağlı boya: `resim.py` sahne + renk + fırça yönü; `video.py` darbeler, hareket, kamera.

## 3D karakter hattı
Ayrıntı, kurulum, model indirme ve MCP araştırması: `vroid/NASIL_YAPILDI.md`.
```bash
cd vroid && npm ci                 # bir kez; modelleri NASIL_YAPILDI.md'deki komutla indir
node render.js erteleme taslak     # örnek kareler
node render.js erteleme            # final (önce erteleme/ses.py)
node render.js mino kare           # özgün karakter önizlemesi
```
Video için MCP kullanılmadı; VRoid MCP kurulmadı. Figma kullanılmaz.

## Blender hattı
```bash
cd blender
B="/c/Program Files/Blender Foundation/Blender 5.2/blender.exe"   # 5.1 still present for old scenes
"$B" -b --factory-startup -P domino.py -- kare 2.9 13 29.5   # örnek kareler (kare/)
"$B" -b --factory-startup -P domino.py -- video              # 900 kare, bu PC'de yaklaşık 9 dk (Eevee)
../trigonometri/.venv/Scripts/python son.py                  # ses + yazı + domino.mp4
```
- Eklenti veya MCP yok; her şey `domino.py` içinde kodla kuruluyor (`olaylar.json` zamanları `son.py`'ye taşır).
- Ölçek 1 cm-22 m olduğu için Blender fiziği yerine basit sarkaç + temas hesabı; kamera ve odak ölçekle büyür.
- `son.py` içinde ASS satır sonu Python metninde `\\N` (çift ters bölü) yazılmalı.

## A hattı (ilk videolar)
SVG + düz JS (`index.html`: oynatıcı, `?render` video modu) + `make_video.py`: ses → `timing.js` → headless Edge'i DevTools ile sürüp kare yakalar → ffmpeg H.264.
- El çizimi hissi: `stroke-dasharray` ile çizgi açılması, metinde `clip-path`, `feTurbulence`+`feDisplacementMap` titreme (filtreyi tek gruba uygula), kalem `getPointAtLength` takibi. `render(t)` yalnız `t`'ye bağlı.
- Çalıştırma: `pip install websockets edge-tts`, klasörde `python make_video.py` (motor koyu tema: `--dark`; yetenek testi: `python render.py`).
- Ses: `ELEVENLABS_API_KEY` varsa ElevenLabs (`eleven_multilingual_v2`, George), yoksa edge-tts (`tr-TR-AhmetNeural`).

## Öğrenilen dersler
- Sıfır yükseklikli çizgi, sınır kutusuna bağlı SVG filtresinde kaybolur.
- Yazı çakışmaları yalnız ekran görüntüsüyle yakalanır; önizleme sayfasına mutlaka bak.
- Koyu tema renk ters çevirmeyle değil renk haritasıyla yapılır.
- Güçlü: diyagram, süreç, grafik, mekanik şema. Zayıf: sanatsal illüstrasyon, mizah/çok pozlu karakter, gerçekçi insan.
- Bilgileri yayından önce kaynaktan doğrula. ElevenLabs ücretsiz planı ticari kullanım için uygun olmayabilir; edge-tts şartlarını da kontrol et.

## Ortam (üretimde kullanılan)
Windows 11, i5-12400F, RTX 3060, Python 3.14, Node 26, ffmpeg 9.1, Edge 158, Blender 5.2.3 LTS (2026-12-02; old 5.1.1 still runs from `Blender 5.1/`), Unity 6. Gerekli olanlar: Python, Node, ffmpeg (PATH'te), Edge, internet (font ve ses). Video araçları için skill/MCP/yapay zekâ görsel modeli kullanılmadı (ses hariç).

## Araştırılan ama kurulmayan araçlar
`iart-ai/explainer-video-skills`, `brandonvant/claude-skill-whiteboard-explainer`, `zhuyansen/awesome-claude-video-skills` (dizin), `remotion-dev/skills` (lisansı kontrol et), `rough-stuff/rough`.

## Bekleyen fikirler
- Sıradaki bölüm adayı: "Beynin seni kandırdığı 5 yol" (5-10 dk, her yanlılık bir bölüm, bölüm bölüm render).
- Blender ile karaktersiz anime gece manzarası veya oyuncak dünyası animasyonu (güçlü bilgisayar gerekir).

## Oturum devri (kullanıcı, 2026-11-29; tüm kanallar)
Oturum şişmesin: aşama bitince, ağır aşama başlamadan veya konuşma uzayınca **kendin** `.claude/skills/oturum-devri/SKILL.md` skill'ini uygula: kanal klasörüne `DEVAM.md` yaz, kullanıcıya `/clear` sonrası yapıştıracağı promptu ver. Klasörde `DEVAM.md` varsa işe onu okuyarak başla.

## Video length (user, 2026-12-01; all channels)
Target **8-10 min** when the topic supports it; some videos may run **10-15 min**. Never pad to reach a length: if the topic honestly fills less, keep it shorter and say so. Overrides every older duration note (5-8, 5-10, 6-8 min, type table, old prompts). Why: mid-roll ads can only be turned on for videos of 8:00 or longer ([YouTube Help](https://support.google.com/youtube/answer/6175006)).

## Video titles (user, 2026-12-02; all channels)
Every new or changed title (topic list, `PAKET.md`, Test & Compare options) is written and scored with `.claude/skills/video-basligi/SKILL.md`; use only titles scoring **90+** that pass its honesty gate. List titles were audited 2026-12-02 (`<channel>/BASLIK_DENETIMI.md`): treat them as drafts, re-score against the video's verified research before approval, and finish rows still under 90 once research gives a checked detail. Never change a live YouTube title without the user.

## Skills: install and use (user, 2026-12-01; all channels)
When a skill matters for the task, **open it before the work**; if a needed skill is not installed, install it and use it (no need to ask).
- Relevant ones: `.claude/skills/` (`blender-kutuphanesi`, `hikaye-senaryo`, `still-image-editing`, `cizgi-karakter`), plugin `core-3d-animation:threejs-webgl`; channel 5 third-party list with commits: `kanal_5/KAYNAKLAR.md` (not in git).
- Installed third-party skills (2026-12-02, MIT, git-ignored, local only; on another PC re-clone at these commits): `bang-motion` (bangtutorial/bang-motion @ c1aa65e: HTML+GSAP motion graphics, 6 explainer styles; tests in `kanal_8/deneme_bang/`), `manim-composer` + `manimce-best-practices` (adithya-s-k/manim_skill @ cef0450), `map-animation` (iart-ai/map-animation-skills @ c8ef846: Vox-style animated maps), `ffmpeg-skill` (kajisho5/ffmpeg-skill @ e710a9a: SKILL.md, scripts, references only; stdlib ffmpeg tools for cuts, loudness, ducking, checks). Second batch 2026-12-02 (MIT, git-ignored; commits in `.gitignore` comments): `shorts` (claude-shorts), `earshot` + `real-sound` (code SFX, licensed real sound), `video-skill` (word-timestamp sync), `narrated-documentary-video`, `map-documentary-maker`, `map-history-video`, `animated-documentary`, `2d-character-rig-animation`, `media-provenance-rights`, `video-pacing-audit`. Openverse: search only, no skill; licence must be confirmed on the source page. Rejected 2026-12-02: PolyForm-Noncommercial or unlicensed repos (anything2explainer, video-talkcraft, oil-subtitle) and ones needing paid APIs.
- Third-party: review files before use, telemetry off, never commit them (public repo), ask first if it costs money or sends data. Note source, commit and license.
- Tell the user which skills were used; if one was skipped, say so.

## Blender course library (user, 2026-12-02; this PC only)
The user's Udemy Blender course files (311 .blend: rooms, props, rigged characters, trees, physics, materials, HDRIs, IES, add-on zips) are in `C:\Users\user\Desktop\my_documents\blender_files`, outside the repo. Catalog and usage recipe: `blender_files\KATALOG.md`. Before modelling a prop, material, light, effect or rig from scratch, check the catalog and reuse what fits (append, test one still first, never edit the originals). Never commit these files (public repo, licences unverified); skip IP items (Disney-style rooster, Incredibles Violet, car brands, Glock); record each used asset in the video's `HAKLAR.md`. If the folder is missing (other PC), ask the user.

## Prefer 3D (user, 2026-12; all channels)
Favour visible, moving 3D in new videos: the user sees videos with 3D getting watched more (early signal: viewer praise on the channel 5 chess video; not measured). Render budget and GPU rules still apply. Compare views and retention when the user shares YouTube Studio numbers.

## End-screen outro (user, 2026-12-02; all channels, default for every new video)
After the last narration line, add a calm **10-15 s closing shot** for YouTube end-screen elements: no narration, no new facts, no on-screen text except the channel's own visual; gentle motion (slow camera or ambient, never static), soft fade of any background sound. Keep the centre and right side free of detail so end-screen boxes can sit there. It is not padding and not a next-video teaser. In YouTube Studio, the end screen (1 playlist of the same topic + 1 "best for viewer" video + subscribe) goes on these last seconds; list it in `PAKET.md` "Before publishing". Do not add it to finished videos unless the user asks.

## Shorts (user, 2026-12-02; all channels)
- Every finished long video gets 2-3 Shorts (30-45 s, one question one answer), starting with channel 1 (`kanal/`) in video order, then the other channels.
- All Shorts live in the root folder `shorts/<channel folder>/<NNN-name>/` (e.g. `shorts/kanal/001-black-holes/short_1.mp4`), not inside channel folders.
- **Native vertical re-render** (1080x1920) of the scene code: re-frame camera, text and layout for 9:16; never crop the 16:9 video. Reuse the long video's verified narration audio; new lines only from its verified research.
- **Burned-in captions are allowed in Shorts** (exception to the channels' "no burned-in subtitles" rule, which still holds for long videos): use whatever raises retention, e.g. large word-by-word captions in the centre third, clear of YouTube's Shorts UI (right edge and bottom). Skill `shorts` (claude-shorts) has caption styles; ignore its crop/face-tracking.
- No next-video teasers, no AI notes; title scored with `video-basligi`; facts as in the long video.

## No next-video teasers, no AI notes (user, 2026-11-30; all channels)
Overrides older notes, including any "bridge to the next video" line in story rules, skills or prompt files.
- Never announce an upcoming video: no "Next time...", "In the next video...", next-topic card, silhouette or question in narration, on-screen text, subtitles, thumbnail, description or pinned comment. End on the main sentence and/or a question to the viewer. YouTube end screens linking already published videos are fine.
- Never say that a video was made, written, voiced or illustrated with AI (Claude, ElevenLabs, image models etc.): not in narration, on-screen text, subtitles, thumbnail, title, description, tags or pinned comment, and do not suggest it. Facts that are the topic itself (e.g. a model named in a news story) stay.
- YouTube's altered/synthetic content disclosure is a Studio setting, not video text: keep it in the `PAKET.md` publish checklist and check the rule on publish day.
- Do not re-render or trim finished videos unless the user asks.
