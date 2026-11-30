"""Ahmet Usta: cizimi katmanlarla derinlikte canlandiran 10 sn sahne (Blender 5.1, Eevee).
Konumlar resim pikseli olarak yazilir; her katman y derinligine, referans kadraji bozmayacak sekilde yerlesir."""
import bpy, math, random, json
from pathlib import Path
from math import sin, cos, pi, radians, exp

KLASOR = Path(globals().get("KLASOR") or Path(__file__).parent)
K = KLASOR / "katman"
META = json.loads((K / "meta.json").read_text())
D, FPS, SON = 27.4, 24, 240
random.seed(8)

eski = bpy.data.scenes.get("Sef")
if eski:
    for o in list(eski.collection.all_objects):
        bpy.data.objects.remove(o)
    bpy.data.scenes.remove(eski)
    bpy.data.orphans_purge(do_recursive=True)
sc = bpy.data.scenes.new("Sef")
if bpy.context.window:
    bpy.context.window.scene = sc


def sm(a, b, x):
    t = min(max((x - a) / (b - a), 0), 1)
    return t * t * (3 - 2 * t)


def egri(t, anahtar):
    """(zaman, deger) listesi arasinda yumusak gecis"""
    if t <= anahtar[0][0]:
        return anahtar[0][1]
    for (t0, v0), (t1, v1) in zip(anahtar, anahtar[1:]):
        if t <= t1:
            return v0 + (v1 - v0) * sm(t0, t1, t)
    return anahtar[-1][1]


def don(x, y, px, py, a):
    c, s = cos(a), sin(a)
    return px + (x - px) * c - (y - py) * s, py + (x - px) * s + (y - py) * c


# ---------------------------------------------------------------- malzeme ve katman
def resim(ad):
    im = bpy.data.images.load(str(K / f"{ad}.png"), check_existing=True)
    im.reload()
    return im


def malzeme(ad, ekle=False):
    m = bpy.data.materials.new(("e_" if ekle else "") + ad)
    m.use_nodes = True
    m.surface_render_method = "BLENDED"
    m.use_backface_culling = False
    nt = m.node_tree
    nt.nodes.clear()
    N, L = nt.nodes.new, nt.links.new
    out, tx, em, tr = N("ShaderNodeOutputMaterial"), N("ShaderNodeTexImage"), N("ShaderNodeEmission"), N("ShaderNodeBsdfTransparent")
    tx.image = resim(ad)
    tx.extension = "CLIP"
    alfa = N("ShaderNodeAttribute")
    alfa.attribute_type, alfa.attribute_name = "OBJECT", "alfa"
    carp = N("ShaderNodeMath")
    carp.operation = "MULTIPLY"
    L(tx.outputs["Alpha"], carp.inputs[0])
    L(alfa.outputs["Fac"], carp.inputs[1])
    L(tx.outputs["Color"], em.inputs["Color"])
    if ekle:  # isik: toplamali karisim
        son = N("ShaderNodeAddShader")
        L(carp.outputs[0], em.inputs["Strength"])
        L(tr.outputs[0], son.inputs[0])
        L(em.outputs[0], son.inputs[1])
    else:
        son = N("ShaderNodeMixShader")
        L(carp.outputs[0], son.inputs["Fac"])
        L(tr.outputs[0], son.inputs[1])
        L(em.outputs[0], son.inputs[2])
    L(son.outputs[0], out.inputs["Surface"])
    return m


MAT = {}


def izgara(ad, nx, ny, m, y):
    v, uv, f = [], [], []
    for j in range(ny + 1):
        for i in range(nx + 1):
            uv.append((i / nx, 1 - j / ny))
            v.append((i, 0, -j))
    for j in range(ny):
        for i in range(nx):
            a = j * (nx + 1) + i
            f.append((a, a + nx + 1, a + nx + 2, a + 1))
    me = bpy.data.meshes.new(ad)
    me.from_pydata(v, [], f)
    lay = me.uv_layers.new()
    for p in me.polygons:
        for li in p.loop_indices:
            lay.data[li].uv = uv[me.loops[li].vertex_index]
    me.materials.append(m)
    o = bpy.data.objects.new(ad, me)
    o.location = (0, y, 0)
    o["alfa"] = 1.0
    sc.collection.objects.link(o)
    return o


