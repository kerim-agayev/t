# Adds the wordless outro row (row 63) to zaman.json after zaman.py (which keeps it as a 12.5 s pause after the last line).
import json, os
p = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "zaman.json"); z = json.load(open(p, encoding="utf-8")); c = z["cumleler"]
if c[-1]["id"] != "OUT":
    c.append({"id": "OUT", "sahne": "S7", "i": len(c), "bas": round(c[-1]["son"] + .3, 3), "son": z["sure"] - .2, "ara": 0, "metin": ""})
    json.dump(z, open(p, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
print(len(c), "rows", z["sure"])
