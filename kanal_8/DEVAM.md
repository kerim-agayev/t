# Handoff: channel 8 - 2026-12-02 (session 4)

## Task (user's words, translated)
"Start on channel 8: Rosetta Stone, 1822 - how did Champollion solve a script unread for 1,400 years? (spine: mechanism)". User: continue with Rosetta (video 2) first; video 1 waits.

## Video 2: `002-rosetta-stone/` (active)
Read: `002-rosetta-stone/SENARYO.md` (flow + full narration), `002-rosetta-stone/stil/stil.html` (approved style), `001-puppetry/lib/main.js` + `001-puppetry/lib/shots.js` header (pipeline to copy). Open `ARASTIRMA.md` / `HAKLAR.md` only to check a fact or a licence.

### Approved (user, 2026-12-02)
- Flow, title **"Why the Rosetta Stone Took 23 Years to Crack"** (95; runners-up in SENARYO.md for Test & Compare), thumbnail A (3D stone, glowing cartouche, text "ONE NAME").
- Narration (SENARYO.md "3-4. Narration", 1,339 words, ~9:34 at 140 wpm): own CHECK pass (ARASTIRMA sect. 10) + independent reviewer (63 groups, 10 fixed). Approval 1 for text is given.
- Style frame `stil/stil.html` -> `stil/kare/*.png`: 3D stone (face + outline from PD Jomard 1822 engraving via `stil/prep.py`; bands glow; labels right) and cartouche tiles on aged paper (Noto Sans Egyptian Hieroglyphs, OFL; gold match lines; teal note for the T puzzle). Same colours/fonts as video 1.

### Done in session 5 (2026-12-02)
- `sahneler.py` (63 lines, DUYGU, SESLE built from a pronunciation map, `ARA = {'End_8': 12}` = wordless end-screen outro), draft timing `zaman.json` (edge-tts, 9:31 incl. outro; edge-tts often fails with NoAudioReceived: just rerun `zaman.py`, it resumes).
- `index.html` + `lib/` (main/kit/map/paper copied from video 1; `sets.js` = stone, tiles, obelisk; map bounds -18..48 E, 14..64 N + Natural Earth Nile; `shots.js` one shot per line). Images: `indir.py` -> `media/img/` (licences logged in HAKLAR.md "Used in the scene stills").
- Stills `onizleme/sayfa_1..6.png` checked page by page and fixed; **awaiting user approval**. Not done: back view of the stone, Rosetta town plate (downloaded, unused), cover `COVER` is empty.

### Done in session 5, part 2 (user approved stills, 2026-12-02)
- Cover `kapak_A.png` (stone, Ptolemy ring glowing gold, "ONE NAME"; `?cover=A`). `PAKET.md` written (chapters from final timing, credits, checklist).
- ElevenLabs audio `ses/` (Daniel, key 2; ~6,800 credits left on key 2 after this). Transcription check done: only number/name spellings differ; Silence_5 and Ramesses_1 regenerated via SESLE overrides at the end of `sahneler.py`. Champollion is heard as "Shom-pol-yon" (variously transcribed): user should listen.
- Final timeline `zaman.json` + `altyazi.srt`: 10:24 incl. 12 s outro. Draft `taslak.mp4` done 18:31 (10:24, 20 MB); user has not watched it yet.

