# Blender shots for video 5 (Titanic flooding model; reconstruction, simplified; no people). CPU only.
#   blender -b --factory-startup -P ti_models.py -- still [shot ...]  -> render/<shot>.jpg + render/labels.js
#   blender -b --factory-startup -P ti_models.py -- seq [shotrROW ...] -> render/seq/<name>/NNNN.jpg + .js (after approval)
# Units: 1 = 10 ft. Ship coords: x forward (bow +), y to port, z up from keel. Camera mostly on the starboard side (-y).
# Sources (scratch/): compartment lengths and bulkhead tops: BR "Watertight Compartments" table; deck heights above the
# 34 ft 7 in waterline (mid / bow / stern): BR "Description of the Ship"; breadth 92.5 ft. C deck bow/stern heights,
# hull lines, superstructure, funnels and slit positions are approximate (screen note says "simplified").
import bpy, bmesh, json, math, os, sys, time
from mathutils import Matrix
from bpy_extras.object_utils import world_to_camera_view
H = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(H, "..", "..", "002-sputnik", "video"))
import models as M
from models import V, pi, rad, lerp, ease, mat, glow, empty, mesh, cyl, box, light, camera, world
OUT = os.path.join(H, "render"); os.makedirs(OUT, exist_ok=True)
FPS = int(os.environ.get("FPS", 10))

LEN = [46, 45, 51, 51, 54, 57, 57, 57, 60, 36, 69, 57, 63, 54, 57, 36]      # ft, bow to stern (sum 850)
BOW = sum(LEN) / 20
XB = [BOW - sum(LEN[:i + 1]) / 10 for i in range(15)]                        # bulkheads A..P
TOP = ["C", "D"] + ["E"] * 7 + ["D"] * 6
NAMES = ["forepeak", "hold 1", "hold 2", "hold 3", "boiler room 6", "boiler room 5", "boiler room 4", "boiler room 3",
         "boiler room 2", "boiler room 1", "engine room", "turbine room", "electric room", "cargo", "cargo", "after peak"]
WL = 3.46                                                                    # 34 ft 7 in draught
DECK = {"C": (30.5, 43.5, 35.5), "D": (20, 33, 25), "E": (11, 24, 16)}       # ft above WL: mid, bow, stern (C ends approx.)
XA, XF = [BOW] + XB, XB + [-BOW]                                             # fore / aft end of each compartment


def dz(d, x):
    mid, b, s = DECK[d]; k = min(1, abs(x) / BOW) ** 2
    return WL + (mid + ((b if x > 0 else s) - mid) * k) / 10


def hb(x):
    w = 4.625
    if x > 20: w *= max(.02, 1 - ((x - 20) / (BOW - 20)) ** 1.7)
    if x < -30: w *= 1 - .62 * ((-30 - x) / (BOW - 30)) ** 2
    return w


def half(x, ztop, side=1, inset=0.0):
    """Half cross-section polyline, keel centre to deck edge (y >= 0 for side 1)."""
    w = max(.02, hb(x) - inset); zb = inset
    return [(0, zb), (side * w * .6, zb), (side * w * .93, .3 + inset * .5), (side * w, 1.2), (side * w, ztop)]


def loft(xs, sec, m, closed=False, parent=None):
    """Surface through cross-sections sec(x) -> [(y, z)]; closed adds end caps (for solids)."""
    bm = bmesh.new(); rings = [[bm.verts.new((x, y, z)) for y, z in sec(x)] for x in xs]
    n = len(rings[0])
    for a, b in zip(rings, rings[1:]):
        for k in range(n if closed else n - 1):
            bm.faces.new((a[k], b[k], b[(k + 1) % n], a[(k + 1) % n]))
    if closed:
        bm.faces.new(rings[0][::-1]); bm.faces.new(rings[-1])
    return bm if parent == "bm" else mesh(bm, m, parent, smooth=False)


def full(x, ztop, inset=.05):
    """Closed full cross-section (port then starboard)."""
    p = half(x, ztop, 1, inset); s = half(x, ztop, -1, inset)
    return p[1:] + s[::-1][:-1]


