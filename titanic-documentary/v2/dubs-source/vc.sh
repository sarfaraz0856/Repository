#!/bin/bash
# Titanic v2 dub voices: Piper base lines (LANG/B_*.wav) -> FreeVC (channel voice) -> EQ -> LANG/G_*.wav. Usage: vc.sh en ar ta es
S=/tmp/claude-0/s/574460277321/scratchpad; cd $S/tdub
for LG in "$@"; do
  nice python3 synth.py $LG > ${LG}_synth.log 2>&1
  (cd $S && TTS_HOME=$S/vc/models COQUI_TOS_AGREED=1 nice vcenv/bin/python - <<PY 2>&1 | grep -v -i "warn\|^\s" | tail -1
import glob, os
from TTS.api import TTS
tts = TTS("voice_conversion_models/multilingual/vctk/freevc24")
for f in sorted(glob.glob('tdub/$LG/B_*.wav')):
    o = f.replace('/B_', '/V_')
    if not os.path.exists(o): tts.voice_conversion_to_file(source_wav=f, target_wav='vc/ref/ref.wav', file_path=o)
print('$LG converted')
PY
)
  EQ="highpass=f=70,afftdn=nf=-42:nr=8,deesser=i=0.35,equalizer=f=125:t=q:w=0.9:g=4,equalizer=f=320:t=q:w=1.2:g=-2.5,equalizer=f=2800:t=q:w=1.2:g=1.8,highshelf=f=9000:g=1.2,acompressor=threshold=-24dB:ratio=2.5:attack=10:release=180:makeup=2,aresample=48000"
  for f in $LG/V_*.wav; do g=$LG/G_${f#$LG/V_}; ffmpeg -hide_banner -loglevel error -y -i $f -af "$EQ" -c:a pcm_f32le $g; done
  echo "$LG DONE $(ls $LG/G_*.wav | wc -l)"
done
