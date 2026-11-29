"""Bitmiş videonun denetimi: cümle kareleri, sahne geçişleri, ses yeri ve yazıya dökerek senkron.
(kanal_3/ içinde) PYTHONUTF8=1 uv run --no-project -p 3.13 --with faster-whisper --with pillow python -X utf8 -I araclar/final_kontrol.py <klasör> [kare|ses|dokum] [--model base.en]
Çıktılar: <klasör>/sahne/stills/final/ (s01.png..., gecis01.png..., dokum.json)"""
import argparse
import difflib
import json
import re
import subprocess
from pathlib import Path

import numpy as np

KOK = Path(__file__).resolve().parent.parent
a = argparse.ArgumentParser()
a.add_argument("klasor")
a.add_argument("is_", nargs="*")
a.add_argument("--model", default="base.en")
p = a.parse_args()
K = KOK / p.klasor
VIDEO = K / "video.mp4"
CIKTI = K / "sahne/stills/final"
CIKTI.mkdir(parents=True, exist_ok=True)
L = json.loads((K / "sahne/sahne.json").read_text(encoding="utf-8"))["cumleler"]
ISLER = p.is_ or ["kare", "ses", "dokum"]


def pcm(yol, oran=16000):
    ham = subprocess.run(["ffmpeg", "-v", "error", "-i", str(yol), "-f", "f32le", "-ac", "1", "-ar", str(oran), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(ham, np.float32).copy()


def sayfalar(anlar, ad, adet, sutun):
    """anlar: [(etiket, saniye)] -> videodan o kareler, etiketli sayfalar."""
    from PIL import Image, ImageDraw, ImageFont
    no = [round(t * 30) for _, t in anlar]
    sec = "+".join(f"eq(n\\,{n})" for n in sorted(set(no)))
    for eski in CIKTI.glob("_k*.png"):
        eski.unlink()
    subprocess.run(["ffmpeg", "-v", "error", "-i", str(VIDEO), "-an", "-vf", f"select='{sec}',scale=640:360",
                    "-fps_mode", "passthrough", str(CIKTI / "_k%04d.png")], check=True)
    yer = {n: CIKTI / f"_k{i + 1:04d}.png" for i, n in enumerate(sorted(set(no)))}
    F = ImageFont.truetype("arialbd.ttf", 20)
    for i in range(0, len(anlar), adet):
        parca = anlar[i:i + adet]
        im = Image.new("RGB", (sutun * 640, -(-len(parca) // sutun) * 360), "red")
        for j, ((etiket, t), n) in enumerate(zip(parca, no[i:i + adet])):
            k = Image.open(yer[n]).convert("RGB").resize((636, 356))
            d = ImageDraw.Draw(k)
            d.rectangle([0, k.height - 26, 12 + d.textlength(etiket, F), k.height], fill="black")
            d.text((6, k.height - 24), etiket, font=F, fill="white")
            im.paste(k, (j % sutun * 640 + 2, j // sutun * 360 + 2))
        im.save(CIKTI / f"{ad}{i // adet + 1:02}.png")
    for eski in CIKTI.glob("_k*.png"):
        eski.unlink()
    print(f"{ad}: {len(anlar)} kare, {-(-len(anlar) // adet)} sayfa")


if "kare" in ISLER:
    sayfalar([(q["id"], q["son"] - .02) for q in L], "s", 12, 3)
    gecis = []
    for once, sonra in zip(L, L[1:]):
        if once["id"].rstrip("0123456789") != sonra["id"].rstrip("0123456789"):
            gecis += [(f"{once['id']}>{sonra['id']} {d:+.2f}", sonra["bas"] + d) for d in (-.45, -.15, .15, .6)]
    sayfalar(gecis, "gecis", 16, 4)

if "ses" in ISLER:                                  # her cümle sesi videoda doğru yerde mi (çapraz ilinti)
    o = 8000
    tam = pcm(VIDEO, o)
    kotu = 0
    kayma = []
    for q in L:
        s = pcm(K / "ses" / f"{q['id']}.mp3", o)
        pay = int(.6 * o)
        b = max(0, int(q["bas"] * o) - pay)
        bolge = tam[b:int(q["bas"] * o) + len(s) + pay]
        n = len(bolge) + len(s)
        c = np.fft.irfft(np.fft.rfft(bolge, n) * np.conj(np.fft.rfft(s, n)), n)[:max(1, len(bolge) - len(s) + 1)]
        i = int(np.argmax(c))
        r = float(c[i] / (np.linalg.norm(s) * np.linalg.norm(bolge[i:i + len(s)]) + 1e-9))
        d = (b + i) / o - q["bas"]
        kayma.append(abs(d))
        if abs(d) > .08 or r < .9:
            kotu += 1
            print(f"  SES {q['id']} kayma {d:+.3f}s ilinti {r:.2f}")
    print(f"ses yeri: {len(L)} cümle, sorunlu {kotu}, en büyük kayma {max(kayma):.3f}s, video sesi {len(tam) / o:.1f}s")

parca_idler = [x for x in ISLER if x not in ("kare", "ses", "dokum")]
if parca_idler:                                     # yalnız bu cümlelerin videodaki aralığı yeniden dökülür
    from faster_whisper import WhisperModel
    m = WhisperModel(p.model, device="cpu", compute_type="int8", cpu_threads=4)
    tam = pcm(VIDEO)
    for q in L:
        if q["id"] in parca_idler:
            kes = tam[int((q["bas"] - .2) * 16000):int((q["son"] + .2) * 16000)]
            s, _ = m.transcribe(kes, language="en", beam_size=3, condition_on_previous_text=False)
            print(f"PARCA {q['id']}\n  metin:   {q['metin']}\n  duyulan: {' '.join(x.text.strip() for x in s)}", flush=True)

if "dokum" in ISLER:                                # videonun sesi yazıya dökülür, sözcük zamanları cümle aralığıyla karşılaştırılır
    from faster_whisper import WhisperModel
    SAYI = dict(zip("zero one two three four five six seven eight nine ten eleven twelve".split(), map(str, range(13))))

    def sade(s):
        s = s.lower().replace("%", " percent").replace(",", "").replace("-", " ")
        return [SAYI.get(w, w) for w in re.findall(r"[a-z0-9]+", s)]

    m = WhisperModel(p.model, device="cpu", compute_type="int8", cpu_threads=4)
    parcalar, _ = m.transcribe(pcm(VIDEO), language="en", beam_size=3, word_timestamps=True, condition_on_previous_text=False)
    duyulan = [(w, x.start, x.end) for s in parcalar for x in s.words for w in sade(x.word)]
    (CIKTI / "dokum.json").write_text(json.dumps(duyulan), encoding="utf-8")
    beklenen = [(w, i) for i, q in enumerate(L) for w in sade(q["metin"])]
    es = difflib.SequenceMatcher(None, [w for w, _ in beklenen], [d[0] for d in duyulan], autojunk=False)
    bul = {}
    for i, j, n in es.get_matching_blocks():
        for k in range(n):
            bul[i + k] = duyulan[j + k]
    for op, i1, i2, j1, j2 in es.get_opcodes():
        if op != "equal":
            ids = sorted({L[beklenen[i][1]]["id"] for i in range(i1, i2)}) or [L[beklenen[min(i1, len(beklenen) - 1)][1]]["id"]]
            t = duyulan[min(j1, len(duyulan) - 1)][1]
            print(f"  FARK {','.join(ids)} @{t:.1f}s: '{' '.join(w for w, _ in beklenen[i1:i2])}' -> '{' '.join(d[0] for d in duyulan[j1:j2])}'")
    disari = 0
    for i, q in enumerate(L):
        z = [bul[j] for j, (_, c) in enumerate(beklenen) if c == i and j in bul]
        top = sum(c == i for _, c in beklenen)
        if not z:
            print(f"  ZAMAN {q['id']}: hiç sözcük eşleşmedi")
            disari += 1
            continue
        d1, d2 = z[0][1] - q["bas"], z[-1][2] - q["son"]
        orta_disari = [x for x in z if not q["bas"] - .35 <= (x[1] + x[2]) / 2 <= q["son"] + .35]
        if orta_disari or len(z) < .7 * top:
            disari += 1
            print(f"  ZAMAN {q['id']}: baş {d1:+.2f}s son {d2:+.2f}s eşleşen {len(z)}/{top} aralık dışı {[x[0] for x in orta_disari]}")
    print(f"döküm: {len(bul)}/{len(beklenen)} sözcük eşleşti, zamanı şüpheli cümle {disari}")
