# Blender model shots (own reconstructions, simplified). Run:
#   blender -b --factory-startup -P models.py -- [shot[:u] ...]     (no args = all shots at their still pose)
#   blender -b --factory-startup -P models.py -- seq [shot ...]   animation frames -> render/seq/<shot>/NNNN.jpg
#                                                                  + render/seq/<shot>.js (labels per frame)
# Writes render/<shot>.png and render/labels.js (screen positions of label anchors).
# Every shot is a function of u in [0,1] (subject and camera move), so the animation pass renders sequences from it.
# ponytail: satellite 58 cm / antennas 2.4+2.9 m and R-7 29.2 m, strap-ons 19.6 x 2.68 m come from the research
# file; every other dimension and the inner layout are approximate and the screen labels say "simplified".
import bpy, bmesh, math, os, random, sys, json
from mathutils import Vector, Matrix
from bpy_extras.object_utils import world_to_camera_view

H = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(H, "render"); os.makedirs(OUT, exist_ok=True)
EARTH_PNG = os.path.join(H, "..", "media", "earth.png")
V, pi, rad = Vector, math.pi, math.radians
ease = lambda u: (1 - math.cos(pi * max(0, min(1, u)))) / 2
lerp = lambda a, b, u: a + (b - a) * u
MATS = {}
T = 0.0       # seconds into the shot (spin, flicker, drifting vapour); 0 for stills
AIM = V((0, 0, 0))


def mat(name, rgb=(128, 128, 128), rough=.5, metal=0.0, emit=0.0):
    if name in MATS:
        return MATS[name]
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    lin = tuple((c / 255) ** 2.2 for c in rgb) + (1,)
    b.inputs["Base Color"].default_value = lin
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    if emit:
        b.inputs["Emission Color"].default_value = lin
        b.inputs["Emission Strength"].default_value = emit
    MATS[name] = m; return m


def alu(): return mat("alu", (216, 218, 220), .24, 1)
def seam(): return mat("seam", (150, 150, 152), .4, 1)


def glow(name, rgb, strength, alpha=1.0, fade=None):
    """Emission over transparent. fade=(z0, z1): opaque at object-space z0, gone at z1."""
    m = bpy.data.materials.new(name); m.use_nodes = True; m.surface_render_method = "BLENDED"
    n, l = m.node_tree.nodes, m.node_tree.links; n.clear()
    out = n.new("ShaderNodeOutputMaterial"); mix = n.new("ShaderNodeMixShader")
    tr = n.new("ShaderNodeBsdfTransparent"); em = n.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = rgb + (1,); em.inputs["Strength"].default_value = strength
    l.new(tr.outputs[0], mix.inputs[1]); l.new(em.outputs[0], mix.inputs[2]); l.new(mix.outputs[0], out.inputs[0])
    mix.inputs[0].default_value = alpha
    if fade:
        co = n.new("ShaderNodeTexCoord"); sep = n.new("ShaderNodeSeparateXYZ"); mr = n.new("ShaderNodeMapRange")
        lw = n.new("ShaderNodeLayerWeight"); lw.inputs["Blend"].default_value = .5
        edge = n.new("ShaderNodeMapRange"); mul = n.new("ShaderNodeMath"); mul.operation = "MULTIPLY"
        l.new(co.outputs["Object"], sep.inputs[0]); l.new(sep.outputs["Z"], mr.inputs["Value"])
        for k, v in (("From Min", fade[0]), ("From Max", fade[1]), ("To Min", alpha), ("To Max", 0)):
            mr.inputs[k].default_value = v
        for k, v in (("From Min", 0), ("From Max", 1), ("To Min", 1), ("To Max", 0)):
            edge.inputs[k].default_value = v
        l.new(lw.outputs["Facing"], edge.inputs["Value"])
        l.new(mr.outputs[0], mul.inputs[0]); l.new(edge.outputs[0], mul.inputs[1]); l.new(mul.outputs[0], mix.inputs[0])
    return m


def link(o, parent=None):
    bpy.context.scene.collection.objects.link(o)
    if parent: o.parent = parent
    return o


def empty(parent=None, loc=(0, 0, 0)):
    o = link(bpy.data.objects.new("e", None), parent); o.location = loc; return o


def mesh(bm, m, parent=None, loc=(0, 0, 0), smooth=True):
    me = bpy.data.meshes.new("m"); bm.to_mesh(me); bm.free(); me.materials.append(m)
    if smooth:
        for p in me.polygons: p.use_smooth = True
        me.set_sharp_from_angle(angle=rad(40))
    o = link(bpy.data.objects.new("m", me), parent); o.location = loc; return o


def lathe(profile, m, parent=None, loc=(0, 0, 0), seg=64):
    """profile: [(radius, z), ...] revolved about Z."""
    bm = bmesh.new()
    rings = [[bm.verts.new((r * math.cos(k / seg * math.tau), r * math.sin(k / seg * math.tau), z)) for k in range(seg)]
             for r, z in profile]
    for a, b in zip(rings, rings[1:]):
        for k in range(seg):
            bm.faces.new((a[k], a[(k + 1) % seg], b[(k + 1) % seg], b[k]))
    return mesh(bm, m, parent, loc)


def cyl(p0, p1, r, m, parent=None, r1=None, seg=16):
    p0, p1 = V(p0), V(p1); d = p1 - p0
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r1 is None else r1, depth=d.length)
    o = mesh(bm, m, parent, (p0 + p1) / 2)
    o.rotation_mode = "QUATERNION"; o.rotation_quaternion = d.to_track_quat("Z", "Y"); return o


