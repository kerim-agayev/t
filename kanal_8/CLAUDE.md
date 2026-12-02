# Channel 8: history before 1900, "map table" (moving maps + 3D + period art)

Independent channel; do not edit other channel folders. Shared preferences: `../CLAUDE.md` (titles: `video-basligi` skill, 90+). Videos in English, approval-gated steps, API keys only in `../.env`, commit/push only on request. Created 2026-12-02 from the peer analysis in `NIS_ARASTIRMASI.md` and `TARIH_KANALLARI.md` (DFT Tarih and 13 other history channels).

## Language (user, 2026-11-30)
Talk to the user **only in Turkish** (short). Write **everything else in English**: .md files, code and comments, commit messages, memory, agent prompts.

## Scope
- **History before 1900**: ancient civilisations, empires, rulers, wars, sieges, collapses, voyages. Turkic, Ottoman, Persian, Mongol, steppe and Islamic history get the same weight as Rome and Europe (gap found in the research).
- Not here: 1900+ events (channel 7), machines as the main subject (channel 5: trebuchet, Roman crane, Colosseum lifts...), everyday-object origins (channel 6). A machine may appear inside a story, not as the topic.

## STRICT RULES (same as channel 7, user 2026-11-29)
No exceptions. Never hide a check you could not do; tell the user.
1. **Facts.** Every fact, number, date, name, quote (narration, screen, map, title, thumbnail, description) rests on a source you opened and read. `ARASTIRMA.md`: claim, source, level (primary / scholar / secondary / summary), date. Ancient numbers (army sizes, casualties) are often unreliable: give the source's figure, the modern estimate and say they differ. Legends are told as legends. Before approval 1: your own sentence-to-source check plus an independent reviewer subagent; re-check changed sentences.
2. **Narration matches picture.** Every map, border, route, unit count and date on screen matches the sentence and the source. Historical borders are approximate: label `approx.` and cite the map source. Reconstructions (3D buildings, ships, armies) carry a `reconstruction` label and follow published plans/scholarship; unknown details are kept plain, not invented.
3. **Audio.** Transcribe every sentence and compare (names, years, numbers, pronunciation of foreign names). Regenerate bad lines.
4. **Honest delivery.** Never claim a check you did not do; list unchecked items; the user watches the whole video before publishing. Title and thumbnail promise nothing the video lacks.
5. **Subtitles.** Only `altyazi.srt`, never burned in. Keep the bottom 15% free.
6. **Rights, safety, approval.** Known licence for every image, map data, music, sound, font, 3D model (`HAKLAR.md`). Period paintings/manuscripts: public domain in the source country and the photo's licence (museum open-access, Wikimedia Commons PD) both checked. No gore: battles as maps, blocks and models; no dramatised killing, executions or bodies (Pompeii casts only as a respectful still with context). National or religious disputes (Ottoman, Armenian, Greek, Crusades, colonial conquest): neutral wording, state who claims what. No AI notes, no next-video teasers (root rules). Two approval gates; ElevenLabs credit query first. One heavy job at a time on this PC.

## Style: "map table" (user, 2026-12-02: maps + Vox + Blender + Three.js mix; refine with a style frame in video 1)
Each video alternates three layers; change layer every 20-40 s and show moving 3D within the first 20-30 s (channel 7 lesson):
- **Moving map (Three.js):** relief map of the region, camera flies in; armies as coloured blocks/arrows that move along the real route; borders grow and shrink with a date counter. Base data: Natural Earth (public domain). Historical borders: draw from a cited atlas/scholarly map; check the licence of any dataset before use (e.g. historical-basemaps).
- **3D reconstruction (Blender 5.1 on CPU, or Three.js):** walls, castles, ships, camps, cities; always moving (siege towers advance, ships turn, walls crumble, camera orbits). Reuse the Udemy library first (`../.claude/skills/blender-kutuphanesi/`, root "Blender course library"). Not photoreal: clean model look, labelled `reconstruction`.
- **Period-art collage (Vox-like):** public-domain paintings, manuscripts, coins and inscriptions on paper; cut-outs, tape, circles, highlighted lines; quotes match the document. Use `../.claude/skills/still-image-editing/` for moves.
- Colours and type must differ from channel 4 (newspaper), 6 (Vox collage) and 7 (dossier desk); proposal: aged map paper, dark ink, one accent per side in a battle. Decide in video 1.
- Render budget 1-2 h per video, Blender on CPU (root rules). 3D shots short and many rather than few long ones.

