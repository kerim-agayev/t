"""Moruq Limonadi: referans fotografa gore 5 sn urun sahnesi. Blender 5.1.
Acik Blender'a gonderilir ya da: blender -b --factory-startup -P sahne.py  -> limonad.blend
"""
import bpy, bmesh, math, random
from pathlib import Path
from mathutils import Vector, Matrix, noise

KLASOR = Path(globals().get("KLASOR") or Path(__file__).parent)
random.seed(11)
H, D = 3.9, 27.4            # kamera yuksekligi ve uzakligi (referans kadraj)
FPS, SON = 24, 120

eski = bpy.data.scenes.get("Limonad")
if eski:
    for o in list(eski.collection.all_objects):
        bpy.data.objects.remove(o)
    bpy.data.scenes.remove(eski)
    bpy.data.orphans_purge(do_recursive=True)
sc = bpy.data.scenes.new("Limonad")
if bpy.context.window:
    bpy.context.window.scene = sc


def P(px, py, y=0.0):
    """referans fotograftaki piksel -> y derinligindeki dunya noktasi"""
    s = (D + y) / D
    return Vector(((px - 704) / 100 * s, y, H + ((722 - py) / 100 - H) * s))


def G(px, py):
    """piksel -> masa duzlemi (z=0)"""
    y = H * D / (H - (722 - py) / 100) - D
    return Vector(((px - 704) / 100 * (D + y) / D, y, 0.0))


def obj(name, me, loc=(0, 0, 0), m=None, rot=None, scale=None):
    o = bpy.data.objects.new(name, me)
    o.location = loc
    if rot:
        o.rotation_euler = rot
    if scale:
        o.scale = scale if isinstance(scale, (tuple, list, Vector)) else (scale,) * 3
    sc.collection.objects.link(o)
    if m and me and not me.materials:
        me.materials.append(m)
    return o


def mesh(name, verts, faces, m=None, smooth=True, uvs=None):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    if uvs:
        layer = me.uv_layers.new()
        for p in me.polygons:
            for li in p.loop_indices:
                layer.data[li].uv = uvs[me.loops[li].vertex_index]
    for p in me.polygons:
        p.use_smooth = smooth
    if m:
        me.materials.append(m)
    return me