def hull_mat():
    """Outside: black topsides, red below the waterline; inside faces: light grey."""
    m = bpy.data.materials.new("hull"); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links
    b = n["Principled BSDF"]; b.inputs["Roughness"].default_value = .5
    co = n.new("ShaderNodeTexCoord"); sep = n.new("ShaderNodeSeparateXYZ"); rr = n.new("ShaderNodeValToRGB")
    e = rr.color_ramp.elements; e[0].position, e[0].color = .5, (.32, .045, .03, 1); e[1].position, e[1].color = .505, (.018, .018, .02, 1)
    mr = n.new("ShaderNodeMapRange"); mr.inputs["From Min"].default_value = 0; mr.inputs["From Max"].default_value = 2 * WL
    l.new(co.outputs["Object"], sep.inputs[0]); l.new(sep.outputs["Z"], mr.inputs["Value"]); l.new(mr.outputs[0], rr.inputs[0])
    geo = n.new("ShaderNodeNewGeometry"); mix = n.new("ShaderNodeMixRGB")
    mix.inputs[2].default_value = (.42, .44, .46, 1)
    l.new(geo.outputs["Backfacing"], mix.inputs[0]); l.new(rr.outputs[0], mix.inputs[1]); l.new(mix.outputs[0], b.inputs["Base Color"])
    return m


def ghost(name, rgb, alpha):
    m = bpy.data.materials.new(name); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links; n.clear()
    o = n.new("ShaderNodeOutputMaterial"); mix = n.new("ShaderNodeMixShader"); tr = n.new("ShaderNodeBsdfTransparent")
    pb = n.new("ShaderNodeBsdfPrincipled"); pb.inputs["Base Color"].default_value = rgb + (1,); pb.inputs["Roughness"].default_value = .25
    mix.inputs[0].default_value = alpha; l.new(tr.outputs[0], mix.inputs[1]); l.new(pb.outputs[0], mix.inputs[2]); l.new(mix.outputs[0], o.inputs[0])
    return m


WATER = lambda: mat("water", (40, 120, 200), .15, 0, .5)
SPILL = lambda: mat("spill", (110, 190, 245), .1, 0, 1.2)
RED = lambda: mat("slit", (255, 60, 40), .4, 0, 6)
YEL = lambda: mat("yel", (242, 193, 78), .4, 0, 4)


def ship_model(o):
    s = empty()
    xs = [BOW - i * (2 * BOW) / 120 for i in range(121)]
    hm = hull_mat()
    loft(xs, lambda x: half(x, dz("C", x), 1), hm, parent=s)                                     # port shell (far side)
    if o.get("solid"): loft(xs, lambda x: half(x, dz("C", x), -1)[::-1], hm, parent=s)            # outside view: closed hull
    else: loft(xs, lambda x: half(x, dz("C", x), -1)[::-1], ghost("glass", (.55, .62, .7), .16), parent=s)
    loft(xs, lambda x: [(-hb(x) * .93, .5), (hb(x) * .93, .5)], mat("floor", (60, 62, 64), .8), parent=s)  # inner bottom (clipped visually by hull)
    steel = mat("bulk", (178, 182, 186), .55, .3)
    for i, x in enumerate(XB):                                                                  # 15 bulkheads
        bm = bmesh.new(); bm.faces.new([bm.verts.new((x, y, z)) for y, z in full(x, dz(TOP[i], x), .02)])
        mesh(bm, steel, s, smooth=False)
        if o.get("tops"):
            w = hb(x) - .05; cyl((x, -w, dz(TOP[i], x)), (x, w, dz(TOP[i], x)), .07, YEL(), s, seg=8)
    if o.get("eline"):
        pts = [(x, -hb(x) - .03, dz("E", x)) for x in xs[4:-2]]
        for a, b in zip(pts, pts[1:]): cyl(a, b, .06, YEL(), s, seg=6)
    if o.get("slits"):                                                                          # six openings, schematic positions
        for k, f in enumerate((.55, .4, .5, .45, .3, .8)):
            x = lerp(XF[k], XA[k], f); cyl((x - .9, -hb(x) - .02, 1.0), (x + .9, -hb(x - .9) - .02, 1.0), .09, RED(), s, seg=8)
    if o.get("doors"):
        for i in (3, 4, 5, 6):
            x = XB[i]; box((x - .03, 0, 1.4), (.14, 1.3, 1.8), mat("door", (200, 70, 40), .5, .3, .4), s, 0)
    # superstructure, funnels, masts (simplified)
    sup = mat("white", (225, 222, 212), .6) if o.get("solid") else ghost("supg", (.85, .85, .8), .12)
    box((-4, 0, 8.0), (47, 8.0, 3.2), sup, s, .05)
    box((-4, 0, 9.75), (38, 7.0, .3), mat("deck", (170, 140, 100), .7) if o.get("solid") else sup, s, .02)
    for x in (16.5, 7.5, -1.5, -10.5):
        f = empty(s, (x, 0, 9.6)); f.rotation_euler.y = rad(-5)
        sol = o.get("solid")
        c = cyl((0, 0, 0), (0, 0, 5.2), 1.0, mat("buff", (205, 150, 70), .55) if sol else ghost("bg", (.8, .6, .3), .2), f, seg=24); c.scale.x = 1.3
        c = cyl((0, 0, 5.2), (0, 0, 6.3), 1.0, mat("blk", (18, 18, 18), .5) if sol else ghost("bk", (.1, .1, .1), .2), f, seg=24); c.scale.x = 1.3
    for x in (35, -33): cyl((x, 0, dz("C", x)), (x, 0, 19), .12, mat("mast", (150, 110, 70), .6), s, seg=8)
    for y in (-1.6, 0, 1.6): cyl((-BOW + .6, y, 1.0), (-BOW + .3, y, 1.0), .8 if y else .55, mat("bronze", (160, 110, 60), .3, 1), s, seg=12)
    return s


