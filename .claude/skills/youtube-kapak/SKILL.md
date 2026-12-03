---
name: youtube-kapak
description: Use when making, redesigning, judging or A/B-testing a YouTube thumbnail (kapak, kapak resmi, thumbnail, cover) in any channel of this repo. Research-based rules (2025-2026 breakout studies), a 10-point checklist, and the production method (big 3D hero render + code composite, optional user-made face image).
---

# YouTube thumbnails (kapak)

Research 2026-12-03. Works with `video-basligi` (title and thumbnail are one package: the thumbnail shows the picture, the title adds the question; never repeat words).

## What the data says
- vidIQ, 500 breakout long-form thumbnails, 30 niches (June 2026): human face in 69% overall, 75% of top 100, 80% of top 50; face fills ~1/3 of the frame; genuine expression matching the video (staged shock only 5%); no text was the most common pattern (28%), most others use <= 3 words; "high contrast" alone is a baseline, not a differentiator (56% -> 46% in the top 50).
- 1of10 dataset, 300K viral 2025 videos (via Search Engine Journal): faces neutral on average, vary by niche; multiple faces beat one face. Both studies are correlational.
- YouTube Test & Compare picks the winner by **watch time**, so an over-promising thumbnail loses (honesty is performance).
- Faceless educational practice (vendor guides, no data): one focal object, open negative space, 2-4 bold words, curiosity devices: unresolved question, circled detail, red arrow, scale contrast (Earth next to a giant star), one glowing route on a dark map. Clean minimal / small-object layouts are reported as declining (opinion).
- Mobile first: must read at ~120-160 px wide. Avoid YouTube's own red/white/black as the dominant combo (blends with UI).

## Why our 2026-12-03 set was rejected (do not repeat)
Poster/infographic looks with a small subject, thin lines, lots of empty dark space, flat 2D drawings, small secondary text, two or more ideas per image, no human element, no emotion. Readable but not *gripping*.

## 10-point checklist (all must pass)
1. **One hero** that fills 40-70% of the frame, cropped boldly (bleeds off an edge is fine). Realistic or rich 3D, lit, with depth; never a thin line drawing.
2. **Human element** when the story has people: a face with a real emotion (awe, fear, doubt) looking at the hero, or hands/people for scale. Faceless only when the object itself is the spectacle (black hole, Sun, machine).
3. **One idea**, readable in 1 second. Before/after or scale contrast counts as one idea only if both halves are huge and simple.
4. **0-3 words**, huge (cap height >= 12% of frame), heavy font (Impact, Arial Black, Bahnschrift Bold), white or yellow with a thick dark outline or shadow box; never sentences, dates lists or small labels.
5. **Curiosity gap**: the picture raises a question the title doesn't answer (hidden thing, impossible size, something wrong). One device max: red circle, arrow, or glow on the key detail.
6. **Saturated 3-colour palette**: dark base + one hot colour (orange/yellow/red) + one cold (cyan/blue); strong value contrast between hero and background; slight vignette.
7. **Depth and light**: rim light / glow around the hero, background blurred or darker, foreground element if possible.
8. **Honest**: everything shown happens or is explained in the video; numbers verified in `ARASTIRMA.md`; "model"/"reconstruction" content must not look like a real photo of a real event.
9. **Phone test**: save a 160x90 copy and look at it; hero and words must still read. Bottom-right 220x70 px free (timestamp).
10. **Different from neighbours**: compare with the channel's last 3 thumbnails; vary colour and layout, keep the craft level.

## Production method
1. Write the one idea: "viewer sees X and wonders Y" (and the title it pairs with).
2. **Hero render**: best available 3D: Blender Cycles (CPU or `gpu_guard.ps1`; reuse `blender_files/KATALOG.md` assets) or the video's own Three.js scene with a dedicated cover camera, high-res (2560x1440), dramatic light. Numpy/Pillow only for glows, gradients and compositing, not for the hero.
3. **Face (optional, recommended for people stories)**: the user generates AI images (repo rule). Give an English prompt + filename, e.g. `face_awe.png: "photoreal close-up of a person looking up in awe, lit by orange glow from the right, dark background, shallow depth of field, 16:9, no text"`. Composite it cut out (rembg not installed; ask for a plain background) on one side, looking toward the hero. Never imply the face is a real historical person.
4. **Composite** in Python (`kapaklar/kapak_<ch>_<nnn>.py`): background, hero, glow/rim, text, one device, vignette, sharpen. 1280x720 PNG < 2 MB.
5. Check the checklist, the 160x90 copy, and make 2 variants (different hero crop or word) for Test & Compare.
6. Only the user uploads (never open YouTube Studio or any account in a browser).

## Sources
- https://vidiq.com/research/youtube-thumbnail-study/
- https://www.searchenginejournal.com/do-faces-help-youtube-thumbnails-heres-what-the-data-says/563944/
- https://1of10.com/blog/youtube-thumbnail-trends-2026/ (vendor opinion)
- https://youmind.com/blog/youtube-thumbnail-ideas-and-examples-for-faceless-and-educational-channels (vendor opinion)
- https://support.google.com/youtube/answer/12340300
- https://www.colinandsamir.com/resources/the-new-rules-of-youtube-from-paddy-galloway (packaging first, few words)
