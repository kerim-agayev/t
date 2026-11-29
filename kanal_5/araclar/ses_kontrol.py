"""Her cümlenin sesini yazıya döker (faster-whisper), senaryoyla karşılaştırır; konuşma hızını, ses düzeyini
ve cümle içi sessizliği ölçer. (kanal_4/araclar/ses_kontrol.py'den uyarlandı.)

(kanal_5/ içinde) PYTHONUTF8=1 uv run --no-project -p 3.13 --with faster-whisper python -X utf8 -I araclar/ses_kontrol.py <klasör> [model] [Sahne_n ...]
model: base.en (varsayılan) | small.en (şüpheli cümleleri ikinci kez dinlemek için).

KONTROL: yazıya dökülen metin hem altyazı metninden hem SESLE'den farklı, ya da hız/düzey/sessizlik sıra dışı."""
import ast
import difflib
import re
import subprocess
import sys
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel

H = Path(__file__).resolve().parent.parent / sys.argv[1]
model_adi = sys.argv[2] if len(sys.argv) > 2 else "base.en"
secili = set(sys.argv[3:])
agac = ast.parse((H / "sahneler.py").read_text(encoding="utf-8"))
sozluk = {n.targets[0].id: ast.literal_eval(n.value) for n in agac.body
          if isinstance(n, ast.Assign) and getattr(n.targets[0], "id", "") in ("TEXT", "SESLE")}
TEXT, SESLE = sozluk["TEXT"], sozluk.get("SESLE", {})
model = WhisperModel(model_adi, device="cpu", compute_type="int8", cpu_threads=4)
SAYI = {w: str(i) for i, w in enumerate("zero one two three four five six seven eight nine ten".split())}


def sade(s):
    s = s.lower().replace("%", " percent").replace(",", "").replace("-", " ")
    return [SAYI.get(w, w) for w in re.findall(r"[a-z0-9]+", s)]


sonuc = []
for sahne, satirlar in TEXT.items():
    for i, metin in enumerate(satirlar):
        k = f"{sahne}_{i}"
        if secili and k not in secili:
            continue
        ham = subprocess.run(["ffmpeg", "-v", "error", "-i", str(H / "ses" / f"{k}.mp3"), "-f", "f32le", "-ac", "1", "-ar", "16000", "-"],
                             capture_output=True, check=True).stdout
        x = np.frombuffer(ham, np.float32).copy()
        parcalar, bilgi = model.transcribe(x, language="en", beam_size=3)
        duyulan = " ".join(p.text.strip() for p in parcalar)
        # 10 ms pencereler: baş/son sessizlik atılır, içteki en uzun sessizlik ve konuşma düzeyi ölçülür
        n = 160
        rms = np.sqrt(np.add.reduceat(x.astype(np.float64) ** 2, np.arange(0, len(x), n)) / n)
        dolu = np.flatnonzero(rms > 10 ** (-48 / 20))
        sure = (dolu[-1] - dolu[0] + 1) / 100
        ic = float(np.diff(dolu).max() - 1) / 100 if len(dolu) > 1 else 0.0
        duzey = 20 * np.log10(np.sqrt(np.mean(rms[rms > 10 ** (-40 / 20)] ** 2)))
        tepe = float(np.abs(x).max())
        oran, hedef = max((difflib.SequenceMatcher(None, sade(m), sade(duyulan)).ratio(), m)
                          for m in {metin, SESLE.get(k, metin)})
        a, b = sade(hedef), sade(duyulan)
        fark = [(op, " ".join(a[i1:i2]), " ".join(b[j1:j2]))
                for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b).get_opcodes() if op != "equal"]
        sonuc.append(dict(k=k, sure=sure, hiz=len(metin) / sure, ic=ic, duzey=duzey, tepe=tepe, oran=oran, fark=fark, duyulan=duyulan))
        print(f"{k:12} {sure:5.1f}s {len(metin) / sure:4.1f}k/s iç-sessizlik {ic:.2f}s düzey {duzey:6.1f} dB tepe {tepe:.2f} benzerlik {oran:.2f}", flush=True)
        if fark:
            print("      fark:", fark, flush=True)
            print("      duyulan:", duyulan, flush=True)

orta = float(np.median([s["duzey"] for s in sonuc]))
print(f"\n{len(sonuc)} cümle · toplam konuşma {sum(s['sure'] for s in sonuc):.1f} sn · ortanca düzey {orta:.1f} dB")
for s in sonuc:
    neden = []
    if s["oran"] < .995:
        neden.append(f"metin {s['oran']:.2f}")
    if not 8.5 <= s["hiz"] <= 20:
        neden.append(f"hız {s['hiz']:.1f}")
    if s["ic"] > 1.2:
        neden.append(f"iç sessizlik {s['ic']:.2f}s")
    if abs(s["duzey"] - orta) > 5:
        neden.append(f"düzey farkı {s['duzey'] - orta:+.1f} dB")
    if s["tepe"] >= .999:
        neden.append("kırpılma olabilir")
    if neden:
        print("KONTROL", s["k"], "·", ", ".join(neden))
