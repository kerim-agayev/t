# Script: video 3, Greenland vs Africa (row #51)

**Status (2026-12-03): research, flow, script approved; title 1, thumbnail A approved; extensions added (w1-w5, q6-q8, r1-r1e) and waiting for a look at the new lines.** Source keys = row numbers in `ARASTIRMA.md` (C = `harita/hesap.mjs`). Skills used: `hikaye-senaryo`, `izleyici-tutma`, `video-basligi`, `hareketli-sahne`, `map-animation`.

## Frame
- Format: concept explainer, misconception spine (Y) + small model (orange peel, one stretched square).
- ABT: *On the world map we all know, Greenland looks as big as Africa, **but** a round Earth can't be flattened without stretching something, and Mercator stretches size to keep compass courses straight, **so** the farther from the Equator, the bigger things look: Greenland about 16 times, Africa barely, while Africa is really about 14 times bigger.*
- Promise: by the end the viewer can explain it with an orange and one square, and spot which countries a map inflates.
- Loops: L1 "how many Greenlands?" (h3 → h8). L2 "why draw it this way?" (h10 → m5). L3 "why not draw it right?" (h10 → o5, p3). L4 round-2 quiz (q1 → q5). All close.
- Planted detail: the hook map (h1) returns at the peak (p1-p2).
- Callback: quiz C (h3) → "If you picked C..." (h8).

## Length (honest)
965 words of narration (counted) ≈ **6:40 at 145 wpm**, plus quiz pauses and the 12 s outro ≈ **7:15-7:30**. Still under 8:00 (no mid-roll ads); everything added is researched content (rows 22-26), nothing padded. Measure again with the real voice.

## Title (approved: #1; scored with `video-basligi`, gate G passed for all)
| # | Title | Chars | Score |
|---|---|---|---|
| 1 | **Greenland Looks as Big as Africa. Africa Is 14 Times Bigger** (recommended) | 59 | 94: concrete 15, loop 18, surprise 14, detail 10, clarity 15, front 9, search 9, distinct 4 |
| 2 | On This Map, Greenland Is Bigger Than Africa. Why? | 50 | 91: concrete 15, loop 20, surprise 14, detail 3, clarity 14, front 10, search 9, distinct 5; honest: true on standard Mercator (C) |
| 3 | Why Flat Maps Make Greenland Look as Big as Africa | 50 | 90: concrete 15, loop 18, surprise 12, detail 5, clarity 15, front 10, search 10, distinct 5 |
Titles 2 and 3 = Test & Compare candidates. Channel's previous titles: "When Does Nobody Want to Move Alone?" style question and "Banks Don't Simply Lend Out Your Savings": #1 is a different template.

## Thumbnail (pick one; no words repeated from the title)
- **A "SAME SIZE?"** (approved): Mercator strip, coral Greenland and teal Africa drawn equal, a ruler between them; bottom-right empty.
- B "14×": Greenland silhouette, true scale, dropped inside Africa's outline.
- C orange peel tearing into a flat map, Greenland swelling at the top; text "IT LIES".

## Look (to confirm with 2-3 sample stills in step 5)
"Chart table": a navigator's desk from above, deep navy sea, cream land, **coral = Greenland, teal = Africa** (fixed meaning all video), brass ruler and compass for annotations. 3D globe, orange and globe-to-map unwrap in Three.js (see 3D plan); flat maps in d3-geo canvas. Look samples approved 2026-12-03 (`ornek_kare/kare/`). Graphic overlays (labels, counters, pins) step at 12 fps on a 30 fps base, per `map-animation`. Map data Natural Earth (public domain). Font: new for this channel (pick at step 5). No burned subtitles; bottom 15% kept clear.

## 3D plan (user approved 2026-12-03; channel rule: strong 3D moment in the first 30 s)
Real 3D in Three.js (plugin skill `core-3d-animation:threejs-webgl`); textures drawn by d3-geo from Natural Earth onto a canvas; camera always moving.
- **Globe (h6-h8, s1, s4):** 3D globe, Greenland slides across it while a split-screen flat Mercator map shrinks it live. First 3D at ~0:20 (h6).
- **Orange (o1-o3):** 3D orange, the peel opens segment by segment and is pressed onto the desk, tearing at the edges. MODEL label.
- **Globe → map (o5, s2):** globe unwraps onto a cylinder, then flat. Label "simplified": Mercator is not a literal light-on-cylinder projection.
- **Ship course (m4-m5):** constant-heading course curving on the 3D globe, then straight on the flat map.
- **Outro:** slow-rotating 3D globe, left third.
- 2D (d3 canvas, 12 fps overlays): hook map, bars, quizzes, counters, Peters/Equal Earth sheets, UN vote, cards.
- GPU rules: render with the repo's guard/budget rules (root `CLAUDE.md`, memory "GPU renders under guard"); WebGL in headless Edge worked for the look samples (ANGLE D3D11).

