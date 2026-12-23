#!/bin/bash
S=/tmp/claude-0/-home-user-Repository/b4b3560f-6a95-5352-8f12-41136e99024b/scratchpad
cd $S/ar_hd
mapfile -t IN < <(python3 -c "import json;[print(x) for x in json.load(open('ov_inputs.json'))]")
ffmpeg -y -hide_banner -loglevel error -stats -i $S/yt_hind/Hindenburg-Documentary-in-Hindi-1080p.mp4 -i $S/dub/out/Hindenburg-Arabic-Dub.wav "${IN[@]}" \
 -filter_complex_script ov_filter.txt -map '[vout]' -map 1:a -c:v libx264 -preset medium -crf 22 -maxrate 3500k -bufsize 7000k -pix_fmt yuv420p \
 -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart $S/yt_ar/Hindenburg-Documentary-Arabic-1080p.mp4
echo DONE $?
