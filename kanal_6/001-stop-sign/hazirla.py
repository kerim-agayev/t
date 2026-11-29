"""Sahne varlıklarını bir kez üretir: nokta dokulu fotoğraflar, kesmeler, belge sayfaları, harita, kâğıt ve gren.

(kanal_6/001-stop-sign/ içinde)
PYTHONUTF8=1 uv run --no-project -p 3.13 --with pypdfium2 --with pillow --with numpy python -X utf8 -I hazirla.py <indirme_klasoru>

<indirme_klasoru>: ARASTIRMA.md ve GORSELLER.md'deki adreslerden inen dosyalar
  foto_asil/*.jpg, <belge>/a.pdf, ne/states.geojson
Çıktı: varlik/{foto,belge,harita,doku}/ ve varlik/varlik.json (belge satır kutuları dahil).
Rastgelelik tohumlu: aynı girdi aynı çıktıyı verir. Yapay zekâ görseli yok."""
import json
import math
import sys
from pathlib import Path

import numpy as np
import pypdfium2 as pdfium
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageOps

H = Path(__file__).resolve().parent
D = Path(sys.argv[1]).resolve()
V = H / "varlik"
for alt in ("foto", "belge", "harita", "doku"):
    (V / alt).mkdir(parents=True, exist_ok=True)
Image.MAX_IMAGE_PIXELS = 80_000_000
meta = {"foto": {}, "belge": {}}

# ------------------------------------------------------------------ fotoğraflar
FOTO = {
    "us": "Stop_sign_2_jpg.jpg",
    "detroit": "Woodward_Avenue_Grand_Circus_Park_1910_Detroit_Michigan_jpg.jpg",
    "hoover": "Secretary_of_State_Charles_Evans_Hughes_and_Secretary_of_Com.jpg",
    "tokyo": "Stop_sign_Tokyo_area_June_2_2015_jpg.jpg",
}
# kesme çokgenleri: kaynak fotoğrafın 1000 piksel genişliğe göre koordinatları (elle çizildi)
KESIM = {
    "us_levha": ("us", [(575, 246), (664, 256), (724, 324), (733, 417), (679, 483), (580, 475), (515, 408), (509, 307)]),
    "tokyo_levha": ("tokyo", [(606, 113), (612, 108), (805, 108), (811, 114), (810, 124), (716, 283), (709, 288), (701, 283), (607, 124)]),
    "hoover_kesme": ("hoover", [
        (129, 158), (150, 146), (171, 141), (173, 105), (181, 80), (205, 67), (236, 72), (270, 62), (297, 70), (313, 92),
        (319, 137), (350, 146), (363, 151), (358, 163), (321, 172), (324, 205), (326, 240), (316, 268), (299, 290), (299, 306),
        (330, 316), (362, 335), (390, 362), (404, 400), (413, 470), (424, 545), (436, 625), (452, 710), (460, 790), (466, 880),
        (447, 915), (413, 937), (408, 1010), (396, 1090), (388, 1180), (391, 1300), (397, 1412), (432, 1440), (462, 1466),
        (460, 1488), (432, 1495), (385, 1487), (335, 1462), (309, 1447), (303, 1405), (294, 1385), (289, 1290), (276, 1185),
        (272, 1140), (270, 1230), (284, 1330), (294, 1400), (292, 1448), (309, 1478), (326, 1520), (325, 1540), (305, 1549),
        (272, 1546), (240, 1524), (223, 1490), (221, 1458), (196, 1360), (178, 1262), (172, 1150), (150, 1030), (137, 925),
        (124, 912), (92, 925), (46, 934), (41, 920), (48, 840), (54, 765), (35, 740), (0, 690), (0, 440), (14, 392),
        (35, 358), (75, 333), (130, 312), (167, 292), (188, 282), (180, 245), (166, 225), (165, 192), (176, 180), (150, 176),
        (130, 170)]),
}


def ac(ad, genislik):
    im = ImageOps.exif_transpose(Image.open(D / "foto_asil" / FOTO[ad])).convert("RGB")
    if im.width > genislik:
        im = im.resize((genislik, round(im.height * genislik / im.width)), Image.LANCZOS)
    return im


