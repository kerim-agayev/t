# Channel 7 handoff (2026-12-01, 9th handoff)

Language: talk to the user only in Turkish (short, few tokens); all files in English.

## State: video 1 PRODUCED, waiting for the user to watch it
`001-berlin-wall/video.mp4`: 1920x1080, 30 fps, 9:56 (target was 8:30-9:00), 104 MB, -16.3 LUFS, peak -1.2 dBFS. `altyazi.srt` (62), chapters in `PAKET.md`. Voice Daniel, `eleven_v4`.
Approval 1 given 2026-12-01 (stills, thumbnail A, title 1). Not given: publish. Pushed to GitHub 2026-12-01 on user request: `001-berlin-wall/video_kucuk.mp4` (CRF 24, 58.5 MB, full decode OK, SSIM 0.997 against the original; not viewed) plus `vendor/shot.js`.

## Pipeline
`ses_hazirla.py` (SENARYO.md -> sahneler.py) -> `../kanal_5/araclar/eleven.py` (set ELEVENLABS_VOICE_ID=onwK4e9ZLuTAKqWW03F9) -> `ses_kontrol.py` -> `zaman.py <folder> final` -> `anim.py` (video/kare.html + anim.js -> index.html) -> `sh araclar/paralel.sh <folder> ../kanal_4/.venv/Scripts/python` (about 6 min) -> `final_kontrol.py` teknik / kare / aralik / senkron. One scene again: `video.py <folder> final --sahne S8`.
Needs git-ignored `vendor/` (three.module.min.js, three.core.min.js from vroid/node_modules; shot.js from the still-image-editing skill) and `video/render/*.png`, `foto/buyuk/`.
`ses/S9_3.mp3` was raised 3 dB with ffmpeg (original in `media/ses_eski/`); redo if regenerated.

## Checked
All 62 sentence frames and 3.5 s motion frames viewed; one fault (row 58 blank screen) fixed, S8 re-rendered, three frames of row 58 re-checked (other S8 frames not re-viewed after that re-render). Transcription of every sentence and subtitle sync check. Credits: about 3,500 of 7,584 used (not re-queried).

## Not checked / user must listen
- Audio not heard by Claude. Whisper hears: row 35 (5:15) "a country's" for "the country's"; row 41 (6:26) "a new rule" for "the new rule"; row 57 (9:01) "cross" for "crossed"; also check names (Honecker, Krenz, Schabowski, Jäger, Bornholmer), row 17 "it set off".
- Static holds of 2-6 s on chalk boards (freeze detector); no music or sound effects.
- Before publishing: `PAKET.md` list (death count, links, font terms, Natural Earth, synthetic-content rule, channel name: The Dossier Desk / Case File History / Desk 1900 unanswered).
- Map geometry not independently checked; West-Staaken removed by a straight cut at lon 13.14. Hertle 17:30 chapter not read. AP headline sources differ.

## Next
User watches. Fix what they report. On the home PC copy `video_kucuk.mp4` to Desktop `videolar/kanal 7/01 - how the berlin wall worked.mp4`. Push later changes only on request. Then video 2.

## State of machine
Nothing running. The 104 MB `video.mp4` stays local (git-ignored). Not ours, leave alone: `.claude/skills/` changes, `kanal_4/001-riemann/ses_ornek/`.
