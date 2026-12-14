# Join the parts (lossless)

Claude Code tutorial, Episode 03: 1920×1080, 30 fps, 12:57.95, background music only (no voice).

```bash
ffmpeg -f concat -safe 0 -i join_list.txt -c copy claude_code_ep03_music_only.mp4
```

The parts were cut on keyframes with `-c copy`, so joining them gives back the original stream bit for bit (video MD5 `36eba67da2652f7db7acc30f024d162e`).
