# 3D look tests for video 3 (reconstruction models, simplified; no claims rest on them). Run:
#   blender -b --factory-startup -P tests.py -- still <shot> cpu <u> [...u]
#   blender -b --factory-startup -P tests.py -- seq <shot> cpu <frames>
# Relief: data/pacific.npy, NOAA NCEI ETOPO 2022 60s surface (CC0), resampled to 1800x1800, lon 122..158, lat 8..44.
# ponytail: route points, aircraft proportions and room props are unverified placeholders; verify before the real video.
import bpy, bmesh, math, os, random, sys, time
import numpy as np
H = os.path.dirname(os.path.abspath(__file__))
sys.path.append(os.path.join(H, "..", "..", "002-sputnik", "video"))
from models import V, pi, rad, ease, lerp, MATS, mat, glow, link, empty, mesh, lathe, cyl, box, ball, light, sun, camera, world

OUT = os.path.join(H, "out"); os.makedirs(OUT, exist_ok=True)
DEM = os.path.join(H, "data", "pacific.npy")
clamp = lambda x: max(0.0, min(1.0, x))
span = lambda u, a, b: ease(clamp((u - a) / (b - a)))


def lin(rgb): return np.array([(c / 255) ** 2.2 for c in rgb])


def ramp(h, stops):
    xs = [s[0] for s in stops]; cols = np.array([lin(s[1]) for s in stops])
    return np.stack([np.interp(h, xs, cols[:, i]) for i in range(3)], -1)


SEA = [(-10000, (10, 24, 48)), (-6000, (22, 58, 96)), (-3500, (38, 96, 136)), (-1000, (66, 140, 164)), (-1, (124, 190, 188))]
LAND = [(0, (150, 138, 100)), (250, (190, 164, 112)), (900, (206, 182, 136)), (2200, (232, 218, 188))]


def ll(lon, lat): return ((lon - 140) * .9, lat - 26)


def height_z(h): return np.where(h < 0, h / 10000 * 1.25, .06 + np.power(np.maximum(h, 0) / 3000, .6) * .85)


def grid(name, nx, ny, xs, ys, z, col, m, parent=None):
    """Height field mesh with per-vertex colour; z, col are (ny, nx[, 3])."""
    X, Y = np.meshgrid(xs, ys)
    co = np.stack([X, Y, z], -1).reshape(-1, 3).astype(np.float32)
    i = np.arange(nx * ny).reshape(ny, nx)
    f = np.stack([i[:-1, :-1], i[:-1, 1:], i[1:, 1:], i[1:, :-1]], -1).reshape(-1, 4)
    if ys[0] > ys[-1]: f = f[:, ::-1]
    me = bpy.data.meshes.new(name)
    me.from_pydata(co.tolist(), [], f.tolist())
    a = me.color_attributes.new("c", "FLOAT_COLOR", "POINT")
    a.data.foreach_set("color", np.concatenate([col.reshape(-1, 3), np.ones((nx * ny, 1))], 1).astype(np.float32).ravel())
    me.materials.append(m)
    for p in me.polygons: p.use_smooth = True
    return link(bpy.data.objects.new(name, me), parent)


