# Handoff: channel 8, video 1 (puppetry) - 2026-12-02 (end of session 3)

## Task (user's words, translated)
"A video on this topic in channel 8; it must suit 3D; include all of these": marionette (Opera dei Pupi), glove (Punch and Judy), rod (wayang golek), shadow play (Karagöz, wayang kulit), Bunraku, modern (mouth puppets, ventriloquist, object theatre) + history. ~12 min (11:56 audio), never padded.

## Decisions and approvals
- Approval 1 given: narration `001-puppetry/SENARYO.md`, title "Puppets Are Older Than Plato. Here's How Every Kind Works" (90), thumbnail text "WHO MOVES IT?". Style frame `stil/golge.html` approved.
- Voice Daniel, ElevenLabs key 2 (`--key2`), audio done (79 lines, `zaman.json`, `media/anlatim.wav`). Channel name: user decides, never ask.
- Session 4 (2026-12-02): stills approved, motion test OK, draft watched and approved by user, **final rendered** `001-puppetry/video.mp4` (1080p30, 11:56, 196.7 MB, 33.7 min). Checks: teknik clean (static stretches only on cards/maps, narration continues), senkron 5/79 flagged = digits/foreign-name spelling only, kare pages match stills. `altyazi.srt` split to 114 cues <=135 chars (sentence-level copy `media/altyazi_cumle.srt`; zaman.py would overwrite the split). `PAKET.md` written. Extra topics: `EK_KONULAR.md` (unverified).
- **Open:** thumbnail `?cover=A` not produced (user did not ask yet); GitHub push only on request (needs <100 MB copy: `ffmpeg -crf 24 -tune animation`); user listens to Opera dei Pupi (whisper heard "des poops") and Bunraku_11.
- Old: waiting for user approval of the scene stills `001-puppetry/onizleme/sayfa_1..7.png` (one still per sentence end, 79). Not approved yet: draft, thumbnail.

## Done in session 3
- Scene code: `001-puppetry/index.html` + `lib/` (`main.js` timeline/overlays/cuts, `kit.js` helpers + jointed figure, `sets.js` 8 Three.js sets: marionette, pupi, shadow, golek, bunraku (+ head close-up at x=6), glove (+ glove close-up x=4, swazzle x=-4), vent, foam (+ TV camera/monitor render target, teacup x=6), `map.js` Natural Earth map with pins/routes, `paper.js` aged-paper collage, `shots.js` one shot per sentence id; `[[fromP, shot], ...]` = several cuts in one sentence; `?cover=A` thumbnail; `?live` plays in browser).
- Images downloaded and licences checked (Commons API / Met API): see `HAKLAR.md` "Used in the video". AIC Bunraku prints blocked by Cloudflare: Bunraku uses 3D only.
- Stills: `python araclar/kare.py 001-puppetry` (from `kanal_8/`, system Python with Pillow; ~30 s) -> `onizleme/sayfa_*.png`; single ids -> `onizleme/secim/`. Layout warnings 0.

## Next steps
1. Apply the user's still feedback (edit `lib/shots.js` cameras/overlays, `lib/sets.js` models), re-render stills.
2. Motion test: `python araclar/video.py 001-puppetry taslak --aralik 150 230` -> check moves settle, labels track. Then draft `video.py 001-puppetry taslak` (640x360) -> user watches -> final `zaman.py ... final` already final, `video.py 001-puppetry final` (render budget 1-2 h; one heavy job at a time).
3. Before final: split the 32 subtitle lines > 135 chars in `altyazi.srt`; checks `final_kontrol.py` (kare/aralik/teknik/senkron); `PAKET.md` (title, description with CC BY-SA credits: Ji-Elle, Tropenmuseum; sources list; Studio synthetic-content checklist); thumbnail `?cover=A` (refine). Desktop copy only on the home PC (`videolar/kanal 8/01 - puppetry history.mp4`); not on the work PC.

## Known weak spots (tell the user)
- Models are simple primitive "reconstruction" figures; Bunraku puppeteers are block figures; Karagöz/Hacivat are our own generic drawings (badge says so).
- Word timing is estimated by sentence fraction (no word timestamps); montage cuts in Hook_4, Bunraku_0, End_1, Glove_8/9, Shadow_14 may need nudging after the draft.
- Paper shots Shadow_8, Shadow_11, Modern_3/4 are text-only cards (no images available with clear rights).

## Rules to keep
Every on-screen fact from ARASTIRMA.md; no AI notes, no next-video teasers; subtitles only as srt; bottom 15% empty; commit/push only when asked; uncommitted user files in other channels: do not touch.

## Unverified / open
Modern_3/4 (Henson 1955, mother's coat) rest on Wikipedia/CBS + WEPA only. Pepys quote checked in pass 1 only. Bunraku_11 pronunciation ("Bundaku" in whisper): user must listen.
