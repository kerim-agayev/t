# Channel 7 handoff (2026-12-03, 26th handoff): video 5, Titanic (#5): script APPROVED, next = stills

Language: talk to the user only in Turkish (short, few tokens); all files in English. No parallel agents unless asked.

## Task
User: research the Titanic topic (#5, rank 1 in production order), complete the gaps, write the script with the needed skills (done), then "onaylıyorum, resimlere geç" (2026-12-03): go to step 5, stills.

## Decisions and approvals
- **Approved (2026-12-03):** scope (flooding mechanism only; lifeboats/Californian/speed as one-line context), `005-titanic/SCRIPT.md` (62 lines, ~8:40 + 12 s outro), outline/title/thumbnail in `005-titanic/SENARYO.md`. Title recommended "The Holes That Sank the Titanic Added Up to 12 Square Feet" (94), Test & Compare "The Titanic Could Float With 4 Compartments Flooded. It Had 6" (92); thumbnail A "WALLS TOO SHORT" recommended (user did not pick explicitly: show A/B/C with the stills).
- Independent reviewer subagent (strict rule 1): asked, user answered only "onaylıyorum" -> treated as declined like video 4; say so in the delivery notes.
- Not approved yet: stills, thumbnails, PAKET (Approval 1). No ElevenLabs audio, no video before that.

## Read first
`005-titanic/SCRIPT.md` (lines, screen codes B/3/D/Q/K/P, sources), `005-titanic/SENARYO.md`, `005-titanic/HAKLAR.md`. `ARASTIRMA.md` only when a fact needs checking (local source texts in `005-titanic/scratch/`: `bot*.txt` British report sections, `us*.txt` Senate report, `m1.txt` 1912 printed scan text, `BOTInq19Wilding03.txt`, `BOTInq06Scott01.txt`, `deseret.txt`, `pm.txt`, `nist.txt`, `noaa10.txt`).

## Next steps
1. Open skills `blender-kutuphanesi`, `still-image-editing`, `hareketli-sahne` (and check `C:\Users\user\Desktop\my_documents\blender_files\KATALOG.md` for a ship/water/material asset; record any use in HAKLAR.md).
2. Copy the engine from `004-iraq-2003/video/` (`engine.js`, `render.mjs`, `rows.js` pattern, `sheet.py`, `sheetl.py`, `fake_zaman.py`, `index.html`) into `005-titanic/video/`; write `rows.js` for the 62 lines + outro + 3 thumbnail rows. Placeholder `zaman.json` via `fake_zaman.py`.
3. Blender model script `005-titanic/video/ti_models.py` (CPU only): simplified hull cutaway with 16 compartments, 15 bulkheads with correct top decks (A->C, B->D, C..J->E, K..P->D; compartment lengths in BR WC table, `scratch/botRepWC.txt`), E-deck line, blue water volumes per compartment, six red slits; clearly a model, `reconstruction, simplified` label, no people. Stills for B1-B5 first; sequences only after approval.
4. Three.js: hull schematic + 12 sq ft square, top-down turn, seabed map with bow/stern, four "what if" variants. Board (K) and document (D/Q) frames as in video 4.
5. Documents: 1912 report pages (archive.org scan `losssteamshipti00titgoog`, pages: Time of damage, Observations, Final effect, Numbers saved; US report recommendation), Wilding Q20422, Scott Q5679-5681; confirm scan licence/source in HAKLAR.md. Photo: Commons `File:RMS_Titanic_3.jpg` (Stuart, PD). Avoid Francis Browne photos (EU copyright to 2031).
6. Render all stills `video/kareler/NNN.jpg`, contact sheet, look at every frame (text overlap, bottom 15% free), thumbnails `kapak_A/B/C.png`, write `PAKET.md` (title, description with sources, chapters placeholder, rights, publish checklist incl. synthetic-content setting, end screen). Then Approval 1.
7. After approval: credit query (two keys in `../.env`, query both; voice Daniel `onwK4e9ZLuTAKqWW03F9`), audio + transcription check, Blender sequences (moving 3D, 1-2 h budget), draft, freeze check, final, checks.

## Rules to keep (sensitive event)
No people in any 3D or drawing of the sinking; no dramatised impact (collision as schematic only); casualties as plain numbers (1,490 BR / 1,517 US). 3D looks like a model with `reconstruction` label. Moving 3D within 0-5 s (line 1). No camera freezes >= 2 s.

## Not verified / limits
SNAME 1997 panel paper and Hackett & Bedford not read (1996 sonar figures via Deseret News 1997, Professional Mariner, NIST page: attributed in narration). Wilding testimony checked on titanicinquiry.org only. BR "attained the perpendicular" vs modern break-up accounts not researched (narration says "by the inquiry's account"). Bow-stern distance not stated (sources differ).

## Channel (pending user)
- Video 4 `004-iraq-2003`: produced; user to watch/listen (PAKET listen list) and publish. Home PC copies `video_kucuk.mp4` as `videolar/kanal 7/04 - iraq 2003.mp4`.
- Video 3: published. YouTube stats: retention check per `CLAUDE.md` experiment once 7+ days public.
- Nothing running. Uncommitted: `005-titanic/` (scratch/ is local work), this file. Commit only on request.
