# Senaryo: When Does Nobody Want to Move Alone? (video 1, Nash dengesi)

**Durum (29.11): senaryo, başlık 1, kapak A, masa A onaylandı. Sahne `sahne/` yazıldı; 95 kare (`sahne/stills/sayfa.png`) kullanıcı onayında.** Ses örneği (3 cümle) üretildi; tam ses ve video onaylanmadı, üretilmedi. Kaynak anahtarları: `ARASTIRMA.md`.
Tek kaynak dosya `metin.json`; bu belge ondan üretildi (2026-11-29). Taslak ses (edge-tts Andrew): **7:02**, 95 cümle, 1230 kelime, 6499 karakter.

## Omurga
Model kur + yanlış inanç. ABT: *We expect people to end up with the better choice, **but** nobody may gain by moving alone, **so** a whole group can stay stuck: that's a Nash equilibrium.*
Başarı: izleyici (1) kendi cümlesiyle anlatır, (2) yeni oyunda dengeyi bulur, (3) dengenin en iyi olmak zorunda olmadığını söyler.

## Başlık
1. **When Does Nobody Want to Move Alone?** (öneri)
2. Why Everyone Can Get Stuck With the Worse Choice
3. Nash Equilibrium Is Just One Question

## Kapak (`ornek_kare/stills/frame_003.50s.png`)
**A "WHY STAY?"** (öneri) · B "YOU FIRST?" · C "MOVE ALONE?"

## Kanca (3 taslak)
1. **Ten friends, a new app that counts double, nobody moves.** (seçilen: k1-k5)
2. On one Sunday in 1967, Sweden changed the side of the road it drove on. (sona saklandı)
3. Seven numbers, the highest pays best, and by round ten every group's lowest was one. (zirveye saklandı)

## Döngü defteri
| Soru | Açılır | Kapanır |
|---|---|---|
| Neden kimse geçmiyor? | k3 | u6, a7 |
| Sen geçer miydin? | s1 | u5 |
| Hangi dengeye varırlar? | t16 | d7-d9 |
| Grup birlikte geçebilir mi? | w1 | w11 |

## Görünüm
"Masa üstü model": açık huş masa (A, öneri) veya adaçayı keçe (B); eski uygulama mercan, yeni deniz mavisi, **sen** mor. Yazı Fredoka (OFL, `../fonts/`). Altyazı çizilmez, alt %15 boş. Örnek: `ornek_kare/stills/`.
Karakter `mor-kapuson` (`../../karakterler/mor-kapuson/PROMPTLAR.md`, 4 görsel): krem bir oyuncu kartının üstünde durur (motor beyaz zemin ister). k4 duruş, s1 düşünen, a7 şaşkın, t1 gösteren, b6 duruş. Yalnız ana duruş canlanır (göz, ağız, baş, el); öteki pozlar çizilerek belirir.

## Teknik plan
- Tek hat: HTML canvas (`cizgi-karakter` motoru, `render.mjs`). Manim kullanılmaz: karakter motoru canvas'ta, ikisini birleştirmek ek iş.
- Bu PC: i5-3317U, 5,9 GB RAM (boş bellek bir ölçümde 0,17 GB), 221 GB boş disk, Node 24, ffmpeg 8.1, Edge. Render sırasında başka ağır program açık olmamalı.
- Süre tahmini: 1080p30, yaklaşık 13.000 kare, skill'deki ~3 kare/sn ile **70-90 dk** (bu sahne için ölçülmedi). 1440p önerilmez.
- Sıra: masa sahnesi kodu -> her cümleden bir kare (onay sayfası) -> ses -> 10-20 sn hız ölçümü -> final.

## Ses planı
- Taslak: edge-tts (yalnız zamanlama).
- Final: ElevenLabs `eleven_v4`. Aday **Chris** (`iP95p4xoKVk53GoZ742B`, rahat, Amerikan) veya **Matilda** (`XrExE9yKIg1WjnnlVkGX`, öğretici). Dinlenmedi; seçim için her sesle 3 cümle (toplam ~600 karakter) örnek.
- Etiketli metin ~6705 karakter; yeniden üretim payıyla 8.000-9.000. Etiket 19/95 cümlede (`duygu` alanı).
- Kredi (29.11 sorgusu, üretim yok): `ELEVENLABS_API_KEY` 19.047 kaldı (19.401/38.448); `ELEVENLABS_API_KEY_2` 40.000 kaldı. İkisi de `starter`.
- `eleven.py` Manim biçimini okuyor; `metin.json` için küçük uyarlama üretim aşamasında yazılacak (cümleler `ses/<id>.mp3`). Her cümle whisper ile denetlenir.

