#!/bin/bash
set -e; cd /root/pf6; PY=/root/cbx/bin/python
$PY mix5.py /root/pf6/v /root/pf6/audio.wav /root/pf6/durs.json /root/pf6/hard.json > mix.log 2>&1
$PY cards6.py render > render.log 2>&1
ffmpeg -v error -y -i video.mp4 -i audio.wav -c:v copy -movflags +faststart -c:a aac -b:a 192k -shortest out/Employer_PF_Complete_Guide.mp4
$PY - <<'PYEOF'
import json
T=json.load(open('/root/pf6/durs.json.timing.json')); st=T['starts']
CH=[(0,'Intro'),(2,'Who must register for PF'),(7,'PF contribution rates'),(12,'New wage ceiling Rs 25,000'),(14,'New employee joining'),(18,'Monthly return (ECR) - 4 steps'),(24,'Due date'),(26,'Late payment: interest and penalty'),(30,'Other employer duties'),(34,'4 common mistakes'),(37,'Recap'),(38,'Outro')]
ch='\n'.join(f"{int(max(0,st[i]-0.25))//60}:{int(max(0,st[i]-0.25))%60:02d} {t}" for i,t in CH)
open('/root/pf6/out/Title_Description_Tags.txt','w').write(open('/root/pf6/kit.txt').read().replace('{CHAPTERS}',ch)); print(ch)
PYEOF
cp thumb/thumbnail_?.jpg out/; cd out; rm -f Employer_PF_Video_Kit.zip; zip -q Employer_PF_Video_Kit.zip Employer_PF_Complete_Guide.mp4 thumbnail_?.jpg Title_Description_Tags.txt; echo FINISHDONE
