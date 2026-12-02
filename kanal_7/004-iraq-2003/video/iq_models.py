# Blender shots for video 4 (reconstruction models, simplified; no claim rests on them). CPU only (GPU crashed this PC's driver 2026-12-01).
#   blender -b --factory-startup -P iq_models.py -- still [shot ...]  -> render/<shot>.jpg + render/labels.js
#   blender -b --factory-startup -P iq_models.py -- seq [shot ...]    -> render/seq/<shot>/NNNN.jpg + render/seq/<shot>.js (after approval)
# ponytail: sizes and equipment are generic placeholders, NOT the real tube or trailer dimensions; screen note says "simplified".
import bpy, bmesh, json, math, os, sys, time
from bpy_extras.object_utils import world_to_camera_view
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, "..", "..", "002-sputnik", "video"))
import models as M
from models import V, pi, rad, lerp, mat, empty, mesh, lathe, cyl, box, ball, light, camera, world
OUT = os.path.join(H, "render"); os.makedirs(OUT, exist_ok=True)
FPS = int(os.environ.get("FPS", 10))
alu = lambda: mat("alu", (196, 200, 204), .26, 1)
dark = lambda: mat("dark", (22, 22, 24), .5)
paint = lambda: mat("paint", (120, 124, 96), .55, .2)
red = lambda: mat("red", (170, 50, 36), .45, .1)
cut = lambda: mat("cut", (225, 160, 90), .4, .6)          # cut faces glow warm so the wall thickness reads


def shell(L, ro, ri, a0, a1, m, parent=None, loc=(0, 0, 0), seg=64):
    """Hollow tube along X, only the angle range a0..a1 (radians). Cut faces use the warm material."""
    n = max(2, int(seg * (a1 - a0) / math.tau) + 1); ang = [lerp(a0, a1, i / (n - 1)) for i in range(n)]
    spec = {"o0": (-L / 2, ro), "o1": (L / 2, ro), "i0": (-L / 2, ri), "i1": (L / 2, ri)}
    bm = bmesh.new(); R = {k: [bm.verts.new((x, r * math.cos(a), r * math.sin(a))) for a in ang] for k, (x, r) in spec.items()}
    for i in range(n - 1):
        bm.faces.new((R["o0"][i], R["o1"][i], R["o1"][i + 1], R["o0"][i + 1]))
        bm.faces.new((R["i0"][i + 1], R["i1"][i + 1], R["i1"][i], R["i0"][i]))
    o = mesh(bm, m, parent, loc)
    bm = bmesh.new(); R = {k: [bm.verts.new((x, r * math.cos(a), r * math.sin(a))) for a in ang] for k, (x, r) in spec.items()}
    for i in range(n - 1):
        bm.faces.new((R["o0"][i], R["i0"][i], R["i0"][i + 1], R["o0"][i + 1]))
        bm.faces.new((R["o1"][i + 1], R["i1"][i + 1], R["i1"][i], R["o1"][i]))
    if a1 - a0 < math.tau - .01:
        for k in (0, n - 1): bm.faces.new((R["o0"][k], R["o1"][k], R["i1"][k], R["i0"][k]))
    mesh(bm, cut(), o, smooth=False); return o


def studio():
    box((0, 0, -.2), (18, 9, .4), mat("top", (24, 26, 28), .3, .1), None, .05)
    box((0, 6, 3), (40, .4, 16), mat("wall", (26, 38, 34), .85), None, 0)
    world((.002, .0025, .003), None, ((.004, .006, .01), (.08, .09, .1)))
    light("AREA", 380, (1, .86, .65), (-4, -4, 6), (0, 0, 1), size=3)
    light("AREA", 300, (.5, .65, 1), (5, 3, 4), (0, 0, 1), size=5)
    light("AREA", 260, (1, 1, 1), (0, -6, 2), (0, 0, 1), size=4)


def cradle():
    for dx in (-1.4, 1.4): box((dx, 0, .35), (.3, 1.6, .7), dark(), None, .04)


def tube(parent, L=4, R=.5, a0=rad(-115), a1=rad(115)):
    shell(L, R, R - .07, a0, a1, alu(), parent)


def cam_orbit(cam, u, r, h, aim, a0, a1, lens=45):
    a = lerp(a0, a1, u)
    cam.location = (aim[0] + r * math.sin(a), aim[1] - r * math.cos(a), h)
    cam.rotation_euler = (V(aim) - V(cam.location)).to_track_quat("-Z", "Y").to_euler(); cam.data.lens = lens


