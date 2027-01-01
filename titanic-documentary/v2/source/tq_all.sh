#!/bin/bash
# Runs both Titanic render queues to completion (re-launching ti_queue.sh in 100-min slices), then writes tq_done.txt
cd "$(dirname "$0")"
run(){ while true; do STOP_MIN=100 ./ti_queue.sh "$(cat $1)" >> $1.log 2>&1; grep -q ALL_DONE <(tail -1 $1.log) && break; done; }
run tq_q1.txt & run tq_q2.txt & wait; touch tq_done.txt
