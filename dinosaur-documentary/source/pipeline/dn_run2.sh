#!/bin/bash
# third render queue, starting from the middle of the list
cd "$(dirname "$0")"; STOP_MIN=105 ./kk_queue.sh "$(cat dn_list2.txt)" > out/dnq_c.log 2>&1; ls out/kq/D*.done | wc -l