def yaz(o, noktalar, y):
    s = (D + y) / D
    duz = []
    for px, py in noktalar:
        duz += [(px - 704) / 100 * s, 0.0, (384 - py) / 100 * s]
    o.data.vertices.foreach_set("co", duz)
    o.data.update()


KATMAN = []


def katman(ad, y, sekil=None, hucre=14):
    x0, y0, x1, y1 = META[ad]
    nx, ny = max(1, int((x1 - x0) / hucre)) if sekil else 1, max(1, int((y1 - y0) / hucre)) if sekil else 1
    o = izgara(ad, nx, ny, malzeme(ad), y)
    taban = [(x0 + (x1 - x0) * i / nx, y0 + (y1 - y0) * j / ny) for j in range(ny + 1) for i in range(nx + 1)]
    yaz(o, taban, y)
    if sekil:
        KATMAN.append((o, y, taban, sekil))
    return o


# ---------------------------------------------------------------- hareketler (piksel, saniye)
def firlat(t):
    """tava savurma: (dikey kayma, aci)"""
    dy = egri(t, [(0, 0), (2.9, 0), (3.45, 22), (3.75, -30), (4.25, -18), (5.2, 4), (5.75, 20), (6.05, -8), (6.5, 0)])
    a = egri(t, [(0, 0), (2.9, 0), (3.45, -4), (3.75, 9), (4.3, 5), (5.2, -1), (5.75, -4), (6.05, 3), (6.5, 0)])
    calkala = (1 - sm(9.0, 9.8, t))
    dy += 6 * sin(2 * pi * 1.6 * t) * calkala * (1 - sm(2.7, 3.0, t) + sm(6.5, 7.0, t))
    a += 2.2 * sin(2 * pi * 1.6 * t + 1.2) * calkala
    return dy, radians(a)


def beden(x, y, t):
    """tum sefin ortak nefes ve ziplamasi"""
    nefes = 1 + .008 * sin(2 * pi * .9 * t) * (1 - sm(9.4, 10, t))
    zip_ = egri(t, [(0, 0), (3.0, 0), (3.45, 9), (3.8, -11), (4.4, 2), (5.0, 0)])
    gul = 2.4 * abs(sin(2 * pi * 3.2 * t)) * sm(6.9, 7.3, t) * (1 - sm(8.8, 9.3, t))
    k = min(max((720 - y) / 300, 0), 1)
    return 760 + (x - 760) * (1 + (nefes - 1) * .5 * k), 720 + (y - 720) * nefes + (zip_ - gul) * k


def s_govde(x, y, t):
    return beden(x, y, t)


def s_bas(x, y, t):
    son = 1 - sm(9.2, 9.9, t)
    a = radians(egri(t, [(0, -1), (2.4, 1.5), (3.4, 3), (3.9, -7), (5.4, -5), (6.4, 0), (7.4, 5.5), (8.3, 4), (9.0, -2), (9.8, 0)])
                + 1.2 * sin(2 * pi * .75 * t) * son)
    return beden(*don(x, y, 782, 298, a), t)


def s_kol(x, y, t):
    son = 1 - sm(9.3, 9.9, t)
    a = egri(t, [(0, 0), (2.8, 3), (3.4, 10), (3.9, -15), (5.0, -8), (6.2, 0), (7.2, -6), (9.2, 0)])
    a += 3.5 * sin(2 * pi * .8 * t) * son + 9 * sin(2 * pi * 2.4 * t) * sm(7.5, 7.8, t) * (1 - sm(8.8, 9.2, t))
    w = sm(0, 70, math.hypot(x - 1003, y - 462))  # mansette kopmasin
    return beden(*don(x, y, 1003, 462, radians(a) * (.35 + .65 * w)), t)


