---
name: hareketli-sahne
description: Use when writing a script or shot list, building scene code (shots.js, scenes, Blender/Manim/collage shots), checking stills or a draft, and before any final render, in every channel. Plans the `video-pacing-audit` targets (new picture every <= 5 s, 10+ in the first 20 s, readable motion, -14 LUFS) into the shot list and prevents static stretches (frozen picture for 2+ s) that the user rejects and viewers leave on. Also Turkish requests like "hareketsiz", "donuk", "durağan", "kıpırdamıyor".
---

# No static stretches (user, 2026-12-03; all channels, mandatory)

The picture must never freeze. User rule: static scenes are a defect, not a style. Found in channel 8 video 2 (Rosetta) only after the final render: 34 freezes of 2+ s, longest 12.7 s (Names_10), 9.7 s (End_0), 9.6 s (Names_4), 9.3 s (End_1), 8.7 s (Silence_4).

## Why it happened (do not repeat)
1. **Moves too small to see:** paper collage zoom 1.05 -> 1.00 over an 8-12 s line = 0.5 %/s; ffmpeg and viewers read it as frozen.
2. **Ease-in-out over the whole line** (`io(c.q)`): the move is near zero for the first and last ~25 % of the line.
3. **Fixed camera on a set** (`cam: () => TW2`): only small items change, long gaps between them.
4. **One shot for a long line** (10+ s) with all items shown at the start.
5. Checked only on stills (stills cannot show freezes) and on the final (too late).

## Rules for every shot
- **Camera always moving, all the line long:** linear or gentle-ease drift, never a move that settles and holds. Minimum at 1920x1080: pan >= 15 px/s, or zoom >= 1.5 %/s, or 3D orbit >= 2 deg/s. A transition ease may sit on top of the drift, not replace it.
- **Something new every <= 3 s:** an item appears, a highlight draws, a label/arrow grows, a value counts, a layer changes. Plan these beats against the sentence's words in the script, not afterwards.
- **Lines over ~8 s get two or more shots or beats** (cut, re-frame, new layer); split the line in the shot list.
- **Holds are allowed only when the narration asks the viewer to look** (a quiz, "which picture sits in both places?"); keep the camera drifting and add a pulse/glow even then, max 4 s.
- **The wordless end-screen outro moves too** (slow orbit, ambient motion), as the root rule says.
- Applies to every pipeline: Three.js, Blender (animate camera, never a still camera), Manim (`wait()` over 2 s needs an updater or camera move), paper/still collage (use `still-image-editing` moves).

## Plan for the pacing audit from the start (user, 2026-12-03: "why wasn't this planned from the beginning?")
Channel 7 video 5 (Titanic) passed the freeze rules in its plan but failed `video-pacing-audit` on the draft (1 of 6: 82 % still, 7.5 new pictures/min, 3 in the first 20 s, 31 s without a new picture, -16.3 LUFS) and needed rework. The audit's targets are build targets, not after-the-fact checks:
- **New picture every <= 5 s (>= 12 per minute):** a cut, a punch-in/re-frame (scale jump >= 15 %), or a new layout. Highlights and labels are beats, not new pictures. In the shot list, give every line over ~5 s a second picture at a named word.
- **First 20 s: >= 10 new pictures.** Plan the hook as a montage of cuts/punch-ins, not one long shot.
- **No 3D/doc/board stretch over ~15 s without a new picture**, even across lines (same board redrawn = same picture).
- **Motion strong enough to read:** the audit counts a frame as still below mean diff 0.3 (gray, downscaled). Slow drifts (our Titanic median 0.13) count as still. Use the minimums above as a floor and favour cuts and punch-ins over ever-slower drifts.
- **Eased moves must not settle:** a doc zoom that ends at 60 % of the line froze for the rest; multiply in a linear drift for the whole line.
- **Loudness:** mix to -14 LUFS, true peak <= -1 dBTP (audit target -15 to -13).
- Cheap tools: a hard punch-in helper (Titanic `rows.js` `punch([u, scale, x, y], ...)`, engine keeps note/clock/cite fixed), a second sequence or re-framed shot for the same line, cut-ins of the document detail.
- **Before approval 1:** count planned new pictures per minute from the shot list and the first 20 s; fix the plan, not the draft.

## Check (before the final, not after)
1. **Script / shot list:** for every line note the camera move, the beat every <= 3 s and the new picture every <= 5 s (section above). Lines with no beat are rewritten before approval.
2. **Draft:** run the freeze check on the draft video and fix every hit before the final render:
   ```bash
   ffmpeg -i taslak.mp4 -an -vf freezedetect=n=-60dB:d=2 -f null - 2>&1 | grep freeze_
   ```
   (channel 8: `python araclar/final_kontrol.py <folder> teknik taslak.mp4` reports "donuk bölüm" with the line id). Target: **no freeze >= 2 s** except the outro's quiet frames, if any.
   Then run the `video-pacing-audit` skill on the draft (mandatory for every video, user 2026-12-03) and fix its "fix" items before the final.
3. **Final:** the same freeze check and `video-pacing-audit` again; report any remaining freeze to the user with time and line id. Never hand over a final with an unfixed freeze without saying so.

Related: `izleyici-tutma` (a visual event every 45-60 s, moving 3D early), root rule "Prefer 3D", memory "3D must move".