def nokta(im, hucre=7, koyu=(28, 27, 26), acik=(236, 230, 216), acisi=45):
    """45 derece nokta dokusu: bir kez üretilir (kare başına filtre yok). 2x çizilip küçültülür."""
    gri = ImageOps.autocontrast(im.convert("L"), cutoff=1)
    gri = ImageEnhance.Contrast(gri).enhance(1.08)
    a = np.asarray(gri.filter(ImageFilter.GaussianBlur(hucre * 0.28)), np.float32) / 255
    h, w = a.shape
    olcek = 2
    yy, xx = np.mgrid[0:h * olcek, 0:w * olcek].astype(np.float32) / olcek
    r = math.radians(acisi)
    u = xx * math.cos(r) + yy * math.sin(r)
    v = -xx * math.sin(r) + yy * math.cos(r)
    cu = (np.floor(u / hucre) + 0.5) * hucre
    cv = (np.floor(v / hucre) + 0.5) * hucre
    cx = np.clip(cu * math.cos(r) - cv * math.sin(r), 0, w - 1).astype(np.int32)
    cy = np.clip(cu * math.sin(r) + cv * math.cos(r), 0, h - 1).astype(np.int32)
    murekkep = np.clip(1 - a[cy, cx], 0, 1) ** 0.95
    yaricap = hucre * 0.72 * np.sqrt(murekkep)
    m = np.clip((yaricap - np.hypot(u - cu, v - cv)) * olcek + 0.5, 0, 1)
    maske = Image.fromarray((m * 255).astype(np.uint8)).resize((w, h), Image.LANCZOS)
    return Image.composite(Image.new("RGB", (w, h), koyu), Image.new("RGB", (w, h), acik), maske)


def kesme(im, cokgen, kenar=14, golge=22):
    """Çokgenle kes, beyaz kesim kenarı ve yumuşak gölge ekle; saydam PNG döndür."""
    s = im.width / 1000
    pts = [(x * s, y * s) for x, y in cokgen]
    m = Image.new("L", (im.width * 2, im.height * 2), 0)
    ImageDraw.Draw(m).polygon([(x * 2, y * 2) for x, y in pts], fill=255)
    m = m.resize(im.size, Image.LANCZOS)
    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    pay = kenar + golge * 2 + 4
    kutu = (int(min(xs)) - pay, int(min(ys)) - pay, int(max(xs)) + pay, int(max(ys)) + pay)
    nesne = im.crop(kutu).convert("RGBA")
    mk = m.crop(kutu)
    genis = mk.filter(ImageFilter.GaussianBlur(kenar * 0.55)).point(lambda v: 255 if v > 14 else 0)
    genis = genis.filter(ImageFilter.GaussianBlur(1.0))
    golgem = genis.filter(ImageFilter.GaussianBlur(golge * 0.55)).point(lambda v: int(v * 0.42))
    out = Image.new("RGBA", nesne.size, (0, 0, 0, 0))
    g = Image.new("RGBA", nesne.size, (20, 14, 6, 0))
    gm = Image.new("L", nesne.size, 0)
    gm.paste(golgem, (6, golge))
    g.putalpha(gm)
    out.alpha_composite(g)
    beyaz = Image.new("RGBA", nesne.size, (250, 247, 238, 255))
    beyaz.putalpha(genis)
    out.alpha_composite(beyaz)
    nesne.putalpha(mk)
    out.alpha_composite(nesne)
    return out, kutu


def foto_hazirla():
    for ad, w in (("us", 2400), ("detroit", 2400), ("tokyo", 1800), ("hoover", 1400)):
        im = ac(ad, w)
        im.save(V / "foto" / f"{ad}_renk.jpg", quality=90)
        nokta(im, hucre=7 if w >= 1800 else 6).save(V / "foto" / f"{ad}_nokta.jpg", quality=88)
        meta["foto"][ad] = {"w": im.width, "h": im.height}
    for ad, (kaynak, cokgen) in KESIM.items():
        im = ac(kaynak, {"us": 2400, "tokyo": 1800, "hoover": 1400}[kaynak])
        if kaynak == "hoover":       # kişi nokta dokulu siyah beyaz; levhalar renkli kalır (renk hikâyenin kendisi)
            im = nokta(im, hucre=6, acik=(244, 240, 230))
        out, kutu = kesme(im, cokgen)
        out.save(V / "foto" / f"{ad}.png", optimize=True)
        meta["foto"][ad] = {"w": out.width, "h": out.height, "x": kutu[0], "y": kutu[1], "kaynak": kaynak}
        print("kesme", ad, out.size)


