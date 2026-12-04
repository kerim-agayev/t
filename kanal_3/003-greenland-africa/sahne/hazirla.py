"""Narration + timeline for the scene page. Source of truth for the text: ../SENARYO.md scene table.
(inside 003-greenland-africa/sahne) python -B hazirla.py
Writes metin.json (ids, text, emotion tags, pauses). Without voice files the timeline (sahne.json) is estimated
from word counts; once every ses/<id>.mp3 exists, the shared konus.py builds the real timeline, ses.wav and the srt."""
import json
import re
import subprocess
import sys
from pathlib import Path

S = Path(__file__).resolve().parent
T = S.parents[2]
PAUSE = {"h4": 1.6, "q1": 1.4, "q3": 1.4, "q6": 1.4, "h10": .6, "o6": .5, "m7": .5, "s13": .6, "q8": .6, "w5": .6, "p5": .6, "r8": .6,
         "e3": 13.0}  # e3: 12 s wordless outro follows

rows = []
for line in (S.parent / "SENARYO.md").read_text(encoding="utf-8").split("## Scene table")[1].splitlines():
    m = re.match(r"\| (\w+) \| (.+?) \| (.+?) \| (.+?) \|$", line)
    if not m or m[1] in ("id", "outro"):
        continue
    row = {"id": m[1], "metin": m[2], "ekran": m[3], "kaynak": m[4]}
    if row["metin"].startswith("["):
        row["duygu"], row["metin"] = row["metin"].split("] ", 1)
        row["duygu"] += "]"
    if row["id"] in PAUSE:
        row["sonra"] = PAUSE[row["id"]]
    rows.append(row)
assert len({r["id"] for r in rows}) == len(rows)
(S / "metin.json").write_text(json.dumps({"ses": "en-US-AndrewNeural", "hiz": "+0%", "cumleler": rows}, ensure_ascii=False, indent=0), encoding="utf-8")

missing = [r["id"] for r in rows if not (S / "ses" / f"{r['id']}.mp3").exists()]
if not missing:
    subprocess.run([sys.executable, "-B", str(T / ".claude/skills/cizgi-karakter/motor/konus.py"), str(S)], check=True)
elif len(missing) < len(rows):
    raise SystemExit(f"voice files missing: {missing}")
else:
    t, out = 0.0, []
    for r in rows:
        t += r.get("once", .3)
        d = len(r["metin"].split()) / 2.45 + .35     # ~147 wpm
        out.append({"id": r["id"], "bas": round(t, 3), "son": round(t + d, 3), "metin": r["metin"]})
        t += d + r.get("sonra", .2)
    (S / "sahne.json").write_text(json.dumps({"sure": round(t, 3), "cumleler": out}), encoding="utf-8")
    print(f"estimated timeline: {len(out)} sentences, {t:.1f} s ({t / 60:.2f} min, no voice)")
