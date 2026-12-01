# Shot 1: Sputnik close-up, sunrise, pull back. blender -b --factory-startup -P shot1.py -- [frame ...]
# ponytail: not to scale (Earth is a backdrop sphere); antenna angles approximate, lengths 2.4 / 2.9 m.
import bpy, math, os, random, sys
from mathutils import Vector, Quaternion
random.seed(7)
H = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(H, "..", "media", "blender")
FPS, N = 30, 135
sc = bpy.context.scene
bpy.ops.object.select_all(action="SELECT"); bpy.ops.object.delete()

def mat(name, rgb=(0, 0, 0), rough=0.5, metal=0.0, emit=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    lin = tuple((c / 255) ** 2.2 for c in rgb) + (1,)
    b.inputs["Base Color"].default_value = lin
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    if emit:
        b.inputs["Emission Color"].default_value = lin
        b.inputs["Emission Strength"].default_value = emit
    return m

def smooth(o, m):
    o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth = True
    return o

ALU = mat("alu", (216, 218, 220), 0.24, 1.0)
SEAM = mat("seam", (150, 150, 152), 0.4, 1.0)
ROD = mat("rod", (205, 205, 205), 0.3, 1.0)

sat = bpy.data.objects.new("sat", None); sc.collection.objects.link(sat)
def child(o):
    o.parent = sat; return o
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.29, segments=96, ring_count=48)
child(smooth(bpy.context.object, ALU))
bpy.ops.mesh.primitive_torus_add(major_radius=0.291, minor_radius=0.007, rotation=(0, math.pi / 2, 0), major_segments=96)
child(smooth(bpy.context.object, SEAM))
for k in range(36):                                   # bolts along the seam
    a = k / 36 * math.tau
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.008, location=(0.014, 0.293 * math.cos(a), 0.293 * math.sin(a)))
    child(smooth(bpy.context.object, SEAM))
for (sy, sz, L) in ((1, 1, 2.9), (-1, -1, 2.9), (1, -1, 2.4), (-1, 1, 2.4)):
    base = Vector((0.12, sy * 0.19, sz * 0.19))
    d = Vector((-1, sy * 0.36, sz * 0.36)).normalized()
    for r, ln, off, m in ((0.010, L, L / 2, ROD), (0.032, 0.14, 0.07, SEAM)):
        bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=ln, location=base + d * off, vertices=20)
        o = bpy.context.object; o.rotation_mode = "QUATERNION"; o.rotation_quaternion = d.to_track_quat("Z", "Y")
        child(smooth(o, m))

# Earth backdrop
EC, ER = Vector((6, 92, -74)), 62
bpy.ops.mesh.primitive_uv_sphere_add(radius=ER, location=EC, segments=256, ring_count=128)
earth = smooth(bpy.context.object, mat("earth", (128, 128, 128), 0.85))
nt = earth.data.materials[0].node_tree
tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = bpy.data.images.load(os.path.join(H, "..", "media", "earth.png"))
nt.links.new(tx.outputs["Color"], nt.nodes["Principled BSDF"].inputs["Base Color"])

def glow(name, rgb, strength):
    """Emission mixed with transparent; returns material and the factor socket."""
    m = bpy.data.materials.new(name); m.use_nodes = True; m.surface_render_method = "BLENDED"
    n, l = m.node_tree.nodes, m.node_tree.links; n.clear()
    out = n.new("ShaderNodeOutputMaterial"); mix = n.new("ShaderNodeMixShader")
    tr = n.new("ShaderNodeBsdfTransparent"); em = n.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = rgb + (1,); em.inputs["Strength"].default_value = strength
    l.new(tr.outputs[0], mix.inputs[1]); l.new(em.outputs[0], mix.inputs[2]); l.new(mix.outputs[0], out.inputs[0])
    return m, mix.inputs[0]

atm, fac = glow("atm", (0.15, 0.45, 0.9), 1.4)
n, l = atm.node_tree.nodes, atm.node_tree.links
lw = n.new("ShaderNodeLayerWeight"); lw.inputs["Blend"].default_value = 0.5
# thin shell: opacity peaks just inside the limb and fades to zero at the outer edge
ramp = n.new("ShaderNodeValToRGB"); e = ramp.color_ramp.elements
e[0].position, e[1].position = 0.45, 0.75
e[1].color = (0.8, 0.8, 0.8, 1)
x = ramp.color_ramp.elements.new(1.0); x.color = (0, 0, 0, 1)
l.new(lw.outputs["Facing"], ramp.inputs[0]); l.new(ramp.outputs[0], fac)
bpy.ops.mesh.primitive_uv_sphere_add(radius=ER * 1.025, location=EC, segments=192, ring_count=96)
smooth(bpy.context.object, atm)

