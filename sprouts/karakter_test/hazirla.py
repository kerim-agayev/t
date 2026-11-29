"""karakter.png -> sira.png (çizim sırası), veri.json (kalem yolu), ses.wav (kodla efekt). Klasörde: python hazirla.py"""
import json
import shutil
import wave
from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image

H_ = Path(__file__).parent
rgb = np.asarray(Image.open(H_ / "karakter.png").convert("RGB"), np.float32)
lum = rgb @ np.array([.299, .587, .114], np.float32)
H, W = lum.shape
murekkep = lum < 82
bolge = np.full((H, W), 5, np.int8)                         # ayakkabı ve gölge
bolge[:1345] = 3                                            # bacaklar
bolge[:785] = 1                                             # gövde
bolge[:335] = 0                                             # baş
bolge[340:610, 670:] = 2                                    # sağ el
bolge[600:800, 270:490] = 4                                 # öndeki el
SIRA = [0, 1, 4, 2, 3, 5]
gorulen = ~murekkep
sirali, paylar = [], []
for b in SIRA:
    ys, xs = np.nonzero(murekkep & (bolge == b))
    parca = []
    for y0, x0 in zip(ys, xs):                              # yukarıdan aşağı: her parça çizgi boyunca yayılır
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
        if len(parca) - ilk < 25:                            # nokta dokusu çizim sayılmaz, renkle gelir
            del parca[ilk:]
    sirali.append(np.array(parca))
    paylar.append(len(parca) ** .55)
t = np.full((H, W), 65535, np.int32)
bas, yol = 0.0, []
for p, pay in zip(sirali, np.array(paylar) / sum(paylar)):
    son = bas + pay
    t[p[:, 0], p[:, 1]] = (np.linspace(bas, son, len(p)) * 60000).astype(np.int32)
    for k in range(max(8, int(pay * 150))):                 # kalemin izleyeceği noktalar
        i = int(k / max(8, int(pay * 150)) * len(p))
        m = p[i:i + 160].mean(0)
        yol.append([round(float(bas + (son - bas) * i / len(p)), 4), int(m[1]), int(m[0])])
    bas = son
for _ in range(3):                                          # yumuşak kenar ve ara tonlar komşu çizgiyle birlikte belirir
    en = t.copy()
    for ax, k in ((0, 1), (0, -1), (1, 1), (1, -1)):
        en = np.minimum(en, np.roll(t, k, ax))
    t = np.where((t == 65535) & (lum < 215), en, t)
Image.fromarray(np.dstack([t >> 8, t & 255, np.zeros_like(t)]).astype(np.uint8)).save(H_ / "sira.png")
(H_ / "veri.json").write_text(json.dumps({"yol": yol}))
shutil.copyfile(H_ / "../../../assets/fonts/PatrickHand-Regular.ttf", H_ / "yazi.ttf")

# ses: kalem hışırtısı, boya süpürmesi, ampul "pop"u (tamamı kodla)
R, SN = 44100, 10
r = np.random.default_rng(3)
n = np.arange(R * SN) / R
ham = r.standard_normal(len(n))
tiz = ham - np.convolve(ham, np.ones(9) / 9, "same")
darbe = np.interp(n, np.arange(0, SN, .075), r.uniform(.15, 1, len(np.arange(0, SN, .075))))
iz = tiz * darbe * ((n > .15) & (n < 3.3)) * .045
def pencere(a, b):
    return np.where((n >= a) & (n <= b), np.sin(np.pi * np.clip((n - a) / (b - a), 0, 1)) ** 2, 0)
boya = np.convolve(ham, np.ones(40) / 40, "same")
iz += boya * (pencere(3.3, 3.9) + pencere(3.9, 4.5)) * .35
iz += tiz * darbe * (pencere(6.9, 7.5) + pencere(8.0, 9.0)) * .035
for t0, f, g in ((7.55, 620, .35), (7.66, 930, .22)):
    d = np.clip(n - t0, 0, None)
    iz += np.sin(2 * np.pi * f * d) * np.exp(-d * 14) * (n >= t0) * g
with wave.open(str(H_ / "ses.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(R)
    w.writeframes((np.clip(iz, -1, 1) * 32767).astype(np.int16).tobytes())
print("tamam", len(yol), "kalem noktasi")
