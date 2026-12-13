# Episode 02: How Claude Works (voice-over kit)

9:46 explainer: training (pretraining, fine-tuning + RLHF), Claude's constitution, tokens, token-by-token generation,
context window, thinking, tools, memory, knowledge cutoff, hallucinations, recap. All on-screen text is English.
Facts come from platform.claude.com/docs (glossary, context windows, tool use, models, hallucinations),
support.claude.com (training-data cutoff, model/effort/thinking, memory) and anthropic.com/constitution.

| Path | What |
|---|---|
| `output/parts/part1-4.mp4` + `join_list.txt` | The music-only video (no voice) in 4 lossless parts, each under 21 MB |
| `kit/PROMPT_FOR_CLAUDE.md` | Paste into the voice-clone chat |
| `kit/voiceover_script_ep02.json` / `VOICEOVER_SCRIPT_ep02.md` | 54 lines: start, target, slot, Devanagari, Hinglish, English |
| `kit/lines_devanagari.txt` / `lines_hinglish.txt` | `id<TAB>text` per clip |
| `kit/add_my_voice.py` | Puts `voice/<id>.wav` clips onto the video (Python 3 + FFmpeg) |
| `kit/how_claude_works_ep02.*.srt/.ass` | Captions |
| `kit/thumbnail_ep02_1280x720.png`, `kit/UPLOAD_KIT_ep02.md` | Thumbnail, YouTube title/description/chapters |
| `graphics/scenes_ep02.html`, `scripts/` | Renderer and build scripts |

Rebuild: `scripts/render_all_ep02.sh scripts/timings_ep02.json <dir>` → `../scripts/make_audio.py <silence.wav> audio scripts/audio_cues_ep02.json _ep02`
→ mux at −24 LUFS → split with `ffmpeg -f segment -segment_times 156.1,279.6,427.9`.
