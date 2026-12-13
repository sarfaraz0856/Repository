# Task for Claude: add my cloned voice to "How Claude Works" (Episode 02)

Paste this whole file into the chat or session where my voice clone is set up, and attach the files below.

## Files
| File | What it is |
|---|---|
| `part1.mp4` … `part4.mp4` + `join_list.txt` | The video (1920×1080, 30 fps, **9:46.23**) in 4 parts: picture plus quiet background music/SFX, **no voice**. Join them first (see below). |
| `voiceover_script_ep02.json` | The script: **54 lines**, each with `id`, `start`, `slot_seconds`, `target_seconds`, and text in `devanagari`, `hinglish`, `english`. |
| `VOICEOVER_SCRIPT_ep02.md` | The same script, readable by a human. |
| `lines_devanagari.txt` / `lines_hinglish.txt` | One line per clip: `id<TAB>text`. |
| `add_my_voice.py` | Places the clips on the video in sync, ducks the music, normalises loudness and exports the MP4 (Python 3 + FFmpeg). |
| `how_claude_works_ep02.en.ass` / `.en.srt` / `.hinglish.srt` | Optional captions. |

## Steps
1. **Join the video parts** (lossless; gives back the exact original):
   ```bash
   ffmpeg -f concat -safe 0 -i join_list.txt -c copy how_claude_works_ep02_music_only.mp4
   ```
2. **Generate my cloned voice for all 54 lines** from `lines_devanagari.txt` (best Hindi pronunciation). One file per line, named by id: `i1.wav`, `i2.wav`, `w1.wav` … `o2.wav`, all in a folder `voice/`.
   Tone: friendly, confident teacher; continuous, natural narration without long pauses.
3. **Timing:** each clip should last about `target_seconds` and must not exceed `slot_seconds`. If a clip is too long, regenerate it a little faster. The script also adjusts small differences automatically (up to 15% faster, 6% slower).
4. **Build the final video:**
   ```bash
   python3 add_my_voice.py --video how_claude_works_ep02_music_only.mp4 --script voiceover_script_ep02.json \
       --voice voice --out how_claude_works_ep02_final.mp4
   # optional, burns English captions (slower):  --captions how_claude_works_ep02.en.ass
   ```
   It prints `ok`, `MISSING` or `OVERRUNS` for every line. Fix MISSING or OVERRUNS lines and run again.
5. Check 3 spots: 0:00 (intro), 3:16 (Tokens), 6:05 (Tools). The voice should match what's on screen. Then give me the final MP4.

## Notes
- The visuals are timed to each line's `start`. Keep every clip in its own slot; don't merge or reorder lines.
- The facts in the script come from Anthropic's docs, Help Center and constitution. Don't add new claims.
