"""Stone face texture + outline from the 1822 Jomard engraving (PD): stone_face.png, outline.json."""
import json
from PIL import Image, ImageFilter, ImageOps
import numpy as np
im = Image.open('stil/img/jomard.jpg').convert('L')
a = np.asarray(im, dtype=np.float32)
mask = np.asarray(im.filter(ImageFilter.GaussianBlur(25)), dtype=np.float32) < 165   # stone is darker than paper
H, W = mask.shape
ys, xs = np.where(mask)
y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
print('bbox', x0, y0, x1, y1)
L, R = [], []
for y in range(y0, y1 + 1, 40):
    r = np.where(mask[y])[0]
    if len(r): L.append((r.min(), y)); R.append((r.max(), y))
poly = R + L[::-1]
bw, bh = x1 - x0, y1 - y0
norm = [((x - x0) / bw, 1 - (y - y0) / bh) for x, y in poly]
json.dump({'aspect': bw / bh, 'pts': [[round(u, 4), round(v, 4)] for u, v in norm]}, open('stil/img/outline.json', 'w'))
# granodiorite look: carved strokes (dark in the engraving) become pale grooves on dark stone
crop = a[y0:y1, x0:x1] / 255.0
m = mask[y0:y1, x0:x1]
lo, hi = np.percentile(crop[m], [3, 60])
groove = np.clip((hi - crop) / (hi - lo), 0, 1) ** 1.0
base = np.array([38, 40, 44], np.float32); pale = np.array([175, 172, 165], np.float32)
rng = np.random.default_rng(1)
speck = rng.normal(0, 5, crop.shape)[..., None]
rgb = base + speck + groove[..., None] * (pale - base)
out = Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8)).resize((1400, int(1400 * bh / bw)), Image.LANCZOS)
out.save('stil/img/stone_face.png'); print(out.size, len(norm))
