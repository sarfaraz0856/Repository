#!/bin/bash
set -e; cd /root/pf7; PY=/root/cbx/bin/python
$PY rec7.py build > build.log
$PY mix5.py /root/pf7/vf /root/pf7/audio.wav /root/pf7/durs.json /root/pf7/hard.json > mix.log 2>&1
$PY rec7.py render > render.log 2>&1
ffmpeg -v error -y -i video.mp4 -i audio.wav -c:v copy -movflags +faststart -c:a aac -b:a 192k -shortest out/PF_A_to_Z_Complete_Guide.mp4
$PY - <<'PYEOF'
import json
st=json.load(open('/root/pf7/durs.json.timing.json'))['starts']
CH=[(0,'Intro'),(2,'What is PF - contribution, interest, wage ceiling'),(8,'UAN'),(11,'Portal login'),(13,'Profile and KYC'),(16,'Manage menu - correction, KYC, nomination, exit'),(21,'PF balance / passbook'),(24,'Job change and transfer'),(27,'Withdrawal - Form 31, 19, 10C'),(31,'How to file a claim (step by step)'),(41,'Claim status and settlement time'),(43,'Full PF after leaving job'),(45,'Pension'),(47,'Insurance (EDLI)'),(48,'Tax and TDS'),
    (51,'EMPLOYER SIDE: PF registration'),(57,'Employer: new employee joining'),(61,'Employer: monthly return (ECR)'),(67,'Employer: due date'),(69,'Employer: interest and penalty'),(73,'Employer: other duties'),(77,'Employer: common mistakes'),(80,'5 important points'),(85,'Recap'),(86,'Outro')]
ch='\n'.join(f"{int(max(0,st[i]-0.25))//60}:{int(max(0,st[i]-0.25))%60:02d} {t}" for i,t in CH)
open('/root/pf7/out/Title_Description_Tags.txt','w').write(open('/root/pf7/kit.txt').read().replace('{CHAPTERS}',ch)); print(ch)
PYEOF
cp thumb/thumbnail_?.jpg out/; cd out; rm -f PF_A_to_Z_Video_Kit.zip; zip -q PF_A_to_Z_Video_Kit.zip PF_A_to_Z_Complete_Guide.mp4 thumbnail_?.jpg Title_Description_Tags.txt; echo FINISHDONE
