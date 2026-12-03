# Channel 7: major political and shocking events, 1900-2026 ("dossier desk")

## Visual toolkit: boards + 3D in every video (user, 2026-12-03; mandatory, overrides older single-style notes)
The channel started as whiteboard / darkboard sketch only. Now every video mixes tools: keep the channel's board/sketch look where it explains best (diagrams, numbers, steps), and add **moving 3D** (Blender, Three.js) for the key objects, events and the visual peak, plus other installed skills where they fit (`bang-motion`, `map-animation`, `still-image-editing`, `manim-*`, `earshot`, `hareketli-sahne`). Pick the tool per scene; plan at least one strong 3D moment in the first 30 s. Why: videos with 3D get watched more (user observation; check against Studio retention). Render budget, GPU guard and rights rules still apply.

Independent channel; do not edit other channel folders. Shared preferences: `../CLAUDE.md`. Videos in English, approval-gated steps, API keys only in `../.env`, commit/push only on request.

## Language (user, 2026-11-30)
Talk to the user **only in Turkish** (short). Write **everything else in English** to save tokens: .md files (CLAUDE.md, DEVAM.md, research, script, package notes), code and comments, commit messages, memory, agent prompts. Translate an older Turkish file only when rewriting it anyway. Overrides older notes.

## STRICT RULES (user, 2026-11-29)
No exceptions; they override older notes. Never hide a check you could not do; tell the user. Never skip accuracy or sync checks to save tokens.

1. **Facts.** Every fact, number, date, name, quote (narration, on-screen text, graphics, title, thumbnail, description, pinned comment) rests on a source you opened and read. Look for the primary source and for criticism. `ARASTIRMA.md`: claim, source, level (primary / author / secondary / summary), date. Memory, search snippets, topic list and old notes are not verification. Unverified items stay out or are stated as unknown / disputed. No invented numbers, quotes, events, dialogue. State the limits of data and models. Before approval 1: your own sentence-to-source comparison plus an independent reviewer subagent that does not see your results; confirm findings in the source text and re-check changed sentences. Re-check current data on publish day.
2. **Narration matches picture.** Each sentence shows what is being said; numbers, names, directions, colours, counts and order match across audio, screen and source. Pictures claim nothing the source does not support; illustrations and reconstructions are labelled. Scene table lists screen and source per sentence. Look at every sentence frame before approval and again in the final video, plus moving frames at transitions and a transcription sync check. Text change => redo audio, timeline, picture, `altyazi.srt`, chapters.
3. **Audio.** Transcribe every sentence and compare (numbers, years, names, language drift, missing/extra words). Regenerate bad ones.
4. **Honest delivery.** Never claim a check you did not do. You cannot listen or watch in real time: say so and list unchecked items; the user watches the whole video before publishing. Title, thumbnail and description promise nothing the video lacks. Report errors found after publishing with a proposed fix.
5. **Subtitles.** Never burn subtitles into long videos; only `altyazi.srt`. Keep the bottom 15% free of important content.
6. **Rights, safety, approval.** Known licence for every image, music, sound, font, 3D model; attribution in `PAKET.md`; if unclear, do not use. No faked photos or documents. No unverified accusations; no health, investment or legal advice. Publish checklist includes checking YouTube's altered/synthetic content rule that day. Two approval gates: no ElevenLabs audio and no video without approval; query credit first. Video files go to GitHub only on explicit request. One heavy job at a time on this PC; do not touch other sessions' processes or folders.
- No production notes in narration, on-screen text, subtitles or thumbnail ("made with AI/Claude"), and do not suggest them. See the last section (no teasers, no AI notes).

