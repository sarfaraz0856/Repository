#!/bin/bash
# stage B: mix -> render -> mux -> srt -> zip   (run after voice audit is accepted)
set -e; cd /root/pf3
PY=/root/cbx/bin/python
$PY /root/pf/audio_v4.py /root/pf3/v /root/pf3/audio.wav /root/pf3/durs.json 1.0 /root/pf3/hard.json > mix.log 2>&1
$PY /root/pf/render.py /root/pf3/shots_doc.py /root/pf3/video.mp4 > render.log 2>&1
ffmpeg -v error -y -i video.mp4 -i audio.wav -c:v copy -c:a aac -b:a 192k -shortest out/PF_Documents_Size_Format_Pi7.mp4
$PY mksrt.py > srt.log 2>&1
cp thumb/thumbnail_?.jpg out/
cd out && rm -f PF_Documents_Video_Kit.zip && zip -q PF_Documents_Video_Kit.zip PF_Documents_Size_Format_Pi7.mp4 Subtitles_Hindi.srt Subtitles_English.srt thumbnail_1.jpg thumbnail_2.jpg thumbnail_3.jpg Title_Description_Tags.txt
echo FINISHDONE
