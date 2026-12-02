# Channel 7 handoff (2026-12-02, 25th handoff): video 4, Iraq 2003 (#46): PRODUCED, user to watch

## Produced (2026-12-02)
User said continue after stills (Approval 1). Audio: ElevenLabs key 2, Daniel, 65 lines; transcription check: only number/spelling format diffs; S5_7 ([softly]) +4 dB. `zaman.json` final, 9:36. Blender sequences (12 rows, 983 frames) rendered with GPU under `video/gpu_guard.ps1` (user asked; max 63 C, no driver event). Final `video.mp4` (1920x1080, 115 MB) and `video_kucuk.mp4` (crf 24, 66 MB, for GitHub). Checks: technical (no black, freezes 2-5.6 s on page rows, -16.5 LUFS), 65 sentence-end frames viewed, interval frames viewed (low res), sync whisper OK (4 format diffs). Fixed row 51 late text, S4 re-rendered. Desktop `videolar/kanal 7` missing on this PC (home PC copies `video_kucuk.mp4` as `04 - iraq 2003.mp4`). User: 3D amount is enough (2026-12-02). Next: user watches/listens (PAKET listen list), publish; commit/push only on request.

## Older notes (step 5)

Language: talk to the user only in Turkish (short, few tokens); all files in English. No parallel agents (user scolded); reviewer agent declined by user.

## State
Script approved + own verification pass done (`004-iraq-2003/SCRIPT.md`, 65 lines, about 10.9 min estimated). **Step 5 done this session:**
- Engine copied from 003 into `004-iraq-2003/video/` (`engine.js` without map/relief, `rows.js` = 65 rows + 3 thumbnail rows 66-68, `render.mjs`, `sheet.py`, `sheetl.py n n n` custom contact sheet). Placeholder `zaman.json` from `fake_zaman.py` (13.7 chars/s; replaced after audio).
- Robb pages rendered by `prep_pages.py` -> `kaynak/png/pNNN.png` + `video/marks.json` (highlight boxes). **Page images viewed** for p3, 28, 65, 69, 93, 108 (quotes R1, R2, R7, R11, R13 match). R3 is the Commission charter text, now used on row 5.
- Blender stills (`video/iq_models.py`, CPU, ~8 s each): b1 cut tube, b2c centrifuge housing + rotor, b2r rocket, b3 truck + rail car. Output `video/render/`.
- Stills: `video/kareler/001..068.jpg` (`node render.mjs [rows]`), thumbnails `kapak_A/B/C.png` (A recommended), `PAKET.md`, `HAKLAR.md` written. Rejected/known flaws: rail car mostly hidden behind the truck in b3 (rows 37, 48); row 29 circle covers only "forged documents" (banner text "transparently forged documents"); models use generic placeholder sizes, labelled simplified.
- Skills: `hikaye-senaryo` used earlier; `still-image-editing` and `blender-kutuphanesi` NOT opened this session (mentioned to user).

## Next
1. User approves stills, thumbnails, PAKET (Approval 1). Fix what they ask.
2. Then: credit query (two keys in `../.env`, query both; voice Daniel `onwK4e9ZLuTAKqWW03F9`), audio (`ses_hazirla.py` from 003 as pattern; DUYGU tags), audio transcription check (`../kanal_5/araclar/`), real `zaman.json`.
3. Blender sequences (moving 3D, `seq` mode still to write in `iq_models.py`: rotation swing + camera orbit exist in `upd(u,t)`), render 3 in parallel, CPU only, 1-2 h budget. Rows with b1/b2c/b2r/b3 use `window.SEQ` after that.
4. Draft, final, frame and sync checks, `altyazi.srt`, chapters in `PAKET.md`, copy to Desktop `videolar/kanal 7/04 - iraq 2003.mp4` (ask if the folder is missing).

## Rules to keep
No accusations of lying; the Commission found no instance of analysts changing judgments under pressure and did not review how policymakers used intelligence. Scope excludes the al-Qaeda link, UK dossier, the war. No war or casualty images, no press/agency images. No ElevenLabs audio and no video before Approval 1. 3D early + alternating (channel 7 CLAUDE.md experiment).

## Not verified / limits
Quotes verified from PDF text and (for the six pages above) page images. Not read: SSCI 2004 report (403), the October 2002 NIE, the Duelfer (ISG) report, the IAEA statement (all via the Commission's quotes), the Guardian 2011 article (via NPR), Butler, Chilcot, critics of the Commission. `scratch/robb.pdf` is local only (re-download from the govinfo URL if missing).

## Channel (pending user)
- Video 3 `003-hiroshima`: published; custom thumbnail needed phone verification. Home PC: copy `video_kucuk.mp4` to Desktop `videolar/kanal 7/03 - hiroshima.mp4`. Listen-check list in its `PAKET.md`.
- YouTube stats: `analiz/youtube_stats.py` needs `~/.youtube_stats/client_secret.json`; user said "forget it for now". Alternative: Studio screenshots at 7 days (about 8 Dec).
- Videos 1 and 2: `youtube_aciklama.txt` files untracked (not mine; leave).

## Other
Nothing running. Uncommitted: `004-iraq-2003/` (scratch/ and video/render, kareler are local work files; do not commit the PDF), this file. Commit only on request.
