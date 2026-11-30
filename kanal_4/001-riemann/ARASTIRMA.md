# Araştırma: yapay zekâ ve Riemann kanıtı (30.11.2026 itibarıyla)

Odak (kullanıcı, 30.11.2026): hipotezin kendisi değil; yapay zekânın çözebilmesi, insanlık için anlamı, geleceğe etkisi.

Durum: ilk tur. Sayfalar alt ajanların web getirme aracıyla okundu; araç özetleyici model kullanıyor. **Ekrana çıkacak her alıntı ve sayı senaryodan önce asıl sayfadan yeniden doğrulanmalı.**
Çıkar çatışması: kanıtta kullanılan model Claude (Anthropic); bu dosyayı hazırlayan da Claude. Yazar Anthropic çalışanı.

Düzey: B birincil, U adlı uzman (basın/blog üzerinden), İ ikincil.

## 1. Olay
| # | İddia | Kaynak | Düzey |
|---|---|---|---|
| O1 | 20.11'de Levent Alpöge, Claude ile geliştirdiği RH kanıtını Lean kodu olarak yayımladı (yaklaşık 17 milyon satır) | [Lean FRO + Mathlib](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) | B |
| O2 | 21.11: "full confidence ... is correct"; ifade ve kanıt sertifikalandı | aynı | B |
| O3 | MIT'den Sutherland derledi, birkaç bağımsız çekirdek kabul etti (son güncelleme 27.11). GRH yalnız Dirichlet L-fonksiyonları için; Dedekind, Hecke, otomorfik kontrol edilmedi | [Sutherland](https://math.mit.edu/~drew/grh/) | B |
| O4 | Çalışma 6 Ekim'de başladı, 16 Kasım'da bitti; yaklaşık altı hafta karşılıklı çalışma | [Wikipedia](https://en.wikipedia.org/wiki/Alp%C3%B6ge's_proof_of_the_Riemann_hypothesis), [Science News](https://www.sciencenews.org/article/riemann-hypothesis-solved-math-ai) | İ |
| O5 | Alpöge: "Claude far outpaced me near the finish line". Düğmeye basıp beklemek değildi (Bryna Kra) | Science News | U |
| O6 | Model sürümü açıklanmadı; bu kanıt için işlem gücü ve komutlar okuduğumuz kaynaklarda yok | Wikipedia, Science News | İ |
| O7 | (Güncellendi) 22-27.11 arasında yapay zekâ destekli yazılı anlatımlar çıktı ([Slijepčević](https://www.pmf.unizg.hr/_news/82685/grh.pdf), [Rubinstein](https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/)); bağımsız doğrulananı bulunmadı. 22.11 tarihli görüş: Daniel Litt: "No human understands it yet" | Wikipedia; [The Conversation](https://theconversation.com/the-sacred-object-in-mathematics-the-riemann-hypothesis-ai-and-a-proof-no-human-can-read-297276) | İ/U |
| O8 | 25.11'de kısa Lean sürümü (300.000 ve 76.000 satır, Anthropic'ten Sernau) | Wikipedia | İ |
| O9 | Clay ödülü: nitelikli yayında basım + en az 2 yıl + genel kabul şart. Clay sayfasında problem hâlâ "Active" | [Clay kuralları](https://www.claymath.org/millennium-problems/rules/) | B |
| O10 | Aynı gün insan yazımı olduğu söylenen 940 sayfalık GRH iddiası (Masullo); revizyonda, doğrulanmadı | [Scientific American](https://www.scientificamerican.com/article/dueling-claims-of-riemann-hypothesis-proofs-emerge/) | İ |
| O11 | Duyurunun Anthropic halka arzından sonraya zamanlandığı bildirildi | Wikipedia, The Conversation | İ |

"250.000 sayfa" sayısını kullanma: Alpöge şaka olduğunu söyledi.

## 2. Bağlam: tek olay değil
- Ekim: OpenAI yüzlerce yapay zekâ matematik sonucu yayımladı (722 metin, 3'ü geri çekildi; [Wikipedia](https://en.wikipedia.org/wiki/OpenAI_bulk_release_of_mathematical_papers), yalnız arama özeti).
- 20.11 Tao: Euler ve zorlamasız Navier-Stokes için tekillik iddiaları (Lean ile; henüz iddia) ([Tao](https://terrytao.wordpress.com/2026/11/20/unforced-euler-singularity-unforced-navier-stokes-singularity-and-the-generalized-riemann-hypothesis/), U).
- Ağustos: Anthropic ayrı bir sonuç açıkladı ve o tekniklerin RH'ye götürmesini beklemediğini yazdı ([Anthropic](https://www.anthropic.com/research/riemann-zeta), B).

## 3. Gelecek
| # | Bulgu | Tür | Kaynak |
|---|---|---|---|
| G1 | Şifreleme yarın kırılmıyor; asallık testi çarpanlara ayırma değil (Pomerance) | uzman | [SciAm](https://www.scientificamerican.com/article/why-solving-the-riemann-hypothesis-wont-break-encryption/) |
| G2 | Eric Bach: asıl etki "doğru" bilgisinden çok tekniklerden gelebilir | öngörü | aynı |
| G3 | Kanıt denetleyici güveni: "doğru özellik mi kanıtlandı?" sorusu kalır (Kleppmann); doğrulamanın yazılıma yayılacağı öngörüsü | görüş/öngörü | [Kleppmann](https://martin.kleppmann.com/2025/12/08/ai-formal-verification.html) |
| G4 | Denetleyicide de hata olabilir: Temmuz'da sahte Collatz çürütmesi çekirdek hatasından geçti | olgu, ikincil | [Gigazine](https://gigazine.net/gsc_news/en/20260803-collatz-lean-kernel-bug) |
| G5 | Güvenlik raporu 2026: insanlar yanlış çıktıya aşırı güvenebilir; bazı çalışmalar en açık mesleklerde yeni başlayan istihdamında düşüş buluyor (kanıt karışık) | birincil | [Rapor](https://internationalaisafetyreport.org/publication/2026-report-extended-summary-policymakers) |
| G6 | Beş büyük bulut şirketi birikimli yapay zekâ hesaplama gücünün tahminen %71'i (2025 Q4) | tahmin | [Epoch AI](https://epoch.ai/data-insights/hyperscalers-control-most-compute) |
| G7 | 268 genç matematikçi anketi: %76'ya yakını akademide kalma olasılığının azaldığını söylüyor. Kendiliğinden katılım, temsil etmez | zayıf | [aktarım](https://dnyuz.com/2026/11/01/young-mathematicians-are-reconsidering-their-careers/) |
| G8 | Başka alanlar daha yavaş: yapay zekâyla bulunan ilaç rentosertib Faz 3'te, onaylı değil | olgu (şirket) | [Insilico](https://insilico.com/news/xmjsn4l091-insilico-initiates-phase-iii-clinical-tr) |
| G9 | Malzeme keşfi iddialarına hakemli eleştiri (2024, Google itiraz etti: yalnız arama özeti) | uzman | [Cheetham, Seshadri](https://pmc.ncbi.nlm.nih.gov/articles/PMC11044265) |

## 4. Tepkiler
- Maynard: "a historic milestone"; Ono: "it really doesn't get bigger than this" (Wikipedia, Science News).
- Persiflage blogu: amaç anlamak, düğmeye basma yarışı değil; başarının ne kadarı beceri, ne kadarı daha iyi modele erişim, belli değil.
- Granville ve Radziwill: yazılı anlatım anlaşılmaz. Association for Human Mathematics: sorumluluk alabilecek insan yok ([AHM](https://www.ahmath.org/statements)).
- Marcus: açık uçlu problemlere taşınmayabilir.

## Okunamayan / eksik
Washington Post, Nature (2 yazı), Science.org. Tao'nun GitHub bağlantıları ve Navier-Stokes iddiaları doğrulanmadı. Alpöge'nin notu sonradan ham metinden okundu. Senaryo için bağımsız denetim 30.11'de yapıldı.

## Kare öncesi kaynak kontrolü (30.11.2026, sayfalar açıldı; yalnız Claude)
- **Alıntılar birebir bulundu:** Litt (The Conversation); Alpöge (remark.pdf); "We have full confidence..." (Lean FRO + Mathlib, 21.11); Ono, Kra, Marcus ve Association for Human Mathematics (20.11), hepsi Science News'ten; "nothing much" (Scientific American); "over-rely" (AI Safety Report).
- **d2 (ESKİ; aşağıdaki denetim 2 geçerli):** 300.000 (readable) ve 76.000 (compact) satır: [Sernau README](https://github.com/lsernau/grh-lean) (birincil). Sutherland: 17.374.215 satır, 15.531.759'u kod. Ekranda "lines of Lean".
- **d3:** "Lean's trusted kernel is a small, robust implementation of a type checker for the core type theory." [Lean belgeleri](https://lean-lang.org/doc/reference/latest/Elaboration-and-Compilation/) (birincil).
- **d6:** leanchecker, nanoda, con-leche, lean4lean sonuçları olumlu: [Sutherland](https://math.mit.edu/~drew/grh/) (birincil).
- **g3:** "Clinical research refers to studies, or trials, that are done in people." [FDA](https://www.fda.gov/patients/drug-development-process/step-3-clinical-research) (birincil; sayfa tarihi 01/04/2018). Eski FDA bağlantısı 404 verdi.
- **g7:** Amazon, Google, Meta, Microsoft, Oracle: tahmini %71, 2025 4. çeyrek ([Epoch AI](https://epoch.ai/data-insights/hyperscalers-control-most-compute)).
- **c5:** 6 Ekim başlangıcı ve 16 Kasım sonu Wikipedia'dan (ikincil); altı hafta Science News'te. remark.pdf'deki ilk not 10/6/26 tarihli.
- **b3 grafiği:** gerçek asal sayımı ve li(x), kodda hesaplanır. **f2:** 99.400.891 = 9967 x 9973, kodda sınanır.

## Bağımsız denetim 2 (30.11.2026)
Denetçiye göre 51 cümlenin 40'ı açılmış kaynakla karşılaştırıldı, 11'i mantık, yorum veya soru. Aşağıdaki kaynakları Claude da açtı (aksi yazılmadıkça):
- **d2:** readable sürüm 477.124 satır (299.902'si kod), ilk sürüm 17.374.215 satır (15.531.759'u kod): [Sutherland](https://math.mit.edu/~drew/shortgrh/). Eski şerit toplam satırı kod satırıyla kıyaslıyordu; artık iki şerit de toplam satır.
- **g8:** "no evidence of a relationship between an occupation's AI exposure/adoption and employment levels in that occupation" (AI Safety Report).
- **b7:** hayalet nokta denetlenmiş bölgedeydi; çizilen noktaların üstüne alındı, etiketi "hypothetical" oldu.
- **d7b:** "At this time, no human being can reasonably claim to be responsible for, or even to understand, such a document. Neither can any mathematician confirm with full certainty..." ([çapraz yayın](https://proofsandprompts.com/2026/11/21/ahm-statement-on-the-announced-proof-of-the-riemann-hypothesis/), "Received 20 November 2026"). Derneğin kendi sitesindeki asıl metin bulunamadı.
- **a4:** [Litt'in paylaşımı](https://x.com/littmath/status/2124573924528681263): Claude oEmbed'den tarihi, iki maddeyi ve devamının başını gördü (kesik metin: "There doesn't seem to be a meaningful obstruction to humans..."). Cümlenin tamamını yalnız denetçi okudu.
- **e4:** "I intend to do my best to understand..." (remark.pdf).
- **Kapak A ve e1 ekranı, TRUE yerine CHECKED:** The Conversation, "definitively been proven?" sorusuna "Not quite" diyor; yalnız Lean denetimini yeterli saymıyor.
- **Açıklama:** genelleştirilmiş sonuç yalnız Dirichlet L-fonksiyonları için ([Sutherland](https://math.mit.edu/~drew/grh/)).
- **Yalnız denetçi açtı:** Sarnak'ın 28.11 sözü (Xinhua), CNN/AP'de Clay başkanı, Masullo taslağı (Nature) ve Vakil'in notu, rh-lean-roadmap README, Pebblous (Nielsen'in itirazı). Hiçbiri videoda yok. Denetçi Azimuth yorumundaki tam kanıt iddiasını açmadı.
- **Denetçi açamadı:** PhilArchive (Nielsen), Science, AFP, DataCamp. Clay'in kurallar sayfasını açtı, tam kural metnini açmayı denemedi.
