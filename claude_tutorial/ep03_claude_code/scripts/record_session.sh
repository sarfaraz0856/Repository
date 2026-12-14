#!/usr/bin/env bash
# Genuine screen recording of a real interactive Claude Code session: Xvfb + xterm + tmux, recorded with FFmpeg.
# Usage: record_session.sh <out_dir> [test]
set -e
OUT="$1"; MODE="${2:-full}"; HERE="$(cd "$(dirname "$0")" && pwd)"; DISP=:96
mkdir -p "$OUT"; CFG="$OUT/claude_config"; rm -rf "$CFG" /home/demo; mkdir -p "$CFG" /home/demo
python3 -I -c "import zipfile; zipfile.ZipFile('$HERE/../demo/todo-app.zip').extractall('/home/demo')"
tmux kill-server 2>/dev/null || true; pkill -f "Xvfb $DISP" 2>/dev/null || true; sleep 0.5
Xvfb $DISP -screen 0 1920x1080x24 -nolisten tcp >/dev/null 2>&1 & sleep 1
# Clean, private environment for the demo: nothing from this machine's own session leaks into the recording.
printf '[user]\n\tname = Demo\n\temail = demo@example.com\n[init]\n\tdefaultBranch = main\n' > /home/demo/.gitconfig
CLEAN=(env -i PATH="$PATH" HOME=/home/demo LANG=C.UTF-8 LC_ALL=C.UTF-8 TERM=xterm-256color
  CLAUDE_CONFIG_DIR="$CFG" ANTHROPIC_MODEL=claude-opus-5-5 ANTHROPIC_BASE_URL="$ANTHROPIC_BASE_URL"
  HTTPS_PROXY="$HTTPS_PROXY" https_proxy="$https_proxy" NO_PROXY="$NO_PROXY" no_proxy="$no_proxy"
  NODE_EXTRA_CA_CERTS="$NODE_EXTRA_CA_CERTS" SSL_CERT_FILE="$SSL_CERT_FILE" PYTHONDONTWRITEBYTECODE=1 DISABLE_AUTOUPDATER=1)
"${CLEAN[@]}" tmux -u new-session -d -s cc -x 132 -y 32 -c /home/demo/todo-app "bash --norc"
tmux set -t cc status off; tmux set -g focus-events on
tmux send-keys -t cc "export PS1='\[\e[1;32m\]demo@laptop\[\e[0m\]:\[\e[1;34m\]~/todo-app\[\e[0m\]\$ '; clear" Enter
sleep 0.8
DISPLAY=$DISP LANG=C.UTF-8 LC_ALL=C.UTF-8 xterm -u8 -geometry 132x32+0+0 -fa 'JetBrains Mono' -fs 17 -bg '#141413' -fg '#ECEAE3' -b 0 -xrm 'XTerm*borderWidth:0' -xrm 'XTerm*scrollBar:false' -xrm 'XTerm*cursorColor:#D97757' -e tmux -u attach -t cc >/dev/null 2>&1 &
sleep 2
if [ "$MODE" = "test" ]; then
  tmux send-keys -t cc "echo 0123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789012345678901234567890123456789" Enter; sleep 1
  DISPLAY=$DISP ffmpeg -loglevel error -y -f x11grab -video_size 1920x1080 -i $DISP -frames:v 1 "$OUT/layout_test.png"; exit 0
fi
DISPLAY=$DISP ffmpeg -loglevel error -y -f x11grab -framerate 30 -video_size 1920x1080 -draw_mouse 0 -i $DISP -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p "$OUT/raw_session.mp4" & FP=$!
echo "rec_start $(date +%s.%N)" > "$OUT/rec_start.txt"; sleep 1
python3 "$HERE/drive_session.py" "$OUT/marks.json"
sleep 1; kill -INT $FP; wait $FP || true
echo done