def box(loc, size, m, parent=None, bev=.01):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    o = mesh(bm, m, parent, loc, smooth=False)
    if bev:
        mod = o.modifiers.new("b", "BEVEL"); mod.width = bev; mod.segments = 2
    return o


def ball(r, loc, m, parent=None, seg=48):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg // 2, radius=r)
    return mesh(bm, m, parent, loc)


def light(kind, energy, color, loc=(0, 0, 0), aim=None, **kw):
    d = bpy.data.lights.new(kind, kind); d.energy = energy; d.color = color
    for k, v in kw.items(): setattr(d, k, v)
    o = link(bpy.data.objects.new(kind, d)); o.location = loc
    if aim is not None: o.rotation_euler = (V(aim) - V(loc)).to_track_quat("-Z", "Y").to_euler()
    return o


def sun(direction, energy=4, color=(1, .92, .8)):
    o = light("SUN", energy, color, angle=.02)
    o.rotation_euler = V(direction).normalized().to_track_quat("Z", "Y").to_euler()


def camera(loc, aim, lens=50, shift=(0, 0)):
    global AIM
    AIM = V(aim)
    sc = bpy.context.scene
    c = link(bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))); sc.camera = c
    c.data.lens = lens; c.data.clip_end = 5000; c.data.shift_x, c.data.shift_y = shift
    c.location = loc; c.rotation_euler = (V(aim) - V(loc)).to_track_quat("-Z", "Y").to_euler()


def world(low=(.002, .004, .008), high=None, reflect=((.01, .02, .04), (.35, .45, .6))):
    """Camera sees a flat colour (or a low->high vertical gradient); reflections see a soft studio noise."""
    w = bpy.data.worlds.new("w"); bpy.context.scene.world = w; w.use_nodes = True
    n, l = w.node_tree.nodes, w.node_tree.links; n.clear()
    out = n.new("ShaderNodeOutputWorld"); mix = n.new("ShaderNodeMixShader"); lp = n.new("ShaderNodeLightPath")
    back = n.new("ShaderNodeBackground"); back.inputs[0].default_value = low + (1,)
    co = n.new("ShaderNodeTexCoord")
    if high:
        sep = n.new("ShaderNodeSeparateXYZ"); rr = n.new("ShaderNodeValToRGB"); e = rr.color_ramp.elements
        e[0].position, e[0].color = 0.0, low + (1,)
        e[1].position, e[1].color = 0.35, high + (1,)
        l.new(co.outputs["Generated"], sep.inputs[0]); l.new(sep.outputs["Z"], rr.inputs[0]); l.new(rr.outputs[0], back.inputs[0])
    refl = n.new("ShaderNodeBackground"); no = n.new("ShaderNodeTexNoise")
    no.inputs["Scale"].default_value = 1.1; no.inputs["Detail"].default_value = 0
    r2 = n.new("ShaderNodeValToRGB"); e = r2.color_ramp.elements
    e[0].position, e[0].color = .35, reflect[0] + (1,)
    e[1].position, e[1].color = .75, reflect[1] + (1,)
    l.new(co.outputs["Generated"], no.inputs["Vector"]); l.new(no.outputs["Fac"], r2.inputs[0]); l.new(r2.outputs[0], refl.inputs[0])
    l.new(lp.outputs["Is Camera Ray"], mix.inputs[0]); l.new(refl.outputs[0], mix.inputs[1]); l.new(back.outputs[0], mix.inputs[2])
    l.new(mix.outputs[0], out.inputs[0])


def stars(dist=900, n=1500):
    bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=1, radius=1)
    base = mesh(bm, mat("star", (230, 236, 255), 1, 0, 2.5)); me = base.data; bpy.data.objects.remove(base)
    for _ in range(n):
        d = V((random.uniform(-1, 1), random.uniform(-1, 1), random.uniform(-1, 1))).normalized()
        o = link(bpy.data.objects.new("s", me)); o.location = d * dist; o.scale = (random.uniform(.2, .9) * dist / 900,) * 3


SPHERES = {}


def uv_sphere(center, r, seg, ring):
    """Blender's UV sphere, generated once and rebuilt from cached arrays (the operator takes seconds per frame)."""
    if (seg, ring) not in SPHERES:
        bpy.ops.mesh.primitive_uv_sphere_add(radius=1, segments=seg, ring_count=ring)
        o = bpy.context.object; me = o.data
        uv = [0.0] * (len(me.loops) * 2); me.uv_layers[0].data.foreach_get("uv", uv)
        SPHERES[seg, ring] = ([tuple(v.co) for v in me.vertices], [tuple(f.vertices) for f in me.polygons], uv)
        bpy.data.objects.remove(o); bpy.data.meshes.remove(me)
    co, faces, uv = SPHERES[seg, ring]
    me = bpy.data.meshes.new("sphere"); me.from_pydata([(x * r, y * r, z * r) for x, y, z in co], [], faces)
    me.uv_layers.new(name="UVMap").data.foreach_set("uv", uv)
    me.polygons.foreach_set("use_smooth", [True] * len(faces)); me.update()
    o = link(bpy.data.objects.new("sphere", me)); o.location = center; return o


def earth(center, r, lon=-163, tilt=0):
    m = mat("earth", rough=.85); nt = m.node_tree
    tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = bpy.data.images.load(EARTH_PNG)
    nt.links.new(tx.outputs["Color"], nt.nodes["Principled BSDF"].inputs["Base Color"])
    o = uv_sphere(center, r, 256, 128); o.data.materials.append(m)
    o.rotation_euler = (rad(tilt), 0, rad(lon))
    a = glow("atm", (.15, .45, .9), 1.4)
    n, l = a.node_tree.nodes, a.node_tree.links
    mix = next(x for x in n if x.type == "MIX_SHADER")
    lw = n.new("ShaderNodeLayerWeight"); lw.inputs["Blend"].default_value = .5
    rp = n.new("ShaderNodeValToRGB"); e = rp.color_ramp.elements
    e[0].position, e[1].position = .45, .75; e[1].color = (.8, .8, .8, 1)
    x = rp.color_ramp.elements.new(1.0); x.color = (0, 0, 0, 1)
    l.new(lw.outputs["Facing"], rp.inputs[0]); l.new(rp.outputs[0], mix.inputs[0])
    s = uv_sphere(center, r * 1.025, 192, 96); s.data.materials.append(a)
    return o


