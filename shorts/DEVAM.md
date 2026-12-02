# Handoff: Shorts for all finished videos - 2026-12-02

## Task (user's words, translated)
"Turn the videos we made into Shorts." Start with channel 1 and go in order; open a `shorts` folder and put all Shorts in it.

## Decisions (user, 2026-12-02; also in root `CLAUDE.md` "Shorts")
- **Native vertical re-render** 1080x1920 of each video's scene code; never crop the 16:9 video.
- **Burned-in captions allowed in Shorts** ("whatever raises retention"): large word-by-word captions in the centre third, clear of the Shorts UI (right edge, bottom ~20%). Long videos keep the no-burned-subtitles rule.
- 2-3 Shorts per finished video, 30-45 s, one question one answer, reuse the verified narration audio (no new ElevenLabs lines unless needed; then credit query first). Facts only from that video's `ARASTIRMA.md`.
- Output: `shorts/<channel folder>/<NNN-name>/short_N.mp4` plus `short_N.srt` and a `PAKET.md` per video (title via `video-basligi` 90+, description, sources, Studio checklist). No AI notes, no next-video teasers.
- Not approved yet: anything. Approval flow: first ONE sample Short (channel 1 video 1) as stills + clip -> user approves the look -> then the rest.

## Read first
- `kanal/CLAUDE.md` (strict rules; channel 1 pipeline is Manim: `kanal/render.py`, `tahta.py`, `kalem.py`, per-video `sahneler.py`, `zaman`/`altyazi.srt`, `ses/`).
- `kanal/001-black-holes/` (`SENARYO.md`, `sahneler.py`, `altyazi.srt`, `PAKET.md`).
- Skills: `shorts` (claude-shorts: transcript scoring, boundary snapping, caption styles; ignore crop/face tracking, setup.sh not run, its Remotion part not installed), `ffmpeg-skill` (export, loudness), `video-basligi`.

## Next steps
1. Read `kanal/render.py` + `001-black-holes/sahneler.py`: find how resolution is set and how to make a 9:16 variant (Manim `config.pixel_width/height`, frame size; text and board layout re-flowed for a tall frame).
2. Pick 2-3 candidate segments (30-45 s, self-contained hook -> answer) from `001-black-holes/altyazi.srt`; show the list to the user with timestamps.
3. Build sample Short 1: vertical scenes for those sentences, cut narration from the video's audio, burn word-by-word captions (word times: faster-whisper word timestamps on the cut audio, as in `kanal_8/araclar/final_kontrol.py`), loudness -14 LUFS. Show stills + mp4 for approval.
4. After approval: remaining Shorts for channel 1 videos 1-4 (005 only if finished), then channel 5, 7, 8 (and others with finished videos) in order.

## Open / not done
- No Shorts made yet. Channel 1 video 5 (`kanal/005-solar-storm/`) status: see `kanal/DEVAM.md` (do not touch its work).
- Session 2026-12-02 also installed 17 third-party skills (git-ignored; list in root `CLAUDE.md` "Skills" + `.gitignore` comments). Not committed: root `CLAUDE.md` + `.gitignore` changes since commit 7911766 (Blender 5.2, skills, Shorts rule). Push only when the user asks.
- earshot needs `pip install` of its package on first use (from the reviewed clone, commit 7a7f7c5).
