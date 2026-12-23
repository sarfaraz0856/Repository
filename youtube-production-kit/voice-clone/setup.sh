#!/usr/bin/env bash
# One-time setup for the clone-voice tools (CPU is fine). usage: bash setup.sh [venv_dir]
set -e
V=${1:-$HOME/cbx}
command -v ffmpeg >/dev/null || (apt-get update -qq && apt-get install -y -qq ffmpeg)
python3 -m venv "$V"
"$V/bin/pip" install -q torch==2.6.0 torchaudio==2.6.0 --index-url https://download.pytorch.org/whl/cpu
"$V/bin/pip" install -q chatterbox-tts==0.1.7 faster-whisper==1.2.1 librosa==0.11.0 soundfile matplotlib
echo "ready: $V/bin/python (first run downloads the Chatterbox and Whisper models, ~4.5 GB)"
