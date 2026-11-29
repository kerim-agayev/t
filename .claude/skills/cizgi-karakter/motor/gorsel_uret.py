"""Gemini API ile karakter pozu üretmeyi dener. t/ içinde:
python -X utf8 .claude/skills/cizgi-karakter/motor/gorsel_uret.py <referans.png> <çıktı.png> "<poz tarifi>"
Anahtar yalnız t/.env içindeki GEMINI_API_KEY'den okunur, yazdırılmaz. Ücretli hesapta her görsel ücretlidir: önce onay al."""
import base64
import json
import sys
import urllib.error
import urllib.request
from pathlib import Path

if len(sys.argv) != 4:
    sys.exit(__doc__)
referans, cikti, poz = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3]
T = Path(__file__).resolve().parents[4]
env = dict(s.split("=", 1) for s in (T / ".env").read_text(encoding="utf-8-sig").splitlines() if "=" in s)
anahtar = env.get("GEMINI_API_KEY", "").strip().strip("\"'")
if not anahtar:
    sys.exit("t/.env içinde GEMINI_API_KEY yok")
KOK = "https://generativelanguage.googleapis.com/v1beta/"


def iste(yol, govde=None):
    r = urllib.request.Request(KOK + yol, data=json.dumps(govde).encode() if govde else None,
                               headers={"x-goog-api-key": anahtar, "Content-Type": "application/json"})
    try:
        return 200, json.load(urllib.request.urlopen(r, timeout=180))
    except urllib.error.HTTPError as e:
        metin = e.read().decode("utf-8", "replace").replace(anahtar, "***")
        try:
            h = json.loads(metin)["error"]
            return e.code, f"{h.get('status')}: {h.get('message', '')[:420]}"
        except Exception:
            return e.code, metin[:300]


kod, d = iste("models?pageSize=1000")
if kod != 200:
    sys.exit(f"model listesi alınamadı: HTTP {kod} {d}")
adlar = [m["name"].split("/")[-1] for m in d.get("models", []) if "generateContent" in m.get("supportedGenerationMethods", [])]
gorsel = [a for a in adlar if "image" in a.lower() or "banana" in a.lower()]
print(f"anahtar geçerli; {len(d.get('models', []))} model, görsel modelleri: {', '.join(gorsel) or 'yok'}")
istem = ("Same character, same line style and colours, full body, plain white background, one image, no text. "
         f"Pose: {poz}.")
govde = {"contents": [{"parts": [{"inline_data": {"mime_type": "image/png", "data": base64.b64encode(referans.read_bytes()).decode()}},
                                 {"text": istem}]}],
         "generationConfig": {"responseModalities": ["IMAGE"]}}
# ucuzdan pahalıya sırala; "pro" en sona
for ad in sorted(gorsel, key=lambda a: ("pro" in a, "lite" not in a, a)):
    kod, d = iste(f"models/{ad}:generateContent", govde)
    if kod != 200:
        print(f"{ad}: HTTP {kod} {d}")
        continue
    for p in d.get("candidates", [{}])[0].get("content", {}).get("parts", []):
        veri = p.get("inlineData") or p.get("inline_data")
        if veri:
            cikti.parent.mkdir(parents=True, exist_ok=True)
            cikti.write_bytes(base64.b64decode(veri["data"]))
            print(f"{ad}: görsel üretildi ({veri.get('mimeType', '')}) -> {cikti}")
            sys.exit(0)
    print(f"{ad}: yanıtta görsel yok: {json.dumps(d)[:300]}")
sys.exit("hiçbir görsel modeli bu anahtarla görsel üretmedi")
