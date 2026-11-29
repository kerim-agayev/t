"""Video üretmeden kare: her cümlenin sonu (veya verilen anlar) + önizleme sayfaları + yerleşim denetimi.

(kanal_5/ içinde)
.venv/Scripts/python araclar/kare.py <klasör>                  # her cümlenin sonu -> onizleme/sayfa_*.png
.venv/Scripts/python araclar/kare.py <klasör> Hook_0 Gears_3   # yalnız bu cümleler (tam boy, sayfa yok)
.venv/Scripts/python araclar/kare.py <klasör> t=12.5,40        # verilen saniyeler -> onizleme/anlar/
Seçenek: --boy 1920x1080
--denetim     yalnız yerleşim denetimi: bütün video saniyede 2 örnekle taranır, görüntü kaydedilmez
--stil b      stil karesi: sahneye ?stil=b gönderir, çıktı onizleme/stil_b/ içine
--boz         denetimi sınar: bilerek bozuk kare (uyarı vermesi gerekir)"""
import json
import re
import shutil
import subprocess
import sys
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

KOK = Path(__file__).resolve().parent.parent
args = [a for a in sys.argv[2:]]
klasor = (KOK / sys.argv[1]).resolve()
boy = "1920x1080"
if "--boy" in args:
    i = args.index("--boy")
    boy = args[i + 1]
    del args[i:i + 2]
w, h = boy.split("x")
ek_sorgu, stil = "", None
if "--stil" in args:
    i = args.index("--stil")
    stil = args[i + 1]
    del args[i:i + 2]
    ek_sorgu += f"&stil={stil}"
if "--boz" in args:
    args.remove("--boz")
    ek_sorgu += "&boz=1"
zaman = json.loads((klasor / "zaman.json").read_text(encoding="utf-8"))
cumle = {c["id"]: c for c in zaman["cumleler"]}


def an(c):
    return round(min(c["son"] + min(c.get("ara", 0), 0.1) - 0.05, zaman["sure"] - 0.05), 2)


def ciz(anlar, cikis, kuru=False):
    cikis.mkdir(parents=True, exist_ok=True)
    r = subprocess.run(["node", str(KOK / "araclar/render.mjs"), str(klasor / "index.html"), "--stills",
                        ",".join(f"{t:.2f}" for t in anlar), "--out", str(cikis), "--width", w, "--height", h,
                        "--query", "denetim=1" + ek_sorgu, "--timeout", "180", *(["--dry"] if kuru else [])],
                       capture_output=True, text=True, encoding="utf-8", errors="replace")
    sorun = sorted(set(re.findall(r"YERLESIM [^\n]*", r.stderr)))
    hata = [x for x in r.stderr.splitlines() if re.search(r"\[page error\]|\[load failed\]|^Error", x)]
    if r.returncode or hata:
        print(r.stderr[-4000:])
        sys.exit("kare üretimi hatalı")
    return sorun


def dosya(cikis, t):
    return cikis / f"frame_{f'{t:.2f}'.rjust(6, '0')}s.png"


secim = [a for a in args if not a.startswith("--")]
if "--denetim" in args:
    anlar = [round(i * 0.5, 2) for i in range(int(zaman["sure"] * 2))]
    sorun = ciz(anlar, klasor / "onizleme/denetim", kuru=True)
    print(f"{len(anlar)} örnek; yerleşim uyarısı: {len(sorun)}")
    for s in sorun:
        print("  ", s)
    sys.exit(0)
if secim and secim[0].startswith("t="):
    anlar = [float(x) for x in secim[0][2:].split(",")]
    cikis = klasor / "onizleme" / (f"stil_{stil}" if stil else "anlar")
    sorun = ciz(anlar, cikis)
    for t in anlar:
        print(dosya(cikis, t))
elif secim:
    anlar = [an(cumle[k]) for k in secim]
    cikis = klasor / "onizleme/secim"
    sorun = ciz(anlar, cikis)
    for k, t in zip(secim, anlar):
        hedef = cikis / f"{k}.png"
        shutil.copyfile(dosya(cikis, t), hedef)
        print(hedef)
else:
    anlar = [an(c) for c in zaman["cumleler"]]
    cikis = klasor / "onizleme/kare"
    shutil.rmtree(cikis, ignore_errors=True)
    sorun = ciz(anlar, cikis)
    yazi = ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 20)
    for p in (klasor / "onizleme").glob("sayfa_*.png"):
        p.unlink()
    GW, GH = 640, 360
    for k in range(0, len(anlar), 12):
        grup = list(zip(zaman["cumleler"][k:k + 12], anlar[k:k + 12]))
        sayfa = Image.new("RGB", (3 * (GW + 8) + 8, ((len(grup) + 2) // 3) * (GH + 36) + 8), (70, 70, 70))
        d = ImageDraw.Draw(sayfa)
        for n, (c, t) in enumerate(grup):
            x, y = 8 + (n % 3) * (GW + 8), 8 + (n // 3) * (GH + 36)
            sayfa.paste(Image.open(dosya(cikis, t)).convert("RGB").resize((GW, GH), Image.LANCZOS), (x, y))
            d.text((x + 4, y + GH + 4), f"{c['id']}  @{t:.1f}s", font=yazi, fill=(255, 255, 255))
        ad = klasor / f"onizleme/sayfa_{k // 12 + 1}.png"
        sayfa.save(ad)
        print(ad)
print(f"{len(anlar)} kare; yerleşim uyarısı: {len(sorun)}")
for s in sorun[:60]:
    print("  ", s)
