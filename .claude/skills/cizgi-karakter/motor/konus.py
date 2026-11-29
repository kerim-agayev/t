"""Cümlelerden zaman çizelgesi, ağız eğrisi ve ses: sahne.json + ses.wav.
uv run --no-project --with edge-tts,numpy python konus.py <sahne-klasörü>
<klasör>/metin.json: {"ses": "en-US-AndrewNeural", "hiz": "+0%", "sure": 30, "cumleler": [{"id","metin","once","sonra"}]}
Cümle sesi <klasör>/ses/<id>.mp3 varsa o kullanılır (ör. onaylı ElevenLabs); yoksa ücretsiz edge-tts taslak sesi üretilir."""
import asyncio
import json
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np

H = Path(sys.argv[1])
M = json.loads((H / "metin.json").read_text(encoding="utf-8"))
R, FPS = 44100, 30
(H / "ses_taslak").mkdir(exist_ok=True)


async def uret(c, yol):
    import edge_tts
    await edge_tts.Communicate(c["metin"], M["ses"], rate=M.get("hiz", "+0%")).save(str(yol))


sesler = []
for c in M["cumleler"]:
    yol = H / "ses" / f"{c['id']}.mp3"
    if not yol.exists():
        yol = H / "ses_taslak" / f"{c['id']}.mp3"
        if not yol.exists():
            asyncio.run(uret(c, yol))
    ham = subprocess.run(["ffmpeg", "-v", "error", "-i", str(yol), "-f", "f32le", "-ac", "1", "-ar", str(R), "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(ham, np.float32).copy()
    dolu = np.flatnonzero(np.abs(x) > .006)
    sesler.append(x[max(0, dolu[0] - 1000): dolu[-1] + 3000])

konusma = sum(len(x) / R for x in sesler)
bosluk = sum(c.get("once", .3) + c.get("sonra", .2) for c in M["cumleler"])
sure = M.get("sure") or konusma + bosluk
k = max(.3, (sure - konusma) / bosluk)                     # boşlukları hedef süreye ölçekle
sure = max(sure, konusma + bosluk * k)
iz, t, cizelge = np.zeros(int(sure * R) + 1, np.float32), 0.0, []
for c, x in zip(M["cumleler"], sesler):
    t += c.get("once", .3) * k
    a = int(t * R)
    iz[a:a + len(x)] += x[: len(iz) - a]
    cizelge.append({"id": c["id"], "bas": round(t, 3), "son": round(t + len(x) / R, 3), "metin": c["metin"]})
    t += len(x) / R + c.get("sonra", .2) * k
n = int(round(sure * FPS))
rms = np.array([np.sqrt(np.mean(iz[int(i * R / FPS):int((i + 1) * R / FPS)] ** 2)) for i in range(n)])
esik = np.percentile(rms[rms > .004], 92)
agiz = np.select([rms < .12 * esik, rms < .4 * esik, rms < .7 * esik], [0, .35, .65], 1.0)
agiz[1::2] = agiz[0:len(agiz[1::2]) * 2:2]                  # çizgi film gibi iki karede bir değişir
iz *= .89 / max(.01, np.abs(iz).max())
with wave.open(str(H / "ses.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(R)
    w.writeframes((iz * 32767).astype(np.int16).tobytes())
(H / "sahne.json").write_text(json.dumps({"sure": round(sure, 3), "cumleler": cizelge, "agiz": agiz.tolist()}), encoding="utf-8")


def z(s):
    ms = round(s * 1000)
    return f"00:{ms // 60000:02}:{ms // 1000 % 60:02},{ms % 1000:03}"


(H / "altyazi.srt").write_text("\n".join(f"{i}\n{z(c['bas'])} --> {z(c['son'])}\n{c['metin']}\n" for i, c in enumerate(cizelge, 1)), encoding="utf-8")
print(f"süre {sure:.1f} s (konuşma {konusma:.1f} s)")
for c in cizelge:
    print(f"  {c['bas']:5.2f}-{c['son']:5.2f} {c['id']}")
