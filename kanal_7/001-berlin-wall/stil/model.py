# Border strip cutaway, style frame. Run: blender -b --factory-startup -P model.py
# ponytail: widths compressed, not to scale; label must say "simplified model".
import bpy, math, os, random
from mathutils import Vector
random.seed(1)
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "model.png")
sc = bpy.context.scene
bpy.ops.object.select_all(action="SELECT"); bpy.ops.object.delete()

def mat(name, rgb, rough=0.85, emit=0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    lin = tuple((c / 255) ** 2.2 for c in rgb) + (1,)
    b.inputs["Base Color"].default_value = lin
    b.inputs["Roughness"].default_value = rough
    if emit:
        b.inputs["Emission Color"].default_value = lin
        b.inputs["Emission Strength"].default_value = emit
    return m

SOIL = mat("soil", (92, 70, 52)); GROUND = mat("ground", (150, 143, 122))
SAND = mat("sand", (214, 188, 140)); RAKE = mat("rake", (190, 163, 118))
WHITE = mat("white", (232, 229, 220)); CONCRETE = mat("concrete", (178, 176, 170))
ASPHALT = mat("asphalt", (70, 72, 74)); METAL = mat("metal", (60, 62, 60), 0.5)
LAMP = mat("lamp", (255, 214, 140), 0.5, 4); GLASS = mat("glass", (40, 60, 70), 0.2)
HOUSE = mat("house", (168, 120, 96)); ROOF = mat("roof", (96, 62, 54))
DESK = mat("desk", (34, 52, 46)); PLINTH = mat("plinth", (48, 34, 26), 0.4)

def box(x, y, z, sx, sy, sz, m, bev=0.02):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z))
    o = bpy.context.object; o.scale = (sx, sy, sz)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bev:
        mod = o.modifiers.new("b", "BEVEL"); mod.width = bev; mod.segments = 2
    o.data.materials.append(m); return o

def cyl(x, y, z, r, h, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, location=(x, y, z), rotation=rot, vertices=24)
    o = bpy.context.object; o.data.materials.append(m); return o

D = 7.0  # strip depth (Y)
# x: East (-) -> West (+)
box(0, 0, -0.75, 20.4, D + .4, 0.3, PLINTH, .06)
box(0, 0, -0.35, 20, D, 0.5, SOIL)
box(0, 0, -0.05, 20, D, 0.1, GROUND, 0)
for i, y in enumerate((-2.3, 0.1, 2.4)):           # East-side houses
    box(-8.7, y, .65, 1.5, 1.7, 1.3, HOUSE); box(-8.7, y, 1.42, 1.7, 1.85, .24, ROOF)
    for wy in (-.45, .45):
        box(-7.93, y + wy, .75, .04, .35, .4, GLASS, 0)
box(-6.4, 0, .55, .18, D, 1.1, WHITE)              # inner (hinterland) wall
for k in range(15):                                 # signal fence
    y = -D / 2 + .15 + k * (D - .3) / 14
    cyl(-4.9, y, .45, .03, .9, METAL)
for h in (.2, .4, .6, .8):
    cyl(-4.9, 0, h, .012, D, METAL, (math.pi / 2, 0, 0))
def sand(x0, w):
    box(x0, 0, .02, w, D, .06, SAND, 0)
    n = int(w / .16)
    for k in range(n):
        box(x0 - w / 2 + .1 + k * (w - .2) / max(n - 1, 1), 0, .062, .035, D - .05, .025, RAKE, 0)
sand(-3.4, 1.7)
for tx, ty in ((-1.55, 1.7),):                      # watchtower
    cyl(tx, ty, 1.1, .22, 2.2, CONCRETE); box(tx, ty, 2.45, .95, .95, .55, CONCRETE)
    for dx, dy, sx, sy in ((.485, 0, .02, .75), (-.485, 0, .02, .75), (0, .485, .75, .02), (0, -.485, .75, .02)):
        box(tx + dx, ty + dy, 2.5, sx, sy, .24, GLASS, 0)
    box(tx, ty, 2.8, 1.1, 1.1, .1, METAL)
box(0, 0, .02, 1.3, D, .05, ASPHALT, 0)             # patrol road
for k in range(5):                                  # lamps
    y = -2.8 + k * 1.4
    cyl(1.05, y, .75, .035, 1.5, METAL); box(.92, y, 1.5, .34, .1, .06, METAL); box(.8, y, 1.45, .12, .09, .05, LAMP, 0)
sand(3.9, 4.0)
box(6.9, 0, .68, .16, D, 1.36, CONCRETE)            # front wall, segmented, tube on top
for k in range(1, 14):
    box(6.81, -D / 2 + k * D / 14, .68, .015, .02, 1.34, METAL, 0)
cyl(6.9, 0, 1.42, .17, D, CONCRETE, (math.pi / 2, 0, 0))
for k in range(int(D / .5)):                        # sector line, West of the wall
    box(7.7, -D / 2 + .25 + k * .5, .03, .09, .28, .03, mat("red", (176, 40, 32)) if k == 0 else bpy.data.materials["red"], 0)
box(0, 0, -.98, 80, 60, .1, DESK, 0)

cam = bpy.data.cameras.new("c"); cam.lens = 56
co = bpy.data.objects.new("c", cam); sc.collection.objects.link(co)
co.location = (9.5, -29, 18)
co.rotation_euler = (Vector((0, 0, -1.1)) - co.location).to_track_quat("-Z", "Y").to_euler()
sc.camera = co
sun = bpy.data.lights.new("s", "SUN"); sun.energy = 3.2; sun.color = (1, .93, .82); sun.angle = .05
so = bpy.data.objects.new("s", sun); sc.collection.objects.link(so); so.rotation_euler = (math.radians(48), math.radians(-28), 0)
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
bg = w.node_tree.nodes["Background"]; bg.inputs["Color"].default_value = (.35, .42, .5, 1); bg.inputs["Strength"].default_value = .55
sc.render.engine = "BLENDER_EEVEE"
sc.render.resolution_x, sc.render.resolution_y = 1920, 1080
sc.view_settings.view_transform = "AgX"
sc.render.filepath = OUT
bpy.ops.render.render(write_still=True)