# ---------------------------------------------------------------- materyaller
def mat(name, color, rough=0.5, metal=0.0, emit=0.0, spec=0.5, sss=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    b.inputs["Specular IOR Level"].default_value = spec
    b.inputs["Emission Color"].default_value = (*color, 1)
    b.inputs["Emission Strength"].default_value = emit
    if sss:
        b.inputs["Subsurface Weight"].default_value = 1.0
        b.inputs["Subsurface Scale"].default_value = sss
    return m


def noisy(m, c1, c2, scale=(1, 1, 1), nscale=4.0, bump=0.0, detail=6.0, lo=0.35, hi=0.65):
    """iki renk arasinda gurultu + kabartma"""
    nt = m.node_tree
    N, L = nt.nodes.new, nt.links.new
    b = nt.nodes["Principled BSDF"]
    tc, mp, no, rp = N("ShaderNodeTexCoord"), N("ShaderNodeMapping"), N("ShaderNodeTexNoise"), N("ShaderNodeValToRGB")
    mp.inputs["Scale"].default_value = scale
    no.inputs["Scale"].default_value = nscale
    no.inputs["Detail"].default_value = detail
    L(tc.outputs["Object"], mp.inputs["Vector"])
    L(mp.outputs["Vector"], no.inputs["Vector"])
    L(no.outputs["Fac"], rp.inputs["Fac"])
    e = rp.color_ramp.elements
    e[0].position, e[0].color = lo, (*c1, 1)
    e[1].position, e[1].color = hi, (*c2, 1)
    L(rp.outputs["Color"], b.inputs["Base Color"])
    if bump:
        bp = N("ShaderNodeBump")
        bp.inputs["Strength"].default_value = bump
        bp.inputs["Distance"].default_value = 0.05
        L(no.outputs["Fac"], bp.inputs["Height"])
        L(bp.outputs["Normal"], b.inputs["Normal"])
    return m


def cam_mat(name, tint, base=0.03, rim=0.75, power=3.0, rough=0.03, glow=None, gfac=0.0):
    """gurultusuz cam/sivi: saydam + kenarda artan yansima (+ istege bagli ic isima)"""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.clear()
    N, L = nt.nodes.new, nt.links.new
    out, tr, gl, mix = N("ShaderNodeOutputMaterial"), N("ShaderNodeBsdfTransparent"), N("ShaderNodeBsdfGlossy"), N("ShaderNodeMixShader")
    tr.inputs["Color"].default_value = (*tint, 1)
    gl.inputs["Roughness"].default_value = rough
    lw, pw, mr = N("ShaderNodeLayerWeight"), N("ShaderNodeMath"), N("ShaderNodeMapRange")
    lw.inputs["Blend"].default_value = 0.5
    pw.operation = "POWER"
    pw.inputs[1].default_value = power
    L(lw.outputs["Facing"], pw.inputs[0])
    mr.inputs["To Min"].default_value = base
    mr.inputs["To Max"].default_value = rim
    L(pw.outputs[0], mr.inputs["Value"])
    L(mr.outputs[0], mix.inputs["Fac"])
    arka = tr.outputs[0]
    if glow:
        em, mx = N("ShaderNodeEmission"), N("ShaderNodeMixShader")
        em.inputs["Strength"].default_value = 1.0
        geo, sp, rp = N("ShaderNodeNewGeometry"), N("ShaderNodeSeparateXYZ"), N("ShaderNodeMapRange")
        L(geo.outputs["Position"], sp.inputs[0])
        L(sp.outputs["Z"], rp.inputs["Value"])
        rp.inputs["From Max"].default_value = 5.0
        col = N("ShaderNodeMix")
        col.data_type = "RGBA"
        L(rp.outputs[0], col.inputs[0])
        col.inputs[6].default_value = (glow[0] * .55, glow[1] * .55, glow[2] * .55, 1)
        col.inputs[7].default_value = (*glow, 1)
        L(col.outputs[2], em.inputs["Color"])
        mx.inputs["Fac"].default_value = gfac
        L(tr.outputs[0], mx.inputs[1])
        L(em.outputs[0], mx.inputs[2])
        arka = mx.outputs[0]
    L(arka, mix.inputs[1])
    L(gl.outputs[0], mix.inputs[2])
    L(mix.outputs[0], out.inputs["Surface"])
    return m


# ---------------------------------------------------------------- yardimci sekiller
def lathe(name, prof, m, seg=96, wob=0.0):
    """prof: (r, z) listesi"""
    v, f = [], []
    for r, z in prof:
        for i in range(seg):
            a = 2 * math.pi * i / seg
            k = 1 + (wob * noise.noise(Vector((math.cos(a) * 2, math.sin(a) * 2, z * 2))) if wob else 0)
            v.append((math.cos(a) * r * k, math.sin(a) * r * k, z))
    for j in range(len(prof) - 1):
        for i in range(seg):
            a, b = j * seg + i, j * seg + (i + 1) % seg
            f.append((a, b, b + seg, a + seg))
    return mesh(name, v, f, m)


def ico(name, r, m, sub=3):
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=r)
    for fc in bm.faces:
        fc.smooth = True
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    if m:
        me.materials.append(m)
    return me


def kutu(name, x0, x1, y0, y1, z0, z1, m, bevel=0.04):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=(x1 - x0, y1 - y0, z1 - z0), verts=bm.verts)
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    me.materials.append(m)
    o = obj(name, me, ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2))
    if bevel:
        md = o.modifiers.new("b", "BEVEL")
        md.width, md.segments = bevel, 3
    return o


def ahududu_mesh(name, m):
    """birim yaricapli drupel kumesi"""
    bm = bmesh.new()
    n = 62
    for i in range(n):
        z = 1 - 2 * (i + .5) / n
        if z > 0.86:
            continue
        a = i * 2.39996
        rr = math.sqrt(1 - z * z)
        p = Vector((rr * math.cos(a) * .82, rr * math.sin(a) * .82, z * .92))
        bmesh.ops.create_icosphere(bm, subdivisions=2, radius=random.uniform(.22, .28), matrix=Matrix.Translation(p))
    bmesh.ops.create_icosphere(bm, subdivisions=3, radius=.72, matrix=Matrix.Diagonal((1, 1, 1.08, 1)))
    for fc in bm.faces:
        fc.smooth = True
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    me.materials.append(m)
    return me


def yaprak_mesh(name, m, kivrim=0.25, dis=0.07):
    """+x yonunde 1 birim uzunlukta yaprak"""
    v, f, n = [], [], 18
    for i in range(n + 1):
        t = i / n
        w = math.sin(math.pi * t ** .8) * .32 * (1 + dis * (1 if i % 2 else -1))
        zz = kivrim * t * t
        v += [(t, w, zz + w * .25), (t, 0, zz - .02), (t, -w, zz + w * .25)]
    for i in range(n):
        a = i * 3
        f += [(a, a + 3, a + 4, a + 1), (a + 1, a + 4, a + 5, a + 2)]
    return mesh(name, v, f, m)


