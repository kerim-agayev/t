# Border strip + generic checkpoint models. Run:
#   blender -b --factory-startup -P model.py -- [shot ...]     (no args = all shots)
# Writes render/<shot>.png and render/labels.js (screen positions of label anchors).
# ponytail: widths and spacing compressed, not to scale; on-screen label must say so.
import bpy, math, os, random, sys, json
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "render"); os.makedirs(OUT, exist_ok=True)
D = 12.0  # strip depth (Y)

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    random.seed(1)

MATS = {}
def mat(name, rgb=None, rough=0.85, emit=0):
    if rgb is None:
        return MATS[name]
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    lin = tuple((c / 255) ** 2.2 for c in rgb) + (1,)
    b.inputs["Base Color"].default_value = lin
    b.inputs["Roughness"].default_value = rough
    if emit:
        b.inputs["Emission Color"].default_value = lin
        b.inputs["Emission Strength"].default_value = emit
    MATS[name] = m; return m

def materials(night):
    MATS.clear()
    for n, c in dict(soil=(92, 70, 52), ground=(150, 143, 122), sand=(214, 188, 140), rake=(190, 163, 118),
                     white=(232, 229, 220), concrete=(178, 176, 170), asphalt=(70, 72, 74), house=(168, 120, 96),
                     roof=(96, 62, 54), desk=(34, 52, 46), print=(112, 88, 62), person=(205, 120, 60),
                     skin=(222, 190, 160), red=(176, 40, 32)).items():
        mat(n, c)
    mat("metal", (60, 62, 60), 0.5); mat("glass", (40, 60, 70), 0.2); mat("plinth", (48, 34, 26), 0.4)
    mat("whiteface", (236, 234, 226), 0.8, 0.12 if night else 0.42)
    mat("lamp", (255, 214, 140), 0.5, 14 if night else 2); mat("alarm", (255, 60, 40), 0.5, 12)
    mat("window", (255, 200, 120), 0.5, 3 if night else 0)

def obj(m):
    o = bpy.context.object; o.data.materials.append(mat(m)); return o

def box(x, y, z, sx, sy, sz, m, bev=0.02, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z))
    o = bpy.context.object; o.scale = (sx, sy, sz)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    o.rotation_euler = rot
    if bev:
        mod = o.modifiers.new("b", "BEVEL"); mod.width = bev; mod.segments = 2
    return obj(m)

def cyl(x, y, z, r, h, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, location=(x, y, z), rotation=rot, vertices=20)
    return obj(m)

def point(x, y, z, energy, color):
    l = bpy.data.lights.new("p", "POINT"); l.energy = energy; l.color = color; l.shadow_soft_size = .15
    o = bpy.data.objects.new("p", l); bpy.context.scene.collection.objects.link(o); o.location = (x, y, z)

def base(width):
    box(0, 0, -0.75, width + .4, D + .4, 0.3, "plinth", .06)
    box(0, 0, -0.35, width, D, 0.5, "soil")
    box(0, 0, -0.05, width, D, 0.1, "ground", 0)
    box(0, 0, -.98, 140, 100, .1, "desk", 0)

def house(x, y, win="glass"):
    box(x, y, .65, 1.5, 1.7, 1.3, "house"); box(x, y, 1.42, 1.7, 1.85, .24, "roof")
    for wy in (-.45, .45):
        box(x + .77, y + wy, .75, .04, .35, .4, win, 0)
        box(x + wy, y - .87, .75, .35, .04, .4, win, 0)

def tower(x, y):  # square shaft and cab, after photos H06 / H10
    box(x, y, 1.25, .42, .42, 2.5, "concrete"); box(x, y, 2.75, .92, .92, .55, "concrete", .05)
    for dx, dy, sx, sy in ((.465, 0, .02, .72), (-.465, 0, .02, .72), (0, .465, .72, .02), (0, -.465, .72, .02)):
        box(x + dx, y + dy, 2.82, sx, sy, .24, "glass", 0)
    box(x, y, 3.08, 1.06, 1.06, .1, "metal"); cyl(x, y, 3.25, .02, .3, "metal")

def lamp(x, y, night, side=-1):  # tall pole with curved arm, after photo H07
    cyl(x, y, .95, .028, 1.9, "metal")
    cyl(x + side * .07, y, 1.95, .024, .2, "metal", (0, side * math.radians(50), 0))
    cyl(x + side * .25, y, 2.01, .022, .24, "metal", (0, math.pi / 2, 0))
    box(x + side * .43, y, 2.0, .2, .11, .07, "metal"); box(x + side * .43, y, 1.955, .15, .08, .025, "lamp", 0)
    if night:
        point(x + side * .43, y, 1.75, 45, (1, .78, .5))

def sand(x0, w, prints=False):
    box(x0, 0, .02, w, D, .06, "sand", 0)
    n = int(w / .16)
    for k in range(n):
        box(x0 - w / 2 + .1 + k * (w - .2) / max(n - 1, 1), 0, .062, .035, D - .05, .025, "rake", 0)
    if prints:
        for k in range(8):
            x = x0 - w / 2 + .12 + k * (w - .24) / 7; y = -3.6 + (.13 if k % 2 else -.13)
            o = cyl(x, y, .082, .075, .012, "print"); o.scale = (1.5, .75, 1)

