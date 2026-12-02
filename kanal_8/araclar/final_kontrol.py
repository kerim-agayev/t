"""Video denetimi (taslak ya da final). (kanal_4/araclar/final_kontrol.py'den uyarlandı.)

(kanal_5/ içinde)
kare    : .venv/Scripts/python araclar/final_kontrol.py <klasör> kare   [video]  -> her cümlenin sonundaki kare
aralik  : .venv/Scripts/python araclar/final_kontrol.py <klasör> aralik [video]  -> 3.5 sn'de bir kare (hareket, geçiş)
teknik  : .venv/Scripts/python araclar/final_kontrol.py <klasör> teknik [video]  -> tam çözme, siyah/donuk kare,
          sessizlik (cümle içine düşen), ses düzeyi (ebur128)
senkron : PYTHONUTF8=1 uv run --no-project -p 3.13 --with faster-whisper python -X utf8 -I araclar/final_kontrol.py <klasör> senkron [video]
[video] varsayılan video.mp4; sayfalar <klasör>/media/kontrol_<video adı>/ içine yazılır."""
import difflib
import json
import re
import subprocess
import sys
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
H = Path(__file__).resolve().parent.parent / sys.argv[1]
kip = sys.argv[2]
V = H / (sys.argv[3] if len(sys.argv) > 3 else "video.mp4")
S = H / "media" / f"kontrol_{V.stem}"
Z = json.loads((H / "zaman.json").read_text(encoding="utf-8"))


def sn(x):
    h, m, s = x.replace(",", ".").split(":")
    return int(h) * 3600 + int(m) * 60 + float(s)


bloklar = [b.split("\n") for b in (H / "altyazi.srt").read_text(encoding="utf-8").strip().split("\n\n")]
srt = [(sn(b[1].split(" --> ")[0]), sn(b[1].split(" --> ")[1]), " ".join(b[2:])) for b in bloklar]


