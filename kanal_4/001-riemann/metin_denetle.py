"""sahneler.TEXT, SENARYO.md tablosundaki metinle aynı sırada ve birebir mi?  ../.venv/Scripts/python metin_denetle.py"""
import ast
import re
from pathlib import Path

H = Path(__file__).parent
agac = ast.parse((H / "sahneler.py").read_text(encoding="utf-8"))
TEXT = next(ast.literal_eval(n.value) for n in agac.body if isinstance(n, ast.Assign) and n.targets[0].id == "TEXT")
kod = [s for v in TEXT.values() for s in v]
belge = re.findall(r"^\| [a-h]\d+b? \| (.+?) \|", (H / "SENARYO.md").read_text(encoding="utf-8"), re.M)
for a, b in zip(kod, belge):
    if a != b:
        print("FARK\n kod  :", a, "\n belge:", b)
assert kod == belge, (len(kod), len(belge))
print("OK", len(kod), "cümle birebir;", sum(len(s.split()) for s in kod), "sözcük;", sum(map(len, kod)), "karakter")
