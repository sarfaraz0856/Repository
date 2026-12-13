# Task for Claude: add my cloned voice to "How Claude Works" (Episode 02, full version, 16:52)

Paste this whole file into the chat or session where my voice clone is set up, and attach the files below.

## Files
| File | What it is |
|---|---|
| `part1.mp4` … `part7.mp4` + `join_list.txt` | The video (1920×1080, 30 fps, **16:51.97**) in 7 parts: picture plus quiet background music/SFX, **no voice**. Join them first. |
| `voiceover_script_ep02_full.json` | The script: **59 lines**, each with `id`, `start`, `slot_seconds`, `target_seconds`, and text in `devanagari`, `hinglish`, `english`. |
| `VOICEOVER_SCRIPT_ep02_full.md` | The same script, readable by a human, chapter by chapter. |
| `lines_devanagari.txt` / `lines_hinglish.txt` | One line per clip: `id<TAB>text`. |
| `add_my_voice.py` | Places the clips in sync, ducks the music, normalises loudness and exports the MP4 (Python 3 + FFmpeg). |
| `how_claude_works_ep02_full.en.ass` / `.en.srt` / `.hinglish.srt` | Optional captions. |

## Steps
1. **Join the video parts** (lossless):
   ```bash
   ffmpeg -f concat -safe 0 -i join_list.txt -c copy how_claude_works_ep02_full_music_only.mp4
   ```
2. **Generate my cloned voice for all 59 lines** from `lines_devanagari.txt`. One file per line, named by id (`i1.wav`, `i2.wav`, `w1.wav` … `o2.wav`), in a folder `voice/`.
   Delivery: friendly, confident teacher; continuous, natural narration; a **slightly brisk pace of about 2.9 words per second**, with no long pauses.
3. **Timing:** each clip should last about `target_seconds` and must fit `slot_seconds`. `add_my_voice.py` speeds a clip up by up to 20% (or slows it by up to 6%) automatically. If a line still reports `OVERRUNS`, regenerate it a little faster.
4. **Build the final video:**
   ```bash
   python3 add_my_voice.py --video how_claude_works_ep02_full_music_only.mp4 --script voiceover_script_ep02_full.json \
       --voice voice --out how_claude_works_ep02_full_final.mp4
   # optional, burns English captions (slower):  --captions how_claude_works_ep02_full.en.ass
   ```
5. Check 3 spots: 0:00 (intro), 5:24 (Tokens), 14:20 (Better prompts). The voice should match what's on screen. Then give me the final MP4.

## Notes
- The visuals are timed to each line's `start`. Keep each clip in its own slot; don't merge or reorder lines.
- The facts come from Anthropic's docs, Help Center, constitution and prompting guide. Don't add new claims.
