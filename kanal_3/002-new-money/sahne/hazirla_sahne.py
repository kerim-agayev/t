"""Builds the scene folder: font, narration, timeline (sahne.json).
(inside 002-new-money/sahne) python -B hazirla_sahne.py
Without voice files the timeline is estimated from word counts (no audio is produced).
Once every approved ses/<id>.mp3 exists, the shared konus.py builds the real timeline, ses.wav and altyazi.srt."""
import json
import shutil
import subprocess
import sys
from pathlib import Path

S = Path(__file__).resolve().parent
T = S.parents[2]                                    # t/
shutil.copyfile(S.parents[1] / "fonts/Fredoka.ttf", S / "yazi.ttf")
shutil.copyfile(S.parent / "metin.json", S / "metin.json")
M = json.loads((S / "metin.json").read_text(encoding="utf-8"))
missing = [c["id"] for c in M["cumleler"] if not (S / "ses" / f"{c['id']}.mp3").exists()]
if not missing:
    subprocess.run([sys.executable, "-B", str(T / ".claude/skills/cizgi-karakter/motor/konus.py"), str(S)], check=True)
elif len(missing) < len(M["cumleler"]):
    raise SystemExit(f"voice files missing: {missing}")
else:
    t, rows = 0.0, []
    for c in M["cumleler"]:
        t += c.get("once", .3)
        d = len(c["metin"].split()) / 2.55 + .35
        rows.append({"id": c["id"], "bas": round(t, 3), "son": round(t + d, 3), "metin": c["metin"]})
        t += d + c.get("sonra", .2)
    (S / "sahne.json").write_text(json.dumps({"sure": round(t + .5, 3), "cumleler": rows}), encoding="utf-8")
    print(f"estimated timeline: {len(rows)} sentences, {t:.1f} s (no voice)")
