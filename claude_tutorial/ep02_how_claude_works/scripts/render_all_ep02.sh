#!/usr/bin/env bash
# Render the whole episode in N parallel segments and join them losslessly. Usage: render_all_ep02.sh <timings.json> <work_dir> [workers=4]
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; TIM="$1"; W="$2"; NW="${3:-4}"
TOTAL=$(python3 -c "import json;print(round(json.load(open('$TIM'))['total']*30))"); mkdir -p "$W"; : > "$W/list.txt"; PIDS=()
for ((k=0;k<NW;k++)); do F0=$((TOTAL*k/NW)); F1=$((TOTAL*(k+1)/NW))
  node "$HERE/render_ep02.js" "$TIM" "$W/seg$k.mp4" $F0 $F1 > "$W/seg$k.log" 2>&1 & PIDS+=($!); echo "file 'seg$k.mp4'" >> "$W/list.txt"; done
for p in "${PIDS[@]}"; do wait $p; done
ffmpeg -loglevel error -y -f concat -safe 0 -i "$W/list.txt" -c copy "$W/video_clean.mp4"
echo "frames expected $TOTAL, got $(ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 "$W/video_clean.mp4")"