## Motion plan (`hareketli-sahne`)
- Camera never still: globe rotates ≥ 2°/s; flat maps pan ≥ 15 px/s or zoom ≥ 1.5 %/s.
- New picture ≥ every 5 s: each line below lists its picture(s); lines > 5 s get a second picture at a named word. Hook: 11 pictures in the first 20 s (h1-h4 are cut as a montage: map, punch-in Greenland, punch-in Africa, slide, counters, quiz cards).
- Visual events (approx., recheck with real audio): Greenland slides (0:03), slides to the Equator and shrinks (~0:35), orange peels (~0:50), rhumb line globe vs map (~1:30), stretching square (~2:10), Greenland inflation (~2:50), quiz round 2 (~3:15), peak 14 blocks (~3:50), Mercator → Equal Earth (~4:20), UN vote tally (~4:50). One every ≤ 60 s.

## Second pictures (`hareketli-sahne`: every line over ~5 s gets a new picture at a named word)
Cut, punch-in (≥ 15 % scale jump) or new layout at the **word** in brackets. Lines ≤ 5 s keep one picture plus beats every ≤ 3 s.
h2 [bigger] punch-in on bars · h3 [Two?] cards cut-in · h5 [United Nations] cut to vote board · h7 [smaller] punch-out to whole globe · h8 [fourteen] cut to ×14 card · h9 [Greenland] pan to Greenland · h10 [why] two question tags, cut to globe · o2 [press] cut to hands-free peel close-up · o3 [warps] macro on wrinkles · o4 [Paper] cut to flat sheet · o5 [question] punch-in on one stretched square · o6 [sizes] lock clicks · m5 [straight] cut to flat map · m6 [outline] punch-in island · s2 [stretched] cut to arrows · s3 [up and down] vertical arrows layout · s4 [same size] split globe/map · s6 [four] punch-in counter · s9 [poles] cut to dashed edge · s10 [eighty-four] tilt to top · s11 [sixteen] counter punch-in · s12 [twelve] Africa close-up · q2 [reality] true bars layout · w1 [today] phone frame · w2 [standard] tiles grid · w3 [corners] corner marks punch-in · w4 [eighty-five] edge line close-up · w5 [tweet] quote card · p2 [Africa] 14 silhouettes layout · p3 [flat map] sheet cracks · r1 [Someone] cut to Peters sheet · r1a [true] punch-in Greenland · r1b [1855] second card · r1c [Boston] classroom wall · r1d [stretch] tall Africa punch-in · r1e [rejecting] stamps · r3 [Africa] counter ×14 · r5 [Togo] arrow to UN · r6 [United States] vote board punch-in · r7 [encourages] text highlight · r8 [straight] ruler line · e1 [map] cut to map · e2 [fourteen] true-scale pair · e3 [north] tilt north.
Planned new pictures: 70 lines + 44 cues + hook montage ≈ **16 per minute** (target ≥ 12); first 20 s ≈ 11 (h1-h4 montage).

## Hook drafts (`hikaye-senaryo`: 3 drafts, one chosen)
1. **Chosen:** "On this map, Greenland looks about as big as Africa." + slide + quiz (object/visual first, quiz is our proven bump).
2. "You've seen this map a thousand times. It's wrong by a factor of fourteen." (stronger claim but "wrong" overstates: Mercator is accurate for angles).
3. "In September 2026, 164 countries voted against a map." (inaccurate: the vote encouraged equal-area maps, it was not "against" Mercator; date-first opening).