## Story spines
**C** collapse (strength -> hidden weakness -> trigger -> fall -> what remained); **A** few beat many (impossible odds -> the one advantage -> how it played out -> the cost); **R** ruler's campaign (who -> each move on the map -> the turning point -> legacy); **M** how it worked (the 3D object explains the event); **K** myth vs evidence (the story everyone knows -> what sources say -> current judgement); **D** day by day (siege or voyage as a clock).

## Per-video steps (no progress without approval)
1. Research -> `NNN-name/ARASTIRMA.md` and `HAKLAR.md`.
2. `../.claude/skills/hikaye-senaryo` (narrator patterns + `video-basligi`): outline, script, narration, style frame and scene stills, thumbnail, title, `PAKET.md`; both reviews. **Approval 1.**
3. Credit query -> audio -> audio check -> draft -> final -> frame and sync checks -> copy to the desktop `videolar/kanal 8/` folder on the home PC only (root rule).

Length: 8-10 min, big wars/empires 10-15 min, never padded. Voice: Daniel `onwK4e9ZLuTAKqWW03F9` (user, 2026-12-02). Channel name: the user decides it; do not propose or ask (user, 2026-12-02).

## First 50 videos (publish order; drafted 2026-12-02)
**No row is verified; titles are drafts scored by `video-basligi` (judgement, 90+ intended) and must be re-scored against each video's research.** Demand evidence is per pattern (peer outliers in `NIS_ARASTIRMASI.md`), not per topic. Check column: **N** army sizes or casualties disputed, **S** national/religious sensitivity, **L** legend vs evidence.

