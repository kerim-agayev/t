"""Approval stills: one per sentence (near its end) + one just after each cue cut, labelled contact sheets.
(inside this folder) python -B kareler.py              -> stills/s01.png ... (12 per sheet, 3 columns)
python -B kareler.py h2:.3 o3:.8                       -> only these moments (id:fraction of the line) -> stills/ara.png"""
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

S = Path(__file__).resolve().parent
R = S.parents[2] / ".claude/skills/cizgi-karakter/motor/render.mjs"
L = json.loads((S / "sahne.json").read_text(encoding="utf-8"))["cumleler"]
c = {q["id"]: q for q in L}
at = lambda i, f: c[i]["bas"] + f * (c[i]["son"] - c[i]["bas"])
if sys.argv[1:]:
    anlar = [(a, at(*a.split(":")[:1], float(a.split(":")[1]))) for a in sys.argv[1:]]
else:
    # cue words from sahneler.js: w('word') inside a scene -> a still just after the cut
    js = (S / "sahneler.js").read_text(encoding="utf-8")
    cues = {}
    for m in re.finditer(r"S\.(\w+) = \((.*?)(?=\n  S\.|\n  // ---|\n  return S)", js, re.S):
        cues[m[1]] = list(dict.fromkeys(re.findall(r"w\('([^']+)'\)", m[2])))
    anlar = []
    for q in L:
        for word in cues.get(q["id"], []):
            f = q["metin"].lower().find(word.lower()) / len(q["metin"])
            anlar.append((f"{q['id']} @{word}", at(q["id"], min(.97, f + .12))))
        anlar.append((q["id"], q["son"] - .05))
    anlar.sort(key=lambda a: a[1])
    anlar.append(("outro", L[-1]["son"] + 6))
cikti = S / "stills" / "kare"
shutil.rmtree(cikti, ignore_errors=True)
subprocess.run(["node", str(R), "sahne/index.html", "--root", ".", "--stills", ",".join(f"{t:.2f}" for _, t in anlar),
                "--out", str(cikti), "--width", "1920", "--height", "1080", "--timeout", "120"], cwd=S.parent, check=True)
F = ImageFont.truetype("arialbd.ttf", 22)


def sayfa(parca, ad, sutun, w):
    h = w * 9 // 16
    im = Image.new("RGB", (sutun * w, -(-len(parca) // sutun) * h), "black")
    for n, (kimlik, t) in enumerate(parca):
        k = Image.open(cikti / f"frame_{float(f'{t:.2f}'):06.2f}s.png").convert("RGB").resize((w - 4, h - 4), Image.LANCZOS)
        d = ImageDraw.Draw(k)
        d.line([(0, int(k.height * .85)), (k.width, int(k.height * .85))], fill=(255, 0, 0), width=1)   # caption-safe line
        d.rectangle([0, 0, 12 + d.textlength(kimlik, F), 28], fill="black")
        d.text((6, 2), kimlik, font=F, fill="white")
        im.paste(k, (n % sutun * w + 2, n // sutun * h + 2))
    im.save(S / "stills" / ad)


if sys.argv[1:]:
    sayfa(anlar, "ara.png", 3, 640)
else:
    for i in range(0, len(anlar), 12):
        sayfa(anlar[i:i + 12], f"s{i // 12 + 1:02}.png", 3, 640)
print(len(anlar), "stills")
