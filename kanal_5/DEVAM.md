# Channel 5 handoff (2026-11-30): video 2 continues on the work PC (RTX 3060)

## Status of video 2 (`002-roman-crane/`)
- **Approval 1 NOT given.** The user's reply came empty ("…"), then the user asked to push and move to the work PC. That is not an approval.
- **No ElevenLabs voice yet, no video yet.** Not at final render stage.
- Ready: 73 sentences, draft length 7:43.0, 3D scene, `altyazi.srt`, research, script, package notes, 3 thumbnails.
- Checks: own pass + independent auditor, 4 rounds; findings handled. 73-sentence frame tour 0 warnings. Full `--denetim` (926 samples, 0 warnings) ran before the last two fixes.

## Next steps
1. Read `002-roman-crane/PAKET.md`, and `VIDEO_2_PROMPT.md` sections "Çalışma biçimi" and "Hat" only.
2. Ask for approval 1 (short, in Turkish). Defaults: title 1 "How Did Romans Lift Huge Stones Without Engines?", thumbnail 1 (NO ENGINE), no effects or music, same voice as video 1, 1080p30, render on this work PC.
3. Previews are not in git. If the user wants to look at them: `araclar/zaman.py 002-roman-crane taslak` (free edge-tts), then `araclar/kare.py 002-roman-crane` -> `002-roman-crane/onizleme/sayfa_*.png`.
4. After approval, follow "Hat": credit query -> ElevenLabs -> voice check -> final timing -> align on-screen times to word times -> frame check -> draft checks -> final.
5. Fix during the frame check: `Wheel_3` title sits on the crane pole and ropes.
6. Final render: `sh araclar/paralel.sh 002-roman-crane` (3 scenes in parallel; about 10-15 min for a 6:50 video on that PC). Then `final_kontrol.py ... kare|aralik|teknik|senkron`, `belge.py`, chapters in `PAKET.md`, copy to Desktop `videolar/kanal 5/02 - roman crane.mp4` (ask if the folder is missing), update `CLAUDE.md` status.

## Work PC needs
- `git pull` on `main`.
- `t/.env` with the ElevenLabs key (not in git).
- `kanal_5/.venv`, node, ffmpeg (video 3 was produced there).

## Not verified / open
- The two fixes after audit round 4 (Known_4 "who worked", crowbar geometry) were checked by Claude only.
- Motion (walking, rope run, windlass, crowbar) cannot be checked from stills; check it in the draft and final video.
- Lancaster 1999: publisher abstract only. Trimble 2018: only as quoted in Different Visions. Pierattini and the Mechanical Turk source: abstracts only. Heron not read directly.
- ElevenLabs credit on 11-29: 16,056 left; video 2 needs 6,784 characters. Later work (video 3, other channels) may have used some: query again.
- **Before any ElevenLabs voice:** remove the closing teaser `Close_3` ("Next time: a chess-playing machine...") from `sahneler.py` and its chess-board picture, then rebuild script docs, timeline, `altyazi.srt`, chapters and character count (user rule 2026-11-30, end of `CLAUDE.md`). The AI-voice line in `PAKET.md` is already removed.
- Downloaded source texts were in an old scratchpad and may be gone; links are in `ARASTIRMA.md`.

## Rules
Write only inside `t/kanal_5/` (exception: the `videolar` copy). Do not change 001. Never print `t/.env`. Commit/push only when asked. Do not push video files unless asked. No ElevenLabs voice or video without approval. Do not touch other sessions' processes.
