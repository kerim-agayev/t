"""sahneler.py + zaman.json -> SENARYO.md ve SESLENDIRME.md (elle düzenleme; sahneler.py değişince yeniden çalıştır).

(kanal_5/ içinde) .venv/Scripts/python araclar/belge.py <klasör>
"""
import importlib.util
import json
import sys
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
KOK = Path(__file__).resolve().parent.parent
klasor = (KOK / sys.argv[1]).resolve()
spec = importlib.util.spec_from_file_location("sahneler", klasor / "sahneler.py")
S = importlib.util.module_from_spec(spec)
spec.loader.exec_module(S)
zaman = json.loads((klasor / "zaman.json").read_text(encoding="utf-8"))
Z = {c["id"]: c for c in zaman["cumleler"]}
kimlikler = [f"{s}_{i}" for s, L in S.TEXT.items() for i in range(len(L))]

# ---- tutarlılık: eksik veya eskimiş kayıt varsa dur
sorun = []
for k in kimlikler:
    s, i = k.rsplit("_", 1)
    metin = S.TEXT[s][int(i)]
    if k not in Z:
        sorun.append(f"{k}: zaman.json'da yok")
    elif Z[k].get("metin", metin) != metin:
        sorun.append(f"{k}: zaman.json eski metin; zaman.py çalıştır")
    if k not in S.TABLO:
        sorun.append(f"{k}: TABLO satırı yok")
    if len(metin) > 135:
        sorun.append(f"{k}: {len(metin)} karakter (> 135)")
for sozluk, ad in ((S.DUYGU, "DUYGU"), (S.SESLE, "SESLE"), (S.TABLO, "TABLO"), (S.ARA, "ARA")):
    sorun += [f"{ad}: bilinmeyen kimlik {k}" for k in sozluk if k not in kimlikler]
etiketli = [k for k in kimlikler if k in S.DUYGU]
if len(etiketli) * 2 >= len(kimlikler):
    sorun.append("duygu etiketi cümlelerin yarısından az olmalı")
for a, b in zip(kimlikler, kimlikler[1:]):
    if a in S.DUYGU and S.DUYGU.get(b) == S.DUYGU[a]:
        sorun.append(f"{a}, {b}: aynı etiket art arda")
if sorun:
    sys.exit("\n".join(sorun))


def dk(t):
    return f"{int(t // 60)}:{t % 60:04.1f}"


def hucre(x):
    return x.replace("|", "\\|")


kar = sum(len(S.SESLE.get(k, S.TEXT[k.rsplit('_', 1)[0]][int(k.rsplit('_', 1)[1])])) for k in kimlikler)
etiket_kar = sum(len(v) + 1 for v in S.DUYGU.values())
sure_notu = "taslak ses (edge-tts); final süre ElevenLabs sesiyle değişir" if zaman["kip"] != "final" else "final ses"

m = [f"# Senaryo: {S.META['baslik']}", "",
     f"Süre {dk(zaman['sure'])} ({sure_notu}). {len(kimlikler)} cümle. Kaynak kodları: [ARASTIRMA.md](ARASTIRMA.md).", "",
     S.META["notlar"], "", "## Sahne akışı", "",
     "| # | Sahne | Süre | Kamera planı | Ekranda | Soru / bağ |", "|---|---|---|---|---|---|"]
for n, sah in enumerate(zaman["sahneler"], 1):
    ad = sah["ad"]
    bolum, kam, ekran, soru = S.SAHNE[ad]
    m.append(f"| {n} | {bolum} | {dk(sah['bas'])}-{dk(sah['son'])} | {hucre(kam)} | {hucre(ekran)} | {hucre(soru)} |")
m += ["", "## Cümle cümle: söz, ekran, kaynak", "",
      "| Kimlik | Zaman | Anlatım (İngilizce) | Ekranda | Kaynak |", "|---|---|---|---|---|"]
for k in kimlikler:
    s, i = k.rsplit("_", 1)
    ekran, kaynak = S.TABLO[k]
    m.append(f"| {k} | {dk(Z[k]['bas'])} | {hucre(S.TEXT[s][int(i)])} | {hucre(ekran)} | {hucre(kaynak)} |")
(klasor / "SENARYO.md").write_text("\n".join(m) + "\n", encoding="utf-8")

v = [f"# Seslendirme metni: {S.META['baslik']}", "",
     f"Model `eleven_v4`. Gönderilecek metin yaklaşık **{kar + etiket_kar} karakter** ({kar} metin + {etiket_kar} etiket). "
     f"{len(etiketli)}/{len(kimlikler)} cümlede duygu etiketi; etiket altyazıda görünmez. "
     "`→` ile gösterilen satır motora gönderilen okunuştur (sayılar yazıyla).", ""]
for s, L in S.TEXT.items():
    v += [f"## {S.SAHNE[s][0]}", ""]
    for i, metin in enumerate(L):
        k = f"{s}_{i}"
        etiket = f"`{S.DUYGU[k]}` " if k in S.DUYGU else ""
        v.append(f"{i + 1}. {etiket}{metin}")
        if k in S.SESLE:
            v.append(f"   → {S.SESLE[k]}")
        if k in S.ARA:
            v.append(f"   *(sonra {S.ARA[k]} sn sessizlik)*")
    v.append("")
(klasor / "SESLENDIRME.md").write_text("\n".join(v), encoding="utf-8")
print(f"SENARYO.md, SESLENDIRME.md yazıldı · {len(kimlikler)} cümle · {kar + etiket_kar} karakter · {dk(zaman['sure'])}")
