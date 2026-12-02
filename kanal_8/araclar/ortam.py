"""t/.env değerlerini yalnız bu sürecin ortamına yükler; hiçbir değeri yazdırmaz.

(in kanal_8/; add --key2 for the second account)
.venv/Scripts/python araclar/ortam.py kredi                       # ElevenLabs kredisi ve ses adı
.venv/Scripts/python -u araclar/ortam.py araclar/eleven.py <klasör>
.venv/Scripts/python -u araclar/ortam.py araclar/zaman.py <klasör> final"""
import json
import os
import runpy
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
for satir in (Path(__file__).resolve().parents[2] / ".env").read_text(encoding="utf-8-sig").splitlines():
    satir = satir.strip()
    if "=" in satir and not satir.startswith("#"):
        k, v = satir.split("=", 1)
        os.environ[k.strip()] = v.strip().strip('"').strip("'")


# channel 8: voice Daniel; "--key2" uses the second ElevenLabs account
os.environ["ELEVENLABS_VOICE_ID"] = "onwK4e9ZLuTAKqWW03F9"
if "--key2" in sys.argv:
    sys.argv.remove("--key2")
    os.environ["ELEVENLABS_API_KEY"] = os.environ["ELEVENLABS_API_KEY_2"]


def al(yol):
    istek = urllib.request.Request("https://api.elevenlabs.io" + yol, headers={"xi-api-key": os.environ["ELEVENLABS_API_KEY"]})
    try:
        return json.loads(urllib.request.urlopen(istek, timeout=60).read())
    except urllib.error.HTTPError as e:
        return {"hata": f"HTTP {e.code}"}


if sys.argv[1] == "kredi":
    a = al("/v1/user/subscription")
    if "hata" in a:
        print("abonelik:", a["hata"])
    else:
        print("plan:", a.get("tier"), "· durum:", a.get("status"))
        print("kullanılan:", a.get("character_count"), "/", a.get("character_limit"),
              "· kalan:", a.get("character_limit", 0) - a.get("character_count", 0))
        y = a.get("next_character_count_reset_unix")
        if y:
            print("yenilenme:", time.strftime("%Y-%m-%d", time.localtime(y)))
    v = al("/v1/voices/" + os.environ["ELEVENLABS_VOICE_ID"])
    print("ses:", v.get("name", v.get("hata")))
else:
    betik = sys.argv[1]
    sys.argv = sys.argv[1:]
    sys.path.insert(0, os.path.dirname(os.path.abspath(betik)))
    runpy.run_path(betik, run_name="__main__")
