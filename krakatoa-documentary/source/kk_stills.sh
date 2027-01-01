#!/bin/bash
cd "$(dirname "$0")"
for s in $1; do timeout 900 node render.js $s --stills ${2:-96} --w 960 --h 540 > out/stills/$s.log 2>&1 && echo "ok $s" || { echo "FAIL $s"; tail -5 out/stills/$s.log; }; done