def disk(name, r0, r1, y0, y1, a0, a1, m, n=24):
    """x-z duzleminde halka dilimi (kalinlik y)"""
    v, f = [], []
    for i in range(n + 1):
        a = a0 + (a1 - a0) * i / n
        c, s = math.cos(a), math.sin(a)
        v += [(r0 * c, y0, r0 * s), (r1 * c, y0, r1 * s), (r1 * c, y1, r1 * s), (r0 * c, y1, r0 * s)]
    for i in range(n):
        a = i * 4
        for k in range(4):
            f.append((a + k, a + (k + 1) % 4, a + 4 + (k + 1) % 4, a + 4 + k))
    f += [(0, 1, 2, 3), (n * 4 + 3, n * 4 + 2, n * 4 + 1, n * 4)]
    return mesh(name, v, f, m, smooth=False)


# ---------------------------------------------------------------- icecek malzemeleri
m_berry = noisy(mat("berry", (.5, .01, .035), .22, sss=.05, emit=.04), (.28, .002, .015), (.62, .012, .05), nscale=2.5)
m_rind = noisy(mat("rind", (.9, .62, .02), .35, emit=.06), (.82, .52, .008), (.95, .70, .03), nscale=18, bump=.4)
m_pith = mat("pith", (.92, .85, .60), .5, emit=.08)
m_pulp = noisy(mat("pulp", (.9, .78, .10), .12, sss=.08, emit=.12), (.82, .68, .04), (.96, .90, .32),
               scale=(1, 1, 1), nscale=14, bump=.5)
m_leaf = noisy(mat("mint", (.07, .24, .02), .45, emit=.05), (.045, .16, .012), (.18, .40, .04), nscale=7, bump=.6)

def isikli(m, renk, guc):
    c = m.copy()
    b = c.node_tree.nodes["Principled BSDF"]
    b.inputs["Emission Color"].default_value = (*renk, 1)
    b.inputs["Emission Strength"].default_value = guc
    return c


LIMON = (m_rind, m_pith, m_pulp)
# yesil kanal yuksek: sivinin kirmizi suzgecini dengeler
LIMON_SIVIDA = (isikli(m_rind, (.8, 3.4, 0), .75), isikli(m_pith, (.8, 4.2, 1.0), .8), isikli(m_pulp, (.75, 3.8, .08), .6))
berry = ahududu_mesh("ahududu", m_berry)
yaprak = yaprak_mesh("yaprak", m_leaf)


def dilim(name, merkez, R, kal, a0=0.0, a1=2 * math.pi, dil=9, rot=(0, 0, 0), m=None):
    m_rind, m_pith, m_pulp = m or LIMON
    kok = obj(name, None, merkez, rot=rot)
    parcalar = [disk(name + "k", R * .90, R, -kal, kal, a0, a1, m_rind, 48),
                disk(name + "p", R * .80, R * .90, -kal * .96, kal * .96, a0, a1, m_pith, 48),
                disk(name + "m", 0.001, R * .81, -kal * .6, kal * .6, a0, a1, m_pith, 48)]
    adim = (a1 - a0) / dil
    for i in range(dil):
        parcalar.append(disk(f"{name}d{i}", R * .09, R * .77, -kal * .92, kal * .92,
                             a0 + adim * i + .045, a0 + adim * (i + 1) - .045, m_pulp, 8))
    for me in parcalar:
        obj(me.name, me).parent = kok
    return kok


# ---------------------------------------------------------------- sise
Z0 = 0.06
PROFIL_PX = [(55, 722), (80, 721), (92, 716), (97, 705), (99.5, 680), (97, 640), (96, 560), (97, 470), (101, 395),
             (102, 360), (98, 320), (87, 272), (73, 232), (63, 205), (53, 172), (45, 140), (42, 122), (42, 106),
             (47, 101), (47, 96), (41, 90), (40, 80), (46, 74), (46, 67)]
profil = [(r / 100, (722 - py) / 100 + Z0) for r, py in PROFIL_PX]


def yaricap(z):
    for (r0, z0), (r1, z1) in zip(profil, profil[1:]):
        if z0 <= z <= z1 and z1 > z0:
            return r0 + (r1 - r0) * (z - z0) / (z1 - z0)
    return 0.9


m_cam = cam_mat("cam", (.97, .99, .985), base=.025, rim=.8, power=3.2)
obj("sise", lathe("sise", [(0.001, Z0 + .02)] + profil, m_cam, wob=.006))
obj("sise_ic", lathe("sise_ic", [(r - .05, z) for r, z in profil if z < 6.3],
                     cam_mat("cam_ic", (.99, .995, .99), base=.008, rim=.35, power=4)))