## Skill check (2026-12-03)
| Skill / rule | Result |
|---|---|
| `hikaye-senaryo` | spine Y + model, ABT, but/so chain, loops ≤ 2 open and all closed, planted detail + callback, climax before the end and visual, ending = main sentence + viewer question, 3 hook drafts ✓ |
| narrator patterns | voiced doubt (w1), question ladder (h3, q1-q8), "think of it this way" with the orange ✓ |
| `izleyici-tutma` | visual + concrete line at 0 s; question 0:08, stakes 0:20; payoff ~0:45; quiz twice; event ≤ 60 s; background after the question ✓ |
| `hareketli-sahne` | camera minimums, cue table, ~16 pictures/min, 11 in first 20 s ✓ (freezedetect + pacing audit run on draft and final) |
| `video-basligi` | title 1 (94) approved; thumbnail A shares no word with the title ✓ |
| `map-animation` | vector path (d3-geo + Natural Earth), one projection drives all overlays, 12 fps overlay steps, beats array as data ✓ |
| Root rules | 12 s wordless outro, centre/right free ✓; no next-video teaser (e3 changed from "Next time you see" to "Whenever you see") ✓; no AI note ✓; 3D early (globe 0:35, orange 0:50) ✓ |
| Channel 3 rules | representations labelled (h7, p2, MODEL on o1/m3) ✓; no photos, logos or portraits ✓; bottom 15 % free ✓; vote stated neutrally ✓; length under 8:00 said openly ⚠ |

## Scene table

### Hook: the same size?
| id | Narration | On screen | Source |
|---|---|---|---|
| h1 | On this map, Greenland looks about as big as Africa. | Mercator world drifting; Greenland lights coral, Africa teal; punch-in on each | 1 |
| h2 | Slide it down next to Africa, and here it even comes out a little bigger. | Greenland copy (same Mercator drawing) slides beside Africa; two on-map area bars, Greenland's 5% longer | C |
| h3 | [curious] So, quick guess. In real life, how many Greenlands' worth of land does Africa hold? Two? Five? Fourteen? | Cards A 2 · B 5 · C 14 pop in one by one | 1 |
| h4 | Pick one now. | Cards pulse, camera drifts; 3 s max | - |
| h5 | This isn't only a classroom puzzle. In September 2026, the United Nations voted on a resolution about maps like this one. | Date card "4 SEP 2026", UN General Assembly hall icon (drawn), vote board flickers | 12 |
| h6 | Watch what happens when Greenland moves on this very map. | Greenland lifts off the map | - |
| h7 | As we slide its shape south across the globe, the map draws it smaller and smaller. | Greenland rotated on the sphere (rigid move, label "same land, moved") and re-projected each frame: shrinks live | C |
| h8 | [amazed] At the Equator, beside Africa, it's small. Africa is about fourteen times bigger. If you picked C, you were right. | Greenland at the Equator next to Africa; counter "×14"; card C glows | 1, C |
| h9 | Africa covers about thirty million square kilometres. Greenland, about two point two million. | Two figures type under each shape | 2, 3 |
| h10 | The land never changed. Only the map did. So why draw the world this way? And why not just draw it right? | Greenland springs back north, swelling; two question tags pin to the map | - |

### Peel the orange (but: why not draw it right?)
| id | Narration | On screen | Source |
|---|---|---|---|
| o1 | Start with something smaller than a planet: an orange. | 3D orange rolls in on the chart table; MODEL label | model |
| o2 | Paint a grid on its skin, then try to press the peel flat. | Grid draws on; peel lifts in segments | model |
| o3 | [playfully] It won't go. It tears at the edges, or it bunches and warps. | Peel tears and wrinkles as it's pressed; cracks shown | 17 |
| o4 | A globe has the same problem. Its surface curves in every direction at once. Paper doesn't. | Cut to 3D globe with the same grid; flat sheet beside it | 18 |
| o5 | So every flat world map has to stretch or squeeze something. The only question is what. | Globe grid unrolls onto the sheet, squares visibly changing | 18 |
| o6 | You can keep directions true, or keep sizes true. One map can't do both. | Two labelled tabs: ANGLES · SIZES, a lock that only closes on one | 17 |

### Mercator's choice (so: he picked directions)
| id | Narration | On screen | Source |
|---|---|---|---|
| m1 | In 1569, the Flemish mapmaker Gerardus Mercator chose directions. | Date card 1569; map unrolls on the desk | 5 |
| m2 | His map was made for sailing. | Ship token on the navy sea | 5 |
| m3 | Picture a ship holding one compass heading the whole way, say, north-east. | Compass rose; heading needle locks on NE; MODEL label | model |
| m4 | On the globe, that steady course is a curve. | 3D globe: path drawn, curving between two ports | 6 |
| m5 | On Mercator's map, the very same course is a straight line. Draw it with a ruler, then follow your compass. | Same ports on the flat map; brass ruler draws a straight line; ship follows | 6 |
| m6 | To make that work, the map keeps angles true everywhere, so small shapes keep their outline. | Small island zooms in, outline unchanged; angle arcs | 6 |
| m7 | But there's a price. It's paid in size. | Price tag swings onto Greenland | - |

