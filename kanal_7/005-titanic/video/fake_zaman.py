# Placeholder timeline from SCRIPT.md (13.7 chars/s) so stills can be built before audio. Replaced by the real zaman.json after audio.
# Rows follow the table order: row 54 = script line 53b, rows 55-62 = lines 54-61, row 63 = wordless outro (12 s).
import re, json, os
H = os.path.dirname(os.path.abspath(__file__)); rows = []
for l in open(os.path.join(H, "..", "SCRIPT.md"), encoding="utf-8"):
    m = re.match(r"\| (\d+b?|OUT) \| (.+?) \| .*", l)
    if m: rows.append("" if m.group(1) == "OUT" else m.group(2))
t, cs = .45, []
for i, x in enumerate(rows):
    d = max(1.2, len(x) / 13.7) if x else 12; cs.append({"id": f"L{i+1}", "sahne": "S", "i": i, "bas": round(t, 2), "son": round(t + d, 2), "ara": 0, "metin": x}); t += d + .3
json.dump({"kip": "placeholder", "sure": round(t + 1, 1), "sahneler": [], "cumleler": cs}, open(os.path.join(H, "..", "zaman.json"), "w"), indent=1)
print(len(rows), "rows", round(t / 60, 1), "min")
