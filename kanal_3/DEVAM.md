# Channel 3 handover (2026-12-03): video 3 Greenland vs Africa, sentence stills built, waiting for user approval

## Task (user's words)
Row #51 (Greenland Looks as Big as Africa. Africa Is 14 Times Bigger): "start the first research and also use the map animation skills" → "approve, go to script" → "approve, title 1, thumbnail A, add extensions" → "approve, go to style samples..." → "approve, go to sentence stills" → "add 3D and hand over". Replies short Turkish; files English.

## Read first
- `kanal_3/CLAUDE.md` (strict rules; boards + moving 3D in every video)
- `kanal_3/003-greenland-africa/SENARYO.md` (script = single source of narration; scene table with sources)
- `kanal_3/003-greenland-africa/sahne/stills/s01.png` ... `s10.png` only if the user asks for changes

## Approved
Research, flow, script + extensions, title 1, thumbnail A ("SAME SIZE?"), look "Chart table", 3D plan.
Stills approved + nits fixed; voice approved and generated 2026-12-03 (Chris, key 2, 70 lines in `sahne/ses/`; real timeline 422.3 s = 7:02 incl. 13 s outro; `sahne/ses.wav`, `sahne/altyazi.srt`). Whisper check: all 70 lines match; 14 flagged only for digits/punctuation (no word errors). User must listen (esp. p4 'Theorema Egregium').
**Not approved yet:** draft/final video render, publishing, commit/push.

## Done (`kanal_3/003-greenland-africa/sahne/`)
- `hazirla.py`: parses the SENARYO scene table → `metin.json` (ids, text, emotion tags, pauses: quiz pauses 1.4-1.6 s, e3 sonra 13 s = 12 s outro); no voice → estimated `sahne.json` (472.5 s ≈ 7:53, word-count estimate). With all `ses/<id>.mp3` it runs the shared `konus.py`.
- `motor.js`: 2D (d3-geo canvas, Natural Earth 50m for drawing, **10m for every number** = same data as `harita/hesap.mjs`) + 3D Three.js 0.180 (installed in `harita/node_modules`, MIT): `globe3` (ortho camera, pixel-aligned with d3 orthographic overlays), `orange3` (12 gores morph sphere→flat, tears), `unwrap3` (globe→cylinder→flat Mercator, tagged "simplified"). `view()` camera: always zooming ≥ 1.5 %/s; punch-ins at cue words move the focus half-way to centre.
- `sahneler.js`: 70 scenes + outro; cue words via `w('word')`; overlays step at 12 fps.
- `index.html`: page contract `seek(t)`, `__ready`, `__duration`; 0.3 s crossfade; outro after last line.
- `kareler.py`: stills at line ends + just after each cue cut (118), sheets `stills/s01-s10.png` (red line = caption-safe 85 %); `python -B kareler.py id:.5 ...` → `stills/ara.png`. Run inside `sahne/`; renders with `render.mjs --root ..`.
- All 118 stills looked at; layout fixes applied (cut cards, labels in bottom 15 %, punch framing). SENARYO s7 cue corrected to ×8.5 (sec² 70° = 8.55).

## Next steps
1. Get the user's verdict on the stills (paths above). Apply requested changes, re-render only those (`kareler.py id:frac`).
2. Then ask before ElevenLabs (check shared credit on both keys first; channel voice last used Chris `iP95p4xoKVk53GoZ742B`, key 2). Put mp3s in `sahne/ses/`, rerun `hazirla.py` (real timeline, `altyazi.srt`), transcribe each line and compare (rule 3).
3. Draft render (ask first): `node ../../.claude/skills/cizgi-karakter/motor/render.mjs sahne/index.html --root . --out taslak.mp4 --audio sahne/ses.wav` (inside `003-greenland-africa/`); run freezedetect + `video-pacing-audit`, fix, then final; mix -14 LUFS, stereo WAV before AAC (ffmpeg 9.1 mono hang).
4. PAKET.md (title 1, thumbnail A, description, sources, end screen, synthetic-content check), thumbnail.

## Known nits / open
- Fixed 2026-12-03 (user asked): h8 counter lower, p2 map left + counter beside Madagascar, w3 label centred, r1a smaller map (185) + card left, punch 1.15. Checked in `stills/ara.png`; sheets s01-s10 not rebuilt. r1a map is now smaller than r1/r1b (230): size jump on cut, accepted unless user objects.
- Greenland area primary page not read (narrate "about 2.2 million km²"); q5 shows 2.17 M km² (Wikipedia figure).
- Google Maps mobile behaviour today not checked (script says "in 2018, on desktop").
- Durations are estimates until the real voice. Video under 8:00 (said openly, user accepted).
- No background jobs running. Work PC: no Desktop copy; give channel-folder path.

## Draft 1 audit (2026-12-03) and fixes
- Draft 1: freezedetect clean; pacing audit 1/6 (46 % still, longest still 6 s, 15.5 pictures/min PASS, 6 in first 20 s, -21.6 LUFS, TP -0.9).
- Fixes: `motor.js view()` auto re-frame every 4.2 s since last cut (x1.1 in / back, pivot (960,780), drift restarts); extra hook punches h2/h3 (first 20 s now 10); o2/r1d/r8/w3 label moves; all 121 stills re-checked. Audio: `sahne/ses14.wav` (-14.0 LUFS, peak -3.1, stereo 48 k) used for render.
- Known: slow drifts read as "still" in the audit (map drift diff ~0.05 < 0.3); still % will stay high unless scenes get more real motion. Ask the user.
- Draft 2 NOT rendered: started 18:2x, stopped by me (4.3 fps, Blender from another session running; user shut down 18:50). Old draft 1 `taslak.mp4` may be overwritten/partial: re-render.

## Status 2026-12-04
- Draft 2 rendered; freezedetect 0, pacing audit 4/6 (still % accepted by user, option A). `video.mp4` = draft 2 (final), `video_kucuk.mp4` 90 MB.
- `PAKET.md` and `kapak.png` (A, "SAME SIZE?") done; waiting for the user to look at both, watch the video and publish.
- Not committed yet (commit/push only when asked; videos never pushed except the small copy rule).