# ---------------------------------------------------------------- satellite (antennas trail toward -X)
R = .29
ANT = ((1, 1, 2.9), (-1, -1, 2.9), (1, -1, 2.4), (-1, 1, 2.4))


def satellite(split=0.0, parts=0.0, deploy=1.0, lit=None):
    root = empty(); back = empty(root, (-split, 0, 0)); front = empty(root, (split, 0, 0))
    inner = mat("inner", (120, 124, 128), .55, .8)
    for half, sgn in ((front, 1), (back, -1)):
        prof = [(R * math.sin(a), sgn * R * math.cos(a)) for a in [pi / 2 * i / 24 for i in range(25)]]
        prof += [(r * .955, z * .955) for r, z in reversed(prof)]
        o = lathe(prof, alu(), half, seg=96)
        o.data.materials.append(inner)
        for p in o.data.polygons:                        # inner skin darker
            if p.center.length < R * .98: p.material_index = 1
        o.rotation_euler.y = pi / 2
        bpy_torus(R * 1.003, .007, half)
        for k in range(36):
            a = k / 36 * math.tau
            ball(.008, (sgn * .016, R * 1.01 * math.cos(a), R * 1.01 * math.sin(a)), seam(), half, 12)
    tips = []
    for sy, sz, L in ANT:                                # swing out from folded (parallel) to swept
        base = V((.12, sy * .19, sz * .19))
        d = V((-1, sy * lerp(.03, .36, deploy), sz * lerp(.03, .36, deploy))).normalized()
        cyl(base, base + d * L, .010, mat("rod", (205, 205, 205), .3, 1), front)
        cyl(base - d * .01, base + d * .14, .032, seam(), front)
        tips.append(V((split, 0, 0)) + base + d * L)
    anchors = {}
    if split:
        hi = lambda key, rgb: mat(key + ("_on" if lit == key else ""), rgb, .35, .6, 1.6 if lit == key else 0)
        # battery block: octagonal ring in three sections (silver-zinc batteries), around the radio
        for k in range(3):
            x = -.17 + k * .085
            o = cyl((x, 0, 0), (x + .075, 0, 0), .215, hi("batt", (214, 150, 60) if lit == "batt" else (172, 176, 180)), root, seg=8)
        anchors["batt"] = V((-.09, 0, .22))
        px = parts                                        # 0 = packed, 1 = slid out
        for k, z in enumerate((.085, -.085)):
            c = V((lerp(-.04, .2, px), 0, lerp(z * .8, z * 1.15, px)))
            box(c, (.14, .17, .1), hi("radio", (230, 170, 70) if lit == "radio" else (92, 108, 96)), root)
            for j in (-.05, 0, .05): cyl(c + V((j, -.09, 0)), c + V((j, -.112, 0)), .016, seam(), root)
        anchors["radio"] = V((lerp(-.04, .2, px), -.09, lerp(.1, .15, px)))
        f = empty(root, (lerp(-.23, -.35, px), 0, 0)); f.rotation_euler.x = parts * 5 + T * 4
        fm = hi("fan", (240, 190, 80) if lit == "fan" else (70, 74, 80))
        cyl((-.02, 0, 0), (.02, 0, 0), .04, fm, f)
        for k in range(6):
            a = k / 6 * math.tau
            b = box((0, math.cos(a) * .09, math.sin(a) * .09), (.012, .045, .11), fm, f)
            b.rotation_euler = (a - pi / 2, 0, rad(25))
        anchors["fan"] = f.location + V((0, 0, .15))
        sm = hi("sens", (240, 190, 80) if lit == "sens" else (150, 60, 44))
        for y in (-.12, .12):
            cyl((lerp(.05, .17, px), y, -.2), (lerp(.11, .23, px), y, -.2), .024, sm, root)
        anchors["sens"] = V((lerp(.08, .2, px), -.12, -.22))
    root["tips"] = [list(t) for t in tips]
    return root, anchors


def bpy_torus(major, minor, parent):
    bpy.ops.mesh.primitive_torus_add(major_radius=major, minor_radius=minor, major_segments=96)
    o = bpy.context.object; o.parent = parent; o.rotation_euler.y = pi / 2; o.data.materials.append(seam())
    return o


# ---------------------------------------------------------------- rockets (metres, base at z = 0, axis +Z)
def flame(base, r, length, parent, strength=1.0):
    e = empty(parent, base)
    k = base[0] + base[1] + (parent.parent.location.x if parent.parent else 0)
    e.scale.z = 1 + .09 * math.sin(T * 31 + k) + .05 * math.sin(T * 53 + 2 * k)
    e.rotation_euler.z = T * 3
    for s, col, em, a in ((1.0, (1.0, .32, .04), 5, .55), (.55, (1.0, .72, .3), 14, .85)):
        prof = [(r * s * .7, 0), (r * s * 1.25, -length * s * .2), (r * s * .8, -length * s * .6), (.01, -length * s)]
        lathe(prof, glow("flame", col, em * strength, a, (0, -length * s)), e, seg=32)
    return e