def b_tube():
    studio(); cradle(); r = empty(None, (0, 0, 1.15)); tube(r)
    camera((0, -8, 3), (0, 0, 1), 45); cam = bpy.context.scene.camera

    def upd(u, t):
        r.rotation_euler.x = rad(8) + .3 * math.sin(t * .8)
        cam_orbit(cam, u, 6.2, 2.4, (0, 0, 1.1), rad(-25), rad(20))
        return {"tube": (.6, 0, 1.65)}
    return upd


def b_cent():
    studio(); cradle(); h = empty(None, (0, 0, 1.4))
    shell(4.6, 1.0, .94, rad(-105), rad(105), mat("case", (70, 78, 84), .35, .8), h)
    rot = empty(None, (0, 0, 1.4)); tube(rot, 3.6, .55, 0, math.tau)
    cyl((-2.6, 0, 1.4), (-2.0, 0, 1.4), .12, red()); cyl((2.0, 0, 1.4), (2.6, 0, 1.4), .12, red())
    camera((0, -8, 3), (0, 0, 1.3), 45); cam = bpy.context.scene.camera

    def upd(u, t):
        rot.rotation_euler.x = t * 5
        cam_orbit(cam, u, 7.2, 3.2, (0, 0, 1.3), rad(-30), rad(15))
        return {"rotor": (0, 0, 1.95)}
    return upd


def b_rocket():
    studio(); cradle(); r = empty(None, (0, 0, 1.15)); tube(r, 4, .5, 0, math.tau)
    nose = lathe([(.5, 0), (.44, .55), (.3, 1.1), (.12, 1.55), (.01, 1.75)], red(), r); nose.rotation_euler.y = rad(90); nose.location = (2, 0, 0)
    cyl((-2, 0, 0), (-2.5, 0, 0), .32, dark(), r, r1=.5)
    for a in range(4):
        f = empty(r); f.rotation_euler.x = a * pi / 2 + pi / 4
        bm = bmesh.new(); bm.faces.new([bm.verts.new(p) for p in ((-1.2, 0, .5), (-2.1, 0, 1.2), (-2.4, 0, 1.2), (-2.0, 0, .45))])
        o = mesh(bm, red(), f, smooth=False); o.modifiers.new("s", "SOLIDIFY").thickness = .05
    camera((0, -8, 3), (0, 0, 1), 45); cam = bpy.context.scene.camera

    def upd(u, t):
        r.rotation_euler.x = t * .5
        cam_orbit(cam, u, 9, 2.6, (0, 0, 1.1), rad(-25), rad(20))
        return {"rocket": (.2, 0, 1.7)}
    return upd


def vehicle(kind, y):
    """Cutaway container on a truck trailer or a rail flatbed, open toward the camera (-Y); tanks, a pipe and a pump inside."""
    e = empty(None, (0, y, 0)); L, W, Hh = 6.6, 2.3, 2.5; z0 = .9 if kind == "truck" else .75
    box((0, 0, z0), (L + .4, W, .25), dark(), e, .03)
    xs = (-1.2, 0, 1.2) if kind == "truck" else (-2.4, 2.4)
    for x in xs:
        for sy in (-1, 1):
            w = cyl((x * 1.6 + 1.3 * (kind == "truck"), sy * (W / 2 + .05), .5), (x * 1.6 + 1.3 * (kind == "truck"), sy * (W / 2 - .2), .5), .5, mat("tire", (14, 14, 14), .7), e, seg=24)
            w.rotation_euler = (pi / 2, 0, 0)
    box((0, W / 2 - .05, z0 + Hh / 2 + .12), (L, .1, Hh), paint(), e, .02)
    for sx in (-L / 2, L / 2): box((sx, 0, z0 + Hh / 2 + .12), (.1, W, Hh), paint(), e, .02)
    box((0, 0, z0 + Hh + .2), (L + .1, W + .05, .08), paint(), e, .02)
    for x in (-2.2, -.7, .8, 2.3):
        cyl((x, .1, z0 + .13), (x, .1, z0 + 1.9), .5, alu(), e, seg=32); ball(.5, (x, .1, z0 + 1.9), alu(), e, 24)
    cyl((-2.6, -.6, z0 + 1.0), (2.8, -.6, z0 + 1.0), .07, red(), e, seg=12)
    box((0, -.7, z0 + .5), (.9, .5, .7), dark(), e, .04)
    if kind == "truck":
        box((-4.5, 0, z0 + .9), (1.9, W, 1.8), mat("cab", (84, 92, 70), .5, .2), e, .08)
        box((-5.2, 0, z0 + 1.4), (.5, W - .3, .8), mat("glass", (20, 30, 40), .1, .5), e, .03)
    return e


