# Technique catalog (researched 2026-11-30)

**Evidence tags:** [S] stated by a listed source (search summaries; only the d3 file and the Wikipedia page were read directly). [H] house heuristic, not verified; tune on drafts. No source gave a verified seconds-per-photo or cut-frequency rule.

## 1. Camera moves on a still
- Pan and zoom to subjects of interest, moving from one subject to another, ending on what the narrator discusses [S1]. Crop to a detail and travel across instead of showing the whole photo static [S1].
- Reveal transition: open on a close-up, pull out to show a second person, which segues the story [S1].
- Keep still when motion would hide evidence or interrupt reading [S2].
- Optimal zoom+pan between two frames (van Wijk & Nuij 2003): pulls out slightly on long travel so perceived speed stays even [S3]. `shot.zoom(a, b, rho)`; lower `rho` = less pull-out. Wrap `p` in easing.
- [H] Push = attention/intimacy. Pull = context/loneliness. Pan = relation or sequence. Push-through (zoom into a window, screen, dot on a map, then match-cut into the next image) = strong chapter link.
- Motion blur for fast travels: `render.mjs --blur 8 --shutter 0.5`.
- ffmpeg `zoompan` has a long-open jitter ticket (#4298); pre-upscaling only reduces it [S4].

## 2. Depth and life (2.5D)
- Split subject and background; fill the hole behind the subject; best with clearly separated subjects; plan the background before cutting [S5]. Starting point: subject scales ~10% while background ~5% [S5]. `shot.layerView(view, start, depth)`.
- Repo rule: never generate or alter documentary photo content. Therefore: keep depth small (0.05-0.2) so the original background still covers the cut-out, or present it as an obvious paper collage (white edge, shadow). Inpainting only on our own illustrations.
- Cut-outs: hand-made SVG `clip-path` polygon works with no new tool. Automatic tools (background removal, depth models, DepthFlow: AGPL or commercial, licence statements disagree [S6]) are not installed; check licences and ask the user first.
- [H] Cheap life: grain, dust, slow light sweep, drifting smoke/rain layer (ours), blinking lamp, stepped paper wiggle (`shot.step`, `shot.wiggle`). Never fake events inside a real photo.

## 3. Collage and explainer layer
- [H] Cards drop with overshoot and shadow (`shot.drop`), tape, torn edge, halftone cut-outs; objects stepped at 12 fps, camera smooth.
- Desaturate historical portraits and put a note card between them [S7]; ease all keyframes [S7].
- [H] Annotations: hand-drawn circle/arrow/underline (`shot.draw` on SVG path), marker highlight (`shot.highlight`), magnifier (second copy of the image, clipped circle, larger scale), spotlight (dim + blur everything but the target), number counter, redaction bar sliding off our own typeset card.
- [H] Document: show page, push to paragraph, highlight in speech rhythm, lift the quoted line out as a large card. Typeset quotes must not pose as scans.
- [H] Maps: one base style; route draws on; area fills; label appears when named; zoom from world to place to establish; same colour = same actor throughout. Own SVG/Three.js maps; check map data licence.
- [H] Photo wall: lay many images on one large board, travel between them, final pull-out shows the whole pattern (a strong peak or recap).
- [H] Timeline rail: persistent strip that scrolls to the current date; good for chapter changes.

## 4. Cutting and rhythm
- Murch's priorities for a cut: emotion 51%, story 23%, rhythm 10%, eye-trace 7%, then 2D plane and 3D space; higher items outweigh lower [S8].
- Eisenstein's methods [S9]: metric (length drives it: countdowns), rhythmic (visual pattern in the shots: matching shapes, direction), tonal (mood), overtonal (combined effect), intellectual (two images make an idea). Use intellectual montage carefully: juxtaposition implies a claim, which must be true.
- [H] Match cut: same shape or position across two stills (eye to planet, coin to wheel). Smash cut: quiet to loud for a twist. Wipe/slide: moving along a list or map. Ink or paper-tear mask: chapter break, one motif per channel.
- J-cut: next sound arrives before the picture. L-cut: sound continues over the next picture [S10]. Overuse disorients [S10].
- Easing direction: things entering decelerate, things leaving accelerate; typical UI motion is a few hundred ms (examples 300 and 650 ms) [S11]. [H] Overlays 0.3-0.6 s; camera travels 1.5-4 s.

## 5. Learning and retention
- Mayer, median effect sizes [S12]: narration and matching picture at the same time 1.31; cut extraneous material 0.86; signal the essential 0.70; no captions duplicating narration 0.10 (small).
- YouTube retention: dips = leaving or skipping; spikes = rewatching or sharing, which can also mean confusion [S13]. After each upload, map dips and spikes to shot types and update this skill.
- Reading speed (subtitle research, used here for on-screen text): about 10.5 characters/s comfortable, 12-17 common ceiling [S14].

## 6. Sound
- -14 LUFS integrated, peak at or below -1 dBTP is a common YouTube target, not an official rule; dialogue about -18 to -16 LUFS short-term with music under it; check on a phone speaker [S15].
- [H] Layers: voice, music (changes with chapters, ducks under voice), ambience matching the photo's place, effects tied to visible actions. Riser into a reveal, then cut to near silence. One effect per event; no whoosh on every move.

## 7. Look
[H] One grade for all sources (shared contrast, tint, grain, vignette as CSS filter on the stage); consistent photo border and credit label; archive black-and-white stays distinct from modern colour; vertical or small images sit on the designed board rather than over a blurred copy.

## Sources
- S1 https://en.wikipedia.org/wiki/Ken_Burns_effect
- S2 https://www.capcut.com/create/ken-burns-effect-educational-images
- S3 https://github.com/d3/d3-interpolate/blob/main/src/zoom.js , https://d3js.org/d3-interpolate/zoom
- S4 https://trac.ffmpeg.org/ticket/4298
- S5 https://petapixel.com/2017/08/09/give-still-photos-2-5d-parallax-effect-photoshop/ , https://www.premiumbeat.com/blog/animate-2d-photo-in-after-effects , https://www.diyphotography.net/?p=8850
- S6 https://pypi.org/project/depthflow
- S7 https://briefread.pages.dev/en/summary/how-i-edit-documentary-video-like (third-party recreation of Johnny Harris style)
- S8 https://www.studiobinder.com/blog/walter-murch-rule-of-six/
- S9 https://www.premiumbeat.com/blog/soviet-montage-theory-types , https://portfolio.newschool.edu/lune/2016/11/03/montage-methods-in-sergei-eisensteins-article
- S10 https://www.storyblocks.com/resources/tutorials/film-editing-techniques
- S11 https://m2.material.io/go/design-easing
- S12 https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf
- S13 https://support.google.com/youtube/answer/9314415
- S14 https://blog.amara.org/2024/10/17/crafting-accessible-subtitles-the-critical-role-of-characters-per-second-cps/
- S15 https://josephnilo.com/blog/dialogue-loudness-lufs-true-peak-video/