def s_tava(x, y, t):
    dy, a = firlat(t)
    # alev dalgasi (el sabit kalir)
    w = sm(0, 220, 540 - y) * sm(0, 80, 480 - x)
    alev = egri(t, [(0, 0), (3.4, 0), (3.8, 1), (4.6, .5), (5.4, 0)])
    x += w * (7 * sin(y * .055 + t * 13) + 3 * sin(y * .13 + t * 23))
    y += w * 5 * sin(x * .07 + t * 11) - w * alev * (540 - y) * .22
    uzak = sm(15, 150, math.hypot(x - 535, y - 392))
    x, y = don(x, y, 535, 392, a * uzak)
    return beden(x, y + dy * uzak, t)


def s_asci(x, y, t):
    k = sm(0, 120, 545 - y)
    x2, y2 = don(x, y, 1170, 545, radians(3.2 * sin(2 * pi * .55 * t)) * k)
    return x2 + 5 * sin(2 * pi * .55 * t + .8) * k, y2


def sallan(i, px, py):
    def f(x, y, t):
        darbe = exp(-1.1 * (t - 3.8)) * sm(3.7, 4.0, t) * 3.5
        a = radians((1.3 + .25 * i) * sin(2 * pi * (.55 + .07 * i) * t + i * 1.7) * (1 + darbe) * (1 - sm(9.3, 10, t) * .7))
        return don(x, y, px, py, a * sm(0, 25, y - py))
    return f


katman("arka", 6.0)
katman("asci", 3.0, s_asci)
for i, (px, py) in enumerate([(88, -4), (215, 12), (300, 45), (390, 75), (466, 100)]):
    katman(f"as{i}", 2.4 - i * .01, sallan(i, px, py))
katman("govde", 0.0, s_govde)
bas = katman("bas", -.03, s_bas)
bas_k = katman("bas_kirp", -.031, s_bas)
katman("kol", -.05, s_kol)
katman("tava", -.07, s_tava, 9)
katman("on", -.08, lambda x, y, t: (x, y), 80)

# ---------------------------------------------------------------- spriteler
SPRITE = []


def sprite(ad, y, fn, ekle=False):
    """fn(t) -> None ya da (cx, cy, genislik, yukseklik, aci, alfa)"""
    anahtar = (ad, ekle)
    if anahtar not in MAT:
        MAT[anahtar] = malzeme(ad, ekle)
    o = izgara(ad, 1, 1, MAT[anahtar], y)
    SPRITE.append((o, y, fn))


def isik_fn(cx, cy, w, h, guc):
    return lambda t: (cx, cy, w, h, 0, guc(t))


def titre(t, s):
    return .5 + .25 * sin(t * 17 + s) + .15 * sin(t * 31 + s * 3) + .1 * sin(t * 7 + s)


def patlama(t):
    return egri(t, [(0, 0), (3.45, 0), (3.75, 1), (4.5, .65), (5.4, 0), (5.9, 0), (6.1, .3), (6.8, 0)])


sprite("isik", 5.9, isik_fn(1325, 415, 270, 220, lambda t: .10 + .28 * titre(t, 1)), True)
sprite("isik", 5.8, isik_fn(648, 168, 230, 190, lambda t: .13 + .05 * titre(t * .4, 4)), True)
sprite("isik", 5.8, isik_fn(962, 108, 200, 170, lambda t: .12 + .05 * titre(t * .4, 9)), True)
sprite("isik", -1.3, isik_fn(380, 480, 520, 480, lambda t: .07 + .09 * titre(t, 2) + .34 * patlama(t)), True)
sprite("isik", -1.31, isik_fn(560, 380, 900, 760, lambda t: .22 * patlama(t) * (.8 + .4 * titre(t, 6))), True)

# buhar
for i in range(26):
    bx, by, gen, guc = random.choice([(445, 360, 120, .30), (300, 330, 140, .22), (1055, 590, 60, .35), (230, 470, 50, .30), (480, 300, 100, .2)])
    faz, om = random.random(), random.uniform(2.0, 3.2)

    def fn(t, bx=bx, by=by, gen=gen, guc=guc, faz=faz, om=om, i=i):
        u = (t / om + faz) % 1
        s = gen * (.4 + .9 * u)
        return (bx + 24 * sin(u * 5 + i), by - 150 * u * gen / 110, s, s, u * 1.5 + i, guc * sin(pi * u))
    sprite(f"buhar{i % 2}", -.02 - i * .0002 if bx < 600 else 2.0 - i * .001, fn)