def b_trailer():
    studio(); t = vehicle("truck", 0); t.location.x = .8; vehicle("rail", 6.2).location.__setitem__(0, -3.5)
    box((0, 6.2, .35), (20, 2.2, .06), mat("ballast", (40, 38, 34), .9), None, 0)
    camera((0, -14, 5), (0, 2, 1.8), 40); cam = bpy.context.scene.camera

    def upd(u, t):
        cam_orbit(cam, u, 20, 9.5, (-.5, 3, 1.4), rad(-18), rad(22), 38)
        return {"tr": (.8, 0, 3.7), "rail": (0, 6.2, 3.6)}
    return upd


SHOTS = {"b1": b_tube, "b2c": b_cent, "b2r": b_rocket, "b3": b_trailer}


def setup(name):
    bpy.ops.wm.read_factory_settings(use_empty=True); M.MATS.clear()
    upd = SHOTS[name]()
    sc = bpy.context.scene; r, c = sc.render, sc.cycles
    r.engine = "CYCLES"; c.device = "CPU"; r.threads_mode = "FIXED"; r.threads = 8; r.use_persistent_data = True
    r.resolution_x, r.resolution_y, r.resolution_percentage = 1920, 1080, 50
    c.samples = int(os.environ.get("SAMPLES", 24)); c.use_adaptive_sampling = True; c.adaptive_threshold = .05; c.use_denoising = True; c.denoising_use_gpu = False
    if os.environ.get("GPU"):      # only under gpu_guard.ps1 (user asked 2026-12-02); OptiX, small tiles = short kernels, no driver timeout
        pr = bpy.context.preferences.addons["cycles"].preferences; pr.compute_device_type = "OPTIX"; pr.get_devices()
        for dv in pr.devices: dv.use = dv.type == "OPTIX"
        assert any(dv.use for dv in pr.devices), "no OptiX device"
        c.device = "GPU"; c.use_auto_tile = True; c.tile_size = 256
    c.max_bounces = 4; c.diffuse_bounces = 2; c.glossy_bounces = 3; c.caustics_reflective = c.caustics_refractive = False
    sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"
    r.image_settings.file_format = "JPEG"; r.image_settings.quality = 93
    return upd


def frame(upd, u, t, path=None):
    a = upd(u, t); bpy.context.view_layer.update(); sc = bpy.context.scene; out = {}
    for k, p in a.items():
        q = world_to_camera_view(sc, sc.camera, V(p)); out[k] = [round(q.x * 1920), round((1 - q.y) * 1080)]
    if path: sc.render.filepath = path; bpy.ops.render.render(write_still=True)
    return out


if __name__ == "__main__":
    import ctypes; k = ctypes.windll.kernel32; k.GetCurrentProcess.restype = ctypes.c_void_p; k.SetPriorityClass.argtypes = [ctypes.c_void_p, ctypes.c_uint32]; k.SetPriorityClass(k.GetCurrentProcess(), 0x4000)
    mode, *names = sys.argv[sys.argv.index("--") + 1:]; names = names or list(SHOTS)
    lf = os.path.join(OUT, "labels.js"); st = json.loads(open(lf).read().split("=", 1)[1]) if os.path.exists(lf) else {}
    Z = json.load(open(os.path.join(H, "..", "zaman.json"))); C = Z["cumleler"]
    start = [c["bas"] - .15 if i else 0 for i, c in enumerate(C)] + [Z["sure"]]
    for name in names:
        t0 = time.time()
        if mode == "still":
            upd = setup(name); st[name] = frame(upd, .6, 3.0, os.path.join(OUT, name + ".jpg")); open(lf, "w").write("window.STILL=" + json.dumps(st))
        else:                       # seq: name = <shot>r<row>, e.g. b1r24; spin uses absolute time so consecutive rows stay continuous
            shot, row = name.rsplit("r", 1); row = int(row); upd = setup(shot)
            D = start[row] - start[row - 1]; n = math.ceil(D * FPS) + 1; d = os.path.join(OUT, "seq", name); os.makedirs(d, exist_ok=True); labels = []
            for i in range(n):
                f = os.path.join(d, f"{i:04d}.jpg")
                labels.append(frame(upd, i / (n - 1), start[row - 1] + i / FPS, None if os.path.exists(f) else f))
            open(os.path.join(OUT, "seq", name + ".js"), "w").write(f"(window.SEQ=window.SEQ||{{}}).{name}=" + json.dumps({"fps": FPS, "n": n, "labels": labels}))
            import glob; open(os.path.join(OUT, "seq_all.js"), "w").write(";
".join(open(p).read() for p in sorted(glob.glob(os.path.join(OUT, "seq", "*.js")))))
        print(f"TIME {mode} {name} {time.time() - t0:.1f}s", flush=True)