## Denetim
- Kendi karşılaştırmam: K4, K5 (s.237-241 sayfa görüntüsü), K6, K7, K1.
- Bağımsız alt ajan: 1 zorunlu, 6 gerekli, 5 küçük bulgu; d11'e ek bilgi önerisi dışında uygulandı, değişen cümleler yeniden denetlendi.
- Sınır: w4 (komşular sağdan) yalnız ikincil kaynak (K7). Rakip videolar izlenmedi. Deney sonrası literatür okunmadı. Nash ispatının doğruluğu denetlenmedi. Kareler 29.11'de bağımsız denetçiden geçti: 2 zorunlu (grup büyüklükleri, 1. tur dağılımı), 1 gerekli, 4 küçük bulgu uygulandı; makaleden doğrulandı, düzeltilen kareler yalnız tarafımdan yeniden bakıldı. Başlık, kapak, açıklama denetlenmedi.

## Bölümler (taslak zaman; finalde yenilenir)
```
0:00 Why does nobody move?
0:18 One question
1:04 Nine points to zero
2:05 Better together, stuck alone
2:32 Nash equilibrium
3:14 Your turn: pick 1 to 7
4:24 What students did
5:22 Sweden switches sides
6:16 Limits, and your turn
```

## Sahne tablosu

### 0:00 Kanca (`Why does nobody move?`): A: neden kimse geçmiyor
| id | Anlatım | Ekranda | Kaynak |
|---|---|---|---|
| k1 |  Picture ten friends who all use the same chat app. | Masada 10 jeton ESKİ halkasında; köşede MODEL etiketi | model |
| k2 |  A new app appears, and in our little model, every friend you reach there counts double. | Boş YENİ halkası belirir; '×2' | model |
| k3 | [mysterious] Yet not one of them moves. | YENİ halkası boş; sayaç '0 / 10' | model |
| k4 |  In this model, they aren't lazy or confused. | Karakter kartı gelir (düz duruş) | model |
| k5 | [warmly] By the end of this video, you'll be able to explain why, with a single question. | Büyük '?' kartı | vaat (b7) |

### 0:18 Tek soru, iki yaya (`One question`): ama: önce daha küçüğü
| id | Anlatım | Ekranda | Kaynak |
|---|---|---|---|
| s1 |  Take a guess. Then let's start with something even smaller. | Karakter düşünür; masa temizlenir | - |
| s2 |  Two people walk toward each other on a narrow path. | Yukarıdan dar yol, iki jeton karşılıklı | model; A5 |
| s3 |  Each of them keeps to one side: their own left, or their own right. | Her jetonda kendi yönüne göre sol/sağ okları | A5 |
| s4 |  If both keep left, they pass. If both keep right, they pass. If they differ, they bump into each other. | Üç durum sırayla oynar: geçiş, geçiş, çarpışma | A5; model |
| s5 | [curious] Now say both keep right, and ask one walker this. | İkisi sağda; birinde konuşma işareti | model |
| s6 |  If the other person stays the same, would you do better by switching only your own side? | Soru kartı: 'Others stay. I change. Better?' | A1 |
| s7 |  No. Switching alone means a collision. | Tek jeton yer değiştirir, çarpışır; 'NO' | A5 |
| s8 |  The other walker says no too. | İkinci jetonda 'NO' | A5 |
| s9 |  Try both keeping left: again, two noes. | İkisi solda; 'NO' 'NO' | A5 |
| s10 |  So, if nobody chooses at random, there are two resting points here, and at either one, neither walker wants to leave alone. | İki küçük resim yan yana: sol-sol, sağ-sağ; '2 without chance' | A1, A5 |
| s11 |  Hold on to that question, because it's the key to everything that follows. | Soru kartı köşeye yerleşir (video boyunca) | - |

