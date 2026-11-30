# Channel 7 handoff (2026-11-30, 5th handoff)

Language: talk to the user only in Turkish (short, few tokens); all files in English.

## Task (user, verbatim in Turkish)
"ilk konuya basla ama cok iyi analiz etmelisin bu konuyu guzel hooklar olmali ve dikkat cekcii olmali, git arastirma yap butarz videolarda nasil senaryolar kullaniliyor"
Meaning: start video 1 (#1 Berlin Wall, "How the Berlin Wall Worked, and How It Opened", draft title); analyse deeply; strong hooks; research script structures of the genre.

## Decisions and approvals
- Approved: style A "dossier desk" + Three.js and Blender; 50-topic list; start of video 1.
- NOT approved: script, narration, stills, thumbnail, title, voice, channel name. No ElevenLabs audio, no video.

## Read first
1. `kanal_7/CLAUDE.md` (strict rules, sensitive-event rules, style, steps)
2. `kanal_7/001-berlin-wall/SCRIPT_STUDY.md` (genre study, proposed angle, hook directions)
3. `kanal_7/001-berlin-wall/ARASTIRMA.md` (sources, claims, conflicts, traps)
Then skill `hikaye-senaryo` before writing.

## Done
- Genre study (`SCRIPT_STUDY.md`; its limits are written there).
- Research (`ARASTIRMA.md`): pages downloaded and read 2026-11-30. Raw copies were only in the old session scratchpad; re-download from the URLs if needed.

## Next steps (continue 2026-12-01)
Done: `001-berlin-wall/HAKLAR.md` (14 usable photos, 500 px previews in `foto/`; download full size before production), `SENARYO.md` (hook A, 62-row table, own check + independent review).
2026-11-30: user saw the summary and the style-per-scene plan (boards / collage / Blender / Three.js) and said "approved, start". Treated as OK for angle, hook A, script direction and starting visuals; **not** Approval 1.
Done: style frame `stil/stil_karesi.png` (`stil/stil.html` + `stil/model.py` -> `model.png`). **User has not reacted to it yet.**
1. Show the style frame, apply feedback.
2. Separate checkpoint model (barrier), refine strip model, Three.js map style, scene stills for all 62 rows (one preview sheet), 3 thumbnails, title, `PAKET.md`. Ask for voice and channel name. **Approval 1.**

Style frame re-render: Blender `-b --factory-startup -P stil/model.py`; then headless Edge `--screenshot` of `stil.html` at 1920x1080.
Style-frame limits: strip widths compressed (not to scale); tower spacing not shown; watchtower/lamp shapes are generic, not checked against reference photos (do that for scene stills).

## Traps (details in ARASTIRMA)
- No spike mats / tank traps in a 1989 model (removed by 1983); no self-firing devices in Berlin.
- Bornholmer: "about 23:30" (one bpb entry says 23:14). Exodus 2.7-3 million (not the Foundation's "four million").
- The rule still required an application; release was planned for 10 Nov.

## Notes
- Angle: "every layer was built to stop a person; nothing was built to stop an announcement", one Blender strip used twice. Possible turn: 22:42 West German TV said the gates were open while they were not yet.
- Work PC: i5-12400F, RTX 3060, Blender 5.1; other sessions may run heavy jobs (do not touch). Venv to borrow: `kanal_4/.venv`.
- Uncommitted: `kanal_7/`, language rule in root and channel `CLAUDE.md`. Commit/push only on request. `kanal_4/001-riemann/ses_ornek/` is not ours. Nothing running in background.
