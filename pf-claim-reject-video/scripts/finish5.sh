#!/bin/bash
# mix -> render -> mux -> srt -> zip
set -e; cd /root/pf5
PY=/root/cbx/bin/python
$PY scenes.py > /dev/null
$PY mix5.py /root/pf5/v /root/pf5/audio.wav /root/pf5/durs.json /root/pf5/hard.json > mix.log 2>&1
$PY render5.py /root/pf5/video.mp4 > render.log 2>&1
ffmpeg -v error -y -i video.mp4 -i audio.wav -c:v copy -movflags +faststart -c:a aac -b:a 192k -shortest out/PF_Claim_Reject_10_Kaaran.mp4
$PY mksrt5.py > srt.log 2>&1
cp thumb/thumbnail_?.jpg out/
cd out && rm -f PF_Claim_Reject_Video_Kit.zip && zip -q PF_Claim_Reject_Video_Kit.zip PF_Claim_Reject_10_Kaaran.mp4 Subtitles_Hindi.srt Subtitles_English.srt thumbnail_1.jpg thumbnail_2.jpg thumbnail_3.jpg Title_Description_Tags.txt
echo FINISHDONE