def alev_ekle(t0, omur, x, y, yuk, boy, kayma, i):
    faz = random.uniform(0, 6)

    def fn(t):
        u = (t - t0) / omur
        if not 0 < u < 1:
            return None
        b = boy * sin(pi * min(u * .8 + .12, 1))
        return (x + kayma * u + 9 * sin(u * 8 + faz), y - yuk * u, b * (1 + .12 * sin(t * 25 + faz)), b * 1.7,
                radians(kayma * .12 + 9 * sin(t * 13 + faz)), min(1, (1 - u) * 1.8))
    sprite(f"alev{i % 3}", -.09 - random.random() * .005, fn)


t0 = 0.0
i = 0
while t0 < 9.4:  # surekli kucuk diller
    alev_ekle(t0, random.uniform(.35, .7), random.uniform(292, 440), random.uniform(495, 560), random.uniform(60, 170),
              random.uniform(16, 36), random.uniform(-35, 15), i)
    t0 += random.uniform(.06, .12)
    i += 1
for i in range(70):  # savurma patlamasi
    alev_ekle(3.5 + random.random() ** 1.4 * 1.25, random.uniform(.55, 1.05), random.gauss(365, 48), random.uniform(430, 545),
              random.uniform(150, 360), random.uniform(32, 92), random.uniform(-90, 50), i)


def yemek_ekle(t0, x, y, vx, vy, g, boy, i):
    don_hizi, a0 = random.uniform(-7, 7), random.uniform(0, 6)

    def fn(t):
        u = t - t0
        if u <= 0:
            return None
        py = y - vy * u + .5 * g * u * u
        if py > 548 and u > .2:
            return None
        return (x + vx * u, py, boy, boy * ORAN[i], a0 + don_hizi * u, min(1, u * 12))
    sprite(f"yemek{i}", -.10 - random.random() * .005, fn)


ORAN = [resim(f"yemek{i}").size[1] / resim(f"yemek{i}").size[0] for i in range(6)]
for n in range(46):  # buyuk savurma
    yemek_ekle(3.58 + random.random() * .22, random.uniform(330, 450), random.uniform(500, 540),
               random.gauss(10, 75), random.uniform(330, 640), 470, random.uniform(20, 44), n % 6)
for t0, adet, v in [(0.35, 5, 300), (1.3, 5, 320), (2.2, 4, 300), (6.05, 14, 360), (7.1, 4, 290), (8.2, 4, 300)]:
    for n in range(adet):
        yemek_ekle(t0 + random.random() * .15, random.uniform(340, 450), random.uniform(505, 535),
                   random.gauss(5, 45), random.uniform(.65, 1) * v, 620, random.uniform(16, 30), random.randrange(6))

for i in range(110):  # kivilcimlar
    t0 = random.uniform(0, 9.5) if i < 60 else 3.55 + random.random() * 1.2
    x, vx, vy, boy = random.uniform(300, 450), random.gauss(0, 60), random.uniform(120, 320 if i < 60 else 480), random.uniform(5, 13)

    def fn(t, t0=t0, x=x, vx=vx, vy=vy, boy=boy, i=i):
        u = (t - t0) / 1.2
        if not 0 < u < 1:
            return None
        return (x + vx * u + 18 * sin(u * 9 + i), 520 - vy * u * 1.2, boy, boy, 0, (1 - u) * (.7 + .3 * sin(t * 30 + i)))
    sprite("kivilcim", -.11 - i * .00005, fn, True)

