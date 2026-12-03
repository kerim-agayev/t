# Video 5 research: Why Couldn't the Titanic Stay Afloat? (topic #5, spine M)

Read 2026-12-03 (first pass). Scope proposal: the flooding mechanism only (design rule -> damage -> spill-over -> what would have saved her). Lifeboats, Californian, ice warnings and speed only as short context, not chapters (user to confirm).
Levels: **P** primary (sworn testimony), **O** official inquiry report, **S** secondary, **W** wiki/summary (not verification).
Text read from titanicinquiry.org HTML transcriptions (local copies in `scratch/`). **Compared with the 1912 printed report** (archive.org scan text, `scratch/mersey_ia.txt`, https://archive.org/details/losssteamshipti00titgoog): B1, D2, C3, "could not have remained afloat long", F4 ("any three of the four forward"), F5 ("inevitably sealed"), X1 ("did not break in two"), "1,490" all found; the scan prints "300 feet" where the website has "300 ft.". Wilding's testimony (WIL) checked only on the website.

## Sources
| ID | Lvl | What | URL |
|---|---|---|---|
| BR | O | British Wreck Commissioner's Inquiry, Report (Lord Mersey), 30 July 1912, sections: Watertight Compartments, Structure, Life-saving Appliances, Collision, Extent/Time of Damage, Flooding first 10 min, Gradual Effect, Final Effect, Observations, Additional Subdivision, Numbers Saved | https://www.titanicinquiry.org/BOTInq/BOTReport/botRep01.php (section pages `botRepXXX.php`) |
| WIL | P | Edward Wilding (Harland & Wolff naval architect) testimony, British Inquiry day 19, Q20422-20425 | https://www.titanicinquiry.org/BOTInq/BOTInq19Wilding03.php |
| NIST | S | NIST, "NIST reveals how tiny rivets doomed Titanic vessel" (Foecke 1998 work, summary page) | https://www.nist.gov/pao/nist-reveals-how-tiny-rivets-doomed-titanic-vessel |
| US | O | US Senate Report 806, 62nd Congress, 28 May 1912 (Smith committee), sections read via titanicinquiry.org `USReport/AmInqRep01-10.php` | https://www.titanicinquiry.org/USInq/USReport/AmInqRep01.php |
| NOAA | S (US gov agency) | NOAA sanctuaries, 2010 expedition results | https://sanctuaries.noaa.gov/maritime/titanic/expedition_results.html |
| DN | S | Deseret News (NYT wire), 8 Apr 1997, "Did small holes in hull doom Titanic?" (1996 Discovery Channel / SNAME sonar survey) | https://www.deseret.com/1997/4/8/19305597/did-small-holes-in-hull-doom-titanic/ |
| PM | S | Professional Mariner, "Marine forensics: deep revelations" (SNAME panel summary) | https://professionalmariner.com/marine-forensics-deep-revelations/ |
| WHOI | S | WHOI, 1985 discovery of RMS Titanic (date, team) | https://www.whoi.edu/know-your-ocean/ocean-topics/ocean-human-lives/underwater-archaeology/rms-titanic/1985-discovery-of-rms-titanic/ |

Not read (limits): the SNAME Marine Forensic Panel paper itself (SNAME Transactions 1997, paywalled; known via DN/PM), Hackett & Bedford paper (via PM only), Foecke's NIST report PDF, McCarty & Foecke 2008 book, Ballard's own 1985-87 publications. So the 1996 sonar numbers are S level: say "a 1996 sonar survey found" and attribute.

## Design rule
- B1 "it was arranged that the bulkheads and divisions should be so placed that the ship would remain afloat in the event of any two adjoining compartments being flooded"; minimum freeboard then "between 2 ft. 6 in. and 3 ft." from the deck adjoining the top of the bulkheads; "15 watertight bulkheads" (BR Structure).
- B2 Bulkhead tops (BR Watertight Compartments table, "extends up to under side of deck"): A -> C deck; B -> D; C to J -> **E deck**; K to P -> D deck. So the bulkheads around the damaged area stopped at E deck.
- B3 16 main compartments between bow and stern (bow-A ... P-stern), lengths 36-69 ft. Forward ones: forepeak 46 ft, No. 1 hold 45, No. 2 hold 51, No. 3 hold 51, No. 6 boiler room 54, No. 5 boiler room 57 (BR table).
- B4 12 watertight doors above the inner bottom in engine/boiler spaces; closed by gravity via an electro-magnet switch on the bridge, 25-30 s to close; float switches; ladders so men were not trapped (BR Structure).
- B5 Built of steel; double bottom; "73 compartments, 29 of these being above the inner bottom" (BR Structure). Use carefully: the 16 main compartments are what matter.
- Note: BR never uses the word "unsinkable". Do not attribute it to the builders without a source.

- B6 Ship size: BR registered length 852.5 ft, breadth 92.5 ft, 46,328 tons gross; US: "her length was 882.6 feet". Use **882 feet** (overall, US) or avoid exact length; never mix the two.
- B9 BR deck table ("Distance from 34 ft. 7 in. waterline amidships"): E deck 11 ft 0 in above; D 20 ft 0 in; C 30 ft 6 in; F 2 ft 6 in above.
- B7 US: "only 1, the first bulkhead from forward, extended to ... C; bulkheads Nos. 2, 10-15 ... D; and bulkheads Nos. 3, 4, 5, 6, 7, 8, and 9 extended only to the third continuous deck, E. The openings through deck E were not designed for watertight closing, as the evidence shows that flooding over deck E contributed largely to the sinking"; "16 main watertight compartments"; "any 2 main compartments might be flooded without in any way involving the safety the ship"; "the 5 extreme forward compartments were flooded practically immediately". US mechanism sentence: water "overflowed E deck, below which deck the third, fourth, fifth, sixth, seventh, and eighth transverse bulkheads ended, and thus flooded the compartments abaft No. 3 hold." Agrees with BR (B2, F4).
- B8 US quotes Ismay: "especially constructed [to] float with her two largest watertight compartments full of water" (transcription has a missing "to"; quote without it or paraphrase).

## Collision and damage
- D1 Collision at 11.40 p.m. (ship's time), damage "to the bottom of the starboard side ... at about 10 feet above the level of the keel"; damage in forepeak, No. 1, 2, 3 holds, No. 6 and No. 5 boiler rooms; "extended over a length of about 300 ft." (BR Extent).
- D2 "As the ship was moving at over 20 knots, she would have passed through 300 ft. in less than 10 seconds, so that the damage was done in about this time." (BR Time). **Hook candidate.**
- D3 Lookout gong + "Iceberg right ahead"; Murdoch: "Hard-a-starboard" (old helm order = turn the bow to port), "Stop. Full speed astern"; ship turned ~2 points to port; Olympic trials: ~37 s for that turn, iceberg sighted at about 500 yards; Murdoch closed the watertight doors (BR Collision, quoting Murdoch's reply).
- D4 Wilding: total opening "somewhere about 12 square feet"; foremost to aftermost puncture about 500 ft (WIL wording; BR says 300 ft for the damage length; state the difference or use BR); average width "only about three-quarters of an inch"; "it must have been in places, that is, not a continuous rip". Water head at start about 25 ft. (WIL 20422-23). **Key surprise: not a giant gash.**
- D5 1996 sonar survey (Discovery Channel expedition, SNAME panel adviser Garzke): bow mired in mud; "a series of six thin openings across the Titanic's starboard hull"; total "about 12 to 13 square feet" (DN). NIST page: "six thin tears ... one square meter (12 square feet)". PM: Hackett & Bedford "showed that the initial flooding area was only 12 square feet". DN also: Wilding had proposed small, uncontinuous damage in 1912 and "His testimony was widely ignored" (journalist's claim, do not narrate as fact). **Wilding's 1912 estimate matched the 1996 measurement: strong reveal, S-level; attribute.**

## Flooding sequence
- F1 First 10 min: water "about 14 feet above the keel in all these compartments except No. 5 boiler room"; 8 ft above double bottom in No. 6 boiler room after 10 min; No. 5 leak like "an ordinary fire hose", stopped behind a bunker door (BR Flooding, Gradual Effect).
- F2 Wilding: forepeak, holds 1-3 and No. 6 flooded to the waterline means "about 16,000 tons of water", reached in "about 40 minutes" (his estimate) (WIL 20422).
- F3 No. 6 boiler room "probably reached the top of the bulkhead ... at the level of E deck, in about one hour"; bunker door in No. 5 burst about an hour after the collision (BR Gradual Effect).
- F4 **Core mechanism (BR Observations):** "any three of the four forward compartments could have been flooded ... without sinking the ship to the top of her bulkheads"; even all four forward ones flooded, she would have floated; "she could not remain afloat with the four forward compartments and the forward boiler room (No. 6) also flooded." Five flooded -> water rises "above the bulkhead at the after end of ... (No. 6) and to flow over into the next boiler room (No. 5) ... and so on in succession ... till the ship would ultimately fill and sink."
- F5 Inflow rate was one "with which the ship's pumps could not possibly have coped, so that the damage done to these five compartments alone inevitably sealed the doom of the ship"; even with all pumps working "they could not have saved the ship or prolonged her life to any appreciable extent" (BR Observations).
- F6 Watertight doors: no "appreciable effect upon the sinking"; shut "in good time"; leaving some open aft might even have lengthened her life a little (BR Additional Subdivision, Observations).
- F7 No. 4 boiler room: water from under the floor 1 h 40 min after the collision, small amounts; no water aft of No. 4 at 1.20 a.m. (BR Gradual Effect).
- F8 Final: distress signals until about 1.45 a.m.; stern rose, propellers clear; ship "attained the perpendicular"; disappeared "at 2.20 a.m."; foundered in "two hours and forty minutes" (BR Final Effect, Collision).

## What would have saved her (inquiry's advisers, counterfactual; say "the inquiry was advised")
- C1 Watertight bulkhead deck: with the compartments forward of No. 4 flooded, she "would have remained afloat if the bulkhead deck had been a watertight deck" (BR Additional Subdivision).
- C2 Bulkhead abaft No. 5 carried to C deck: she "would have remained afloat" with the compartments certainly known to be damaged (BR, citing Scarrott 518).
- C3 Longitudinal subdivision: she "would have been able ... to remain afloat, though with a list" correctable by ballast (BR).
- C4 Double bottom higher up the sides: some boiler rooms "would probably not then have been flooded" (BR).

## Conflict with the inquiry: did she break in two?
- X1 BR Final Effect: "The ship did not break in two" (citing Lightoller 14075).
- X2 Found 1 Sept 1985 by WHOI (Ballard) and IFREMER (Michel) (WHOI). NOAA: "When Titanic broke apart and sank, as has been known since its discovery, the bow and stern tore apart and sank separately"; two bottom sections with the keel found later. Distance between bow and stern: summaries differ (about 600 m vs 400 m): **no number in the video**.

- X3 Frederick Scott, greaser, British Inquiry day 6, Q5673-5681 (P): "the ship started breaking up"; "she broke off at the after-funnel"; "just aft of the last funnel". https://www.titanicinquiry.org/BOTInq/BOTInq06Scott01.php

## Why the seams opened (contested; present as debate, not as fact)
- R0 DN (1996-97 team): "The flooding was caused by failure of rivets in the area of the ship-iceberg collision"; riveted lap seams "only 27 percent" joint efficiency vs welded today; "Nineteen of 48 wrought-iron rivets retrieved ... elevated slag content". PM: "Titanic's hull steel wasn't brittle, as first theorized in 1993." NIST/Foecke: steel transition temperature high, rivets brittle. So: researchers agree the iceberg opened seams rather than a long gash; how much the rivet quality mattered is debated.
- R1 Foecke (NIST, 1998): rivet wrought iron had about three times today's allowed slag; brittle in cold; suggests rivet heads broke, plates separated (NIST page). 3 million rivets (NIST).
- R2 Counter-views seen only in search snippets (Garzke/SNAME: wrought iron was common practice; Livingstone: ship did not sink fast) -> read originals before use.
- R3 NIST page: "Experts believe" a head-on hit would likely have kept her afloat. Unattributed; do not use as fact.

## Human cost (context only, plain numbers)
- H1 BR: "loss of 1,490 lives"; saved "711 out of 2,201". US table: total 2,223 aboard, 706 saved, 1,517 lost. **Narrate: "about fifteen hundred people died"; on screen both figures with their source.**
- H2 Lifeboats: BR 20 boats "for 1,178 persons"; US "lifeboats ... for 1,176 persons, while but 706 were saved"; davits could handle 48 boats (US). Context only.
- H3 US recommendation after the disaster: bulkheads "so spaced that any two adjacent compartments ... may be flooded" and forward/aft bulkheads "continued watertight vertically to the uppermost continuous structural deck" (US recommendations).

## Story notes (for step 2, not facts)
- ABT draft: The Titanic was built to float with any two compartments flooded, AND even four, BUT the iceberg opened six in under ten seconds and the walls between them stopped at E deck, SO water spilled from one compartment into the next until she sank.
- Hook candidates: (a) "less than ten seconds" (D2) on a moving cutaway; (b) "about 12 square feet" (D4) vs a 269 m ship (length: still to source); (c) quiz: how many flooded compartments could she survive? Answer by 45 s: four (F4).
- Ice-cube tray picture: our own illustration of F4; label "simplified".
- Climax: the 1912 report said she did not break in two (X1); the 1985 wreck shows two sections (X2). Use only after X2 has a primary source.
