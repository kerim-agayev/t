---
name: izleyici-tutma
description: Use when writing or reviewing the first 2 minutes of any video script (hook, intro, background), when planning scene order or visual payoffs, and when reading YouTube stats or retention curves (izleyici tutma, retention, "nerede çıkıyor", drop-off, istatistik, analytics). Holds this channel's measured weak spots and the fixes; all channels.
---

# Audience retention: our weak spots and the fixes

Built from our own YouTube Analytics on 2026-12-03 (`analiz/youtube_stats.py`, channel Chalk Orbit, 9 videos). **Samples are tiny (6-30 views per video): treat every number as a hint, re-measure and update this file** (section "Measure").

## What the data showed (2026-12-03)
| Video | Views (analytics) | Avg viewed | Curve |
|---|---|---|---|
| Every Type of Black Hole (8:00) | 25 | 18% | 52% left at 0:19, 40% at 0:38, 24% at 1:35, 12% from 2:52 |
| Chess Machine (6:50) | 21 | 29% | 71% at 0:16, 53% at 0:32, 35% at 0:49, then flat ~29% to the end |
| Antikythera | 15 | 24% | (no curve yet) |
| Moon / Voyager | 9 / 12 | 31% / 31% | (no curve yet) |
| Stop Signs (quiz opening) | 6 | **53%** | best average; mobile viewers |
- Relative retention in the first minute was 0.07-0.19 (YouTube: share of similar-length videos that hold viewers worse): **our first minute is in the bottom ~15%.** Later sections score 0.3-0.5 (average) — but by then almost nobody is left.
- Viewers who survive the first ~50 s mostly stay to the end (Chess curve flat from 0:49). **The problem is the opening, not the middle.**
- Bumps (people rewinding/staying) at: the "pick an answer now" quiz (Chess 1:05, 35%→41%) and the moving 3D reveal of the mechanism (Chess 3:49, 24%→35%).
- Traffic: suggested videos 55%, subscribers 24%, search 4%, browse/home 0%. Growth comes from being suggested next to other videos; that needs better early retention.
- Berlin Wall reached 99 public views in ~1 day (best so far) before analytics arrived; check its sources and curve once data lands and add the lesson here.

## The weak spots (what we did wrong)
1. **Hook, then lecture.** After a good 15-25 s hook we fall back to textbook basics or chronology: Black Hole 0:28 "First, what is it? Throw a ball up..."; Chess 0:18 "In 1769, Wolfgang von Kempelen...". That is exactly where half the audience leaves. The hook's promise is not paid for minutes.
2. **The hook promises the end, not the next minute.** "Let's climb the whole ladder" / "where does the thinking come from?" is answered at minute 5-7. Viewers need a payoff inside the first 60 s.
3. **Abstract quotes and names early** ("It's a deception, he wrote, granted..."; officials, dates, emperors) before the viewer cares.
4. **Lists of items with equal weight** (Black Hole 1:35-3:00: primordial, evaporation, stellar, Gaia BH1, BH3) — a tour with no tension between rungs. Each rung must raise a new question or a bigger surprise.
5. **Static or late visuals.** The strongest moments are moving reveals (3D mechanism, scale comparison); they come too late.
6. **Static stretches:** frozen picture for 2+ s (Rosetta, 2026-12-03: 34 freezes, longest 12.7 s). Rules and check: `hareketli-sahne` skill.
7. **Same mistake again after the skill existed (Rosetta, written 2026-12-02):** date-first first line ("In the summer of 1799..."), then 0:48-2:04 chronology (Philae 394, demotic 452, Horapollo, Kircher), first answer at 3:11, viewer quiz at 6:04. Fix pattern: open on the object/visual, give one small answer or a quiz by 0:50 using facts already in the video, cut background that no question needs.
8. "Next time:" teasers at the end (old videos; already banned).

## Rules for every new script (check before approval)
- **0-5 s:** the most striking moving visual of the video (or its strongest teaser) + one concrete sentence. No date-first, name-first or quote-first opening.
- **By 30 s:** the question and a reason to care (stakes for the viewer).
- **By 45-60 s: a first real payoff** — answer a small part, show the first surprising reveal, or run the viewer quiz ("Pick A, B or C now": proven bump). Background/chronology only after this, and only as much as the next reveal needs.
- **Background in service of a question:** introduce each person/date when it answers something the viewer already wonders about; cut quotes that need context.
- **Every 45-60 s a visual event** (a moving 3D model, a scale jump, a reveal); put the first one before 0:30 (see `kanal_7/CLAUDE.md` 3D-early experiment).
- **Tours/lists:** each item ends on a "but"/"so" that opens the next one; drop items that add no new surprise.
- Every line has a camera move and a beat every <= 3 s (`hareketli-sahne`); run its freeze check on the draft.
- Run the freezedetect check (`hareketli-sahne`) and the `video-pacing-audit` skill on every draft and final (mandatory, user 2026-12-03); then re-read the first 60 s aloud against these rules.

## Measure (after each video is 7+ days public)
```bash
cd analiz && python youtube_stats.py                                   # table, saves ~/.youtube_stats/stats_<date>.json
python youtube_stats.py --retention <videoId> --timeline <folder>/zaman.json   # curve per sentence
```
- Older videos have no `zaman.json`: map `elapsedVideoTimeRatio x duration` onto `altyazi.srt`.
- Extra dimensions (one-off query via the same token): `insightTrafficSourceType`, `deviceType`, `day`; metric `relativeRetentionPerformance` next to `audienceWatchRatio`.
- Not in the API: thumbnail impressions and click-through rate → ask the user for Studio screenshots.
- Analytics lag 2-3 days; token may expire after ~7 days (Testing mode): delete `~/.youtube_stats/token.json` and sign in again choosing the Chalk Orbit channel.
- After measuring, update the table and weak spots above (date every change; keep sample sizes).
