"""sahneler.py -> plan.json (sahne denetimi), SENARYO.md, SESLENDIRME.md ve metin denetimleri.

(kanal_6/ içinde) .venv/Scripts/python 001-stop-sign/belge.py
zaman.json varsa süreler tabloya eklenir."""
import json
import sys
from pathlib import Path

sys.dont_write_bytecode = True
sys.stdout.reconfigure(encoding="utf-8")
K = Path(__file__).resolve().parent
sys.path.insert(0, str(K))
import sahneler as s  # noqa: E402

kimlikler = [f"{a}_{i}" for a, v in s.TEXT.items() for i in range(len(v))]
metin = {f"{a}_{i}": t for a, v in s.TEXT.items() for i, t in enumerate(v)}
sorun = []
if set(kimlikler) != set(s.PLAN):
    sys.exit(f"PLAN eksik/fazla: {set(kimlikler) ^ set(s.PLAN)}")
for k, p in s.PLAN.items():
    sorun += [f"{k}: bilinmeyen kaynak {a}" for a in p["kaynak"].split() if a not in s.KAYNAK]
sorun += [f"{k}: {len(t)} karakter" for k, t in metin.items() if len(t) > 135]
etiketli = [k for k in kimlikler if k in s.DUYGU]
if len(etiketli) * 2 >= len(kimlikler):
    sorun.append("duygu etiketli cümle yarıdan az olmalı")
sorun += [f"art arda aynı etiket: {a} {b}" for a, b in zip(etiketli, etiketli[1:]) if s.DUYGU[a] == s.DUYGU[b]]
sorun += [f"DUYGU anahtarı yok: {k}" for k in s.DUYGU if k not in metin]
kartli = [k for k in kimlikler if s.PLAN[k]["duzen"] in ("kart", "yan-yana")]
if len(kartli) * 3 > len(kimlikler):
    sorun.append(f"kart / yan yana düzen üçte birden fazla: {len(kartli)}")
sorun += [f"ardışık aynı düzen ve hareket: {a} {b}" for a, b in zip(kimlikler, kimlikler[1:])
          if (s.PLAN[a]["duzen"], s.PLAN[a]["hareket"]) == (s.PLAN[b]["duzen"], s.PLAN[b]["hareket"])]

(K / "plan.json").write_text(json.dumps({k: {x: s.PLAN[k][x] for x in ("duzen", "hareket")} for k in kimlikler},
                                        ensure_ascii=False, indent=1), encoding="utf-8")

zaman = json.loads((K / "zaman.json").read_text(encoding="utf-8")) if (K / "zaman.json").exists() else None
if zaman and [c["metin"] for c in zaman["cumleler"]] != list(metin.values()):
    sorun.append("zaman.json eski: zaman.py yeniden çalıştırılmalı")
    zaman = None
an = {c["id"]: c for c in zaman["cumleler"]} if zaman else {}
karakter = sum(map(len, metin.values()))


def dk(t):
    return f"{int(t // 60)}:{int(t % 60):02}"


sure = f"{dk(zaman['sure'])} ({zaman['kip']} ses ile)" if zaman else "henüz ölçülmedi"
m = s.META
c = [f"# Senaryo: {m['baslik']}", "", "Bu dosya `sahneler.py` içinden `belge.py` ile üretilir; elle düzenleme.", "",
     f"- Omurga: {m['omurga']}", f"- Süre: {sure}; {len(kimlikler)} cümle, {karakter} karakter",
     f"- Kart / yan yana düzen: {len(kartli)}/{len(kimlikler)} cümle", f"- ABT: {m['abt']}", "", "## Kanca taslakları", ""]
c += [f"- **{a}:** \"{t}\" ({n})" for a, t, n in m["kanca"]]
c += ["", "## Döngü defteri", "", "| Açılan | Kapandığı yer |", "|---|---|"] + [f"| {a} | {b} |" for a, b in m["dongu"]]
c += ["", "## Bölümler", "", "| Başlangıç | Bölüm | Ne olur | Sonuç / yeni soru |", "|---|---|---|---|"]
for a, (ne, sonuc) in s.SAHNE.items():
    bas = dk(next(x["bas"] for x in zaman["sahneler"] if x["ad"] == a)) if zaman else "-"
    c.append(f"| {bas} | {a} | {ne} | {sonuc} |")
c += ["", "## Sahne tablosu (cümle başına)", "",
      "Damga: B = original document, Y = recreation (yeniden kurgu / temsili çizim), P = popular explanation, "
      "F = fotoğraf veya harita künyesi.", ""]
for a, v in s.TEXT.items():
    c += [f"### {a}", "", "| Cümle | An | Anlatım | Ekran | Düzen / hareket | Damga | Kaynak |", "|---|---|---|---|---|---|---|"]
    for i, t in enumerate(v):
        k = f"{a}_{i}"
        p = s.PLAN[k]
        c.append(f"| {k} | {dk(an[k]['bas']) if k in an else '-'} | {t} | {p['ekran']} | {p['duzen']} / {p['hareket']} "
                 f"| {p['damga']} | {p['kaynak']} |")
    c.append("")
c += ["## Kaynak anahtarları", ""] + [f"- **{a}:** {b}" for a, b in s.KAYNAK.items()]
(K / "SENARYO.md").write_text("\n".join(c) + "\n", encoding="utf-8")

etiket_krk = sum(len(s.DUYGU[k]) + 1 for k in etiketli)
sesli_krk = sum(len(s.SESLE.get(k, t)) for k, t in metin.items()) + etiket_krk
v = [f"# Seslendirme metni: {m['baslik']}", "", "Bu dosya `sahneler.py` içinden `belge.py` ile üretilir.", "",
     "- Model: `eleven_v4`. Ses 1. onayda seçilecek. **Onaydan önce ElevenLabs sesi üretilmez.**",
     f"- {len(kimlikler)} cümle; altyazı {karakter} karakter, ElevenLabs'e gidecek yaklaşık {sesli_krk} karakter "
     f"(okunuş yazılışı ve etiketler dahil); duygu etiketli cümle {len(etiketli)}.",
     "- Köşeli parantez yalnız sese gider. \"Ses\" satırı varsa ElevenLabs'e o yazılış gönderilir; altyazı asıl metindir.",
     "- Molalar: " + ", ".join(f"{k} sonrası {x:g} sn" for k, x in s.ARA.items()), ""]
for a, satirlar in s.TEXT.items():
    v += [f"## {a}", ""]
    for i, t in enumerate(satirlar):
        k = f"{a}_{i}"
        v.append(f"{i + 1}. " + (f"`{s.DUYGU[k]}` " if k in s.DUYGU else "") + t)
        if k in s.SESLE:
            v.append(f"   - Ses: {s.SESLE[k]}")
    v.append("")
(K / "SESLENDIRME.md").write_text("\n".join(v) + "\n", encoding="utf-8")
print(f"{len(kimlikler)} cümle, {karakter} karakter (altyazı), ElevenLabs'e ~{sesli_krk}; etiketli {len(etiketli)}; "
      f"kart/yan yana {len(kartli)}; süre {sure}")
print("sorun yok" if not sorun else "SORUN:\n  " + "\n  ".join(sorun))
