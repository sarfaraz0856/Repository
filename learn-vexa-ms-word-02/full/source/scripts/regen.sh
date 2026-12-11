# regen.sh: 3 extra takes of batches/r00 lines, seeds 21/33/45, after main passes finish
cd /tmp/claude-0/s/806278690135/scratchpad/ep02/full
. ../../voice/cbx/bin/activate
while pgrep -f "run_mv2.py --ref voice_reference.wav --text batches/b" >/dev/null; do sleep 30; done
for s in 21 33; do SEED_OFFSET=$s MV_THREADS=2 python run_mv2.py --ref voice_reference.wav --text batches/r00.txt --out out_R${s}_r00 --takes 1 > logs_R${s}.log 2>&1 & done; wait
for s in 21 33; do QC_OUT=qcR$s.json QC_THREADS=2 python qc2.py out_R${s}_r00 >> qc_R.log 2>&1 & done; wait
echo REGEN_DONE