class Ship:
    def __init__(s, o):
        s.o = o; s.root = ship_model(o); s.dyn = []

    def pose(s, theta=0.0, sink=0.0, piv=(-5, WL)):
        s.M = Matrix.Translation((piv[0], 0, piv[1] - sink)) @ Matrix.Rotation(rad(theta), 4, "Y") @ Matrix.Translation((-piv[0], 0, -piv[1]))
        s.root.matrix_world = s.M

    def w(s, p): return s.M @ V(p)

    def clear(s):
        for o in s.dyn: bpy.data.objects.remove(o, do_unlink=True)
        s.dyn = []

    def water(s, flood, sea=WL):
        """flood: {compartment: fraction of the way from its lowest floor point to sea level (1 = level with the sea)}."""
        spills = []
        for k, f in flood.items():
            if f <= 0: continue
            xs = [lerp(XF[k], XA[k], i / 4) for i in range(5)]
            bm = loft(xs, lambda x: full(x, dz("C", x) - .05, .08), None, closed=True, parent="bm")
            bmesh.ops.transform(bm, matrix=s.M, verts=bm.verts)
            low = min(v.co.z for v in bm.verts); lvl = low + f * (sea - low)
            r = bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, lvl), plane_no=(0, 0, 1), clear_outer=True)
            cut = [e for e in r["geom_cut"] if isinstance(e, bmesh.types.BMEdge)]
            if cut: bmesh.ops.holes_fill(bm, edges=cut)
            s.dyn.append(mesh(bm, WATER(), smooth=False))
            if k < 15:
                top = s.w((XB[k], 0, dz(TOP[k], XB[k])))
                if lvl > top.z - .02: spills.append(k)
        return spills

    def spill(s, k, amount=1.0, wob=0.0):
        """Sheet of water over the top of bulkhead k into the compartment behind it."""
        x0, zt = XB[k], dz(TOP[k], XB[k]); w = hb(x0) * .8; bm = bmesh.new(); rows = []
        for i in range(9):
            u = i / 8 * amount; x = x0 + .25 - 1.6 * u + .1 * math.sin(wob + i); z = zt + .12 - 3.2 * u * u
            rows.append([bm.verts.new(s.w((x, y, z))) for y in (-w, 0, w)])
        for a, b in zip(rows, rows[1:]):
            for j in range(2): bm.faces.new((a[j], a[j + 1], b[j + 1], b[j]))
        o = mesh(bm, SPILL(), smooth=False); o.modifiers.new("t", "SOLIDIFY").thickness = .08; s.dyn.append(o)

    def jets(s, n=6, k=1.0, t=0.0):
        for j, f in enumerate((.55, .4, .5, .45, .3, .8)[:n]):
            x = lerp(XF[j], XA[j], f); a = s.w((x, -hb(x) + .1, 1.0)); b = s.w((x + .3 * math.sin(t * 3 + j), -hb(x) + 2.4 * k, 1.35))
            s.dyn.append(cyl(a, b, .22, SPILL(), r1=.05, seg=8))


