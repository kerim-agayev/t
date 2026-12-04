# Publish package: video 3 (Greenland vs Africa), 2026-12-04

## Files
- Video: `video.mp4` (1920x1080, 30 fps, 7:02, 248 MB; = draft 2, audio -14.0 LUFS, peak -3.0 dBTP). GitHub copy: `video_kucuk.mp4` (90 MB, crf 24). Work PC: no Desktop copy.
- Thumbnail: `kapak.png` (A, "SAME SIZE?", 1280x720), phone check `kapak_160.png`. Script: `../../kapaklar/kapak_kanal3_003.py` (input geo.json, a d3 Mercator export of world-atlas 50m; the export step was not kept).
- Subtitles: `altyazi.srt` (English; upload separately, not burned in)

## Title
Greenland Looks as Big as Africa. Africa Is 14 Times Bigger

Test & Compare: "On This Map, Greenland Is Bigger Than Africa. Why?" / "Why Flat Maps Make Greenland Look as Big as Africa" (scores 94 / 91 / 90, `SENARYO.md`).

## Description
```
On the world map we all grew up with, Greenland looks about as big as Africa. In reality Africa is about 14 times bigger. So why draw the world this way?

We peel an orange, follow one small square of land from the Equator to the pole, and watch what the Mercator map does to it: four times bigger at 60 degrees north, more than eight at 70, thirty-three at 80. Then a quick quiz, the map on your phone, the fight over "fair" maps, and the September 2026 UN vote.

Stretch factors and on-map ratios were measured on a standard Mercator map (Natural Earth data); other map variants differ slightly.

0:00 Same size?
1:02 The orange problem
1:34 Mercator's choice
2:09 Follow one square
3:12 Quiz: which is bigger?
3:52 The map on your phone
4:28 Back to the first map
4:53 Why not a fair map?
5:36 Equal Earth and the UN vote
6:30 Every map chooses

Sources
UN News, 4 Sep 2026: https://news.un.org/en/story/2026/09/1168284
UN press release GA/12779: https://press.un.org/en/2026/ga12779.doc.htm
African Union press release, 12 Jun 2026: https://au.int/sites/default/files/pressreleases/46520-pr-Correct_the_map_PR_Final.pdf
Al Jazeera, 5 Sep 2026: https://aljazeera.com/news/2026/9/5/how-big-is-africa-really-why-the-un-voted-to-change-the-world-map
Wolfram, area distortion by a projection: https://www.wolfram.com/language/11/geo-computation/area-distortion-by-a-projection.html
MathWorld, Mercator projection: https://mathworld.wolfram.com/MercatorProjection.html
Wikipedia: Mercator projection https://en.wikipedia.org/wiki/Mercator_projection · Map projection https://en.wikipedia.org/wiki/Map_projection · Theorema Egregium https://en.wikipedia.org/wiki/Theorema_Egregium · Web Mercator https://en.wikipedia.org/wiki/Web_Mercator_projection · Gall-Peters https://en.wikipedia.org/wiki/Gall%E2%80%93Peters_projection · Equal Earth https://en.wikipedia.org/wiki/Equal_Earth_projection · Greenland https://en.wikipedia.org/wiki/Greenland
TechCrunch, 3 Aug 2018: https://techcrunch.com/2018/08/03/google-maps-is-no-longer-flatearth/

Map data: Natural Earth (public domain).
```

## Pinned comment (suggestion)
```
Before the reveal, how many Greenlands did you guess: two, five or fourteen? And which country on the map surprised you most?
```

## End screen (last 13 s, wordless outro)
1 playlist of the channel's videos + 1 "best for viewer" video + subscribe; boxes in the centre/right.

## Before publishing
- [ ] Watch and listen start to end (names: Theorema Egregium, Gauss, Togo; numbers 164 · 1 · 6).
- [ ] Publish day: recheck the UN resolution status and Google Maps zoom-out behaviour (script says "in 2018, on desktop").
- [ ] Open the description links.
- [ ] Check YouTube's altered or synthetic content disclosure rule on publish day and fill in the form accordingly.
- [ ] Upload subtitles and thumbnail.

## Rights
- Map data Natural Earth (public domain) via world-atlas (ISC); d3-geo, topojson-client (ISC); Three.js (MIT).
- Fonts: Bahnschrift (video) and Impact (thumbnail), Windows system fonts.
- No photos, music or third-party footage.

## Final checks (2026-12-04)
- freezedetect: 0 hits. Pacing audit (`taslak.audit.json`): 4 of 6 pass; still frames 45.6 % and longest still 3.8 s fail (slow map drifts count as still); user accepted as is.
- Full decode OK; no black; only silence = 13 s wordless outro.
- Voice lines were transcribed and compared before the render (all 70 match; digits/punctuation only). The final video was not re-transcribed, and per-line frames of the final were not viewed one by one (the 121 stills were checked before the draft from the same scene code).
- Description and pinned comment not independently checked.

## Known limits
- Video is 7:02, under 8:00 (no mid-roll ads); not padded (user accepted).
- Greenland area: narration "about 2.2 million km²"; the primary Statistics Greenland page was not read (Wikipedia read).
- Claude cannot listen to the audio or watch the video in real time.
