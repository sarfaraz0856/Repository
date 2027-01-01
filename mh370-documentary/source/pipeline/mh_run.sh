#!/bin/bash
# two parallel render queues (forward and reverse order) over the MH370 shot list
cd "$(dirname "$0")"; L=$(cat mh_list.txt); R=$(echo $L | tr ' ' '\n' | tac | tr '\n' ' ')
STOP_MIN=105 ./kk_queue.sh "$L" > out/mhq_a.log 2>&1 &
sleep 20; STOP_MIN=105 ./kk_queue.sh "$R" > out/mhq_b.log 2>&1 &
wait; ls out/kq/M[A-K][0-9]_*.done | wc -l