for rr, z, k in ((.47, 6.55, .03), (.455, 1.28 + 5.22, .02), (.78, Z0 + .09, .035)):
    tor = lathe("halka", [(rr + k * math.cos(a), z + k * math.sin(a)) for a in [i * math.pi / 6 for i in range(13)]], m_cam)
    obj("halka", tor)

SEVIYE = (722 - 218) / 100 + Z0
sivi = [(0.001, Z0 + .13), (.7, Z0 + .12)] + [(r - .075, z) for r, z in profil if Z0 + .15 < z < SEVIYE]
sivi += [(yaricap(SEVIYE) - .075, SEVIYE)]
obj("sivi", lathe("sivi", sivi, cam_mat("sivi", (.96, .20, .27), base=.0, rim=.25, power=5,
                                          glow=(.80, .008, .06), gfac=.22)))
obj("yuzey", lathe("yuzey", [(yaricap(SEVIYE) - .077, SEVIYE), (0.001, SEVIYE - .015)],
                   cam_mat("yuzey", (.98, .55, .35), base=.12, rim=.6, power=2, glow=(.55, .09, .03), gfac=.3)))

# siseye meyveler
for i, (px, py, y, r) in enumerate([(749, 251, -.38, .31), (676, 287, -.60, .27), (684, 332, -.66, .31),
                                    (764, 318, -.52, .26), (655, 668, -.45, .28), (712, 690, -.55, .27),
                                    (766, 672, -.38, .26), (683, 642, .25, .27), (745, 640, .30, .25),
                                    (640, 695, .05, .24), (722, 240, .30, .24), (730, 660, -.1, .25)]):
    p = P(px, py, y)
    o = obj(f"b{i}", berry, p + Vector((0, 0, Z0)), rot=(random.uniform(-.9, .9), random.uniform(-.9, .9), random.uniform(0, 6)), scale=r)
    z = o.location.z
    for fr, dz in ((1, 0), (60, random.uniform(.015, .05)), (SON, random.uniform(-.02, .03))):
        o.location.z = z + dz
        o.keyframe_insert("location", frame=fr)
    o.keyframe_insert("rotation_euler", frame=1)
    o.rotation_euler.z += random.uniform(-.35, .35)
    o.keyframe_insert("rotation_euler", frame=SON)

dil = dilim("limon", P(688, 281, -.34) + Vector((0, 0, Z0)), .56, .075, rot=(math.radians(-8), math.radians(-18), math.radians(-18)), m=LIMON_SIVIDA)
for px, py, y, uz, ax, ay in [(712, 218, -.25, .55, 200, -35), (714, 216, -.2, .60, -20, -48), (712, 220, -.3, .50, 85, -80),
                              (716, 220, .05, .48, 150, -60), (710, 222, -.1, .44, 20, -15)]:
    obj("nane", yaprak, P(px, py, y) + Vector((0, 0, Z0)),
        rot=(math.radians(70), math.radians(ay), math.radians(ax if abs(ax) < 90 else ax)), scale=uz)

# kabarciklar (yukselir)
m_kab = cam_mat("kabarcik", (1, .85, .87), base=.12, rim=.95, power=1.5, rough=.1)
kab = ico("kab", 1, m_kab, 2)
for i in range(240):
    z = random.uniform(Z0 + .2, SEVIYE - .9)
    a = random.uniform(math.pi * .95, math.pi * 2.05)
    q = random.uniform(.55, .96)
    hiz = random.uniform(.15, .75)
    z1 = min(z + hiz, SEVIYE - .08)
    r0, r1 = (yaricap(z) - .1) * q, (yaricap(z1) - .1) * q
    o = obj("kb", kab, (r0 * math.cos(a), r0 * math.sin(a), z), scale=random.choice([.008, .012, .016, .016, .026]))
    o.keyframe_insert("location", frame=1)
    o.location = (r1 * math.cos(a), r1 * math.sin(a), z1)
    o.keyframe_insert("location", frame=SON)

# dis yuzeyde damlalar
m_damla = cam_mat("damla", (.97, .98, .98), base=.05, rim=.9, power=1.6, rough=.04)
damla = ico("damla", 1, m_damla, 2)
n = 0
while n < 1100:
    z = random.uniform(Z0 + .15, 6.1)
    a = random.uniform(math.pi * .9, math.pi * 2.1)
    if 1.0 < z - Z0 < 3.32 and abs(a - 1.5 * math.pi) < 1.17:
        continue
    r = yaricap(z)
    s = random.choice([.007, .009, .011, .011, .015, .020, .030] if z < 5.2 else [.006, .008, .011])
    o = obj("dm", damla, (r * math.cos(a), r * math.sin(a), z), scale=(s * .45, s, s * 1.25), rot=(0, 0, a))
    n += 1

