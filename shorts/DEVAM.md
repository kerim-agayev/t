# Handoff: Shorts for all finished videos - updated 2026-12-02 evening

## Task and decisions (user, 2026-12-02; root `CLAUDE.md` "Shorts")
- 2-3 Shorts per finished long video, channel by channel in order (user: "her kanalda sıra ile devam ederiz"). Native vertical 1080x1920 re-render, never crop. Burned-in word-by-word captions allowed. Reuse verified narration audio; facts only from the video's `ARASTIRMA.md`. No AI notes, no next-video teasers.
- Output: `shorts/<channel folder>/<NNN-name>/short_N.mp4` + `.srt` + `PAKET.md`.
- User approved the look of sample Short 1 (channel 1 video 1) and the 3 segments for video 1; said "do Short 2 and 3".

## Pipeline (built this session)
- `shorts/yap.py <short folder> <Scene> [kare]`: runs Manim (`kanal/.venv`) on `dikey.py`, `kare` = 270x480 draft + `<Scene>_kareler.png` (1 still/s); final = Whisper (small.en) word times -> caption fix against script text (`media/<Scene>.txt`) -> ASS captions (Arial Black 84 px, groups of 3, spoken word yellow, y=1290 px) -> `short<N>.mp4` at -14 LUFS + `<Scene>.srt`.
  Run: `PYTHONUTF8=1 uv run --no-project -p 3.13 --with faster-whisper python -X utf8 shorts/yap.py shorts/kanal/001-black-holes Short1`
  Word times of one mp3 (to cut a sentence): `... shorts/yap.py kelime <mp3>`.
- `shorts/kanal/dikey_tahta.py`: `Dikey(Tahta)` 9x16 frame; `say("Scene_i", steps, metin=...)` plays the long video's `ses/Scene_i.mp3` (or a local cut `ses/<name>.wav`); `label("a|b")` multi-line; title at y 6.4. Safe area: drawings y -1.9..6.6, x +-3.3; captions ~y -2.75.
- Gotcha: in this Git Bash, backslash escapes inside heredocs got mangled (`\n` became a real newline). Use the Edit tool for code with backslashes.

## Status
- `shorts/kanal/001-black-holes/`: `dikey.py` has Short1 (Fall, 32 s), Short2 (What_4 + Rule, ~38 s), Short3 (Monster/TON 618, ~46 s). Stills checked. `PAKET.md` written (titles 92/94/94, descriptions, sources, Studio checklist).
- Final re-render with caption fix DONE (short1 32.1 s, short2 37.6 s, short3 45.9 s; fixes: was->were, centre->center). Video 1 Shorts are finished; user has not watched them yet.
- Short 1 cut: Fall_5 cut at 1.85 s ("...come back,"), `ses/Fall_5a.wav`; the user should listen to check it.

## Next
1. Finish video 1 (above), report to the user (paths, what Claude could not check: listening, real-time watching).
2. Channel 1 videos 2 (`002-voyager`), 3 (`003-moon`), 4 (`004-star-distance`): pick 2-3 segments each from `altyazi.srt`/`sahneler.py` TEXT, show the list, then build. Videos 3+ use `kalem.py` (Defter style): `Dikey` subclasses `Tahta`; a Defter variant may be needed.
3. Then channels 5, 7, 8 (and others with finished videos) in order.
- Not committed (push only when the user asks).
