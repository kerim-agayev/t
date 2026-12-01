# Channel 7 handoff (2026-12-01, 22nd handoff): video 3, Hiroshima (topic #21): final rendered, waiting for the user to watch

Language: talk to the user only in Turkish (short, few tokens); all files in English.

## Task (user, 2026-12-01)
Topic #21 "Hiroshima: How Was the Decision Made?". Blender, **very important** video, **10-15 min**, **spectacular 3D**. Quality bar: hooks, edit effects, visuals and narration must all be excellent.

## Approved
Outline + script, 15 minutes (`003-hiroshima/SENARYO.md`, 100 sentences). Thumbnail not chosen (A recommended). **Approval 1 not given: no ElevenLabs audio, no video.**

## Read first
`kanal_7/CLAUDE.md`, `003-hiroshima/SENARYO.md`, `003-hiroshima/HAKLAR.md`. `ARASTIRMA.md` only as needed. Open skills: `hikaye-senaryo`, `still-image-editing` (`blender-kutuphanesi`, `threejs-webgl` only for new 3D); tell the user which were used.

## Done this session
- All 100 stills in `003-hiroshima/video/kareler/` (`NNN.jpg`, `sayfa_1..5.jpg`; delete leftovers `_s.jpg`, `_074a.jpg` if wanted: user only). All viewed; layout faults fixed. **User approved the stills** ("hepsi okey").
- Code: `video/engine.js` (desk, cards, document scans with highlight/circle, chalk boards, Three.js relief/flat maps, Blender sequence player, `window.seek(t)`), `video/rows.js` (one function per sentence; animation already built in), `video/index.html`, `video/models.py` (B shots b10 b11 b27 b28 b65 b66 b67 b74, `still` and `seq` modes, CPU only), `video/render.mjs` (stills: `node render.mjs [rows] [--u 0.4]`).
- `ses_hazirla.py` writes `sahneler.py` and an **estimated** `zaman.json` (15.2 min guess).
- Gitignored `media/land.geojson` is a copy of Natural Earth land from `002-sputnik/test/`.

## Done after stills approval
- Moving frames checked (u 0.15 / 0.55 for all rows); late card drops and rows 42, 68, 92 fixed.
- Independent fact check run; findings confirmed in source text and applied to narration and screen (list in `SENARYO.md`, last notes). Changed narration not yet seen by the user.
- Relief replaced with ETOPO 2022 (CC0, `HAKLAR.md`). Thumbnails `kapak_A/B/C.png` (rows 101-103 in `rows.js`); A redesigned after the user disliked the first one. `PAKET.md` written.
- Skills used: `hikaye-senaryo`, `still-image-editing`.

## Production (Approval 1 given by user 2026-12-01: "new A is fine, keep the length, start production")
- `ses_hazirla.py` rewritten (44 emotion tags). Audio done: Daniel, eleven_v4, **key 2** (`ELEVENLABS_API_KEY_2`, 30,836 left before; set `ELEVENLABS_VOICE_ID=onwK4e9ZLuTAKqWW03F9`, `.env` voice differs). Real `zaman.json` / `altyazi.srt`: 15:29.6.
- Audio check (whisper small.en + medium.en): S3_6, S7_5, S9_1 regenerated; S3_6, S7_5 now correct. **S9_1** still transcribes "a 509th" for "the 509th": user to listen. Names (Spaatz, Bockscar, Tsuyoshi Hasegawa, Tibbets) differ only in spelling or unheard: user to listen.
- Blender sequences done (699 frames) on **GPU on user request** (2026-12-01): `powershell -File video/gpu_guard.ps1 seq` (Cycles OptiX, 29 min, max 67 C, no driver events). Default stays CPU; GPU only with the user's go-ahead.
- Draft: root `003-hiroshima/index.html` (generated from `video/index.html` plus `<base href="video/">` and a zoom script) is what `kanal_5/araclar/video.py ../kanal_7/003-hiroshima taslak|final` renders. About 12 frames/s at draft; browser capture uses the GPU.

## Final (2026-12-01)
- `003-hiroshima/video.mp4` (1920x1080, 30 fps, 15:29, 413 MB, -16.3 LUFS) and `video_kucuk.mp4` (under 100 MB, for GitHub). `altyazi.srt`, chapters in `PAKET.md`.
- Checked: one frame of all 100 sentences, frames around scene cuts, per-sentence transcription at timeline positions (base.en, 100/100 match; one spelling difference). Not checked: listening, real-time viewing.
- 3D shots are 960x540 renders upscaled; user was offered a full-resolution GPU re-render (4 scenes: S2, S4, S10, S11), no answer yet.

## Published
- User uploaded `video.mp4` to the Chalk Orbit channel (channel 1) with `youtube_aciklama.txt`. Custom thumbnail `kapak_A.png` needs account verification (user doing it); check that it is applied.

## Next steps
1. Compare YouTube Studio numbers when the user shares them (user expects this to be the most watched).
2. Home PC: copy `003-hiroshima/video_kucuk.mp4` to Desktop `videolar/kanal 7/03 - hiroshima.mp4`.


## Channel (pending user)
- Video 2 pushed `25c8b3f`. Open: `S3_3` (1:46) transcribes "51 with a power supply" vs script "fifty-one were the power supply" (also "polished", "Tyura-Tam"); fix only after the user listens. Home PC: copy `video_kucuk.mp4` to Desktop `videolar/kanal 7/02 - sputnik.mp4`. `PAKET.md` checklist open.
- Video 1 `001-berlin-wall`: pushed, user to watch. Channel name not chosen.

## Other
Nothing running.
