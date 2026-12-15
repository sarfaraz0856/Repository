#!/usr/bin/env bash
# Assemble a voiced edit: re-time around the voice lines, render frames with effects, music+SFX bed, mix, mux.
# Usage: assemble_voice_edit.sh <voice_dir> <out_dir> <name> [ids] [tempo]
set -euo pipefail
HERE=$(cd "$(dirname "$0")" && pwd); VD=$1; OUT=$2; NAME=$3; IDS=${4:-}; TEMPO=${5:-1.0}
mkdir -p "$OUT"
python3 "$HERE/build_voice_edit.py" "$HERE/timings_light.json" "$VD" "$OUT/timings_$NAME.json" "$OUT/voice_$NAME.wav" ${IDS:+--ids $IDS} --tempo "$TEMPO"
python3 "$HERE/gen_cues.py" "$OUT/timings_$NAME.json" "$HERE/../graphics/scenes_light.html" "$OUT/cues_$NAME.json"
TOTAL=$(python3 -c "import json;print(json.load(open('$OUT/timings_$NAME.json'))['total'])")
FRAMES=$(python3 -c "import math;print(math.ceil($TOTAL*30))")
node "$HERE/render_light.js" "$OUT/timings_$NAME.json" "$OUT/video_$NAME.mp4" 0 "$FRAMES"
python3 "$HERE/make_audio_fx.py" "$OUT/voice_$NAME.wav" "$OUT" "$OUT/cues_$NAME.json" "_$NAME"
ffmpeg -v error -y -i "$OUT/video_$NAME.mp4" -i "$OUT/mix_premaster_$NAME.flac" -af "loudnorm=I=-14:TP=-1.5:LRA=11" \
  -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest "$OUT/${NAME}.mp4"
echo "done: $OUT/${NAME}.mp4 ($TOTAL s)"