def strip(night=False, prints=False, alarm=False):
    base(20)
    for y in (-4.6, -2.3, 0.1, 2.4, 4.7):
        house(-8.7, y, "window" if night else "glass")
    box(-6.4, 0, .55, .18, D, 1.1, "white")                    # inner (hinterland) wall
    box(-6.3, 0, .55, .012, D - .02, 1.06, "whiteface", 0)      # face towards the strip: white
    for k in range(25):                                         # signal fence
        cyl(-4.9, -D / 2 + .15 + k * (D - .3) / 24, .45, .03, .9, "metal")
    for h in (.2, .4, .6, .8):
        cyl(-4.9, 0, h, .012, D, "metal", (math.pi / 2, 0, 0))
    if alarm:
        y = -D / 2 + .15 + 6 * (D - .3) / 24
        box(-4.9, y, 1.0, .16, .16, .16, "alarm"); point(-4.7, y - .2, 1.25, 60, (1, .15, .1))
    sand(-3.4, 1.7, prints)
    tower(-1.55, 3.2); tower(-1.55, -2.6)
    box(0, 0, .02, 1.3, D, .05, "asphalt", 0)                  # patrol road
    for k in range(7):
        lamp(1.05, -5.4 + k * 1.8, night)
    sand(3.9, 4.0)
    box(6.9, 0, .68, .16, D, 1.36, "concrete")                 # front wall, segmented, tube on top
    for k in range(1, 24):
        for s in (-1, 1):
            box(6.9 + s * .085, -D / 2 + k * D / 24, .68, .012, .02, 1.34, "metal", 0)
    cyl(6.9, 0, 1.42, .17, D, "concrete", (math.pi / 2, 0, 0))
    box(6.78, 0, .64, .012, D - .02, 1.24, "whiteface", 0)      # East face towards the strip: white
    for k in range(int(D / .5)):                               # sector line, West of the wall
        box(7.9, -D / 2 + .25 + k * .5, .03, .1, .28, .03, "red", 0)

STRIP_PTS = dict(east=(-9.6, -6, 0), west=(9.7, -6, 0), houses=(-8.7, -4.6, 1.9), inner=(-6.4, -5.2, 1.15),
                 inner_top=(-6.4, -2, 1.15), inner_foot=(-6.4, -2, 0), fence=(-4.9, -4.4, 1.0), alarm=(-4.9, -2.86, 1.12),
                 sand1=(-3.4, -4.6, .1), prints=(-3.4, -3.6, .1), tower_a=(-1.55, -2.6, 3.4), tower_b=(-1.55, 3.2, 3.4),
                 tower_a_foot=(-1.55, -2.6, 0), tower_b_foot=(-1.55, 3.2, 0), road=(0, -4.8, .1), lamps=(.65, -3.6, 2.05),
                 sand2=(3.9, -4.6, .1), front=(6.9, -4.4, 1.6), front_top=(6.9, -2, 1.6), front_foot=(7.0, -2, 0),
                 sector=(7.9, -4.6, .05), gap=(7.45, -1.5, .05), w_s=(-6.5, -6.2, 0), w_e=(7.0, -6.2, 0))

def person(x, y):  # abstract peg figure used only as a crowd marker
    cyl(x, y, .2, .085, .4, "person"); bpy.ops.mesh.primitive_uv_sphere_add(radius=.085, location=(x, y, .5)); obj("skin")

def checkpoint(up, crowd=0):
    base(16)
    box(0, 0, .02, 16, 3.4, .04, "asphalt", 0)
    for s in (-1, 1):                                           # wall with a road gap
        box(3.6, s * 3.85, .68, .16, 4.3, 1.36, "concrete"); cyl(3.6, s * 3.85, 1.42, .17, 4.3, "concrete", (math.pi / 2, 0, 0))
        for x in (-6.4, -4.4):
            house(x, s * 3.8)
    box(1.1, 3.0, .55, 1.4, 1.0, 1.1, "white"); box(1.1, 3.0, 1.18, 1.6, 1.2, .14, "metal")   # control hut
    for dx in (-.4, .1, .5):
        box(1.1 + dx, 2.49, .7, .3, .03, .35, "glass", 0)
    box(.2, -2.1, .4, .6, .6, .8, "white"); box(.2, -2.1, .85, .75, .75, .1, "metal"); box(.2, -1.79, .55, .4, .03, .3, "glass", 0)
    tower(1.8, -3.7)
    for y in (-5, 5):
        lamp(-1.4, y, True, 1 if y < 0 else -1); lamp(5.2, y * .55, True, -1)
    # barrier: pivot at y=-1.75
    L, py, pz = 3.4, -1.75, .62
    box(.9, py, .35, .22, .22, .7, "metal")
    a = math.radians(74) if up else 0
    for k in range(10):
        r = (k + .5) * L / 10
        box(.9, py + r * math.cos(a), pz + r * math.sin(a), .1, L / 10, .1, "red" if k % 2 == 0 else "white", .005, (a, 0, 0))
    placed = 0
    for row in range(40):                                       # crowd waits on the East side of the barrier
        for col in range(13):
            if placed >= crowd:
                break
            x = .35 - row * .24 + random.uniform(-.06, .06); y = -1.5 + col * .25 + random.uniform(-.06, .06)
            person(x, y); placed += 1