# kapak
m_bakir = noisy(mat("bakir", (.55, .24, .12), .28, metal=1), (.40, .16, .08), (.66, .32, .17), nscale=9, bump=.15)
seg = 168
v, f = [], []
katlar = [(.30, 6.80 + Z0, 0), (.45, 6.79 + Z0, 0), (.485, 6.75 + Z0, 0), (.485, 6.68 + Z0, .25), (.505, 6.58 + Z0, 1), (.50, 6.55 + Z0, 1)]
for r, z, k in katlar:
    for i in range(seg):
        a = 2 * math.pi * i / seg
        rr = r * (1 + k * .045 * math.cos(a * 21))
        v.append((rr * math.cos(a), rr * math.sin(a), z))
for j in range(len(katlar) - 1):
    for i in range(seg):
        a, b = j * seg + i, j * seg + (i + 1) % seg
        f.append((a, a + seg, b + seg, b))
f.append(tuple(range(seg)))
obj("kapak", mesh("kapak", v, f, m_bakir))

# etiket
m_et = mat("etiket", (1, 1, 1), .72, spec=.25)
nt = m_et.node_tree
tx = nt.nodes.new("ShaderNodeTexImage")
tx.image = bpy.data.images.load(str(KLASOR / "etiket.png"), check_existing=True)
tx.image.reload()
tx.extension = "CLIP"
b = nt.nodes["Principled BSDF"]
nt.links.new(tx.outputs["Color"], b.inputs["Base Color"])
nt.links.new(tx.outputs["Alpha"], b.inputs["Alpha"])
nt.links.new(tx.outputs["Color"], b.inputs["Emission Color"])
b.inputs["Emission Strength"].default_value = .025
nu, nv, v, f, uv = 64, 48, [], [], []
for j in range(nv + 1):
    t = j / nv
    z = 1.0 + 2.28 * t + Z0
    r = yaricap(z) + .022
    yari = math.asin(min(.935 / 1.02, 1))
    for i in range(nu + 1):
        u = i / nu
        a = 1.5 * math.pi - yari + 2 * yari * u
        v.append((r * math.cos(a), r * math.sin(a), z))
        uv.append((u, t))
for j in range(nv):
    for i in range(nu):
        a = j * (nu + 1) + i
        f.append((a, a + 1, a + nu + 2, a + nu + 1))
obj("etiket", mesh("etiket", v, f, m_et, uvs=uv))

# ---------------------------------------------------------------- kase
m_seramik = noisy(mat("seramik", (.6, .52, .40), .4), (.24, .17, .11), (.66, .57, .45), nscale=11, lo=.30, hi=.45, bump=.1)
kc = G(944, 697)
kc.y += .55
kc.x = P(944, 650, kc.y).x
kase = [(.001, .07), (.62, .06), (.66, .10), (.98, .30), (1.18, .58), (1.27, .86), (1.29, .94), (1.25, .96),
        (1.20, .93), (1.10, .62), (.85, .38), (.001, .28)]
obj("kase", lathe("kase", kase, m_seramik, wob=.008), (kc.x, kc.y, 0))
obj("kase_agiz", lathe("agiz", [(1.292 + .014 * math.cos(a), .945 + .016 * math.sin(a)) for a in [i * math.pi / 6 for i in range(13)]],
                       mat("agiz", (.20, .09, .04), .4)), (kc.x, kc.y, 0))
for px, py, dy, r in [(866, 599, -.3, .31), (916, 604, -.65, .36), (930, 578, .15, .36), (977, 614, -.55, .31),
                      (900, 620, .3, .34), (955, 625, 0, .38), (880, 625, -.2, .3), (985, 630, .35, .3), (940, 635, -.45, .33)]:
    obj("kb_m", berry, P(px, py, kc.y + dy), rot=(random.uniform(-.7, .7), random.uniform(-.7, .7), random.uniform(0, 6)), scale=r)
dilim("dilim_kase", P(972, 612, kc.y - .1), .92, .21, a0=math.radians(-4), a1=math.radians(78), dil=3,
      rot=(math.radians(-6), math.radians(4), math.radians(-14)))

