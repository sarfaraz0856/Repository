#!/bin/bash
# Hindenburg English dub: Piper -> FreeVC (narrator voice) -> EQ -> mixed over each chapter's score, cut to the picture -> out/Hindenburg-English-Dub.wav
set -e
S=/tmp/claude-0/-home-user-Repository/b4b3560f-6a95-5352-8f12-41136e99024b/scratchpad; C=$S/chernobyl/out/hdcut
cd $S/dub; mkdir -p out w
python3 hd_prep.py
nice python3 synth_en.py $(echo hd{0..14} | tr ' ' ',') | grep OVER || true
cd $S && TTS_HOME=$S/vc/models COQUI_TOS_AGREED=1 nice vcenv/bin/python - <<PY 2>&1 | grep -v -i "warn\|^\s" | tail -1
import json
from TTS.api import TTS
L = json.load(open('dub/lines.json')); tts = TTS("voice_conversion_models/multilingual/vctk/freevc24")
for k in range(15):
    for i in range(len(L[f'hd{k}'])): tts.voice_conversion_to_file(source_wav=f'dub/E_hd{k}_{i}.wav', target_wav='vc/ref/ref.wav', file_path=f'dub/V_hd{k}_{i}.wav')
print('converted')
PY
cd $S/dub
EQ="highpass=f=70,afftdn=nf=-42:nr=8,deesser=i=0.35,equalizer=f=125:t=q:w=0.9:g=4,equalizer=f=320:t=q:w=1.2:g=-2.5,equalizer=f=2800:t=q:w=1.2:g=1.8,highshelf=f=9000:g=1.2,acompressor=threshold=-24dB:ratio=2.5:attack=10:release=180:makeup=2,aresample=48000"
for f in V_hd*.wav; do ffmpeg -nostdin -v error -y -i $f -af "$EQ" -c:a pcm_f32le G_${f#V_}; done
LIM="alimiter=limit=0.85:attack=5:release=120:level=disabled,loudnorm=I=-15:TP=-1.5:LRA=18,aresample=48000"
: > w/hd_list.txt; TOT=0
for i in $(seq 0 14); do
  k=hd$i; LC=$(python3 -c "print($(ffprobe -v error -count_packets -select_streams v -show_entries stream=nb_read_packets -of csv=p=0 $C/$k.mp4)/24)")
  ffmpeg -nostdin -v error -y -i $C/$k/score.wav -af "loudnorm=I=-19:TP=-3:LRA=20,aresample=48000" -ac 2 -c:a pcm_f32le w/bed_$k.wav
  GAP=0.3 python3 mix.py G $k w/bed_$k.wav w/mix_$k.wav 0.045 0 full > /dev/null
  ffmpeg -nostdin -v error -y -i w/mix_$k.wav -af "$LIM,apad,atrim=0:$LC,afade=t=out:st=$(python3 -c "print($LC-1.0)"):d=1.0" -ac 2 -ar 48000 -c:a pcm_f32le w/seg_$k.wav
  echo "file '$PWD/w/seg_$k.wav'" >> w/hd_list.txt; TOT=$(python3 -c "print($TOT+$LC)")
done
ffmpeg -nostdin -v error -y -f concat -safe 0 -i w/hd_list.txt -af "apad,atrim=0:$TOT" -ac 2 -ar 48000 -c:a pcm_s16le out/Hindenburg-English-Dub.wav
ffprobe -v error -show_entries format=duration,size -of csv=p=0 out/Hindenburg-English-Dub.wav
ffmpeg -nostdin -hide_banner -i out/Hindenburg-English-Dub.wav -af ebur128 -f null - 2>&1 | grep " I:" | tail -1
rm -f E_hd*.wav V_hd*.wav w/bed_hd*.wav w/mix_hd*.wav
