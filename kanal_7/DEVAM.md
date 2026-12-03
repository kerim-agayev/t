# Channel 7 handoff (2026-12-03, 28th handoff): video 5, Titanic (#5): FINAL DONE and checked, next = user watches and publishes

Language: talk to the user only in Turkish (short, few tokens); all files in English. No parallel agents unless asked.

## Task
User: Titanic video (#5). Script approved; stills approved with "onaylıyorum, kapak A, sese geç" (2026-12-03). Continue to draft, final and checks.

## Decisions and approvals
- **Approved:** scope, `005-titanic/SCRIPT.md`, stills, PAKET, **thumbnail A** "WALLS TOO SHORT", title "The Holes That Sank the Titanic Added Up to 12 Square Feet" (Test & Compare: "The Titanic Could Float With 4 Compartments Flooded. It Had 6"). Audio and video are allowed (Approval 1 given).
- Independent reviewer subagent was declined (user only said "onaylıyorum"): state it in the delivery notes.
- Screen deviations from SCRIPT (shown to user with the stills): line 36 pumps = board; quotes on typeset cards; seabed = schematic.

## Read first
`005-titanic/SCRIPT.md`, `005-titanic/PAKET.md`, `005-titanic/video/rows.js` (rows 1-53 = lines 1-53, 54 = line 53b, 55-62 = lines 54-61, 63 = outro, 64-66 = thumbnails), `005-titanic/video/engine.js` `model()` (loop playback).

## Done
- Stills `video/kareler/001-066.jpg`, `kareler_sheet.jpg`, `kapak_A/B/C.png`, `PAKET.md`, `HAKLAR.md` (used assets: Stuart photo PD, archive.org 1912 report scan pages).
- Audio: ElevenLabs key 2 (credits before: key 1 3,909, key 2 11,272), voice Daniel; `ses/S*_n.mp3` (62), `sahneler.py` (from `ses_hazirla.py`; ARA S7_7 = 12.5 s outro). Transcription check (small.en + medium.en): all lines match (only number spelling, "C deck"="sea deck").
- `zaman.json` final 8:47.7 (527.7 s incl. outro), `altyazi.srt`, `media/anlatim.wav`; `video/outro.py` already added row 63 (rerun it after every `zaman.py`).
- Root `005-titanic/index.html` (base video/) for the kanal_5 renderer.

## Draft DONE (2026-12-03)
- Blender loops all rendered (10 x 81 frames, `render/seq_all.js`). `005-titanic/taslak.mp4` 8:47.7.
- `media/anlatim.wav` is now stereo (mono copy `anlatim_mono.wav`): ffmpeg 9.1 hangs on mono->AAC 192k.
- Freeze fixes: `engine.js` doc() linear push all row; row 22 camera drift. freezedetect on the draft: **0 hits**.
- Pacing audit (user chose option B: fix worst spots only): `punch()` hard punch-ins in rows 1-3, 13, 23, 48, 56, 57; row 55 now the b2s model (no new label). Audit after: 1 of 6 pass (still 78.7 %, 8.9 new pictures/min, first 20 s 7, longest no-new-picture 25.3 s at 7:32 = dark boards rows 56-57 where punch-ins stay under the audit's cut threshold 8; loudness -16.3 LUFS -> normalise to -14 in the final). `taslak.audit.json`.

## FINAL DONE (2026-12-03)
- `005-titanic/video.mp4` 8:47.7, 186 MB (loudnorm -14.1 LUFS, peak -1.9 dBTP); `video_kucuk.mp4` 78 MB (crf 24) for GitHub.
- Checks done: freezedetect 0; full decode OK; no black; only silence = 14.8 s wordless outro; frame per line (63) and 8 transition frames viewed; sync (faster-whisper): first-word offset -0.05 s on all lines, 7 flags are number spelling / mishearings only ("forepeak"->"four-peak", "crossed"->"cross", "At over"->"and over", "were opened"->"were open"; same audio passed small.en+medium.en before). Pacing audit final: 2 of 6 (loudness, peak pass; still 77 %, 8.9 pics/min, first 20 s 7: user chose option B). Chapters in PAKET.
- Not done: user must watch/listen the whole video (tone, tags, punch-in feel); independent reviewer subagent was declined.

## Next steps
User watches, then publishes (PAKET checklist incl. altered/synthetic content rule on publish day). Commit/push only on request.

## Rules to keep (sensitive event)
No people in any 3D or drawing of the sinking; no dramatised impact; casualties as plain numbers (1,490 BR / 1,517 US). 3D looks like a model with the `reconstruction` label. No freezes >= 2 s. One heavy job at a time (wait for Blender before the draft).

## Not verified / limits
SNAME 1997 paper and Hackett & Bedford not read (sonar figures via Deseret News 1997, Professional Mariner, NIST; attributed). Wilding and Scott testimony checked on titanicinquiry.org only. BR "attained the perpendicular" vs modern break-up accounts not researched ("by the inquiry's account"). Bow-stern distance not stated. The model uses compartment lengths summing to 850 ft while the screen says "882 ft ship" (US overall length); model is labelled simplified. Claude cannot listen: user checks tone and tags (PAKET listen list).

## Channel (pending user)
- Video 4 `004-iraq-2003`: produced; user to watch and publish. Video 3 published; retention check once 7+ days public.
- Uncommitted: `005-titanic/` (scratch/ local work), this file. Commit only on request.
