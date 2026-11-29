"""Karakter kitini sahne klasörüne hazırlar: sira.png (çizim sırası), veri.json (kalem yolu), motor ve font kopyası.
python hazirla.py <karakter-klasörü> <sahne-klasörü>      (numpy, pillow gerekir)"""
import json
import shutil
import sys
from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image

K, S, M = Path(sys.argv[1]), Path(sys.argv[2]), Path(__file__).resolve().parent
S.mkdir(parents=True, exist_ok=True)
tanim = json.loads((K / "karakter.json").read_text(encoding="utf-8"))
rgb = np.asarray(Image.open(K / "karakter.png").convert("RGB"), np.float32)
lum = rgb @ np.array([.299, .587, .114], np.float32)
H, W = lum.shape
murekkep = lum < 82
bolge = np.full((H, W), len(tanim["bolgeler"]) - 1, np.int16)
for n, (x0, y0, x1, y1) in enumerate(tanim["bolgeler"]):     # sonraki kutu öncekini ezer
    bolge[y0:y1, x0:x1] = n
gorulen = ~murekkep
sirali, paylar = [], []
for b in tanim["cizimSirasi"]:
    ys, xs = np.nonzero(murekkep & (bolge == b))
    parca = []
    for y0, x0 in zip(ys, xs):                               # yukarıdan aşağı, çizgi boyunca yayılır
        if gorulen[y0, x0]:
            continue
        gorulen[y0, x0] = True
        ilk = len(parca)
        q = deque([(y0, x0)])
        while q:
            y, x = q.popleft()
            parca.append((y, x))
            for dy in (-2, -1, 0, 1, 2):
                for dx in (-2, -1, 0, 1, 2):
                    v, u = y + dy, x + dx
                    if 0 <= v < H and 0 <= u < W and not gorulen[v, u] and bolge[v, u] == b:
                        gorulen[v, u] = True
                        q.append((v, u))
        if len(parca) - ilk < 25:                            # nokta dokusu çizim sayılmaz
            del parca[ilk:]
    if parca:
        sirali.append(np.array(parca))
        paylar.append(len(parca) ** .55)
t = np.full((H, W), 65535, np.int32)
bas, yol = 0.0, []
for p, pay in zip(sirali, np.array(paylar) / sum(paylar)):
    son = bas + pay
    t[p[:, 0], p[:, 1]] = (np.linspace(bas, son, len(p)) * 60000).astype(np.int32)
    adet = max(8, int(pay * 150))
    for k in range(adet):
        i = int(k / adet * len(p))
        m = p[i:i + 160].mean(0)
        yol.append([round(float(bas + (son - bas) * i / len(p)), 4), int(m[1]), int(m[0])])
    bas = son
for _ in range(3):
    en = t.copy()
    for ax, k in ((0, 1), (0, -1), (1, 1), (1, -1)):
        en = np.minimum(en, np.roll(t, k, ax))
    t = np.where((t == 65535) & (lum < 215), en, t)
Image.fromarray(np.dstack([t >> 8, t & 255, np.zeros_like(t)]).astype(np.uint8)).save(S / "sira.png")
(S / "veri.json").write_text(json.dumps({"yol": yol}))
for ad in ("karakter.png", "karakter.json"):
    shutil.copyfile(K / ad, S / ad)
shutil.copyfile(M / "karakter.js", S / "karakter.js")
font = next((p / "assets/fonts/PatrickHand-Regular.ttf" for p in M.parents if (p / "assets/fonts/PatrickHand-Regular.ttf").exists()), None)
if font:
    shutil.copyfile(font, S / "yazi.ttf")
else:
    print("uyarı: Patrick Hand bulunamadı; sahne klasörüne yazi.ttf koy")
print("hazır:", S)