def nozzles(x, y, ring, nr, parent, r=.32):
    pts = []
    for k in range(nr):
        a = pi / 4 + k / nr * math.tau
        p = (x + ring * math.cos(a), y + ring * math.sin(a))
        lathe([(r, -.55), (r * .55, .05)], mat("nozzle", (60, 52, 46), .35, .9), parent, (p[0], p[1], 0), 24)
        pts.append(p)
    return pts


def r7(tip="sat", sep=0.0, core_fire=0.0, side_fire=(0, 0, 0, 0)):
    """tip: sat (PS fairing) | warhead (plain cone) | none. sep = strap-on separation 0..1."""
    root = empty(); body = mat("r7body", (178, 182, 172), .45, .35); dark = mat("r7dark", (86, 92, 82), .5, .4)
    core = empty(root)
    lathe([(.9, 0), (1.04, .3), (1.04, 8), (1.28, 17), (1.47, 19.2), (1.47, 20.6), (1.31, 25.2), (1.31, 26.0)], body, core)
    for z, r in ((8, 1.05), (19.3, 1.48), (20.6, 1.48), (25.9, 1.33)):
        lathe([(r, z), (r + .025, z + .06), (r, z + .22)], dark, core)
    nozzles(0, 0, .55, 4, core)
    top = empty(core)
    if tip == "sat":
        lathe([(1.31, 26.0), (1.0, 27.2), (.52, 28.4), (.2, 29.05), (.001, 29.2)], mat("fairing", (205, 208, 200), .35, .5), top)
    elif tip == "warhead":
        lathe([(1.31, 26.0), (.95, 28.2), (.5, 30.8), (.28, 31.5), (.001, 31.8)], mat("war", (62, 70, 58), .55, .3), top)
    flames = []
    if core_fire: flames.append(flame((0, 0, -.4), .75, 14 * core_fire, core, core_fire))
    boosters = []
    for k in range(4):
        a = k * pi / 2; c, s = math.cos(a), math.sin(a)
        piv = empty(root, (c * 2.42, s * 2.42, 0))
        b = empty(piv)
        prof = [(1.0, 0), (1.34, .4), (1.34, 3.2), (1.05, 9.5), (.62, 15.2), (.17, 19.0), (.001, 19.6)]
        # lean the booster so that its tip meets the core
        shear = lathe(prof, body, b)
        for v in shear.data.vertices:
            t = max(0, v.co.z - 3.2) / 16.4
            v.co.x -= c * 1.05 * t; v.co.y -= s * 1.05 * t
        lathe([(1.35, 3.2), (1.37, 3.32), (1.34, 3.46)], dark, b)
        nozzles(0, 0, .72, 4, b)
        box((c * 1.5, s * 1.5, 1.0), (.12 + abs(c) * .9, .12 + abs(s) * .9, 1.7), dark, b, .04)  # fin
        if side_fire[k]: flames.append(flame((0, 0, -.4), 1.0, 13 * side_fire[k], b, side_fire[k]))
        if sep:
            piv.location = (c * (2.42 + 9 * sep), s * (2.42 + 9 * sep), -11 * sep * sep)
            piv.rotation_euler = (-s * rad(38) * sep, c * rad(38) * sep, 0)
        boosters.append(piv)
    return root, core, top, boosters


def vanguard():
    root = empty(); w = mat("vwhite", (222, 224, 220), .4, .3); k = mat("vblack", (28, 30, 32), .5, .3)
    lathe([(.4, .5), (.57, .8), (.57, 5)], w, root); lathe([(.572, 5), (.572, 7)], k, root)
    lathe([(.57, 7), (.57, 13.4), (.42, 14)], w, root); lathe([(.42, 14), (.42, 18.5)], k, root)
    lathe([(.42, 18.5), (.25, 20.6), (.001, 22)], w, root)
    nozzles(0, 0, 0.0, 1, root, .38)
    return root


def lattice(x, y, height, w, m, parent=None):
    c = [(x - w, y - w), (x + w, y - w), (x + w, y + w), (x - w, y + w)]
    step = w * 2.2; n = int(height / step)
    for px, py in c: cyl((px, py, 0), (px, py, height), .09, m, parent, seg=8)
    for i in range(n + 1):
        z = i * step
        for j in range(4):
            a, b = c[j], c[(j + 1) % 4]
            cyl((*a, z), (*b, z), .05, m, parent, seg=6)
            if i < n: cyl((*a, z), (*b, z + step) if i % 2 else (*b, z + step), .045, m, parent, seg=6)


def pad(towers=True, arms=1.0):
    ground = mat("ground", (58, 52, 44), .95)
    box((0, 0, -9.5), (900, 900, 1), ground, bev=0)
    con = mat("concrete", (120, 116, 108), .9)
    for x, y in ((-6, -6), (6, -6), (-6, 6), (6, 6)):
        box((x, y, -5.2), (3.2, 3.2, 7.8), con, bev=.2)
    steel = mat("steel", (84, 66, 52), .6, .6)
    for sgn in (-1, 1):
        box((sgn * 6.2, 0, -1.2), (1.1, 13.4, .8), steel); box((0, sgn * 6.2, -1.2), (13.4, 1.1, .8), steel)
    if towers:
        for sgn in (-1, 1):                               # support arms that swing away at liftoff
            e = empty(loc=(sgn * 7.2, 0, -1)); e.rotation_euler.y = sgn * rad(42) * (1 - arms)
            lattice(0, 0, 16, .7, steel, e)
            cyl((0, 0, 15), (-sgn * 4.9, 0, 17.4), .22, steel, e)
        for x, y in ((-34, 22), (36, 26)):                # floodlight masts
            lattice(x, y, 26, .8, steel)
            for dz in (0, .9): box((x, y - .9, 26.4 + dz), (1.8, .4, .6), mat("lamp", (255, 236, 200), .4, 0, 18), bev=0)


