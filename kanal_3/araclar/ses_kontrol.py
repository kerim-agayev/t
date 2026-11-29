"""Cümle seslerini yazıya döker (faster-whisper), metin.json ile karşılaştırır; süre ve konuşma hızını ölçer.
(kanal_3/ içinde) PYTHONUTF8=1 uv run --no-project -p 3.13 --with faster-whisper python -X utf8 -I araclar/ses_kontrol.py <klasör> [--hedef ses] [--model base.en] [id ...]
Şüpheli cümle: --model small.en ile ikinci kez."""
import argparse
import difflib
import json
import re
import subprocess
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel

KOK = Path(__file__).resolve().parent.parent
a = argparse.ArgumentParser()
a.add_argument("klasor")
a.add_argument("idler", nargs="*")
a.add_argument("--hedef", default="ses")
a.add_argument("--model", default="base.en")
p = a.parse_args()
satir = json.loads((KOK / p.klasor / "metin.json").read_text(encoding="utf-8"))["cumleler"]
model = WhisperModel(p.model, device="cpu", compute_type="int8", cpu_threads=4)
SAYI = dict(zip("zero one two three four five six seven eight nine ten eleven twelve".split(), map(str, range(13))))


def sade(s):
    s = s.lower().replace("%", " percent").replace(",", "").replace("-", " ")
    return [SAYI.get(w, w) for w in re.findall(r"[a-z0-9]+", s)]


toplam = 0.0
for c in satir:
    if p.idler and c["id"] not in p.idler:
        continue
    ham = subprocess.run(["ffmpeg", "-v", "error", "-i", str(KOK / p.klasor / p.hedef / f"{c['id']}.mp3"), "-f", "f32le", "-ac", "1", "-ar", "16000", "-"],
                         capture_output=True, check=True).stdout          # av sürümünden bağımsız çözme
    parcalar, bilgi = model.transcribe(np.frombuffer(ham, np.float32).copy(), language="en", beam_size=3)
    duyulan = " ".join(x.text.strip() for x in parcalar)
    toplam += bilgi.duration
    x, y = sade(c["metin"]), sade(duyulan)
    es = difflib.SequenceMatcher(None, x, y)
    fark = [(op, " ".join(x[i1:i2]), " ".join(y[j1:j2])) for op, i1, i2, j1, j2 in es.get_opcodes() if op != "equal"]
    hiz = len(c["metin"]) / bilgi.duration
    bayrak = "KONTROL" if fark or hiz < 8.5 or hiz > 20 else "ok"
    print(f"{bayrak:7} {c['id']} {bilgi.duration:5.1f}s {hiz:4.1f}k/s benzerlik {es.ratio():.2f}", flush=True)
    if fark:
        print("        duyulan:", duyulan, flush=True)
print(f"toplam ses {toplam:.1f} s")
