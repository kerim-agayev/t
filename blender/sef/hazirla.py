"""resim.jpg -> katman/*.png (2x). uv run --with opencv-contrib-python-headless,numpy,pillow python hazirla.py"""
import math, json
from pathlib import Path
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFilter

K = Path(__file__).parent
OUT = K / "katman"
OUT.mkdir(exist_ok=True)
S = 2  # buyutme
src = cv2.imread(str(K / "resim.jpg"))
H0, W0 = src.shape[:2]
big = cv2.resize(src, (W0 * S, H0 * S), interpolation=cv2.INTER_LANCZOS4)
big = cv2.addWeighted(big, 1.35, cv2.GaussianBlur(big, (0, 0), 1.4), -.35, 0)
H, W = big.shape[:2]


def crop_pts(ox, oy, pts):
    """2x kirpma koordinati -> resim koordinati"""
    return [(ox + x / 2, oy + y / 2) for x, y in pts]


POLY = {
    "bas": crop_pts(450, 0, [(543, 140), (560, 110), (595, 92), (612, 62), (655, 36), (720, 40), (785, 68), (850, 70), (908, 98),
        (945, 165), (978, 215), (994, 295), (972, 345), (920, 364), (872, 358), (852, 395), (845, 425), (852, 448), (866, 490),
        (846, 535), (808, 550), (792, 575), (765, 605), (720, 635), (655, 657), (600, 655), (545, 630), (515, 590), (494, 535),
        (485, 478), (496, 436), (522, 398), (534, 370), (528, 335), (548, 316), (578, 298), (602, 262), (604, 232), (565, 198), (543, 160)]),
    "kol": crop_pts(880, 240, [(478, 62), (515, 8), (570, 0), (596, 38), (566, 94), (505, 130), (472, 158), (425, 222), (412, 246),
        (440, 244), (480, 228), (500, 242), (484, 268), (425, 298), (410, 335), (385, 370), (342, 390), (336, 418), (326, 455),
        (305, 482), (292, 500), (250, 470), (200, 405), (205, 360), (240, 320), (240, 278), (265, 232), (305, 195), (316, 170),
        (346, 176), (350, 222), (368, 228), (425, 142), (455, 108)]),
    "govde": [(484, 402), (486, 376), (505, 355), (545, 335), (600, 322), (655, 303), (690, 288), (720, 270), (760, 285), (800, 290),
        (835, 275), (860, 295), (892, 326), (932, 350), (958, 382), (975, 415), (1000, 428), (1020, 437), (1036, 452), (1034, 488),
        (1010, 518), (975, 528), (935, 520), (906, 498), (900, 540), (908, 565), (912, 610), (902, 645), (898, 705), (890, 740),
        (600, 740), (565, 690), (572, 625), (578, 600), (576, 560), (590, 540), (600, 510), (592, 470), (582, 430), (560, 418),
        (545, 428), (520, 425), (500, 420)],
    "asci": crop_pts(880, 240, [(528, 132), (535, 90), (562, 58), (612, 32), (690, 46), (705, 108), (678, 160), (702, 198), (714, 236),
        (700, 262), (668, 255), (695, 300), (725, 350), (775, 375), (845, 372), (858, 402), (835, 425), (772, 425), (750, 452),
        (685, 452), (645, 440), (648, 520), (662, 660), (662, 690), (450, 690), (445, 560), (424, 520), (448, 470), (452, 400),
        (475, 320), (515, 258), (572, 228), (578, 188), (540, 165)]),
    "tava": [(256, 545), (258, 470), (256, 400), (266, 330), (296, 296), (352, 282), (398, 296), (452, 335), (446, 385), (452, 440),
        (446, 482), (468, 480), (479, 455), (480, 430), (486, 405), (500, 400), (522, 420), (548, 412), (566, 406), (566, 430),
        (550, 466), (540, 486), (578, 495), (618, 515), (631, 545), (618, 578), (572, 628), (522, 658), (450, 671), (388, 662),
        (326, 632), (286, 592)],
    "tava_el": [(483, 408), (490, 392), (503, 378), (522, 368), (552, 372), (572, 398), (566, 420), (545, 440), (540, 475), (505, 490),
        (478, 478), (478, 440)],
    "on": [(0, 590), (60, 575), (150, 590), (240, 622), (285, 650), (360, 668), (450, 678), (575, 682), (750, 694), (880, 706),
        (925, 712), (950, 690), (990, 672), (1030, 656), (1085, 692), (1100, 660), (1135, 650), (1185, 668), (1215, 645),
        (1248, 600), (1262, 560), (1285, 530), (1335, 522), (1375, 545), (1408, 560), (1408, 768), (0, 768)],
    "as0": crop_pts(0, 0, [(150, 0), (200, 0), (203, 182), (262, 208), (297, 275), (293, 368), (245, 432), (150, 440), (82, 395),
        (58, 300), (76, 220), (160, 185)]),
    "as1": crop_pts(0, 0, [(398, 22), (446, 14), (442, 60), (452, 212), (522, 248), (562, 330), (553, 422), (502, 494), (410, 503),
        (338, 470), (303, 392), (312, 290), (368, 232), (420, 218), (404, 100)]),
    "as2": crop_pts(0, 0, [(584, 95), (616, 95), (611, 370), (662, 394), (699, 470), (693, 512), (650, 524), (598, 498), (567, 432),
        (574, 390), (594, 368)]),
    "as3": crop_pts(0, 0, [(760, 145), (798, 148), (788, 262), (778, 398), (822, 428), (833, 520), (792, 534), (742, 482),
        (738, 440), (760, 398), (768, 282), (756, 258)]),
    "as4": crop_pts(0, 0, [(908, 196), (942, 198), (946, 350), (938, 452), (978, 488), (978, 540), (940, 562), (897, 543),
        (882, 500), (898, 462), (922, 452), (915, 350)]),
}


