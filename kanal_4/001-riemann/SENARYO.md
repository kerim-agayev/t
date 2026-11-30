# Video 1: AI Helped Prove It. Can Humans Understand It?

Durum: **senaryo, metin ve başlık onaylandı** (30.11.2026; c3 çıkarıldı). Resim ve ses yok.

- **İzleyici:** haberi duymuş, anlamamış İngilizce izleyici. Matematik bilmiyor.
- **ABT:** Bir makine kanıtın doğru olduğunu denetledi VE bu 167 yıllık bir soru, AMA hiçbir insan henüz tam anlamıyor, BU YÜZDEN bilgiye nasıl güveneceğimiz değişiyor.
- **Omurga:** gerçek vaka / gizem. **Tek fikir:** "doğru" ile "anlaşıldı" ayrıldı.
- **Süre:** yaklaşık 6,5-7 dk (tahmin, yaklaşık 150 sözcük/dk; sesle ölçülecek).
- **Kapak (2 eskiz):** A) "CHECKED. BUT WHY?" (eski: "TRUE. BUT WHY?") · dev onay işareti + karanlık kod duvarı · B) "17,000,000 LINES AT RELEASE" · sonsuz kod şeridi.
- **Kanca taslakları:** (1) **seçilen:** a1-a4. (2) "What would you do with an answer you can check, but can't understand?" (3) "A 167-year-old question may have just been closed in about six weeks."
- **Ekran kuralı:** altyazı yok; alt %15 boş. Alıntılar ekranda adla; çizimler temsili ise "illustration" etiketi.

