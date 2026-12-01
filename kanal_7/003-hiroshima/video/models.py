# Blender shots for video 3 (reconstruction models, simplified; no claim rests on them). CPU only.
#   blender -b --factory-startup -P models.py -- still [shot ...]   -> render/<shot>.jpg + render/labels.js
#   blender -b --factory-startup -P models.py -- seq [shot ...]     -> render/seq/<shot>/NNNN.jpg + render/seq/<shot>.js
import bpy, json, math, os, random, sys, time
from bpy_extras.object_utils import world_to_camera_view
H = os.path.dirname(os.path.abspath(__file__))
sys.path.append(os.path.join(H, "..", "test3d"))
import tests as T
from tests import V, pi, rad, lerp, MATS, mat, link, empty, mesh, lathe, cyl, box, ball, light, sun, camera, world, wood, thread, slab, span

OUT = os.path.join(H, "render")
FPS = 10                                            # 800 frames at 12 fps estimated 2.2 h, over the 2 h cap


def steel(): return mat("steel", (92, 96, 92), .38, .8)
def khaki(): return mat("khaki", (150, 128, 62), .45, .35)
def black(): return mat("black", (18, 18, 18), .5)
def lamp(name, rgb, e): return mat(name, rgb, .5, 0, e)


def little_boy(parent=None):
    """About 3 m long, 0.71 m across; nose to +X."""
    e = empty(parent); b = empty(e); b.rotation_euler.y = rad(90)
    lathe([(.02, 1.5), (.24, 1.47), (.34, 1.34), (.355, 1.1), (.355, -.55), (.3, -.75), (.2, -.9)], steel(), b, (0, 0, 0), 48)
    for z in (1.05, .4, -.35): lathe([(.358, z - .02), (.372, z), (.358, z + .02)], black(), b, (0, 0, 0), 48)
    for a in range(4):
        f = empty(e); f.rotation_euler.x = a * pi / 2
        slab([(-.82, 0, .18), (-1.15, 0, .5), (-1.5, 0, .5), (-1.5, 0, .1)], .025, steel(), f)
    for sy in (-.37, .37): box((-1.3, sy, 0), (.42, .025, .72), steel(), e, .008)
    for sz in (-.37, .37): box((-1.3, 0, sz), (.42, .72, .025), steel(), e, .008)
    for x in (-.3, .2, .75):
        for a in range(10): ball(.016, (x, .357 * math.cos(a * pi / 5), .357 * math.sin(a * pi / 5)), black(), e, 8)
    return e


def fat_man(parent=None):
    """Egg body about 1.5 m across with a box tail; nose to +X."""
    e = empty(parent); b = empty(e); b.rotation_euler.y = rad(90)
    lathe([(.02, 1.45), (.3, 1.38), (.58, 1.12), (.74, .66), (.76, .25), (.68, -.18), (.5, -.55), (.32, -.78)], khaki(), b, (0, 0, 0), 56)
    for z in (.62, .05): lathe([(.765, z - .03), (.79, z), (.765, z + .03)], black(), b, (0, 0, 0), 56)
    for sy in (-.56, .56): box((-1.22, sy, 0), (.82, .035, 1.15), khaki(), e, .012)
    for sz in (-.56, .56): box((-1.22, 0, sz), (.82, 1.15, .035), khaki(), e, .012)
    for a in range(4):
        f = empty(e); f.rotation_euler.x = a * pi / 2 + pi / 4
        slab([(-.55, 0, .35), (-.85, 0, .78), (-1.2, 0, .78), (-.8, 0, .2)], .025, khaki(), f)
    for a in range(18): ball(.025, (.34, .755 * math.cos(a * pi / 9), .755 * math.sin(a * pi / 9)), black(), e, 8)
    return e


def look(cam, pos, aim, lens=None):
    cam.location = pos; cam.rotation_euler = (V(aim) - V(pos)).to_track_quat("-Z", "Y").to_euler()
    if lens: cam.data.lens = lens


