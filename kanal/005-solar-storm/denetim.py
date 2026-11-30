"""Cue check: a still of every finished cue (no video is encoded) -> media/cue/*.png and media/cue_sheet_NN.png.
(in kanal/) .venv/Scripts/python 005-solar-storm/denetim.py [Scene ...]"""
import os
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path[:0] = [str(HERE.parent), str(HERE)]
os.environ["KARE"] = "1"

from manim import tempconfig                              # noqa: E402
from PIL import Image, ImageDraw                          # noqa: E402

import sahneler                                           # noqa: E402
from tahta import sesler                                  # noqa: E402

sesler(sahneler.TEXT, HERE)                               # free draft voice, only missing files
for name in sys.argv[1:] or sahneler.TEXT:
    with tempconfig({"pixel_width": 960, "pixel_height": 540, "frame_rate": 30, "save_last_frame": True,
                     "disable_caching": True, "media_dir": str(HERE / "media"), "verbosity": "ERROR"}):
        getattr(sahneler, name)().render()
    print("scene", name, flush=True)

for old in (HERE / "media").glob("cue_sheet_*.png"):
    old.unlink()
for n, (name, lines) in enumerate(sahneler.TEXT.items(), 1):
    files = [HERE / "media/cue" / f"{name}_{i}.png" for i in range(len(lines))]
    if not all(f.exists() for f in files):
        continue
    page = Image.new("RGB", (1930, ((len(files) + 1) // 2) * 550 - 10), (200, 40, 40))
    for i, f in enumerate(files):
        im = Image.open(f).convert("RGB").resize((960, 540))
        ImageDraw.Draw(im).text((4, 528), f"{name}_{i}", fill=(255, 0, 255))
        page.paste(im, ((i % 2) * 970, (i // 2) * 550))
    page.save(HERE / "media" / f"cue_sheet_{n:02}.png")
