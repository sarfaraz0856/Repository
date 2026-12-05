#!/bin/bash
# Titanic English dub track: English lines in the narrator's cloned voice over the same score and effects as the
# Hindi film, each chapter cut to exactly the picture's length -> out/Titanic-English-Dub.wav (865.9 s, 48 kHz)
set -e
S=/tmp/claude-0/-home-user-Repository/b4b3560f-6a95-5352-8f12-41136e99024b/scratchpad; C=$S/chernobyl/out/ticut
cd $S/dub; mkdir -p out w
LIM="alimiter=limit=0.85:attack=5:release=120:level=disabled,loudnorm=I=-15:TP=-1.5:LRA=18,aresample=48000"
: > w/ti_list.txt
for i in $(seq 0 15); do
  k=ti$i; LC=$(python3 -c "print($(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 $C/$k.mp4)/24)")
  ffmpeg -nostdin -v error -y -i $C/$k/score.wav -af "loudnorm=I=-19:TP=-3:LRA=20,aresample=48000" -ac 2 -c:a pcm_f32le w/bed_$k.wav
  GAP=0.3 python3 mix.py G $k w/bed_$k.wav w/mix_$k.wav 0.045 0 full > /dev/null
  ffmpeg -nostdin -v error -y -i w/mix_$k.wav -af "$LIM,apad,atrim=0:$LC,afade=t=out:st=$(python3 -c "print($LC-1.0)"):d=1.0" -ac 2 -ar 48000 -c:a pcm_f32le w/seg_$k.wav
  echo "file '$PWD/w/seg_$k.wav'" >> w/ti_list.txt
done
ffmpeg -nostdin -v error -y -f concat -safe 0 -i w/ti_list.txt -af "apad,atrim=0:865.926" -ac 2 -ar 48000 -c:a pcm_s16le out/Titanic-English-Dub.wav
ffprobe -v error -show_entries format=duration,size -of csv=p=0 out/Titanic-English-Dub.wav
ffmpeg -nostdin -hide_banner -i out/Titanic-English-Dub.wav -af ebur128 -f null - 2>&1 | grep " I:" | tail -1