### 1:04 Uygulama modeli (`Nine points to zero`): ama: dört kişi geçmişse sonuç döner
| id | Anlatım | Ekranda | Kaynak |
|---|---|---|---|
| u1 |  Back to our ten friends, all on the old app. | Giriş görüntüsü; biri 'YOU' olarak işaretli | model |
| u2 |  Every friend you can reach there is worth one point. You reach nine, so you get nine. | 9 çizgi, her biri +1; sayaç 9 | model |
| u3 |  On the new app, every friend you reach is worth two. | YENİ halkasında '+2 per friend' | model |
| u4 | [suspenseful] Now you switch, alone. | YOU jetonu tek başına YENİ'ye kayar | model |
| u5 | [serious] Each friend there is worth more, but there are no friends there. Nine points drop to zero. | Çizgiler kopar; sayaç 9 -> 0 | model hesabı |
| u6 |  So your answer is no. And since everyone is in your position, all ten answer no. | Jeton döner; 10 jetonda sırayla 'NO' | model; A1 |
| u7 |  Now imagine all ten are on the new app instead. | 10 jeton YENİ'de; '(imagine)' | model |
| u8 |  Each of you gets eighteen points. | 9 × 2 = 18 | model hesabı |
| u9 |  Would you go back alone? Eighteen would drop to zero. Ten noes again. | YOU eskiye döner: 18 -> 0; geri; 10 'NO' | model hesabı |
| u10 | [curious] But what if some friends have already moved? | Tablo açılır: moved / switch / stay | model |
| u11 |  With one friend on the new app, switching gets you two points, while staying gets you eight. | 1 jeton YENİ'de; satır 1: 2 | 8 | model hesabı |
| u12 |  With two, it's four against seven. | 2 jeton; satır 2: 4 | 7 | model hesabı |
| u13 |  With three, it's six against six, a tie. | 3 jeton; satır 3: 6 | 6 | model hesabı |
| u14 |  With four, it's eight against five, and now switching wins. | 4 jeton; satır 4: 8 | 5 vurgulu | model hesabı |
| u15 | [thoughtful] So the new app doesn't need everyone first. In this model, once four others are there, it pays to join them. | 4 jeton YENİ'de, beşinci (YOU) katılır | model hesabı |
| u16 |  Starting from zero, though, nobody gains by going first. | Satır 0: 0 | 9; tek jeton kıpırdar, geri döner | model hesabı |

### 2:05 Aha (`Better together, stuck alone`): bu yüzden: herkes kötü yerde kalabilir
| id | Anlatım | Ekranda | Kaynak |
|---|---|---|---|
| a1 |  Now put the two pictures side by side. | Sol: hepsi eskide. Sağ: hepsi yenide | model |
| a2 |  With everyone on the old app, each friend has nine points. | Solda büyük 9 | model hesabı |
| a3 |  With everyone on the new app, each would have eighteen. | Sağda büyük 18 | model hesabı |
| a4 |  If all ten moved together, every single one would be better off. | 10 jeton birlikte geçer; 9 -> 18 | model hesabı |
| a5 |  But the question never asks about moving together. | Geri sarar; soru kartında 'together' yok | A3 |
| a6 |  It asks about you, moving alone, while everyone else stays put. | Yalnız YOU jetonu hareket eder, diğerleri kilitli | A1, A3 |
| a7 | [serious] So each person can be making their best choice, given what the others do, and all of them can still end up in the worse place. | 10 'NO' + üstte 18'e giden boş halka; karakter şaşkın | A1, A3 |

### 2:32 Ad (`Nash equilibrium`): bu yüzden: buna ad ver
| id | Anlatım | Ekranda | Kaynak |
|---|---|---|---|
| n1 | [warmly] A resting point like this has a name: a Nash equilibrium. | 'NASH EQUILIBRIUM' kartı | A6, A8 |
| n2 |  It's a set of choices where no one can do better by changing only their own. | Tek satır tanım + soru kartı | A1 |
| n3 |  Everyone on the old app is one. Everyone on the new app is another. | İki resim, ikisinde de equilibrium damgası | model; A3 |
| n4 |  So equilibrium doesn't mean best, and there can be more than one. | '= best' üstü çizilir; '2 without chance' | A3 |
| n5 |  The name comes from John Nash, who arrived at Princeton as a doctoral student in 1948. | Ad kartı: John Nash, Princeton 1948 (portre yok) | A8 |
| n6 |  In 1950, he published a note barely a page long that defined this idea. | Tek kısa sayfa simgesi (temsili); 'PNAS 1950, pp. 48-49' | A6; K1 s.48-49 |
| n7 |  It showed that every game with a limited number of players and options has at least one such point, as long as players may also choose at random. | 'finite game -> at least one (random mixing allowed)' | A6 |
| n8 |  In 1994, Nash shared the Nobel memorial prize in economics with John Harsanyi and Reinhard Selten. | 1994: Harsanyi, Nash, Selten | A9 |

