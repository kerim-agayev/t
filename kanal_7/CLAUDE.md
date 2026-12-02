# Channel 7: major political and shocking events, 1900-2026 ("dossier desk")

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
3. Credit query -> audio -> audio check -> draft -> final -> frame and sync checks.

Length: 8-10 min when the topic supports it, some videos 10-15 min, never padded (root `CLAUDE.md`, "Video length"). Voice and channel name not chosen; ask in video 1. Research: `NIS_ARASTIRMASI.md` (Turkish; its 8 candidates are outdated).

Story spines: **M** how it worked (mechanism -> weak point -> outcome); **D** hour by hour (decisions, who knew what); **K** case file (claim -> evidence -> gap -> current judgement); **Z** chain (small step -> "so / but" -> big result).

## First 50 videos (publish order; picked 2026-11-30; user started #1)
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
| 9 | 1972 | Z | Watergate 1972: How a Taped Door Led to a Resignation | building model and event chain (Blender + Three) |  |
| 10 | 1941 | D | Pearl Harbor, 1941: There Were Warnings. Why Were They Missed? | island map, radar (Three) | H |
| 11 | 1944 | M | Fooling an Army: The Deception Behind D-Day, 1944 | deception plan map (Three) | H |
| 12 | 1940 | M | 1940: How Did a Trapped Army Escape From Dunkirk? | harbour and beach model (Blender) | H |
| 13 | 1948 | M | Berlin Airlift, 1948: How Do You Feed a City From the Sky? | air corridors (Three) |  |
| 14 | 1903 | M | How Did the First Powered Airplane Get Off the Ground in 1903? | aircraft model (Blender) |  |
| 15 | 1917 | Z | How Did the Russian Revolution Happen? | Petrograd map (Three) | H S |
| 16 | 1918 | M | How Did the 1918 Flu Cross the World? | spread map (Three) | H |
| 17 | 1929 | M | How Does a Stock Market Collapse? Inside the 1929 Crash | market mechanism model (Blender) |  |
| 18 | 1933 | Z | 1933: How Did Germany's Democracy Turn Into a Dictatorship? | parliament diagram, step by step (Three) | H |
| 19 | 1942 | M | Why Did the Manhattan Project Need a Secret Network of Cities? | site map (Three) | H |
| 20 | 1943 | M | How Did Codebreakers Read the Enigma Machine's Messages? | rotor mechanism (Blender) |  |
| 21 | 1945 | D | Hiroshima: How Was the Decision Made? | decision chain, map; no blast dramatisation (**Blender**, user 2026-12-01; **very important video, 10-15 min, spectacular 3D**) | H S |
| 22 | 1947 | Z | How Do You Draw a Border Across a Country? India's Partition, 1947 | border map (Three) | H S |
| 23 | 1949 | Z | China's Civil War: How Did the Communists Win in 1949? | civil war map (Three) | H S |
| 24 | 1950 | Z | Why Is Korea Still Divided? | front line map (Three) | H S |
| 25 | 1953 | K | Iran 1953: What Do the Declassified Files Say? | Tehran map (Three) | S |
| 26 | 1956 | Z | How Did One Canal Shake Empires? The Suez Crisis of 1956 | canal model (Blender) | S |
| 27 | 1957 | M | Sputnik: Why Did One Small Satellite Cause Alarm? | satellite and orbit (Blender) |  |
| 28 | 1961 | M | Gagarin, 1961: How Did the Vostok Capsule Get Him to Space? | capsule cutaway (Blender) |  |
| 29 | 1961 | Z | Why Did the 1961 Bay of Pigs Invasion Fail? | coast map (Three) | H S |
| 30 | 1965 | Z | 1965: How Did the US Get So Deep Into Vietnam? | troop build-up map (Three) | H S |
| 31 | 1968 | D | Prague, 1968: What Happened the Night the Tanks Arrived? | Prague map (Three) | H G |
| 32 | 1970 | M | Apollo 13: How Do You Fix a Spacecraft in Flight? | module cutaway (Blender) |  |
| 33 | 1973 | Z | Why Did Fuel Run Short in 1973? Inside the Oil Shock | oil flow map (Three) | S |
| 34 | 1973 | K | How Did Chile's Government Fall in 1973? What the Record Shows | capital map (Three) | H S |
| 35 | 1975 | D | The Last Flights Out of Saigon, 1975: Hour by Hour | evacuation model (Blender) | H G |
| 36 | 1979 | Z | The Shah of Iran Fell in 1979. How Did It Happen? | event chain map (Three) | H S |
| 37 | 1979 | Z | Why Did the Soviet Union Enter Afghanistan in 1979? | terrain map (Three) | H S |
| 38 | 1980 | Z | Solidarity, 1980: How Did a Shipyard Strike Challenge a Regime? | shipyard model (Blender) |  |
| 39 | 1983 | K | 1983: The Night a False Alarm Could Have Started a War | early warning system (Three) |  |
| 40 | 1986 | M | Challenger: Why Did a Small Seal Matter? | seal and joint cutaway (Blender) | H |
| 41 | 1989 | K | Tiananmen Square, 1989: What Is Known, and What Is Still Unknown? | square map (Three) | H S G |
| 42 | 1990 | Z | How Did South Africa End Apartheid? | timeline and map (Three) | S |
| 43 | 1991 | Z | 1991: How Did the Soviet Union Disappear From the Map? | republics breaking away map (Three) | S |
| 44 | 1994 | Z | Rwanda, 1994: Why Was the Genocide Not Stopped? | decision chain, map; no violence scenes (Three) | H S |
| 45 | 2000 | M | What Happened Aboard the Submarine Kursk in 2000? | submarine cutaway (Blender) | H G |
| 46 | 2003 | K | Iraq 2003: Where Did the Intelligence Fail? | claim and evidence file (Three) | H S |
| 47 | 2008 | M | 2008: How Did Home Loans Shake the World? | credit chain model (Blender) | S |
| 48 | 2011 | M | Fukushima: How Did a Wave Defeat a Power Plant? | plant cutaway (Blender) | H G |
| 49 | 2011 | D | Inside the 2011 bin Laden Raid: What the Documents Show and Don't | compound model (Blender) | H S G |
| 50 | 2014 | K | Flight MH370 Vanished in 2014. What Do the Clues Tell Us? | satellite signal arcs (Three) | H K |

