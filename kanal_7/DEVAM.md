# Channel 7 handoff (2026-12-01, 16th handoff): Sputnik, final video ready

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

## Animation (2026-12-01, in progress)
- Timeline built from final voice: `zaman.json`, `altyazi.srt`, `media/anlatim.wav` (10:11.9). `zaman.py` could not check voice staleness (no `ELEVENLABS_VOICE_ID` set).
- `video/models.py`: `-- seq [shot...]` renders frame sequences `video/render/seq/<shot>/` + `<shot>.js` (per-frame labels), skips finished shots. Added camera drift, vapour, spin, flame flicker, r33 split, r16 phrase highlighting; cached Earth sphere (about 1.5 s per frame).
- `python anim.py` (= `video/kare.html` + `globe.js` + `anim.js`) -> `index.html`; **re-run after the render** so it includes the `seq/*.js` scripts. Test stills: `node ../../kanal_5/araclar/render.mjs index.html --stills <t,...> --out <dir>`.
- Boards, collage and globe rows checked on sampled frames (about 40 rows); r75 wave radius fix not re-viewed.

## Final video (2026-12-01)
- `002-sputnik/video.mp4` (10:12, 1080p30, 186 MB) and `video_kucuk.mp4` (90 MB, decodes, same length). r19, r31, r63 fixed and re-rendered. Chapters written into `PAKET.md`.
- Checks: 83 sentence-end frames and 175 interval frames viewed, no problem found; technical check clean (-16.2 LUFS, no black/frozen parts, only the tail silence); sync check 83/83 aligned, 9 flagged (8 are number format / spelling).
- **Open:** `S3_3` (1:46) transcribes as "51 with a power supply" (medium.en too); script says "fifty-one were the power supply". Waiting for the user to listen. If wrong: regenerate that sentence (`kanal_5/araclar/eleven.py`, costs credit), `zaman.py ... final`, check whether row lengths changed (sequences of rows whose length changed must be re-rendered), `anim.py`, re-render scene S3 (`video.py ... final --sahne S3`), shrink again.
- Not done by Claude: watching in real time, listening. User watches the whole video before publishing; `PAKET.md` checklist is open. 
- Delivery (2026-12-01): committed and pushed with `video_kucuk.mp4`; on the home PC copy it to Desktop `videolar/kanal 7/02 - sputnik.mp4`.

## Pipeline
Blender 5.1, RTX 3060. `.env` has two ElevenLabs keys; query both.

## Not verified
Original newspaper pages (row 51); operational submarine use of Transit (row 78 says "designed to"); other GPS predecessors (row 79); smoothness of the test clip in real time. Model dimensions beyond those in `models.py` header are approximate.

## Other
- Video 1 `001-berlin-wall`: produced and pushed, waiting for the user to watch. Channel name not chosen.
- Nothing running. `002-sputnik/` (with renders and stills), this file and `kanal_7/CLAUDE.md` pushed to GitHub 2026-12-01 on user request.