def sea_and_set(night=True):
    world((.004, .006, .012), (.02, .035, .06), ((.01, .015, .03), (.18, .24, .32)))
    back = bpy.data.objects
    box((0, 300, WL - 50), (2000, 590, 100), mat("seab", (8, 26, 48), .15, 0), None, 0)       # sea behind the ship
    box((0, -300, WL - 50), (2000, 590, 100), ghost("seaf", (.05, .2, .38), .28), None, 0)    # sea in front: see-through
    box((0, 0, -62), (2000, 12, 100), mat("seab"), None, 0)                                     # deep water under the keel
    light("AREA", 9000, (1, .9, .75), (20, -60, 45), (0, 0, 2), size=30)
    light("AREA", 5000, (.55, .7, 1), (-40, -20, 30), (0, 0, 2), size=30)
    light("AREA", 4000, (1, 1, 1), (0, 40, 40), (0, 0, 2), size=40)


def cam_orbit(cam, u, r, h, aim, a0, a1, lens=40):
    a = lerp(a0, a1, u)
    cam.location = (aim[0] + r * math.sin(a), aim[1] - r * math.cos(a), h)
    cam.rotation_euler = (V(aim) - V(cam.location)).to_track_quat("-Z", "Y").to_euler(); cam.data.lens = lens


def mid(k): return (lerp(XF[k], XA[k], .5), 0, 2.2)


# shot -> (ship options, pose(u, t) -> (theta, sink, flood, spill list, extras), camera(u) args, labels)
def S(opts, state, cam, labels):
    def make():
        sea_and_set(); sh = Ship(opts); camera((0, -60, 20), (0, 0, 3), 40); c = bpy.context.scene.camera

        def upd(u, t):
            sh.clear(); th, sk, fl, extra = state(u, t); sh.pose(th, sk)
            for k in sh.water(fl): sh.spill(k, extra.get("spill", 1), t * 4)
            if extra.get("jets"): sh.jets(6, extra["jets"], t)
            cam_orbit(c, u, *cam)
            return {k: tuple(sh.w(p)) for k, p in labels.items()}
        return upd
    return make


SIX = {0: 1, 1: 1, 2: 1, 3: 1, 4: 1}
SHOTS = {
    # B1 hook: bow cutaway, room 6 at the top of its wall, spilling into room 5
    "b1": S({"tops": 1}, lambda u, t: (3.4, .05, {**SIX, 5: .2 + .15 * u}, {}), (40, 22, (21, 0, 2), rad(-32), rad(-14), 34),
            {"spill": (XB[4], 0, dz("E", XB[4]))}),
    # B1 wide: whole cutaway hull, bow low
    "b1w": S({"tops": 1}, lambda u, t: (3.4, .05, {**SIX, 5: .3}, {}), (95, 26, (-2, 0, 4), rad(-12), rad(6), 40), {}),
    # B1 quiz answer: first four flooded, ship settles but stays up
    "b1q": S({"tops": 1}, lambda u, t: (1.4, .15, {0: 1, 1: 1, 2: 1, 3: 1}, {}), (60, 16, (10, 0, 3), rad(-20), rad(-4), 40),
             {"four": mid(2)}),
    # B2 profile: bulkhead tops and E-deck line, six slits
    "b2": S({"tops": 1, "eline": 1, "slits": 1}, lambda u, t: (0, 0, {}, {}), (92, 18, (0, 0, 4), rad(-6), rad(6), 40),
            {"e": (28, -4.6, dz("E", 28)), "a": (XB[0], 0, dz("C", XB[0])), "b": (XB[1], 0, dz("D", XB[1])), "c": (XB[2], 0, dz("E", XB[2])),
             **{f"c{k}": (lerp(XF[k], XA[k], .5), -4.6, 1.0) for k in range(6)}}),
    # B2 bow close-up: wall tops at C, D, E
    "b2b": S({"tops": 1, "eline": 1, "slits": 1}, lambda u, t: (0, 0, {}, {}), (34, 11, (27, 0, 5), rad(-26), rad(-12), 34),
             {"e": (20, -4.6, dz("E", 20)), "a": (XB[0], 0, dz("C", XB[0])), "b": (XB[1], 0, dz("D", XB[1])), "c": (XB[2], 0, dz("E", XB[2])),
             **{f"c{k}": (lerp(XF[k], XA[k], .5), -4.6, 1.0) for k in range(6)}}),
    # B2 outside: closed hull with six red slits (lines 24, 58)
    "b2s": S({"solid": 1, "slits": 1}, lambda u, t: (0, 0, {}, {}), (40, 6, (24, 0, 2.5), rad(-35), rad(-15), 35),
             {"slit": (lerp(XF[4], XA[4], .3), -4.6, 1.0)}),
    # B3 timed flooding with jets
    "b3": S({"tops": 1, "eline": 1}, lambda u, t: (2.4 * u + .8, .05, {0: .7 + .3 * u, 1: .7, 2: .7, 3: .7, 4: .6 + .4 * u, 5: .08}, {"jets": 1}),
            (40, 12, (18, 0, 2.5), rad(-30), rad(-12), 36), {"r6": mid(4), "r5": mid(5)}),
    # B4 doors: look forward along the inside, doors in the boiler-room walls, water cresting above
    "b4": S({"tops": 1, "doors": 1}, lambda u, t: (3.4, .05, {**SIX, 5: .1}, {}), (19, 11, (XB[4] - 1, 0, 1.6), rad(-52), rad(-40), 30),
            {"door": (XB[5], 0, 1.6), "crest": (XB[4], 0, dz("E", XB[4]))}),
    # B5 last two hours: bow deep, rooms aft of 4 dry
    "b5": S({"tops": 1}, lambda u, t: (10 + 2 * u, .5, {0: 1, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: .5}, {}), (110, 28, (-5, 0, 3), rad(-10), rad(8), 40),
            {"dry": mid(10)}),
    # outro: empty model level at sea, slow orbit
    "b0": S({"solid": 1}, lambda u, t: (0, 0, {}, {}), (110, 22, (0, 0, 5), rad(-40), rad(-10), 40), {}),
}