## Sensitive events (channel 7, on top of the strict rules)
- No bodies, wounded, executions, falling people, or dramatised moment of impact or shooting (real images, drawings or 3D). Casualties as plain numbers and maps.
- No victim, body, organisation emblem or glorified leader on thumbnails. No mocking or exploitative effects or titles.
- Conspiracy claims: official report + later review + serious criticism; separate what evidence shows, does not show, and what is unknown. Never stage a claim as if it happened.
- Disputed politics: say who calls it what; statements about living people only if backed by a court ruling or primary record.
- Real images: record each file in `HAKLAR.md` (URL, owner, licence, date read). Public domain or open licence only. No unlicensed Zapruder film or agency/network footage. Never generate or alter photo content (cropping and obvious collage are fine).
- 3D scenes look clearly like **models** (not photoreal) and carry a `reconstruction` label.

## Style (user chose A, "dossier desk", 2026-11-30)
- **Board:** hand-drawn sketches on black and white boards (idea, chain, timeline, who is where).
- **Collage:** real photos and documents drop onto the desk; crop, tape, circle, underline. Quotes match the document.
- **"How it happened" scenes:** model or map, using **Three.js and Blender** (user).
  - Three.js: maps, camera moves, diagrams, labelled motion (fast to iterate).
  - Blender 5.1 (work PC): model shots needing materials, light, physics. Skill: `../.claude/skills/blender-kutuphanesi/`. Save the `.blend` before running code in an open Blender.
- Colours and type must differ from channel 4 (newspaper) and 6 (Vox collage); submit a style frame in video 1.
- **3D must move (user, 2026-12-01, after video 1):** static 3D shots were the thing they disliked. Every 3D shot needs real subject motion (not just a slow zoom on a still render) plus camera movement, with visible change every few seconds. Animate in Blender (rendered sequences) or Three.js.
- **Experiment: 3D early and alternating (user, 2026-12-02, hypothesis, not measured):** in video 3 the first Blender model appeared at 1:04 (a Three.js relief map at 0:26), and viewers may have left before it. From video 4 on, show a moving 3D model within the first 20-30 s and alternate 3D / documents / boards / 3D through the whole video. After 7 days compare the retention curve against `zaman.json` with `analiz/youtube_stats.py --retention <videoId> --timeline <klasör>/zaman.json`.
- Render: frame capture is CPU-bound; render scenes 3 in parallel (example `../kanal_5/araclar/paralel.sh`).

## Per-video steps (no progress without approval)
1. Research -> `NNN-name/ARASTIRMA.md` and `HAKLAR.md` (if too few cleared images, say so, postpone or draw).
2. `../.claude/skills/hikaye-senaryo`: outline, script, narration, scene stills, thumbnail, title, `PAKET.md`; both reviews. **Approval 1.**
3. Credit query -> audio -> audio check -> draft -> freeze check + `video-pacing-audit` (fix hits) -> final (both again) -> frame and sync checks.

Length: 8-10 min when the topic supports it, some videos 10-15 min, never padded (root `CLAUDE.md`, "Video length"). Voice and channel name not chosen; ask in video 1. Research: `NIS_ARASTIRMASI.md` (Turkish; its 8 candidates are outdated).

Story spines: **M** how it worked (mechanism -> weak point -> outcome); **D** hour by hour (decisions, who knew what); **K** case file (claim -> evidence -> gap -> current judgement); **Z** chain (small step -> "so / but" -> big result).

## Video topics (50 rows: 29 after 2026-12-03 cut + 21 added 2026-12-03; publish order; picked 2026-11-30; user started #1)
**No row is verified; titles are drafts.** Demand not measured per topic. Verify every claim in a title against a primary source; change the title if it fails.
Risk: **H** sensitive (loss of life), **K** conspiracy load, **S** live political dispute, **G** image rights may be hard (guess).

