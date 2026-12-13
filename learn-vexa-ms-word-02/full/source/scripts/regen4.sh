cd /tmp/claude-0/s/806278690135/scratchpad/ep02/full
. ../../voice/cbx/bin/activate
B=${1:-r03}; shift; 
for s in "$@"; do SEED_OFFSET=$s MV_THREADS=2 python run_mv2.py --ref voice_reference.wav --text batches/$B.txt --out out_U${s}_$B --takes 1 > logs_U${s}_$B.log 2>&1 & done; wait
echo REGEN4_DONE_$B
