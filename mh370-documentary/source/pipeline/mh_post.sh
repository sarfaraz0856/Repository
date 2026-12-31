#!/bin/bash
# MH370: join the sections, write subtitles + upload text, 2-pass upload encode. Usage: ./mh_post.sh   (run from c/)
set -e; cd "$(dirname "$0")"; K=out/mhkit; mkdir -p $K
python3 mh_kit.py $K
python3 mh_meta.py $K > /dev/null
M=$K/MH370-master-1080p.mp4; F=$K/MH370-Documentary-Hindi-1080p.mp4
ffmpeg -nostdin -v error -y -i $M -an -c:v libx264 -preset slow -b:v 2600k -maxrate 6M -bufsize 12M -pass 1 -passlogfile $K/p2 -f null /dev/null
ffmpeg -nostdin -v error -y -i $M -map 0:v -map 0:a -c:v libx264 -preset slow -b:v 2600k -maxrate 6M -bufsize 12M -pass 2 -passlogfile $K/p2 \
  -profile:v high -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a copy -movflags +faststart \
  -metadata title="MH370: The Plane That Vanished (Hindi documentary)" $F
rm -f $K/p2*; ls -la $K; echo POST_DONE