# ------------------------------------------------------------------ belge sayfaları
# ad: (pdf, sayfa, kırpma [x0,y0,x1,y1], ölçüm kırpması, {vurgu adı: kutular})
# Kutular taranmış görüntü üstünde elle ölçüldü (OCR metin katmanı satırlardan kayıyor):
# "ölçüm kırpması" ile üretilen görüntünün 900 piksel genişliğe indirilmiş hâlindeki [x0,y0,x1,y1].
BELGE = {
    "k1924_kapak": ("r73357", 1, (0, 0, 1, 1), None, {}),
    "k1924_renk": ("r73357", 24, (0.02, 0.04, 0.96, 0.97), (0.06, 0.04, 0.96, 0.97),
                   {"kirmizi": [[370, 1488, 562, 1521]], "kod": [[28, 1420, 873, 1450], [8, 1455, 873, 1486]]}),
    "k1924_renk2": ("r73357", 25, (0.02, 0.04, 0.96, 0.50), (0.06, 0.04, 0.96, 0.50),
                    {"beyaz": [[195, 113, 893, 146], [0, 148, 160, 181]], "durak": [[502, 325, 893, 357], [0, 360, 534, 392]]}),
    "r1927_kapak": ("rosap75572", 2, (0, 0, 1, 1), None, {}),
    "r1927_renk": ("rosap75572", 8, (0.06, 0.06, 0.96, 0.62), (0.06, 0.06, 0.96, 0.62),
                   {"sari": [[222, 462, 690, 482], [152, 482, 652, 502], [152, 502, 671, 522], [152, 522, 630, 542]],
                    "siyahsari": [[262, 522, 630, 542]], "oct": [[436, 482, 652, 502]]}),
    "r1927_levha": ("rosap75572", 43, (0, 0, 1, 1), None, {}),
    "s1930_kapak": ("rosap73360", 1, (0, 0, 1, 1), None, {}),
    "s1930_renk": ("rosap73360", 11, (0.06, 0.04, 0.96, 0.84), (0.06, 0.04, 0.96, 0.84),
                   {"liste": [[130, 342, 757, 366]],
                    "siyah": [[83, 660, 800, 682], [83, 683, 800, 704], [83, 705, 800, 727], [83, 727, 800, 749], [83, 750, 800, 772]],
                    "beyaz": [[105, 844, 800, 866], [83, 867, 800, 888], [83, 889, 800, 911], [83, 912, 392, 933]]}),
    "m1935_kapak": ("r75590", 3, (0, 0, 1, 1), None, {}),
    "m1935_deney": ("r75590", 16, (0.08, 0.40, 0.96, 0.84), (0.08, 0.40, 0.96, 0.84),
                    {"deney": [[115, 182, 832, 207], [88, 208, 832, 233], [88, 234, 832, 259], [88, 260, 832, 285], [88, 286, 505, 311]],
                     "sonuc": [[530, 286, 832, 311], [88, 312, 832, 337], [88, 338, 832, 364], [88, 366, 152, 389]]}),
    "m1935_madde": ("r75590", 41, (0.04, 0.48, 0.94, 0.86), (0.04, 0.48, 0.94, 0.86),
                    {"renk": [[72, 146, 776, 169]], "yansitici": [[48, 169, 657, 191]]}),
    "m1954_kapak": ("rosap75598", 1, (0, 0, 1, 1), None, {}),
    "m1954_dur": ("rosap75598", 4, (0.015, 0.165, 0.50, 0.845), (0.015, 0.165, 0.50, 0.80),
                  {"isik": [[435, 165, 806, 188], [60, 189, 806, 212]],
                   "kirmizi": [[83, 237, 806, 259], [60, 260, 806, 283], [60, 284, 428, 306]],
                   "anlasilan": [[80, 311, 806, 332], [60, 332, 806, 352], [60, 352, 806, 372]],
                   "genelde": [[127, 311, 302, 332]],
                   "kaliforniya": [[225, 431, 806, 451], [60, 451, 549, 470]],
                   "yeni": [[556, 451, 806, 470], [60, 471, 806, 489], [60, 490, 806, 508], [60, 509, 806, 527]],
                   "elendi": [[60, 527, 806, 546]],
                   "yansit": [[83, 696, 806, 719], [60, 720, 215, 742]],
                   "yazi": [[75, 887, 803, 910], [60, 911, 600, 933]]}),
    "m1954_ver": ("rosap75598", 4, (0.51, 0.0, 0.995, 0.62), (0.51, 0.0, 0.995, 0.62),
                  {"yeni": [[83, 331, 587, 353], [60, 354, 587, 376], [60, 378, 587, 400], [60, 402, 178, 424]],
                   "cizim": [[650, 236, 797, 368]]}),
}