def stand(close):
    """Two models on turning plinths in a dim study."""
    box((0, 0, -.15), (14, 6, .3), wood("top", (22, 10, 5), (84, 46, 20), .6, .22), None, .06)
    box((0, 6.5, 3), (30, .4, 14), mat("wall", (30, 46, 40), .85), None, 0)
    rigs = []
    for x, f in ((-2.5, little_boy), (2.5, fat_man)):
        cyl((x, 0, 0), (x, 0, .16), 1.25, mat("plinth", (30, 22, 16), .35), seg=64)
        thread([(x + 1.26 * math.cos(k / 64 * math.tau), 1.26 * math.sin(k / 64 * math.tau), .17) for k in range(65)], .025, T.brass())
        r = empty(None, (x, 0, 0))
        for dx in (-.55, .45): box((dx, 0, .42), (.16, .7, .55), black(), r, .03)
        m = f(r); m.location.z = 1.35 if f is fat_man else 1.05
        rigs.append(r)
    world((.002, .0025, .003), None, ((.004, .006, .01), (.08, .09, .1)))
    light("AREA", 260, (1, .82, .58), (-3.5, -3, 5.5), (-2.5, 0, 1), size=2.2)
    light("AREA", 260, (1, .82, .58), (3.5, -3, 5.5), (2.5, 0, 1), size=2.2)
    light("AREA", 340, (.4, .55, 1), (0, 4.5, 4), (0, 0, 1), size=5)
    camera((0, -12, 3.5), (0, 0, 1.2), 45)
    cam = bpy.context.scene.camera

    def upd(u, t):
        for i, r in enumerate(rigs): r.rotation_euler.z = rad((-35 if i == 0 else 40) + (50 if close else 38) * u * (1 if i == 0 else -1))
        k = span(u, 0, 1)
        if close: look(cam, V((-3.4, -9.4, 2.4)).lerp(V((3.0, -9.8, 3.0)), k), V((-.5, 0, 1.15)).lerp(V((.5, 0, 1.15)), k), 42)
        else: look(cam, V((1.8, -14, 5.2)).lerp(V((-1.0, -10.6, 3.2)), k), (0, 0, 1.1), 45)
        return {"gun": (-2.5, 0, 1.45), "imp": (2.5, 0, 2.15)}
    return upd