### 3:14 Sınama: sayı oyunu (`Your turn: pick 1 to 7`): ama: yedi dengeden hangisi?
| id | Anlatım | Ekranda | Kaynak |
|---|---|---|---|
| t1 | [playfully] Now it's your turn, with a new game. | Karakter işaret eder; masa temizlenir | - |
| t2 |  You're in a group, and everyone secretly picks a whole number from 1 to 7. | Jeton grubu, kapalı kartlar, 1-7 | A10 |
| t3 |  Your pay starts at 60 cents. | Sayaç $0.60 | A11 |
| t4 |  You gain 20 cents for every point of the lowest number anyone in the group picks. | + $0.20 × lowest | A11 |
| t5 |  And you lose 10 cents for every point of your own number. | - $0.10 × yours | A11 |
| t6 |  So if everyone picks 7, each person gets a dollar thirty. | Tüm kartlar 7; 0.60+1.40-0.70 = $1.30 | A11 hesabı |
| t7 | [curious] Is that an equilibrium? Pause the video and ask the question. | Soru kartı + duraklat simgesi | A1 |
| t8 |  Drop to 6 by yourself, and the lowest number becomes 6. | Senin kartın 6; lowest 6 | A11 hesabı |
| t9 |  You save 10 cents but lose 20, and dropping further only loses more. So the answer is no, and all sevens holds. | +0.10 -0.20; $1.20 < $1.30; 5, 4... daha da düşer; 'NO' | A11 hesabı; A1 |
| t10 |  Now everyone picks 1, and each gets 70 cents. | Tüm kartlar 1; 0.60+0.20-0.10 = $0.70 | A11 hesabı |
| t11 |  Would you do better by raising your number alone? Pause again. | Senin kartın '?'; duraklat | A1 |
| t12 |  No. The lowest is still 1, and you just pay more. | Senin kartın 2: $0.60 < $0.70; 'NO' | A11 hesabı |
| t13 |  So that's an equilibrium too. | Equilibrium damgası | A1 |
| t14 |  In fact, whenever everyone matches, on any number from 1 to 7, it holds. | 7 basamak: $0.70 ... $1.30, hepsi damgalı | A11 hesabı |
| t15 |  And if your number is above the group's lowest, you'd gain by coming down to it. So if nobody picks at random, this game has exactly seven equilibria. | Yüksek kart en düşüğe iner, sayaç artar; '7 equilibria (no random picks)' | A11 hesabı |
| t16 | [curious] Real people played this game. Where would you expect them to end up? | 7 basamak üstünde '?' | A10 |