def poly_mask(pts):
    m = np.zeros((H, W), np.uint8)
    cv2.fillPoly(m, [np.int32(np.array(pts) * S)], 255)
    return m


def kes(pts, d=7):
    """cokgeni murekkep cizgisine oturt (GrabCut), sadece kenar seridinde"""
    m = poly_mask(pts)
    ker = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (d * 2 + 1, d * 2 + 1))
    ic, dis = cv2.erode(m, ker), cv2.dilate(m, ker)
    x, y, w, h = cv2.boundingRect(dis)
    pad = 30
    x0, y0, x1, y1 = max(x - pad, 0), max(y - pad, 0), min(x + w + pad, W), min(y + h + pad, H)
    gc = np.full((y1 - y0, x1 - x0), cv2.GC_BGD, np.uint8)
    gc[dis[y0:y1, x0:x1] > 0] = cv2.GC_PR_BGD
    gc[m[y0:y1, x0:x1] > 0] = cv2.GC_PR_FGD
    gc[ic[y0:y1, x0:x1] > 0] = cv2.GC_FGD
    cv2.grabCut(big[y0:y1, x0:x1], gc, None, np.zeros((1, 65)), np.zeros((1, 65)), 4, cv2.GC_INIT_WITH_MASK)
    r = np.zeros((H, W), np.uint8)
    r[y0:y1, x0:x1] = np.where((gc == cv2.GC_FGD) | (gc == cv2.GC_PR_FGD), 255, 0)
    r = cv2.morphologyEx(r, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    return r


def yumusat(m, s=1.2):
    return cv2.GaussianBlur(m, (0, 0), s)


def kaydet(name, bgr, a, pad=0):
    ys, xs = np.nonzero(a > 2)
    x0, x1, y0, y1 = max(xs.min() - 4, 0), min(xs.max() + 5, W), max(ys.min() - 4, 0), min(ys.max() + 5, H)
    rgba = np.dstack([bgr[y0:y1, x0:x1], a[y0:y1, x0:x1]])
    # saydam pikseller kenar rengini bozmasin
    cv2.imwrite(str(OUT / f"{name}.png"), rgba)
    meta[name] = [x0 / S, y0 / S, x1 / S, y1 / S]


meta = {}
M = {}
for n in ("bas", "kol", "govde", "asci", "as0", "as1", "as2", "as3", "as4"):
    M[n] = kes(POLY[n], 5 if n.startswith("as") and n != "asci" else 7)
M["on"] = poly_mask(POLY["on"])
y_tava = np.mgrid[0:H, 0:W][0]
POLY["kase"] = [(268, 500), (285, 478), (330, 500), (380, 485), (450, 488), (500, 482), (545, 486), (580, 494), (618, 514),
                (631, 545), (618, 576), (575, 622), (525, 652), (460, 668), (395, 662), (335, 634), (292, 595), (270, 545)]
kase = kes(POLY["kase"], 6)
doygun = cv2.cvtColor(big, cv2.COLOR_BGR2HSV)[..., 1]
renkli = cv2.morphologyEx(np.uint8(doygun > 135) * 255, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
renkli = yumusat(cv2.dilate(renkli, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (11, 11))), 2)
alevli = np.where(y_tava < 515 * S, np.minimum(renkli, yumusat(poly_mask(POLY["tava"]), 3)), 0).astype(np.uint8)
tava = np.maximum.reduce([yumusat(kase, .9), alevli, yumusat(poly_mask(POLY["tava_el"]), 1.5)])

# govde: basin yalniz cene serisi (donme merkezine yakin) altta kalir; kol cikarilir
y_grid = np.mgrid[0:H, 0:W][0]
bas_ust = np.where(y_grid < 283 * S, M["bas"], 0).astype(np.uint8)
govde = M["govde"].copy()
govde[(M["bas"] > 0) & (y_grid >= 283 * S)] = 255
govde[bas_ust > 0] = 0
manset = np.zeros((H, W), np.uint8)
cv2.circle(manset, (1003 * S, 460 * S), 30 * S, 255, -1)  # manset bindirmesi
kol_sil = cv2.erode(M["kol"], np.ones((5, 5), np.uint8))
govde[(kol_sil > 0) & (manset == 0)] = 0
# govdedeki tava/el bolgesi (altta kalan) doldurulur
tava_sert = cv2.dilate(np.maximum(poly_mask(POLY["tava"]), poly_mask(POLY["tava_el"])), np.ones((9, 9), np.uint8))
ort = (tava_sert > 0) & (govde > 0)
govde_bgr = cv2.inpaint(big, np.uint8(ort) * 255, 9, cv2.INPAINT_TELEA)
x_grid = np.mgrid[0:H, 0:W][1]
alt_ort = (tava_sert > 0) & (M["govde"] > 0) & (y_grid > 485 * S) & (x_grid > 545 * S)  # ceket/onluk sagdan kopyalanir
govde_bgr[alt_ort] = np.roll(big, -62 * S, axis=1)[alt_ort]
kaydet("govde", govde_bgr, yumusat(govde, .8))
for n in ("bas", "kol", "asci", "as0", "as1", "as2", "as3", "as4"):
    kaydet(n, big, yumusat(M[n], .8))
kaydet("tava", big, tava)
kaydet("on", big, yumusat(M["on"], 1.5))

# goz kirpma kafasi
goz = np.zeros((H, W), np.uint8)
for cx, cy, rx, ry, a in [(742.5, 204.5, 15, 9, 5), (793, 212, 15, 9.5, 12)]:
    cv2.ellipse(goz, (int(cx * S), int(cy * S)), (int(rx * S), int(ry * S)), a, 0, 360, 255, -1)
kirp = cv2.inpaint(big, goz, 11, cv2.INPAINT_TELEA)
for cx, cy, a in [(742.5, 205, 5), (793, 213, 12)]:
    cv2.ellipse(kirp, (int(cx * S), int((cy - 4) * S)), (13 * S, 8 * S), a, 15, 165, (22, 24, 38), 5, cv2.LINE_AA)
kaydet("bas_kirp", kirp, yumusat(M["bas"], .8))

# ter damlalari: ayri sprite, arka plandan silinir
damla = np.zeros((H, W), np.uint8)
for cx, cy, rx, ry, a in [(710, 130, 21, 11, 25), (688, 192, 19, 11, -38), (902, 202, 20, 11, 28), (902, 233, 11, 22, -18)]:
    cv2.ellipse(damla, (cx * S, cy * S), (rx * S, ry * S), a, 0, 360, 255, -1)

# arka plan: hareketli her sey silinip doldurulur
sil = damla.copy()
for n, m in list(M.items()):
    if n != "on":  # on tezgahin altinda orijinal kalir
        sil = np.maximum(sil, m)
sil = np.maximum(sil, np.uint8(tava > 25) * 255)
sil = cv2.dilate(sil, np.ones((19, 19), np.uint8))
kucuk = cv2.resize(big, (W0, H0), interpolation=cv2.INTER_AREA)
ks = cv2.resize(sil, (W0, H0), interpolation=cv2.INTER_NEAREST)
lab = cv2.cvtColor(kucuk, cv2.COLOR_BGR2Lab)
yama = np.zeros_like(lab)
cv2.xphoto.inpaint(lab, 255 - ks, yama, cv2.xphoto.INPAINT_SHIFTMAP)  # yama kopyalayarak doldurur
dolu = cv2.cvtColor(yama, cv2.COLOR_Lab2BGR)
dolu = cv2.resize(cv2.GaussianBlur(dolu, (0, 0), 1.2), (W, H), interpolation=cv2.INTER_CUBIC)
f = yumusat(sil, 2)[..., None] / 255.0
bg = (big * (1 - f) + dolu * f).astype(np.uint8)
yy, xx = np.mgrid[0:H, 0:W] / S
cizgi = 600 + (xx - 230) * .17
ust = np.dstack([np.interp(yy, [520, 600, 680], [v0, v1, v2]) for v0, v1, v2 in [(122, 100, 82), (142, 118, 96), (168, 142, 120)]])
alt = np.dstack([np.interp(yy - cizgi, [0, 8, 60], [v0, v1, v2]) for v0, v1, v2 in [(120, 140, 100), (160, 178, 126), (190, 205, 150)]])
boya = np.where((yy < cizgi)[..., None], ust, alt)
boya = np.where((np.abs(yy - cizgi) < 1.8)[..., None], np.array([40.0, 45, 65]), boya)
boya += cv2.GaussianBlur(np.random.default_rng(3).normal(0, 14, (H, W)), (0, 0), 3)[..., None]
bolge = np.uint8((sil > 0) & (xx > 215) & (xx < 668) & (yy > 545) & (yy < 725)) * 255
a_b = (yumusat(bolge, 5) / 255.0 * np.clip((yy - 545) / 30, 0, 1))[..., None]
golge = np.exp(-(((xx - 450) / 175) ** 4 + ((yy - 640) / 48) ** 2))  # tavanin golgesi
boya = boya * (1 - .38 * golge)[..., None]
bg = (bg * (1 - a_b) + boya * a_b).clip(0, 255).astype(np.uint8)
PAD = 90
cv2.imwrite(str(OUT / "arka.png"), cv2.copyMakeBorder(bg, PAD * S, PAD * S, PAD * S, PAD * S, cv2.BORDER_REFLECT))
meta["arka"] = [-PAD, -PAD, W0 + PAD, H0 + PAD]

# ucacak yiyecek parcalari
for i, (x0, y0, x1, y1) in enumerate([(350, 324, 378, 352), (352, 382, 394, 434), (307, 371, 343, 417), (360, 296, 385, 318),
                                       (374, 447, 412, 490), (344, 290, 372, 316)]):
    c = big[y0 * S:y1 * S, x0 * S:x1 * S].copy()
    gc = np.zeros(c.shape[:2], np.uint8)
    cv2.grabCut(c, gc, (5, 5, c.shape[1] - 10, c.shape[0] - 10), np.zeros((1, 65)), np.zeros((1, 65)), 6, cv2.GC_INIT_WITH_RECT)
    a = np.where((gc == 1) | (gc == 3), 255, 0).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(a)
    if n > 1:
        a = np.uint8(lab == 1 + np.argmax(st[1:, 4])) * 255
    oval = np.zeros_like(a)
    cv2.ellipse(oval, (c.shape[1] // 2, c.shape[0] // 2), (c.shape[1] // 2 - 5, c.shape[0] // 2 - 5), 0, 0, 360, 255, -1)
    a = cv2.bitwise_and(a, oval)
    kontur, _ = cv2.findContours(a, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    cv2.drawContours(c, kontur, -1, (25, 35, 70), 2, cv2.LINE_AA)
    cv2.imwrite(str(OUT / f"yemek{i}.png"), np.dstack([c, yumusat(cv2.dilate(a, np.ones((3, 3), np.uint8)), .7)]))
(OUT / "meta.json").write_text(json.dumps(meta))


# ---------------- cizim spriteleri
def alev(name, tohum):
    w, h, k = 200, 340, 3
    im = Image.new("RGBA", (w * k, h * k), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)

    def sekil(sx, sy, ek):
        L, R = [], []
        for i in range(61):
            t = i / 60  # 0 alt, 1 uc
            gen = (math.sin(math.pi * min(t * .78 + .22, 1)) ** 1.25) * 80 * sx
            kay = math.sin(t * 5.2 + tohum) * 30 * t
            y = h - 20 - t * (h - 45) * sy
            L.append(((100 + kay - gen) * k, y * k))
            R.append(((100 + kay + gen) * k, y * k))
        taban = [((100 + 80 * sx * .62 * math.cos(a)) * k, (h - 20 + ek * math.sin(a)) * k) for a in [i * math.pi / 12 for i in range(13)]]
        return L + R[::-1] + taban

    dis = sekil(1.0, 1.0, 16)
    d.polygon(dis, fill=(240, 98, 20, 235))
    d.line(dis + dis[:1], fill=(150, 45, 15, 255), width=4 * k, joint="curve")
    d.polygon(sekil(.68, .74, 12), fill=(255, 166, 24, 245))
    d.polygon(sekil(.36, .46, 8), fill=(255, 232, 110, 255))
    im.resize((w, h), Image.LANCZOS).save(OUT / f"{name}.png")


for i in range(3):
    alev(f"alev{i}", i * 2.1)


def radyal(name, renk, ustel=2.0, bozuk=0.0, seed=0):
    n = 256
    y, x = np.mgrid[0:n, 0:n] / (n - 1) * 2 - 1
    r = np.hypot(x, y)
    a = np.clip(1 - r, 0, 1) ** ustel
    if bozuk:
        g = np.random.default_rng(seed).random((8, 8)).astype(np.float32)
        a = a * (1 - bozuk + 2 * bozuk * cv2.resize(g, (n, n), interpolation=cv2.INTER_CUBIC))
    im = np.zeros((n, n, 4), np.uint8)
    im[..., :3] = renk
    im[..., 3] = np.clip(a * 255, 0, 255)
    Image.fromarray(im, "RGBA").save(OUT / f"{name}.png")


radyal("isik", (255, 168, 60), 2.0)
radyal("buhar0", (255, 248, 238), 1.1, .6, 1)
radyal("buhar1", (255, 248, 238), 1.1, .6, 5)
radyal("kivilcim", (255, 214, 90), .7)

im = Image.new("RGBA", (120, 200), (0, 0, 0, 0))
d = ImageDraw.Draw(im)
pts = [(60, 8)] + [(60 + 42 * math.cos(a), 140 + 48 * math.sin(a)) for a in [-.45 + i * (math.pi + .9) / 30 for i in range(31)]]
d.polygon(pts, fill=(222, 240, 250, 240))
d.line(pts + pts[:1], fill=(70, 55, 50, 255), width=8, joint="curve")
d.ellipse((40, 118, 56, 150), fill=(255, 255, 255, 255))
im.save(OUT / "damla.png")
print("tamam", sorted(meta))
