#!/bin/bash
# Krakatoa: one ZIP per language. The picture is never re-encoded here: every language file copies the video stream of up/Krakatoa-Hindi-1080p.mp4
# and only swaps the audio track. Usage: build.sh hi|en|es|ta|ar ...
set -e; S=/tmp/claude-0/s/574460277321/scratchpad; K=$S/kkout; C=$S/c; D=$S/kkdub; Z=$K/zip; mkdir -p $Z
V=$K/up/Krakatoa-Hindi-1080p.mp4
for lg in "$@"; do
  case $lg in hi) L=Hindi; n=1;; en) L=English; n=2;; ar) L=Arabic; n=3;; ta) L=Tamil; n=4;; es) L=Spanish; n=5;; esac
  B=$Z/Krakatoa-0$n-$L; rm -rf $B $B.zip; mkdir -p $B
  if [ $lg = hi ]; then
    cp $V $B/Krakatoa-Documentary-Hindi-1080p.mp4
    cp $K/hi/Krakatoa-Subtitles-Hindi.srt $K/Krakatoa-Documentary-Thumbnail-A.jpg $K/Krakatoa-Documentary-Thumbnail-B.jpg $K/Krakatoa-Documentary-Thumbnail-C.jpg $B/
    cp $K/hi/Krakatoa-Title-Tags-Description.txt $B/Krakatoa-Hindi-Title-Description.txt
  else
    W=$D/out/Krakatoa-$L-Dub.wav
    ffmpeg -nostdin -v error -y -i $W -c:a aac -b:a 192k -ar 48000 -movflags +faststart $B/Krakatoa-$L-Dub-Audio.m4a
    ffmpeg -nostdin -v error -y -i $V -i $B/Krakatoa-$L-Dub-Audio.m4a -map 0:v -map 1:a -c copy -movflags +faststart -metadata title="Krakatoa 1883 ($L)" $B/Krakatoa-Documentary-$L-1080p.mp4
    (cd $C && python3 kk_srt_lang.py $lg $B/Krakatoa-Subtitles-$L.srt)
    cp $K/Krakatoa-Thumbnail-$L.jpg $B/
    cp $K/meta/$L/Krakatoa-$L-Title-Description.txt $B/
  fi
  cp $K/README.txt $B/
  (cd $Z && zip -q -0 -r Krakatoa-0$n-$L.zip Krakatoa-0$n-$L)
  ls -la --block-size=K $Z/Krakatoa-0$n-$L.zip; unzip -l $Z/Krakatoa-0$n-$L.zip | tail -n +4; rm -rf $B
done
