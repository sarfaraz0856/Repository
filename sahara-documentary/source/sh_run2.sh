#!/bin/bash
# third render queue: the extra Sahara shots
cd "$(dirname "$0")"; STOP_MIN=105 ./kk_queue.sh "$(cat sh_list2.txt)" > out/shq_c.log 2>&1
