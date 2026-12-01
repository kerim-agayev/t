# Render speed test, B3 airfield: build once, move objects per frame, persistent data, CPU only.
#   blender -b --factory-startup -P speed.py -- <outdir>
import bpy, os, sys, time
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
import tests as T

# (name, resolution %, samples, adaptive threshold)
CASES = [("540_s32", 50, 32, .02), ("540_s12", 50, 12, .05), ("720_s12", 200 / 3, 12, .05), ("720_s8", 200 / 3, 8, .1)]

T.low_priority()
out = sys.argv[sys.argv.index("--") + 1]
bpy.ops.wm.read_factory_settings(use_empty=True); T.MATS.clear()

planes = []
real = T.bomber
def keep(*a, **k):
    planes.append(real(*a, **k)); return planes[-1]
T.bomber = keep
t0 = time.time(); T.shot_field(0, 0); print(f"BUILD {time.time() - t0:.1f}s", flush=True)

taxi = planes[0]
hubs = [(o, o.rotation_euler.x) for o in taxi.children if o.type == "EMPTY" and o.rotation_euler.x != 0]
assert len(hubs) == 4, len(hubs)
water = next(n for n in bpy.data.materials["water"].node_tree.nodes if n.type == "TEX_NOISE")
sc = bpy.context.scene; cam = sc.camera
r, c = sc.render, sc.cycles
r.engine = "CYCLES"; c.device = "CPU"                    # CPU only: GPU crashed the driver on this PC
r.threads_mode = "FIXED"; r.threads = 8; r.use_persistent_data = True
r.resolution_x, r.resolution_y = 1920, 1080
c.use_adaptive_sampling = True; c.use_denoising = True; c.denoising_use_gpu = False
c.max_bounces = 4; c.diffuse_bounces = 2; c.glossy_bounces = 2; c.transparent_max_bounces = 8
c.caustics_reflective = c.caustics_refractive = False
sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"
r.image_settings.file_format = "JPEG"; r.image_settings.quality = 93

for name, pct, samples, thr in CASES:
    r.resolution_percentage = int(pct + .5); c.samples = samples; c.adaptive_threshold = thr
    for i in range(3):                                   # three consecutive frames at 15 fps, mid shot
        u = .4 + i / (38 * 15); t = u * T.DUR
        taxi.location.x = -34 + 13 * t
        for h, a0 in hubs: h.rotation_euler.x = a0 + t * 23
        water.inputs["W"].default_value = t * .35
        k = T.span(u, 0, 1)
        cam.location = T.V((34, -62, 4.5)).lerp(T.V((-66, -92, 36)), k)
        aim = T.V((-18, -6, 6.5)).lerp(T.V((6, 20, 2)), k)
        cam.rotation_euler = (aim - cam.location).to_track_quat("-Z", "Y").to_euler()
        r.filepath = os.path.join(out, f"{name}_{i}.jpg")
        t0 = time.time(); bpy.ops.render.render(write_still=True)
        print(f"TIME {name} frame{i} {time.time() - t0:.1f}s", flush=True)