def room(cards):
    """Meeting room model with a long table; seating and furniture are invented."""
    floor = wood("floor", (30, 16, 8), (70, 40, 20), .25, .45)
    box((0, 0, -.1), (40, 30, .2), floor, None, 0)
    box((0, 9, 5), (40, .4, 10), mat("wall", (40, 56, 48), .85), None, 0)
    for x in range(-18, 19, 4): box((x, 8.7, 1.6), (.2, .2, 3.2), floor, None, .04)
    box((0, 8.7, 3.2), (40, .3, .2), floor, None, .04)
    for x in (-9, 0, 9):                                                      # tall windows with blinds
        box((x, 8.78, 5.7), (3.4, .1, 4.2), mat("sky", (150, 182, 214), .5, 0, 2.2), None, 0)
        for k in range(14): box((x, 8.68, 3.75 + k * .3), (3.4, .08, .1), black(), None, .01)
        box((x, 8.65, 5.7), (.14, .14, 4.4), floor, None, .03)
    top = wood("table", (30, 12, 5), (110, 56, 22), .5, .16)
    box((0, 0, 2.0), (15, 5.2, .25), top, None, .12)
    for x in (-6.2, 6.2):
        for y in (-1.9, 1.9): box((x, y, .95), (.4, .4, 1.9), top, None, .08)
    chair = wood("chair", (14, 7, 4), (48, 26, 12), 1, .4)
    paper = mat("paper", (206, 198, 176), .85)
    rnd = random.Random(11)
    seats = [(x, y) for y in (-3.5, 3.5) for x in (-5.4, -2.7, 0, 2.7, 5.4)] + [(-8.7, 0), (8.7, 0)]
    for x, y in seats:
        a = math.atan2(-y, 0 if abs(x) < 8 else -x)
        c = empty(None, (x + rnd.uniform(-.2, .2), y, 0)); c.rotation_euler.z = a + rad(rnd.uniform(-8, 8))
        box((0, 0, 1.25), (1.3, 1.3, .18), chair, c, .05); box((-.62, 0, 2.2), (.16, 1.3, 1.9), chair, c, .06)
        for sx in (-.52, .52):
            for sy in (-.52, .52): box((sx, sy, .6), (.14, .14, 1.2), chair, c, .03)
        px, py = x * .86, y * .46
        o = box((px, py, 2.15), (.9, 1.2, .03), paper, None, .005); o.rotation_euler.z = a + rad(rnd.uniform(-14, 14))
        cyl((px + .75, py, 2.13), (px + .75, py, 2.5), .16, mat("glass", (190, 214, 220), .05, .3), seg=20)
    cyl((-.9, .2, 2.13), (-.9, .2, 3.0), .26, T.brass(), seg=24)
    lamps = []
    for x in (-4, 4):
        s = empty(None, (x, 0, 9.5))
        cyl((0, 0, 0), (0, 0, -3.6), .04, black(), s)
        lathe([(.15, -3.5), (.4, -3.7), (1.25, -4.35)], mat("shade", (16, 54, 38), .25, .3), s, (0, 0, 0))
        ball(.22, (0, 0, -4.15), lamp("bulb", (255, 200, 130), 18), s, 16)
        l = light("SPOT", 1500, (1, .76, .48), (0, 0, -4.4), None, spot_size=rad(125), spot_blend=.5, shadow_soft_size=.3); l.parent = s
        lamps.append(s)
    where, glows = {}, []
    for key, x, y in (("compton", -5.4, -1.9), ("lawrence", -2.7, 1.9), ("oppenheimer", 0, -1.9), ("fermi", 2.7, 1.9), ("marshall", 5.4, -1.9)) if cards else ():
        m = mat("pc_" + key, (240, 230, 200), .6, 0, 0)
        box((x, y, 2.37), (1.15, .08, .5), m, None, .02)
        l = light("POINT", 0, (1, .78, .4), (x, y, 3.0), None, shadow_soft_size=.15)
        glows.append((m, l)); where[key] = (x, y, 2.65)
    world((.004, .005, .006), None, ((.01, .012, .016), (.1, .1, .1)))
    light("AREA", 1100, (.5, .66, 1), (0, 8, 6), (0, 0, 2), size=9)
    light("AREA", 220, (1, .7, .45), (-14, -9, 5), (0, 0, 2), size=5)
    camera((0, -22, 9), (0, 0, 2), 36)
    cam = bpy.context.scene.camera

    def upd(u, t):
        for i, s in enumerate(lamps): s.rotation_euler = (rad(1.2) * math.sin(t * 1.4 + i), rad(2.2) * math.sin(t * 1.1 + i * 2), 0)
        k = span(u, 0, 1)
        if not cards:
            look(cam, V((-17, -19, 9.5)).lerp(V((-5.5, -12.5, 5.6)), k), V((1.5, 2, 3.2)).lerp(V((.4, 0, 2.5)), k), 34)
            return {}
        for (m, l), at_ in zip(glows, (.12, .2, .3, .4, .72)):
            g = span(u, at_, at_ + .1)
            m.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 2.6 * g
            l.data.energy = 60 * g
        look(cam, V((-8, -16.5, 8.2)).lerp(V((6.0, -15.5, 7.0)), k), V((-1, 0, 2.4)).lerp(V((.8, 0, 2.3)), k), 38)
        return where
    return upd


