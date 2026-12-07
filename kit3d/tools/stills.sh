#!/bin/bash
# Uso: tools/stills.sh Composicion "seg1 seg2 ..." salida.jpg
comp=$1; secs=$2; out=$3; mkdir -p /tmp/st; rm -f /tmp/st/*.png; i=0
for s in $secs; do fr=$(python3 -c "print(int($s*30))"); npx remotion still src/index.ts $comp /tmp/st/$(printf %02d $i).png --frame=$fr --scale=0.4 --browser-executable=/usr/bin/google-chrome --gl=swangle --log=error >/dev/null 2>&1 & i=$((i+1)); if (( i % 3 == 0 )); then wait; fi; done; wait
n=$(ls /tmp/st/*.png | wc -l); cols=5; rows=$(( (n+cols-1)/cols ))
ffmpeg -loglevel error -y -pattern_type glob -i '/tmp/st/*.png' -vf "tile=${cols}x${rows}" -frames:v 1 $out
