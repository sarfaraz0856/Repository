#!/bin/bash
# Cuts chapters as soon as their shots are rendered; several copies can run side by side (a lock dir per chapter).
cd "$(dirname "$0")"
while true; do
  r=""; for s in $(python3 kk_ready.py | awk '$2=="READY"{print $1}'); do mkdir out/kkcut/lock_$s 2>/dev/null && { r=$s; break; }; done
  if [ -n "$r" ]; then nice python3 kk_cut.py $r >> kkcut_$$.log 2>&1 && echo "cut $r" || { echo "FAIL $r"; tail -5 kkcut_$$.log; }; rmdir out/kkcut/lock_$r
  else python3 kk_ready.py | grep -q -E "wait|READY" || break; sleep 60; fi
done; echo ALLCUT
