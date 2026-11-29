# Clone-voice narration (Hindi, Service Queries)

Same setup used for the credit card and dub videos. Scripts only: the voice reference
WAV is **not** in the repo (never commit voice recordings). Upload `voice_reference.wav`
into the chat and keep it outside git (e.g. the scratchpad).

## Setup (once per new session)
    bash youtube-production-kit/voice-clone/setup.sh ~/cbx

## Pipeline
1. Text: one sentence per line, all Devanagari (English words too), aap form (करें/देखें).
2. Generate: `~/cbx/bin/python make_voice.py --ref voice_reference.wav --text tts.txt --out raw --takes 2`
   (about 1.2 min per line on 4 CPUs; run long jobs detached, one heavy job at a time).
   Output is deterministic for the same text: to get a different take, reword or split the line.
3. Clean junk outside spoken words: `QCL=hi ~/cbx/bin/python clean.py raw clean 1,2,3 clean.json`
4. Flag bad lines: `python3 qcw.py clean.json tts.txt` (LOW/LONG/SHORT = wrong words or repeats).
5. Check flagged lines: `chunkqc.py clean 5,9 q.json` (transcribe per chunk) and
   `sheet.py clean 5,9 s.png` (spectrogram).
6. Fix: regenerate the line, or mute a bit with `fixcut.py in out spec.json`,
   spec `{"5": [[2.1, 2.6], [6.0, null]]}` (null = to the end).
7. Final mix: loudnorm to -14 LUFS, true peak about -1.8 dBTP
   (`aresample=192000,alimiter=limit=0.8:attack=1:release=50:level=false,aresample=48000`).

Upload note: "Altered or synthetic content" = Yes.