# ter damlalari: bastan disari firlar
for i, (x, y) in enumerate([(710, 130), (688, 192), (902, 202), (902, 233)]):
    def fn(t, x=x, y=y, i=i):
        u = (t / 1.25 + i * .27 + .45) % 1
        dx, dy = x - 800, y - 235
        n = math.hypot(dx, dy)
        k = -8 + 34 * u
        px, py = beden(x + dx / n * k, y + dy / n * k + 14 * u * u, t)
        boy = 25 * (.75 + .35 * sin(pi * min(u * 1.4, 1)))
        return (px, py, boy * .6, boy, math.atan2(-dx, dy), min(1, u * 6, (1 - u) * 3.5))
    sprite("damla", -.12 - i * .001, fn)

# ---------------------------------------------------------------- kamera
kam = bpy.data.cameras.new("kam")
kam.sensor_width, kam.lens = 36, 36 * D / 14.08
c = bpy.data.objects.new("kamera", kam)
c.rotation_euler = (radians(90), 0, 0)
sc.collection.objects.link(c)
sc.camera = c
YOL = [(0.0, 440, 470, 1.85), (1.4, 450, 450, 1.72), (2.9, 540, 420, 1.45), (3.5, 540, 440, 1.50), (4.3, 560, 320, 1.16),
       (5.4, 620, 340, 1.14), (6.4, 720, 330, 1.28), (7.5, 800, 245, 1.90), (8.45, 815, 240, 2.02), (9.55, 704, 384, 1.025), (10.0, 704, 384, 1.02)]


def kamera(t):
    cx, cy, z = (egri(t, [(a[0], a[k]) for a in YOL]) for k in (1, 2, 3))
    # duraklarda tamamen durmasin: komsu anahtarlarin dogrusal karisimi
    for (a, b) in zip(YOL, YOL[1:]):
        if a[0] <= t <= b[0]:
            u = (t - a[0]) / (b[0] - a[0])
            cx = .7 * cx + .3 * (a[1] + (b[1] - a[1]) * u)
            cy = .7 * cy + .3 * (a[2] + (b[2] - a[2]) * u)
            z = .7 * z + .3 * (a[3] + (b[3] - a[3]) * u)
    sars = exp(-4 * (t - 3.72)) * sm(3.68, 3.74, t)
    cx = min(max(cx, 704 / z + 2), 1406 - 704 / z) + 9 * sars * sin(t * 71)
    cy = min(max(cy, 384 / z + 2), 766 - 384 / z) + 11 * sars * sin(t * 83 + 1)
    c.location = ((cx - 704) / 100, -D / z, (384 - cy) / 100)


def guncelle(scene, dg=None):
    if scene.name != "Sef":
        return
    t = (scene.frame_current - 1) / (SON - 1) * 10.0
    for o, y, taban, f in KATMAN:
        yaz(o, [f(px, py, t) for px, py in taban], y)
    kirp = any(a <= t < a + .14 for a in (1.7, 5.35, 7.85, 8.13))
    for o, gorunur in ((bas, not kirp), (bas_k, kirp)):
        o.hide_render = o.hide_viewport = not gorunur
    for o, y, fn in SPRITE:
        d = fn(t)
        o.hide_render = o.hide_viewport = d is None or d[5] <= .003
        if d:
            cx, cy, w, h, a, alfa = d
            yaz(o, [don(cx + dx * w / 2, cy + dy * h / 2, cx, cy, a) for dy in (-1, 1) for dx in (-1, 1)], y)
            o["alfa"] = float(alfa)
            o.update_tag()
    kamera(t)


for h in list(bpy.app.handlers.frame_change_pre):
    if h.__name__ == "guncelle":
        bpy.app.handlers.frame_change_pre.remove(h)
bpy.app.handlers.frame_change_pre.append(guncelle)

sc.frame_start, sc.frame_end = 1, SON
sc.render.fps = FPS
sc.render.resolution_x, sc.render.resolution_y = 1920, 1048
sc.render.engine = "BLENDER_EEVEE"
sc.eevee.taa_render_samples = 16
sc.view_settings.view_transform = "Standard"
sc.render.image_settings.file_format = "PNG"
sc.render.use_lock_interface = True
w = bpy.data.worlds.new("siyah")
sc.world = w
sc.frame_set(1)
guncelle(sc)
result = {"katman": len(KATMAN), "sprite": len(SPRITE)}
