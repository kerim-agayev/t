# Channel 8: history before 1900, "map table" (moving maps + 3D + period art)

## Visual toolkit: boards + 3D in every video (user, 2026-12-03; mandatory, overrides older single-style notes)
The channel started as whiteboard / darkboard sketch only. Now every video mixes tools: keep the channel's board/sketch look where it explains best (diagrams, numbers, steps), and add **moving 3D** (Blender, Three.js) for the key objects, events and the visual peak, plus other installed skills where they fit (`bang-motion`, `map-animation`, `still-image-editing`, `manim-*`, `earshot`, `hareketli-sahne`). Pick the tool per scene; plan at least one strong 3D moment in the first 30 s. Why: videos with 3D get watched more (user observation; check against Studio retention). Render budget, GPU guard and rights rules still apply.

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
3. Credit query -> audio -> audio check -> draft -> freeze check + `video-pacing-audit` (fix hits) -> final (both again) -> frame and sync checks -> copy to the desktop `videolar/kanal 8/` folder on the home PC only (root rule).

Length: 8-10 min, big wars/empires 10-15 min, never padded. Voice: Daniel `onwK4e9ZLuTAKqWW03F9` (user, 2026-12-02). Channel name: the user decides it; do not propose or ask (user, 2026-12-02).

## Topic list (publish order; drafted 2026-12-02; 50 rows: 40 after the 2026-12-03 cut + 10 new)
**No row is verified; titles are drafts scored by `video-basligi` (judgement, 90+ intended) and must be re-scored against each video's research.** Demand evidence is per pattern (peer outliers in `NIS_ARASTIRMASI.md`), not per topic. Check column: **N** army sizes or casualties disputed, **S** national/religious sensitivity, **L** legend vs evidence.