### Done 2026-12-03 (session 6)
- Final `video.mp4` (10:24, 1080p30, yuv420p tv, 218 MB) + `video_kucuk.mp4` (crf 24, 96.8 MiB, for GitHub). Logs: `final_log.txt`, `kontrol_log.txt`.
- Checks: full decode clean, no black, loudness -16.2 LUFS, sync OK (24 flagged lines = number/name spellings; Names_1 "1815/Philae" and Silence_5 "son"="sun" re-checked with medium.en: fine).
- Static stretches >=2 s found (longest: Names_10 12.7 s at 6:56, End_0 9.7 s, Names_4 9.6 s, End_1 9.3 s, Silence_4 8.7 s). User (2026-12-03): video 2 is DONE as is (no motion or hook fixes). New videos follow skills `izleyici-tutma` + `hareketli-sahne` (made from this video's mistakes). User still watches the final before publishing (PAKET.md checklist).

### Tomorrow (old list, in order, one heavy job at a time)
1. User watches `taslak.mp4` (done, 10:24) and gives notes.
2. (done 18:34) `zaman.py` now splits long lines into cues of max 2 x 42 chars timed by character share: 125 cues, zaman.json unchanged. Video 1 gets the same split when its `zaman.py final` is rerun.
3. Final: `../kanal/.venv/Scripts/python -u araclar/video.py 002-rosetta-stone final` (background), then `araclar/final_kontrol.py`, small copy if >100 MB (`ffmpeg -crf 24 -tune animation`).
3b. `araclar/video.py` writes yuvj420p (full range): the user could not open `taslak.mp4` on Windows; `taslak_oynat.mp4` (yuv420p, tv range) works around it. FIXED 2026-12-03 in `render.mjs` (`scale=out_range=tv,format=yuv420p`, `-color_range tv`); final render started 2026-12-03, log `002-rosetta-stone/final_log.txt`.
4. Video 1 (`001-puppetry`) final is still unfinished (see below); do not run both at once.

### Next steps (old, for reference)
1. (done, see above; keep for reference) Build scene stills (one per sentence end), copying video 1's pipeline into `002-rosetta-stone/`:
   - `sahneler.py` (TEXT = narration split per sentence; scene ids Hook, Silence, Find, Fail, Young, Names, Ramesses, End; DUYGU tags; SESLE for "Champollion", "Åkerblad", "Horapollo", "Kircher", "Dacier", "Huyot", "Esmet-Akhom" if used, "Ra-mes-su", "lion en repos").
   - Timing for stills: `../araclar/zaman.py 002-rosetta-stone taslak` (free edge-tts draft voice) -> `zaman.json`; ElevenLabs only after stills approval (credit query first, Daniel, key 2 `--key2`).
   - `index.html` + `lib/` (copy `001-puppetry/lib/main.js`, `kit.js`, `map.js`, `paper.js`; replace `sets.js` with: `stone` (from stil.html shot A; add broken-top/back views, painted side text only after checking the APK/BM photo), `tiles` (shot B; add Ramesses tiles: sun N5, ms F31, s S29 x2 - Gardiner codes **unverified**, label "simplified"), `obelisk` (plain Philae obelisk + base, `reconstruction`), map (Nile delta Rashid, Philae, Memphis, Abu Simbel, Paris/London). Paper collage: Cogniet portrait, Young portrait, Lettre plate p.54, Précis plates, Roberts Abu Simbel/Philae, Esmet-Akhom photo (CC BY-SA), Gary Todd close-ups (CC0); download each via Commons API and log in HAKLAR.md "Used".
   - `lib/shots.js`: one shot per sentence, 3D in first 10 s, layer change every 20-40 s, bottom 15% free, every on-screen fact from ARASTIRMA.md.
   - Stills: `python araclar/kare.py 002-rosetta-stone` (from `kanal_8/`) -> `onizleme/sayfa_*.png`; look at every page; fix overlaps; show the user.
2. After stills approval: thumbnail (`?cover=A`), PAKET.md (description with credits: APK CC BY 4.0, any CC BY-SA files), ElevenLabs audio, audio transcription check, draft, final (1-2 h budget, one heavy job at a time).

### Unverified (tell the user)
- BM object page never opened (size, granodiorite, painted side texts, find day). Depth ratio of the 3D stone uses WP-RS size (summary).
- Abu Simbel copies "by September 1822" and the meaning of "Ramesses" rest on secondary/summary sources.
- Ramesses Gardiner codes and modern sign names (stool, loaf, lasso) not checked against a sign list.
- Repatriation: re-check 2023-2026 news on publish day.

## Video 1: `001-puppetry/` (paused, unfinished)
`DEVAM.md` session 3 said stills awaited approval, but files show a draft `taslak.mp4` (16:34) and a final render started 17:06 that stopped mid-way (`media/final_1920x1080_30/`: sections up to Glove done, `Modern.mp4.work` incomplete). Ask the user whether the final should be resumed; never run it while another heavy job runs. Remaining items from session 3: split 32 long srt lines, `final_kontrol.py`, PAKET.md credits, thumbnail.

## Rules
No AI notes, no next-video teasers, subtitles only as srt, bottom 15% free, commit/push only on request, desktop copy only on the home PC (this is the work PC: never copy). Do not touch other channels' uncommitted files.
