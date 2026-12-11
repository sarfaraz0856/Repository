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
7. Final narration: `join_and_master.py clean narration.wav` (joins lines, masters to -14 LUFS).

## Checked workflow (use this for long videos)
The plain generator sometimes adds babble after a comma, slurs a word (गलती, मिलते, एफ़डी) or leaves a click in a pause.
Three tools catch that; all use Whisper forced to Devanagari, so English words and numbers come out as they sound.
- `gen_verified.py --ref voice_reference.wav --text lines.txt --out dir` (`lines.txt`: `number|text`): generates like
  `make_voice.py`, but transcribes every comma-chunk, cuts babble at the pause and re-takes a chunk with a wrong word.
- `qcfull.py voice.wav voice.json tts.txt out.jsonl [first last | id,id]`: line-by-line check of the finished narration
  track (`DUMP_VOICE=1` on the video's audio builder writes `voice.wav` + `voice.json`). Read every line it prints, not only
  the flagged ones: number phrases and acronyms sometimes loop in the transcript although the audio is fine.
- `defects.py voice.wav voice.json tts.txt` (or on a single clip): finds the faults transcription reads straight through —
  hiss bursts, motionless buzzes and full-scale clicks. `gen_verified.py` uses it to reject a bad take, so run it on the
  finished track as well: a click that reaches full scale also drags down the loudness of the whole video.
- `clean_islands.py in_dir out_dir tts.txt ids report.json`: silences short stray pieces between pauses in the listed lines.
  Review its `[X]` marks before using the output (a real short word can be mis-flagged).
Run one heavy job at a time, with `cpu_threads=4`.

Upload note: "Altered or synthetic content" = Yes.