| # | Year | Spine | Title | Map / 3D / collage hook | Check |
|---|---|---|---|---|---|
| 1 | 1453 | D | Constantinople's Walls Stood 1,000 Years. How Did They Fall? | Theodosian walls in 3D, giant bombard, ships dragged overland on the map | N S |
| 2 | c.1177 BC | C | Around 1177 BC, Great Civilizations Collapsed at Once. Why? | Mediterranean map, cities going dark one by one | L |
| 3 | 1532 | A | How Did 168 Spaniards Capture the Inca Emperor? | Cajamarca square in 3D, Andes relief map | N S |
| 4 | 1071 | R | Manzikert 1071: The Day a Roman Emperor Was Taken Prisoner | Anatolia map, Seljuk feigned retreat as moving blocks | N |
| 6 | 1812 | C | Napoleon Invaded Russia With a Giant Army. Why Did So Few Return? | shrinking army band on the map (Minard-style) | N |
| 7 | 1206-1279 | R | How Did the Mongols Build the Largest Land Empire Ever? | growing empire map, horse-relay system | N |
| 8 | medieval | M | How Did a Medieval Castle Stop an Entire Army? | castle in 3D layer by layer, siege attempts | |
| 9 | 376-476 | C | Rome Didn't Fall in a Day: How the Western Empire Came Apart | shrinking borders with a date counter | |
| 10 | 218 BC | A | Hannibal Took War Elephants Over the Alps. How? | Alps relief map, route debate | L |
| 11 | 216 BC | A | Cannae: How Hannibal Surrounded a Bigger Roman Army | top-down blocks folding into an encirclement | N |
| 12 | 480 BC | K | Thermopylae: What Really Happened at the Hot Gates? | 3D pass then and now (coastline moved) | N L |
| 13 | 331 BC | A | Gaugamela: How Alexander Broke the Persian Empire's Army | battlefield blocks, gap in the Persian line | N |
| 16 | c.2560 BC | K | Who Really Built the Great Pyramid, and How Do We Know? | workers' village, ramp theories in 3D | L |
| 17 | 1274 BC | K | Kadesh: The Battle Both Egypt and the Hittites Claimed to Win | chariots on the map, treaty tablet | N |
| 18 | 146 BC | Z | Why Did Rome Destroy Carthage Completely in 146 BC? | three Punic wars as a chain, harbour in 3D | |
| 19 | 73 BC | A | Spartacus: How Did Escaped Gladiators Beat Roman Armies? | Italy route map, Vesuvius escape | N |
| 20 | AD 79 | D | Pompeii, AD 79: What Happened Hour by Hour? | eruption column and town in 3D, Pliny's letter | S |
| 21 | 1066 | D | Hastings 1066: How England Was Lost in a Single Day | Bayeux Tapestry collage, hill in 3D | |
| 23 | 1187 | A | Hattin 1187: How Saladin Defeated an Army With Thirst | waterless plateau map, wells controlled | N |
| 25 | 1260 | A | Ain Jalut 1260: Where the Mongol Advance Was Finally Stopped | Levant map, feigned retreat | N |
| 26 | 1347 | Z | How Did the Black Death Cross Europe So Fast? | spread map by month, ship routes | N |
| 27 | 1402 | R | Ankara 1402: The Day Timur Captured the Ottoman Sultan | two empires collide on the map | N |
| 30 | 1683 | D | Vienna 1683: How a Relief Army Broke the Ottoman Siege | siege trenches and mines in 3D | S N |
| 31 | 1571 | M | Lepanto 1571: The Last Great Battle of Rowing Ships? | galleys in 3D, oar decks | N |
| 32 | 1588 | Z | Why Did the Spanish Armada Fail? | crescent formation, fireships, storm route | |
| 33 | 1521 | A | Tenochtitlan: How Did a City Built on a Lake Fall? | lake city in 3D, causeways cut | N S |
| 34 | 1405-1433 | K | China's Treasure Fleet Reached Africa. Then It Was Stopped. Why? | ship size debate in 3D, voyage map | L N |
| 35 | 2nd c. BC- | K | Almost Nobody Traveled the Whole Silk Road. So How Did Silk Move? | relay trade map, caravanserai in 3D | |
| 36 | various | K | Did the Great Wall of China Actually Keep Invaders Out? | wall phases on the map, gates in 3D | L |
| 38 | 1299-1922 | R | The Ottoman Empire's Rise and Fall on One Moving Map | 600 years of borders with a date counter | S |
| 39 | 670s | K | Greek Fire: The Byzantine Weapon Whose Recipe Was Lost | siphon on a dromon in 3D, sources collage | L |
| 40 | 793 | D | Lindisfarne 793: How Viking Ships Struck Without Warning | longship in 3D, North Sea map | |
| 41 | 1415 | A | Agincourt 1415: How Did an Exhausted English Army Win? | muddy field, longbow ranges | N |
| 43 | 1519-1522 | D | Magellan's Fleet Sailed Around the World. Magellan Didn't | route map, ships lost one by one | |
| 44 | 1618 | Z | Three Men Thrown From a Window Sparked a 30-Year War | Prague castle window, war spreads on the map | |
| 46 | 1789 | K | The Bastille Held Only Seven Prisoners. Why Storm It? | fortress in 3D, Paris map | |
| 47 | 1805 | M | Trafalgar: Why Nelson Sailed Straight Into the Enemy Line | ships of the line in 3D, two columns | N |
| 48 | 1815 | D | Waterloo: How Napoleon's Last Battle Slipped Away | farmhouses as fortresses, battle clock | |
| 49 | 1781 | Z | Yorktown 1781: How a French Fleet Helped Win American Independence | Chesapeake sea battle, trapped army | |
| 50 | 1854 | Z | The Charge of the Light Brigade: How One Order Went Wrong | valley in 3D, the written order collage | |
| 51 | c.9500 BC | K | Göbekli Tepe Is 11,000 Years Old. Who Built It Before Farming? | 3D T-pillar enclosures rise from the hill, carved animals, deliberate backfill debate (score 93) | L |
| 52 | c.1250-1600 | K | Did Easter Island's Giant Statues Really Walk? | 3D moai rocks forward on ropes in the opening shot; road moai on the island map (93) | L |
| 53 | c.2500 BC | K | Stonehenge's 6-Ton Altar Stone Came From Scotland. How? | 750 km route drawn on the map (sea vs land), 3D stone hauled to the circle (93) | L |
| 54 | various | M | Derinkuyu: A City Dug 85 Meters Under Turkey. Who Hid There? | 3D cutaway descending level by level, rolling stone doors, air shafts (91) | N L |
| 55 | 1628 | M | Why Did Sweden's Huge New Warship Sink After 1,300 Meters? | 3D Vasa heels and sinks in the harbour; 30-men stability test replayed (91) | |
| 56 | 210 BC | K | Why Has No One Opened China's First Emperor's Tomb? | 3D mound cutaway, terracotta rows, mercury-rivers account vs soil readings (92) | L |
| 57 | c.3000 BC-AD 500 | K | Nine Cities Stacked in One Hill: Which Was Homer's Troy? | 3D Hisarlık mound sliced into layers I-IX, Schliemann's trench cutting through (92) | L |
| 58 | 1883 | D | The Krakatoa Blast Was Heard 4,800 km Away. How Loud Was It? | 3D eruption, pressure-wave ring circling the globe on barographs (91) | N |
| 59 | 532-1453 | M | Hagia Sophia's Dome Collapsed in 558. How Has It Stood Since? | 3D dome falls and is rebuilt higher, buttresses and minarets added (91) | S |
| 60 | 1274-1281 | K | Did a Typhoon Really Save Japan From the Mongols? | fleet crosses on the map, storm hits at Takashima, 3D wrecks on the seabed (90) | N L |

