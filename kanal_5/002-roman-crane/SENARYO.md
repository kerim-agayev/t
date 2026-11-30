# Senaryo: How Did Romans Lift Huge Stones Without Engines?

Süre 7:43.0 (taslak ses (edge-tts); final süre ElevenLabs sesiyle değişir). 73 cümle. Kaynak kodları: [ARASTIRMA.md](ARASTIRMA.md).

- **Biçim:** "Çöz" (omurga Ç). Görünüm A "atölye".
- **ABT:** Romalılar ağır taşları makarayla ve çıkrıkla kaldırabiliyordu VE içinde yürünen çark gücü büyütüyordu, AMA en büyük bloklar için bu da yetmiyor görünüyor, BU YÜZDEN geometriyi güvenle gösterip kapasiteyi, ekibi ve dev blok yöntemini tahmin olarak veriyoruz.
- **Kanca (seçilen):** çarkın içinde yürüyen insan ve yükselen taş + Lucretius dizesi + izleyicinin tahmini (1 / 10 / 60 m) + geri sayım; sonda tahmine dönüş.
  Elenen 1: "This block weighs more than several people can carry. So how did it get up there?" (görüntü daha zayıf, tahmin yok).
  Elenen 2: "Sixty steps for one: that's the Roman trick." (cevabı baştan veriyor).