def night_sky(): world((.016, .026, .05), (.001, .002, .006), ((.02, .03, .05), (.3, .36, .45)))


def floods(power=1.0):
    for loc in ((-34, 21, 26), (36, 25, 26), (-22, -34, 14), (30, -30, 6)):
        light("SPOT", 42000 * power, (1, .9, .74), loc, (0, 0, 13), spot_size=rad(46), spot_blend=.6, shadow_soft_size=.6)
    sun((.5, -.4, .7), .35, (.55, .68, 1))


def smoke(n, spread, z, power):
    m = glow("smoke", (.55, .36, .22), .55 * power, .16)
    for _ in range(n):
        a = random.uniform(0, math.tau); d = random.uniform(.15, 1) * spread
        r, dz = random.uniform(1.4, 4.2) * (.5 + d / spread), random.uniform(-2, 1.5)
        g = 1 + .05 * T; d *= g
        o = ball(r * g, (math.cos(a) * d, math.sin(a) * d * .7, z + dz + .25 * math.sin(T * 1.7 + a * 3)), m, seg=16)
        o.scale.z = .6


def vapour(x, z, drift=1.0, n=26):
    """Cold gas drifting off a fuelled rocket: soft puffs that spread and loop."""
    for i in range(n):
        k = (T * .16 + i / n) % 1
        a = glow("vap", (.75, .8, .88), .8, .11 * math.sin(pi * k))
        o = ball(.35 + 1.5 * k, (x + drift * (1 + 7 * k) + .5 * math.sin(i * 7), -1.3 + .6 * math.sin(i * 3),
                                 z - 2.5 * k + 1.4 * math.sin(i * 5) * k), a, seg=16)
        o.scale.z = .55


# ---------------------------------------------------------------- shots: name -> (u for the still, builder)
SHOTS = {}
def shot(u=.5):
    def deco(f): SHOTS[f.__name__] = (u, f); return f
    return deco


def studio(sun_dir=(-.6, -.7, .55), energy=4.5):
    world(); stars()
    sun(sun_dir, energy); light("AREA", 25, (.4, .62, 1), (1.5, -1, -3), (0, 0, 0), size=4)
    light("AREA", 18, (1, .72, .45), (-1.5, 1.5, 1.8), (0, 0, 0), size=1.5)


def tipsat(root):
    return {"tip_long": V(root["tips"][0]), "tip_short": V(root["tips"][2])}


@shot(.55)
def r03(u):  # satellite sweeps past, camera chases
    studio(); earth(V((10, 90, -78)), 62)
    s, _ = satellite(); s.location = (lerp(-1.4, 1.1, u), 0, lerp(-.1, .15, u)); s.rotation_euler = (u * 1.4, rad(-6), rad(24 - 20 * u))
    camera((lerp(-2.2, -.6, u), -4.4, .5), s.location + V((-.7, 0, 0)), 40)


@shot(.6)
def r04(u):  # close-up with size line
    studio(); s, _ = satellite(); s.rotation_euler = (.4 + u, 0, rad(8))
    camera((.12 * u, lerp(-2.6, -2.15, u), .08), (0, 0, 0), 60)
    return {"top": (0, -.02, R), "bottom": (0, -.02, -R)}


@shot(.75)
def r05(u):  # pull back to Earth, title
    studio((-.5, -.5, .6)); earth(V((6, 92, -74)), 62)
    s, _ = satellite(); s.rotation_euler = (u * 2, rad(-8), rad(25))
    d = lerp(3, 15, ease(u)); camera((-.45 * d, -.88 * d, .2 * d), (0, 0, -1.3 * u), 40, (.08, -.06))


@shot(.4)
def r14(u):  # satellite turns
    studio(); s, _ = satellite(); s.location = (.55, 0, 0); s.rotation_euler = (u * 1.5, rad(-10), rad(lerp(60, 15, u)))
    camera((-.5, -4.6, 1.0), (-.55, 0, 0), 55)


def exploded(u, split, parts, lit=None):
    studio((-.3, -.8, .5), 3.2); s, a = satellite(split, parts, lit=lit)
    s.rotation_euler = (0, 0, rad(lerp(-16, 8, u)))
    camera((lerp(-.25, .25, u), -2.5, .5), (0, 0, -.02), 52)
    M = Matrix.Rotation(s.rotation_euler.z, 4, "Z")
    return {k: M @ v for k, v in a.items()}


@shot(.35)
def r15(u): return exploded(u, lerp(.05, .46, ease(u * 1.6)), 0)
@shot(.7)
def r16(u):  # parts slide out, then one is lit per spoken phrase
    lit = None if u < .03 else "batt" if u < .27 else "radio" if u < .48 else "fan" if u < .76 else "sens"
    return exploded(u, .55, ease(u * 3.5), lit)
@shot(.5)
def r17(u): return exploded(u, .55, 1, "batt")


@shot(.8)
def r19(u):  # antennas swing out
    studio(); s, _ = satellite(deploy=ease(u)); s.rotation_euler = (rad(45), 0, rad(4))
    camera((lerp(-1.6, -1.1, u), -5.4, 2.6), (-1.05, 0, lerp(.05, .32, ease(u * 1.2))), lerp(44, 28, ease(u)))
    bpy.context.view_layer.update()
    return {"long": s.matrix_world @ V(s["tips"][0]), "short": s.matrix_world @ V(s["tips"][2])}


