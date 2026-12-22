#!/bin/bash
# two parallel render queues (forward and reverse order) over the Sahara shot list
cd "$(dirname "$0")"; L=$(cat sh_list.txt); R=$(echo $L | tr ' ' '\n' | tac | tr '\n' ' ')
STOP_MIN=105 ./kk_queue.sh "$L" > out/shq_a.log 2>&1 &
sleep 20; STOP_MIN=105 ./kk_queue.sh "$R" > out/shq_b.log 2>&1 &
wait; ls out/kq/Z*.done | wc -l