# ---------------------------------------------------------------- masa ve ortu
y = -6.0
i = 0
while y < 15.8:
    w = random.uniform(2.2, 3.4)
    t = random.uniform(.88, 1.06)
    m = noisy(mat(f"tahta{i}", (.6, .55, .48), .65), (.43 * t, .37 * t, .29 * t), (.70 * t, .66 * t, .58 * t),
              scale=(.22, 3.2, 3.0), nscale=1.4, bump=.55, detail=10, lo=.36, hi=.60)
    kutu(f"tahta{i}", -17 + random.uniform(-1, 1), 18, y, min(y + w - .07, 16), -.6, -.012 - random.uniform(0, .012), m, .05)
    y += w
    i += 1
kutu("masa_alt", -17, 18, -6, 16, -.9, -.55, mat("alt", (.16, .12, .09), .8), 0)

m_bez = noisy(mat("bez", (.62, .55, .45), .95, spec=.15), (.50, .44, .35), (.68, .62, .52), nscale=22, bump=.35, detail=3, lo=.4, hi=.6)
ust = [(425, 717), (500, 705), (560, 692), (700, 684), (860, 690), (960, 682), (1080, 673), (1240, 668), (1520, 671)]
alt = [(425, 719), (500, 742), (600, 775), (700, 800), (900, 815), (1520, 815)]


def ara(pl, x):
    for (a, b), (c, d) in zip(pl, pl[1:]):
        if a <= x <= c:
            return b + (d - b) * (x - a) / (c - a)
    return pl[-1][1]


def ortu(name, dz, ust_f, alt_f, x0, x1, seed):
    nx, ny, v, f = 150, 50, [], []
    for j in range(ny + 1):
        t = j / ny
        for i in range(nx + 1):
            px = x0 + (x1 - x0) * i / nx
            p = G(px, ust_f(px) * (1 - t) + alt_f(px) * t)
            n1 = noise.noise(Vector((p.x * .75 + seed, p.y * .35, 0)))
            n2 = noise.noise(Vector((p.x * 2.4, p.y * 1.1 + seed, 3)))
            near = min(math.hypot(p.x, p.y) / 1.5, math.hypot(p.x - kc.x, p.y - kc.y) / 1.6, 1) ** 3
            p.z = dz + near * (max(n1, 0) * .16 + abs(n2) * .035)
            v.append(p)
    for j in range(ny):
        for i in range(nx):
            a = j * (nx + 1) + i
            f.append((a, a + nx + 1, a + nx + 2, a + 1))
    o = obj(name, mesh(name, v, f, m_bez))
    md = o.modifiers.new("s", "SOLIDIFY")
    md.thickness, md.offset = .025, 0
    return o


ortu("ortu", .035, lambda x: ara(ust, x), lambda x: ara(alt, x), 425, 1520, 2.0)
ortu("ortu_kat", .075, lambda x: 735 - (x - 900) * .085, lambda x: 750 + (x - 900) * .10, 900, 1520, 7.0)

# ---------------------------------------------------------------- arka plan
WY = 34.0
m_tugla = mat("tugla", (.5, .35, .28), .9)
nt = m_tugla.node_tree
N, L = nt.nodes.new, nt.links.new
tc, mp, br = N("ShaderNodeTexCoord"), N("ShaderNodeMapping"), N("ShaderNodeTexBrick")
mp.vector_type = "TEXTURE"
mp.inputs["Rotation"].default_value = (math.radians(90), 0, 0)
L(tc.outputs["Object"], mp.inputs["Vector"])
L(mp.outputs["Vector"], br.inputs["Vector"])
br.inputs["Color1"].default_value = (.30, .105, .055, 1)
br.inputs["Color2"].default_value = (.52, .35, .24, 1)
br.inputs["Mortar"].default_value = (.66, .60, .52, 1)
br.inputs["Scale"].default_value = 1.0
br.inputs["Mortar Size"].default_value = .15
br.inputs["Mortar Smooth"].default_value = .6
br.inputs["Brick Width"].default_value = 1.75
br.inputs["Row Height"].default_value = .72
no, rp, mx = N("ShaderNodeTexNoise"), N("ShaderNodeValToRGB"), N("ShaderNodeMix")
mx.data_type = "RGBA"
no.inputs["Scale"].default_value = .22
no.inputs["Detail"].default_value = 8
L(tc.outputs["Object"], no.inputs["Vector"])
L(no.outputs["Fac"], rp.inputs["Fac"])
rp.color_ramp.elements[0].position, rp.color_ramp.elements[1].position = .40, .60
L(rp.outputs["Color"], mx.inputs[0])
L(br.outputs["Color"], mx.inputs[6])
mx.inputs[7].default_value = (.70, .65, .57, 1)  # dokulmus beyaz boya
L(mx.outputs[2], nt.nodes["Principled BSDF"].inputs["Base Color"])
obj("duvar", mesh("duvar", [(-10.5, WY, -14), (34, WY, -14), (34, WY, 32), (-10.5, WY, 32)], [(0, 1, 2, 3)], m_tugla, False))

