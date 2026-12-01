---
name: still-image-editing
description: Use when a video is built from still images (internet or archive photos, documents, maps, collage, 3D renders) and any editing choice is open - Ken Burns, zoom or pan, parallax, "bring a photo to life", transitions, cuts, pacing, montage, highlights and annotations, maps, on-screen text, sound design, or when scene frames look like a slideshow. Also Turkish requests such as "kurgu", "edit", "fotoğrafı hareketlendir", "slayt gibi duruyor".
---

# Editing videos made from still images

Core idea: **every move answers a narration sentence.** A move that points at nothing is decoration; hold still instead.

Catalog with recipes and sources: [references/techniques.md](references/techniques.md). Read the section you need.
Code: [scripts/shot.js](scripts/shot.js) (for `window.seek(t)` HTML scenes), example [scripts/demo.html](scripts/demo.html). Check: `node scripts/shot.js`. Render: `node kanal_6/araclar/render.mjs <scene.html> --stills 0,2,4 --sheet --out <dir>`.
The channel's own style and strict rules (rights, no altered photo content, labels) override this skill.

## Per sentence: pick one technique
| Narration does | Use |
|---|---|
| introduces a place or group | hold wide 1-2 s, then slow push to the subject |
| names a detail | travel to it (`shot.zoom`), arrive on the word, then circle or arrow |
| reveals context or twist | start tight, pull back to the thing that changes the meaning |
| links two people/objects in one photo | pan from one to the other |
| builds emotion on one face or object | very slow push (3-8% total), no overlays |
| compares then/now, A/B | match-framed wipe or split screen |
| lists items | rhythmic cuts on the beat, or cards dropping onto one board |
| quotes a document | page in, push to the line, marker highlight with the voice, dim the rest |
| explains where | map: draw route/area in speech order, one highlight colour |
| explains how it works | cut-out layers, diagram or 3D model, not a photo drift |
| climax | the strongest image, longest hold, music drops out |
| depth-friendly photo, key moment | 2.5D parallax (a few per video at most) |

## Defaults (house heuristics, tune on the draft)
- Shot 2-8 s; something meaningful changes at least every ~5 s (move, overlay, cut). Vary lengths; never a metronome.
- Move: eased (`ease.inOut` travel, `ease.sine` drift), starts and lands with a short hold, arrives just before or on the key word.
- One main move per shot. Alternate push / pull / pan / still; never the same move three times in a row.
- Straight, level moves; no rotation on archive photos except collage cards.
- Source pixels: `needed width = 1920 x (full image width / narrowest view width)`. Upscale at most ~1.15x; otherwise find a bigger file or show it as a card.
- Cut is the default transition. Dissolve = time passes or two things merge. Anything fancier needs a reason and recurs as a channel motif.
- Across a cut, put the next subject where the eye already is.
- Text: only keywords, names, dates; at least ~1 s plus 1 s per 12-15 characters; no running captions.
- Sound carries half the motion: ambience bed per scene, soft effect per physical action (paper, pen, stamp), J/L cuts, silence before the peak. Voice clearly on top; final about -14 LUFS, peak -1 dBTP.

## Before delivery
1. Stills sheet of every shot: subject inside frame at start AND end, no empty edges (`shot.fit`), no soft upscales, text unobstructed.
2. Watch the draft for: shimmer on fine lines, moves that never settle, repeated move pattern, overlay lagging the voice.
3. Slideshow test: more than a third of shots as "photo + slow zoom" means add detail travel, annotation, layers, maps or models.
4. Say what was not checked (you cannot hear audio).

## Common mistakes
| Mistake | Fix |
|---|---|
| Linear zoom with linear scale | exponential/eased zoom (`shot.zoom`) |
| CSS transitions or timers in scenes | everything a function of `t` |
| ffmpeg `zoompan` jitter | render the move in the browser; if ffmpeg only, upscale heavily first |
| Parallax pushed far: halos, cardboard figures | small depth, rebuild background only by cropping/obvious collage; do not invent photo content |
| Mixed photos look unrelated | one shared grade, grain, frame and label style |
| Archive photo implies the wrong moment | caption with its real date/place |