## Kaynak kodları
- N [Alpöge notu](https://alpo.ge/remark.pdf) (birincil, ham metni okundu)
- L [Lean FRO + Mathlib açıklaması](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/) (birincil)
- S [Sutherland, MIT](https://math.mit.edu/~drew/grh/) (birincil)
- SN [Science News](https://www.sciencenews.org/article/riemann-hypothesis-solved-math-ai)
- C [The Conversation, Melissa Lee](https://theconversation.com/the-sacred-object-in-mathematics-the-riemann-hypothesis-ai-and-a-proof-no-human-can-read-297276)
- W [Wikipedia](https://en.wikipedia.org/wiki/Alp%C3%B6ge's_proof_of_the_Riemann_hypothesis)
- CL [Clay kuralları](https://www.claymath.org/millennium-problems/rules/) (birincil)
- SA [Scientific American, şifreleme](https://www.scientificamerican.com/article/why-solving-the-riemann-hypothesis-wont-break-encryption/)
- R [International AI Safety Report 2026](https://internationalaisafetyreport.org/publication/2026-report-extended-summary-policymakers) (birincil)
- E [Epoch AI](https://epoch.ai/data-insights/hyperscalers-control-most-compute)
- Y = yorum / soru (olgu iddiası değil)

## 1. Kanca (yaklaşık 35 sn). Açılan soru: D1 "Anlamadan nasıl doğru?"
| # | Metin | Ekran | Kaynak |
|---|---|---|---|
| a1 | In November 2026, a computer checked a proof of one of the most famous unsolved problems in mathematics. | kalemle takvim, sonra büyük onay işareti | L |
| a2 | The verdict: correct. | CORRECT damgası | L |
| a3 | There's just one strange thing. | onay işaretinin yanında insan figürü | Y |
| a4 | On November 22, mathematician Daniel Litt wrote that the proof was exceedingly likely to be correct, but that no human understood it yet. | iki maddeli alıntı + "Daniel Litt, Nov 22" | C, W (tarih) |
| a5 | So how can something be known, if nobody fully understands it? | büyük soru işareti | Y |

## 2. Soru neydi? (yaklaşık 60 sn). Süs yok: yalnız gerektiği kadar
| # | Metin | Ekran | Kaynak |
|---|---|---|---|
| b1 | Start with prime numbers: two, three, five, seven, eleven. Whole numbers greater than one that divide only by one and themselves. | sayı çizgisinde asallar belirir | temel tanım |
| b2 | They show up in an irregular way. Sometimes two arrive close together, sometimes there's a long gap. | yakın çift ve uzun boşluk | SA |
| b3 | Mathematicians can still estimate how many primes there are up to any size. But how far off can that estimate be? | basamaklı asal sayısı + pürüzsüz tahmin eğrisi (temsili) | SA, W |
| b4 | In 1859, Bernhard Riemann proposed an idea that, if true, keeps that error tightly under control. | Riemann adı, 1859 | C, SN, SA |
| b5 | It says that certain special points of a function, infinitely many of them, all sit on one straight line. | karmaşık düzlem, tek dikey çizgi, noktalar (temsili) | C, SN |
| b6 | Computers have checked more than twelve trillion of those points. Every one was on the line. | sayaç 12,000,000,000,000+ | C |
| b7 | But checking examples is not a proof. The next point could always be the exception. | çizgiden sapan hayalet nokta, "?" | Y (mantık) |

## 3. Gerçekte ne oldu? (yaklaşık 75 sn). D1 açık; D2 "Kim çözdü?"
| # | Metin | Ekran | Kaynak |
|---|---|---|---|
| c1 | On November 20, a mathematician named Levent Alpöge released a proof. | ad, tarih | L |
| c2 | He works at Anthropic, and he built it together with the company's AI, Claude. | insan + yapay zekâ kutusu, "Anthropic employee" | N, SN, C |
| c4 | So did the AI just solve it alone? Not according to the accounts we have. | SOLO? üstü çizilir | SN, W |
| c5 | The work took about six weeks of back and forth. | 6 Ekim → 16 Kasım şeridi | SN, W |
| c6 | One mathematician stressed that he didn't just push a button and wait. | düğme üstü çizili, "Bryna Kra" | SN |
| c7 | But listen to how Alpöge describes the end: Claude far outpaced me near the finish line. | alıntı: "Claude far outpaced me near the finish line." | N |
| c8 | He says he guided them to the right setup. Then Claude began to leave him in awe. | iki figür, biri öne geçer | N |
| c9 | Another mathematician, Ken Ono, called it a landmark: it really doesn't get bigger than this. | alıntı + ad | SN |

## 4. Anlamadan nasıl güveniyoruz? (yaklaşık 80 sn). D1 kapanır
| # | Metin | Ekran | Kaynak |
|---|---|---|---|
| d1 | The proof wasn't published as an article. It was published as code. | kâğıt → kod | N, C |
| d2 | The first release was about seventeen million lines, in a language called Lean. Five days later, a much shorter version appeared. | 17,000,000 → daha kısa şerit, Nov 20 / Nov 25 | L, W, S |
| d3 | In Lean, every step of an argument has to follow strict logical rules, and a small program checks each one. | zincir halkaları tek tek işaretlenir (temsili) | Lean belgeleri (çekirdek: küçük tip denetleyici; denetçi açtı), W, SN |
| d4 | The checker doesn't care who wrote a step, or whether it sounds convincing. If one link fails, the proof is rejected. | kırık halka, REJECTED | Y (Lean'in işleyişi), K |
| d5 | But what if the code proves the wrong sentence? So people compared it with a standard statement of the Riemann Hypothesis that experts had already vetted. Match. | iki satır yan yana, eşit | L |
| d6 | And what if the checker has a bug? So they used several different checkers, written in different programming languages. | birkaç ayrı denetleyici, hepsi onay | L, S |
| d7 | The day after the release, the teams behind Lean and its math library announced full confidence that the proof is correct. | alıntı: "We have full confidence…" | L |
| d7b | But one group had pushed back the day before. The Association for Human Mathematics said that, at that time, no mathematician could confirm with full certainty that the proof was correct. | karşı görüş kutusu + ad, Nov 20 | SN |
| d8 | So that confidence didn't depend on someone understanding the whole proof. It came largely from machine checks, set up and reviewed by people. | insanlar + makine, birlikte | L |

## 5. Eksik olan (yaklaşık 50 sn). D3 "Anlaşılacak mı?"
| # | Metin | Ekran | Kaynak |
|---|---|---|---|
| e1 | For mathematicians, that's only half the job. A proof is also supposed to show why something is true. | CHECKED ✓ / WHY ? | Y |
| e2 | Within days, long written accounts began to appear, some of them made with AI help. As of November thirtieth, we found none that had been independently verified. | kalın taslak yığını, "not independently verified, as of Nov 30, 2026" | [Slijepčević](https://www.pmf.unizg.hr/_news/82685/grh.pdf), [Rubinstein](https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/) |
| e3 | On release day, Alpöge himself called the argument incredibly long, and predicted it would be massively simplified. | alıntı | N |
| e4 | He also wrote that, on his path, he had just taken a step, and that he intends to do his best to understand it, and to write it properly. | merdivende ilk basamak | N |
| e5 | So the hardest part may be shifting, from finding an answer to understanding it. | FIND → UNDERSTAND | Y |

## 6. Ne değişmedi? (yaklaşık 45 sn). Ters köşe
| # | Metin | Ekran | Kaynak |
|---|---|---|---|
| f1 | You may have seen posts saying this breaks the encryption that protects the internet. Scientific American asked what it means for encryption, and its answer was: nothing much. | kilit sağlam | SA |
| f2 | A common lock, called RSA, depends on how hard it is to split a huge number back into its prime factors. The magazine explains that this result doesn't give a way to break it. | büyük sayı → iki asal, "?" | SA |
| f3 | And the famous one million dollar prize? Not yet. | $1,000,000, saat | CL |
| f4 | Before the Clay Institute will even consider it, it needs publication in a qualifying outlet, at least two years since then, and general acceptance by mathematicians. | üç kutu | CL |

## 7. Gelecek: üç soru (yaklaşık 100 sn)
| # | Metin | Ekran | Kaynak |
|---|---|---|---|
| g1 | So what could this mean for the rest of us? Nobody knows yet. But three questions are worth watching. | 1 2 3 | Y |
| g2 | First: does this speed carry over to other fields? Math has a rare advantage: here, a computer could check the answer. | 1: matematik ✓, laboratuvar ? | Y (L'ye dayalı yorum) |
| g3 | A new medicine can't be approved by a proof checker. It normally has to be tested in people. | ilaç, deney | [FDA](https://www.fda.gov/patients/drug-development-process/step-3-clinical-research), Y |
| g4 | And the researcher Gary Marcus argues it's not at all obvious that this success will generalize to open-ended problems. | alıntı + ad | SN |
| g5 | Second: what happens when we rely on answers we can't follow? Checked code is one thing. An ordinary chatbot reply is not checked like this. | iki kutu: CHECKED / NOT CHECKED | Y |
| g6 | The International AI Safety Report warns that people may over-rely on AI outputs, even when they are wrong. | alıntı | R |
| g7 | Third: who gets to do this? One estimate says that at the end of 2025, five tech companies held about seventy-one percent of the world's AI computing power. | pasta 71%, "estimate, Q4 2025" | E |
| g8 | And people? The same safety report notes studies finding declining employment for early-career workers in the most exposed occupations, while other studies found no evidence of a link between an occupation's AI exposure and employment in that occupation. | iki zıt ok, "evidence is mixed" | R |
| g9 | If beginners do less of the hard work, how will tomorrow's experts learn to understand? | fidan / genç figür, "?" | Y |

## 8. Bitiş (yaklaşık 35 sn). D1-D3 bağlanır
| # | Metin | Ekran | Kaynak |
|---|---|---|---|
| h1 | Alpöge wrote that losing this problem felt like losing a guiding light. But he also saw in it a dawn of something far greater. | fener söner, ufukta güneş | N |
| h2 | Maybe both are true. A machine can now help tell us that something is true. | CORRECT damgası döner | Y |
| h3 | Understanding why is still our job, at least for now. | insan figürü kitabı açar | Y |
| h4 | So here's my question for you: would you trust an answer that no one can fully explain yet? Tell me why. | soru, sağ alt boş | Y |

## Denetim notları
- **Bağımsız denetim 2 (30.11.2026):** d2 ekranı, d7b, e1 ekranı, e4, g8, b7 çizimi, kapak A ve açıklama değişti. Ayrıntı: `ARASTIRMA.md` sonu. Değişen cümleleri asıl kaynakla yalnız Claude karşılaştırdı.
- **30.11.2026 zaman sırası düzeltmesi (d7b, 1. onayda kullanıcıya gösterilecek):** Derneğin açıklaması 20.11, Lean duyurusu 21.11. Eski cümle ("Not everyone treats that as the last word...") derneği duyuruya cevap vermiş gibi gösteriyordu.
- Ama / bu yüzden: soru → AMA örnek kanıt değil → kod yayımlandı → AMA nasıl güvenelim → denetleyici → AMA neden doğru? → AMA kilit ve ödül değişmedi → BU YÜZDEN asıl etki üç soruda.
- Açık döngüler: D1 (4. bölüm), D2 (3. bölüm), D3 (5. bölüm: henüz hayır; açıkça söyleniyor).
- Bilerek dışarıda: genelleştirilmiş hipotez ayrıntısı (açıklamaya yazılacak), halka arz zamanlaması, rakip insan kanıtı iddiası (doğrulanmadı), "250.000 sayfa" (şaka), Navier-Stokes, anket ve ilaç örnekleri (zayıf).
- Bağımsız denetim (30.11.2026): 14 bulgu işlendi. En önemlisi: "insan okuyabileceği anlatım yok" bilgisi eskimişti (e2). Düzeltmelerden sonraki hâli yalnız Claude kontrol etti.
- Denetlenmeyen: yazılı anlatımların matematiği; J. L. Nielsen'in "kanıt geçersiz" diyen hakemsiz ön baskıları (yalnız arama özeti, videoya girmedi).
- Başlık (kullanıcı, 30.11.2026): "AI Helped Prove It. Can Humans Understand It?" Kapak adayı A.
- Yayın günü: kanıtta hata, geri çekme, insan okunur anlatım, Clay açıklaması yeniden aranacak (e2, f3, a4 değişebilir).
