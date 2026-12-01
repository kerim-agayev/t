# Channel 3 handover (2026-11-30): video 2 rendered, final checks pending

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
- Final render finished 2026-11-30: `video.mp4` (ffprobe: 446.8 s = 7:27, 1920x1080, 30 fps, 13405 frames, h264 + aac, 48 MB). Not yet checked by `final_kontrol.py`, not copied to the Desktop.

## Next steps
1. (done) Render verified with ffprobe.
2. Copy `sahne/ses/*.mp3` to `ses/` (final_kontrol expects `<folder>/ses/`) and `sahne/altyazi.srt` to `altyazi.srt`.
3. From `kanal_3/`: `PYTHONUTF8=1 uv run --no-project -p 3.13 --with faster-whisper --with pillow python -X utf8 -I araclar/final_kontrol.py 002-new-money` (may exceed 10 min on this PC: run in background). View every sheet in `sahne/stills/final/` (sentence frames and transitions); recheck flagged sentences.
4. Thumbnail `kapak.png` 1280x720: variant A is `thumb('A', ...)` in `ornek_kare/index.html`; render it alone with `.claude/skills/cizgi-karakter/motor/render.mjs --stills 0 --width 1280 --height 720`, then view it.
5. Copy the video to `C:/Users/Karim/Desktop/videolar/kanal 3/02 - banks dont simply lend out your savings.mp4`, verify size/hash.
6. Update `PAKET.md` if anything differs; deliver in short Turkish with the path and what was not checked.

## Not verified / limits
- Claude cannot hear the audio or watch in real time. Ask the user to listen to names (Noor, Demiralp, Koç, Faure, Gersbach) and x1 "Maybe".
- S6 (Faure and Gersbach): abstract only. Selgin's opposing view not read. Description and pinned comment not independently checked. Competitor videos not watched.
- Recheck the Fed 0% reserve requirement on publish day.

## Notes
- This PC is weak: one heavy task at a time (render about 45 min). Set `PYTHONUTF8=1` for `seslendir.py` / `hazirla_sahne.py`. Python: `../kanal_2/.venv/Scripts/python.exe -B`.
- Video 1 still pending (user): watch `001-nash/video.mp4` (a7 "worse place", names in d1), approve channel name, publish with `001-nash/PAKET.md`.
- Video 2 sources and voice files were committed and pushed on 2026-12-01 (videos and `sahne/ses.wav` stay local); further commits only on request.
