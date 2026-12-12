#!/bin/bash
# Hindenburg narration: Piper -> FreeVC -> EQ for hd0..hd14 -> doc/G_hdN_i.wav
S=/tmp/claude-0/-home-user-Repository/b4b3560f-6a95-5352-8f12-41136e99024b/scratchpad; cd $S/doc
SECS=$(echo hd{0..14} | tr ' ' ',')
nice python3 synth_piper.py 0.90 0.667 0.85 qf $SECS 0.833 2>&1 | grep -v -i warn | tail -1
cd $S && TTS_HOME=$S/vc/models COQUI_TOS_AGREED=1 nice vcenv/bin/python - <<PY 2>&1 | grep -v -i "warn\|^\s" | tail -1
import json
from TTS.api import TTS
L = json.load(open('doc/lines.json')); tts = TTS("voice_conversion_models/multilingual/vctk/freevc24")
for k in range(15):
    for i in range(len(L[f'hd{k}'])): tts.voice_conversion_to_file(source_wav=f'doc/qf_hd{k}_{i}.wav', target_wav='vc/ref/ref.wav', file_path=f'doc/vc_qf_hd{k}_{i}.wav')
print('converted')
PY
cd $S/doc
EQ="highpass=f=70,afftdn=nf=-42:nr=8,deesser=i=0.35,equalizer=f=125:t=q:w=0.9:g=4,equalizer=f=320:t=q:w=1.2:g=-2.5,equalizer=f=2800:t=q:w=1.2:g=1.8,highshelf=f=9000:g=1.2,acompressor=threshold=-24dB:ratio=2.5:attack=10:release=180:makeup=2,aresample=48000"
for f in vc_qf_hd*.wav; do g=G_${f#vc_qf_}; ffmpeg -hide_banner -loglevel error -y -i $f -af "$EQ" -c:a pcm_f32le $g; done
rm -f qf_hd*.wav vc_qf_hd*.wav
python3 -c "
import glob,wave
from scipy.io import wavfile
t=sum(len(wavfile.read(f)[1])/48000 for f in glob.glob('G_hd*.wav'));print('NARR_DONE',len(glob.glob('G_hd*.wav')),'files',round(t/60,2),'min')"
