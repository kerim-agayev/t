# python foto/indir.py : fetch the rights-checked Commons files (1920 px wide) and print their licence metadata
import json, re, time, urllib.parse as U, urllib.request as R
from pathlib import Path
H = Path(__file__).parent
UA = {"User-Agent": "video-research-script/1.0"}
FILES = {
 "H01": "Sputnik 1 Exploded View 3F9A6199 (36924864550).jpg",
 "H02": "Sputnik 1 at the National Air and Space Museum, Dec 2017.jpg",
 "H03": "Sputnik-1 full scale model.jpg",
 "H04": "search:Soviet Union 1957 CPA 2093 stamp",
 "H05": "Vanguard rocket explodes.jpg",
 "H07": "Launch of Jupiter C with Explorer 1.jpg",
 "H10": "search:Transit 2A model DSC00554",
}
def get(u):
    for k in range(5):
        try: return R.urlopen(R.Request(u, headers=UA), timeout=60).read()
        except Exception as e: err = e; time.sleep(8 * (k + 1))
    raise err
def api(**p):
    return json.loads(get("https://commons.wikimedia.org/w/api.php?" + U.urlencode({**p, "format": "json"})))
for i, n in FILES.items():
    if n.startswith("search:"):
        hit = api(action="query", list="search", srsearch=n[7:], srnamespace=6)["query"]["search"]
        n = hit[0]["title"][5:]
    pg = next(iter(api(action="query", titles="File:" + n, prop="imageinfo", iiprop="url|size|extmetadata", iiurlwidth=1920)["query"]["pages"].values()))
    x = pg["imageinfo"][0]; m = x["extmetadata"]
    v = lambda k: " ".join(re.sub("<[^>]+>", " ", m.get(k, {}).get("value", "")).split())[:260]
    print(i, n, x["width"], x["height"], "|", v("LicenseShortName"), "|", v("Artist"), "|", v("Credit"), "|", v("DateTimeOriginal"), "|", v("ImageDescription"), "\n", x["descriptionurl"])
    (H / f"{i}.jpg").write_bytes(get(x["thumburl"]))
    time.sleep(3)