def vmat(name, rough=.55, bump=0.0, scale=60):
    m = bpy.data.materials.new(name); m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links; b = n["Principled BSDF"]
    at = n.new("ShaderNodeAttribute"); at.attribute_name = "c"
    l.new(at.outputs["Color"], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = rough
    if bump:
        no = n.new("ShaderNodeTexNoise"); no.inputs["Scale"].default_value = scale; no.inputs["Detail"].default_value = 6
        co = n.new("ShaderNodeTexCoord"); bp = n.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = bump
        l.new(co.outputs["Object"], no.inputs["Vector"]); l.new(no.outputs["Fac"], bp.inputs["Height"]); l.new(bp.outputs[0], b.inputs["Normal"])
    return m


def wood(name, dark, light_, scale=1.0, rough=.32):
    m = bpy.data.materials.new(name); m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links; b = n["Principled BSDF"]
    co = n.new("ShaderNodeTexCoord"); mp = n.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (.12 * scale, 1.6 * scale, 1.6 * scale)
    no = n.new("ShaderNodeTexNoise"); no.inputs["Scale"].default_value = 2.2; no.inputs["Detail"].default_value = 9; no.inputs["Distortion"].default_value = 1.4
    r = n.new("ShaderNodeValToRGB"); e = r.color_ramp.elements
    e[0].position, e[0].color = .35, tuple(lin(dark)) + (1,); e[1].position, e[1].color = .68, tuple(lin(light_)) + (1,)
    l.new(co.outputs["Object"], mp.inputs[0]); l.new(mp.outputs[0], no.inputs["Vector"]); l.new(no.outputs["Fac"], r.inputs[0])
    l.new(r.outputs[0], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = rough
    return m


def brass(): return mat("brass", (196, 152, 78), .28, 1)
def silver(): return mat("silver", (200, 204, 210), .27, 1)
def dark(): return mat("dark", (22, 22, 24), .5)
def amber(): return mat("amber", (255, 150, 40), .4, 0, 9)


def thread(points, r, m, upto=1.0, parent=None):
    """Bevelled poly curve drawn up to a fraction."""
    c = bpy.data.curves.new("t", "CURVE"); c.dimensions = "3D"; c.bevel_depth = r; c.bevel_resolution = 4; c.use_fill_caps = True
    s = c.splines.new("POLY"); s.points.add(len(points) - 1)
    for p, q in zip(s.points, points): p.co = (*q, 1)
    c.bevel_factor_end = max(.001, upto); c.bevel_factor_mapping_end = "SPLINE"
    c.materials.append(m); return link(bpy.data.objects.new("t", c), parent)


def slab(pts, thick, m, parent=None, loc=(0, 0, 0)):
    """Flat polygon (x, y, z) extruded down: wings, fins."""
    bm = bmesh.new(); vs = [bm.verts.new(p) for p in pts]; f = bm.faces.new(vs)
    ex = bmesh.ops.extrude_face_region(bm, geom=[f])
    n = f.normal.copy() if f.normal.length else V((0, 0, 1)); f.normal_update(); n = f.normal
    bmesh.ops.translate(bm, verts=[v for v in ex["geom"] if isinstance(v, bmesh.types.BMVert)], vec=n * thick)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    o = mesh(bm, m, parent, loc, smooth=False)
    mod = o.modifiers.new("b", "BEVEL"); mod.width = thick * .45; mod.segments = 3
    for p in o.data.polygons: p.use_smooth = True
    return o


def bomber(parent=None, t=0.0, spin=True, gear=True):
    """Four-engine bomber, B-29 proportions approx. (length 30, span 43), nose to +X, wheels at z=0."""
    root = empty(parent)
    body = empty(root, (0, 0, 3.6)); body.rotation_euler.y = rad(90)       # lathe axis Z -> X
    lathe([(.02, -15), (.28, -14.6), (.55, -12.5), (1.0, -8), (1.42, -3), (1.47, 4), (1.45, 10), (1.28, 12.2)], silver(), body)
    lathe([(1.28, 12.2), (1.08, 13.5), (.72, 14.5), (.34, 14.95), (.02, 15.05)], mat("glass", (40, 62, 74), .05, .7), body)
    for k in range(12):                                                      # nose frames
        a = k / 12 * math.tau
        thread([(r * math.cos(a), r * math.sin(a), z) for r, z in ((1.29, 12.2), (1.09, 13.5), (.73, 14.5), (.35, 14.95))], .022, silver(), 1, body)
    for z in (-6, -1, 3.5, 8, 12.2):
        thread([(math.cos(k / 40 * math.tau) * np.interp(z, [-8, -3, 4, 10, 12.2], [1.0, 1.42, 1.47, 1.45, 1.28]),
                 math.sin(k / 40 * math.tau) * np.interp(z, [-8, -3, 4, 10, 12.2], [1.0, 1.42, 1.47, 1.45, 1.28]), z) for k in range(41)],
               .012, mat("seam", (110, 112, 116), .4, 1), 1, body)
    for s in (-1, 1):
        slab([(4.2, 0, 3.55), (1.4, s * 21.5, 4.35), (-.2, s * 21.4, 4.35), (-1.5, 0, 3.55)], .34, silver(), root)
        slab([(-10.2, 0, 4.1), (-12.6, s * 7.4, 4.3), (-13.9, s * 7.3, 4.3), (-14.0, 0, 4.1)], .18, silver(), root)
        for y, x in ((5.2, 4.1), (11.0, 3.35)):
            e = empty(root, (x, s * y, 3.45 + y * .025)); e.rotation_euler.y = rad(90)
            lathe([(.05, -4.4), (.55, -2.6), (.8, -.4), (.86, .9), (.8, 1.25)], silver(), e)
            lathe([(.8, 1.25), (.6, 1.2), (.58, 1.0)], dark(), e)
            hub = empty(root, (x + 1.5, s * y, 3.45 + y * .025))
            cyl((-.4, 0, 0), (.25, 0, 0), .24, dark(), hub, r1=.1)
            hub.rotation_euler.x = t * 23 + y
            for k in range(4):
                b = empty(hub); b.rotation_euler.x = k * pi / 2
                box((0, 0, 1.35), (.07, .27, 2.3), dark(), b, .03)
            if spin:
                bm = bmesh.new(); bmesh.ops.create_circle(bm, cap_ends=True, radius=2.5, segments=48)
                d = mesh(bm, glow("disc", (.45, .45, .47), .35, .09), root, (x + 1.52, s * y, 3.45 + y * .025), False)
                d.rotation_euler.y = rad(90); d.visible_shadow = False
        if gear:
            cyl((.8, s * 4.9, .65), (1.0, s * 5.1, 3.2), .13, dark(), root)
            for dy in (-.32, .32): cyl((.8, s * 4.9 + dy - .17, .65), (.8, s * 4.9 + dy + .17, .65), .65, dark(), root, seg=28)
    if gear:
        cyl((10.5, 0, .45), (10.5, 0, 2.4), .1, dark(), root)
        for dy in (-.28, .28): cyl((10.5, dy - .12, .45), (10.5, dy + .12, .45), .45, dark(), root, seg=24)
    slab([(-8.4, 0, 4.2), (-12.6, 0, 9.9), (-14.3, 0, 9.8), (-14.5, 0, 4.2)], .2, silver(), root, (0, .1, 0))
    return root


def dem_grid(n):
    a = np.load(DEM); i = np.linspace(0, a.shape[0] - 1, n).astype(int)
    return a[np.ix_(i, i)]


def relief(n=900, parent=None):
    h = dem_grid(n)
    xs = np.linspace(ll(122, 0)[0], ll(158, 0)[0], n); ys = np.linspace(18, -18, n)
    z = height_z(h)
    gy, gx = np.gradient(h); shade = np.clip(1 + (gx - gy) / 2600, .65, 1.4)
    col = np.where((h < 0)[..., None], ramp(h, SEA), ramp(h, LAND)) * shade[..., None]
    grid("relief", n, n, xs, ys, z, col, vmat("clay", .5, .12, 25), parent)
    return xs, ys, z


ROUTE = [(145.62, 15.07), (141.32, 24.78), (134.2, 33.3), (132.45, 34.39)]   # unverified placeholder


def route_points(z0, n=160):
    P = [V((*ll(*p), 0)) for p in ROUTE]; d = [0]
    for a, b in zip(P, P[1:]): d.append(d[-1] + (b - a).length)
    out = []
    for k in range(n):
        s = k / (n - 1) * d[-1]; j = max(i for i in range(len(P) - 1) if d[i] <= s + 1e-6)
        p = P[j].lerp(P[j + 1], (s - d[j]) / (d[j + 1] - d[j]))
        out.append((p.x, p.y, z0 + math.sin(k / (n - 1) * pi) * 1.5))
    return out


def pin(x, y, z, t, m, parent=None, drop=1.0, s=1.0):
    e = empty(parent, (x, y, z + (1 - drop) * 3))
    cyl((0, 0, 0), (0, 0, .75 * s), .035 * s, brass(), e); ball(.2 * s, (0, 0, .85 * s), m, e, 24)
    return e


def shot_map(u, t):
    """Pacific relief model on a table; route draws, aircraft model flies it, camera rises from the island to Japan."""
    xs = relief(1000)[0]
    w = xs[-1] - xs[0]
    for sx, sy, lx, ly in ((0, 18.5, w + 2, 1), (0, -18.5, w + 2, 1), (xs[0] - .5, 0, 1, 36), (xs[-1] + .5, 0, 1, 36)):
        box((sx, sy, -.7), (lx, ly, 2.0), wood("frame", (26, 12, 6), (76, 40, 18), .8), None, .12)
    box((0, 0, -2.4), (110, 110, 1), wood("desk", (10, 6, 4), (34, 20, 12), .3, .25), None, 0)
    p = span(u, .05, .9)
    pts = route_points(.85)
    thread(pts, .055, amber(), p)
    for lon, lat in (ROUTE[0], ROUTE[-1]):
        x, y = ll(lon, lat); pin(x, y, .05, t, mat("red", (190, 24, 20), .2), None, 1, .55)
    i = min(len(pts) - 2, int(p * (len(pts) - 1)))
    a, b = V(pts[i]), V(pts[i + 1]); here = a.lerp(b, p * (len(pts) - 1) - i)
    rig = empty(None, here + V((0, 0, .12))); rig.scale = (.062,) * 3
    rig.rotation_euler = (b - a).to_track_quat("X", "Z").to_euler()
    pl = bomber(rig, t, gear=False); pl.location.z = -3.6
    k = span(u, 0, 1)
    start, end = V((*ll(147.5, 7.0), 8.5)), V((*ll(137.5, 19.5), 14.5))
    aim = V((*ll(144.0, 19.0), 0)).lerp(V((*ll(135.0, 32.0), 0)), k)
    camera(start.lerp(end, k), aim, 42)
    c = bpy.context.scene.camera.data; c.dof.use_dof = True; c.dof.focus_distance = (here - bpy.context.scene.camera.location).length; c.dof.aperture_fstop = .35
    world((.003, .004, .007), None, ((.004, .006, .012), (.1, .12, .16)))
    sun((-.6, .3, .74), 4.2, (1, .88, .7))
    light("AREA", 700, (.45, .62, 1), (16, 10, 12), (0, 0, 0), size=14)
    light("AREA", 500, (1, .7, .4), (-20, -8, 7), (0, 0, 0), size=6)


def shot_table(u, t):
    """War room at night: swinging lamp over a map table, pins drop, a thread links them, clock runs."""
    top = wood("top", (24, 11, 5), (92, 50, 22), .5, .2)
    box((0, 0, -.35), (30, 19, .7), top, None, .15)
    for sx in (-1, 1):
        for sy in (-1, 1): box((sx * 13.6, sy * 8.2, -5), (1, 1, 9), top, None, .1)
    box((0, 0, -9.8), (90, 90, .4), mat("floor", (14, 11, 9), .6), None, 0)
    box((0, 17, 5), (80, .6, 32), mat("wall", (38, 52, 48), .85), None, 0)
    for x in range(-35, 36, 7): box((x, 16.6, 5), (.35, .3, 32), wood("panel", (14, 8, 5), (40, 24, 14)), None, .08)
    # paper map made from the same elevation grid, flat
    n = 700; h = dem_grid(n); s = 12.4 / 36
    paper = ramp(h, [(-10000, (118, 138, 134)), (-3000, (146, 164, 156)), (-1, (170, 182, 166)), (0, (214, 192, 142)), (2500, (150, 116, 76))])
    coast = np.zeros(h.shape, bool); coast[1:-1, 1:-1] = (h[1:-1, 1:-1] >= 0) ^ (h[1:-1, 2:] >= 0) | (h[1:-1, 1:-1] >= 0) ^ (h[2:, 1:-1] >= 0)
    for k in range(1, 6):
        i = int(k * n / 6); paper[i - 1:i + 1, :] *= .72; paper[:, i - 1:i + 1] *= .72
    paper[coast] = lin((44, 30, 18))
    xs = np.linspace(-6.2, 6.2, n); ys = np.linspace(6.2, -6.2, n) - .4
    zz = .035 + .02 * np.sin(np.linspace(0, 9, n))[None, :] * np.linspace(0, 1, n)[:, None] ** 3
    grid("paper", n, n, xs * .9, ys, np.broadcast_to(zz, (n, n)), paper, vmat("paper", .75, .18, 90))
    def at(lon, lat): x, y = ll(lon, lat); return V((x * s, y * s - .4, .06))
    stops = [at(145.62, 15.07), at(141.32, 24.78), at(132.45, 34.39)]
    for k, p in enumerate(stops):
        d = span(u, .1 + k * .18, .2 + k * .18)
        if d > 0: pin(p.x, p.y, p.z, t, mat("red", (190, 24, 20), .2), None, d, .75)
    path = [tuple(stops[j].lerp(stops[j + 1], q / 20) + V((0, 0, .62))) for j in range(2) for q in range(21)]
    pr = span(u, .35, .75)
    if pr > 0: thread(path, .025, mat("redthread", (170, 14, 10), .6), pr)
    rnd = random.Random(4)
    man, ink = mat("manila", (168, 130, 78), .7), mat("sheet", (212, 204, 184), .8)
    for cx, cy, a in ((-10.2, 1.5, 12), (-9.4, -4.6, -18), (9.8, -3.2, 9), (10.3, 3.6, -7)):
        for j in range(rnd.randint(3, 6)):
            o = box((cx + rnd.uniform(-.2, .2), cy + rnd.uniform(-.2, .2), .05 + j * .09), (4.2, 5.4, .07), man if j % 2 else ink, None, .02)
            o.rotation_euler.z = rad(a + rnd.uniform(-5, 5))
    for k, (cx, cy, a) in enumerate(((7.2, -6.8, 25), (6.9, -6.3, 31), (-7.3, 6.6, 80))):
        e = empty(None, (cx, cy, .14)); e.rotation_euler.z = rad(a)
        cyl((-1.6, 0, 0), (1.4, 0, 0), .11, mat("pencil", (180, 40, 24) if k else (30, 60, 110), .35), e); cyl((1.4, 0, 0), (1.85, 0, 0), .11, man, e, r1=.005)
    # magnifier, cups, clock
    bpy_ring = [( -5.0 + 1.25 * math.cos(q / 48 * math.tau), -6.4 + 1.25 * math.sin(q / 48 * math.tau), .3) for q in range(49)]
    thread(bpy_ring, .13, brass()); cyl((-5.9, -7.3, .3), (-7.8, -8.6, .25), .2, dark())
    for cx, cy in ((12.4, -6.6), (-12.6, 6.2)):
        lathe([(0, .04), (.75, .04), (.9, 1.5), (.8, 1.5), (.68, .2), (0, .2)], mat("cup", (222, 214, 200), .15), None, (cx, cy, 0), 40)
    ck = empty(None, (-7.5, 16.2, 7.2)); ck.rotation_euler.x = rad(90)
    cyl((0, 0, -.2), (0, 0, .1), 2.4, brass(), ck, seg=64); cyl((0, 0, .1), (0, 0, .16), 2.15, mat("dial", (222, 214, 190), .6), ck, seg=64)
    for k in range(12): box((math.sin(k * pi / 6) * 1.85, math.cos(k * pi / 6) * 1.85, .2), (.09, .09, .02), dark(), ck, 0).rotation_euler.z = -k * pi / 6
    for ln, w_, a in ((1.15, .14, 3.8 + t * .12), (1.75, .08, t * 1.45)):
        h_ = empty(ck, (0, 0, .24)); h_.rotation_euler.z = -a; box((0, ln / 2 - .15, 0), (w_, ln, .04), dark(), h_, 0)
    # hanging lamp
    sw = empty(None, (0, 0, 17)); sw.rotation_euler = (rad(3.2) * math.sin(t * 1.9 + 1), rad(5.0) * math.sin(t * 1.45), 0)
    cyl((0, 0, 0), (0, 0, -8.6), .07, dark(), sw)
    lathe([(.35, -8.5), (.55, -8.75), (1.2, -9.1), (2.5, -10.1), (2.65, -10.35)], mat("shade", (16, 54, 38), .22, .3), sw, (0, 0, 0))
    ball(.42, (0, 0, -9.75), mat("bulb", (255, 196, 120), .4, 0, 25), sw, 24)
    s1 = light("SPOT", 7200, (1, .74, .45), (0, 0, -10.45), None, spot_size=rad(112), spot_blend=.45, shadow_soft_size=.3); s1.parent = sw
    pt = light("POINT", 180, (1, .7, .4), (0, 0, -9.4), None, shadow_soft_size=.4); pt.parent = sw
    # tungsten spill, cold window light from the side
    light("AREA", 900, (.28, .46, 1), (-22, -4, 8), (0, 0, 0), size=3.5)
    light("AREA", 260, (.9, .5, .25), (14, 10, 6), (-7, 17, 6), size=5)
    # dust haze in a box around the table
    vm = bpy.data.materials.new("haze"); vm.use_nodes = True; nd = vm.node_tree.nodes; nd.clear()
    o_ = nd.new("ShaderNodeOutputMaterial"); sc_ = nd.new("ShaderNodeVolumePrincipled")
    sc_.inputs["Density"].default_value = .012; sc_.inputs["Anisotropy"].default_value = .45
    vm.node_tree.links.new(sc_.outputs[0], o_.inputs["Volume"])
    box((0, 1, 4), (40, 30, 17), vm, None, 0)
    world((.0015, .0018, .0025), None, ((.003, .004, .007), (.05, .05, .06)))
    k = span(u, 0, 1)
    p0, p1 = V((-17, -22, 17)), V((4.5, -15.5, 10.5))
    camera(p0.lerp(p1, k), V((-1, 1.5, 3.4)).lerp(V((-.6, 0, .6)), k), lerp(34, 46, k))
    c = bpy.context.scene.camera; c.data.dof.use_dof = True; c.data.dof.focus_distance = (V((0, 0, .3)) - c.location).length; c.data.dof.aperture_fstop = .25


def shot_field(u, t):
    """Island airfield model at dawn: one bomber taxis with spinning props past parked ones; low camera sweep."""
    n = 800; xs = np.linspace(-420, 420, n); ys = np.linspace(-420, 420, n)
    X, Y = np.meshgrid(xs, ys)
    rng = np.random.default_rng(3)
    noise = sum(np.sin(X * fx + p) * np.sin(Y * fy + q) / (k + 1) for k, (fx, fy, p, q) in
                enumerate(rng.uniform((.02, .02, 0, 0), (.16, .16, 6, 6), (9, 4))))
    d = np.sqrt((X / 270) ** 2 + ((Y - 15) / 120) ** 2) + noise * .04
    land = d < 1
    flat = (np.abs(X) < 235) & (Y > -45) & (Y < 75)
    z = np.where(land, np.minimum((1 - d) * 22, 1.5) + np.where(flat, 0, np.abs(noise) * 2.2 * np.clip((1 - d) * 4, 0, 1)), -2.0)
    z = np.where(land & flat, 1.5, z)
    z = np.where(land & (Y < -30) & (X > -140) & (X < 90), np.minimum(z, 1.5), z)    # no mound in front of the camera
    shore = np.clip((1.18 - d) / .18, 0, 1)[..., None]
    col = ramp(noise, [(-1.5, (24, 48, 22)), (0, (48, 76, 34)), (1.5, (86, 104, 52))])
    col[(1 - d) < .09] = lin((214, 190, 142))
    col[flat & land] = lin((150, 136, 108))
    rw = (np.abs(X) < 225) & (np.abs(Y + 8) < 24); col[rw & land] = lin((196, 186, 164))
    col[rw & (np.abs(Y + 8) < .8) & ((X % 22) < 12)] = lin((60, 56, 50))
    col[flat & land] *= (1 + rng.normal(0, .07, (n, n)))[flat & land][:, None]
    col[~land] = lin((30, 108, 112)) * shore[~land] + lin((4, 22, 38)) * (1 - shore[~land])
    grid("island", n, n, xs, ys, np.where(land, z, np.where(shore[..., 0] > .35, -.4, -1.2)), col, vmat("ground", .85, .35, .9))
    # sea: translucent-looking glossy plane with moving swell
    wm = mat("water", (14, 52, 66), .06, 0); b = wm.node_tree.nodes["Principled BSDF"]
    nt = wm.node_tree; no = nt.nodes.new("ShaderNodeTexNoise"); no.noise_dimensions = "4D"; no.inputs["Scale"].default_value = .07; no.inputs["Detail"].default_value = 5
    no.inputs["W"].default_value = t * .35; co = nt.nodes.new("ShaderNodeTexCoord"); bp = nt.nodes.new("ShaderNodeBump")
    bp.inputs["Strength"].default_value = .35; bp.inputs["Distance"].default_value = 4
    nt.links.new(co.outputs["Object"], no.inputs["Vector"]); nt.links.new(no.outputs["Fac"], bp.inputs["Height"]); nt.links.new(bp.outputs[0], b.inputs["Normal"])
    box((0, 0, -.5), (6000, 6000, .1), wm, None, 0)
    ground = 1.5
    taxi = bomber(None, t); taxi.location = (-34 + 13 * t, -12, ground)
    for x, y, a in ((-62, 40, -62), (-8, 46, -70), (46, 43, -105), (100, 38, -68), (-118, 36, -80)):
        p = bomber(None, 0, False); p.location = (x, y, ground); p.rotation_euler.z = rad(a)
    hut = mat("hut", (92, 98, 82), .45, .6); wall = mat("hutend", (150, 140, 112), .8)
    for x in range(-140, 150, 17):
        e = empty(None, (x, 72 + (x % 3) * 2, ground))
        cyl((0, -6, 0), (0, 6, 0), 4.2, hut, e, seg=24); cyl((0, -6.1, 0), (0, -6, 0), 3.7, wall, e, seg=24)
        for yy in range(-5, 6, 2): thread([(4.25 * math.cos(q / 16 * pi), yy, 4.25 * math.sin(q / 16 * pi)) for q in range(17)], .09, hut, 1, e)
    tx = 150
    for dx in (-3, 3):
        for dy in (-3, 3): cyl((tx + dx, 55 + dy, ground), (tx + dx * .5, 55 + dy * .5, ground + 17), .25, dark())
    box((tx, 55, ground + 19), (6, 6, 4), wall, None, .2); box((tx, 55, ground + 21.4), (7.4, 7.4, .5), hut, None, .1)
    # palms: one trunk mesh and one frond mesh, instanced
    bark = mat("bark", (86, 62, 40), .9); leaf = mat("leaf", (34, 78, 28), .6)
    tr = thread([(0, 0, 0), (.4, 0, 3), (1.1, 0, 6), (2.0, 0, 8.6)], .3, bark)
    fr = empty()
    parts = []
    for k in range(8):
        a = k / 8 * math.tau; ca, sa = math.cos(a), math.sin(a)
        pts = [(0, 0, 0), (1.8, .75, .65), (4.6, 0, -1.1), (1.8, -.75, .65)]
        parts.append(slab([(x * ca - y * sa, x * sa + y * ca, zz_) for x, y, zz_ in pts], .06, leaf))
    bpy.data.objects.remove(fr)
    r = random.Random(9); made = 0
    while made < 260:
        x, y = r.uniform(-260, 260), r.uniform(-100, 135)
        ix, iy = int((x + 420) / 840 * (n - 1)), int((y + 420) / 840 * (n - 1))
        if not land[iy, ix] or flat[iy, ix] or d[iy, ix] > .93 or (y < -30 and -110 < x < 70): continue   # keep the camera path clear
        made += 1; k = r.uniform(.6, 1.15); ang = r.uniform(0, 6.3)
        e = empty(None, (x, y, z[iy, ix] - .2)); e.scale = (k,) * 3; e.rotation_euler.z = ang
        link(bpy.data.objects.new("trunk", tr.data), e)
        crown = empty(e, (2.0, 0, 8.6)); crown.rotation_euler.x = rad(4) * math.sin(t * 2.1 + x)
        for q in parts: link(bpy.data.objects.new("frond", q.data), crown)
    for o in [tr, *parts]: bpy.data.objects.remove(o)
    # dawn sky, low warm sun, soft fill
    world((.95, .36, .12), (.03, .09, .24), ((.05, .09, .2), (.9, .55, .35)))
    sun((.78, .5, .17), 4.2, (1, .62, .32))
    sun((-.4, -.6, .7), .55, (.55, .68, 1))
    k = span(u, 0, 1)
    p0, p1 = V((34, -62, 4.5)), V((-66, -92, 36))
    a0, a1 = V((-18, -6, 6.5)), V((6, 20, 2))
    camera(p0.lerp(p1, k), a0.lerp(a1, k), lerp(38, 33, k))
    c = bpy.context.scene.camera; c.data.clip_end = 8000


SHOTS = {"map": shot_map, "table": shot_table, "field": shot_field}
DUR = 6.0     # seconds each test shot represents


def low_priority():
    import ctypes
    k = ctypes.windll.kernel32; k.GetCurrentProcess.restype = ctypes.c_void_p
    k.SetPriorityClass.argtypes = [ctypes.c_void_p, ctypes.c_uint32]
    assert k.SetPriorityClass(k.GetCurrentProcess(), 0x4000)    # below normal


def render(name, u, engine, path, samples=48):
    bpy.ops.wm.read_factory_settings(use_empty=True); MATS.clear(); random.seed(7)
    SHOTS[name](u, u * DUR)
    sc = bpy.context.scene
    sc.render.resolution_x, sc.render.resolution_y = 1920, 1080
    # CPU only, on purpose: GPU renders crashed the display driver on this PC (2026-12-01). Do not add a GPU path here.
    assert engine == "cpu", "only the cpu engine is allowed"
    sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"
    sc.cycles.samples = samples; sc.cycles.use_adaptive_sampling = True; sc.cycles.use_denoising = True; sc.cycles.denoising_use_gpu = False
    sc.cycles.volume_step_rate = 4
    sc.render.resolution_percentage = 50
    sc.render.threads_mode = "FIXED"; sc.render.threads = 8
    sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"
    sc.render.image_settings.file_format = "JPEG"; sc.render.image_settings.quality = 93
    sc.render.filepath = path
    bpy.ops.render.render(write_still=True)


if __name__ == "__main__":
    low_priority()
    mode, name, engine, *rest = sys.argv[sys.argv.index("--") + 1:]
    if mode == "still":
        for u in rest:
            t0 = time.time(); render(name, float(u), engine, os.path.join(OUT, f"{name}_{engine}_{int(float(u) * 100):03d}.jpg"))
            print(f"TIME {name} {engine} u={u} {time.time() - t0:.1f}s", flush=True)
    else:
        N = int(rest[0]); d = os.path.join(OUT, "seq", name); os.makedirs(d, exist_ok=True)
        t0 = time.time()
        for i in range(N):
            f = os.path.join(d, f"{i:04d}.jpg")
            if not os.path.exists(f): render(name, i / (N - 1), engine, f, 32)
        print(f"TIME seq {name} {engine} {N} frames {time.time() - t0:.1f}s", flush=True)
