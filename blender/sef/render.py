"""blender -b --factory-startup -P render.py -- kare 1 90 190   (onizleme)
blender -b --factory-startup -P render.py -- video            (240 kare)"""
import bpy, sys, runpy
from pathlib import Path

K = Path(__file__).parent
args = sys.argv[sys.argv.index("--") + 1:]
runpy.run_path(str(K / "sahne.py"), init_globals={"KLASOR": str(K)}, run_name="__main__")
sc = bpy.data.scenes["Sef"]
if args[0] == "kare":
    sc.render.resolution_percentage = 50
    kareler = [(int(a), f"onizleme_{int(a):03d}") for a in args[1:]]
else:
    kareler = [(f, f"k_{f:04d}") for f in range(sc.frame_start, sc.frame_end + 1)]
for f, ad in kareler:
    sc.frame_set(f)  # sahne.py icindeki guncelle() calisir
    sc.render.filepath = str(K / "kare" / f"{ad}.png")
    bpy.ops.render.render(write_still=True, scene=sc.name)