def sayfalar(anlar, ad):
    from PIL import Image, ImageDraw, ImageFont
    S.mkdir(parents=True, exist_ok=True)
    yazi = ImageFont.truetype("C:/Windows/Fonts/segoeui.ttf", 18)
    kareler = []
    for n, (t, isim) in enumerate(anlar):
        yol = S / f"{ad}_{n:03d}.png"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{t:.3f}", "-i", str(V), "-frames:v", "1",
                        "-vf", "scale=480:270", str(yol)], check=True)
        kareler.append((isim, yol))
    for k in range(0, len(kareler), 15):
        grup = kareler[k:k + 15]
        sayfa = Image.new("RGB", (3 * 488 + 8, (len(grup) + 2) // 3 * 300 + 8), (60, 60, 60))
        d = ImageDraw.Draw(sayfa)
        for n, (isim, yol) in enumerate(grup):
            x, y = 8 + (n % 3) * 488, 8 + (n // 3) * 300
            sayfa.paste(Image.open(yol), (x, y))
            d.text((x + 4, y + 272), isim, font=yazi, fill=(255, 255, 255))
        sayfa.save(S / f"{ad}_sayfa_{k // 15 + 1:02d}.png")
    for _, yol in kareler:
        yol.unlink()
    print(len(kareler), "kare ->", S, f"({(len(kareler) + 14) // 15} sayfa)")


def ffmpeg_gunluk(*arg):
    return subprocess.run(["ffmpeg", "-hide_banner", "-nostats", *arg, "-f", "null", "-"], capture_output=True, text=True,
                          encoding="utf-8", errors="replace", check=True).stderr


if kip == "kare":
    sayfalar([(c["son"] - .12, f"{c['id']}  @{c['son']:.1f}s") for c in Z["cumleler"]], "cumle")
elif kip == "aralik":
    anlar, t = [], 1.0
    while t < Z["sure"] - .1:
        c = max((c for c in Z["cumleler"] if c["bas"] <= t), key=lambda c: c["bas"], default=Z["cumleler"][0])
        anlar.append((t, f"{t:.1f}s  {c['id']}"))
        t += 3.5
    sayfalar(anlar, "aralik")
elif kip == "teknik":
    hata = subprocess.run(["ffmpeg", "-v", "error", "-i", str(V), "-f", "null", "-"], capture_output=True, text=True,
                          errors="replace").stderr.strip()
    print("tam çözme:", "hatasız" if not hata else hata[:600])
    bilgi = json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries",
                       "stream=codec_name,width,height,r_frame_rate,duration:format=duration,size", "-of", "json", str(V)]))
    print("akışlar:", bilgi["streams"])
    print(f"süre {float(bilgi['format']['duration']):.2f} sn (çizelge {Z['sure']:.2f}) · boyut {int(bilgi['format']['size']) / 1e6:.1f} MB")
    g = ffmpeg_gunluk("-i", str(V), "-an", "-vf", "blackdetect=d=0.4:pic_th=0.985:pix_th=0.06,freezedetect=n=-60dB:d=2")
    siyah = re.findall(r"black_start:([\d.]+) black_end:([\d.]+)", g)
    donuk = list(zip(re.findall(r"freeze_start: ([\d.]+)", g), re.findall(r"freeze_duration: ([\d.]+)", g)))
    nerede = lambda t: max((c["id"] for c in Z["cumleler"] if c["bas"] <= t), key=lambda k: next(c["bas"] for c in Z["cumleler"] if c["id"] == k), default="baş")
    print("siyah bölüm:", [(a, b, nerede(float(a))) for a, b in siyah] or "yok")
    print("donuk bölüm (≥2 sn):", [(a, d, nerede(float(a))) for a, d in donuk] or "yok")
    g = ffmpeg_gunluk("-i", str(V), "-vn", "-af", "silencedetect=noise=-45dB:d=0.7,ebur128=peak=true")
    bas = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", g)]
    son = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", g)] + [float(bilgi["format"]["duration"])]
    ic = []
    for a, b in zip(bas, son):
        for c in Z["cumleler"]:
            ortak = min(b, c["son"]) - max(a, c["bas"])
            if ortak > 0.7:
                ic.append((c["id"], round(a, 2), round(b, 2)))
    uzun = [(round(a, 2), round(b - a, 2), nerede(a)) for a, b in zip(bas, son) if b - a > 1.3]
    print("1.3 sn'den uzun sessizlik:", uzun or "yok")
    print("cümle içine düşen sessizlik (>0.7 sn):", ic or "yok")
    ozet = g[g.rindex("Summary:"):]
    print(" · ".join(x.strip() for x in ozet.splitlines() if re.search(r"^\s*(I|LRA|Peak):", x)))
else:
    import numpy as np
    from faster_whisper import WhisperModel
    ham = subprocess.run(["ffmpeg", "-v", "error", "-i", str(V), "-vn", "-f", "f32le", "-ac", "1", "-ar", "16000", "-"],
                         capture_output=True, check=True).stdout
    ses = np.frombuffer(ham, np.float32).copy()
    model = WhisperModel("base.en", device="cpu", compute_type="int8", cpu_threads=4)

    def sade(s):
        return re.findall(r"[a-z0-9]+", s.lower().replace(",", ""))

    sorun = 0
    for n, (a, b, metin) in enumerate(srt):
        parca = ses[max(0, int((a - .05) * 16000)):int((b + .05) * 16000)]
        p = list(model.transcribe(parca, language="en", beam_size=3, word_timestamps=True)[0])
        duyulan = " ".join(x.text.strip() for x in p)
        sozcuk = [w for x in p for w in (x.words or [])]
        bas = sozcuk[0].start - .05 if sozcuk else 9
        oran = difflib.SequenceMatcher(None, sade(metin), sade(duyulan)).ratio()
        if oran < .85 or bas > .8:
            sorun += 1
            print(f"KONTROL {n + 1} @{a:.2f}-{b:.2f} benzerlik {oran:.2f} ilk-soz {bas:.2f}s\n   metin  : {metin}\n   duyulan: {duyulan}", flush=True)
    print(f"{len(srt)} cümle denetlendi, sorunlu {sorun}; son altyazı bitişi {srt[-1][1]:.2f}s, ses uzunluğu {len(ses) / 16000:.2f}s")
