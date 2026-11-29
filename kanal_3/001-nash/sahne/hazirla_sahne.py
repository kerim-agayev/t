"""Sahne klasörünü kurar: karakter kiti, poz görselleri, font, metin ve taslak ses çizelgesi.
(001-nash/sahne içinde) PYTHONUTF8=1 ../../../kanal_2/.venv/Scripts/python.exe -B hazirla_sahne.py
Onaylı ses üretilince ses/<id>.mp3 dosyaları buraya konur ve betik yeniden çalıştırılır."""
import json
import shutil
import subprocess
import sys
from pathlib import Path

from PIL import Image

S = Path(__file__).resolve().parent
T = S.parents[2]                                    # t/
K = T / "karakterler/mor-kapuson"
M = T / ".claude/skills/cizgi-karakter/motor"


def calistir(*a):
    subprocess.run([sys.executable, "-B", *map(str, a)], check=True)


for ad, alt in (("dusunen", S / "poz_dusunen"), ("saskin", S / "poz_saskin")):
    kaynak = S / "_gecici"
    kaynak.mkdir(exist_ok=True)
    im = Image.open(K / f"pozlar/{ad}.png").convert("RGB")
    if ad == "saskin":                              # kol ağzındaki küçük beyaz leke mora boyanır
        px = im.load()
        mor = px[345, 618]
        for y in range(606, 640):
            for x in range(312, 342):
                r, g, b = px[x, y]
                if g > 120 and b > 150:
                    px[x, y] = mor
    im.save(kaynak / "karakter.png")
    w, h = im.size
    (kaynak / "karakter.json").write_text(json.dumps({"bolgeler": [[0, 0, w, h // 3], [0, h // 3, w, 2 * h // 3], [0, 2 * h // 3, w, h]], "cizimSirasi": [0, 1, 2]}))
    calistir(M / "hazirla.py", kaynak, alt)
    shutil.rmtree(kaynak)
calistir(M / "hazirla.py", K, S)
shutil.copyfile(S.parents[1] / "fonts/Fredoka.ttf", S / "yazi.ttf")
shutil.copyfile(S.parent / "metin.json", S / "metin.json")
calistir(M / "konus.py", S)
