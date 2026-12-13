# Join the 4 parts back into the full video (lossless)

```bash
ffmpeg -f concat -safe 0 -i join_list.txt -c copy how_claude_works_ep02_music_only.mp4
```

| Part | Starts at | Length | Size |
|---|---|---|---|
| part1.mp4 | 0:00 | 2:37 | 20 MB |
| part2.mp4 | 2:37 | 2:04 | 16 MB |
| part3.mp4 | 4:41 | 2:28 | 19 MB |
| part4.mp4 | 7:09 | 2:38 | 19 MB |

Joining gives back the original exactly (17,587 frames, identical picture).
