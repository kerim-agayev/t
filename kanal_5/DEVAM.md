# Channel 5 handoff (2026-12-02, later): video 4 "Leonardo's cart" (topic #38), Approval 1 given (title 1, thumbnail 1), FINAL VIDEO DONE, user to watch

Language: talk to the user only in Turkish (short, few tokens); all files in English.

## State
- Script `004-leonardo-cart/SENARYO.md` (80 lines; screen changes listed at its bottom), research `ARASTIRMA.md`, titles `ANALIZ.md`, package draft `PAKET.md` (title 1 + thumbnail 1 recommended, description, chapters from DRAFT timing, licences, checklist).
- Draft timeline done: `zaman.json` + `ses_taslak/` (edge-tts, 8:46). 6 lines over 135 chars (Turn_6, Today_8, Today_11, Lion_6, Lion_10, End_7): fine for TTS, check pacing.
- 3D: `lib/araba.js` (cart with kip araba/saat/kam, drum cutaway, cam followers, exploded/scale/wireframe, our redrawn sheet as canvas texture, blank sheet, gilded lion with chest doors + lilies, stage door, grid, `yolda()` path helper), `lib/cekimler.js` (all 80 shots + KAPAK 1-3), `lib/ui.js` badges REDRAWN / SOURCE added. Floor darkened in `lib/sahne.js`.
- Contact sheets `onizleme/sayfa_1..7.png` checked frame by frame; layout check `--denetim`: 0 warnings after fixes. Thumbnails `kapak/kapak_1..3.png`.
- Skills used: threejs-webgl (opened), hikaye-senaryo + video-basligi (earlier). still-image-editing not needed.

## Done after approval (2026-12-02)
- ElevenLabs (key 2, Daniel), 39/80 DUYGU tags. ses_kontrol: only name spellings by Whisper; Today_9 text changed to "inside drums" (SENARYO + sahneler) and regenerated. Final timeline 8:35, altyazi.srt, PAKET chapters updated. Contact sheets re-rendered on final timing: 0 layout warnings.
- Final render started on this PC (RTX 3060): `sh araclar/paralel.sh 004-leonardo-cart python` (logs in media/). If interrupted, rerun the same command.
- Final `004-leonardo-cart/video.mp4` (8:35, 1080p30, 254 MB). Today_5-7 got camera drift (was 8 s frozen) and Today was re-rendered.
- Final checks: full decode OK, no black, no frozen (>=2 s), -16.4 LUFS, peak -1.3 dB; 80 sentence frames + 147 interval frames looked at, no defects; sync 80 lines, 1 flag (Whisper spelling Rosheim/Pedretti).
- Work PC: no Desktop `videolar` copy (memory); copy at home as `videolar/kanal 5/04 - leonardo cart.mp4`. GitHub push only on request (make <100 MB copy with ffmpeg -crf 24 -tune animation, `git add -f`).
- User must listen: names Pedretti, Rosheim, Lomazzo, Argentan, Clos Lucé, Canestrini, Semenza, Calvi.

## Known weak spots (tell the user)
- Peak (End_0-3): three carts at 0.8 scale in rows; readable but busy.
- Lion is a simple toy-like figure; lilies look like stacked discs.
- No tick sound (line 33): no SFX in the pipeline.
- Cart proportions generic (not measured from the drawing); always badged RECONSTRUCTION.

## (old) Next after approval
1. Credit query (two keys in `t/.env`, query both; never print it). DUYGU tags in `sahneler.py`. `araclar/eleven.py` (voice Daniel), `araclar/ses_kontrol.py` transcript check.
2. `zaman.py 004-leonardo-cart` (final timing) -> re-run `kare.py` and re-check; chapters in PAKET.md.
3. Final: `sh araclar/paralel.sh 004-leonardo-cart <python>` (work PC), then `final_kontrol.py` (kare, aralik, teknik, senkron). Copy rules: root CLAUDE.md.

## Commands (from `t/kanal_5`)
`PYTHONUTF8=1 uv run --no-project -q -p 3.13 --with pillow python araclar/kare.py 004-leonardo-cart [ids|kapak|--denetim]`

## Rules
Write only inside `t/kanal_5/`. Do not touch 001/002/003. No ElevenLabs or video without approval. Commit/push only on request. One reviewer per approval (already done for the script; screen changes above were only self-checked).

## Not verified
Pedretti 1975, Rosheim 2001/2006, Canestrini, Semenza texts (only via IMSS summaries); NYT 2004 test report (second-hand); no scholarly critique of Rosheim found; demand not measured.
