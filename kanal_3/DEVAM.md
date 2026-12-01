# Channel 3 handover (2026-12-01): video 2 delivered, user to watch

## Task (user's words)
"Video 2 approval: title 1, thumbnail A, look 'banker's table', script approved, scene stills approved. Ask permission again for voice and video." Later: both approved ("ikiside onay"), four rewordings approved ("onay"). Last: "let the 9 minutes finish, then stop, write a prompt, we continue tomorrow." Replies in short Turkish, few tokens; files in English.

## Approvals and decisions
- Approved: research, title 1, thumbnail A, look, script, stills, ElevenLabs voice, video render, rewordings k3/x3/y2/y3.
- **Keep the y7 "Next time" teaser in this video only** (user: "this once"). The no-teaser rule applies from video 3 on. Do not trim.
- Not approved / not asked: publishing, commit, push.

## Done (`002-new-money/`)
- Second independent fact check: no must-fix (`ARASTIRMA.md`, Checks). Screen fixes applied in `sahne/sahneler.js`.
- Voice Chris (`iP95p4xoKVk53GoZ742B`, key 2): 75/75 in `sahne/ses/`, checked with `araclar/ses_kontrol.py`; x1 replaced by a take that transcribes "Maybe". Timeline 446.8 s (`sahne/sahne.json`, `sahne/ses.wav`, `sahne/altyazi.srt`).
- All 75 sentence stills of the final timeline viewed (`sahne/stills/s01.png`-`s07.png`).
- `PAKET.md` written (chapters match the timeline).
- Final render finished 2026-11-30: `video.mp4` (ffprobe: 446.8 s = 7:27, 1920x1080, 30 fps, 13405 frames, h264 + aac, 48 MB).

## Final checks and delivery (done 2026-12-01)
- final_kontrol.py, sheets viewed, decode/black/silence/loudness checked; results in 002-new-money/PAKET.md.
- kapak.png (thumbnail A, via ornek_kare/index.html?kapak), altyazi.srt, ses/ copy made.
- Desktop copy: videolar/kanal 3---/02 - banks dont simply lend out your savings.mp4 (hash identical).

## Next steps
1. (done 2026-12-01) Loudness raised to -16.1 LUFS, Desktop copy updated (see 002-new-money/PAKET.md). Video 1 raised too (-16.0 LUFS, Desktop copy updated; see 001-nash/PAKET.md).
2. User watches and listens, then publishes with PAKET.md.
3. Notes, thumbnails and subtitles committed and pushed 2026-12-01 (`002-new-money/ses/` is a local copy of `sahne/ses/`, not committed); further commits only on request.

## Not verified / limits
- Claude cannot hear the audio or watch in real time. Ask the user to listen to names (Noor, Demiralp, Koç, Faure, Gersbach) and x1 "Maybe".
- S6 (Faure and Gersbach): abstract only. Selgin's opposing view not read. Description and pinned comment not independently checked. Competitor videos not watched.
- Recheck the Fed 0% reserve requirement on publish day.

## Notes
- This PC is weak: one heavy task at a time (render about 45 min). Set `PYTHONUTF8=1` for `seslendir.py` / `hazirla_sahne.py`. Python: `../kanal_2/.venv/Scripts/python.exe -B`.
- Video 1 still pending (user): watch `001-nash/video.mp4` (a7 "worse place", names in d1), approve channel name, publish with `001-nash/PAKET.md`.
- Video 2 sources and voice files were committed and pushed on 2026-12-01 (videos and `sahne/ses.wav` stay local); further commits only on request.
