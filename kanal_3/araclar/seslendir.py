"""ElevenLabs sesi: <klasör>/metin.json cümleleri -> <klasör>/<hedef>/<id>.mp3 (eleven_v4, "duygu" etiketi yalnız sese).
(kanal_3/ içinde) ../kanal_2/.venv/Scripts/python.exe -B araclar/seslendir.py <klasör> <ses_id> [--hedef ses] [--anahtar ELEVENLABS_API_KEY] [id ...]
id verilmezse tüm cümleler. Anahtar t/.env içinden okunur. Aynı metin ve ses tekrar kredi harcamaz (<hedef>/eleven.json)."""
import argparse
import hashlib
import json
import sys
import urllib.error
import urllib.request
from pathlib import Path

KOK = Path(__file__).resolve().parent.parent
a = argparse.ArgumentParser()
a.add_argument("klasor")
a.add_argument("ses")
a.add_argument("idler", nargs="*")
a.add_argument("--hedef", default="ses")
a.add_argument("--anahtar", default="ELEVENLABS_API_KEY")
p = a.parse_args()

ortam = dict(s.strip().split("=", 1) for s in (KOK.parent / ".env").read_text(encoding="utf-8-sig").splitlines() if "=" in s and not s.startswith("#"))
anahtar = ortam.get(p.anahtar, "").strip().strip('"')
if not anahtar:
    sys.exit(f"{p.anahtar} t/.env içinde yok.")

satir = json.loads((KOK / p.klasor / "metin.json").read_text(encoding="utf-8"))["cumleler"]
bilinmeyen = set(p.idler) - {c["id"] for c in satir}
if bilinmeyen:
    sys.exit(f"metin.json içinde yok: {sorted(bilinmeyen)}")
hedef = KOK / p.klasor / p.hedef
hedef.mkdir(parents=True, exist_ok=True)
kayit = hedef / "eleven.json"
yapilan = json.loads(kayit.read_text()) if kayit.exists() else {}
harcanan = 0
for n, c in enumerate(satir):
    if p.idler and c["id"] not in p.idler:
        continue
    soylenen = f"{c.get('duygu', '')} {c['metin']}".strip()
    iz = hashlib.sha1(f"{p.ses}|eleven_v4|{soylenen}".encode()).hexdigest()
    dosya = hedef / f"{c['id']}.mp3"
    if yapilan.get(c["id"]) == iz and dosya.exists():
        continue
    govde = {"text": soylenen, "model_id": "eleven_v4",      # önceki/sonraki cümle tonlamayı tutarlı yapar
             "previous_text": satir[n - 1]["metin"] if n else "", "next_text": satir[n + 1]["metin"] if n + 1 < len(satir) else ""}
    istek = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{p.ses}?output_format=mp3_44100_128",
                                   data=json.dumps(govde).encode(), headers={"xi-api-key": anahtar, "Content-Type": "application/json"})
    try:
        veri = urllib.request.urlopen(istek, timeout=120).read()
    except urllib.error.HTTPError as e:
        sys.exit(f"{c['id']}: HTTP {e.code} {e.read()[:300]!r}")
    dosya.write_bytes(veri)
    yapilan[c["id"]] = iz
    kayit.write_text(json.dumps(yapilan, indent=1))
    harcanan += len(soylenen)
    print(c["id"], len(soylenen), "karakter", flush=True)
print(f"bitti; bu çalışmada {harcanan} karakter gönderildi")
