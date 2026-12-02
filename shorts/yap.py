"""Build a vertical Short: Manim scene (native 1080x1920) -> word timestamps -> burned word-by-word captions -> -14 LUFS.
  uv run --no-project -p 3.13 --with faster-whisper python -X utf8 shorts/yap.py <short folder> <Scene> [kare]
  uv run ... shorts/yap.py kelime <mp3>        # print word times (to pick a cut point)
<short folder> holds dikey.py (scenes) and gets <scene>.mp4 / .srt. 'kare' = 270x480 draft at 10 fps for stills."""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PY = ROOT / "kanal/.venv/Scripts/python.exe"          # manim lives in the channel 1 venv
FF = ["ffmpeg", "-y", "-v", "error"]


def kelimeler(dosya):
    import numpy as np
    from faster_whisper import WhisperModel
    ham = subprocess.run(["ffmpeg", "-v", "error", "-i", str(dosya), "-vn", "-f", "f32le", "-ac", "1", "-ar", "16000", "-"],
                         capture_output=True, check=True).stdout
    model = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=4)
    seg, _ = model.transcribe(np.frombuffer(ham, np.float32).copy(), language="en", beam_size=5, word_timestamps=True)
    return [(w.word.strip(), w.start, w.end) for s in seg for w in s.words]


def duzelt(words, metin):
    """Whisper timings, script spelling: replace misheard alphabetic words where the word counts line up; keep digits."""
    import difflib
    birlesik = []
    for w in words:                                   # "Earth" "-Sun" -> "Earth-Sun"
        if birlesik and w[0].startswith("-"):
            birlesik[-1] = (birlesik[-1][0] + w[0], birlesik[-1][1], w[2])
        else:
            birlesik.append(w)
    yaz = metin.split()
    def sade(x):
        return re.sub(r"[^a-z0-9]", "", x.lower())
    sm = difflib.SequenceMatcher(None, [sade(w[0]) for w in birlesik], [sade(x) for x in yaz], autojunk=False)
    out = list(birlesik)
    for op, a1, a2, b1, b2 in sm.get_opcodes():
        if op == "replace" and a2 - a1 == b2 - b1:
            for k in range(a2 - a1):
                w, x = birlesik[a1 + k], yaz[b1 + k]
                if not re.search(r"\d", w[0]) and re.search(r"[A-Za-z]", x):
                    print(f"caption fix: {w[0]} -> {x}")
                    out[a1 + k] = (x, w[1], w[2])
    return out


def zaman(t):
    return f"{int(t // 3600)}:{int(t % 3600 // 60):02d}:{t % 60:05.2f}"


def srt_zaman(t):
    return f"{int(t // 3600):02d}:{int(t % 3600 // 60):02d}:{int(t % 60):02d},{int(t * 1000 % 1000):03d}"


def ass(words, cikti, y=1290, grup=3):
    """Bold pop-in captions: groups of <=3 words, spoken word yellow. y = caption centre in px (clear of Shorts UI)."""
    bas = ("[Script Info]\nScriptType: v4.00+\nPlayResX: 1080\nPlayResY: 1920\n\n[V4+ Styles]\n"
           "Format: Name, Fontname, Fontsize, PrimaryColour, OutlineColour, BackColour, Bold, BorderStyle, Outline, Shadow, Alignment\n"
           "Style: C,Arial Black,84,&H00FFFFFF,&H00000000,&H64000000,1,1,7,3,5\n\n[Events]\n"
           "Format: Layer, Start, End, Style, Text\n")
    gruplar, g = [], []
    for w in words:                     # new group after sentence end or when full
        g.append(w)
        if len(g) == grup or re.search(r"[.?!,]$", w[0]):
            gruplar.append(g)
            g = []
    if g:
        gruplar.append(g)
    satir = []
    for gi, g in enumerate(gruplar):
        son = gruplar[gi + 1][0][1] if gi + 1 < len(gruplar) else g[-1][2] + .4
        for i, (_, a, _) in enumerate(g):
            b = g[i + 1][1] if i + 1 < len(g) else min(son, g[-1][2] + .6)
            metin = " ".join(("{\\c&H00D9FF&}" if j == i else "{\\c&HFFFFFF&}") + re.sub(r"[.,!?]$", "", x[0]).upper()
                             for j, x in enumerate(g))
            pop = "{\\fscx112\\fscy112\\t(0,90,\\fscx100\\fscy100)}" if i == 0 else ""
            satir.append(f"Dialogue: 0,{zaman(a)},{zaman(b)},C,{{\\pos(540,{y})}}{pop}{metin}")
    cikti.write_text(bas + "\n".join(satir) + "\n", encoding="utf-8")


if sys.argv[1] == "kelime":
    for w in kelimeler(sys.argv[2]):
        print(f"{w[1]:6.2f} {w[2]:6.2f} {w[0]}")
    sys.exit()

klasor, sahne = Path(sys.argv[1]).resolve(), sys.argv[2]
taslak = len(sys.argv) > 3
res, fps, dizin = ("270,480", "10", "480p10") if taslak else ("1080,1920", "30", "1920p30")
r = subprocess.run([str(PY), "-m", "manim", "--disable_caching", "-r", res, "--frame_rate", fps, "dikey.py", sahne], cwd=klasor,
                   capture_output=True, text=True, encoding="utf-8", errors="replace",
                   env={**__import__("os").environ, "PYTHONPATH": f"{ROOT / 'kanal'};{klasor.parent}", "PYTHONIOENCODING": "utf-8"})
if r.returncode:
    sys.exit((r.stderr or r.stdout)[-2500:])
ham = klasor / "media/videos/dikey" / dizin / f"{sahne}.mp4"
if taslak:                                            # one still per second -> contact sheet
    subprocess.run(FF + ["-i", str(ham), "-vf", "fps=1,tile=8x6:padding=4:color=red", "-frames:v", "1", str(klasor / f"{sahne}_kareler.png")], check=True)
    sys.exit(f"OK {sahne}_kareler.png")
words = duzelt(kelimeler(ham), (klasor / "media" / f"{sahne}.txt").read_text(encoding="utf-8"))
ass(words, klasor / f"{sahne}.ass")
(klasor / f"{sahne}.srt").write_text("".join(f"{i + 1}\n{srt_zaman(a)} --> {srt_zaman(b)}\n{w}\n\n" for i, (w, a, b) in enumerate(words)), encoding="utf-8")
print("heard:", " ".join(w[0] for w in words))
cikti = klasor / f"{sahne.lower()}.mp4"
subprocess.run(FF + ["-i", str(ham), "-vf", f"ass={sahne}.ass", "-c:v", "libx264", "-crf", "18", "-preset", "slow", "-pix_fmt", "yuv420p",
                     "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart",
                     cikti.name], cwd=klasor, check=True)
sure = subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(cikti)], text=True)
print(f"OK {cikti} {float(sure):.1f} s")
