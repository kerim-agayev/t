"""blender -b --factory-startup -P render.py -- kare 1 60 120   (onizleme, yarim boy)
blender -b --factory-startup -P render.py -- video          (120 kare)
Sahneyi sahne.py ile bastan kurar, GPU (OptiX) ile render eder."""
import bpy, sys, runpy
from pathlib import Path

K = Path(__file__).parent
args = sys.argv[sys.argv.index("--") + 1:]
runpy.run_path(str(K / "sahne.py"), init_globals={"KLASOR": str(K)}, run_name="__main__")
sc = bpy.data.scenes["Limonad"]
p = bpy.context.preferences.addons["cycles"].preferences
p.compute_device_type = "OPTIX"
p.get_devices()
for d in p.devices:
    d.use = d.type == "OPTIX"
assert any(d.use for d in p.devices), "OptiX GPU bulunamadi"

if args[0] == "kare":
    sc.render.resolution_percentage = 60
    for f in map(int, args[1:]):
        sc.frame_set(f)
        sc.render.filepath = str(K / "kare" / f"onizleme_{f:03d}.png")
        bpy.ops.render.render(write_still=True, scene=sc.name)
else:
    bpy.ops.render.render(animation=True, scene=sc.name)
