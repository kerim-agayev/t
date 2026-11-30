#!/bin/sh
# (kanal_5/ icinde) sh araclar/paralel.sh <klasor> [P=python]  -> final sahneleri 3'lu paralel uretir, sonra birlestirir
S=$1; P=${2:-.venv/Scripts/python}; export PYTHONUTF8=1
rm -rf "$S"/media/final_1920x1080_30/*.work
$P -c "import json,sys;print(*(s['ad'] for s in sorted(json.load(open(sys.argv[1],encoding='utf-8'))['sahneler'],key=lambda s:s['bas']-s['son'])),sep='\n')" "$S/zaman.json" | tr -d '\r' |
  xargs -P 3 -I{} sh -c "$P -u araclar/video.py $S final --olc {} > $S/media/final_{}.log 2>&1 || echo HATA {}; echo \$(date +%H:%M) bitti {}" > "$S/media/paralel.log" 2>&1
cat "$S/media/paralel.log"
grep -q HATA "$S/media/paralel.log" && exit 1
$P -u araclar/video.py "$S" final --sahne
