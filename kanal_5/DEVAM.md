# Channel 5 handoff (2026-12-01): video 2 PRODUCED, waiting for the user to watch

- `002-roman-crane/video.mp4`: 1920x1080 30 fps, 7:37, 306 MB (local only; shrink before any push). `altyazi.srt`; chapters in `PAKET.md`.
- Approval 1 and voice given 2026-12-01; AI-voice description line removed on user request. Voice: `.env` voice id (Daniel, same as video 1) with ELEVENLABS_API_KEY_2.
- Changes after approval: reveal thresholds in `lib/cekimler.js` aligned to the final word times; three titles moved onto cards (Wheel_3, Windlass_0, Close_1); `Pulleys_7` and `Close_0` regenerated; `ses/Grip_3.mp3` raised 4 dB (original in `media/ses_eski/`).
- Checked: all sentences transcribed, 73 final frames and 3.5 s motion frames viewed, sync check (spelling differences only), full decode, no black parts, -16.5 LUFS. Long silences in Hook_4 and Run_2 are intentional pauses.
- Not checked: audio not heard. Listen to "Real pulleys rub" (Pulleys_7, heard as "police"), "Vitruvius" (Older_4, Known_0), "windlass", "Coulton", "Haterii". Motion judged from stills only.
- Closing line teases "next video: the chess machine" (approved script).

## Next
User watches. Fix what they report. Pushed 2026-12-01: `002-roman-crane/video_github.mp4` (CRF 27, 78 MB, SSIM 0.980, not viewed). On the home PC copy it to Desktop `videolar/kanal 5/02 - roman crane.mp4`.

## Rules
Write only inside `t/kanal_5/`. Do not change 001. Never print `t/.env`. Commit/push only when asked. No ElevenLabs voice or video without approval.