@shot(.5)
def r22(u):  # polished shell, reflection sweeps
    world(reflect=((.01, .015, .03), (.5, .6, .75))); stars()
    sun((-.8, -.5, .4), 2.5); light("AREA", 60, (1, .8, .55), (lerp(-2, 2, u), -1.4, .8), (0, 0, 0), size=.5, shape="DISK")
    s, _ = satellite(); s.rotation_euler = (u * .8, 0, rad(18)); s.location = (-.28, 0, 0)
    camera((0, -1.55, .12), (0, 0, 0), 60)


def pad_shot(cam_loc, aim, lens=40, shift=(0, 0), towers=True, arms=1.0, power=1.0):
    night_sky(); stars(1500, 700); pad(towers, arms); floods(power); camera(cam_loc, aim, lens, shift)


@shot(.6)
def r08(u):  # rocket rises into frame
    world(); stars(); sun((-.7, -.6, .35), 3.2); light("AREA", 2500, (.4, .6, 1), (28, -6, 2), (0, 0, 14), size=12)
    root, *_ = r7("warhead"); root.location.z = lerp(-26, -1, ease(u)); root.rotation_euler.z = rad(25 + 25 * u)
    camera((0, -105, 15), (-13, 0, 13), 55)


@shot(.5)
def r23(u):  # rocket on pad, floodlights
    pad_shot((lerp(-38, -22, u), lerp(-52, -60, u), -2), (-4, 0, 11), 38); r7()
    vapour(1.0, 17, 1.0); vapour(-1.0, 6, -1.0, 16)


@shot(.45)
def r27(u):  # liftoff
    pad_shot((lerp(-40, -34, u), -66, -4), (-6, 0, lerp(12, 24, u)), 34, arms=max(0, 1 - u * 2.2), power=.8)
    root, *_ = r7(core_fire=1, side_fire=(1, 1, 1, 1)); root.location.z = 34 * u * u
    z = root.location.z
    light("POINT", 90000, (1, .55, .2), (0, -3, z - 5), shadow_soft_size=3)
    smoke(70, 20, -7, 1)


@shot(.5)
def r28(u):  # side view
    world((.004, .008, .016)); stars(); sun((-.55, -.75, .35), 3.5); light("AREA", 4000, (.45, .65, 1), (30, 8, 10), (0, 0, 14), size=14)
    light("AREA", 1500, (1, .75, .5), (-25, 20, 28), (0, 0, 20), size=8)
    root, *_ = r7(); root.rotation_euler.z = rad(lerp(0, 35, u))
    camera((0, -118, 15), (0, 0, 12.5), 62)
    return {"booster": (-3.6, -.5, 6), "core": (.4, -1.4, 23), "top": (0, 0, 29.2), "base": (0, 0, 0)}


@shot(.5)
def r29(u):  # engines light unevenly
    pad_shot((-19, -30, -6.5), (-2.5, 0, 3.5), 36, power=.55)
    fire = [min(1, max(0, u * 2.4 - d)) for d in (.0, .9, .15, .05)]
    r7(core_fire=.55 * min(1, u * 3), side_fire=[.55 * f for f in fire])
    light("POINT", 20000, (1, .55, .2), (0, -5, -4), shadow_soft_size=2); smoke(35, 13, -7.5, .8)
    return {"late": (0, -2.4 - .2, -.4), "late2": (2.42, 0, -.6)}


def high_sky():
    world((.0015, .003, .007)); stars(); sun((-.8, -.35, .45), 4.2); light("AREA", 3000, (.35, .55, 1), (25, -10, -30), (0, 0, 14), size=20)


@shot(.55)
def r30(u):  # core engine shuts down
    high_sky(); earth(V((0, 700, -760)), 700, -150)
    root, core, *_ = r7(core_fire=1 - ease((u - .3) * 2.5), sep=1.0, side_fire=(0, 0, 0, 0))
    for b in root.children[1:]: b.hide_render = True
    for o in root.children_recursive:
        if o.parent in root.children[1:] or (o.parent and o.parent.parent in root.children[1:]): o.hide_render = True
    core.rotation_euler.y = rad(62); core.location = (-10 + 4 * u, 0, 6)
    camera((8, -62, 16), (1, 0, 13), 45)


def strip_boosters(boosters):
    for b in boosters:
        for o in [b, *b.children_recursive]: o.hide_render = True


@shot(.6)
def r31(u):  # separation, core tumbles away
    high_sky(); earth(V((0, 600, -690)), 620, -140)
    root, core, top, boosters = r7("none"); strip_boosters(boosters)
    core.location = (lerp(-4, -12, u), 0, lerp(10, 8, u)); core.rotation_euler.y = rad(lerp(52, 100, u))
    s, _ = satellite(); s.scale = (3.2,) * 3                 # enlarged for visibility (label says not to scale)
    s.location = (lerp(11, 17, u), -3, lerp(18, 22, u)); s.rotation_euler = (u * 2, rad(-35), rad(5))
    camera((6, -66, 12), (3, 0, 14), 42)
    bpy.context.view_layer.update()
    return {"core": core.matrix_world @ V((0, -1.4, 14)), "sat": s.location}


@shot(.7)
def r33(u):  # one rocket becomes two: satellite fairing and plain warhead cone slide apart
    world((.004, .008, .016)); stars(); sun((-.55, -.75, .35), 3.5); light("AREA", 2500, (.45, .65, 1), (25, 6, 20), (0, 0, 24), size=10)
    sw = ease((u - .3) * 2.6)
    for x, tip in ((-5.2, "sat"), (5.2, "warhead")):
        if tip == "warhead" and sw < .02: continue
        root, core, top, boosters = r7(tip); root.location = (x * sw, .02 if tip == "warhead" else 0, 0)
        root.rotation_euler.z = rad(20 + 25 * u)
    camera((0, lerp(-52, -66, sw), 27), (0, 0, lerp(21.5, 23, u)), 55)
    return {"sat": (-5.2 * sw, 0, 29.2), "war": (5.2 * sw, 0, 31.8)}


