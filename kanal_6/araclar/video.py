"""Sahne sahne render, yeniden kodlamadan birleştirme, anlatım sesini ekleme. Bilgisayarı uyanık tutar.

(kanal_5/ içinde) .venv/Scripts/python -u araclar/video.py <klasör> taslak|final [--boy 1920x1080] [--fps 30]
                  [--sahne Ad ...]   yalnız bu sahneleri yeniden üret (diğerleri media/<kip>/ içinden alınır)
                  [--olc Ad]         tek sahneyi üret, süreyi ölç, birleştirme
taslak: 640x360, 15 fps -> taslak.mp4 · final: 1920x1080, 30 fps -> video.mp4"""
import ctypes
import hashlib
import json
import subprocess
import sys
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
import time
from pathlib import Path

KOK = Path(__file__).resolve().parent.parent
a = sys.argv[1:]
klasor = (KOK / a[0]).resolve()
kip = a[1]


def sec(ad, varsayilan):
    return a[a.index(ad) + 1] if ad in a else varsayilan


boy = sec("--boy", "640x360" if kip == "taslak" else "1920x1080")
fps = int(sec("--fps", "15" if kip == "taslak" else "30"))
w, h = boy.split("x")
olc = sec("--olc", None)
secili = a[a.index("--sahne") + 1:] if "--sahne" in a else None
zaman = json.loads((klasor / "zaman.json").read_text(encoding="utf-8"))
if kip == "final" and zaman["kip"] != "final":
    sys.exit("zaman.json taslak sesten; önce: zaman.py <klasör> final")
medya = klasor / "media" / f"{kip}_{boy}_{fps}"
medya.mkdir(parents=True, exist_ok=True)

if sys.platform == "win32":
    ctypes.windll.kernel32.SetThreadExecutionState(0x80000000 | 0x00000001)  # iş bitene dek uyuma
bas = time.time()
try:
    parcalar = []
    for s in zaman["sahneler"]:
        yol = medya / f"{s['ad']}.mp4"
        parcalar.append(yol)
        if (olc and s["ad"] != olc) or (secili is not None and s["ad"] not in secili):
            continue
        t0 = time.time()
        r = subprocess.run(["node", str(KOK / "araclar/render.mjs"), str(klasor / "index.html"), "--out", str(yol),
                            "--start", f"{s['bas']:.6f}", "--end", f"{s['son']:.6f}", "--fps", str(fps), "--width", w, "--height", h,
                            "--crf", "28" if kip == "taslak" else "18", "--preset", "veryfast", "--timeout", "180"])
        if r.returncode:
            sys.exit(f"{s['ad']} üretilemedi")
        n = round((s["son"] - s["bas"]) * fps)
        gecen = time.time() - t0
        print(f"sahne {s['ad']}: {n} kare, {gecen:.0f} sn, {n / gecen:.2f} kare/sn", flush=True)
    if not olc:
        eksik = [p.name for p in parcalar if not p.exists()]
        if eksik:
            sys.exit("eksik sahne: " + ", ".join(eksik))
        for s, p in zip(zaman["sahneler"], parcalar):          # eski çizelgeden kalan parça karışmasın
            n = int(subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "v:0", "-count_packets",
                                             "-show_entries", "stream=nb_read_packets", "-of", "default=nw=1:nk=1", str(p)], text=True).split()[0])
            if n != round((s["son"] - s["bas"]) * fps):
                sys.exit(f"{p.name}: kare sayısı çizelgeyle uyuşmuyor, sahneyi yeniden üret")
        liste = medya / "liste.txt"
        liste.write_text("".join(f"file '{p.as_posix()}'\n" for p in parcalar), encoding="utf-8")
        cikti = klasor / ("taslak.mp4" if kip == "taslak" else "video.mp4")
        sesyolu = klasor / "media/anlatim.wav"
        if (klasor / "efekt.py").exists():                      # efektli karışım güncel anlatımdan mı üretilmiş?
            kayit = klasor / "media/karisim.json"
            iz = hashlib.sha1(sesyolu.read_bytes()).hexdigest()
            if not kayit.exists() or json.loads(kayit.read_text(encoding="utf-8"))["anlatim_sha1"] != iz:
                sys.exit("ses efekti karışımı yok veya eski; önce: sfx.py <klasör>")
            sesyolu = klasor / "media/karisim.wav"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(liste), "-i", str(sesyolu),
                        "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart",
                        "-shortest", str(cikti)], check=True)
        print("OK", cikti)
finally:
    if sys.platform == "win32":
        ctypes.windll.kernel32.SetThreadExecutionState(0x80000000)
print(f"toplam {(time.time() - bas) / 60:.1f} dk")