Rows #51-60 added 2026-12-03 (score >= 90 on the shared rubric, core fact checked by web search; demand = judgement from wide press/peer coverage, not measured). Titles scored with `video-basligi` (90+); re-score after each video's research.

Sources for new rows (first check only; open primary sources in research):
- #51: https://www.worldhistory.org/article/1580/lost-civilisations-of-anatolia-gobekli-tepe/ ; https://penn.museum/sites/expedition/?p=25638 (PPNA, c.9500-9000 BC first enclosures, hunter-gatherer builders)
- #52: https://www.sciencedaily.com/releases/2025/10/251008030938.htm ; https://experts.arizona.edu/en/publications/the-walking-moai-hypothesis-archaeological-evidence-experimental-/ (Lipo & Hunt, J. Archaeol. Sci. 2025; hypothesis, critics exist)
- #53: https://www.ucl.ac.uk/news/2024/aug/stonehenge-altar-stone-came-scotland-not-wales (Nature 2024, Orcadian Basin, ~750 km, ~6 t; boat transport is a hypothesis)
- #54: https://www.history.com/articles/derinkuyu-turkey-underground-city (~85 m; level count 8 vs 18 and capacity 20,000 vs 3,500 disputed; age disputed)
- #55: https://www.vasamuseet.se/en/vasa-history/disaster ; https://www.britannica.com/topic/Vasa-warship (10 Aug 1628, ~1,300 m, stability test, ~30 dead)
- #56: https://www.chemistryworld.com/features/flowing-rivers-of-mercury/8122.article ; https://pmc.ncbi.nlm.nih.gov/articles/PMC7319949 (soil mercury anomaly; Sima Qian ~100 years later; tomb unopened)
- #57: https://www.britannica.com/summary/Troy-ancient-city-Turkey ; https://www.worldhistory.org/article/2196/discovery-of-troy/ (nine layers, Schliemann's trench, Troy II misidentified; UNESCO 1998)
- #58: https://nautil.us/the-sound-so-loud-that-it-circled-the-earth-four-times-235101/ (heard on Rodrigues ~4,800 km; barographs recorded the wave several times; dB figures are estimates)
- #59: https://projects.mcah.columbia.edu/medieval-architecture/htm/or/ma_or_gloss_collapse.htm ; https://www.worldhistory.org/Hagia_Sophia/ (completed 537, dome fell 7 May 558, Isidore the Younger raised it; quake dates vary)
- #60: https://muse.jhu.edu/book/38210 (Sasaki, Takashima wrecks: not all poorly built); https://archaeology.org/?p=62397 (shipwreck finds; storm and ship-quality causes debated)

Researched but dropped (< 90): Great Siege of Malta 1565 (86; numbers 22,000-48,000 disputed), Colossus of Rhodes (89; little known, location unknown), Alesia double walls (90 tie, left out: Rome already heavy; can replace a row later).

Removed 2026-12-03 (scored < 80, same rubric as below; do not re-propose): #5 Why Did Crossing One Small River Start Rome's Civil War? (77), #14 Assyria Ruled the Middle East. Then Nineveh Fell in 612 BC (76), #15 Uruk: How Did the First Big City Begin? (72), #22 The First Crusade: How Did a Worn-Out Army Take Jerusalem? (78), #24 Otrar, 1218: The Insult That Brought Genghis Khan West (77), #28 Chaldiran 1514: Ottoman Guns Against Safavid Horsemen (78), #29 Mohács 1526: How Hungary Lost Its King in One Afternoon (78), #37 The Göktürks: The First Empire to Call Itself "Türk" (77), #42 1492: The Year Granada Fell and Columbus Sailed West (78), #45 1649: How Did England End Up Putting Its King on Trial? (74). Kept rows were all scored 80+ (judgement, no research).

