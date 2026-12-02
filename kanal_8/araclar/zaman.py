"""Cümle seslerinden tek zaman çizelgesi: zaman.json, altyazi.srt, media/anlatim.wav (loudnorm).

(kanal_5/ içinde) .venv/Scripts/python araclar/zaman.py <klasör> [taslak|final]
taslak: ses_taslak/ içine ücretsiz edge-tts sesi üretir (metni değişen cümle yeniden üretilir).
final : ses/ içindeki ElevenLabs dosyalarını kullanır; eksik veya metni eskimiş dosya varsa durur.

<klasör>/sahneler.py: TEXT (sahne -> cümleler), SESLE (okunuş), isteğe bağlı ARA ({"Sahne_n": sn} cümleden
sonra ek mola; geri sayım gibi). Sahne sırası TEXT sırasıdır."""
import asyncio
import hashlib
import json
import subprocess
import sys
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
from pathlib import Path

import numpy as np

HIZ = 48000
GIRIS = 0.45          # video başı sessizlik
ARA_CUMLE = 0.30      # cümleler arası
ARA_SAHNE = 0.75      # sahneler arası
KUYRUK = 2.2          # video sonu
KARE = 1 / 15         # sahne sınırları 15 ve 30 fps karelerine oturur
TASLAK_SES = "en-US-AndrewNeural"
TASLAK_HIZ = "-13%"    # ölçü: kanal 2 sesi (eleven_v4) kırpılmış halde yaklaşık 14 karakter/sn

KOK = Path(__file__).resolve().parent.parent
klasor = (KOK / sys.argv[1]).resolve()
kip = sys.argv[2] if len(sys.argv) > 2 else "taslak"
sys.dont_write_bytecode = True
sys.path.insert(0, str(klasor))
import sahneler  # noqa: E402

TEXT = sahneler.TEXT
SESLE = getattr(sahneler, "SESLE", {})
ARA = getattr(sahneler, "ARA", {})
DUYGU = getattr(sahneler, "DUYGU", {})


def sesli(kimlik, metin):
    return SESLE.get(kimlik, metin)


async def taslak_uret(dizin):
    import edge_tts
    kayit = dizin / "taslak.json"
    yapilan = json.loads(kayit.read_text()) if kayit.exists() else {}
    for sahne, satirlar in TEXT.items():
        for i, metin in enumerate(satirlar):
            k = f"{sahne}_{i}"
            iz = hashlib.sha1(f"{TASLAK_SES}|{TASLAK_HIZ}|{sesli(k, metin)}".encode()).hexdigest()
            yol = dizin / f"{k}.mp3"
            if yapilan.get(k) == iz and yol.exists():
                continue
            for deneme in range(4):
                try:
                    await edge_tts.Communicate(sesli(k, metin), TASLAK_SES, rate=TASLAK_HIZ).save(str(yol))
                    break
                except Exception as e:  # ağ hatası: birkaç kez dene
                    if deneme == 3:
                        raise
                    print("tekrar", k, e)
                    await asyncio.sleep(3)
            yapilan[k] = iz
            kayit.write_text(json.dumps(yapilan, indent=1))
            print("ses", k, flush=True)


def final_denetle(dizin):
    """ElevenLabs dosyası bu metin için mi üretildi? (eleven.py'nin izi)"""
    import os
    kayit = dizin / "eleven.json"
    yapilan = json.loads(kayit.read_text()) if kayit.exists() else {}
    ses = os.environ.get("ELEVENLABS_VOICE_ID")
    kotu = []
    for sahne, satirlar in TEXT.items():
        for i, metin in enumerate(satirlar):
            k = f"{sahne}_{i}"
            if not (dizin / f"{k}.mp3").exists():
                kotu.append(k + " yok")
            elif ses:
                soylenen = f"{DUYGU.get(k, '')} {sesli(k, metin)}".strip()
                if yapilan.get(f"{k}.mp3") != hashlib.sha1(f"{ses}|eleven_v4|{soylenen}".encode()).hexdigest():
                    kotu.append(k + " eski")
    if not ses:
        print("uyarı: ELEVENLABS_VOICE_ID yok, ses dosyalarının güncelliği denetlenmedi")
    if kotu:
        sys.exit("final ses sorunlu: " + ", ".join(kotu))


