#!/bin/bash
# Krakatoa dub track for one language (en|ar|ta|es): the converted lines (LANG/G_*.wav) over each section's score, each section cut to
# exactly its picture length, joined -> out/Pompeii-<Language>-Dub.wav; line spans -> LANG/spans.json (for subtitles)
set -e; cd "$(dirname "$0")"; LG=$1; NAME=$(case $LG in en) echo English;; ar) echo Arabic;; ta) echo Tamil;; es) echo Spanish;; esac)
C=../c/out/kkcut; mkdir -p out $LG/w; cp ../doc/mix.py $LG/
LIM="alimiter=limit=0.85:attack=5:release=120:level=disabled,loudnorm=I=-15:TP=-1.5:LRA=18,aresample=48000"
: > $LG/w/list.txt; echo '{' > $LG/spans.json; TOT=0
for k in kk0 kdub kk1 kk2 kk3 kk4 kk5 kk6 kk7 kk8 kk9 kk10 kk11 kk12 kk13 kk14 kk15 kk16 kk17; do
  LC=$(python3 -c "print($(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 $C/$k.mp4)/24)")
  if [ $k = kdub ]; then cp dub_bed.wav $LG/w/bed_$k.wav; else ffmpeg -nostdin -v error -y -i $C/$k/score.wav -af "loudnorm=I=-19:TP=-3:LRA=20,aresample=48000" -ac 2 -c:a pcm_f32le $LG/w/bed_$k.wav; fi
  (cd $LG && GAP=0.3 python3 mix.py G $k w/bed_$k.wav w/mix_$k.wav 0.045 0 full > w/sp_$k.txt)
  echo "\"$k\": [$(awk '{split($1,a,"-"); printf "%s[%s,%s]", (NR>1?",":""), a[1], a[2]}' $LG/w/sp_$k.txt)]," >> $LG/spans.json
  ffmpeg -nostdin -v error -y -i $LG/w/mix_$k.wav -af "$LIM,apad,atrim=0:$LC,afade=t=out:st=$(python3 -c "print($LC-0.6)"):d=0.6" -ac 2 -ar 48000 -c:a pcm_f32le $LG/w/seg_$k.wav
  echo "file '$PWD/$LG/w/seg_$k.wav'" >> $LG/w/list.txt; TOT=$(python3 -c "print($TOT+$LC)")
  echo "$k LC=$LC last_end=$(tail -1 $LG/w/sp_$k.txt)"
done
sed -i '$ s/,$//' $LG/spans.json; echo '}' >> $LG/spans.json
ffmpeg -nostdin -v error -y -f concat -safe 0 -i $LG/w/list.txt -af "apad,atrim=0:$TOT" -ac 2 -ar 48000 -c:a pcm_s16le out/Krakatoa-$NAME-Dub.wav
ffprobe -v error -show_entries format=duration,size -of csv=p=0 out/Krakatoa-$NAME-Dub.wav
ffmpeg -nostdin -hide_banner -i out/Krakatoa-$NAME-Dub.wav -af ebur128 -f null - 2>&1 | grep " I:" | tail -1