## Production order (2026-12-03, by potential; re-ranked 2026-12-03 with rows #51-60)
**This is the order to produce next** (table numbers above stay unchanged). Made so far: `001-puppetry`, `002-rosetta-stone` (not table rows), so all 50 remaining rows are unmade. Shared rubric (all channels, judgement; rows #51-60 also had a quick web fact check): visual potential 35 (shown in motion, moving 3D by 20-30 s), hook and early payoff 25 (striking 0-5 s, payoff by 45-60 s; `izleyici-tutma`), surprising verifiable facts 20, demand 20 (search interest, suggested-video neighbours, evergreen); gate = feasible in style/tools within the 1-2 h render budget and no rights problem (all 15 pass). Re-score against each video's research.

| Rank | # | Title | Score | Visual hook |
|---|---|---|---|---|
| 1 | 1 | Constantinople's Walls Stood 1,000 Years. How Did They Fall? | 94 | 3D triple Theodosian walls opening shot, bombard fires, ships dragged overland on the map |
| 2 | 20 | Pompeii, AD 79: What Happened Hour by Hour? | 94 | 3D eruption column rising over the town, hour clock; Pliny's letter as payoff |
| 3 | 51 | Göbekli Tepe Is 11,000 Years Old. Who Built It Before Farming? | 93 | 3D T-pillar enclosures rise from the hill, carved animals, backfill debate |
| 4 | 16 | Who Really Built the Great Pyramid, and How Do We Know? | 93 | pyramid rising block by block in 3D, ramp theories compared; workers' village and Merer papyrus |
| 5 | 53 | Stonehenge's 6-Ton Altar Stone Came From Scotland. How? | 93 | 750 km route on the map, 3D stone hauled into the circle |
| 6 | 52 | Did Easter Island's Giant Statues Really Walk? | 93 | 3D moai rocks forward on ropes in the opening shot |
| 7 | 57 | Nine Cities Stacked in One Hill: Which Was Homer's Troy? | 92 | 3D mound sliced into layers I-IX, Schliemann's trench |
| 8 | 56 | Why Has No One Opened China's First Emperor's Tomb? | 92 | 3D mound cutaway, terracotta rows, mercury account vs soil readings |
| 9 | 54 | Derinkuyu: A City Dug 85 Meters Under Turkey. Who Hid There? | 91 | 3D cutaway descending level by level, rolling stone doors |
| 10 | 33 | Tenochtitlan: How Did a City Built on a Lake Fall? | 91 | lake city in 3D, causeways cut one by one |
| 11 | 55 | Why Did Sweden's Huge New Warship Sink After 1,300 Meters? | 91 | 3D Vasa heels and sinks; 30-men stability test replayed |
| 12 | 59 | Hagia Sophia's Dome Collapsed in 558. How Has It Stood Since? | 91 | 3D dome falls and is rebuilt higher, buttresses and minarets |
| 13 | 12 | Thermopylae: What Really Happened at the Hot Gates? | 91 | 3D pass morphs from 480 BC coastline to today's plain |
| 14 | 58 | The Krakatoa Blast Was Heard 4,800 km Away. How Loud Was It? | 91 | 3D eruption, pressure-wave ring circling the globe |
| 15 | 6 | Napoleon Invaded Russia With a Giant Army. Why Did So Few Return? | 90 | Minard-style army band shrinking on a moving map |

Remaining unmade topics keep their table order after these 15 (#60 at 90 and old #34 at 89 come next). Ties broken by region/era spread.

Order: 1-8 mix the strongest peer patterns (siege + 3D, collapse, few-beat-many, Turkic ruler, Rome, Napoleon, Mongols, 3D guide); the rest alternates eras and regions. Reorder after 8 videos with YouTube Studio data. Excluded on purpose: 1900+ (channel 7), modern Turkish security events (Anime Tarih's hits; political risk), multi-hour compilations (can come later as merged playlists).

## Audience retention (user, 2026-12-03; all channels, mandatory)
Every new script must follow `.claude/skills/izleyici-tutma/SKILL.md`: read it before writing the hook and first 2 minutes, and check the script against its rules before approval. Measured on our channel: about half the viewers leave in 0:15-0:50 when the hook is followed by background or chronology. Striking moving visual in 0-5 s, question and stakes by 30 s, first real payoff (answer, reveal or viewer quiz) by 45-60 s, a visual event every 45-60 s. After a video is 7+ days public, measure it with `analiz/youtube_stats.py` and update the skill.