### The stretch (so: what the price looks like)
| id | Narration | On screen | Source |
|---|---|---|---|
| s1 | On a globe, the north-south lines meet at the poles. | Globe rotates; meridians glow and converge | 8 |
| s2 | On this map they stay straight and parallel, so everything gets stretched sideways as you go north. | Meridians straighten into the flat map; arrows push outward with latitude | 8 |
| s3 | To keep shapes right, the map stretches them up and down by the same amount. | Same arrows appear vertically | 8 |
| s4 | Follow one small square of land, the same size everywhere on the globe. | Small square on the globe at the Equator; tracked onto the map | C |
| s5 | At the Equator, the map draws it at its real size. | Square on the map, counter "×1" | C |
| s6 | [surprised] Near Greenland's southern tip, at sixty degrees north, it's drawn four times bigger. | Square slides north, grows; counter ×4.0; latitude line 60° | C, 11 |
| s7 | At seventy degrees, more than eight times. | ×8.5 (sec² 70° = 8.55; hesap.mjs cell at 70.0-70.1° gives 8.59) | C |
| s8 | At eighty degrees, thirty-three times. | ×33; square fills a chunk of the screen | C |
| s9 | And at the pole the stretch never ends, which is why this map can never show the poles. | Counter runs to ∞; map edge fades into a dashed band | 7 |
| s10 | Now look where Greenland sits: from about sixty degrees north almost to eighty-four. | Greenland with latitude bands 60° and 83.6° | 11 |
| s11 | Add up the stretch over all its land, and this map blows Greenland up about sixteen times. | Heat colour fill on Greenland; counter ×16 | C |
| s12 | Africa sits across the Equator. Its average stretch is only about twelve percent. | Africa fill nearly flat; counter ×1.12 | C |
| s13 | [impressed] Greenland isn't huge. It's far north. | Both counters side by side; zoom out | C |

### Round 2: your turn (so: test the rule)
| id | Narration | On screen | Source |
|---|---|---|---|
| q1 | Let's test that. Which is bigger: Greenland, or Brazil? | Mercator map: Greenland vs Brazil highlighted; cards | 21 |
| q2 | On this map, Greenland looks almost four times bigger. In reality, Brazil is about four times bigger than Greenland. | On-map bars flip; true bars; "×3.9" | 20, C |
| q3 | One more. Greenland, or the Democratic Republic of the Congo? | DR Congo highlighted beside Greenland | 21 |
| q4 | On the map, Greenland looks about fifteen times bigger. | On-map bars ×14.9 | C |
| q5 | In reality, Congo is slightly bigger. | True bars: DR Congo 2.35 M vs Greenland 2.17 M km² | 19, 3 |
| q6 | Last one. Russia, or Brazil: how much bigger is Russia? | Russia and Brazil highlighted on the Mercator map | 26 |
| q7 | On this map, Russia looks about nine times the size of Brazil. | On-map bars ×9.2 | C |
| q8 | [amused] In reality, it's about twice. | True bars ×2.0, Russia's bar deflates | C |

### The map in your pocket (but: we don't sail anymore, so why does it matter?)
| id | Narration | On screen | Source |
|---|---|---|---|
| w1 | You might think nobody sails by Mercator anymore. But you probably used it today. | Phone frame slides onto the desk; street map inside | 22 |
| w2 | Since Google Maps adopted it in 2005, a version called Web Mercator has become the standard for online maps. | Logo-free list card: "online maps, 2005 →"; tiles snap into a grid | 22 |
| w3 | Zoom in on a street, and that's its strength: north stays up, and corners stay square. | Zoom into a city grid; right-angle marks on corners | 22 |
| w4 | Zoom all the way out, and Greenland swells again. The map simply stops at about eighty-five degrees north. | Zoom out; Greenland inflates; map edge line at 85° | 22 |
| w5 | In 2018, Google Maps on desktop switched to a globe when you zoom out. Its tweet said Greenland was "no longer the size of Africa." | Flat map curls into a globe; quote card with date 2 Aug 2018 | 23 |

