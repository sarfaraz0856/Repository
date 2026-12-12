#!/bin/bash
# Renders Titanic shots in 168-frame chunks -> out/tq/SHOT_aaa.mov (re-encoded to 4:2:0 to save disk); a chunk with a .done
# marker is skipped. Usage: ti_queue.sh "TA1:384 TB1:384 ..."   (stops starting new chunks after STOP_MIN minutes)
cd "$(dirname "$0")"; mkdir -p out/tq; T0=$(date +%s); STOP=${STOP_MIN:-100}
for spec in $1; do
  s=${spec%%:*}; n=${spec##*:}
  for ((a=(n-1)/168*168; a>=0; a-=168)); do
    b=$((a+168 < n ? a+168 : n)); f=out/tq/${s}_$(printf %03d $a)
    [ -f $f.done ] && continue; [ -f $f.log ] && [ $(( $(date +%s) - $(stat -c %Y $f.log) )) -lt 180 ] && continue
    [ $(( ($(date +%s) - T0) / 60 )) -ge $STOP ] && { echo "STOP time"; exit 0; }
    nice node render.js $s --frames $a:$b --out $PWD/$f.raw.mov > $f.log 2>&1 && nice ffmpeg -v error -y -i $PWD/$f.raw.mov -c:v libx264 -preset veryfast -crf 15 -pix_fmt yuv420p $PWD/$f.mov && rm -f "$PWD/$f.raw.mov" && touch $f.done && echo "ok $f $(tail -1 $f.log | awk '{print $NF}')"
  done
done
echo ALL_DONE