def belge_hazirla():
    kagit = np.array([244, 238, 224], np.float32)

    def sayfa_resmi(sayfa, kirpma):
        W, Hh = sayfa.get_size()
        x0, y0, x1, y1 = kirpma
        olcek = 1500 / (W * (x1 - x0))                 # kırpılan parçanın genişliği 1500 piksel
        if Hh * (y1 - y0) * olcek > 2100:
            olcek = 2100 / (Hh * (y1 - y0))
        img = sayfa.render(scale=olcek).to_pil().convert("RGB")
        return img.crop((round(img.width * x0), round(img.height * y0), round(img.width * x1), round(img.height * y1)))

    for ad, (pdf, no, kirp, olcum, vurgular) in BELGE.items():
        doc = pdfium.PdfDocument(str(D / "dl" / pdf / "a.pdf") if (D / "dl").exists() else str(D / pdf / "a.pdf"))
        sayfa = doc[no - 1]
        img = sayfa_resmi(sayfa, kirp)
        a = np.asarray(img, np.float32) / 255
        a = (a * kagit).clip(0, 255).astype(np.uint8)      # beyaz sayfa -> kâğıt tonu (metin değişmez)
        Image.fromarray(a).save(V / "belge" / f"{ad}.jpg", quality=90)
        v = {}
        if vurgular:
            eski = sayfa_resmi(sayfa, olcum)
            yuk = 900 * eski.height / eski.width
            mx0, my0, mx1, my1 = olcum
            x0, y0, x1, y1 = kirp
            for isim, kutular in vurgular.items():
                v[isim] = [[round((mx0 + a0 / 900 * (mx1 - mx0) - x0) / (x1 - x0), 5), round((my0 + b0 / yuk * (my1 - my0) - y0) / (y1 - y0), 5),
                            round((mx0 + a1 / 900 * (mx1 - mx0) - x0) / (x1 - x0), 5), round((my0 + b1 / yuk * (my1 - my0) - y0) / (y1 - y0), 5)]
                           for a0, b0, a1, b1 in kutular]
        meta["belge"][ad] = {"w": img.width, "h": img.height, "vurgu": v, "pdf": pdf, "sayfa": no}
        print("belge", ad, img.size)


# ------------------------------------------------------------------ harita (Natural Earth, kamu malı)
def harita_hazirla():
    g = json.loads(((D / "ne" / "states.geojson") if (D / "ne").exists() else (D / "dl" / "ne" / "states.geojson")).read_text(encoding="utf-8"))
    f1, f2, f0, l0 = map(math.radians, (29.5, 45.5, 23.0, -96.0))   # Albers eşit alan
    n = (math.sin(f1) + math.sin(f2)) / 2
    C = math.cos(f1) ** 2 + 2 * n * math.sin(f1)
    r0 = math.sqrt(C - 2 * n * math.sin(f0)) / n

    def proj(lon, lat):
        r = math.sqrt(C - 2 * n * math.sin(math.radians(lat))) / n
        th = n * (math.radians(lon) - l0)
        return r * math.sin(th), -(r0 - r * math.cos(th))

    eyalet = {}
    for ft in g["features"]:
        p = ft["properties"]
        if p.get("admin") != "United States of America" or p.get("name") in ("Alaska", "Hawaii"):
            continue
        geo = ft["geometry"]
        parcalar = geo["coordinates"] if geo["type"] == "MultiPolygon" else [geo["coordinates"]]
        halkalar = [[proj(lon, lat) for lon, lat in parca[0]] for parca in parcalar]
        eyalet[p["name"]] = [h for h in halkalar if len(h) > 4]
    xs = [x for hs in eyalet.values() for h in hs for x, _ in h]
    ys = [y for hs in eyalet.values() for h in hs for _, y in h]
    s = 1000 / (max(xs) - min(xs))
    out = {ad: [[[round((x - min(xs)) * s, 1), round((y - min(ys)) * s, 1)] for x, y in h] for h in hs] for ad, hs in eyalet.items()}
    dx, dy = proj(-77.04, 38.9)
    (V / "harita" / "abd.json").write_text(json.dumps({"yukseklik": round((max(ys) - min(ys)) * s, 1), "eyalet": out,
                                                       "washington": [round((dx - min(xs)) * s, 1), round((dy - min(ys)) * s, 1)]},
                                                      separators=(",", ":")), encoding="utf-8")
    print("harita", len(out), "eyalet")