def setup(name):
    bpy.ops.wm.read_factory_settings(use_empty=True); M.MATS.clear()
    upd = SHOTS[name]()
    sc = bpy.context.scene; r, c = sc.render, sc.cycles
    r.engine = "CYCLES"; c.device = "CPU"; r.threads_mode = "FIXED"; r.threads = 8; r.use_persistent_data = True
    r.resolution_x, r.resolution_y, r.resolution_percentage = 1920, 1080, int(os.environ.get("PCT", 50))
    c.samples = int(os.environ.get("SAMPLES", 24)); c.use_adaptive_sampling = True; c.adaptive_threshold = .05; c.use_denoising = True; c.denoising_use_gpu = False
    if os.environ.get("GPU"):      # only under gpu_guard.ps1 (user asked 2026-12-03); OptiX, small tiles = short kernels, no driver timeout
        pr = bpy.context.preferences.addons["cycles"].preferences; pr.compute_device_type = "OPTIX"; pr.get_devices()
        for dv in pr.devices: dv.use = dv.type == "OPTIX"
        assert any(dv.use for dv in pr.devices), "no OptiX device"
        c.device = "GPU"; c.use_auto_tile = True; c.tile_size = 256
    c.max_bounces = 4; c.diffuse_bounces = 2; c.glossy_bounces = 2; c.transparent_max_bounces = 8; c.caustics_reflective = c.caustics_refractive = False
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
        else:
            import re
            if re.fullmatch(r".+r\d+", name): shot, row = name.rsplit("r", 1); row = int(row); D = start[row] - start[row - 1]; t0s = start[row - 1]
            else: shot, D, t0s = name, float(os.environ.get("LOOP", 12)), 0.0      # one loop per shot, rows play it back and forth
            upd = setup(shot); n = math.ceil(D * FPS) + 1; d = os.path.join(OUT, "seq", name); os.makedirs(d, exist_ok=True); labels = []
            for i in range(n):
                f = os.path.join(d, f"{i:04d}.jpg")
                labels.append(frame(upd, i / (n - 1), t0s + i / FPS, None if os.path.exists(f) else f))
            open(os.path.join(OUT, "seq", name + ".js"), "w").write(f"(window.SEQ=window.SEQ||{{}}).{name}=" + json.dumps({"fps": FPS, "n": n, "labels": labels}))
            import glob; open(os.path.join(OUT, "seq_all.js"), "w").write(";\n".join(open(p).read() for p in sorted(glob.glob(os.path.join(OUT, "seq", "*.js")))))
        print(f"TIME {mode} {name} {time.time() - t0:.1f}s", flush=True)
