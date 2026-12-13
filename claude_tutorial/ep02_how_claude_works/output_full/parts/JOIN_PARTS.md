# Join the 7 parts back into the full video (lossless)

```bash
ffmpeg -f concat -safe 0 -i join_list.txt -c copy how_claude_works_ep02_full_music_only.mp4
```

| Part | Starts at | Length | Size |
|---|---|---|---|
| part1.mp4 | 0:00 | 2:56 | 19 MB |
| part2.mp4 | 2:56 | 2:31 | 17 MB |
| part3.mp4 | 5:27 | 2:22 | 16 MB |
| part4.mp4 | 7:49 | 2:25 | 16 MB |
| part5.mp4 | 10:14 | 2:24 | 17 MB |
| part6.mp4 | 12:38 | 1:43 | 11 MB |
| part7.mp4 | 14:21 | 2:31 | 17 MB |

Joining gives back the original exactly (30,359 frames, 16:51.97).
