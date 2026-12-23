#!/bin/bash
# Builds Titanic-v2/ with one folder per language and zips it in parts under 400 MB each.
set -e; S=/tmp/claude-0/s/574460277321/scratchpad; Z=$S/zipkit; F=$S/c/out/ttfinal; T=$S/c/out/tthumb; D=$S/tdub/out
rm -rf $Z/Titanic-v2 $Z/*.zip; B=$Z/Titanic-v2; mkdir -p $B
H=$B/01-Hindi-Main-Video; mkdir -p $H
cp $F/Titanic-Documentary-in-Hindi-1080p-upload.mp4 $H/Titanic-Documentary-in-Hindi-1080p.mp4
cp $F/Titanic-Subtitles-Hindi.srt $F/Titanic-Documentary-Thumbnail-A.jpg $F/Titanic-Documentary-Thumbnail-B.jpg $F/Titanic-Documentary-Thumbnail-C.jpg $H/
cp $F/Titanic-Title-Tags-Description.txt $H/Titanic-Hindi-Title-Description.txt
n=2; for L in English Arabic Tamil Spanish; do
  lg=$(case $L in English) echo en;; Arabic) echo ar;; Tamil) echo ta;; Spanish) echo es;; esac)
  P=$B/0$n-$L; mkdir -p $P; n=$((n+1))
  ffmpeg -v error -y -i $D/Titanic-$L-Dub.wav -ac 1 -c:a pcm_s16le $P/Titanic-$L-Dub.wav
  python3 $Z/srt_lang.py $lg $P/Titanic-Subtitles-$L.srt
  cp $T/Titanic-Thumbnail-$L.jpg $P/
done
mkdir -p $B/tmpmeta; for L in English Arabic Tamil Spanish; do mkdir -p $B/tmpmeta/$L; done
python3 $Z/meta_lang.py $F/timing.json $B/tmpmeta
for L in English Arabic Tamil Spanish; do mv $B/tmpmeta/$L/*.txt $B/0*-$L/; done; rm -rf $B/tmpmeta
cp $Z/README.txt $B/
cd $Z
zip -q -0 -r Titanic-v2-Part1-Hindi.zip Titanic-v2/README.txt Titanic-v2/01-Hindi-Main-Video
zip -q -r Titanic-v2-Part2-English-Arabic.zip Titanic-v2/README.txt Titanic-v2/02-English Titanic-v2/03-Arabic
zip -q -r Titanic-v2-Part3-Tamil-Spanish.zip Titanic-v2/README.txt Titanic-v2/04-Tamil Titanic-v2/05-Spanish
ls -la $Z/*.zip; find Titanic-v2 -type f | sort
