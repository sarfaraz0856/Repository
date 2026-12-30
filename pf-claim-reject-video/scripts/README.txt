Build notes (card-style explainer video, no screen recording needed)
1. Python env: uv venv ~/cbx (3.11); torch+torchaudio (CPU), chatterbox-tts, faster-whisper, librosa, soundfile,
   opencv-python-headless, pillow, pyloudnorm, demucs. Fonts: Poppins, Baloo 2, Mukta (Google Fonts, TTF) in ~/pf5/fonts.
2. Voice sample: not stored in the repo. Rebuild it from a finished video: extract audio (44.1 kHz stereo) to ref/mix.wav,
   run sep.py (removes music), then mkref.py (cuts a ~21 s clean sample to ref/voice_reference.wav).
3. gen.py all.json -> v/line_NNN.wav ; audit_121.py / final_check.py = speech-recognition checks.
4. finish5.sh = mix5.py (music + loudness) -> render5.py (scenes.py + gfx.py) -> mux -> mksrt5.py -> zip.