def oku(yol):
    ham = subprocess.run(["ffmpeg", "-v", "error", "-i", str(yol), "-f", "f32le", "-ac", "1", "-ar", str(HIZ), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(ham, np.float32).copy()


def kirp(x):
    """Baştaki ve sondaki sessizliği at (10 ms pencere, -48 dBFS), küçük pay bırak."""
    n = HIZ // 100
    rms = np.sqrt(np.add.reduceat(x.astype(np.float64) ** 2, np.arange(0, len(x), n)) / n)
    dolu = np.flatnonzero(rms > 10 ** (-48 / 20))
    if not len(dolu):
        sys.exit("boş ses dosyası")
    a = max(0, dolu[0] * n - int(0.04 * HIZ))
    b = min(len(x), (dolu[-1] + 1) * n + int(0.12 * HIZ))
    y = x[a:b].copy()
    f = int(0.008 * HIZ)
    y[:f] *= np.linspace(0, 1, f)
    y[-f:] *= np.linspace(1, 0, f)
    return y


def hizala(t):
    return round(np.ceil(t / KARE - 1e-6) * KARE, 6)


def srt_zaman(t):
    ms = round(t * 1000)
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"


dizin = klasor / ("ses_taslak" if kip == "taslak" else "ses")
dizin.mkdir(exist_ok=True)
if kip == "taslak":
    asyncio.run(taslak_uret(dizin))
else:
    final_denetle(dizin)

cumleler, sahne_listesi, parcalar = [], [], []
t = 0.0
adlar = list(TEXT)
for s_no, ad in enumerate(adlar):
    s_bas = t
    t += GIRIS if s_no == 0 else ARA_SAHNE / 2
    for i, metin in enumerate(TEXT[ad]):
        k = f"{ad}_{i}"
        x = kirp(oku(dizin / f"{k}.mp3"))
        sure = len(x) / HIZ
        cumleler.append({"id": k, "sahne": ad, "i": i, "bas": round(t, 4), "son": round(t + sure, 4),
                         "ara": ARA.get(k, 0), "metin": metin})
        parcalar.append((t, x))
        t += sure + ARA.get(k, 0)
        if i < len(TEXT[ad]) - 1:
            t += ARA_CUMLE
    t += KUYRUK if s_no == len(adlar) - 1 else ARA_SAHNE / 2
    t = hizala(t)
    sahne_listesi.append({"ad": ad, "bas": round(s_bas, 6), "son": t})

toplam = t
iz = np.zeros(int(round(toplam * HIZ)), np.float32)
for bas, x in parcalar:
    a = int(round(bas * HIZ))
    iz[a:a + len(x)] += x[: len(iz) - a]

medya = klasor / "media"
medya.mkdir(exist_ok=True)
ham_yol = medya / "anlatim_ham.f32"
iz.tofile(ham_yol)
giris = ["-f", "f32le", "-ar", str(HIZ), "-ac", "1", "-i", str(ham_yol)]
hedef = "loudnorm=I=-16:TP=-1.5:LRA=11"
r = subprocess.run(["ffmpeg", "-hide_banner", *giris, "-af", hedef + ":print_format=json", "-f", "null", "-"],
                   capture_output=True, text=True, check=True).stderr
o = json.loads(r[r.rindex("{"):r.rindex("}") + 1])
ikinci = (f"{hedef}:measured_I={o['input_i']}:measured_TP={o['input_tp']}:measured_LRA={o['input_lra']}"
          f":measured_thresh={o['input_thresh']}:offset={o['target_offset']}:linear=true")
subprocess.run(["ffmpeg", "-v", "error", "-y", *giris, "-af", ikinci, "-ar", str(HIZ), "-c:a", "pcm_s16le",
                str(medya / "anlatim.wav")], check=True)
ham_yol.unlink()

veri = {"kip": kip, "sure": toplam, "sahneler": sahne_listesi, "cumleler": cumleler}
(klasor / "zaman.json").write_text(json.dumps(veri, indent=1, ensure_ascii=False), encoding="utf-8")
SATIR = 42   # subtitle: max 2 lines of 42 chars per cue


def bol(metin, sinir, ayirac):
    """Split at the last separator before the limit (sentence end first, then comma, then space)."""
    if len(metin) <= sinir:
        return [metin]
    for a in ayirac:
        k = metin.rfind(a, 0, sinir + 1)
        if k > sinir // 3:
            return [metin[:k + len(a)].strip()] + bol(metin[k + len(a):].strip(), sinir, ayirac)
    return [metin]


def ikiye(p):
    """One cue -> at most two balanced lines."""
    if len(p) <= SATIR:
        return p
    orta = len(p) // 2
    bosluk = [i for i, ch in enumerate(p) if ch == " "]
    k = min(bosluk, key=lambda i: abs(i - orta))
    return p[:k] + "\n" + p[k + 1:]


ipucu = []   # long lines become several cues, timed by character share
for c in cumleler:
    parca = bol(c["metin"], 2 * SATIR, ['. ', '? ', '! ', ': ', '; ', ', ', ' '])
    t0, d, n = c["bas"], c["son"] - c["bas"], sum(len(p) for p in parca)
    for p in parca:
        t1 = t0 + d * len(p) / n
        ipucu.append((t0, t1, ikiye(p)))
        t0 = t1
(klasor / "altyazi.srt").write_text("\n".join(
    f"{n}\n{srt_zaman(a)} --> {srt_zaman(b)}\n{m}\n" for n, (a, b, m) in enumerate(ipucu, 1)), encoding="utf-8")
karakter = sum(len(c["metin"]) for c in cumleler)
konusma = sum(c["son"] - c["bas"] for c in cumleler)
uzun = [m for _, _, m in ipucu if any(len(s) > SATIR + 8 for s in m.split("\n"))]
print(f"{kip}: {len(cumleler)} cümle, {karakter} karakter, süre {int(toplam // 60)}:{toplam % 60:04.1f}, "
      f"konuşma {konusma:.0f} sn ({karakter / konusma:.1f} k/sn)")
for s in sahne_listesi:
    print(f"  {int(s['bas'] // 60)}:{s['bas'] % 60:04.1f}  {s['ad']}  {s['son'] - s['bas']:.1f} sn")
if uzun:
    print("UYARI uzun altyazı satırı:", " | ".join(uzun))
