#!/bin/bash
# Pompeii dub track for one language (en|ar): the converted lines (LANG/G_*.wav) over each section's score, each section cut to
# exactly its picture length, joined -> out/Pompeii-<Language>-Dub.wav; line spans -> LANG/spans.json (for subtitles)
set -e; cd "$(dirname "$0")"; LG=$1; NAME=$([ $LG = en ] && echo English || echo Arabic)
C=../c/out/pmcut; mkdir -p out $LG/w; cp ../doc/mix.py $LG/
LIM="alimiter=limit=0.85:attack=5:release=120:level=disabled,loudnorm=I=-15:TP=-1.5:LRA=18,aresample=48000"
: > $LG/w/list.txt; echo '{' > $LG/spans.json; TOT=0
for k in pm0 dub pm1 pm2 pm3 pm4 pm5 pm6 pm7 pm8 pm9 pm10 pm11 pm12 pm13 pm14; do
  LC=$(python3 -c "print($(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 $C/$k.mp4)/24)")
  if [ $k = dub ]; then cp dub_bed.wav $LG/w/bed_$k.wav; else ffmpeg -nostdin -v error -y -i $C/$k/score.wav -af "loudnorm=I=-19:TP=-3:LRA=20,aresample=48000" -ac 2 -c:a pcm_f32le $LG/w/bed_$k.wav; fi
  (cd $LG && GAP=0.3 python3 mix.py G $k w/bed_$k.wav w/mix_$k.wav 0.045 0 full > w/sp_$k.txt)
  echo "\"$k\": [$(awk '{split($1,a,"-"); printf "%s[%s,%s]", (NR>1?",":""), a[1], a[2]}' $LG/w/sp_$k.txt)]," >> $LG/spans.json
  ffmpeg -nostdin -v error -y -i $LG/w/mix_$k.wav -af "$LIM,apad,atrim=0:$LC,afade=t=out:st=$(python3 -c "print($LC-0.6)"):d=0.6" -ac 2 -ar 48000 -c:a pcm_f32le $LG/w/seg_$k.wav
  echo "file '$PWD/$LG/w/seg_$k.wav'" >> $LG/w/list.txt; TOT=$(python3 -c "print($TOT+$LC)")
  echo "$k LC=$LC last_end=$(tail -1 $LG/w/sp_$k.txt)"
done
sed -i '$ s/,$//' $LG/spans.json; echo '}' >> $LG/spans.json
ffmpeg -nostdin -v error -y -f concat -safe 0 -i $LG/w/list.txt -af "apad,atrim=0:723.962" -ac 2 -ar 48000 -c:a pcm_s16le out/Pompeii-$NAME-Dub.wav
ffprobe -v error -show_entries format=duration,size -of csv=p=0 out/Pompeii-$NAME-Dub.wav
ffmpeg -nostdin -hide_banner -i out/Pompeii-$NAME-Dub.wav -af ebur128 -f null - 2>&1 | grep " I:" | tail -1