def field(mode):
    """The airfield of test3d at night. mode: load | takeoff"""
    planes = []; real = T.bomber
    T.bomber = lambda *a, **k: planes.append(real(*a, **k)) or planes[-1]
    T.shot_field(0, 0); T.bomber = real
    for o in [o for o in bpy.data.objects if o.type == "LIGHT"]: bpy.data.objects.remove(o)
    cam = bpy.context.scene.camera
    world((.015, .035, .085), (.002, .005, .018), ((.004, .008, .02), (.06, .09, .16)))
    sun((-.35, .5, .6), 1.1, (.45, .6, 1))
    ground = 1.5
    taxi = planes[0]
    hubs = [(o, o.rotation_euler.x) for p in planes[:1] for o in p.children if o.type == "EMPTY" and o.rotation_euler.x != 0]
    water = next(n for n in bpy.data.materials["water"].node_tree.nodes if n.type == "TEX_NOISE")
    for x in range(-210, 220, 14):                                            # runway edge lamps
        for y in (-31, 15): ball(.28, (x, y, ground + .3), lamp("edge", (255, 176, 70), 22), None, 10)
    for x, y in ((-62, 24), (-14, 28), (44, 26), (-100, 20)):                 # flood lamps on poles
        cyl((x, y, ground), (x, y, ground + 9), .18, black()); ball(.5, (x, y, ground + 9.2), lamp("flood", (255, 226, 170), 30), None, 12)
        light("POINT", 5200, (1, .8, .52), (x, y - .8, ground + 8.8), None, shadow_soft_size=.6)

    def spin(t):
        for h, a0 in hubs: h.rotation_euler.x = a0 + t * 23
        water.inputs["W"].default_value = t * .35

    if mode == "load":
        taxi.location = (6, -6, ground); taxi.rotation_euler.z = rad(25)
        cart = empty(None, (-40, -34, ground))
        box((0, 0, .75), (4.2, 1.5, .25), black(), cart, .05)
        for x in (-1.6, 1.6):
            for y in (-.85, .85): cyl((x, y - .15, .45), (x, y + .15, .45), .45, black(), cart, seg=20)
        b = little_boy(cart); b.location.z = 1.3
        box((-3.3, 0, .8), (1.6, 1.3, 1.1), mat("olive", (70, 82, 50), .6), cart, .1)
        light("AREA", 380, (1, .78, .5), (-38, -42, ground + 7), (-34, -33, ground + 1), size=3)

        def upd(u, t):
            k = span(u, 0, 1); cart.location = V((-40, -34, ground)).lerp(V((-20, -24, ground)), k)
            cart.rotation_euler.z = math.atan2(10, 20)
            water.inputs["W"].default_value = t * .35
            look(cam, V((-8, -88, 40)).lerp(V((-36, -50, 6.4)), k), V((-14, -12, 2)).lerp(V((-19, -24, 3.4)), k), 36)
            return {}
        return upd

    second = [real(None, 0, True), real(None, 0, True)]
    for p, (x, y) in zip(second, ((-70, -22), (-104, 4))):
        p.location = (x, y, ground)
        hubs += [(o, o.rotation_euler.x) for o in p.children if o.type == "EMPTY" and o.rotation_euler.x != 0]

    def upd(u, t):
        spin(t)
        run = u * u * 150 + u * 25
        lift = max(0, u - .55) ** 2 * 120
        taxi.location = (-60 + run, -8, ground + lift); taxi.rotation_euler.y = rad(-9) * span(u, .5, .8)
        for i, p in enumerate(second): p.location.x = (-70, -104)[i] + 90 * u
        look(cam, V((28, -66, 5)).lerp(V((62, -78, 9)), span(u, 0, 1)), V((-52, -8, 5)).lerp(taxi.location + V((-14, 0, 2)), span(u, 0, .7)), 36)
        return {"lead": tuple(taxi.location + V((0, 0, 8))), "f1": tuple(second[0].location + V((0, 0, 9)))}
    return upd


def cart_close():
    box((0, 0, -.1), (60, 60, .2), mat("apron", (52, 50, 44), .92), None, 0)
    cart = empty()
    box((0, 0, .62), (3.9, 1.35, .22), black(), cart, .05)
    for x in (-1.45, 1.45):
        for y in (-.8, .8): cyl((x, y - .14, .42), (x, y + .14, .42), .42, black(), cart, seg=32)
    for x in (-.8, .6): box((x, 0, .84), (.2, .9, .24), steel(), cart, .04)
    b = little_boy(cart); b.location.z = 1.3
    for x in range(-20, 24, 6): cyl((x, 26, 0), (x, 26, 1.2), .08, black()); ball(.18, (x, 26, 1.3), lamp("far", (255, 190, 100), 40), None, 10)
    line = lamp("dim", (242, 193, 78), 6)
    full = [(-1.5, -.5, 2.15), (1.5, -.5, 2.15)]
    d = thread(full, .012, line)
    ticks = [cyl((x, -.5, 1.98), (x, -.5, 2.32), .012, line) for x in (-1.5, 1.5)]
    world((.01, .02, .05), (.001, .003, .012), ((.004, .008, .02), (.05, .07, .12)))
    light("AREA", 320, (1, .8, .55), (-2.5, -3.5, 4.2), (0, 0, 1), size=2)
    light("AREA", 420, (.42, .58, 1), (3.5, 3, 3), (0, 0, 1), size=3)
    camera((4, -6, 2.5), (0, 0, 1.2), 45)
    cam = bpy.context.scene.camera

    def upd(u, t):
        g = span(u, .12, .38); d.data.bevel_factor_end = max(.001, g); ticks[1].hide_render = g < .98
        k = span(u, 0, 1)
        look(cam, V((4.6, -6.4, 3.1)).lerp(V((-1.2, -6.2, 2.2)), k), V((0, 0, 1.35)), 45)
        return {"len": (0, -.5, 2.15), "body": (.5, -.36, 1.15)}
    return upd


