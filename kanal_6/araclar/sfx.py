"""Koddan üretilen ses efektleri (kâğıt, kalem, tık, rulo); anlatımın en az 18 dB altında. Hazır ses dosyası kullanılmaz.

(kanal_6/ içinde) .venv/Scripts/python araclar/sfx.py <klasör>
<klasör>/efekt.py: EFEKT = [(cümle_id, an, tür, süre_sn, kayma_sn)]
  an: "kesme" (sahne geçişi) | "son+N" (cümle bitiminden N sn sonra) | cümledeki bir sözcük (sahnedeki soz() ile aynı hesap)
  tür: kagit | kalem | tik | rulo
Girdi: zaman.json, media/anlatim.wav. Çıktı: media/karisim.wav ve media/karisim.json (video.py bunu denetler)."""
import hashlib
import json
import sys
import wave
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
from pathlib import Path

import numpy as np

ALTINDA_DB = 22.0      # her efektin RMS düzeyi konuşma RMS'inin bu kadar altında
KOK = Path(__file__).resolve().parent.parent
klasor = (KOK / sys.argv[1]).resolve()
sys.dont_write_bytecode = True
sys.path.insert(0, str(klasor))
from efekt import EFEKT  # noqa: E402

zaman = json.loads((klasor / "zaman.json").read_text(encoding="utf-8"))
C = zaman["cumleler"]
sira = {c["id"]: i for i, c in enumerate(C)}
anlatim_yol = klasor / "media/anlatim.wav"
with wave.open(str(anlatim_yol), "rb") as w:
    assert w.getsampwidth() == 2 and w.getnchannels() == 1
    HIZ = w.getframerate()
    ses = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768

konusma = np.concatenate([ses[int(c["bas"] * HIZ):int(c["son"] * HIZ)] for c in C])
konusma_db = 20 * np.log10(np.sqrt(np.mean(konusma ** 2)))


def an_hesapla(kimlik, an, kayma):
    i = sira[kimlik]
    c = C[i]
    if an == "kesme":
        t = c["bas"] - min(0.28, (c["bas"] - C[i - 1]["son"]) / 2)
    elif an.startswith("son+"):
        t = c["son"] + float(an[4:])
    else:
        yer = c["metin"].lower().index(an.lower())          # sözcük yoksa durur
        t = c["bas"] + yer / len(c["metin"]) * (c["son"] - c["bas"]) * 0.96
    return t + kayma


def bant(x, alt, ust):
    """FFT ile yumuşak kenarlı bant geçiren süzgeç."""
    F = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / HIZ)
    maske = 1 / (1 + (alt / np.maximum(f, 1)) ** 6) / (1 + (f / ust) ** 6)
    return np.fft.irfft(F * maske, len(x))


def yumusat(x, n):
    return np.convolve(x, np.ones(n) / n, mode="same")


def kenar(x, giris, cikis):
    a, b = int(giris * HIZ), int(cikis * HIZ)
    x[:a] *= np.linspace(0, 1, a)
    x[-b:] *= np.linspace(1, 0, b)
    return x


def uret(tur, sure, r):
    n = int(sure * HIZ)
    t = np.arange(n) / HIZ
    g = r.standard_normal(n)
    if tur == "kagit":                       # taneli hışırtı, ortada yükselir
        tane = yumusat((r.random(n) > 0.997).astype(float), int(0.006 * HIZ))
        x = bant(g, 900, 7000) * (0.25 + tane / (tane.max() + 1e-9)) * np.sin(np.pi * t / sure) ** 1.5
    elif tur == "kalem":                     # keçeli uç sürtmesi
        titreme = 0.7 + 0.3 * np.sin(2 * np.pi * 23 * t + 2 * np.sin(2 * np.pi * 3.1 * t))
        x = kenar(bant(g, 1800, 5200) * titreme, 0.03, 0.12)
    elif tur == "tik":                       # yumuşak geri sayım tıkı
        x = (np.sin(2 * np.pi * 1150 * t) + 0.35 * bant(g, 1500, 4000)) * np.exp(-t / 0.012)
        x = kenar(x, 0.002, 0.005)
    elif tur == "rulo":                      # boya rulosu: alçak, dalgalı
        x = kenar(bant(g, 180, 1100) * (0.65 + 0.35 * np.sin(2 * np.pi * 8.5 * t)), 0.12, 0.25)
    else:
        raise ValueError(tur)
    return x


r = np.random.default_rng(6)
efekt = np.zeros_like(ses)
liste = []
for kimlik, an, tur, sure, kayma in EFEKT:
    t = an_hesapla(kimlik, an, kayma)
    x = uret(tur, 0.06 if tur == "tik" else sure, r)
    etkin = x[np.abs(x) > 0.02 * np.abs(x).max()] if tur == "tik" else x
    x *= 10 ** ((konusma_db - ALTINDA_DB) / 20) / np.sqrt(np.mean(etkin ** 2))
    a = max(0, int(t * HIZ))
    b = min(len(ses), a + len(x))
    efekt[a:b] += x[:b - a]
    liste.append({"t": round(t, 3), "cumle": kimlik, "tur": tur, "tepe_db": round(float(20 * np.log10(np.abs(x).max())), 1)})

karisim = ses + efekt
tepe = np.abs(karisim).max()
if tepe > 0.999:
    sys.exit(f"karışım kırpılıyor (tepe {tepe:.3f})")
with wave.open(str(klasor / "media/karisim.wav"), "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(HIZ)
    w.writeframes((karisim * 32767).round().astype(np.int16).tobytes())
(klasor / "media/karisim.json").write_text(json.dumps(
    {"anlatim_sha1": hashlib.sha1(anlatim_yol.read_bytes()).hexdigest(), "konusma_rms_db": round(float(konusma_db), 1),
     "efektler": liste}, indent=1, ensure_ascii=False), encoding="utf-8")
print(f"{len(liste)} efekt; konuşma RMS {konusma_db:.1f} dB, efekt RMS {konusma_db - ALTINDA_DB:.1f} dB "
      f"(tepeler {min(e['tepe_db'] for e in liste)} … {max(e['tepe_db'] for e in liste)} dB); karışım tepesi {20 * np.log10(tepe):.2f} dBFS")
