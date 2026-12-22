#!/bin/bash
# mix -> demo video (real timings) -> render -> mux -> srt -> zip
set -e; cd /root/pf4
PY=/root/cbx/bin/python
DURS=/nonexistent $PY shots_121.py > /dev/null 2>&1          # hard-cut list (independent of timings)
test -f audio.wav || $PY /root/pf/audio_v4.py /root/pf4/v /root/pf4/audio.wav /root/pf4/durs.json 1.0 /root/pf4/hard.json > mix.log 2>&1
$PY gen_src.py /root/pf4/src.mp4 > src.log 2>&1
$PY /root/pf/render.py /root/pf4/shots_121.py /root/pf4/video.mp4 > render.log 2>&1
ffmpeg -v error -y -i video.mp4 -i audio.wav -c:v libx264 -preset slow -crf 21 -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 192k -shortest out/PF_Form_121_Kaise_Bharein.mp4
$PY mksrt_121.py > srt.log 2>&1
cp thumb/thumbnail_?.jpg out/
cd out && rm -f PF_Form_121_Video_Kit.zip && zip -q PF_Form_121_Video_Kit.zip PF_Form_121_Kaise_Bharein.mp4 Subtitles_Hindi.srt Subtitles_English.srt thumbnail_1.jpg thumbnail_2.jpg thumbnail_3.jpg Title_Description_Tags.txt
echo FINISHDONE