m_tas = noisy(mat("tas", (.25, .22, .19), .8), (.13, .11, .09), (.42, .38, .32), nscale=1.3, bump=.4)
m_boya = noisy(mat("boya", (.72, .68, .60), .75), (.40, .35, .28), (.80, .76, .68), nscale=1.1, lo=.30, hi=.52)
CY = 24.0
a, b = P(368, 397, CY), P(1580, 450, CY)
kutu("tezgah", a.x, b.x, CY - .6, WY, b.z, a.z, m_tas, .25)
c, d = P(410, 450, CY), P(1580, 740, CY)
kutu("dolap", c.x, d.x, CY + .4, WY, -3, c.z + .05, m_boya, .1)
for x0, x1, y0, y1 in [(430, 720, 478, 585), (750, 1000, 478, 585), (1030, 1250, 478, 585), (1275, 1560, 478, 585)]:
    a, b = P(x0, y0, CY + .35), P(x1, y1, CY + .35)
    kutu("cekmece", a.x, b.x, CY + .3, CY + .5, b.z, a.z, m_boya, .12)
obj("kulp", ico("kulp", .5, mat("demir", (.07, .055, .045), .5, metal=.6)), P(840, 530, CY + .1), scale=(1.5, .5, .9))

m_cinko = noisy(mat("cinko", (.3, .31, .31), .45, metal=.5), (.17, .19, .19), (.45, .46, .45), nscale=2)
m_saksi = noisy(mat("saksi", (.65, .62, .55), .7), (.45, .41, .34), (.75, .72, .65), nscale=2)
m_ot = [mat(f"ot{i}", c, .6) for i, c in enumerate([(.04, .11, .025), (.09, .20, .045), (.16, .27, .08)])]
otlar = [yaprak_mesh(f"ot{i}", m, .4, 0) for i, m in enumerate(m_ot)]


def saksi(px, top, bot, w, m, yy=CY + 1.2):
    alt_p, ust_p = P(px, bot, yy), P(px, top, yy)
    s = (D + yy) / D
    r, h = w / 200 * s, ust_p.z - alt_p.z
    obj("saksi", lathe("saksi", [(.001, 0), (r * .78, 0), (r, h), (r * 1.07, h + .08), (r * .95, h + .1), (.001, h - .1)], m, 40), alt_p)


saksi(1125, 280, 396, 118, m_cinko)
saksi(1312, 262, 372, 112, m_saksi)
saksi(1212, 332, 396, 74, m_saksi, CY + .2)
for px, py, rx, rz, n in [(1125, 218, 88, 78, 520), (1325, 180, 70, 90, 460)]:
    merkez = P(px, py, CY + 1.2)
    for i in range(n):
        while True:
            q = Vector((random.uniform(-1, 1), random.uniform(-1, 1), random.uniform(-1, 1)))
            if q.length <= 1:
                break
        p = merkez + Vector((q.x * rx / 100 * 1.85, q.y * 1.2, q.z * rz / 100 * 1.85))
        obj("ot", random.choice(otlar), p, rot=(random.uniform(-1, 1), random.uniform(-1.5, .6), random.uniform(0, 6.3)),
            scale=random.uniform(.35, .75))
a, b = P(1190, 372, CY - .2), P(1372, 396, CY - .2)
kutu("kesme", a.x, b.x, CY - .4, CY + .6, b.z, a.z, mat("ahsap", (.42, .24, .10), .55), .15)
p = P(525, 398, CY + .4)
obj("siseki", lathe("siseki", [(.001, 0), (.42, .02), (.42, 2.0), (.16, 2.5), (.16, 3.0), (.001, 3.02)],
                    cam_mat("amber", (.75, .55, .30), base=.06), 32), p)

# pencere: isikli perde + dikme
m_perde = bpy.data.materials.new("perde")
m_perde.use_nodes = True
nt = m_perde.node_tree
nt.nodes.clear()
N, L = nt.nodes.new, nt.links.new
out, em, tc, mp, no, rp = (N(t) for t in ("ShaderNodeOutputMaterial", "ShaderNodeEmission", "ShaderNodeTexCoord",
                                         "ShaderNodeMapping", "ShaderNodeTexNoise", "ShaderNodeValToRGB"))
