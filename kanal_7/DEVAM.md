# Channel 7 handoff (2026-12-01, 15th handoff): Sputnik, voice done, animation next

Language: talk to the user only in Turkish (short, few tokens); all files in English.

## Task (user, 2026-12-01)
Topic #27 "Sputnik: Why Did One Small Satellite Cause Alarm?". Video 1 feedback: static 3D disliked; this time moving, active, constantly changing, using the Blender skills.

## Read first
1. `kanal_7/CLAUDE.md`
2. `002-sputnik/SENARYO.md`, `PAKET.md`, `HAREKET_PLANI.md`

## Done
- Research, script (83 rows, about 9:30 estimated), independent review, findings applied.
- Rights: `HAKLAR.md` (files viewed, `foto/`).
- 3D models `video/models.py` (every shot is a function of u: subject + camera move) -> `video/render/*.png`, `labels.js`.
- 83 stills `video/kare.html` (`R_[n]`, `?n=`; thumbnails 101-103) -> `node render.mjs [rows]`, `python sayfa.py` (Python: `../../../kanal_4/.venv`) -> `video/kareler/`. All sheets looked at (thumbnail size), fixes re-checked; rows 46/63 text fix re-rendered but not looked at.
- Thumbnails `kapak_A/B/C.png`, `PAKET.md`.

## Approvals
**Approval 1 given by the user on 2026-12-01:** script + stills, title 1, thumbnail A.

## Voice (done 2026-12-01)
83 sentences in `002-sputnik/ses/` (Daniel, `eleven_v4`, 33 tags), 567.9 s of speech. Built by `002-sputnik/ses_hazirla.py` (one pronunciation override, S7_5 "poll-ster"). Key 2 used, 30893 credits left (key 1: 3909).
Audio check: base.en all, small.en flagged, medium.en doubtful ones. Remaining differences are number format / spelling; S3_8 heard "polish" for "polished" and S4_4 "Tyura-Tam" as "Tayuratam": the user should listen to both. Emotion and pronunciation were not listened to.

## Next steps
1. Animate (pipeline below), draft, final, frame and sync checks.

## Pipeline
Animation: sequences per Blender shot (`models.py -- r03:0.0 ...` overwrites `<shot>.png`: add a frame-output argument first), Three.js globe rows kept live in `window.seek(t)` (see `001-berlin-wall/anim.py` + `anim.js`, `test.html`). Then `zaman.py` -> page -> `sh araclar/paralel.sh <folder> ../kanal_4/.venv/Scripts/python` (from `kanal_5/`) -> `final_kontrol.py`. Blender 5.1, RTX 3060. `.env` has two ElevenLabs keys; query both.

## Not verified
Original newspaper pages (row 51); operational submarine use of Transit (row 78 says "designed to"); other GPS predecessors (row 79); smoothness of the test clip in real time. Model dimensions beyond those in `models.py` header are approximate.

## Other
- Video 1 `001-berlin-wall`: produced and pushed, waiting for the user to watch. Channel name not chosen.
- Nothing running. `002-sputnik/` (with renders and stills), this file and `kanal_7/CLAUDE.md` pushed to GitHub 2026-12-01 on user request.