### The remarkable theorem (peak)
| id | Narration | On screen | Source |
|---|---|---|---|
| p1 | Back to the map we started with. | Hook map returns, same framing as h1 | - |
| p2 | Strip away the stretch, and fourteen Greenlands' worth of land sits beside Africa. | Equal-area view: 14 Greenland silhouettes (true area) stack beside Africa; label "same area, not same shape" | 1, C |
| p3 | In 1827, Carl Friedrich Gauss proved why no flat map can be perfect. | Portrait-free card: name, 1827; curved surface → flat sheet that cracks | 18 |
| p4 | He called it his remarkable theorem. In Latin, Theorema Egregium. | Title card types "Theorema Egregium = remarkable theorem" | 18 |
| p5 | Every flat map is wrong about something. Mercator is wrong about size. | Globe + sheet; "SIZE" stamped on Mercator | 17, 18 |

### Maps that keep size (real world + limits)
| id | Narration | On screen | Source |
|---|---|---|---|
| r1 | So why not just hang a map that keeps size honest? Someone tried. | Map peels to a new sheet | 24 |
| r1a | In 1973, Arno Peters presented a world map with every country at its true relative size. | Date card 1973; Gall–Peters map unrolls; Greenland small | 24 |
| r1b | It wasn't new. A Scottish clergyman, James Gall, had described a similar map in 1855. | Second card 1855 slides under the first | 24 |
| r1c | UNESCO promoted it, and in 2017, Boston's public schools began bringing it into classrooms. | Stamp UNESCO (text only); school map on a wall | 24 |
| r1d | But cartographers pointed out its own heavy distortion: to keep sizes true, its shapes stretch long and thin. | Africa and South America visibly stretched tall; ruler marks | 24 |
| r1e | In 1989 and 1990, seven North American geography groups adopted a resolution rejecting all rectangular world maps. | Resolution card; Mercator and Peters both stamped "rectangular" | 25 |
| r2 | Then, in 2018, three cartographers made a map called Equal Earth. | Morph Peters → Equal Earth; rounded edges; card: Šavrič, Jenny, Patterson, 2018 | 15 |
| r3 | It keeps every area true, with rounder edges. Africa and Greenland finally show their real proportions. | Counter on map: ×14.0 | C |
| r4 | [thoughtful] It pays a price too. Its shapes near the edges are bent. | Zoom to edges; outline of Alaska/Australia leaning | 17 |
| r5 | In February 2026, African Union leaders endorsed a campaign to correct the map, and Togo took it to the United Nations. | AU date card; arrow Togo → UN | 13 |
| r6 | On the fourth of September 2026, the General Assembly voted: 164 for, one against, six abstaining. The one vote against was the United States. | Vote board counts up 164 · 1 · 6 | 12 |
| r7 | The resolution isn't binding, and it doesn't ban Mercator. It encourages equal-area maps where the size of continents matters. | Resolution title card (exact text), highlight "equal-area" | 12 |
| r8 | And Mercator still does the job it was made for: a straight line on it is a steady compass course. | Ship and ruler line again | 6 |

### Ending + outro
| id | Narration | On screen | Source |
|---|---|---|---|
| e1 | So the Earth is round, paper is flat, and every map chooses what to get wrong. | Orange, globe, map on the desk | 17, 18 |
| e2 | Mercator chose size. Greenland isn't as big as Africa. Africa is about fourteen times bigger. | Greenland and Africa at true scale | 1 |
| e3 | [warmly] Whenever you see a world map, look at the top. Which countries look huge, and how far north are they? | Mercator map, camera drifts north | - |
| outro | (no narration, 12 s) | Slow-rotating globe, left third; centre and right empty for end-screen boxes | - |

## Checks (before approval)
- **But/so test:** h10 (but: why) → o (but: can't flatten) → m (so: pick directions) → s (so: price) → q (so: test it) → w (but: nobody sails now, so why care? because your phone uses it) → p (so: the reason has a name) → r (so: try a map that keeps size; but Peters stretched shapes; so Equal Earth, with its own price) → e. No "and then" links.
- **ABT:** one sentence above. ✓
- **Retention rules:** moving visual + concrete line at 0 s (h1); question and stakes by ~25 s (h3, h5); first real payoff ~45 s (h8); quiz at ~0:10 and ~3:15; visual event ≤ 60 s apart; no date-first opening, background (1569, Gauss) only after the questions it answers. ✓
- **Loops:** L1-L4 all close (see Frame). ✓
- **Honesty:** h2 "a little bigger" only on standard Mercator (C); h7 labelled as a move on the globe; p2 "same area, not same shape"; UN vote stated as nonbinding, no political judgement; Gauss year and Latin name read (18).
- **Not done yet:** sentence-to-source re-read after your edits; stills (step 5); duration measured with the real voice.
