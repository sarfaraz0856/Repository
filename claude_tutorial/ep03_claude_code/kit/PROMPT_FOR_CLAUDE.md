# Task for Claude: add my cloned voice to the Claude Code tutorial (Episode 03, 12:57)

Paste this whole file into the chat or session where my voice clone is set up, and attach the files below.

## Files
| File | What it is |
|---|---|
| `part1.mp4` … `part5.mp4` + `join_list.txt` | The video (1920×1080, 30 fps, **12:57.95**) in 5 parts: picture plus quiet background music/SFX, **no voice**. Join them first. |
| `voiceover_script_ep03.json` | The script: **67 lines**, each with `id`, `start`, `slot_seconds`, `target_seconds`, and text in `devanagari`, `hinglish`, `english`. |
| `VOICEOVER_SCRIPT_ep03.md` | The same script, readable by a human, chapter by chapter. |
| `lines_devanagari.txt` / `lines_hinglish.txt` | One line per clip: `id<TAB>text`. |
| `add_my_voice.py` | Places the clips in sync, ducks the music, normalises loudness and exports the MP4 (Python 3 + FFmpeg). |
| `claude_code_ep03.en.ass` / `.en.srt` / `.hinglish.srt` | Optional captions. |

## Steps
1. **Join the video parts** (lossless):
   ```bash
   ffmpeg -f concat -safe 0 -i join_list.txt -c copy claude_code_ep03_music_only.mp4
   ```
2. **Generate my cloned voice for all 67 lines** from `lines_devanagari.txt`. One file per line, named by id (`i1.wav`, `i2.wav` … `o2.wav`), in a folder `voice/`.
   Delivery: friendly, confident teacher; continuous, natural narration; a **natural pace of about 2.7 words per second**, with no long pauses. Read English words such as Claude, prompt, Tab and Enter the way Indian developers say them.
3. **Timing:** each clip should last about `target_seconds` and must fit `slot_seconds`. `add_my_voice.py` speeds a clip up by up to 20% (or slows it by up to 6%) automatically. If a line still reports `OVERRUNS`, regenerate it a little faster.
4. **Build the final video:**
   ```bash
   python3 add_my_voice.py --video claude_code_ep03_music_only.mp4 --script voiceover_script_ep03.json \
       --voice voice --out claude_code_ep03_final.mp4
   # optional, burns English captions (slower):  --captions claude_code_ep03.en.ass
   ```
5. Check 3 spots: 3:43 (06 First prompt & @ files), 7:16 (10 Fix a real bug), 8:08 (11 Plan mode). The voice should match what's on screen. Then give me the final MP4.

## Notes
- The terminal chapters show a **real, unedited Claude Code session** (only sped up while Claude works, or paused while you read). Each line is timed to the exact moment on screen, so keep every clip in its own slot; don't merge or reorder lines.
- The facts come from Anthropic's Claude Code docs. Don't add new claims.