# ------------------------------------------------------------------ kâğıt ve gren
def gurultu(rng, w, h, olcek):
    k = rng.random((h // olcek + 2, w // olcek + 2)).astype(np.float32)
    return np.asarray(Image.fromarray((k * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC), np.float32) / 255 - 0.5


def kagit(ad, renk, tohum, guc=1.0, boyut=(1920, 1080)):
    rng = np.random.default_rng(tohum)
    w, h = boyut
    a = np.zeros((h, w, 3), np.float32) + np.array(renk, np.float32)
    leke = gurultu(rng, w, h, 260) * 9 + gurultu(rng, w, h, 60) * 5 + gurultu(rng, w, h, 3) * 9 + gurultu(rng, w, h, 1) * 7
    a += (leke * guc)[..., None]
    lif = Image.new("L", (w, h), 128)
    d = ImageDraw.Draw(lif)
    for _ in range(int(w * h / 900)):
        x, y = rng.integers(0, w), rng.integers(0, h)
        aci = rng.random() * math.pi
        u = 3 + rng.random() * 12
        d.line([(x, y), (x + u * math.cos(aci), y + u * math.sin(aci))], fill=int(128 + (rng.random() - 0.5) * 70), width=1)
    a += ((np.asarray(lif, np.float32) - 128) * 0.28 * guc)[..., None]
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    kose = np.clip((((xx / w - 0.5) / 0.72) ** 2 + ((yy / h - 0.5) / 0.72) ** 2) - 0.28, 0, 1)
    a *= (1 - 0.20 * kose)[..., None]
    Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(V / "doku" / f"{ad}.jpg", quality=90)


def doku_hazirla():
    kagit("zemin_a", (214, 205, 188), 11)
    kagit("zemin_b", (34, 38, 42), 12, guc=0.75)
    kagit("zemin_c", (199, 220, 208), 13)
    kagit("kart", (246, 241, 228), 21, guc=0.55, boyut=(1200, 900))
    kagit("gece", (20, 25, 34), 31, guc=0.5)
    for i in range(2):                                   # iki gren karesi, sahnede 12 kare/sn dönüşümlü
        rng = np.random.default_rng(100 + i)
        g = rng.normal(0, 1, (540, 960))
        rgba = np.zeros((540, 960, 4), np.uint8)
        rgba[..., :3] = np.where(g > 0, 255, 0)[..., None]
        rgba[..., 3] = (np.clip(np.abs(g) - 0.6, 0, 2) * 16).astype(np.uint8)
        Image.fromarray(rgba, "RGBA").save(V / "doku" / f"gren_{i}.png", optimize=True)
    print("doku hazır")


bolumler = sys.argv[2:] or ["foto", "belge", "harita", "doku"]
eski = V / "varlik.json"
if eski.exists():
    meta.update({k: v for k, v in json.loads(eski.read_text(encoding="utf-8")).items() if k not in bolumler})
for b in bolumler:
    {"foto": foto_hazirla, "belge": belge_hazirla, "harita": harita_hazirla, "doku": doku_hazirla}[b]()
eski.write_text(json.dumps(meta, indent=1), encoding="utf-8")
print("bitti ->", V)
