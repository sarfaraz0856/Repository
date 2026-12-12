#!/bin/bash
# Hindenburg narration: Piper -> FreeVC -> EQ for hd0..hd14 -> doc/G_hdN_i.wav
S=/tmp/claude-0/-home-user-Repository/b4b3560f-6a95-5352-8f12-41136e99024b/scratchpad; cd $S/doc
SECS=$(echo hs_fire hs_gas hs_hotel hs_franz hs_human | tr ' ' ',')
nice python3 synth_piper.py 0.90 0.667 0.85 qf $SECS 0.833 2>&1 | grep -v -i warn | tail -1
cd $S && TTS_HOME=$S/vc/models COQUI_TOS_AGREED=1 nice vcenv/bin/python - <<PY 2>&1 | grep -v -i "warn\|^\s" | tail -1
import json
from TTS.api import TTS
L = json.load(open('doc/lines.json')); tts = TTS("voice_conversion_models/multilingual/vctk/freevc24")
for s in ['hs_fire','hs_gas','hs_hotel','hs_franz','hs_human']:
    for i in range(len(L[s])): tts.voice_conversion_to_file(source_wav=f'doc/qf_{s}_{i}.wav', target_wav='vc/ref/ref.wav', file_path=f'doc/vc_qf_{s}_{i}.wav')
print('converted')
PY
cd $S/doc
EQ="highpass=f=70,afftdn=nf=-42:nr=8,deesser=i=0.35,equalizer=f=125:t=q:w=0.9:g=4,equalizer=f=320:t=q:w=1.2:g=-2.5,equalizer=f=2800:t=q:w=1.2:g=1.8,highshelf=f=9000:g=1.2,acompressor=threshold=-24dB:ratio=2.5:attack=10:release=180:makeup=2,aresample=48000"
for f in vc_qf_hs_*.wav; do g=G_${f#vc_qf_}; ffmpeg -hide_banner -loglevel error -y -i $f -af "$EQ" -c:a pcm_f32le $g; done
rm -f qf_hs_*.wav vc_qf_hs_*.wav
python3 -c "
import glob,wave
from scipy.io import wavfile
t=sum(len(wavfile.read(f)[1])/48000 for f in glob.glob('G_hs_*.wav'));print('NARR_DONE',len(glob.glob('G_hs_*.wav')),'files',round(t/60,2),'min')"