### 4:24 Zirve: gerçek deney (`What students did`): ama: en az ödeyene kaydılar
| id | Anlatım | Ekranda | Kaynak |
|---|---|---|---|
| d1 |  Economists John Van Huyck, Raymond Battalio and Richard Beil ran it with university students, for real money. | Makale kartı: American Economic Review, 1990 | K5 s.234, 238-239 |
| d2 |  They ran 7 experiments, with 107 students in total, in groups of 14 to 16. | 7 grup; 107 nokta (grup 14-16) | A10 |
| d3 |  They weren't allowed to negotiate. | Konuşma balonu üstü çizili; 'no negotiation' | A10 |
| d4 |  After each round, the only thing announced to the group was the lowest number. | Duyuru: 'lowest = ?' | K5 s.238 |
| d5 |  In the first round, 33 students picked 7, and only 2 picked 1. | 107 nokta, 1. turun gerçek dağılımı (1:2, 2:5, 3:5, 4:18, 5:34, 6:10, 7:33); 2 ve 33 vurgulu | A12; A25 |
| d6 |  This version of the game went on for 10 rounds. | Tur sayacı 1 -> 10 | A10 |
| d7 | [surprised] By round 10, the lowest number was 1 in all seven groups. | 7 grup, her birinde 'lowest: 1' | A13 |
| d8 |  And 77 of the 107 students were now picking 1 themselves. | Tur 10 gerçek dağılımı: 1:77, 2:17, 3:2, 4:2, 5:1, 7:8 (toplam 107) | K5 Tablo 2 (bizim toplamımız) |
| d9 | [serious] Not everyone, but most. A dollar thirty each, every round, had been possible, and the groups had slid toward the equilibrium that pays the least. | Aynı dağılım (7'de 8 nokta kalır); '$1.30: needs all 7' ve '$0.70: all 1' | A11, A13, A14 |
| d10 |  In this game, one low number cuts everyone's pay. Picking high is only worth it if all the others pick high too. | Tek düşük kart herkesin sayacını indirir | A11 hesabı |
| d11 |  This is one study from 1990, with students. It doesn't show that groups always end up there. | 'one study · students · 1990' | K5; sınır |

### 5:22 İsveç (`Sweden switches sides`): ama: birlikte geçilebilir mi?
| id | Anlatım | Ekranda | Kaynak |
|---|---|---|---|
| w1 |  So can a whole group jump from one equilibrium to another? Remember our two walkers. | Yaya resmi geri gelir | model |
| w2 |  Think of a road the same way: all left holds, all right holds, and switching alone is dangerous. | Oyuncak arabalar: sol-sol, sağ-sağ, tek ters araba | A5 modeli |
| w3 |  Until 1967, Sweden drove on the left. | SWEDEN; arabalar solda | K6, A17 |
| w4 |  Neighbouring Norway and Finland drove on the right. | Temsili şema: komşular sağda | K7 (ikincil) |
| w5 |  In a 1955 advisory vote, about 83 percent said no to switching. | 1955: 82.9% no (turnout 53%) | A15 |
| w6 |  In 1963, parliament decided to switch anyway. | 1963: parliament says yes | A16 |
| w7 | [suspenseful] Then came Sunday, the 3rd of September, 1967. | Takvim: Sunday 3 September 1967 | A17 |
| w8 |  General traffic was banned from 1 to 6 in the morning, and longer in some cities. | Saat: 01:00-06:00 | A17 |
| w9 |  At 4:50, the vehicles still allowed on the road stopped and carefully crossed over. After 5, they drove on the right. | 04:50 araçlar durur, sağa geçer; 05:00 hareket (temsili) | A17 |
| w10 |  Hundreds of thousands of road signs had to change. | Oyuncak tabelalar döner; '~360,000' | A18 |
| w11 | [warmly] Nobody had to move alone: the law, years of preparation, and one shared date and time moved everyone together. | Tüm arabalar sağda; 'law · preparation · one date' | K6; model yorumu |

### 6:16 Sınır ve bitiş (`Limits, and your turn`): bu yüzden: soru artık senin
| id | Anlatım | Ekranda | Kaynak |
|---|---|---|---|
| b1 |  Now, the limits. The question tells you whether a set of choices holds, but not which one you'll get. | 'holds? yes · which one? ?' | A4 |
| b2 |  And sometimes no fixed choice holds. Take two coins: I win if they match, you win if they differ. | İki para; 'match: I win · differ: you win' | A7 |
| b3 |  Whatever the two coins show, one of us wants to flip. | 4 durum sırayla; kaybeden tarafta çevirme oku | A7 |
| b4 |  The way out is to choose at random, and that's why Nash's guarantee needs chance. | Dönen para; '50 / 50' | A6, A7 |
| b5 |  Real people also have habits, costs and reasons that our ten friends leave out. | 10 jeton + 'model, not real life' | model sınırı |
| b6 | [warmly] But the question is yours now. | Karakter geri gelir; soru kartı büyür | - |
| b7 |  For each person, ask: if everyone else stays the same, would you gain by changing alone? | 10 jetona sırayla soru | A1 |
| b8 |  If every answer is no, you've found a Nash equilibrium, even if it's a bad one. | Giriş görüntüsü: 10 'NO', damga | A1, A3 |
| b9 | [curious] What might people around you change together, but never alone? Tell me in the comments. | Boş yorum kartı | - |
| b10 | [playfully] Next time: where does new money come from? | Köprü kartı: iki sütunlu defter | kanal planı #2 |
