#!/bin/sh
# sira.sh <komut...>  -> başka bir ağır iş (render, kare, whisper) bitene dek bekler, sonra komutu çalıştırır
bekle='Get-CimInstance Win32_Process -Filter "Name='\''node.exe'\'' OR Name='\''ffmpeg.exe'\'' OR Name='\''python.exe'\''" | Where-Object { $_.CommandLine -match '\''render\.mjs|render\.py|kare\.py|video\.py|ses_kontrol|final_render|final_kontrol|manim'\'' }'
n=0
while [ -n "$(powershell -NoProfile -Command "$bekle | Select-Object -First 1 -ExpandProperty ProcessId")" ]; do
  [ $((n % 10)) -eq 0 ] && echo "$(date +%H:%M) baska agir is calisiyor, bekliyorum"
  n=$((n + 1))
  sleep 30
done
echo "$(date +%H:%M) basliyor"
exec "$@"