star = mat("star", (230, 236, 255), 1, 0, 2.5)
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=1); sm = bpy.context.object.data; sm.materials.append(star)
bpy.data.objects.remove(bpy.context.object)
for _ in range(1400):
    d = Vector((random.uniform(-1, 1), random.uniform(0.2, 1), random.uniform(-0.5, 0.8))).normalized()
    o = bpy.data.objects.new("s", sm); sc.collection.objects.link(o)
    o.location = d * 400; o.scale = (random.uniform(0.1, 0.42),) * 3

rings = []
for _ in range(3):
    m, f = glow("ring", (1.0, 0.5, 0.12), 4)
    bpy.ops.mesh.primitive_torus_add(major_radius=1, minor_radius=0.006, major_segments=128)
    o = smooth(bpy.context.object, m); rings.append((o, f))

# world: black to the camera, soft studio gradient in reflections
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
n, l = w.node_tree.nodes, w.node_tree.links; n.clear()
out = n.new("ShaderNodeOutputWorld"); mix = n.new("ShaderNodeMixShader"); lp = n.new("ShaderNodeLightPath")
dark = n.new("ShaderNodeBackground"); dark.inputs[0].default_value = (0.002, 0.004, 0.008, 1)
refl = n.new("ShaderNodeBackground"); co = n.new("ShaderNodeTexCoord"); no = n.new("ShaderNodeTexNoise")
no.inputs["Scale"].default_value = 1.1; no.inputs["Detail"].default_value = 0
rr = n.new("ShaderNodeValToRGB"); e = rr.color_ramp.elements
e[0].position, e[0].color = 0.35, (0.01, 0.02, 0.04, 1)
e[1].position, e[1].color = 0.75, (0.35, 0.45, 0.6, 1)
l.new(co.outputs["Generated"], no.inputs["Vector"]); l.new(no.outputs["Fac"], rr.inputs[0]); l.new(rr.outputs[0], refl.inputs[0])
l.new(lp.outputs["Is Camera Ray"], mix.inputs[0]); l.new(refl.outputs[0], mix.inputs[1]); l.new(dark.outputs[0], mix.inputs[2])
l.new(mix.outputs[0], out.inputs[0])

def light(kind, energy, color, **kw):
    d = bpy.data.lights.new(kind, kind); d.energy = energy; d.color = color
    for k, v in kw.items(): setattr(d, k, v)
    o = bpy.data.objects.new(kind, d); sc.collection.objects.link(o); return o
sun = light("SUN", 5, (1, 0.9, 0.76), angle=0.02)
fill = light("AREA", 25, (0.4, 0.62, 1.0), size=4); fill.location = (1.5, -1, -3)
fill.rotation_euler = (-fill.location).to_track_quat("-Z", "Y").to_euler()

cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam); sc.camera = cam
cam.data.lens = 40; cam.data.clip_end = 1000

sc.render.engine = "BLENDER_EEVEE"
sc.render.resolution_x, sc.render.resolution_y = 1920, 1080
sc.eevee.taa_render_samples = 48
sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"
sc.render.image_settings.file_format = "JPEG"; sc.render.image_settings.quality = 95

ease = lambda u: (1 - math.cos(math.pi * max(0, min(1, u)))) / 2
args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
for f in ([int(a) for a in args] or range(N)):
    t, u = f / FPS, f / (N - 1)
    # satellite: roll + tumble so the antennas sweep the frame
    earth.rotation_euler.z = math.radians(-163 + 1.2 * t)   # Central Asia in view
    sat.rotation_euler = (t * 0.55, math.radians(-8 + 16 * u), math.radians(28 - 34 * u))
    # sun climbs from behind the limb: dark -> sunrise
    s = ease(t / 3.2)
    sd = Vector((-0.9 + 0.35 * s, 0.75 - 1.35 * s, -0.12 + 0.75 * s)).normalized()
    sun.rotation_euler = sd.to_track_quat("Z", "Y").to_euler()
    sun.data.energy = 1.5 + 4 * s
    # camera: close-up, then exponential pull back with a small swing
    p = ease((t - 0.7) / 3.8)
    dist = 2.0 * (17 / 2.0) ** p * (1 + 0.05 * t / 4.5)
    az, el = math.radians(-26 + 28 * ease(u)), math.radians(4 + 10 * p)
    cam.location = Vector((math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), math.sin(el))) * dist
    look = Vector((-0.35 * (1 - p), 0, -1.1 * p))
    cam.rotation_euler = (look - cam.location).to_track_quat("-Z", "Y").to_euler()
    for i, (o, fa) in enumerate(rings):               # beep pulses, one every 0.9 s
        a = ((t - i * 0.9) % 2.7) / 1.5
        on = t >= i * 0.9 and a < 1
        o.hide_render = not on
        r = 0.35 + 4.2 * a
        o.scale = (r, r, r / max(r, 1)); o.rotation_euler = cam.rotation_euler
        fa.default_value = 0.8 * (1 - a) ** 2 if on else 0
    sc.render.filepath = os.path.join(OUT, f"{f:04d}.jpg")
    bpy.ops.render.render(write_still=True)
