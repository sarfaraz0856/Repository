#!/usr/bin/env bash
# Render a timings file in N parallel chunks, then concat losslessly. Usage: render_parallel.sh <timings.json> <out.mp4> [N]
set -euo pipefail
HERE=$(cd "$(dirname "$0")" && pwd); TIM=$1; OUT=$2; N=${3:-4}
TOTAL=$(python3 -c "import json;print(json.load(open('$TIM'))['total'])"); FR=$(python3 -c "import math;print(math.ceil($TOTAL*30))")
W=$(mktemp -d); STEP=$(( (FR + N - 1) / N )); : > "$W/list.txt"
for i in $(seq 0 $((N-1))); do a=$((i*STEP)); b=$(( (i+1)*STEP < FR ? (i+1)*STEP : FR )); [ $a -ge $FR ] && break
  SCENES_HTML=${SCENES_HTML:-scenes_ep05.html} node "$HERE/render_ep05.js" "$TIM" "$W/c$i.mp4" $a $b > "$W/c$i.log" 2>&1 & echo "file '$W/c$i.mp4'" >> "$W/list.txt"; done
wait
ffmpeg -v error -y -f concat -safe 0 -i "$W/list.txt" -c copy "$OUT"; echo "rendered $OUT ($FR frames)"; rm -rf "$W"