| # | Year | Spine | Title | Map / 3D / collage hook | Check |
|---|---|---|---|---|---|
| 1 | 1453 | D | Constantinople's Walls Stood 1,000 Years. How Did They Fall? | Theodosian walls in 3D, giant bombard, ships dragged overland on the map | N S |
| 2 | c.1177 BC | C | Around 1177 BC, Great Civilizations Collapsed at Once. Why? | Mediterranean map, cities going dark one by one | L |
| 3 | 1532 | A | How Did 168 Spaniards Capture the Inca Emperor? | Cajamarca square in 3D, Andes relief map | N S |
| 4 | 1071 | R | Manzikert 1071: The Day a Roman Emperor Was Taken Prisoner | Anatolia map, Seljuk feigned retreat as moving blocks | N |
| 5 | 49 BC | Z | Why Did Crossing One Small River Start Rome's Civil War? | Rubicon on the map, legions vs Senate chain | |
| 6 | 1812 | C | Napoleon Invaded Russia With a Giant Army. Why Did So Few Return? | shrinking army band on the map (Minard-style) | N |
| 7 | 1206-1279 | R | How Did the Mongols Build the Largest Land Empire Ever? | growing empire map, horse-relay system | N |
| 8 | medieval | M | How Did a Medieval Castle Stop an Entire Army? | castle in 3D layer by layer, siege attempts | |
| 9 | 376-476 | C | Rome Didn't Fall in a Day: How the Western Empire Came Apart | shrinking borders with a date counter | |
| 10 | 218 BC | A | Hannibal Took War Elephants Over the Alps. How? | Alps relief map, route debate | L |
| 11 | 216 BC | A | Cannae: How Hannibal Surrounded a Bigger Roman Army | top-down blocks folding into an encirclement | N |
| 12 | 480 BC | K | Thermopylae: What Really Happened at the Hot Gates? | 3D pass then and now (coastline moved) | N L |
| 13 | 331 BC | A | Gaugamela: How Alexander Broke the Persian Empire's Army | battlefield blocks, gap in the Persian line | N |
| 14 | 612 BC | C | Assyria Ruled the Middle East. Then Nineveh Fell in 612 BC | Nineveh reliefs collage, coalition map | |
| 15 | c.3500 BC | M | Uruk: How Did the First Big City Begin? | city growth in 3D, clay tablets collage | L |
| 16 | c.2560 BC | K | Who Really Built the Great Pyramid, and How Do We Know? | workers' village, ramp theories in 3D | L |
| 17 | 1274 BC | K | Kadesh: The Battle Both Egypt and the Hittites Claimed to Win | chariots on the map, treaty tablet | N |
| 18 | 146 BC | Z | Why Did Rome Destroy Carthage Completely in 146 BC? | three Punic wars as a chain, harbour in 3D | |
| 19 | 73 BC | A | Spartacus: How Did Escaped Gladiators Beat Roman Armies? | Italy route map, Vesuvius escape | N |
| 20 | AD 79 | D | Pompeii, AD 79: What Happened Hour by Hour? | eruption column and town in 3D, Pliny's letter | S |
| 21 | 1066 | D | Hastings 1066: How England Was Lost in a Single Day | Bayeux Tapestry collage, hill in 3D | |
| 22 | 1099 | D | The First Crusade: How Did a Worn-Out Army Take Jerusalem? | route across Anatolia, siege towers in 3D | S N |
| 23 | 1187 | A | Hattin 1187: How Saladin Defeated an Army With Thirst | waterless plateau map, wells controlled | N |
| 24 | 1218 | Z | Otrar, 1218: The Insult That Brought Genghis Khan West | caravan, envoys, Khwarazm map | L |
| 25 | 1260 | A | Ain Jalut 1260: Where the Mongol Advance Was Finally Stopped | Levant map, feigned retreat | N |
| 26 | 1347 | Z | How Did the Black Death Cross Europe So Fast? | spread map by month, ship routes | N |
| 27 | 1402 | R | Ankara 1402: The Day Timur Captured the Ottoman Sultan | two empires collide on the map | N |
| 28 | 1514 | M | Chaldiran 1514: Ottoman Guns Against Safavid Horsemen | wagon fort and cannon line in 3D | S |
| 29 | 1526 | D | Mohács 1526: How Hungary Lost Its King in One Afternoon | marshy field map, battle clock | N |
| 30 | 1683 | D | Vienna 1683: How a Relief Army Broke the Ottoman Siege | siege trenches and mines in 3D | S N |
| 31 | 1571 | M | Lepanto 1571: The Last Great Battle of Rowing Ships? | galleys in 3D, oar decks | N |
| 32 | 1588 | Z | Why Did the Spanish Armada Fail? | crescent formation, fireships, storm route | |
| 33 | 1521 | A | Tenochtitlan: How Did a City Built on a Lake Fall? | lake city in 3D, causeways cut | N S |
| 34 | 1405-1433 | K | China's Treasure Fleet Reached Africa. Then It Was Stopped. Why? | ship size debate in 3D, voyage map | L N |
| 35 | 2nd c. BC- | K | Almost Nobody Traveled the Whole Silk Road. So How Did Silk Move? | relay trade map, caravanserai in 3D | |
| 36 | various | K | Did the Great Wall of China Actually Keep Invaders Out? | wall phases on the map, gates in 3D | L |
| 37 | 552-744 | R | The Göktürks: The First Empire to Call Itself "Türk" | Orkhon inscriptions collage, steppe map | S |
| 38 | 1299-1922 | R | The Ottoman Empire's Rise and Fall on One Moving Map | 600 years of borders with a date counter | S |
| 39 | 670s | K | Greek Fire: The Byzantine Weapon Whose Recipe Was Lost | siphon on a dromon in 3D, sources collage | L |
| 40 | 793 | D | Lindisfarne 793: How Viking Ships Struck Without Warning | longship in 3D, North Sea map | |
| 41 | 1415 | A | Agincourt 1415: How Did an Exhausted English Army Win? | muddy field, longbow ranges | N |
| 42 | 1492 | Z | 1492: The Year Granada Fell and Columbus Sailed West | two maps in one year | S |
| 43 | 1519-1522 | D | Magellan's Fleet Sailed Around the World. Magellan Didn't | route map, ships lost one by one | |
| 44 | 1618 | Z | Three Men Thrown From a Window Sparked a 30-Year War | Prague castle window, war spreads on the map | |
| 45 | 1649 | Z | 1649: How Did England End Up Putting Its King on Trial? | civil war map, trial documents collage | |
| 46 | 1789 | K | The Bastille Held Only Seven Prisoners. Why Storm It? | fortress in 3D, Paris map | |
| 47 | 1805 | M | Trafalgar: Why Nelson Sailed Straight Into the Enemy Line | ships of the line in 3D, two columns | N |
| 48 | 1815 | D | Waterloo: How Napoleon's Last Battle Slipped Away | farmhouses as fortresses, battle clock | |
| 49 | 1781 | Z | Yorktown 1781: How a French Fleet Helped Win American Independence | Chesapeake sea battle, trapped army | |
| 50 | 1854 | Z | The Charge of the Light Brigade: How One Order Went Wrong | valley in 3D, the written order collage | |

Order: 1-8 mix the strongest peer patterns (siege + 3D, collapse, few-beat-many, Turkic ruler, Rome, Napoleon, Mongols, 3D guide); the rest alternates eras and regions. Reorder after 8 videos with YouTube Studio data. Excluded on purpose: 1900+ (channel 7), modern Turkish security events (Anime Tarih's hits; political risk), multi-hour compilations (can come later as merged playlists).