def clouds():
    """One bomber model above a cloud deck, banking away."""
    rnd = random.Random(5)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=4, radius=1); proto = bpy.context.object
    tex = bpy.data.textures.new("n", "CLOUDS"); tex.noise_scale = .55
    dm = proto.modifiers.new("d", "DISPLACE"); dm.texture = tex; dm.strength = .8
    me = proto.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh().copy(); bpy.data.objects.remove(proto)
    cm = mat("cloud", (236, 232, 228), 1); nt = cm.node_tree; n, l = nt.nodes, nt.links      # soft edges
    out = next(x for x in n if x.type == "OUTPUT_MATERIAL"); lw = n.new("ShaderNodeLayerWeight"); lw.inputs["Blend"].default_value = .5
    rp = n.new("ShaderNodeMapRange"); rp.inputs["From Min"].default_value = .05; rp.inputs["From Max"].default_value = .75
    rp.inputs["To Min"].default_value = .5; rp.inputs["To Max"].default_value = 1
    tr = n.new("ShaderNodeBsdfTransparent"); mx = n.new("ShaderNodeMixShader")
    l.new(lw.outputs["Facing"], rp.inputs[0]); l.new(rp.outputs[0], mx.inputs[0]); l.new(n["Principled BSDF"].outputs[0], mx.inputs[1]); l.new(tr.outputs[0], mx.inputs[2]); l.new(mx.outputs[0], out.inputs["Surface"])
    me.materials.clear(); me.materials.append(cm)
    for p in me.polygons: p.use_smooth = True
    for _ in range(2000):
        o = link(bpy.data.objects.new("c", me))
        o.location = (rnd.uniform(-520, 380), rnd.uniform(-220, 620), -48 + rnd.uniform(-8, 5))
        s = rnd.uniform(8, 26); o.scale = (s, s * rnd.uniform(.7, 1.3), s * rnd.uniform(.22, .45)); o.rotation_euler.z = rnd.uniform(0, 6.3)
    box((0, 0, -62), (4000, 4000, 1), mat("under", (150, 166, 190), 1), None, 0)
    rig = empty(); p = T.bomber(rig, 0, True, False); p.location.z = -4
    hubs = [(o, o.rotation_euler.x) for o in p.children if o.type == "EMPTY" and o.rotation_euler.x != 0]
    world((.72, .62, .5), (.06, .16, .38), ((.12, .2, .38), (.8, .75, .7)))
    sun((.6, -.3, .45), 3.6, (1, .8, .58)); bpy.context.scene.world.cycles_visibility.camera = True
    camera((60, -62, 22), (0, 0, 0), 48)
    cam = bpy.context.scene.camera; cam.data.clip_end = 9000

    def upd(u, t):
        for h, a0 in hubs: h.rotation_euler.x = a0 + t * 23
        k = span(u, .35, 1)
        rig.location = (-8 + 30 * u + 6 * k * k, -14 * k * k, 1.4 * math.sin(t * .8) + 4 * k)
        rig.rotation_euler = (rad(26) * k, rad(-5) * k, rad(-32) * k * k)
        look(cam, V((62, -36, 34)).lerp(V((34, -56, 52)), span(u, 0, 1)), rig.location * .8, 46)
        return {"craft": tuple(rig.location + V((0, 0, 3)))}
    return upd