def dawn(u):
    world((.30, .13, .06), (.004, .012, .04)); stars(1200, 260)
    ground = mat("hill", (6, 7, 9), 1)
    pts = [(x, 0, 2.2 * math.sin(x * .09) + 1.4 * math.sin(x * .23 + 2) - 2) for x in range(-80, 81, 4)]
    bm = bmesh.new()
    top = [bm.verts.new(p) for p in pts]; bot = [bm.verts.new((p[0], 0, -40)) for p in pts]
    for i in range(len(pts) - 1): bm.faces.new((bot[i], bot[i + 1], top[i + 1], top[i]))
    mesh(bm, ground, smooth=False)
    for x in (-24, -21.5, 19):                             # distant watchers' roofs, silhouettes only
        box((x, -.2, pts[int((x + 80) // 4)][2] + 1), (2.4, .4, 2.2), ground, bev=0)
    camera((0, -90, lerp(3, 5, u)), (0, 0, lerp(14, 18, u)), 40)


@shot(.6)
def r38(u):  # dawn sky: bright dot and a barely visible faint one
    dawn(u)
    a = V((lerp(-28, 6, u), 0, lerp(17, 29, u))); b = V((lerp(-8, 24, u), 0, lerp(9, 19, u)))
    for p, r, e in ((a, .55, 40), (b, .13, 7)):
        ball(r, p, mat(f"dot{e}", (255, 244, 220), 1, 0, e), seg=16)
        d = V((34, 0, 12)).normalized()
        cyl(p - d * (14 if e > 20 else 6), p - d * r, .004, glow("trail", (1, .9, .7), 3, .5), r1=r * .35)
    return {"bright": a, "faint": b}


@shot(.62)
def r39(u):  # the empty core tumbles, flashing
    high_sky(); earth(V((0, 300, -420)), 330, -120)
    root, core, top, boosters = r7("none"); strip_boosters(boosters)
    core.location = (0, 0, 0); e = empty(loc=(lerp(-3, 4, u), 0, 3)); root.parent = e; root.location = (0, 0, -13)
    e.rotation_euler = (rad(20), rad(35 + 300 * u), rad(15))
    light("AREA", 1500 + 14000 * max(0, math.sin(u * pi * 5)) ** 4, (1, .95, .85), (-14, -30, 12), (0, 0, 3), size=4)
    camera((0, -66, 8), (2, 0, 3), 48)
    return {"core": (e.location.x, -1.5, 3)}


@shot(.92)
def r61(u):  # same rocket, heavier payload: weights on a scale next to it
    world((.004, .008, .016)); stars(); sun((-.55, -.75, .35), 3.5); light("AREA", 3000, (.45, .65, 1), (28, 8, 10), (0, 0, 14), size=12)
    root, *_ = r7(); root.location.x = -9; root.rotation_euler.z = rad(lerp(10, 40, u))
    iron = mat("iron", (150, 156, 168), .35, .85); brass = mat("brass", (196, 150, 70), .3, 1)
    # block height proportional to mass: 83.6 kg vs 508 kg
    for x, h, m in ((3.5, 1.5, brass), (11.5, 9.1, iron)):
        drop = (1 - ease(u * 2 - (x > 5) * .6)) * 10
        box((x, 0, h / 2 + drop), (4.6, 4.6, h), m, bev=.25)
        cyl((x - 1, 0, h + drop), (x - 1, 0, h + 1.1 + drop), .18, m); cyl((x + 1, 0, h + drop), (x + 1, 0, h + 1.1 + drop), .18, m)
        cyl((x - 1.1, 0, h + 1.1 + drop), (x + 1.1, 0, h + 1.1 + drop), .18, m)
    box((7.5, 0, -.5), (17, 7, .8), mat("plate", (40, 44, 50), .6, .5), bev=.15)
    light("AREA", 2500, (1, .85, .65), (12, -35, 22), (7, 0, 5), size=8)
    camera((0, -108, 17), (0, 0, 12), 55)
    return {"s1": (3.5, -2.4, 2.9), "s2": (11.5, -2.4, 11)}


@shot(.5)
def r63(u):  # Vanguard on its pad
    world((.42, .55, .68), (.09, .17, .34), ((.2, .25, .3), (.8, .85, .9))); sun((-.6, -.65, .5), 3.5)
    box((0, 0, -.6), (400, 400, 1), mat("sandg", (170, 150, 116), .95), bev=0)
    box((0, 0, .2), (12, 12, .7), mat("concrete", (150, 146, 136), .9))
    v = vanguard(); v.location.z = .08
    lattice(6, 2.5, 27, .9, mat("redsteel", (150, 60, 44), .6, .4))
    root_ = V((5.2, 2.2, 16)); swing = Matrix.Rotation(rad(75) * ease(u * 1.5 - .15), 3, "Z")
    cyl(root_, root_ + swing @ (V((.7, .3, 16)) - root_), .12, mat("redsteel"))
    vapour(-.4, 11, -.8, 34); vapour(.4, 3, .8, 24); vapour(.3, 16, 1.0, 16)
    k = ease(u)
    camera((lerp(-32, -9, k), lerp(-42, -40, k), lerp(2, 17, k)), (lerp(-6, -3, k), 0, lerp(10, 11.5, k)), lerp(30, 31, k))
    return {"v": (0, -.5, 19)}


@shot(.6)
def r81(u):  # silent satellite dims and drifts out of frame (no burning)
    world(); stars(); earth(V((0, 60, -78)), 66, -40)
    sun((-.7, -.4, .35), lerp(3.5, .5, u))
    s, _ = satellite(); s.location = (lerp(0, 2.6, u), lerp(0, 1.5, u), lerp(.3, -.9, u)); s.rotation_euler = (u * .7, rad(-12), rad(30))
    camera((-1.6, -6.5, 1.0), (-.5, 0, 0), 42)


@shot(.8)
def r82(u):  # ball, then pull back to the rocket under it
    world((.004, .008, .016)); stars(); sun((-.55, -.75, .35), 3.5); light("AREA", 3000, (.45, .65, 1), (28, 8, 10), (0, 0, 14), size=12)
    root, *_ = r7(); root.rotation_euler.z = rad(30)
    s, _ = satellite(); s.location = (-9, 0, 29); s.scale = (5,) * 3; s.rotation_euler = (u, rad(-80), 0)
    p = ease(u)
    camera((lerp(-9, 0, p), lerp(-16, -118, p), lerp(29, 15, p)), (lerp(-9, -4, p), 0, lerp(29, 13, p)), 55)
    return {"sat": (-9, 0, 30.5), "rocket": (1.5, -1.4, 17)}


@shot(.5)
def ta(u):  # thumbnail A: satellite close-up over Earth
    studio((-.5, -.7, .5), 5.5); earth(V((10, 80, -80)), 66)
    s, _ = satellite(); s.rotation_euler = (.5, rad(-10), rad(32))
    camera((-.9, -2.7, .5), (-.5, 0, -.12), 50)


@shot(.5)
def tb(u):  # thumbnail B: satellite beside the far larger R-7 (satellite enlarged, still far smaller)
    world((.004, .008, .018)); stars(); sun((-.55, -.75, .35), 4.5); light("AREA", 3500, (.45, .65, 1), (28, 8, 10), (0, 0, 14), size=12)
    root, *_ = r7(); root.rotation_euler.z = rad(30)
    s, _ = satellite(); s.scale = (4,) * 3; s.location = (13, 0, 24); s.rotation_euler = (.4, rad(-25), rad(40))
    camera((0, -96, 15), (-5, 0, 15), 55)
    return {"rocket": (0, 0, 15), "sat": (13, 0, 24)}


# camera drift added over the shot's own move: name -> (orbit degrees, dolly-in fraction)
DRIFT = {"r08": (16, .12), "r14": (18, .12), "r15": (14, 0), "r16": (16, .08), "r17": (22, .12), "r19": (14, 0),
         "r22": (14, .12), "r28": (0, .16), "r29": (12, .16), "r30": (10, .12), "r31": (8, .06), "r33": (8, 0),
         "r38": (0, .12), "r39": (16, .12), "r61": (14, .14), "r81": (10, 0)}


def render(name, u, out_path=None, samples=48):
    bpy.ops.wm.read_factory_settings(use_empty=True); MATS.clear(); random.seed(7)
    anchors = SHOTS[name][1](u) or {}
    sc = bpy.context.scene
    if name in DRIFT:
        yaw, dolly = DRIFT[name]; k = ease(u) - .5; c = sc.camera
        turn = Matrix.Rotation(rad(yaw * k), 3, "Z")
        c.location = AIM + turn @ (c.location - AIM) * (1 - dolly * k)
        c.rotation_euler = (turn @ c.rotation_euler.to_matrix()).to_euler()
    sc.render.engine = "BLENDER_EEVEE"
    sc.render.resolution_x, sc.render.resolution_y = 1920, 1080
    sc.eevee.taa_render_samples = samples
    sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"
    if out_path:
        sc.render.image_settings.file_format = "JPEG"; sc.render.image_settings.quality = 93
    sc.render.filepath = out_path or os.path.join(OUT, name + ".png")
    bpy.context.view_layer.update()
    bpy.ops.render.render(write_still=True)
    out = {}
    for k, p in anchors.items():
        v = world_to_camera_view(sc, sc.camera, V(p))
        out[k] = [round(v.x * 1920), round((1 - v.y) * 1080)]
    return out


def sequence(name, fps=30):
    """Frames for script row int(name[1:]); length from ../zaman.json. Skips a finished shot."""
    global T
    Z = json.load(open(os.path.join(H, "..", "zaman.json"), encoding="utf-8"))
    c, n = Z["cumleler"], int(name[1:])
    start = c[n - 1]["bas"] - .15 if n > 1 else 0
    end = c[n]["bas"] - .15 if n < len(c) else Z["sure"]
    N = math.ceil((end - start) * fps) + 1
    d = os.path.join(OUT, "seq", name); os.makedirs(d, exist_ok=True)
    js = d + ".js"
    if os.path.exists(js) and f'"n": {N},' in open(js).read():
        print("skip", name, flush=True); return
    labels = []
    for i in range(N):
        T = i / fps
        labels.append(render(name, i / (N - 1), os.path.join(d, f"{i:04d}.jpg"), 24))
    open(js, "w").write(f"(window.SEQ??={{}}).{name}=" + json.dumps({"n": N, "labels": labels}) + ";")
    print("done", name, N, flush=True)


if __name__ == "__main__":
    args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    if args[:1] == ["seq"]:
        for n in args[1:] or [k for k in SHOTS if k.startswith("r")]:
            sequence(n)
    else:
        lp = os.path.join(OUT, "labels.js")
        labels = json.loads(open(lp).read()[len("window.LABELS="):]) if os.path.exists(lp) else {}
        for a in args or SHOTS:
            n, _, u = a.partition(":")
            labels[n] = render(n, float(u) if u else SHOTS[n][0])
            open(lp, "w").write("window.LABELS=" + json.dumps(labels))
            print("done", n, flush=True)