mp.inputs["Scale"].default_value = (1.3, 1, .04)
no.inputs["Scale"].default_value = 1.0
L(tc.outputs["Object"], mp.inputs["Vector"])
L(mp.outputs["Vector"], no.inputs["Vector"])
L(no.outputs["Fac"], rp.inputs["Fac"])
e = rp.color_ramp.elements
e[0].position, e[0].color = .35, (.52, .49, .43, 1)
e[1].position, e[1].color = .66, (1.25, 1.20, 1.08, 1)
L(rp.outputs["Color"], em.inputs["Color"])
L(em.outputs[0], out.inputs["Surface"])
a = P(352, 400, 26)
obj("perde", mesh("perde", [(-34, 26, -12), (a.x, 26, -12), (a.x, 26, 30), (-34, 26, 30)], [(0, 1, 2, 3)], m_perde, False))
a, b = P(344, 400, 23), P(412, 400, 23)
kutu("dikme", a.x, b.x, 23, 24.5, -10, 26, m_boya, .2)

# ---------------------------------------------------------------- isik, kamera, ayar
w = bpy.data.worlds.new("oda")
w.use_nodes = True
bg = w.node_tree.nodes["Background"]
bg.inputs["Color"].default_value = (.82, .78, .72, 1)
bg.inputs["Strength"].default_value = .50
sc.world = w


def isik(name, tip, loc, hedef, enerji, renk=(1, 1, 1), boy=1.0, boy_y=None):
    l = bpy.data.lights.new(name, tip)
    l.energy, l.color = enerji, renk
    if tip == "SUN":
        l.angle = math.radians(boy)
    else:
        l.shape, l.size, l.size_y = "RECTANGLE", boy, boy_y or boy
    o = obj(name, l, loc, rot=(Vector(hedef) - Vector(loc)).to_track_quat("-Z", "Y").to_euler())
    o.visible_camera = False
    return o


isik("gunes", "SUN", (-10, -2, 9), (0, 3, 0), 3.0, (1, .90, .76), 4)
isik("dolgu", "AREA", (4, -14, 8), (0, 0, 3), 380, (.96, .97, 1), 8)
serit = isik("serit", "AREA", (-6, -5, 4), (0, 0, 3.4), 170, (1, .96, .9), .5, 8)
for fr, loc in ((1, (-7.5, -3.0, 4)), (SON, (-4.0, -7.0, 4))):
    serit.location = loc
    serit.rotation_euler = (Vector((0, 0, 3.4)) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    serit.keyframe_insert("location", frame=fr)
    serit.keyframe_insert("rotation_euler", frame=fr)
isik("kenar", "AREA", (5.5, 3.5, 6), (0, 0, 3), 260, (1, .88, .72), 1.2, 6)
isik("arka", "AREA", (-8, 14, 14), (4, 28, 2), 1500, (1, .93, .82), 6)

cam = bpy.data.cameras.new("kam")
cam.lens, cam.sensor_width = 70, 36
cam.shift_y = -0.037
cam.dof.use_dof = True
odak = obj("odak", None, (0, -1.0, 2.8))
cam.dof.focus_object = odak
cam.dof.aperture_fstop = 0.19
c = obj("kamera", cam)
sc.camera = c
# yavas yaklasma + hafif yay; son kare referans kadraj
for i in range(0, SON):
    t = i / (SON - 1)
    e = 1 - (1 - t) ** 2.2
    x = -3.4 * (1 - e)
    uz = D * (1 + .16 * (1 - e))
    c.location = (x, -uz, H + .55 * (1 - e))
    c.rotation_euler = (math.radians(90) - math.atan(.55 * (1 - e) / uz), 0, math.atan(x / uz))
    c.keyframe_insert("location", frame=i + 1)
    c.keyframe_insert("rotation_euler", frame=i + 1)

sc.frame_start, sc.frame_end = 1, SON
sc.render.fps = FPS
sc.render.resolution_x, sc.render.resolution_y = 1920, 1048
sc.render.engine = "CYCLES"
cy = sc.cycles
cy.device = "GPU"
cy.samples = 64
cy.use_adaptive_sampling, cy.adaptive_threshold = True, 0.02
cy.use_denoising = True
cy.denoiser = "OPENIMAGEDENOISE"
cy.transparent_max_bounces = 48
cy.max_bounces = 6
cy.sample_clamp_indirect = 4
sc.render.use_persistent_data = True
sc.view_settings.view_transform = "Standard"
sc.view_settings.exposure = -0.12
sc.render.image_settings.file_format = "PNG"
sc.render.filepath = str(KLASOR / "kare" / "k_")
bpy.data.libraries.write(str(KLASOR / "limonad.blend"), {sc}, fake_user=False)
result = {"objeler": len(sc.collection.objects)}
