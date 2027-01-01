#!/bin/bash
# Pompeii Shorts narration: Piper (pratham) -> FreeVC (cloned voice) -> EQ -> doc/G_ps_*.wav
S=/tmp/claude-0/s/574460277321/scratchpad; cd $S/doc
SECS=ps_perupt,ps_ppliny,ps_pherc,ps_pcasts,ps_pvesuv
nice python3 synth_piper.py 0.86 0.667 0.85 qs $SECS 0.75 2>&1 | grep -v -i warn | tail -1
cd $S && TTS_HOME=$S/vc/models COQUI_TOS_AGREED=1 nice vcenv/bin/python - <<PY 2>&1 | grep -v -i "warn\|^\s" | tail -1
import json
from TTS.api import TTS
L = json.load(open('doc/lines.json')); tts = TTS("voice_conversion_models/multilingual/vctk/freevc24")
for k in "$SECS".split(','):
    for i in range(len(L[k])): tts.voice_conversion_to_file(source_wav=f'doc/qs_{k}_{i}.wav', target_wav='vc/ref/ref.wav', file_path=f'doc/vc_qs_{k}_{i}.wav')
print('converted')
PY
cd $S/doc
EQ="highpass=f=70,afftdn=nf=-42:nr=8,deesser=i=0.35,equalizer=f=125:t=q:w=0.9:g=4,equalizer=f=320:t=q:w=1.2:g=-2.5,equalizer=f=2800:t=q:w=1.2:g=1.8,highshelf=f=9000:g=1.2,acompressor=threshold=-24dB:ratio=2.5:attack=10:release=180:makeup=2,aresample=48000"
for f in vc_qs_ps_*.wav; do g=G_${f#vc_qs_}; ffmpeg -hide_banner -loglevel error -y -i $f -af "$EQ" -c:a pcm_f32le $g; done
rm -f vc_qs_ps_*.wav
echo NARR_DONE