| # | Year | Spine | Title | 3D scene | Risk |
|---|---|---|---|---|---|
| 1 | 1989 | M | How the Berlin Wall Worked, and How It Opened | border strip cutaway (Blender) | H |
| 2 | 1962 | D | Cuban Missile Crisis: 13 Days. How Close Was Nuclear War? | Cuba and blockade map (Three) |  |
| 3 | 1986 | M | What Went Wrong Inside Chernobyl's Reactor in 1986? | reactor cutaway (Blender) | H |
| 4 | 1914 | Z | Sarajevo 1914: Did a Wrong Turn Make the Assassination Possible? | route model (Three) | H |
| 5 | 1912 | M | Why Couldn't the Titanic Stay Afloat? | watertight compartments (Blender) | H |
| 6 | 1963 | K | JFK in Dallas, 1963: What the Evidence Shows and What It Doesn't | Dealey Plaza model, restrained (Blender) | H K G |
| 7 | 1969 | M | 1969: How Did Astronauts Reach the Moon and Get Back Alive? | mission trajectory (Three) | K |
| 8 | 2001 | M | Why Did the Twin Towers Fall? | structural cutaway (Blender) | H K G |
| 10 | 1941 | D | Pearl Harbor, 1941: There Were Warnings. Why Were They Missed? | island map, radar (Three) | H |
| 11 | 1944 | M | Fooling an Army: The Deception Behind D-Day, 1944 | deception plan map (Three) | H |
| 12 | 1940 | M | 1940: How Did a Trapped Army Escape From Dunkirk? | harbour and beach model (Blender) | H |
| 13 | 1948 | M | Berlin Airlift, 1948: How Do You Feed a City From the Sky? | air corridors (Three) |  |
| 16 | 1918 | M | How Did the 1918 Flu Cross the World? | spread map (Three) | H |
| 19 | 1942 | M | Why Did the Manhattan Project Need a Secret Network of Cities? | site map (Three) | H |
| 20 | 1943 | M | How Did Codebreakers Read the Enigma Machine's Messages? | rotor mechanism (Blender) |  |
| 21 | 1945 | D | Hiroshima: How Was the Decision Made? | decision chain, map; no blast dramatisation (**Blender**, user 2026-12-01; **very important video, 10-15 min, spectacular 3D**) | H S |
| 24 | 1950 | Z | Why Is Korea Still Divided? | front line map (Three) | H S |
| 27 | 1957 | M | Sputnik: Why Did One Small Satellite Cause Alarm? | satellite and orbit (Blender) |  |
| 28 | 1961 | M | Gagarin, 1961: How Did the Vostok Capsule Get Him to Space? | capsule cutaway (Blender) |  |
| 32 | 1970 | M | Apollo 13: How Do You Fix a Spacecraft in Flight? | module cutaway (Blender) |  |
| 35 | 1975 | D | The Last Flights Out of Saigon, 1975: Hour by Hour | evacuation model (Blender) | H G |
| 39 | 1983 | K | 1983: The Night a False Alarm Could Have Started a War | early warning system (Three) |  |
| 40 | 1986 | M | Challenger: Why Did a Small Seal Matter? | seal and joint cutaway (Blender) | H |
| 43 | 1991 | Z | 1991: How Did the Soviet Union Disappear From the Map? | republics breaking away map (Three) | S |
| 45 | 2000 | M | What Happened Aboard the Submarine Kursk in 2000? | submarine cutaway (Blender) | H G |
| 46 | 2003 | K | Iraq 2003: Where Did the Intelligence Fail? | claim and evidence file (Three) | H S |
| 48 | 2011 | M | Fukushima: How Did a Wave Defeat a Power Plant? | plant cutaway (Blender) | H G |
| 49 | 2011 | D | Inside the 2011 bin Laden Raid: What the Documents Show and Don't | compound model (Blender) | H S G |
| 50 | 2014 | K | Flight MH370 Vanished in 2014. What Do the Clues Tell Us? | satellite signal arcs (Three) | H K |
| 51 | 1961 | M | Tsar Bomba: The Biggest Bomb Ever Was Built at Half Power | scale model: fireball and cloud vs cities and Everest, half-yield design (Three/Blender) |  |
| 52 | 1962 | M | Alcatraz, 1962: Three Men Vanished. How Did They Get Out? | cell block cutaway, vent, utility corridor, roof, raft route across the bay (Blender) | K |
| 53 | 2009 | D | Both Engines Failed Over New York. How Did Everyone Survive? | A320 glide path over the city to the Hudson, ditching model (Three/Blender) |  |
| 54 | 2018 | M | 13 Trapped in a Flooded Cave: How Did Divers Get Them Out? | cave cutaway with flooded sumps, divers moving the boys out (Blender) | H |
| 55 | 1974 | M | How the CIA Grabbed a Sunken Soviet Sub From 3 Miles Down | Glomar Explorer, pipe string and claw lifting the hull (Blender) | H |
| 56 | 1983 | Z | A Unit Mix-Up Left a Boeing 767 Out of Fuel Mid-Flight | fuel math pounds vs kg, 767 gliding to a former airbase (Three) |  |
| 57 | 1944 | M | The Great Escape: How 76 Men Tunneled Out of a Nazi Camp | tunnel Harry cutaway, trolleys, air pump, exit short of the trees (Blender) | H |
| 58 | 1943 | M | The WWII Bomb That Bounced Across Water to Break a Dam | spinning Upkeep mine skipping to the dam wall, sinking, exploding at depth (Blender) | H |
| 59 | 1979 | M | Two Families Built a Balloon to Fly Over the Iron Curtain | homemade balloon inflating, night flight across the border strip (Blender) |  |
| 60 | 2010 | M | 33 Miners, 700 m Down, 69 Days: How Did They Get Out? | mine cutaway, probe drill finds them, Fenix capsule rising up the shaft (Blender) |  |
| 61 | 1971 | K | D.B. Cooper Jumped From a Jet With $200,000. Then What? | 727 rear stairs lowered in flight, Cooper vane, money-find map (Three) | K |
| 62 | 2003 | M | How a Piece of Foam Broke Space Shuttle Columbia's Wing | foam strike on wing panel, 2003 foam-cannon test, heat entering on re-entry (no breakup) (Blender) | H |
| 63 | 1961 | M | The Day One Switch Stopped an H-Bomb Over North Carolina | bomb falling on parachute, safety switches closing one by one (Blender) | H |
| 64 | 1945 | M | Trinity, 1945: How Did the First Atomic Bomb Work? | implosion model: lenses squeezing the core, desert test tower (no casualties shown) (Blender) | H S |
| 65 | 1980 | M | Why Mount St. Helens Blew Out Sideways in 1980 | growing bulge, flank landslide, lateral blast fan across the forest (Blender) | H |
| 66 | 1919 | M | A Wave of Molasses Swept Through Boston in 1919. How? | tank cutaway, crack at the base, molasses gravity current through streets (Blender) | H |
| 67 | 2021 | M | How Do You Free a 400 m Ship Stuck Across the Suez Canal? | ship wedged bank to bank, dredger and tugs, spring tide refloat (Three/Blender) |  |
| 68 | 1937 | K | Why Did the Hindenburg Burn So Fast? What the Evidence Shows | airship cutaway, gas cells, fire spreading; theories compared (no people) (Blender) | H |
| 69 | 1955 | M | The Berlin Spy Tunnel the Soviets Knew About Before It Was Dug | tunnel under the border, tap chamber on Soviet cables, "discovery" (Blender) |  |
| 70 | 1941 | Z | One Torpedo Hit a Rudder and Doomed the Battleship Bismarck | Swordfish attack, jammed rudder, ship circling as the fleet closes (Blender) | H |
| 71 | 1944 | M | The Allies Towed Two Harbours Across the Channel for D-Day | caissons towed and sunk, floating roadways, storm wrecks Mulberry A (Blender) | H |