CP_PTS = dict(barrier=(.9, 0, .75), barrier_up=(.9, -1.0, 3.0), hut=(1.1, 3.0, 1.35), booth=(.2, -2.1, 1.0),
              crowd=(-2.2, 0, .75), near=(-.35, 0, .6), east=(-7.6, -4.9, 0), west=(7.4, -4.9, 0), wall=(3.6, 3.4, 1.6))

# shot: scene, scene kwargs, camera location, look-at, lens
HERO = ((10.5, -33, 21), (0, 0, -.8), 56)
def close(x, y=-3.0, z=.5, dist=1.0, side=1.0):
    return ((x + 6.5 * side * dist, y - 12 * dist, z + 6.8 * dist), (x, y, z), 55)

CP_CAM = ((-12.5, -15, 10.5), (.2, 0, .5), 52)
SHOTS = {
    "full": ("strip", {}, *HERO),
    "width": ("strip", {}, (0, -30, 26), (0, -.5, -.5), 52),
    "east": ("strip", {}, (-22, -17, 11), (-3, -1, .2), 50),
    "restricted": ("strip", {}, *close(-7.8, -3.6, .6, .85)),
    "inner": ("strip", {}, *close(-6.0, -2.8, .5, .8)),
    "fence": ("strip", dict(alarm=True), *close(-4.9, -2.8, .6, .7)),
    "sand1": ("strip", dict(prints=True), *close(-3.4, -3.4, .2, .62)),
    "towers": ("strip", {}, (13, -19, 13), (-1.4, 0, 1.0), 55),
    "tower": ("strip", {}, *close(-1.55, -2.6, 1.8, .75)),
    "road_night": ("strip", dict(night=True), *close(.8, -2.6, .6, 1.15)),
    "sand2": ("strip", {}, *close(3.9, -2.8, .2, .95)),
    "front": ("strip", {}, (21, -15, 9), (5.6, -2, .5), 55),
    "sector": ("strip", {}, (13.5, -12, 9.5), (7.3, -2.5, .2), 60),
    "night": ("strip", dict(night=True), *HERO),
    "cp_down": ("cp", dict(up=False), *CP_CAM),
    "cp_up": ("cp", dict(up=True), *CP_CAM),
    "cp_some": ("cp", dict(up=False, crowd=70), *CP_CAM),
    "cp_mass": ("cp", dict(up=False, crowd=360), *CP_CAM),
    "cp_open": ("cp", dict(up=True, crowd=360), *CP_CAM),
}

def render(name):
    kind, kw, loc, look, lens = SHOTS[name]
    night = kw.get("night", False) or kind == "cp"
    reset(); materials(night)
    (strip if kind == "strip" else checkpoint)(**kw)
    sc = bpy.context.scene
    cam = bpy.data.cameras.new("c"); cam.lens = lens
    co = bpy.data.objects.new("c", cam); sc.collection.objects.link(co)
    co.location = loc; co.rotation_euler = (Vector(look) - Vector(loc)).to_track_quat("-Z", "Y").to_euler(); sc.camera = co
    sun = bpy.data.lights.new("s", "SUN"); sun.angle = .05
    sun.energy, sun.color = (1.5 if kind == "cp" else .7, (.6, .72, 1)) if night else (3.2, (1, .93, .82))
    so = bpy.data.objects.new("s", sun); sc.collection.objects.link(so)
    so.rotation_euler = (math.radians(48), math.radians(30 if name in ("front", "sector") else -28), 0)
    w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
    bg = w.node_tree.nodes["Background"]; bg.inputs["Color"].default_value = (.35, .42, .5, 1)
    bg.inputs["Strength"].default_value = (.4 if kind == "cp" else .22) if night else .55
    sc.render.engine = "BLENDER_EEVEE"
    sc.render.resolution_x, sc.render.resolution_y = 1920, 1080
    sc.view_settings.view_transform = "AgX"
    sc.render.filepath = os.path.join(OUT, name + ".png")
    bpy.context.view_layer.update()
    pts = {}
    for k, p in (STRIP_PTS if kind == "strip" else CP_PTS).items():
        v = world_to_camera_view(sc, co, Vector(p))
        pts[k] = [round(v.x * 1920), round((1 - v.y) * 1080)]
    bpy.ops.render.render(write_still=True)
    return pts

if __name__ == "__main__":
    names = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    lp = os.path.join(OUT, "labels.js")
    labels = json.loads(open(lp).read()[len("window.LABELS="):]) if os.path.exists(lp) else {}
    for n in names or SHOTS:
        labels[n] = render(n)
        open(lp, "w").write("window.LABELS=" + json.dumps(labels))