# shot -> (builder, narration row)
SHOTS = {"b10": (lambda: stand(False), 10), "b11": (lambda: stand(True), 11), "b27": (lambda: room(False), 27), "b28": (lambda: room(True), 28),
         "b65": (lambda: field("load"), 65), "b66": (cart_close, 66), "b67": (lambda: field("takeoff"), 67), "b74": (clouds, 74)}


def setup(name):
    bpy.ops.wm.read_factory_settings(use_empty=True); MATS.clear(); random.seed(7)
    upd = SHOTS[name][0]()
    sc = bpy.context.scene; r, c = sc.render, sc.cycles
    # CPU by default: Eevee GPU renders crashed the display driver on this PC (2026-12-01).
    # GPU=1 (Cycles OptiX) only on the user's explicit request; run it under gpu_guard.ps1.
    r.engine = "CYCLES"; c.device = "CPU"; r.threads_mode = "FIXED"; r.threads = 8; r.use_persistent_data = True
    r.resolution_x, r.resolution_y, r.resolution_percentage = 1920, 1080, 50
    c.samples = 8 if name == "b74" else 12; c.use_adaptive_sampling = True; c.adaptive_threshold = .08 if name == "b74" else .05; c.use_denoising = True; c.denoising_use_gpu = False
    if os.environ.get("GPU"):
        pr = bpy.context.preferences.addons["cycles"].preferences; pr.compute_device_type = "OPTIX"; pr.get_devices()
        for dv in pr.devices: dv.use = dv.type == "OPTIX"
        assert any(dv.use for dv in pr.devices), "no OptiX device"
        c.device = "GPU"; c.use_auto_tile = True; c.tile_size = 256      # small tiles: short GPU kernels, no driver timeout
    c.max_bounces = 4; c.diffuse_bounces = 2; c.glossy_bounces = 2; c.transparent_max_bounces = 10 if name == "b74" else 8
    c.caustics_reflective = c.caustics_refractive = False
    sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"
    r.image_settings.file_format = "JPEG"; r.image_settings.quality = 93
    return upd


def frame(upd, u, t, path=None):
    anchors = upd(u, t)
    bpy.context.view_layer.update()
    sc = bpy.context.scene; out = {}
    for k, p in anchors.items():
        q = world_to_camera_view(sc, sc.camera, V(p)); out[k] = [round(q.x * 1920), round((1 - q.y) * 1080)]
    if path:
        sc.render.filepath = path; bpy.ops.render.render(write_still=True)
    return out


if __name__ == "__main__":
    T.low_priority()
    mode, *names = sys.argv[sys.argv.index("--") + 1:]
    names = names or list(SHOTS)
    os.makedirs(os.path.join(OUT, "seq"), exist_ok=True)
    Z = json.load(open(os.path.join(H, "..", "zaman.json")))
    starts = [c["bas"] for c in Z["cumleler"]] + [Z["sure"]]
    stills_file = os.path.join(OUT, "labels.js")
    stills = json.loads(open(stills_file).read().split("=", 1)[1]) if os.path.exists(stills_file) else {}
    for name in names:
        t0 = time.time(); upd = setup(name)
        row = SHOTS[name][1]; dur = starts[row] - starts[row - 1] + .3
        if mode == "test":                                      # one frame to TESTDIR, project files untouched
            frame(upd, .5, .5 * dur, os.path.join(os.environ["TESTDIR"], name + ".jpg"))
        elif mode == "still":
            u = .75
            stills[name] = frame(upd, u, u * dur, os.path.join(OUT, name + ".jpg"))
            open(stills_file, "w").write("window.STILL=" + json.dumps(stills))
        else:
            n = math.ceil(dur * FPS); d = os.path.join(OUT, "seq", name); os.makedirs(d, exist_ok=True); labels = []
            for i in range(n):
                f = os.path.join(d, f"{i:04d}.jpg")
                labels.append(frame(upd, i / (n - 1), i / FPS, None if os.path.exists(f) else f))
            js = f"(window.SEQ=window.SEQ||{{}}).{name}=" + json.dumps({"fps": FPS, "n": n, "labels": labels})
            open(os.path.join(OUT, "seq", name + ".js"), "w").write(js)
        print(f"TIME {mode} {name} {time.time() - t0:.1f}s", flush=True)
