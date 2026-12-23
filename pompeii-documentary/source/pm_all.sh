#!/bin/bash
cd "$(dirname "$0")"
while pgrep -f "pm_queue.sh PA1" >/dev/null || pgrep -f "pm_queue.sh PB4" >/dev/null; do sleep 20; done
A="PA1:384 PA2:384 PA3:384 PB1:384 PB2:336 PB3:336 PB5:384 PD1:384 PD3:384 PD5:384 PD8:336 PE2:336 PE4:384 PF2:384 PG1:384 PH1:336 PH3:288 PI1:336 PI3:288 PJ2:384 PJ4:384"
B="PB4:336 PC1:384 PC2:336 PC3:336 PC4:288 PA5:240 PD2:384 PD4:384 PD7:384 PE1:384 PE3:384 PF1:384 PF3:336 PG2:384 PH2:384 PH4:384 PI2:384 PJ1:384 PJ3:384"
STOP_MIN=100000 ./pm_queue.sh "$A" > q3.log 2>&1 &
STOP_MIN=100000 ./pm_queue.sh "$B" > q4.log 2>&1 &
wait; echo ALL_DONE > all_done.txt
