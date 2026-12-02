# Video 4: Iraq 2003, outline for approval (step 2; no script yet)

Spine **K** (case file: claim -> evidence -> gap -> current judgement), format: four case files on the desk, **3D model first**, then alternating 3D / documents / board / 3D.
ABT: In 2003 the case about Iraq's weapons rested on claims that looked solid, **but** the two commissions' papers show each claim hanging on one thin point, **so** the question is not "who lied" but "how did a whole chain agree on something unsupported?"
One idea: *agreement is not evidence when the agreeing voices share one source or one assumption.*
Length target 9-10 min (about 7,800-8,500 characters at the Hiroshima pace of about 13.7 characters per second).
Scope: four claims only; not the Iraq-al-Qaeda link, the UK dossier, the war itself or officials' public statements; the Commission did not review how policymakers used intelligence (ROBB), and neither do we.

## Packaging
Titles: 1) **Dead Wrong: Where Iraq's Weapons Intelligence Failed** (recommended; "dead wrong" is the Commission's phrase)  2) Iraq 2003: Where Did the Intelligence Fail? (topic-list title)  3) One Tube, One Source, One Forgery: The Iraq Evidence File
Thumbnails (no portrait, no war image, lower right empty):
- A) 3D aluminum tube cut open: two labels "CENTRIFUGE?" and "ROCKET?" (recommended)
- B) Report page, the words "DEAD WRONG" circled, big "WHERE DID IT FAIL?"
- C) the trailer model split: "FERMENTER?" / "HYDROGEN"

## Hooks (3)
- **A (chosen)** 3D: a plain aluminum tube turns under light, then opens in cross-section. "On 5 February 2003 the United States told the UN Security Council this tube was a centrifuge part. Two years later a commission wrote that the intelligence community had been 'dead wrong in almost all of its pre-war judgments.' How does that happen?" (3D within 5 s, first line within 20 s)
- B document first: the Commission's sentence on a desk page, then the tube.
- C end first: the 4 Feb 2003 e-mail "on the eve" of the speech.

## Open loops
| Loop | Opened | Closed |
|---|---|---|
| L1 how does a whole community get it wrong | S1 | S5 |
| L2 what were the tubes really for | S1 | S2 |
| L3 who vouched for the trailers | S3 | S4 |

## Sections (time, screen, source)
| # | Time | Section | Screen | Main sources |
|---|---|---|---|---|
| S1 | 0:00-0:50 | Hook | **3D** tube turning, cutaway; desk with the Commission page | ROBB R1 |
| S2 | 0:50-2:50 | File 1: the tubes | **3D** two uses fit one tube (centrifuge rotor vs 81-mm rocket body); documents: NIE "moderate confidence", DOE "more plausible", INR; Powell quote; ISG "best explained by ... 81-mm rockets" | R4-R8, P1 |
| S3 | 2:50-4:00 | File 2: Niger | desk, document close-ups (letterhead, misspellings listed by the report), "sixteen words" card; IAEA "immediately concluded they were forgeries" | S1 (SOTU), R9, R10 |
| S4 | 4:00-6:30 | File 3: the trailers | **3D** truck-and-rail-car "factory" as drawn for the UN vs the real trailer: hydrogen generator; source chain board (one source, nearly 100 reports, no CIA access until Dec 2003); the 4 Feb e-mail card; Powell "solid sources" | P2, R11-R15, N1 |
| S5 | 6:30-8:40 | File 4: why the chain failed | board: assumptions vs evidence; collection / analysis / communication; the two sentences on pressure side by side; what the Commission did not review | R1, R2, R3, R14 |
| S6 | 8:40-9:30 | End | **3D** the opened tube again, now with a label for each claim's single point; question: "How many voices were there really?" | recap |

3D plan (Blender, moving, about 80-100 s total): B1 tube + cutaway (S1, reused in S6), B2 rotor vs rocket (S2), B3 trailer drawn vs real (S4). Three.js: none needed (no maps). Budget: GPU Cycles only if the user asks again; CPU otherwise.

## Experiment (user, 2026-12-02)
3D in the first seconds, then alternate 3D / documents / board / 3D; compare retention against `zaman.json` after 7 days.

## Open before Approval 1
- Script (step 4) after the user approves this outline; own sentence-to-source pass and one independent reviewer (single agent) before stills.
- Open ROBB page images for every quote and fix page numbers; read the Guardian piece or keep NPR attribution.
