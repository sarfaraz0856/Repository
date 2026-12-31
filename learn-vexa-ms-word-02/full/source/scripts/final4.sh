# EP02 v4 final: clean/ voice lines -> timeline/pads -> sfx -> mix -> master -> chapters
set -e
cd /tmp/claude-0/s/806278690135/scratchpad/ep02/full
PY=../../voice/cbx/bin/python
echo '{}' > pads.json; $PY tl.py
cd ../video
cp ../full/beats.json src2/beats.json
npx esbuild src2/story.js --bundle --platform=node --format=cjs --outfile=dist/story.cjs --loader:.js=jsx --jsx=automatic --log-level=error
for i in 1 2 3 4 5 6 7 8; do r=$(node need.mjs | tail -1); (cd ../full && $PY tl.py); echo $r; [ "$r" = "changes 0" ] && break; done
cp ../full/timeline.json src2/timeline.json
node check.mjs | tail -3
node sfx.mjs
cd ../full && $PY mix_v4.py && bash master4.sh 15
$PY chapters.py
echo PREP DONE
