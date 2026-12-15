# How Claude Works – Ep04 (light theme) – joining the parts

`video_parts/part1.mp4 … part12.mp4` are lossless, keyframe-aligned pieces of one 14:48 video (1920×1080, 30 fps, H.264 + AAC).
Download all 12 parts and `join_list.txt` into one folder, then:

```bash
ffmpeg -f concat -safe 0 -i join_list.txt -c copy how_claude_works_ep04.mp4
```

No re-encoding happens; the joined file is bit-identical to the original render (video stream MD5 dc551843d585ea138ad2ac306057c21e).
