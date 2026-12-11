# gen.sh <pass A|B> <seed offset>
cd /tmp/claude-0/s/806278690135/scratchpad/ep02/full
. ../../voice/cbx/bin/activate
for f in batches/b*.txt; do b=$(basename $f .txt); o=out_$1_$b
  [ -f $o/all_lines.wav ] && continue
  SEED_OFFSET=$2 MV_THREADS=2 python run_mv2.py --ref voice_reference.wav --text $f --out $o --takes 1 > logs_$1_$b.log 2>&1
  echo "$1 $b rc=$?"
done
echo "PASS $1 DONE"