- **Döngü defteri:** S1 "kaç metre?" Hook_3 → Close_0 (Wheel_8'de hesap kurulur) · S2 "küçük ekip nasıl?" Stone_5 → Pulleys_6 / Wheel_8 · S3 "küçük çarklar neden?" Frame_3 → Pulleys_4 · S4 "güç nereden?" Windlass_4 → Wheel_1 · S5 "taşı nasıl tutmalı?" Grip_0 → Grip_1 · S6 "en büyük taş?" Limit_0 → Limit_5 (cevap: açık).
- **Zirve:** Run_2, bütün vinç tek planda, iki canlı gösterge (5,5 sn sözsüz).
- **Ana cümle:** Run_4.

## Sahne akışı

| # | Sahne | Süre | Kamera planı | Ekranda | Soru / bağ |
|---|---|---|---|---|---|
| 1 | The walking machine | 0:00.0-0:37.1 | çark içinden geriye açılma; insan ölçeği; seçenek kartları | yürüyen figür, yükselen blok, Lucretius dizesi, A/B/C, geri sayım | S1 açılır: 1 m için ne kadar yürünür? (kapanış: Wheel_8 ima, Close_0) |
| 2 | The problem | 0:37.1-1:18.7 | blok + insanlar → rampa | ≈2.75 t, 4 taşıyıcı ≈450 kg, rampa kur / kaldır | S2 açılır: küçük ekip düz yukarı nasıl kaldırır? |
| 3 | Older than Rome | 1:18.7-1:52.3 | blok üstündeki delikler yakın | delik kesitleri, c. 515 BC, küçülen bloklar, Vitruvius kartı | ama: vinç Romalılardan eski → Vitruvius tarifi |
| 4 | The frame | 1:52.3-2:16.9 | parça parça kurulum | iki kereste, halatlar, makara blokları, çıkrık | bu yüzden: küçük çarklar neden önemli? (S3) |
| 5 | Pulleys | 2:16.9-3:07.5 | karşıdan şema planı: 1 → 2 → 3 → 5 kol | kuvvet terazisi + halat şeridi; sürtünmesiz etiketi | S3 kapanır; S2 yarı kapanır → ama yetmiyor |
| 6 | The windlass | 3:07.5-3:44.3 | çıkrık yakın; kol = kaldıraç; dört adam | ×10, ×6, ≈6 t (kâğıt üstünde) | ama: aksın ucuna daha çok adam sığmaz → S4: güç nereden? |
| 7 | The great wheel | 3:44.3-5:06.0 | tambur kurulur → kabartma şeması → yandan oran → yürüyen kişi | ırgat / içinde yürünen tambur, 5 kol, 12:1, 12 m ↔ 1 m, ×60, ≈2.1 t, 21 t | S4 kapanır; yeniden kanca: ama taşı nasıl tutacağız? |
| 8 | The iron grip | 5:06.0-5:31.7 | taşın üstü kesit | sıkışan halat, maşa, lewis, kalan delik | S5 açılır ve kapanır |
| 9 | Walk | 5:31.7-6:04.9 | zirve: bütün vinç tek planda, canlı iki gösterge | yürünen metre ↔ taş yüksekliği; itiş ↔ ağırlık | görsel zirve; ana cümle |
| 10 | The limit | 6:04.9-6:45.0 | Trajan sütunu, ölçek insanı | 113, ≈30 t tamburlar, >50 t başlık, ≈34 m, Lancaster kartı | S6: en büyük taşlar? açık kalır (dürüstçe) |
| 11 | What we know | 6:45.0-7:19.9 | vinç yavaş dönüş, katman renkleri | antik metin / kabartma / bizim model / kim çalıştırdı | kanıt ayrımı |
| 12 | Your guess | 7:19.9-7:43.0 | yürüyen figür ve blok (açılış görüntüsüne dönüş) → satranç tahtası | A/B/C, C seçili; soru; sıradaki video | S1 kapanır; izleyiciye soru; köprü |

## Cümle cümle: söz, ekran, kaynak

| Kimlik | Zaman | Anlatım (İngilizce) | Ekranda | Kaynak |
|---|---|---|---|---|
| Hook_0 | 0:00.5 | Picture a wooden wheel taller than the person inside. That person walks, and a block of stone creeps upward. | Bizim 3B vinç: büyük çarkta yürüyen kişi, blok yükselir; 'reconstruction' | K1 10.2.7 (tamburda yürüyen adamlar); K7 |
| Hook_1 | 0:07.4 | No engine. Just timber, rope, iron, and footsteps. | Parçalar sırayla vurgulanır: timber, rope, iron, footsteps | K1 10.2.1-7 |
| Hook_2 | 0:12.2 | The Roman poet Lucretius wrote that with pulleys and wheels, a machine lifts great weights with light effort. | Latince dize + çevirimiz; 'Lucretius · 1st century BC · a comparison in his poem' | K3, K4 |
| Hook_3 | 0:18.8 | So here's your guess. On the crane we're about to build, how far must you walk to raise the stone one meter? | 'raise it 1 meter' ve 'how far must you walk?' etiketleri | soru (cevap Wheel_8 hesabı, K5 dipnot 73) |
| Hook_4 | 0:25.5 | A, one meter. B, ten meters. C, sixty meters. Pick one, and hold on to it. | A/B/C kartları, 3-2-1 | yok |
| Stone_0 | 0:37.4 | Start with the problem. One cubic meter of marble weighs about two and three quarter metric tons. | 1 m küp mermer, insan ölçeği; '≈ 2.75 t' | K5 (2.75 t/m³) |
| Stone_1 | 0:44.1 | One scholar, J. J. Coulton, reckons four men with carrying poles could manage around 450 kilos. Far short. | Dört taşıyıcı ve sırıklar, küçük blok; 'about 450 kg' ↔ '2,750 kg' | K5 dipnot 15 |
| Stone_2 | 0:53.7 | In ancient Egypt, the clearest method was a ramp of earth and brick: haul the block up the slope, then lever it into place. | Toprak ve kerpiç rampa, merdaneli blok, kaldıraç; 'ancient Egypt' | K5 s.9-10 |
| Stone_3 | 1:01.8 | And a ramp is powerful. Coulton notes that, unlike a winch crane, it sets no fixed limit: you can add more people. | Rampada figür sayısı artar; 'no fixed limit (Coulton)' | K5 s.13 |
| Stone_4 | 1:10.0 | But each ramp has to be built, then cleared away. The next job needs another one. | Rampa kurulur, sökülür, yeni yerde yine | K5 s.13-14 |
| Stone_5 | 1:15.4 | So how could a smaller crew lift a stone straight up? | Blok havada, soru | geçiş |
| Older_0 | 1:19.1 | First, a surprise. The Romans didn't invent the crane. | 'The Romans didn’t invent the crane'; delikli bloklar | K5 s.7-8 |
| Older_1 | 1:23.5 | The clues are cut into Greek building blocks: special holes for iron tongs, and for an iron anchor called a lewis. | Taş bloklarda iki delik tipi (şematik): tongs, lewis | K5 s.7 |
| Older_2 | 1:30.9 | Both mean the stone hung from a rope. After about 515 BC, such holes become common. | Maşa ve lewis halata asılı; 'common after c. 515 BC' | K5 s.7-8 |
| Older_3 | 1:37.6 | Coulton argues that cranes spread then, and that builders began to favor smaller blocks, ones a crane could manage. | Büyük blok küçülür, yanında, küçük bloklar; 'Coulton’s argument' | K5 s.14-17 |
| Older_4 | 1:45.1 | Almost five centuries later, a Roman author, Vitruvius, described how lifting machines were built. | Zaman şeridi 515 BC → late 1st century BC; 'Vitruvius, On Architecture, book 10' | K1 (tarih sayfada), K5 |
| Frame_0 | 1:52.6 | Take two strong timbers. Join them at the top, spread them at the bottom, and hold them up with ropes. | İki kereste kurulur, halatlar kazıklara | K1 10.2.1, 10.2.3 |
| Frame_1 | 1:59.4 | At the top hangs a block holding small grooved wheels: pulleys. A second block goes down to the stone. | Üst blok ve alt blok | K1 10.2.1 |
| Frame_2 | 2:06.3 | Low between the legs sits a windlass, a turning axle. Work its handspikes, and it winds in the rope. | Çıkrık ve el çubukları, halat sarılır | K1 10.2.2 |
| Frame_3 | 2:12.9 | That's the skeleton. Now watch why those little wheels matter. | Makaralara yakınlaşma | geçiş |
| Pulleys_0 | 2:17.2 | A single fixed pulley only changes direction. You pull down, and the load goes up. | Tek sabit makara; yön okları; 'illustration' | temel mekanik; K5 s.1 |
| Pulleys_1 | 2:23.2 | The earliest one Coulton cites is on an Assyrian relief from the ninth century BC, drawing up water. | 'Assyria · 9th century BC' kartı, kova çizimi (temsili) | K5 s.1, s.10 |
| Pulleys_2 | 2:30.3 | It saves no force. Even with perfect parts, a one-ton load needs one ton of pull. | Terazi: yük 1 t ↔ çekiş 1 t; 'ideal, no friction' | temel mekanik (mekanik testi) |
| Pulleys_3 | 2:36.4 | But put a pulley on the load itself. Now two stretches of rope share the weight. | Hareketli makara, iki kol yanar | temel mekanik |
| Pulleys_4 | 2:41.4 | Each carries half. The price: to raise the load one meter, you pull in two meters of rope. | Her kol 500 kg; halat şeridi 2 m ↔ 1 m | temel mekanik (mekanik testi) |
| Pulleys_5 | 2:48.1 | Vitruvius names a three-pulley set, the trispast: one wheel below, two above, three stretches holding the load. | Üç makara: altta 1, üstte 2; kollar tek tek yanar | K1 10.2.1, 10.2.3 |
| Pulleys_6 | 2:56.0 | With five wheels it's a pentaspast. Ideally, you pull with a fifth of the force, but five times as much rope. | Beş makara: altta 2, üstte 3; 200 kg ↔ 5 m; 'ideal' | K1 10.2.3; temel mekanik |
| Pulleys_7 | 3:03.6 | Real pulleys rub, so in practice you always pay more. | 'friction: pull is higher in reality' | K5 s.13 |
| Windlass_0 | 3:07.9 | Next, the windlass. Each handspike works as a lever, turning the axle. | Çıkrık yakın; el çubuğu kaldıraç olarak vurgulu | K2 10.3.1-2 |
| Windlass_1 | 3:13.2 | Vitruvius compares it to an iron crowbar: push far from the pivot, and one man moves what many hands cannot. | Levye ve dayanak noktası çizimi | K2 10.3.2 |
| Windlass_2 | 3:21.0 | Combine the two. Coulton imagines a windlass that multiplies force ten times, feeding six pulleys. | 'windlass ×10' + 'pulleys ×6' · 'Coulton’s example' | K5 s.13 |
| Windlass_3 | 3:28.1 | With four men on the handles, he gets about six metric tons: on paper, before friction. | Dört figür; '≈ 6 t · on paper' | K5 s.13 |
| Windlass_4 | 3:34.3 | But here's the snag: only so many men can usefully work the ends of one axle. | Aks ucunda kalabalık, sığmayan figür | K5 s.12-13 |
| Windlass_5 | 3:39.7 | To lift more, you need more leverage, more power, or both. | 'more leverage · more power' | K5 s.13 |
| Wheel_0 | 3:44.6 | For much heavier loads, Vitruvius replaces the windlass with an axle carrying a large drum. | Çıkrık yerine aks + büyük tambur | K1 10.2.5 |
| Wheel_1 | 3:50.4 | A rope can link that drum to a capstan. Or, with a bigger drum, men can tread inside it, and work faster. | Önce ırgat ve ikinci halat, sonra içinde yürünen tambur | K1 10.2.7 |
| Wheel_2 | 3:58.3 | We even have a picture: a relief from the tomb of the Haterii, a family of builders in Rome, early second century. | Kabartmanın KOPYASI DEĞİL: künye kartı 'Tomb of the Haterii · via Labicana · early 2nd century AD' | K7 |
| Wheel_3 | 4:06.3 | It shows a crane powered by a great wheel, with people working it. | Çarklı vinç, çarkta ve çevresinde çalışanlar (temsili) | K7 |
| Wheel_4 | 4:10.7 | Taken literally, says Coulton, it has five strands of rope, and a wheel twelve times as wide as its axle. | Beş kol yanar; 'wheel : axle = 12 : 1' kartı, çark ve aks vurgulu | K5 dipnot 73 |
| Wheel_5 | 4:17.8 | A carving isn't a blueprint, so be careful. Our model joins Vitruvius's frame to those proportions. | 'frame: Vitruvius · proportions: one reading of the relief' | K1, K5 |
| Wheel_6 | 4:24.9 | Walk twelve meters around the wheel, and the axle winds in about one meter of rope. | Yandan: yürünen 12 m ↔ sarılan 1 m | geometri (mekanik testi) |
| Wheel_7 | 4:30.0 | That meter is shared by five stretches, so the stone rises just a fifth of it. | Beş kol; taş 0.2 m | geometri (mekanik testi) |
| Wheel_8 | 4:35.1 | Twelve times five. Ideally, force applied at the rim of the wheel is multiplied sixty times. | 12 × 5 = 60 · 'ideal' | hesap; K5 dipnot 73 |
| Wheel_9 | 4:41.8 | Try one walker of 70 kilos, standing thirty degrees up the curve from the bottom. | Yürüyen kişi, 30° açı, '70 kg · our example' | bizim hesap |
| Wheel_10 | 4:47.3 | On paper, that body weight alone balances about two metric tons. | '≈ 2.1 t · ideal, no friction' | bizim hesap (mekanik testi) |
| Wheel_11 | 4:51.9 | Coulton counts seven men. If each pushes the rim with fifty kilos of force, theory gives twenty-one tons. | Yedi figür simgesi; 7 × 50 kg × 12 × 5 = 21 t · 'theoretical' | K5 dipnot 73 |
| Wheel_12 | 4:59.0 | Friction would cut that a lot. Still, with an even better rig, he thinks twenty to thirty tons was possible. | 'friction: much less' ; '20–30 t with 6 pulleys, bigger wheel, more men (Coulton’s estimate)' | K5 dipnot 73, s.13 |
| Grip_0 | 5:06.4 | One problem remains. A rope slung under a block gets trapped when you set the block down. | Altından halat geçen blok yere iner, halat sıkışır | temsili; K5 s.8 (halatı çıkarma güçlüğü) |
| Grip_1 | 5:12.2 | Vitruvius hangs iron tongs from the lower pulley block, their points set in holes bored in the stone. | Maşa alt bloktan sarkar, uçlar deliklerde | K1 10.2.2 |
| Grip_2 | 5:18.7 | Romans also used the lewis: iron pieces that lock into a hole wider at the bottom than at the top. | Lewis kesiti: altı geniş delik, üç parça (şematik) | K13 |
| Grip_3 | 5:25.4 | Set the stone, take the iron out, and the hole stays behind: a clue we can still read. | Demir çıkar, delik kalır | K13, K5 s.7 |
| Run_0 | 5:32.1 | Now put it together: frame, ropes, five pulleys, great wheel, and an iron grip. | Bütün vinç, parçalar sırayla yanar | K1, K5 (birleşim bizim yeniden kurgu) |
| Run_1 | 5:38.9 | Our stone is that one cubic meter of marble. Two walkers step in. | İki yürüyen, '1 m³ marble ≈ 2.75 t' | K5; bizim örnek |
| Run_2 | 5:44.8 | Every sixty meters of footsteps raises the stone about one meter. | Canlı: yürünen 0 → 60 m, taş 0 → 1 m; hızlandırılmış etiketi | geometri (mekanik testi) |
| Run_3 | 5:54.8 | On paper, a push at the rim of under fifty kilos of force holds nearly three tons in the air. | Canlı terazi: çemberde ≈46 kg-kuvvet ↔ 2,750 kg · 'ideal' | bizim hesap |
| Run_4 | 6:00.7 | That's the bargain: less force, paid for with more distance. | Ana cümle | özet |
| Limit_0 | 6:05.3 | So could one such wheel lift anything in Rome? Look at Trajan's Column, dedicated in the year 113. | Trajan sütunu (bizim sade çizimimiz), insan ölçeği; 'dedicated AD 113' | K12 |
| Limit_1 | 6:12.6 | Its great drums weigh around thirty tons each. The capital on top is a single block of more than fifty. | Tambur '≈ 29–33 t'; başlık '53–56 t' | K8, K11 |
| Limit_2 | 6:19.6 | And that capital had to end up about thirty-four meters above the ground. | Yükseklik çizgisi '≈ 34 m' | K11, K8 |
| Limit_3 | 6:24.0 | A block that heavy is well beyond the twenty to thirty tons Coulton suggested for one such crane. | Terazi: tek çarklı vinç 20–30 t ↔ başlık 53–56 t | K5 s.13 (iki vinç birlikte iki katı: Coulton, çıkrık için), K8, K11 |
| Limit_4 | 6:29.8 | In 1999, the scholar Lynne Lancaster proposed a possible lifting device, partly by calculating what timber and rope could bear. | Sütun yanında kesik çizgili kafes ve ırgatlar; 'Lancaster 1999 · hypothetical' | K9 (yayıncı özeti: kereste, halat, ırgat taşıma hesabı; varsayımsal) |
| Limit_5 | 6:39.3 | It's a hypothetical reconstruction. Nobody has shown exactly how that block went up. | Soru işareti; kesik çizgi | K9 ('hypothetical reconstruction') |
| Known_0 | 6:45.4 | So what do we know? Vitruvius describes frames, pulleys, windlasses, capstans, and treading drums. | Parçalar adlarıyla: 'ancient text' | K1 |
| Known_1 | 6:53.1 | A relief shows a great wheel on a crane. | Bizim çarklı vinç; 'a relief · Tomb of the Haterii'; 'our model, not a copy' | K7 |
| Known_2 | 6:55.8 | Holes in stones show where iron once gripped them. | Delikli bloklar (bizim çizimimiz) | K1, K5 s.7 |
| Known_3 | 6:58.5 | The sizes in our model, the crews, and real lifting power are reconstruction or estimate. | Katman anahtarı: reconstruction / estimate | gösterim kuralı |
| Known_4 | 7:04.9 | And who worked the crane in that carving? The Vatican Museums say slaves. | Alıntı '…a sort of crane … worked by slaves' (Vatican Museums) | K7 |
| Known_5 | 7:09.8 | The scholar Jennifer Trimble notes that several of its workers wear a freed slave's cap: they may have been freed. | Trimble alıntısı: 'several of its workers wear the pileus … may have been freed by will'; 'carved caps are not drawn' notu | K17 (ikincil, doğrudan alıntı) |
| Known_6 | 7:17.1 | And one carving can't speak for every crane. | 'one carving ≠ every crane' | sınır cümlesi |
| Close_0 | 7:20.3 | Now your guess. On this crane, the answer is C: about sixty meters of walking for one meter of stone. | Seçenekler, C işaretli; '≈ 60 m walked → 1 m lifted · ideal geometry' | K5 dipnot 73; hesap |
| Close_1 | 7:27.9 | No engine. Just patience, turned into height. | Yürüyen kişi ve yükselen blok | özet cümlesi |
| Close_2 | 7:32.0 | Would you rather walk inside that wheel, or help guide the stone into place? | İki seçenek: walk in the wheel / help guide the stone | izleyiciye soru |
| Close_3 | 7:36.3 | Next time: a chess-playing machine that fooled Europe. What was inside? | Kendi satranç tahtası ve kapalı dolap çizimi (temsili); 'next video' | köprü; K16 (özet) |
