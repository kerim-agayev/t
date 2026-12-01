"""One still per sentence (and chosen in-between moments) + labelled approval sheets.
(inside this folder) python -B kareler.py            -> stills/sayfa.png (all) and stills/s01.png ...
python -B kareler.py l2:.15 l2:.45                   -> only these moments (id:speech fraction) -> stills/ara.png"""
import json
import shutil
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

S = Path(__file__).resolve().parent
R = S.parents[2] / ".claude/skills/cizgi-karakter/motor/render.mjs"
L = json.loads((S / "sahne.json").read_text(encoding="utf-8"))["cumleler"]
if sys.argv[1:]:
    c = {q["id"]: q for q in L}
    anlar = [(a, c[a.split(":")[0]]["bas"] + float(a.split(":")[1]) * (c[a.split(":")[0]]["son"] - c[a.split(":")[0]]["bas"])) for a in sys.argv[1:]]
else:
    anlar = [(q["id"], q["son"] - .02) for q in L]
cikti = S / "stills" / "kare"
shutil.rmtree(cikti, ignore_errors=True)
subprocess.run(["node", str(R), "index.html", "--stills", ",".join(f"{t:.2f}" for _, t in anlar), "--out", str(cikti), "--width", "960", "--height", "540"], cwd=S, check=True)
F = ImageFont.truetype("arialbd.ttf", 20)


def sayfa(parca, ad, sutun, w):
    h = w * 9 // 16
    im = Image.new("RGB", (sutun * w, -(-len(parca) // sutun) * h), "black")
    for n, (kimlik, t) in enumerate(parca):
        k = Image.open(cikti / f"frame_{float(f'{t:.2f}'):06.2f}s.png").convert("RGB").resize((w - 4, h - 4), Image.LANCZOS)
        d = ImageDraw.Draw(k)
        d.rectangle([0, k.height - 26, 12 + d.textlength(kimlik, F), k.height], fill="black")
        d.text((6, k.height - 24), kimlik, font=F, fill="white")
        im.paste(k, (n % sutun * w + 2, n // sutun * h + 2))
    im.save(S / "stills" / ad)


if sys.argv[1:]:
    sayfa(anlar, "ara.png", 3, 640)
else:
    sayfa(anlar, "sayfa.png", 5, 384)
    for i in range(0, len(anlar), 12):
        sayfa(anlar[i:i + 12], f"s{i // 12 + 1:02}.png", 3, 640)
print(len(anlar), "kare")
