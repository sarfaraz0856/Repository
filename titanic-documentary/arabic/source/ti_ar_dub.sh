#!/bin/bash
# Titanic Arabic dub: Piper ar_JO-kareem (synth_ar.py at0..at15) -> FreeVC (narrator voice) -> EQ -> retime -> mixed over the
# rebuilt chapter scores (chernobyl/ti_score.py -> dub/tiw) -> out/Titanic-Arabic-Dub.wav
set -e
S=/tmp/claude-0/-home-user-Repository/b4b3560f-6a95-5352-8f12-41136e99024b/scratchpad
cd $S && TTS_HOME=$S/vc/models COQUI_TOS_AGREED=1 nice vcenv/bin/python - <<PY 2>&1 | grep -v -i "warn\|^\s" | tail -1
import json
from TTS.api import TTS
L = json.load(open('dub/lines.json')); tts = TTS("voice_conversion_models/multilingual/vctk/freevc24")
for k in range(16):
    for i in range(len(L[f'at{k}'])): tts.voice_conversion_to_file(source_wav=f'dub/A_at{k}_{i}.wav', target_wav='vc/ref/ref.wav', file_path=f'dub/V_at{k}_{i}.wav')
print('converted')
PY
cd $S/dub; mkdir -p out w
EQ="highpass=f=70,afftdn=nf=-42:nr=8,deesser=i=0.35,equalizer=f=125:t=q:w=0.9:g=4,equalizer=f=320:t=q:w=1.2:g=-2.5,equalizer=f=2800:t=q:w=1.2:g=1.8,highshelf=f=9000:g=1.2,acompressor=threshold=-24dB:ratio=2.5:attack=10:release=180:makeup=2,aresample=48000"
for f in V_at*.wav; do ffmpeg -nostdin -v error -y -i $f -af "$EQ" -c:a pcm_f32le G_${f#V_}; done
rm -f V_at*.wav
# retime: keep the English start where possible, never overlap (0.3 s gap), and finish before the chapter ends
python3 - <<PY
import json; from scipy.io import wavfile
L = json.load(open('lines.json')); T = json.load(open('tiw/timing.json'))
for k in range(16):
    sec = f'at{k}'; LC = T[f'ti{k}']['LC']; en = [t for t, _ in L[f'ti{k}']]
    d = [len(wavfile.read(f'G_{sec}_{i}.wav')[1]) / 48000 for i in range(len(en))]
    st = []; e = 0
    for i in range(len(en)): s = max(en[i], e + 0.3 if i else en[i]); st.append(round(s, 3)); e = s + d[i]
    E = LC - 1.4
    if e > E:  # pull lines earlier from the end, keeping a 0.3 s gap
        st[-1] = min(st[-1], E - d[-1])
        for i in range(len(st) - 2, -1, -1): st[i] = round(min(st[i], st[i + 1] - 0.3 - d[i]), 3)
        e = st[-1] + d[-1]
    L[sec] = [[st[i], L[sec][i][1]] for i in range(len(st))]
    print(sec, 'end', round(e, 2), 'LC', LC, 'OK' if e <= LC - 0.8 else 'TIGHT')
json.dump(L, open('lines.json', 'w'), ensure_ascii=False, indent=0)
PY
LIM="alimiter=limit=0.85:attack=5:release=120:level=disabled,loudnorm=I=-15:TP=-1.5:LRA=18,aresample=48000"
: > w/at_list.txt
for i in $(seq 0 15); do
  LC=$(python3 -c "import json;print(round(json.load(open('tiw/timing.json'))['ti$i']['LC']*24)/24)")
  ffmpeg -nostdin -v error -y -i tiw/score_ti$i.wav -af "loudnorm=I=-19:TP=-3:LRA=20,aresample=48000" -ac 2 -c:a pcm_f32le w/bed_at$i.wav
  GAP=0.3 python3 mix.py G at$i w/bed_at$i.wav w/mix_at$i.wav 0.045 0 full > /dev/null
  ffmpeg -nostdin -v error -y -i w/mix_at$i.wav -af "$LIM,apad,atrim=0:$LC,afade=t=out:st=$(python3 -c "print($LC-1.0)"):d=1.0" -ac 2 -ar 48000 -c:a pcm_s16le w/seg_at$i.wav
  rm -f w/bed_at$i.wav w/mix_at$i.wav
  echo "file '$PWD/w/seg_at$i.wav'" >> w/at_list.txt
done
ffmpeg -nostdin -v error -y -f concat -safe 0 -i w/at_list.txt -af "apad,atrim=0:865.926" -ac 2 -ar 48000 -c:a pcm_s16le out/Titanic-Arabic-Dub.wav
rm -f w/seg_at*.wav
ffprobe -v error -show_entries format=duration,size -of csv=p=0 out/Titanic-Arabic-Dub.wav
ffmpeg -nostdin -hide_banner -i out/Titanic-Arabic-Dub.wav -af ebur128 -f null - 2>&1 | grep " I:" | tail -1
echo DONE