Order: the first 8 favour topics that looked strong in the demand sample and strong visual mechanisms (not measured); heavy files (JFK #6, 9/11 #8) come once the pipeline works. The rest is roughly chronological. Reorder after 8 videos using YouTube Studio data.
Deliberately excluded (proposal): ongoing wars and fresh 2015-2026 political events (unsettled sources, ad and side-taking risk), so the list ends in 2014; add if the user wants.

## Status (2026-11-30)
Set up: rules, style, 50 topics. Video 1 (#1 Berlin Wall): produced 2026-12-01 (`001-berlin-wall/video.mp4`, 9:56, voice Daniel); user to watch before publishing. Handoff in `DEVAM.md`.

## No next-video teasers, no AI notes (user, 2026-11-30; all channels)
Overrides older notes, including any "bridge to the next video" line in story rules, skills or prompt files.
- Never announce an upcoming video: no "Next time...", "In the next video...", next-topic card, silhouette or question in narration, on-screen text, subtitles, thumbnail, description or pinned comment. End on the main sentence and/or a question to the viewer. YouTube end screens linking already published videos are fine.
- Never say that a video was made, written, voiced or illustrated with AI (Claude, ElevenLabs, image models etc.): not in narration, on-screen text, subtitles, thumbnail, title, description, tags or pinned comment, and do not suggest it. Facts that are the topic itself (e.g. a model named in a news story) stay.
- YouTube's altered/synthetic content disclosure is a Studio setting, not video text: keep it in the `PAKET.md` publish checklist and check the rule on publish day.
- Do not re-render or trim finished videos unless the user asks.
