"""Download collage images from Wikimedia Commons (width <= 1800) and print each licence from the API (log in HAKLAR.md "Used").
Run from kanal_8/: python 002-rosetta-stone/indir.py"""
import json
import time
import re
import sys
import urllib.parse
import urllib.request
import urllib.error
from pathlib import Path

OUT = Path(__file__).parent / 'media' / 'img'
UA = {'User-Agent': 'video-research-script/1.0'}
FILES = {
    'cogniet': "Jean-François Champollion, by Léon Cogniet.jpg",
    'young': "Thomas Young by Briggs.jpg",
    'lettre': "Jean-François Champollion - Lettre à M. Dacier relative à l'alphabet des hiéroglyphes phonétiques, p.54.jpg",
    'precis': "Précis-du-système-hiéroglyphique-des-anciens-Égyptiens-p43-planche-III.jpg",
    'abusimbel': "The Great Temple of Aboo-Simble, Nubia - David Roberts, R.A. LCCN2002717575.jpg",
    'philae': "General view of the island of Philae Nubia Nov 18th 1838 - David Roberts, R.A. LCCN2002717593.jpg",
    'esmet': "Agilkia Esmet-Achom 02.jpg",
    'todd_hiero': "Egyptian Hieroglyphics from Rosetta Stone (35727746273).jpg",
    'todd_cart': "Egyptian Hieroglyphics with Royal Cartouche from Rosetta Stone (35483685014).jpg",
    'todd_demotic': "Egyptian Demotic Script from Rosetta Stone (35727742693).jpg",
    'todd_greek': "Greek Script from Rosetta Stone (36536704245).jpg",
    'rosette': "Rosette (Rosetta) and environs. 1.2. Vue de la ville de Rosette et de l'île de Farcheh; 2. Vue de Boghâz ou embouchure du Nil (NYPL b14212718-1268792).jpg",
    'desc_hiero': "Papyrus, hiéroglyphes, inscriptions et médailles. Pierre trouvée à Rosette, (partie supérieure, en écriture hiéroglyphique) (NYPL b14212718-1268220).jpg",
    'obelisk': "Egyptian Obelisk Kingston Lacy House.jpg",
    'sides': "RosettaStone-LeftAndRightSides-BritishMuseum-August21-08.jpg",
    'kircher': "Kircher oedipus aegyptiacus 3 elogium aegypti prisca.png",
    'ramesses': "Polisher with Cartouche of Ramesses II MET 69.31.2 01.jpg",
    'apk': "Rosetta Stone, British Museum.jpg",
}
def get(url):
    for n in range(8):  # Commons rate limit: back off on 429
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA)).read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or n == 7: raise
            time.sleep(15 * (n + 1))


strip = lambda s: re.sub(r'<[^>]+>', '', s or '').strip()
OUT.mkdir(parents=True, exist_ok=True)
log = {}
for k, name in FILES.items():
    q = urllib.parse.urlencode({'action': 'query', 'titles': 'File:' + name, 'prop': 'imageinfo', 'iiprop': 'url|extmetadata|size', 'iiurlwidth': 1800, 'format': 'json'})
    page = next(iter(json.loads(get('https://commons.wikimedia.org/w/api.php?' + q))['query']['pages'].values()))
    if 'imageinfo' not in page:
        print('MISSING', k, name); continue
    ii = page['imageinfo'][0]; m = ii['extmetadata']
    url = ii.get('thumburl') or ii['url']
    ext = '.png' if url.lower().endswith('.png') else '.jpg'
    dst = OUT / (k + ext)
    if not dst.exists():
        dst.write_bytes(get(url))
    time.sleep(4)
    log[k] = {'file': name, 'licence': strip(m.get('LicenseShortName', {}).get('value')), 'artist': strip(m.get('Artist', {}).get('value'))[:80], 'path': dst.name}
    print(k, '|', log[k]['licence'], '|', log[k]['artist'])
(OUT / 'lisans.json').write_text(json.dumps(log, indent=1, ensure_ascii=False), encoding='utf-8')