Rows #51-71 added 2026-12-03 (score >= 90 on the shared rubric, quick-researched; judgement, not measured demand). Core fact of each checked in one or two sources (below); full verification per video as usual. #53, #54, #67 are after 2014 or near it but not political disputes, so the exclusion note below does not apply. Titles scored with `video-basligi` (all 90+); re-score against the video's research before approval.

Sources for new rows:
- #51: https://www.smithsonianmag.com/smart-news/russia-declassifies-video-1961-largest-hydrogen-bomb-ever-detonated-180975669/ , https://www.thebarentsobserver.com/security/rosatom-releases-previously-classified-documentary-video-of-tsar-bomba-nuke-test/162385 (cloud height figures differ)
- #52: https://www.fbi.gov/history/famous-cases/alcatraz-escape (403 to fetch; read in a browser), https://www.history.com/articles/escape-from-alcatraz-june-11-1962 (head materials differ by source; fate unknown)
- #53: https://www.ntsb.gov/investigations/pages/DCA09MA026.aspx , https://www.faa.gov/lessonslearned/transportairplane/accidents/N160US
- #54: https://www.nationalgeographic.com/adventure/article/thai-rescue-cave-divers , https://bbc.in/2zwNUJD (distance figures differ)
- #55: https://nsarchive2.gwu.edu/nukevault/ebb305/index.htm , https://www.cia.gov/resources/csi/static/The-Glomar-Explorer.pdf (only part of the hull was raised; depth ~16,500 ft per press report)
- #56: https://www.faa.gov/sites/faa.gov/files/2024-12/AirCanada143_C-GAUN.pdf (Board of Inquiry), https://www.cbc.ca/archives/when-a-metric-mix-up-led-to-the-gimli-glider-emergency-1.4754039 (conversion figures differ in secondary sources)
- #57: https://www.pbs.org/wgbh/nova/greatescape/harry.html , https://www.nationalarchives.gov.uk/explore-the-collection/stories/roger-bushell-and-the-great-escape/
- #58: https://www.eng.cam.ac.uk/node/4584 , https://www.rafmuseum.org.uk/documents/podcasts/transcripts/the_dams_raid.pdf
- #59: https://www.bundesarchiv.de/themen-entdecken/online-entdecken/themenbeitraege/spektakulaere-fluchtversuche/ , https://content.time.com/time/subscriber/article/0,33009,947451,00.html
- #60: https://www.britannica.com/event/Chile-mine-rescue-of-2010 , https://www.nasa.gov/history/history-publications-and-resources/oral-histories/chilean-miners-rescue
- #61: https://www.history.com/articles/who-was-d-b-cooper , https://www.historylink.org/file/23059 (find the FBI case page for research)
- #62: https://www.nasa.gov/wp-content/uploads/static/history/columbia/reports/CAIBreportv1.pdf , https://spaceflightnow.com/shuttle/sts107/030707impacttest
- #63: https://nsarchive.gwu.edu/nukevault/ebb475 (1969 Sandia/Parker Jones memo), https://prologue.blogs.archives.gov/2021/01/22/brush-with-catastrophe-the-day-the-u-s-almost-nuked-itself
- #64: https://www.lanl.gov/media/publications/national-security-science/0720-the-trinity-test , https://www.osti.gov/opennet/manhattan-project-history/Events/1945/trinity.htm (yield estimates 20-25 kt differ)
- #65: https://pubs.usgs.gov/gip/msh/lateral.html , https://usgs.gov/volcanoes/mount-st-helens/1980-cataclysmic-eruption
- #66: https://www.aps.org/apsnews/2017/01/this-month-in-physics-history , https://britannica.com/topic/Great-Molasses-Flood (wave height estimates differ)
- #67: https://www.asce.org/publications-and-news/civil-engineering-source/civil-engineering-magazine/article/2021/05/removing-the-ever-given-from-the-suez-canal-is-just-the-beginning , https://www.npr.org/2021/03/29/982174644/ever-given-partially-afloat-as-salvage-teams-race-to-reopen-suez-canal (do not use the unsourced "$9.6 bn a day")
- #68: https://www.smithsonianmag.com/science-nature/what-really-sparked-the-hindenburg-disaster-85867521/ , https://edu.rsc.org/feature/what-ignited-the-hindenburg/2000137.article (cause disputed: say so)
- #69: https://www.cia.gov/stories/story/berlin-tunnel-americas-ear-behind-the-iron-curtain , https://www.cia.gov/resources/csi/static/BetrayalinBerlin.pdf
- #70: https://history.navy.mil/research/library/online-reading-room/title-list-alphabetically/s/sinking-of-the-bismarck/the-cruise-of-the-bismarck.html , https://www.royalnavy.mod.uk/news/2021/may/26/20210526-bismarck-hit
- #71: https://www.iwm.org.uk/history/second-world-war/d-day/how-the-mulberry-harbours-kept-d-day-afloat , https://www.ice.org.uk/what-is-civil-engineering/infrastructure-projects/mulberry-harbours
Considered and dropped (< 90): Tunnel 57 (89), Mathias Rust's Red Square flight (89), Palomares lost H-bomb (89), Halifax explosion (89), Midway "AF is short of water" (88), Entebbe (88), Lusitania (86, cause disputed), Checkpoint Charlie tanks (86).

