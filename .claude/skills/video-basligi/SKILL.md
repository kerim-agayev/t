---
name: video-basligi
description: Use when writing, choosing, scoring or improving a YouTube video title in any channel of this repo (title, başlık, isim, "video ismi", hook in the title, A/B title test, topic list titles, PAKET.md title). Gives a 100-point title score; keep titles at 90+.
---

# Video titles: score and rewrite

Research done 2026-12-02 (sources at the end). Read before naming any video, topic-list row or `PAKET.md` title. Works together with `hikaye-senaryo` (title + thumbnail are chosen in step 2, before the script, as MrBeast's team does).

## What the data says (and does not)
- **No universal formula.** Large observational studies (2,622 and ~25,000 videos, channel-relative) found **no effect of length, question marks, brackets, exclamation marks, the year, or "I" vs "you"**. Breakout titles sit at the channel's normal length (median ratio 1.00). Vendor claims like "+36% CTR with numbers" are unsourced.
- **Weak positive signals:** digits (median 1.04x, better in 60% of channels); revelation words (secret, hidden, truth, nobody: 1.12x); shock/danger words (1.04-1.06x); clear instructional intent ("how to": 1.6x, selected sample). "this/these" vague teasers were worse (0.78x); curiosity-only and "why" titles had *lower* medians but *more* 2x outliers: high variance, they win big or flop.
- **YouTube's own Test & Compare** (up to 3 titles, long-form) picks the winner by **watch time, not CTR**: a title that over-promises loses. So honesty is part of performance, not only ethics.
- **Practitioners** (Veritasium "We Need To Talk About Clickbait", MrBeast production guide): title + thumbnail set the viewer's expectation and decide most of the outcome; simpler and more concrete titles beat academic ones ("Strange Applications of the Magnus Effect" failed); iterate titles after upload.
- Display: ~50-55 characters show on phones, ~60-70 in search, 100 max. Keep the hook words in the first ~45 characters.

**Therefore the score below is a checklist built from these signals, not a predicted CTR.** "90+" means "no known weakness", not "90% success". The real test is Test & Compare on the published video (watch-time winner) and Studio CTR vs the channel's own median.

## The 100-point score
Gate first: **G. Honest** - the video fully delivers what the title implies, every fact in it is verified, no fake stakes. Fail = title rejected whatever the score.

| # | Criterion | Pts | Full marks when |
|---|---|---|---|
| 1 | Concrete subject | 15 | a thing you can picture is named (a dog in orbit, a stop sign, a 2,000-year-old computer), not an abstraction ("Economics of X") |
| 2 | Open loop | 20 | there is a question the viewer cannot answer without watching: contradiction, mystery, stakes, "how did they...", impossible-sounding fact |
| 3 | Surprise / tension | 15 | something in it is unexpected or emotional (danger, secret, record, reversal, a cost) |
| 4 | Specific detail | 10 | a number, date, name or measurable claim that makes it real (`In 1859`, `$47`, `2,000 Years`) |
| 5 | Instant clarity | 15 | a stranger understands it in one read; plain words; no jargon or names the audience does not know yet (or the unknown name is explained by the rest) |
| 6 | Front-loaded, phone-length | 10 | hook words in the first ~45 characters; ideally <= 60 characters, never > 70 |
| 7 | Search/evergreen hook | 10 | contains the word(s) a curious person would type (black hole, Hiroshima, inflation) |
| 8 | Distinct | 5 | not the same template as the channel's neighbouring titles; not a copy of a famous video's title |

Deductions: vague "this/these/thing" teaser with nothing concrete -5; ALL CAPS beyond one word -3; more than 2 hype words (insane, shocking, unbelievable) -5; academic phrasing ("An Analysis of", "Introduction to") -5.

## Patterns that score high (pick per video; vary across the channel)
| Pattern | Example shape |
|---|---|
| Impossible fact | `The Computer That Was Built 2,000 Years Too Early` |
| Hidden story | `Why the Soviets Hid What Happened to Laika` |
| Stakes question | `What If the Moon Disappeared Tonight?` |
| How did they (instructional curiosity) | `How Did Someone Measure Earth With a Stick?` |
| Everyday thing, hidden reason | `Why Every Stop Sign Is Red and Eight-Sided` |
| Specific moment | `In 1859, the Sun Set Telegraph Wires on Fire` |
| Myth vs reality | `Everyone Gets This Wrong About Black Holes` (only if the video truly corrects a common belief) |
| Superlative / record | `The Farthest Thing Humans Ever Sent` |
| Cost / consequence | `The Mistake That Cost NASA a $125 Million Probe` |

Question marks, numbers and length are neither good nor bad by themselves: use them when they make the title clearer or more concrete.

## Process
1. Write the core promise in one plain sentence ("the viewer will learn why X").
2. Draft 5 titles from different patterns. Score each. Keep the best 2-3 at 90+.
3. Check the title with the thumbnail: they must not repeat the same words; the thumbnail shows the picture, the title adds the question.
4. Put the winner in `PAKET.md`; keep the runners-up there as **Test & Compare** candidates.
5. After publish, if CTR stays under the channel's median after ~48 h, swap to a runner-up (one change at a time, log it in `PAKET.md`).
6. Published videos: suggest new titles to the user; only the user changes a live title.

## Do not
- Promise anything the video does not show (gate G). No fake "nobody knows", no invented numbers.
- Mention AI, the making of the video, or the next video (repo rules).
- Repeat the same template in consecutive titles of one channel.

## Sources
- OverseerOS length study, 2,622 videos: https://www.overseeros.com/blog/best-youtube-title-length-study
- OverseerOS synthesis of 9 title studies: https://www.overseeros.com/blog/youtube-title-score
- SubSub, 120,703 videos (vendor, correlational): https://www.subsub.io/blog/youtube-title-formulas-that-work
- YouTube Help, A/B test titles & thumbnails (watch-time winner): https://support.google.com/youtube/answer/16391400
- Veritasium, We Need To Talk About Clickbait: https://www.veritasium.com/videos/2021/8/17/we-need-to-talk-about-clickbait
- MrBeast production guide coverage: https://www.tubefilter.com/2024/09/17/mrbeast-internal-production-guide-leaked-key-points/
All studies are vendor-run and observational; none measures CTR from impressions. Re-check when YouTube publishes new data.