Removed 2026-12-03 (scored < 80; do not re-propose): #9 Watergate 1972 taped door (78), #14 First powered airplane 1903 (78), #15 Russian Revolution (72), #17 1929 stock market crash (76), #18 Germany 1933 democracy to dictatorship (78), #22 India's Partition 1947 (78), #23 China's Civil War 1949 (70), #25 Iran 1953 declassified files (70), #26 Suez Crisis 1956 (75), #29 Bay of Pigs 1961 (76), #30 Vietnam 1965 escalation (74), #31 Prague 1968 (70), #33 1973 oil shock (72), #34 Chile 1973 (68), #36 Shah of Iran 1979 (72), #37 Soviet entry into Afghanistan 1979 (73), #38 Solidarity 1980 (70), #41 Tiananmen 1989 (72), #42 End of apartheid (68), #44 Rwanda 1994 (66), #47 2008 home loans crisis (77). Kept unmade rows scored 80-95 (e.g. #6 82, #12 82, #16 81, #19 83, #24 82, #28 81, #35 80, #43 80, #45 83, #49 81); #5 Titanic in production.

Order (original 50-row list): the first 8 favour topics that looked strong in the demand sample and strong visual mechanisms (not measured); heavy files (JFK #6, 9/11 #8) come once the pipeline works. The rest is roughly chronological. Reorder after 8 videos using YouTube Studio data.
Deliberately excluded (proposal): ongoing wars and fresh 2015-2026 political events (unsettled sources, ad and side-taking risk), so the list ends in 2014; add if the user wants.

## Production order (2026-12-03, by potential; re-ranked same day with new rows #51-71)
Produce the next videos in this order (replaces the table's publish order for unmade topics; table numbers unchanged). Made: #1, #21, #27, #46. Shared rubric (all channels): visual potential 35 (core idea shown in motion, moving 3D in first 20-30 s), hook and payoff by 45-60 s 25, surprising verifiable facts 20, demand 20 (incl. suggested-traffic adjacency to Berlin Wall / Cold War); gate: feasible in 1-2 h render, no rights problem. Scored from knowledge, not researched; facts still need full verification.

| Rank | # | Title | Score | Why (3D / visual hook) |
|---|---|---|---|---|
| 1 | 5 | Why Couldn't the Titanic Stay Afloat? | 95 | Blender cutaway: water spilling over bulkheads compartment by compartment; huge evergreen demand |
| 2 | 3 | What Went Wrong Inside Chernobyl's Reactor in 1986? | 94 | reactor cutaway, control rods with graphite tips raising power on shutdown: strong mechanism reveal |
| 3 | 51 | Tsar Bomba: The Biggest Bomb Ever Was Built at Half Power | 94 | fireball and cloud scaled against cities and Everest; no casualties, pure scale payoff by 45 s |
| 4 | 55 | How the CIA Grabbed a Sunken Soviet Sub From 3 Miles Down | 93 | giant claw lowered on a pipe string, grabs the hull, part breaks away; Cold War neighbour |
| 5 | 52 | Alcatraz, 1962: Three Men Vanished. How Did They Get Out? | 93 | cell-to-roof route through the vent, dummy heads, raincoat raft; fate unknown (K handling) |
| 6 | 53 | Both Engines Failed Over New York. How Did Everyone Survive? | 93 | A320 glide over Manhattan, options shown as reach circles, Hudson ditching; viewer quiz fits |
| 7 | 54 | 13 Trapped in a Flooded Cave: How Did Divers Get Them Out? | 93 | flooded cave cutaway, sumps, dive route out; huge demand |
| 8 | 2 | Cuban Missile Crisis: 13 Days. How Close Was Nuclear War? | 92 | Three map: missile range rings sweeping over US cities, blockade line, submarine near-launch; Cold War neighbour of Berlin Wall |
| 9 | 59 | Two Families Built a Balloon to Fly Over the Iron Curtain | 92 | homemade balloon over the border strip; direct Berlin Wall audience |
| 10 | 58 | The WWII Bomb That Bounced Across Water to Break a Dam | 92 | backspinning mine skipping to the dam wall: mechanism reveal in motion |
| 11 | 57 | The Great Escape: How 76 Men Tunneled Out of a Nazi Camp | 92 | tunnel Harry cutaway with trolleys and air pump, exit short of the trees |
| 12 | 56 | A Unit Mix-Up Left a Boeing 767 Out of Fuel Mid-Flight | 92 | fuel math on the board, then the 767 gliding to a disused runway |
| 13 | 60 | 33 Miners, 700 m Down, 69 Days: How Did They Get Out? | 92 | drill probe finding them, capsule rising up the shaft |
| 14 | 20 | How Did Codebreakers Read the Enigma Machine's Messages? | 91 | rotating rotor model, the "no letter encrypts to itself" flaw shown live; viewer quiz fits |
| 15 | 32 | Apollo 13: How Do You Fix a Spacecraft in Flight? | 91 | module cutaway, tank rupture (no crew harm), square filter into round hole improvised fix |

Remaining unmade topics keep their table order after these 15.

## Status (2026-11-30)
Set up: rules, style, 50 topics (cut to 29 on 2026-12-03). Video 1 (#1 Berlin Wall): produced 2026-12-01 (`001-berlin-wall/video.mp4`, 9:56, voice Daniel); user to watch before publishing. Handoff in `DEVAM.md`.

## No next-video teasers, no AI notes (user, 2026-11-30; all channels)
Overrides older notes, including any "bridge to the next video" line in story rules, skills or prompt files.
- Never announce an upcoming video: no "Next time...", "In the next video...", next-topic card, silhouette or question in narration, on-screen text, subtitles, thumbnail, description or pinned comment. End on the main sentence and/or a question to the viewer. YouTube end screens linking already published videos are fine.
- Never say that a video was made, written, voiced or illustrated with AI (Claude, ElevenLabs, image models etc.): not in narration, on-screen text, subtitles, thumbnail, title, description, tags or pinned comment, and do not suggest it. Facts that are the topic itself (e.g. a model named in a news story) stay.
- YouTube's altered/synthetic content disclosure is a Studio setting, not video text: keep it in the `PAKET.md` publish checklist and check the rule on publish day.
- Do not re-render or trim finished videos unless the user asks.

## Audience retention (user, 2026-12-03; all channels, mandatory)
Every new script must follow `.claude/skills/izleyici-tutma/SKILL.md`: read it before writing the hook and first 2 minutes, and check the script against its rules before approval. Measured on our channel: about half the viewers leave in 0:15-0:50 when the hook is followed by background or chronology. Striking moving visual in 0-5 s, question and stakes by 30 s, first real payoff (answer, reveal or viewer quiz) by 45-60 s, a visual event every 45-60 s. After a video is 7+ days public, measure it with `analiz/youtube_stats.py` and update the skill.
